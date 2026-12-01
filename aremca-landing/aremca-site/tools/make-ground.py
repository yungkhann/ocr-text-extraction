#!/usr/bin/env python3
"""AREMCA - satellite plates of the ground at each licence (2026-11-15, CEO redesign).

For each licence, one cloud-free late-summer Copernicus Sentinel-2 L2A scene, read from its Cloud-Optimised GeoTIFFs
(AWS open data, found through Element 84 Earth Search), on a 10 m grid in the licence's own UTM zone, centred on the
licence's APPROXIMATE position (the data-lat/data-lon of the licence buttons, studio/input/geo/licence-markers.json).
Two renderings of the same pixels:

  true   red, green, blue (B04, B03, B02), toned as tools/make-sayak.py tones the Sayak satellite;
  swir   the common "geology" composite: short-wave infrared 2, short-wave infrared 1, blue (B12, B11, B02; the two
         SWIR bands are 20 m, resampled bilinearly to the 10 m grid). Bare rock types that look alike to the eye
         separate by colour. This is an ILLUSTRATION OF AN INPUT the platform layers in, not AREMCA's analysis, and the
         page must say so.

For Sayak the grid is exactly tools/make-sayak.py's (2400 x 1600, EPSG:32643, same scene), so the SWIR plate registers
pixel for pixel with assets/sayak/satellite-*.webp. The other three are 1600 x 1000 (16 x 10 km).

Writes assets/ground/<site>-{true,swir}-<w>.webp and studio/input/geo/ground-plates.json (scene ids, dates, grids).
Needs Python 3 with rasterio, numpy, Pillow, and cwebp on the PATH. Network: the STAC API and the public COGs (range
requests, a few MB per site).
Usage: python3 tools/make-ground.py [--only sayak,kyzylsay] [--cache DIR]
"""
import argparse, json, math, os, subprocess, tempfile, urllib.request
import numpy as np
import rasterio
from rasterio.enums import Resampling
from rasterio.transform import from_origin
from rasterio.warp import reproject, transform as warp_xy
from rasterio.windows import from_bounds
from PIL import Image

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
OUT = os.path.join(ROOT, 'assets/ground')
SEARCH = 'https://earth-search.aws.element84.com/v1/search'
ITEM = 'https://earth-search.aws.element84.com/v1/collections/sentinel-2-l2a/items/'
ENV = dict(GDAL_DISABLE_READDIR_ON_OPEN='EMPTY_DIR', CPL_VSIL_CURL_ALLOWED_EXTENSIONS='.tif', GDAL_HTTP_MAX_RETRY='4')
RES = 10

# name, lat, lon (licence-markers.json), grid (w, h), fixed scene or None, output widths
SITES = {
    'sayak':    (47.17, 76.93, (2400, 1600), 'S2A_43TFN_20260829_0_L2A', (1200, 1800, 2400)),
    'kyzylsay': (49.8159, 59.102, (1600, 1000), None, (800, 1600)),
    'tleumbet': (50.8236, 76.9335, (1600, 1000), None, (800, 1600)),
    'ishimski': (51.2547, 66.4905, (1600, 1000), None, (800, 1600)),
}


def utm(lon, lat):
    return f'EPSG:{32600 + int((lon + 180) // 6) + 1}'


def grid(lon, lat, w, h, crs):
    (e,), (n,) = warp_xy('EPSG:4326', crs, [lon], [lat])
    e, n = round(e / RES) * RES, round(n / RES) * RES
    left, top = e - w * RES / 2, n + h * RES / 2
    return from_origin(left, top, RES, RES), (left, top - h * RES, left + w * RES, top)


def get(url, body=None):
    req = urllib.request.Request(url, data=json.dumps(body).encode() if body else None,
                                 headers={'Content-Type': 'application/json'} if body else {})
    with urllib.request.urlopen(req, timeout=90) as r:
        return json.load(r)


def candidates(lon, lat, crs):
    # cloud-free late-summer scenes over the point, least cloud first; only tiles in the licence's own UTM zone
    body = {'collections': ['sentinel-2-l2a'], 'intersects': {'type': 'Point', 'coordinates': [lon, lat]},
            'datetime': '2026-07-15T00:00:00Z/2026-09-30T23:59:59Z', 'limit': 50,
            'query': {'eo:cloud_cover': {'lt': 2}}}
    items = get(SEARCH, body)['features']
    items = [i for i in items if f"EPSG:{i['properties'].get('proj:epsg', 0)}" == crs or crs.endswith(str(i['properties'].get('proj:code', '')).split(':')[-1])]
    items.sort(key=lambda i: (i['properties'].get('eo:cloud_cover', 100), -int(i['properties']['datetime'][:10].replace('-', ''))))
    return items


def read(item, keys, bounds, shape, crs, cache):
    path = os.path.join(cache, f"{item['id']}-{'-'.join(keys)}-{int(bounds[0])}-{int(bounds[1])}.npy")
    if os.path.exists(path):
        return np.load(path)
    out = []
    dst_transform = from_origin(bounds[0], bounds[3], RES, RES)
    with rasterio.Env(**ENV):
        for key in keys:
            with rasterio.open(item['assets'][key]['href']) as src:
                assert src.crs.to_string() == crs, (src.crs, crs)
                if src.res == (RES, RES):
                    a = src.read(1, window=from_bounds(*bounds, transform=src.transform), boundless=False)
                    assert a.shape == shape, (a.shape, shape)
                else:  # the 20 m short-wave infrared bands, onto the 10 m grid
                    a = np.zeros(shape, 'f4')
                    reproject(rasterio.band(src, 1), a, dst_transform=dst_transform, dst_crs=crs, resampling=Resampling.bilinear)
                nod = (a == 0).mean()
                assert nod < .002, f'{key}: {nod:.1%} empty pixels (scene edge)'
                out.append(a.astype('f4'))
    arr = np.stack(out, -1)
    np.save(path, arr)
    return arr


