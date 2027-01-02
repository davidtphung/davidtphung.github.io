"""Incremental exact-stop NASA Navcam surveys for the public Mars Atlas viewer."""
import argparse
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timezone
import gzip
from hashlib import sha256
from io import BytesIO
import json
import math
from pathlib import Path
import re
import struct
import time

import cv2
import numpy as np
from PIL import Image
import surface_nasa as nasa
import surface_depth as solver

cv2.setNumThreads(2)
ROOT = Path(__file__).resolve().parent
MAX_FRAMES = 32
MAX_BYTES = 8_000_000


def encode(obj):
    return json.dumps(obj, separators=(',', ':'), sort_keys=True, allow_nan=False).encode()


def now():
    return datetime.now(timezone.utc).isoformat(timespec='seconds').replace('+00:00', 'Z')


def waypoints(rover):
    tracks = json.loads((ROOT/'routes.json').read_bytes())[rover]
    points = {(sol, f'{site}_{drive}') for sol, site, drive in tracks}
    # Add recent agency fixes even when the packaged route has not yet advanced.
    code = 'MSL' if rover == 'msl' else 'M20'
    source = nasa.NASA + f'mmgis-maps/{code}/Layers/json/{code}_waypoints.json'
    try:
        data = json.loads(nasa._download(source, 5_000_000))
        for f in data['features']:
            try:
                p = f['properties']
                if p.get('drive_type', 'final') != 'final' or p.get('final', 'y') != 'y':
                    continue
                if not re.fullmatch(r'\d{1,5}_\d{1,7}', str(p.get('RMC', ''))):
                    continue
                if not re.fullmatch(r'\d{1,5}', str(p.get('sol', ''))):
                    continue
                sol = int(p['sol'])
                site, drive = map(int, p['RMC'].split('_'))
                if not 0 <= sol <= 50000 or (site, drive) != (int(p.get('site', site)), int(p.get('drive', drive))):
                    continue
                lon, lat = map(float, f['geometry']['coordinates'][:2])
                if not ((rover == 'msl' and -7 < lat < -3 and 135 < lon < 140) or
                        (rover == 'mars2020' and 16 < lat < 21 and 75 < lon < 80)):
                    continue
                if rover == 'mars2020' and sol > 13 and p.get('dist_total_m') == 0 and 'final' not in p:
                    continue
                points.add((sol, f'{site}_{drive}'))
            except (ValueError, IndexError, KeyError, TypeError, AttributeError):
                continue
    except Exception as e:
        print('Using bundled waypoints after', type(e).__name__)
    return sorted(points, key=lambda p: (p[0], *map(int, p[1].split('_'))), reverse=True)


def fetch(rover, sol):
    size = 1000 if rover == 'msl' else 100
    rows = []
    seen = set()
    for page in range(60):
        url = nasa.endpoint(rover, sol, page).replace('per_page=100&', 'per_page=1000&')
        batch = json.loads(nasa._download(url, 16_000_000))
        items = batch['items' if rover == 'msl' else 'images']
        total = batch.get('total' if rover == 'msl' else 'total_results')
        if not isinstance(items, list) or len(items) > size or any(int(x['sol']) != sol for x in items):
            raise ValueError('Unexpected results')
        ids = {row['imageid'] for row in items}
        if items and not ids-seen:
            raise ValueError('Repeated page')
        for item in items:
            if item['imageid'] not in seen:
                seen.add(item['imageid'])
                rows.append(item)
        if (total is not None and len(rows) >= int(total)) or (total is None and len(items) < size):
            return rows
        if not items:
            break
        time.sleep(.18)
    raise ValueError('Incomplete results')


