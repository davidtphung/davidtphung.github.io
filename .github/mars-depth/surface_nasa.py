"""Read-only NASA/JPL Navcam discovery and lossless tile placement.

Input and output conventions are in docs/surface-acquisition.md.
This module does not estimate depth or invent missing camera components.
"""

from __future__ import annotations

from collections import defaultdict
from concurrent.futures import ThreadPoolExecutor
from dataclasses import asdict, dataclass
from datetime import datetime, timezone
from hashlib import sha256
from io import BytesIO
import json
import math
from pathlib import Path
import re
from tempfile import NamedTemporaryFile
from time import sleep

from PIL import Image

NASA = "https://mars.nasa.gov/"
FEEDS = {
    "msl": "api/v1/raw_image_items/?order=sol%20desc&per_page=100&condition_1=msl:mission",
    "mars2020": "rss/api/?feed=raw_images&category=mars2020&feedtype=json&num=100&order=sol+desc",
}
MSL = re.compile(r"N([LR])([AB])_(\d{9,10})EDR_F(\d{3})(\d{4})([A-Z0-9_]{8,20})")
M20 = re.compile(r"N([LR])F_(\d{4,5})_(\d{10}_\d{3})ECM_N(\d{3})(\d{4})NCAM(\d{5})_(\d\d)_(\d{3}J)")
Vec = tuple[float, float, float]


@dataclass
class Tile:
    id: str
    url: str
    x: int
    y: int
    width: int
    height: int
    sha256: str = ""
    bytes: int = 0


@dataclass
class Eye:
    rover: str
    sol: int
    rmc: str
    utc: str
    id: str
    width: int
    height: int
    tiles: list[Tile]
    c: Vec
    a: Vec
    h: Vec
    v: Vec
    o: Vec
    r: Vec
    e: Vec
    q: tuple[float, float, float, float]
    linear: int


@dataclass
class Pair:
    left: Eye
    right: Eye

    @property
    def rover(self):
        return self.left.rover

    @property
    def sol(self):
        return self.left.sol

    @property
    def rmc(self):
        return self.left.rmc

    @property
    def utc(self):
        return self.left.utc

    @property
    def dt_seconds(self):
        return (_time(self.right.utc) - _time(self.left.utc)).total_seconds()

    @property
    def baseline(self):
        return math.dist(self.left.c, self.right.c)

    def as_dict(self):
        return dict(
            **asdict(self),
            rover=self.rover,
            sol=self.sol,
            rmc=self.rmc,
            utc=self.utc,
            dt_seconds=self.dt_seconds,
            baseline_m=self.baseline,
            feed=endpoint(self.rover, self.sol),
            credit="NASA/JPL-Caltech",
        )


def endpoint(rover, sol, page=0):
    if rover not in FEEDS or type(sol) is not int or not 0 <= sol <= 50000:
        raise ValueError("Invalid rover or sol")
    if type(page) is not int or not 0 <= page < 60:
        raise ValueError("Invalid page")
    return NASA + FEEDS[rover] + f"&page={page}&condition_2={sol}:sol:gte&condition_3={sol}:sol:lte"


def _download(url, limit):
    import requests

    if not url.startswith(NASA):
        raise ValueError("Unexpected host")
    for attempt in range(3):
        with requests.get(url, timeout=(10, 30), stream=True, allow_redirects=False) as response:
            if response.status_code in (429, 500, 502, 503, 504) and attempt < 2:
                delay = response.headers.get("Retry-After", str(2**attempt))
                if delay.isdigit() and int(delay) <= 30:
                    sleep(int(delay))
                    continue
            if response.status_code != 200:
                raise OSError(f"NASA returned HTTP {response.status_code}")
            buf = bytearray()
            for chunk in response.iter_content(65536):
                if len(buf) + len(chunk) > limit:
                    raise ValueError("NASA response exceeds budget")
                buf.extend(chunk)
            return bytes(buf)