def clouds(item, bounds):
    # share of the window that the scene's own classification (SCL, 20 m) marks as cloud shadow, cloud or cirrus
    with rasterio.Env(**ENV):
        with rasterio.open(item['assets']['scl']['href']) as src:
            a = src.read(1, window=from_bounds(*bounds, transform=src.transform))
    return float(np.isin(a, (3, 8, 9, 10)).mean())


def stretch(refl, lo_p=.3, hi_p=99.7, gamma=1.4):
    lo, hi = np.percentile(refl, lo_p, axis=(0, 1)), np.percentile(refl, hi_p, axis=(0, 1))
    return np.clip((refl - lo) / (hi - lo), 0, 1) ** (1 / gamma)


def tone_true(arr):
    refl = arr * 1e-4
    lo, hi = np.percentile(refl, .2), np.percentile(refl, 99.8)
    v = np.clip((refl - lo) / (hi - lo), 0, 1) ** (1 / 1.5)
    v = v + .10 * (1 - v) * (1 - v) * v * 4
    lum = (v * [.2126, .7152, .0722]).sum(-1, keepdims=True)
    v = lum + .85 * (v - lum)
    v = v * [.965, .985, 1.03] + [0, .004, .012]
    return np.clip(v * 255 + .5, 0, 255).astype('u1')


def tone_swir(arr):
    # per-band stretch (each band's own range, so the composite's colour carries the band ratios), slightly desaturated
    v = stretch(arr * 1e-4, .5, 99.5, 1.25)
    lum = (v * [.2126, .7152, .0722]).sum(-1, keepdims=True)
    v = lum + .9 * (v - lum)
    return np.clip(v * 255 + .5, 0, 255).astype('u1')


def webp(arr, path, q):
    tmp = path + '.png'
    Image.fromarray(arr).save(tmp)
    subprocess.run(['cwebp', '-quiet', '-q', str(q), '-sharp_yuv', '-m', '6', tmp, '-o', path], check=True)
    os.remove(tmp)


def export(name, kind, master, widths):
    for w in widths:
        h = round(master.shape[0] * w / master.shape[1])
        img = master if w == master.shape[1] else np.asarray(Image.fromarray(master).resize((w, h), Image.LANCZOS))
        webp(img, os.path.join(OUT, f'{name}-{kind}-{w}.webp'), 72 if kind == 'true' else 70)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--only')
    ap.add_argument('--cache', default=os.path.join(tempfile.gettempdir(), 'aremca-ground'))
    a = ap.parse_args()
    os.makedirs(OUT, exist_ok=True); os.makedirs(a.cache, exist_ok=True)
    rec_path = os.path.join(ROOT, 'studio/input/geo/ground-plates.json')
    rec = json.load(open(rec_path)) if os.path.exists(rec_path) else {'note': 'Written by tools/make-ground.py.', 'sites': {}}
    for name, (lat, lon, (w, h), scene, widths) in SITES.items():
        if a.only and name not in a.only.split(','):
            continue
        crs = utm(lon, lat)
        transform, bounds = grid(lon, lat, w, h, crs)
        items = [get(ITEM + scene)] if scene else candidates(lon, lat, crs)
        for item in items:
            try:
                # a scene can be under 2% cloud over its whole tile and still have a cloud over this window
                if not scene:
                    c = clouds(item, bounds)
                    assert c < .0005, f'{c:.2%} of the window is cloud or cloud shadow'
                rgb = read(item, ('red', 'green', 'blue'), bounds, (h, w), crs, a.cache)
                swir = read(item, ('swir22', 'swir16', 'blue'), bounds, (h, w), crs, a.cache)
                break
            except AssertionError as e:
                print(f'{name}: skip {item["id"]}: {e}')
        else:
            raise SystemExit(f'{name}: no usable scene')
        export(name, 'true', tone_true(rgb), widths)
        export(name, 'swir', tone_swir(swir), widths)
        lons, lats = warp_xy(crs, 'EPSG:4326', [bounds[0], bounds[2], bounds[0], bounds[2]], [bounds[3], bounds[3], bounds[1], bounds[1]])
        # (keeps what other tools add to the record, such as tools/make-relief.py's relief block)
        rec['sites'][name] = {**rec['sites'].get(name, {}), 'scene': item['id'], 'date': item['properties']['datetime'][:10], 'crs': crs, 'size': [w, h],
                              'resolutionM': RES, 'centre': [lon, lat], 'centreIsApproximate': True,
                              'corners': {k: [round(lons[i], 5), round(lats[i], 5)] for i, k in enumerate(('nw', 'ne', 'sw', 'se'))},
                              'cloudCover': item['properties'].get('eo:cloud_cover'),
                              'composites': {'true': 'B04 B03 B02', 'swir': 'B12 B11 B02 (20 m SWIR resampled to 10 m)'}}
        print(f"{name}: {item['id']} {rec['sites'][name]['date']} cloud {rec['sites'][name]['cloudCover']}")
    json.dump(rec, open(rec_path, 'w'), indent=1)


if __name__ == '__main__':
    main()