def select(pairs):
    # Never merge acquisitions from different mast platforms. Preserve angular
    # diversity when repeated directions would exhaust the mobile texture budget.
    if not pairs:
        return []
    groups = []
    for p in pairs:
        for group in groups:
            if math.dist(group[0].left.q, p.left.q) < .004:
                group.append(p)
                break
        else:
            groups.append([p])
    pool = max(groups, key=len).copy()
    if len(pool) <= MAX_FRAMES:
        return pool
    chosen = [pool.pop(0)]
    while len(chosen) < MAX_FRAMES:
        new = max(pool, key=lambda p: min(math.dist(p.left.a, c.left.a) for c in chosen))
        chosen.append(new)
        pool.remove(new)
    return sorted(chosen, key=lambda p: p.utc)


def process(pair, images):
    left, right = images
    small = pair.rover == 'msl'
    d = solver.reconstruct(np.asarray(left.convert('L')), np.asarray(right.convert('L')),
                           pair.left, pair.right, step=4 if small else 6,
                           max_width=576 if small else 1152)
    image = Image.fromarray(d['texture']).convert('RGB')
    image.putalpha(Image.fromarray(d['alpha']))
    buf = BytesIO()
    image.save(buf, 'WEBP', method=3, quality=78)
    texture = buf.getvalue()
    meta, stats = d['metadata'], d['stats']
    # Unsuitable depth can still supply a calibrated photograph, e.g. sky.
    # No rejected disparity sample is ever drawn as a surface.
    if not stats['pass']:
        stats = {**stats, 'triangles': 0, 'vertices': 0}
        grid = gzip.compress(bytes(meta['width']*meta['height']*2), mtime=0)
    else:
        grid = solver.encode(d)
    record = {**meta, 'utc': pair.utc, 'stats': stats, 'imageBytes': len(texture),
              'gridBytes': len(grid), 'left': [t.url for t in pair.left.tiles],
              'right': [t.url for t in pair.right.tiles],
              'originals': [t.sha256 for t in pair.left.tiles+pair.right.tiles],
              'camera': sha256(encode(pair.as_dict())).hexdigest()}
    return record, texture, grid


def pack(pairs, seconds):
    selected = select(pairs)
    frames = []
    payload = bytearray()
    failures = 0
    if not selected:
        return None, 0
    if seconds <= 0:
        return None, len(selected)
    first = selected[0]
    if any((p.rover,p.sol,p.rmc)!=(first.rover,first.sol,first.rmc) for p in pairs):
        raise ValueError("Station mismatch")
    deadline = time.monotonic() + seconds
    with ThreadPoolExecutor(max_workers=1) as pool:
        job = pool.submit(nasa.acquire, first)
        for i, pair in enumerate(selected):
            if time.monotonic() >= deadline:
                failures += len(selected)-i
                break
            current = job
            try:
                images = current.result()
            except Exception as err:
                images = None
                print('Image rejected', i, type(err).__name__, flush=True)
            if i+1 < len(selected):
                job = pool.submit(nasa.acquire, selected[i+1])
            if images is None:
                failures += 1
                continue
            try:
                frame, tex, grid = process(pair, images)
                if len(payload)+len(tex)+len(grid) > MAX_BYTES-1_000_004:
                    failures += 1
                    continue
                payload.extend(tex)
                payload.extend(grid)
                frames.append(frame)
            except Exception as err:
                failures += 1
                print('Depth rejected', i, type(err).__name__, flush=True)
    if not frames:
        return None, failures
    head = dict(version=1, rover=first.rover, sol=first.sol, rmc=first.rmc, frames=frames,
                attitude=first.left.q, credit='NASA/JPL-Caltech', format='Navcam stereo 1')
    manifest = encode(head)
    if len(manifest) > 1_000_000:
        raise ValueError('Oversized station')
    data = struct.pack('<I', len(manifest)) + manifest + payload
    index = {k: head[k] for k in ['rover', 'sol', 'rmc']}
    index.update(frames=len(frames), pairs=sum(int(f['stats']['pass']) for f in frames),
                 triangles=sum(f['stats']['triangles'] for f in frames),
                 vertices=sum(f['stats']['vertices'] for f in frames),
                 bytes=len(data), sha256=sha256(data).hexdigest())
    return (index, data), failures


