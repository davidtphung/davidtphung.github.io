"""Rectified two-view Navcam surfaces. See docs/surface-depth.md.

No network or image-file I/O. Inputs are full, calibrated grayscale camera
grids. The output texture is the full rectified left photograph. Geometry
exists only at independently checked matches retained by the triangle mask.
"""
import gzip
import math

import cv2
import numpy as np

if __package__:
    from .imaging import Camera, unit
else:
    from imaging import Camera, unit


class _Lens(Camera):
    """Reuse Mars Atlas's verified CAHVOR(E) projection without file I/O."""

    def __init__(self, model):
        if hasattr(model, 'linear'):
            values = [x for key in 'cahvore' for x in getattr(model, key)]
            values.append(model.linear)
        else:
            values = model
        values = np.asarray(values, dtype=np.float64).ravel()
        if len(values) not in (18, 21, 22, 23) or not np.isfinite(values).all():
            raise ValueError('Expected finite C,A,H,V,O,R[,E[,type,linearity]]')
        self.c, self.a, self.h, self.v, self.o, self.r = values[:18].reshape(6, 3)
        self.linear = float(values[-1]) if len(values) >= 22 else 1.
        if self.linear not in (0., 1.) or (len(values) == 23 and values[-2] not in (1., 2., 3.)):
            raise ValueError('Unsupported CAHVORE angular law')
        if len(values) >= 21 and np.linalg.norm(values[18:21]) > .0001:
            raise ValueError('Non-negligible entrance pupil displacement')
        for axis in (self.a, self.o):
            if abs(np.linalg.norm(axis) - 1) > .002:
                raise ValueError('Invalid optical axis')
        self.o = unit(self.o)
        self.focal = np.linalg.norm(np.cross(self.h, self.a))
        vertical = np.linalg.norm(np.cross(self.v, self.a))
        if not (40 <= self.focal <= 10000 and .8 < vertical / self.focal < 1.25
                and self.a @ self.o > .97 and np.linalg.norm(self.r) < .5
                and np.cross(self.h, self.v) @ self.a > .97 * self.focal * vertical):
            raise ValueError('Inconsistent Navcam calibration')


def _border(img, lens, axes):
    height, width = img.shape
    # Include corner rays of wide angle lenses. A horizontal FOV alone
    # underestimates the required tangent-plane extent near their corners.
    t = np.linspace(0., 1., 129)
    zero = np.zeros_like(t)
    pixels = np.column_stack((np.r_[t, t, zero, zero+1],
                              np.r_[zero, zero+1, t, t])) * [width-1, height-1]
    rays = lens.ray(pixels)
    if (not np.isfinite(rays).all()
            or np.max(np.abs(lens.project(rays)-pixels)) > .002):
        raise ValueError('Camera inverse fails pixel round trip')
    rotated = rays @ axes.T
    if np.min(rotated[:, 2]) < .22:
        raise ValueError('Photograph extends beyond supported perspective')
    return rotated[:, :2] / rotated[:, 2:]


def _setup(left, right, l, r, step, max_width=None):
    baseline = float(np.linalg.norm(r.c-l.c))
    if not .05 <= baseline <= 1.0 or l.a @ r.a < .9:
        raise ValueError('Invalid Navcam stereo alignment')
    x = (r.c-l.c)/baseline
    y = unit(np.cross(l.a+r.a, x))
    axes = np.stack((x, y, np.cross(x, y)))
    for c in (l, r):
        if unit(np.cross(c.v, c.a)) @ x < .9:
            raise ValueError('Camera order or baseline orientation is invalid')
    footprint = np.vstack((_border(left, l, axes), _border(right, r, axes)))
    low, high = footprint.min(axis=0), footprint.max(axis=0)
    extent = high-low
    # Cap the working raster and avoid super-resolution of the central rays.
    focal = float(min(l.focal, r.focal, 2156/extent[0], 1788/extent[1]))
    if max_width is not None:
        if type(max_width) is not int or not 320 <= max_width <= 2160:
            raise ValueError('Invalid rectification limit')
        # Project original calibrated rays directly to a smaller image plane.
        # Do not scale a stored disparity grid after matching.
        focal = min(focal, (max_width - 3.01)/extent[0])
    cols, rows = map(int, np.ceil(focal*extent)+3)
    cx, cy = 1. - focal*low
    if step is None:
        step = max(1, round(cols/292))
    if not isinstance(step, int) or not 1 <= step <= 16:
        raise ValueError('step must be an integer from 1 to 16')
    meta = dict(width=math.ceil(cols/step), height=math.ceil(rows/step),
                textureWidth=cols, textureHeight=rows, step=step,
                cx=float(cx), cy=float(cy), focal=focal, baseline=baseline,
                center=l.c.tolist(), axes=axes.tolist())
    return meta, axes


