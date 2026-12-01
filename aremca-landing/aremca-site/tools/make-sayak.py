#!/usr/bin/env python3
"""AREMCA - the imagery of the About section's "Forgotten Archives" sequence at the Sayak licence (js/archives.js).

One footprint, two media, on one grid: WGS 84 / UTM zone 43N (EPSG:32643), 10 m pixels, 2400 x 1600 (24 x 16 km),
centred on the licence's approximate position, 47.17 N 76.93 E (studio/input/geo/licence-markers.json; the owner's
brief of 2026-11-03).

  satellite  Copernicus Sentinel-2 L2A true colour (B04, B03, B02 at 10 m) from one cloud-free late-summer scene, read
             from the scene's Cloud-Optimised GeoTIFFs (AWS open data, found through Element 84 Earth Search). Toned
             gently: shadows lifted, saturation 85%, a faint cool cast. A hillshade of the Copernicus DEM GLO-30, lit
             from the scene's own sun so relief and photograph agree, is multiplied in at 15%.
  archive    the survey sheet, warped onto the same grid from control points:
                 --archive SHEET --gcps POINTS.json [--tps] [--outline ANOMALY.geojson]
             POINTS.json is [{"px": col, "py": row, "lon": deg, "lat": deg}, ...] in the sheet's own pixels (at least
             six, spread over the sheet; QGIS's georeferencer .points file works once converted). ANOMALY.geojson is the
             anomaly the sheet marks, digitised in lon/lat. Until AREMCA supplies the sheet:
                 --placeholder
             scales assets/img/platform-archive.webp to cover the footprint with its red anomaly near the centre. That
             is NOT registered to the ground and the page must say so (the frame's placeholder tag).

Writes assets/sayak/{satellite,archive}-{1200,1800,2400}.webp, {satellite,archive}-tall-900.webp (master columns
750-1650, 900 x 1600, for phones) and studio/input/geo/sayak-footprint.json (grid, corners, graticule ticks, the
outline and the scene). The page copies the ticks and the outline from that file (index.html #fa).

Needs Python 3 with rasterio, numpy and Pillow (pip install rasterio numpy pillow) and cwebp on the PATH. Network:
the STAC API and the public COGs (range requests; about 40 MB).
Usage: python3 tools/make-sayak.py --placeholder [--scene S2A_43TFN_20260829_0_L2A] [--cache DIR]
       python3 tools/make-sayak.py --profiles-only assets/sayak/profiles.json   (the horizon edges only)
"""
import argparse, json, math, os, subprocess, sys, tempfile, urllib.request
import numpy as np
import rasterio
from rasterio.control import GroundControlPoint
from rasterio.enums import Resampling
from rasterio.transform import from_origin
from rasterio.warp import reproject, transform as warp_xy
from rasterio.windows import from_bounds
from PIL import Image

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
OUT = os.path.join(ROOT, 'assets/sayak')
CRS = 'EPSG:32643'
RES, W, H = 10, 2400, 1600
LON, LAT = 76.93, 47.17
TALL = (750, 1650)                      # master columns of the phone crop (900 x 1600)
WIDTHS = (1200, 1800, 2400)
STAC = 'https://earth-search.aws.element84.com/v1/collections/sentinel-2-l2a/items/'
DEM = 'https://copernicus-dem-30m.s3.amazonaws.com/Copernicus_DSM_COG_10_N{lat:02d}_00_E{lon:03d}_00_DEM/Copernicus_DSM_COG_10_N{lat:02d}_00_E{lon:03d}_00_DEM.tif'
QUALITY = {'satellite': 74, 'archive': 74}
ENV = dict(GDAL_DISABLE_READDIR_ON_OPEN='EMPTY_DIR', CPL_VSIL_CURL_ALLOWED_EXTENSIONS='.tif', GDAL_HTTP_MAX_RETRY='4')


def grid():
    (e,), (n,) = warp_xy('EPSG:4326', CRS, [LON], [LAT])
    e, n = round(e / RES) * RES, round(n / RES) * RES          # on the Sentinel-2 10 m grid
    left, top = e - W * RES / 2, n + H * RES / 2
    return from_origin(left, top, RES, RES), (left, top - H * RES, left + W * RES, top)