def key(sol, rmc):
    return str(sol)+'-'+rmc


def pending(points, local, previous, timestamp):
    fresh, retry = [], []
    for sol, rmc in points:
        label = key(sol,rmc)
        if label in local:
            continue
        status = previous.get(label)
        if not status:
            fresh.append((sol,rmc))
        elif status['state'] != 'ready' and timestamp >= status['next']:
            retry.append((sol,rmc))
    # Give the untouched traverse priority while still revisiting late products.
    return fresh+sorted(retry,key=lambda item: previous[key(*item)]['next'])


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('rover', choices=['mars2020','msl'])
    parser.add_argument('folder', type=Path)
    parser.add_argument('--seconds', type=int, default=110)
    parser.add_argument('--limit', type=int, default=36)
    args = parser.parse_args()
    rover, folder = args.rover, args.folder
    path = folder/'index.json'
    prev = json.loads(path.read_bytes()) if path.exists() else {}
    if prev and (prev['rover'] != rover or prev['version'] != 1):
        raise ValueError('Invalid index')
    existing = {key(x['sol'],x['rmc']):x for x in prev.get('entries',[])}
    audit = prev.get('audit',{})
    local = {key(v['sol'],v['rmc']) for v in json.loads((ROOT/'local.json').read_bytes()) if v['rover']==rover}
    points_file = folder/'points'
    if not points_file.exists():
        points_file.write_bytes(encode(waypoints(rover)))
    points = json.loads(points_file.read_bytes())
    queue = pending(points, local, audit, int(time.time()))
    due = time.monotonic()+args.seconds
    count, lastsol, errors = 0, None, 0
    for sol, rmc in queue[:args.limit]:
        if count and (time.monotonic() > due or errors >= 3):
            break
        label = key(sol,rmc)
        count += 1
        result, failures, found = None, 0, 0
        try:
            if lastsol != sol:
                rows = fetch(rover, sol)
                lastsol = sol
            pairs = nasa.stereo_pairs(rover, sol, rows, rmc)
            found = len(pairs)
            # Finish a started station rather than repeatedly cutting a large
            # 32-pair stop at a checkpoint. The wrapper reserves 11 minutes.
            result, failures = pack(pairs, 165)
            errors = 0 if not failures or result else errors+1
        except Exception as error:
            print(label, 'retry', type(error).__name__, flush=True)
            errors += 1
            failures += 1
        state = 'retry' if failures else ('empty' if not result else 'ready')
        if result:
            item, blob = result
            old = existing.get(label)
            if not old or (item['pairs'],item['frames']) > (old['pairs'],old['frames']):
                output = folder/(item['sha256']+'.ms3')
                output.write_bytes(blob)
                existing[label] = item
            if not item['pairs']:
                state = 'photo'
        prior = audit.get(label,{})
        attempt = prior.get('attempt',0)+1
        delay = min(7*86400, 3600*2**min(attempt,7)) if failures else 30*86400
        audit[label] = dict(state=state, attempt=attempt, candidates=found, failures=failures,
                            checked=now(), next=int(time.time())+delay if state!='ready' else 0)
        print(label, found, 'matched,', existing.get(label,{}).get('pairs',0),
              'depth,', state, flush=True)
    if not count:
        return
    entries = sorted(existing.values(), key=lambda o:(o['sol'],o['rmc']))
    summary = dict(version=1, rover=rover, total=len(points), local=len(local),
                   updated=now(), entries=entries, audit=audit)
    path.write_bytes(encode(summary)+b'\n')
    print('::notice title='+rover+'::'+str(len(audit))+' checked, '+str(len(entries))+
          ' stations published, '+str(sum(o['pairs'] for o in entries))+' depth pairs',flush=True)


if __name__ == '__main__':
    main()