def _rectify(img, lens, meta, axes):
    h, w = img.shape
    rows, cols = meta['textureHeight'], meta['textureWidth']
    texture = np.zeros((rows, cols), np.uint8)
    mask = np.zeros_like(texture)
    # Use strips so a full 2560 x 1920 pair never needs two full double
    # precision ray fields or two inverse-warp images in memory.
    u = (np.arange(cols)-meta['cx']) / meta['focal']
    horizontal = axes[2] + u[:, None]*axes[0]
    for start in range(0, rows, 64):
        span = slice(start, min(start+64, rows))
        v = (np.arange(span.start, span.stop)-meta['cy']) / meta['focal']
        rays = horizontal[None] + v[:, None, None]*axes[1]
        xy = lens.project(rays).astype(np.float32)
        inside = ((xy[..., 0] >= 0) & (xy[..., 0] <= w-1)
                  & (xy[..., 1] >= 0) & (xy[..., 1] <= h-1))
        block = cv2.remap(img, xy, None, cv2.INTER_LINEAR)
        block[~inside] = 0
        texture[span] = block
        mask[span] = inside.astype(np.uint8)*255
    return texture, mask


def _match(a, b, minimum, count, reverse=False):
    """Always use positive disparity. Flip both views for the reciprocal pass."""
    if reverse:
        a, b = np.fliplr(b), np.fliplr(a)
    pad = minimum + count
    matcher = cv2.StereoSGBM_create(
        minDisparity=minimum, numDisparities=count, blockSize=5,
        P1=200, P2=800, disp12MaxDiff=1, preFilterCap=31,
        uniquenessRatio=10, speckleWindowSize=64, speckleRange=2,
        mode=cv2.STEREO_SGBM_MODE_SGBM_3WAY)
    # SGBM otherwise rejects an entire max-disparity strip even at far
    # distances. Only retained matches inside BOTH photographs survive.
    inputs = [cv2.copyMakeBorder(i, 0, 0, pad, 0, cv2.BORDER_CONSTANT) for i in (a, b)]
    d = matcher.compute(*inputs)[:, pad:].astype(np.float32)/16
    d[d < minimum] = 0
    return np.fliplr(d) if reverse else d


def _consistency(a, b, alpha, right_mask, d, reverse, meta, near, far):
    h, w = a.shape
    u = np.arange(w, dtype=np.float32)
    v = np.arange(h, dtype=np.float32)[:, None]
    right_x = u - d
    yy = np.broadcast_to(v, d.shape)

    def other(arr):
        return cv2.remap(arr, right_x, yy, cv2.INTER_LINEAR)

    def interior(mask):
        return cv2.erode(mask, np.ones((11, 11), np.uint8),
                         borderType=cv2.BORDER_CONSTANT, borderValue=0)

    reciprocal = other(reverse)
    delta = cv2.absdiff(d, reciprocal)
    good = ((d > 0) & (delta < .75) & (interior(alpha) == 255)
            & (other(interior(right_mask)) == 255)
            & (other((reverse > 0).astype(np.float32)) == 1.))
    del reciprocal
    f = meta['focal']
    length = np.sqrt((u-meta['cx'])**2+(v-meta['cy'])**2+f*f)
    slant = meta['baseline'] * length / np.maximum(d, .0625)
    good &= (slant >= near) & (slant <= far)
    del length
    # NCC uses the unenhanced photographs, including local brightness.
    # Warp the right image at each neighbouring sample's own disparity.
    def mean(z):
        return cv2.blur(z, (11, 11))

    left = a.astype(np.float32)
    right = other(b).astype(np.float32)
    ml, mr = mean(left), mean(right)
    sa = np.sqrt(np.maximum(0., mean(left*left)-ml*ml))
    sb = np.sqrt(np.maximum(0., mean(right*right)-mr*mr))
    ncc = np.clip((mean(left*right)-ml*mr)/np.maximum(sa*sb, 1.), -1., 1.)
    good &= (sa > 3.5) & (sb > 3.5) & (ncc > .70)
    return good, delta, ncc, slant


def _triangles(good, d, step):
    # Each face uses every full-resolution sample under its footprint.
    # Accept surfaces with local tilt but cut occlusions and thin edges.
    def candidates(kernel):
        lo = cv2.erode(np.where(good, d, 0.), kernel, anchor=(0, 0))
        hi = cv2.dilate(d, kernel, anchor=(0, 0))
        lo, hi = [a[::step, ::step][:-1, :-1] for a in (lo, hi)]
        return (lo > 0.) & (hi-lo <= min(5., 1.25+.72*step)) & (hi-lo <= .12*lo+.5)

    triangle = np.tri(step+1, dtype=np.uint8)
    lower, upper = candidates(triangle), candidates(triangle.T.copy())
    flags = np.zeros_like(good[::step, ::step], dtype=np.uint8)
    flags[:-1, :-1] = lower.astype(np.uint8)+2*upper.astype(np.uint8)
    used = flags > 0
    used[1:, 1:] |= lower | upper
    used[1:, :-1] |= lower
    used[:-1, 1:] |= upper
    return flags, used, int(lower.sum()+upper.sum())