def scene_item(scene):
    with urllib.request.urlopen(STAC + scene, timeout=60) as r:
        return json.load(r)


def read_bands(item, bounds, cache):
    path = os.path.join(cache, item['id'] + '-rgb.npy')
    if os.path.exists(path):
        return np.load(path)
    out = []
    with rasterio.Env(**ENV):
        for key in ('red', 'green', 'blue'):
            with rasterio.open(item['assets'][key]['href']) as src:
                assert src.crs.to_string() == CRS and src.res == (RES, RES)
                a = src.read(1, window=from_bounds(*bounds, transform=src.transform), boundless=False)
                assert a.shape == (H, W), a.shape
                out.append(a)
    rgb = np.stack(out, -1)
    np.save(path, rgb)
    return rgb


def read_dem(dst_transform, bounds, cache):
    path = os.path.join(cache, 'dem-10m.npy')
    if os.path.exists(path):
        return np.load(path)
    lons, lats = warp_xy(CRS, 'EPSG:4326', [bounds[0], bounds[2], bounds[0], bounds[2]], [bounds[1], bounds[1], bounds[3], bounds[3]])
    z = np.full((H, W), np.nan, 'f4')
    with rasterio.Env(**ENV):
        for la in range(math.floor(min(lats)), math.floor(max(lats)) + 1):
            for lo in range(math.floor(min(lons)), math.floor(max(lons)) + 1):
                with rasterio.open(DEM.format(lat=la, lon=lo)) as src:
                    part = np.full((H, W), np.nan, 'f4')
                    reproject(rasterio.band(src, 1), part, dst_transform=dst_transform, dst_crs=CRS, dst_nodata=np.nan, resampling=Resampling.cubic)
                    z = np.where(np.isnan(z), part, z)
    assert not np.isnan(z).any(), 'DEM gap in the footprint'
    np.save(path, z)
    return z


def hillshade(z, azimuth, altitude):
    gy, gx = np.gradient(z.astype('f8'), RES)       # rows run south, columns east
    nx, ny, nz = -gx, gy, np.ones_like(gx)          # surface normal (east, north, up); dz/dnorth = -gy
    norm = np.sqrt(nx * nx + ny * ny + nz * nz)
    az, al = math.radians(azimuth), math.radians(altitude)
    lx, ly, lz = math.sin(az) * math.cos(al), math.cos(az) * math.cos(al), math.sin(al)
    return np.clip((nx * lx + ny * ly + nz * lz) / norm, 0, 1)


def tone(rgb, hs):
    refl = rgb.astype('f4') * 1e-4       # Earth Search's L2A COGs are already harmonised (no -0.1 offset; checked against TCI)
    lo, hi = np.percentile(refl, .2), np.percentile(refl, 99.8)
    v = np.clip((refl - lo) / (hi - lo), 0, 1) ** (1 / 1.5)
    v = v + .10 * (1 - v) * (1 - v) * v * 4          # lift the shadows
    lum = (v * [.2126, .7152, .0722]).sum(-1, keepdims=True)
    v = lum + .85 * (v - lum)                           # saturation 85%
    v = v * [.965, .985, 1.03] + [0, .004, .012]        # a faint cool cast, towards --night
    v = v * (.85 + .15 * hs[..., None])                 # hillshade, 15% multiply
    return np.clip(v * 255 + .5, 0, 255).astype('u1')


def red_mask(a):
    a = a.astype('i2')
    return (a[..., 0] > 150) & (a[..., 0] - a[..., 1] > 70) & (a[..., 0] - a[..., 2] > 40)


def outline_from_mask(mask, n=96):
    # the outer edge of a star-shaped region, sampled radially from its centroid, then lightly smoothed
    ys, xs = np.nonzero(mask)
    cy, cx = ys.mean(), xs.mean()
    ang = np.arctan2(ys - cy, xs - cx)
    rad = np.hypot(ys - cy, xs - cx)
    bins = ((ang + math.pi) / (2 * math.pi) * n).astype(int) % n
    r = np.zeros(n)
    for b in range(n):
        sel = rad[bins == b]
        r[b] = np.percentile(sel, 99) if sel.size else 0
    r = np.where(r == 0, np.interp(np.arange(n), np.arange(n)[r > 0], r[r > 0], period=n), r)
    k = range(-3, 4)                                  # a closing (max, then min, over 7 bins) bridges the gaps where
    r = np.max([np.roll(r, i) for i in k], 0)         # dark ink crosses the red line without growing the outline
    r = np.min([np.roll(r, i) for i in k], 0)
    r = (np.roll(r, 1) + 2 * r + np.roll(r, -1)) / 4
    t = (np.arange(n) + .5) / n * 2 * math.pi - math.pi
    return np.stack([cx + r * np.cos(t), cy + r * np.sin(t)], -1)