def fetch_rows(rover: str, sol: int) -> list[dict]:
    rows = []
    key, total_key = ("items", "total") if rover == "msl" else ("images", "total_results")
    seen = set()
    for page in range(60):
        data = json.loads(_download(endpoint(rover, sol, page), 8_000_000))
        batch = data[key]
        if not isinstance(batch, list) or len(batch) > 100:
            raise ValueError("Unexpected NASA page")
        ids = {r.get("imageid") for r in batch}
        if batch and not (ids - seen):
            raise ValueError("Repeated NASA page")
        seen.update(ids)
        rows.extend(batch)
        if total_key in data:
            if len(rows) >= int(data[total_key]):
                return rows
        elif len(batch) < 100:
            return rows
        if not batch:
            break
    raise ValueError("Incomplete NASA result")


def _time(value):
    result = datetime.fromisoformat(value.replace("Z", "+00:00"))
    return (
        result.replace(tzinfo=timezone.utc) if result.tzinfo is None else result.astimezone(timezone.utc)
    )


def _numbers(text, n):
    if not isinstance(text, str) or len(text) > 900 or not re.fullmatch(r"[0-9eE+.,;()\s-]+", text):
        raise ValueError("Invalid camera data")
    out = tuple(float(v) for v in re.split(r"[();,\s]+", text) if v)
    if len(out) != n or not all(math.isfinite(v) for v in out):
        raise ValueError("Camera vector size or value")
    return out


def _unit(v):
    n = math.hypot(*v)
    if abs(n - 1) > 0.001:
        raise ValueError("Expected unit vector")
    return tuple(x / n for x in v)


def _dot(a, b):
    return sum(x * y for x, y in zip(a, b))


def _url(rover, sol, product, url):
    prefix = NASA + rover + "-raw-images/"
    if not isinstance(url, str) or ".." in url or not url.startswith(prefix):
        raise ValueError("Unexpected image URL")
    if not re.fullmatch(r"[A-Za-z0-9_./-]{1,520}", url[len(prefix) :]):
        raise ValueError("Invalid image path")
    if not re.search(rf"/sol/0*{sol}/[^:]+/ncam/", url):
        raise ValueError("Wrong image sol or instrument")
    suffix = r"\.JPG" if rover == "msl" else r"\d\d\.png"
    name = url.split("/")[-1]
    if not name.startswith(product) or not re.fullmatch(suffix, name[len(product) :], flags=re.I):
        raise ValueError("Mismatched image product")
    return url


def _tile(rover, sol, rmc, row):
    msl = rover == "msl"
    camera = row if msl else row["camera"]
    product = row["imageid"]
    ext = row.get("extended") or {}
    side = "LEFT" if product[1] == "L" else "RIGHT"
    expected = f"NAV_{side}_{product[2]}" if msl else f"NAVCAM_{side}"
    if camera.get("instrument") != expected or str(row["sol"]) != str(sol):
        raise ValueError("Wrong instrument or sol")
    if (
        not all(str(row[k]).isdigit() for k in ("site", "drive"))
        or f"{int(row['site'])}_{int(row['drive'])}" != rmc
    ):
        raise ValueError("RMC mismatch")
    if str(row.get("sample_type") or ext.get("sample_type") or "full").lower() != "full":
        raise ValueError("Unsupported sampling")
    if msl:
        url = row.get("url") or row.get("https_url")
        rect = _numbers(row["subframe_rect"], 4)
        factor = int(row.get("scale_factor") or 1)
        if rect != (1, 1, 1024, 1024) or factor != 1:
            raise ValueError("Unsupported MSL crop")
        x = y = 0
        w = h = width = height = 1024
    else:
        url = row["image_files"]["full_res"]
        sx, sy, rw, rh = _numbers(ext["subframeRect"], 4)
        factor = int(ext["scaleFactor"])
        if factor not in (1, 2, 4):
            raise ValueError("Unsupported M20 scale")
        width, height = 5120 // factor, 3840 // factor
        dims = [(sx - 1) / factor, (sy - 1) / factor, rw / factor, rh / factor]
        if not all(v.is_integer() for v in dims):
            raise ValueError("Fractional tile")
        x, y, w, h = map(int, dims)
        if (
            _numbers(ext["dimension"], 2) != (w, h)
            or min(x, y) < 0
            or min(w, h) < 1
            or x + w > width
            or y + h > height
        ):
            raise ValueError("Invalid tile window")
    tile = Tile(product, _url(rover, sol, product, url), x, y, w, h)
    q = _unit(_numbers(row["attitude"], 4))
    model = camera["camera_model_component_list"]
    if msl:
        if camera.get("camera_model_type", "CAHVOR") != "CAHVOR":
            raise ValueError("Expected MSL CAHVOR")
        values = _numbers(model, 18) + (0.0, 0.0, 0.0)
    else:
        values = _numbers(model, 23)
        if camera.get("camera_model_type") != "CAHVORE" or values[-2:] != (2.0, 0.0):
            raise ValueError("Expected M20 angular camera")
    c, a, hv, vv, o, r, e = (values[i : i + 3] for i in range(0, 21, 3))
    a, o = _unit(a), _unit(o)
    if _dot(a, o) < 0.99 or math.hypot(*r) > 0.25 or math.hypot(*e) > 0.0001:
        raise ValueError("Unsupported distortion")

    def restore(v, delta, center):
        full = tuple(t + delta * d for t, d in zip(v, a))
        principal = _dot(full, a)
        focal = math.dist(full, tuple(principal * d for d in a))
        if abs(principal - center) > 0.08 * center or not 0.4 * width < focal < 1.6 * width:
            raise ValueError("Implausible camera geometry")
        return full

    utc = (
        _time(row["date_taken"] if msl else row["date_taken_utc"])
        .isoformat(timespec="milliseconds")
        .replace("+00:00", "Z")
    )
    return Eye(
        rover,
        sol,
        rmc,
        utc,
        product,
        width,
        height,
        [tile],
        c,
        a,
        restore(hv, x, width / 2),
        restore(vv, y, height / 2),
        o,
        r,
        e,
        q,
        int(msl),
    )