def _stats(valid, faces, mask, step, delta, ncc, slant, baseline, good):
    vertices = int(valid.sum())
    coverage = float(vertices/max(1, np.count_nonzero(mask[::step, ::step])))
    stats = dict(vertices=vertices, triangles=faces, coverage=coverage,
                 acceptedPixels=int(good.sum()), baselineM=baseline,
                 medianLrPx=None, p95LrPx=None, medianNcc=None,
                 rangeP05=None, rangeP50=None, rangeP95=None, quality=0.)
    stats['pass'] = False
    if vertices:
        lr = delta[::step, ::step][valid]
        distances = slant[::step, ::step][valid]
        score = float(np.median(ncc[::step, ::step][valid]))
        med, tail = map(float, np.percentile(lr, [50, 95]))
        low, mid, high = map(float, np.percentile(distances, [5, 50, 95]))
        stats.update(medianLrPx=med, p95LrPx=tail, medianNcc=score,
                     rangeP05=low, rangeP50=mid, rangeP95=high,
                     quality=float(np.sqrt(coverage)*score*(1.-tail)))
        stats['pass'] = bool(vertices >= 100 and faces >= 120 and coverage >= .005
                             and tail <= .65 and score >= .75)
    return stats


def reconstruct(left, right, l_model, r_model, *, step=None, near=1.9, far=25., max_width=None):
    """Return calibrated texture, metadata, geometry and measured consistency.

    Inputs are 2D uint8 image arrays and CAHVOR(E) vectors, or surface_nasa
    Eye instances. near and far are slant ranges from the left camera in m.
    """
    if not (math.isfinite(far) and 0 < near < far):
        raise ValueError('Invalid slant range limits')
    for im in (left, right):
        if (not isinstance(im, np.ndarray) or im.ndim != 2 or im.dtype != np.uint8
                or min(im.shape) < 64 or max(im.shape) > 6000):
            raise ValueError('Expected a 2D uint8 Navcam image')
    l, r = _Lens(l_model), _Lens(r_model)
    meta, axes = _setup(left, right, l, r, step, max_width)
    step = meta['step']
    a, alpha = _rectify(left, l, meta, axes)
    b, right_mask = _rectify(right, r, meta, axes)
    f, baseline = meta['focal'], meta['baseline']
    minimum = max(1, math.floor(f*baseline/far)-1)
    count = 16*max(1, math.ceil((f*baseline/near+3-minimum)/16))
    if minimum + count > 640:
        raise ValueError('Near range exceeds supported matching budget')
    d = _match(a, b, minimum, count)
    reverse = _match(a, b, minimum, count, reverse=True)
    good, delta, ncc, slant = _consistency(a, b, alpha, right_mask, d, reverse, meta, near, far)
    del reverse, b, right_mask
    flags, valid, faces = _triangles(good, d, step)
    stats = _stats(valid, faces, alpha, step, delta, ncc, slant, baseline, good)

    # Recreate the exact geometry of the web decoder. Invalid entries
    # are zeroed and can only be addressed through the valid mask.
    disparity = np.where(valid, d[::step, ::step], 0.).astype(np.float32)
    y, x = np.nonzero(valid)
    local = np.column_stack((x*step-meta['cx'], y*step-meta['cy'], np.full(len(x), f)))
    rays = local @ axes
    pos = l.c + rays * (baseline/disparity[valid, None])
    xyz = np.zeros((*valid.shape, 3), np.float32)
    uv = np.zeros((*valid.shape, 2), np.float32)
    xyz[valid] = pos
    uv[valid] = l.project(rays)
    return dict(metadata=meta, texture=a, alpha=alpha, stats=stats,
                xyz=xyz, uv=uv, valid=valid, faces=flags, disparity=disparity,
                center=l.c.copy(), axes=axes)


def encode(data):
    """Gzip of little-endian u16 words. Dimensions live in metadata."""
    d = data['disparity']
    flags = data['faces']
    meta = data['metadata']
    if (d.shape != (meta['height'], meta['width']) or flags.shape != d.shape
            or not np.isfinite(d).all() or np.any((d < 0) | (d >= 1024))
            or np.any(flags > 3) or np.any((flags > 0) & (d == 0))):
        raise ValueError('Invalid survey disparity grid')
    words = np.rint(d * 16).astype('<u2')
    words |= flags.astype(np.uint16) << 14
    return gzip.compress(words.tobytes(), compresslevel=6, mtime=0)