def placeholder_archive():
    src = np.asarray(Image.open(os.path.join(ROOT, 'assets/img/platform-archive.webp')).convert('RGB'))
    sh, sw = src.shape[:2]
    mask = red_mask(src)
    ys, xs = np.nonzero(mask)
    cx, cy = xs.mean(), ys.mean()
    s = max(W / sw, H / sh)                                       # cover the footprint, no more
    ox = min(0, max(W - sw * s, W / 2 - cx * s))                  # the anomaly as near the centre as cover allows
    oy = min(0, max(H - sh * s, H / 2 - cy * s))
    img = Image.fromarray(src).resize((round(sw * s), round(sh * s)), Image.LANCZOS)
    master = np.asarray(img)[round(-oy):round(-oy) + H, round(-ox):round(-ox) + W]
    pts = outline_from_mask(mask) * s + [ox, oy]
    return master, pts


def warped_archive(sheet, gcps_path, tps, outline_path, dst_transform):
    with rasterio.open(sheet) as src:
        bands = src.read()[:3]
    pts = json.load(open(gcps_path))
    assert len(pts) >= 6, 'give at least six control points, spread over the sheet'
    gcps = [GroundControlPoint(row=p['py'], col=p['px'], x=p['lon'], y=p['lat']) for p in pts]
    out = np.zeros((3, H, W), 'u1')
    opts = {'SRC_METHOD': 'GCP_TPS'} if tps else {}
    for i in range(3):
        reproject(bands[i], out[i], gcps=gcps, src_crs='EPSG:4326', dst_transform=dst_transform, dst_crs=CRS, resampling=Resampling.lanczos, **opts)
    outline = None
    if outline_path:
        ring = json.load(open(outline_path))
        geom = ring['features'][0]['geometry'] if 'features' in ring else ring.get('geometry', ring)
        lon, lat = zip(*geom['coordinates'][0])
        e, n = warp_xy('EPSG:4326', CRS, list(lon), list(lat))
        inv = ~dst_transform
        outline = np.array([inv * (x, y) for x, y in zip(e, n)])
    return np.moveaxis(out, 0, -1), outline


def webp(arr, path, q):
    with tempfile.NamedTemporaryFile(suffix='.png', delete=False) as t:
        Image.fromarray(arr).save(t.name)
    subprocess.run(['cwebp', '-quiet', '-q', str(q), '-m', '6', '-sharp_yuv', '-metadata', 'none', t.name, '-o', path], check=True)
    os.unlink(t.name)
    return os.path.getsize(path)