def _assemble(rows):
    eyes = sorted(rows, key=lambda e: (e.tiles[0].y, e.tiles[0].x))
    first = eyes[0]
    tiles = [e.tiles[0] for e in eyes]
    if len(tiles) > 16 or len({(t.x, t.y) for t in tiles}) != len(tiles):
        raise ValueError("Unexpected tile count")
    for other in eyes[1:]:
        if (first.utc, first.width, first.height) != (other.utc, other.width, other.height):
            raise ValueError("Inconsistent exposure")
        for name in ("a", "h", "v", "o", "r", "c", "q", "e"):
            if math.dist(getattr(first, name), getattr(other, name)) > (
                0.2 if name in ("h", "v") else 0.00001
            ):
                raise ValueError("Inconsistent tile calibration")
    # Every cell of the rectangular grid must be present. A missing
    # far corner must never become a black patch in the assembled frame.
    cols = {(t.x, t.width) for t in tiles}
    rows = {(t.y, t.height) for t in tiles}
    if len(cols) * len(rows) != len(tiles):
        raise ValueError("Irregular tile grid")
    # Each horizontal band between consecutive y boundaries must be fully covered.
    edges = sorted({0, first.height, *(t.y for t in tiles), *(t.y + t.height for t in tiles)})
    for y in edges[:-1]:
        end = 0
        for t in sorted((t for t in tiles if t.y <= y < t.y + t.height), key=lambda t: t.x):
            if t.x > end:
                raise ValueError("Missing tile")
            end = max(end, t.x + t.width)
        if end != first.width:
            raise ValueError("Incomplete frame")
    first.tiles = tiles
    return first