def export(name, master):
    sizes = {}
    for w in WIDTHS:
        a = master if w == W else np.asarray(Image.fromarray(master).resize((w, w * H // W), Image.LANCZOS))
        sizes[f'{name}-{w}.webp'] = webp(a, os.path.join(OUT, f'{name}-{w}.webp'), QUALITY[name])
    sizes[f'{name}-tall-900.webp'] = webp(np.ascontiguousarray(master[:, TALL[0]:TALL[1]]), os.path.join(OUT, f'{name}-tall-900.webp'), QUALITY[name] - 4)
    return sizes


def ticks(dst_transform, step=.05):
    # where round longitudes cross the top and bottom edges and round latitudes the left and right ones (meridians are
    # not parallel to the grid: the convergence here is about 1.4 degrees)
    def to_px(e, n):
        c, r = ~dst_transform * (e, n)
        return c, r
    def lonlat(c, r):
        e, n = dst_transform * (c, r)
        (lo,), (la,) = warp_xy(CRS, 'EPSG:4326', [e], [n])
        return lo, la
    def solve(f, a, b, want):
        for _ in range(60):
            m = (a + b) / 2
            if (f(a) - want) * (f(m) - want) <= 0: b = m
            else: a = m
        return (a + b) / 2
    out = {}
    for edge, fixed in (('top', 0), ('bottom', H)):
        lo0, lo1 = lonlat(0, fixed)[0], lonlat(W, fixed)[0]
        vals = [round(v * step, 4) for v in range(math.ceil(lo0 / step), math.floor(lo1 / step) + 1)]
        out[edge] = [{'v': v, 't': round(solve(lambda c: lonlat(c, fixed)[0], 0, W, v) / W, 5)} for v in vals]
    for edge, fixed in (('left', 0), ('right', W)):
        la0, la1 = lonlat(fixed, H)[1], lonlat(fixed, 0)[1]
        vals = [round(v * step, 4) for v in range(math.ceil(la0 / step), math.floor(la1 / step) + 1)]
        out[edge] = [{'v': v, 't': round(solve(lambda r: lonlat(fixed, r)[1], H, 0, v) / H, 5)} for v in vals]
    corners = {k: [round(x, 5) for x in lonlat(c, r)] for k, (c, r) in {'nw': (0, 0), 'ne': (W, 0), 'sw': (0, H), 'se': (W, H)}.items()}
    return out, corners


PROFILE_LATS = (47.12, 47.14, 47.16, 47.18)
PROFILE_SAMPLES = 160


def profiles(out_path):
    """The page's horizon edges (index.html .edge): four west-east elevation transects of the Copernicus DEM GLO-30
    across the footprint, at PROFILE_LATS, PROFILE_SAMPLES points each between the footprint's inner west and east
    edges. Each is smoothed with a 3-point mean and scaled to y in [10, 100] in a 0 0 1600 100 viewBox (100 is the
    baseline, the highest point of that transect is y = 10). Reads the DEM tiles' Cloud-Optimised GeoTIFFs directly
    (range requests, a few MB). Writes the path strings and their metadata to out_path."""
    _, bounds = grid()
    lons, _ = warp_xy(CRS, 'EPSG:4326', [bounds[0], bounds[0], bounds[2], bounds[2]], [bounds[1], bounds[3], bounds[1], bounds[3]])
    west, east = max(lons[0], lons[1]), min(lons[2], lons[3])        # inside the footprint at every latitude
    srcs = {}
    with rasterio.Env(**ENV):
        try:
            for lo in range(math.floor(west), math.floor(east) + 1):
                srcs[lo] = rasterio.open(DEM.format(lat=47, lon=lo))
            rows = []
            for lat in PROFILE_LATS:
                pts = [(west + (east - west) * i / (PROFILE_SAMPLES - 1), lat) for i in range(PROFILE_SAMPLES)]
                z = np.array([next(srcs[math.floor(lon)].sample([(lon, la)]))[0] for lon, la in pts], 'f8')
                z = np.concatenate([[z[0]], (z[:-2] + z[1:-1] + z[2:]) / 3, [z[-1]]])
                lo_m, hi_m = float(z.min()), float(z.max())
                y = 100 - 90 * (z - lo_m) / (hi_m - lo_m)
                xs = [1600 * i / (PROFILE_SAMPLES - 1) for i in range(PROFILE_SAMPLES)]
                d = 'M0 100L' + ' '.join(f'{x:.1f} {v:.1f}' for x, v in zip(xs, y)) + ' 1600 100Z'  # one lineto, implicit after it
                rows.append({'lat': lat, 'minM': round(lo_m), 'maxM': round(hi_m), 'd': d})
        finally:
            for s in srcs.values():
                s.close()
    record = {
        'note': 'Written by tools/make-sayak.py --profiles-only. The horizon edges of index.html (.edge), decorative and aria-hidden.',
        'source': 'Copernicus DEM GLO-30 (COG, AWS open data), tiles ' + ', '.join(DEM.format(lat=47, lon=lo).split('/')[-1] for lo in sorted(srcs)),
        'notice': 'Produced using Copernicus WorldDEM-30 © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved.',
        'lonRange': [round(west, 5), round(east, 5)], 'samples': PROFILE_SAMPLES, 'smoothing': '3-point mean',
        'viewBox': '0 0 1600 100', 'scale': 'per transect: its lowest point on y = 100, its highest on y = 10',
        'profiles': rows,
    }
    os.makedirs(os.path.dirname(os.path.abspath(out_path)), exist_ok=True)
    with open(out_path, 'w') as f:
        json.dump(record, f, indent=1, ensure_ascii=False); f.write('\n')
    for r in rows: print(f"{r['lat']:.2f} N  {r['minM']}-{r['maxM']} m")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--scene', default='S2A_43TFN_20260829_0_L2A')
    ap.add_argument('--cache', default=os.path.join(tempfile.gettempdir(), 'aremca-sayak'))
    ap.add_argument('--placeholder', action='store_true')
    ap.add_argument('--archive'); ap.add_argument('--gcps'); ap.add_argument('--tps', action='store_true'); ap.add_argument('--outline')
    ap.add_argument('--profiles-only', metavar='OUT.json', help='write only the four DEM transects for the horizon edges')
    a = ap.parse_args()
    if a.profiles_only:
        return profiles(a.profiles_only)
    if not a.placeholder and not (a.archive and a.gcps):
        sys.exit('give --archive SHEET --gcps POINTS.json, or --placeholder')
    os.makedirs(a.cache, exist_ok=True); os.makedirs(OUT, exist_ok=True)
    tf, bounds = grid()
    item = scene_item(a.scene)
    p = item['properties']
    rgb = read_bands(item, bounds, a.cache)
    hs = hillshade(read_dem(tf, bounds, a.cache), p['view:sun_azimuth'], p['view:sun_elevation'])
    sizes = export('satellite', tone(rgb, hs))
    if a.placeholder:
        arc, outline = placeholder_archive()
    else:
        arc, outline = warped_archive(a.archive, a.gcps, a.tps, a.outline, tf)
    sizes.update(export('archive', arc))
    tk, corners = ticks(tf)
    record = {
        'note': 'Written by tools/make-sayak.py. Pixel positions are in the 2400 x 1600 master; t is a fraction of the edge.',
        'crs': CRS, 'resolutionM': RES, 'size': [W, H], 'boundsUTM': list(bounds), 'centre': [LON, LAT], 'corners': corners,
        'tallCrop': list(TALL), 'ticks': tk,
        'scene': {'id': item['id'], 'datetime': p['datetime'], 'cloudCover': p['eo:cloud_cover'], 'sunAzimuth': p['view:sun_azimuth'],
                  'sunElevation': p['view:sun_elevation'], 'product': p.get('s2:product_uri'), 'bands': ['B04', 'B03', 'B02'],
                  'hrefs': [item['assets'][k]['href'] for k in ('red', 'green', 'blue')]},
        'dem': 'Copernicus DEM GLO-30 (COG, AWS open data), tiles ' + ', '.join(sorted({DEM.format(lat=47, lon=76).split('/')[-1], DEM.format(lat=47, lon=77).split('/')[-1]})),
        'archive': 'PLACEHOLDER: assets/img/platform-archive.webp scaled to cover; not registered' if a.placeholder else {'sheet': a.archive, 'gcps': a.gcps, 'tps': a.tps},
        'outline': None if outline is None else {'source': 'red anomaly of the placeholder (colour threshold)' if a.placeholder else a.outline,
                                                 'path': 'M' + 'L'.join(f'{x:.0f} {y:.0f}' for x, y in outline) + 'Z',
                                                 'centre': [round(float(outline[:, 0].mean())), round(float(outline[:, 1].mean()))],
                                                 'box': [round(float(outline[:, 0].min())), round(float(outline[:, 1].min())), round(float(outline[:, 0].max())), round(float(outline[:, 1].max()))]},
        'bytes': sizes,
    }
    with open(os.path.join(ROOT, 'studio/input/geo/sayak-footprint.json'), 'w') as f:
        json.dump(record, f, indent=1, ensure_ascii=False); f.write('\n')
    for k, v in sizes.items(): print(f'{k:28s} {v / 1024:7.1f} KB')
    print('2400 pair', round((sizes['satellite-2400.webp'] + sizes['archive-2400.webp']) / 1024), 'KB; tall pair', round((sizes['satellite-tall-900.webp'] + sizes['archive-tall-900.webp']) / 1024), 'KB')


if __name__ == '__main__':
    main()