def stereo_pairs(rover: str, sol: int, rows: list[dict], rmc: str | None = None) -> list[Pair]:
    """Select matched acquisition identifiers with independent complete calibrations."""
    endpoint(rover, sol)
    groups = defaultdict(dict)
    invalid = set()
    for row in rows:
        if not isinstance(row, dict) or not isinstance(row.get("imageid"), str):
            continue
        product = row["imageid"]
        match = (MSL if rover == "msl" else M20).fullmatch(product)
        if not match:
            continue
        stop = f"{int(match[4])}_{int(match[5])}"
        if rmc is not None and stop != rmc:
            continue
        if rover == "mars2020" and int(match[2]) != sol:
            continue
        key = product[2:] if rover == "msl" else product[2:-8] + product[-5:]
        try:
            eye = _tile(rover, sol, stop, row)
            if product in groups[key] and groups[key][product] != eye:
                raise ValueError("Conflicting product")
            groups[key][product] = eye
        except (ValueError, KeyError, TypeError, OverflowError, AttributeError):
            invalid.add(key)
    pairs = []
    for key, eyes in groups.items():
        if key in invalid:
            continue
        try:
            left, right = [_assemble([e for p, e in eyes.items() if p[1] == side]) for side in "LR"]
        except (ValueError, IndexError):
            continue
        pair = Pair(left, right)
        if (
            [t.id[2:] for t in left.tiles] != [t.id[2:] for t in right.tiles]
            or math.dist(left.q, right.q) > 0.001
            or _dot(left.a, right.a) < 0.99
            or not 0.30 <= pair.baseline <= 0.55
            or abs(pair.dt_seconds) > (0 if rover == "msl" else 1)
        ):
            continue
        pairs.append(pair)
    return sorted(pairs, key=lambda p: (p.utc, p.left.id))


def _store(path, content):
    with NamedTemporaryFile(dir=path.parent, delete=False) as temp:
        temp.write(content)
    Path(temp.name).replace(path)


def _pixels(eye, tile, cache):
    url = _url(eye.rover, eye.sol, tile.id, tile.url)
    data = None
    if cache is not None:
        path = Path(cache) / url.rsplit("/", 1)[-1]
        digest = path.with_suffix(path.suffix + ".sha256")
        if path.is_file() and digest.is_file() and path.stat().st_size <= 12_000_000:
            blob = path.read_bytes()
            if sha256(blob).hexdigest() == digest.read_text().strip():
                data = blob
    fresh = data is None
    if fresh:
        data = _download(url, 12_000_000)
    with Image.open(BytesIO(data)) as image:
        if image.format != ("JPEG" if eye.rover == "msl" else "PNG") or image.size != (
            tile.width,
            tile.height,
        ):
            raise ValueError(f"Unexpected image dimensions or encoding for {tile.id}")
        result = image.convert("RGB")
    tile.sha256 = sha256(data).hexdigest()
    tile.bytes = len(data)
    if fresh and cache is not None:
        path.parent.mkdir(parents=True, exist_ok=True)
        _store(path, data)
        _store(digest, (tile.sha256 + "\n").encode())
    return result


def _crop(tile, tiles):
    # Adjacent camera windows overlap. A shared edge receives its integer
    # midpoint once, preserving the original pixel coordinates on both sides.
    def bounds(t, axis, extent):
        start = getattr(t, axis)
        end = start + getattr(t, extent)
        prev = [getattr(a, axis) + getattr(a, extent) for a in tiles if getattr(a, axis) < start]
        nxt = [getattr(a, axis) for a in tiles if getattr(a, axis) > start]
        return ((max(prev) + start) // 2 if prev else start, (end + min(nxt)) // 2 if nxt else end)

    x0, x1 = bounds(tile, "x", "width")
    y0, y1 = bounds(tile, "y", "height")
    if not (tile.x <= x0 < x1 <= tile.x + tile.width and tile.y <= y0 < y1 <= tile.y + tile.height):
        raise ValueError("Unsupported irregular tile grid")
    return x0, y0, x1, y1


def acquire(pair: Pair, cache_dir: Path | None = None) -> tuple[Image.Image, Image.Image]:
    """Fetch both eyes. Any missing or invalid tile fails the entire pair."""
    images = []
    with ThreadPoolExecutor(max_workers=4) as pool:
        for eye in (pair.left, pair.right):
            image = Image.new("RGB", (eye.width, eye.height))
            pieces = pool.map(lambda tile, eye=eye: _pixels(eye, tile, cache_dir), eye.tiles)
            area = 0
            for t, src in zip(eye.tiles, pieces):
                left, top, right, bottom = _crop(t, eye.tiles)
                image.paste(src.crop((left - t.x, top - t.y, right - t.x, bottom - t.y)), (left, top))
                area += (right - left) * (bottom - top)
            if area != eye.width * eye.height:
                raise ValueError("Unsupported tile overlaps")
            images.append(image)
    return images[0], images[1]
