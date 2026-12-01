// Builds the terrain textures that both Kazakhstan maps share (js/terrain.js), from public data:
//   elevation  NOAA ETOPO1, 1 arc-minute, ice surface (Amante & Eakins 2009), subset from NOAA ERDDAP (etopo180).
//              Licence in the dataset metadata: "The data may be used and redistributed for free".
//   colour     NASA Blue Marble: Next Generation (BlueMarble_NextGeneration, 500 m, no baked relief), from NASA GIBS.
//              Credit "NASA Earth Observatory"; see studio/input/licences/nasa-blue-marble.md (decision register D8).
//   borders    Natural Earth: Kazakhstan at 1:10m (studio/input/geo/kz-border.json) and the world at 1:50m
//              (studio/input/geo/countries-50m.json, world-atlas TopoJSON). Public domain.
// Every output is plate carree over BOUNDS (texture top = north), power-of-two sized for WebGL mipmaps:
//   assets/terrain/colour-4096.webp, colour-2048.webp
//       the satellite colour with a hillshade from ETOPO1 baked in (sun from the north-west), lightly graded;
//   assets/terrain/borders-2048.webp (lossless)
//       R  signed distance to Kazakhstan's border, 128 + 8 per texel, inside positive (the copper hairline and the
//          country mask: js/terrain.js draws the line at the zero crossing, so it stays one even width at any zoom);
//       G  distance to every other international border, 16 per texel, saturating at 16 texels.
//       Distances are exact (point to segment), in texels of this texture.
//   assets/terrain/elevation-2048.webp (greyscale)
//       255 * sqrt(h / 7000 m), water and land below sea level at 0: the 3D relief and the screening stage's contours.
// Kazakhstan includes the Baikonur lease: Natural Earth draws it as a separate map unit (a hole in the 1:10m outline),
// but it is Kazakh territory leased to Russia, so the hole ring is dropped and no copper line circles it.
// One browser launch; cwebp encodes.
//
// Usage: node tools/make-terrain.mjs [--cache <dir for the raw downloads>]
import { createRequire } from 'node:module';
import { mkdir, readFile, writeFile, stat } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
const require = createRequire(resolve('tooling/visual-qa/package.json'));
const { chromium } = require('playwright');

const args = process.argv.slice(2);
const cache = resolve(args.includes('--cache') ? args[args.indexOf('--cache') + 1] : join(tmpdir(), 'aremca-terrain'));
await mkdir(cache, { recursive: true });
await mkdir('assets/terrain', { recursive: true });

// west, south, east, north; js/terrain.js uses the same numbers
const BOUNDS = [38, 34, 96, 60];
const [W, S, E, N] = BOUNDS;

/* ---------- downloads (cached) ---------- */
const ETOPO = join(cache, `etopo1-${W}-${S}-${E}-${N}.nc`);
const BM = join(cache, `bluemarble-ng-${W}-${S}-${E}-${N}-8192.jpg`);
async function get(url, file, type) {
  if (await stat(file).catch(() => null)) return;
  const res = await fetch(url);
  if (!res.ok || !(res.headers.get('content-type') || '').includes(type)) throw new Error(`${res.status} ${res.headers.get('content-type')} for ${url}`);
  await writeFile(file, Buffer.from(await res.arrayBuffer()));
  console.log(`downloaded ${file} (${((await stat(file)).size / 1048576).toFixed(1)} MB) from ${url}`);
}
await get(`https://upwell.pfeg.noaa.gov/erddap/griddap/etopo180.nc?altitude%5B(${S}):1:(${N})%5D%5B(${W}):1:(${E})%5D`, ETOPO, 'netcdf');
await get('https://gibs.earthdata.nasa.gov/wms/epsg4326/best/wms.cgi?SERVICE=WMS&REQUEST=GetMap&VERSION=1.3.0&LAYERS=BlueMarble_NextGeneration' +
  `&STYLES=&CRS=EPSG:4326&FORMAT=image/jpeg&BBOX=${S},${W},${N},${E}&WIDTH=8192&HEIGHT=3672`, BM, 'jpeg');

/* ---------- netCDF-3 (classic or 64-bit offset), enough to read one gridded variable ---------- */
function readNetCDF(buf, want) {
  const v = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
  if (buf.toString('latin1', 0, 3) !== 'CDF') throw new Error('not netCDF-3');
  const version = buf[3]; let o = 8;
  const u32 = () => { const x = v.getUint32(o); o += 4; return x; };
  const name = () => { const n = u32(), s = buf.toString('utf8', o, o + n); o += Math.ceil(n / 4) * 4; return s; };
  const SIZE = { 1: 1, 2: 1, 3: 2, 4: 4, 5: 4, 6: 8 };
  const skipAtts = () => { const tag = u32(), n = u32(); if (!tag) return; for (let i = 0; i < n; i++) { name(); const t = u32(), k = u32(); o += Math.ceil(k * SIZE[t] / 4) * 4; } };
  const dims = []; { const tag = u32(), n = u32(); for (let i = 0; tag && i < n; i++) dims.push({ name: name(), len: u32() }); }
  skipAtts();
  const vars = {}; { const tag = u32(), n = u32();
    for (let i = 0; tag && i < n; i++) {
      const nm = name(), nd = u32(), ids = []; for (let j = 0; j < nd; j++) ids.push(u32());
      skipAtts(); const type = u32(); u32(); const begin = version === 2 ? Number(v.getBigUint64((o += 8) - 8)) : u32();
      vars[nm] = { shape: ids.map(id => dims[id].len), type, begin };
    } }
  const read = (nm) => { const x = vars[nm], n = x.shape.reduce((a, b) => a * b, 1), out = new Float64Array(n), sz = SIZE[x.type];
    const get = { 1: p => v.getInt8(p), 3: p => v.getInt16(p), 4: p => v.getInt32(p), 5: p => v.getFloat32(p), 6: p => v.getFloat64(p) }[x.type];
    for (let i = 0; i < n; i++) out[i] = get(x.begin + i * sz); return { data: out, shape: x.shape }; };
  return { lat: read('latitude').data, lon: read('longitude').data, z: read(want) };
}
const nc = readNetCDF(await readFile(ETOPO), 'altitude');
const [rows, cols] = nc.z.shape;
if (Math.abs(nc.lat[0] - S) > 1e-6 || Math.abs(nc.lon[0] - W) > 1e-6 || Math.abs(nc.lat[rows - 1] - N) > 1e-6 || Math.abs(nc.lon[cols - 1] - E) > 1e-6)
  throw new Error(`unexpected ETOPO1 extent ${nc.lat[0]}..${nc.lat[rows - 1]}, ${nc.lon[0]}..${nc.lon[cols - 1]}`);
const elev = new Int16Array(rows * cols); for (let i = 0; i < elev.length; i++) elev[i] = nc.z.data[i];
let zmin = 1e9, zmax = -1e9; for (const h of elev) { zmin = Math.min(zmin, h); zmax = Math.max(zmax, h); }
console.log(`ETOPO1 ${cols}x${rows} (south row first), ${zmin} to ${zmax} m`);

/* ---------- borders, in lon/lat ---------- */
// the Baikonur hole: the one small ring around 63.4°E, 46.0°N (the others are Caspian islands)
const kzRings = JSON.parse(await readFile('studio/input/geo/kz-border.json', 'utf8')).filter(r => {
  const lon = r.reduce((a, p) => a + p[0], 0) / r.length, lat = r.reduce((a, p) => a + p[1], 0) / r.length;
  return !(r.length < 200 && Math.abs(lon - 63.4) < .5 && Math.abs(lat - 46) < .5);
});
if (kzRings.length !== 6) throw new Error(`expected the mainland and five islands after dropping Baikonur, got ${kzRings.length} rings`);
// every other international border: the world-atlas arcs shared by two different countries, minus Kazakhstan's own
// (an arc used by one country only is a coastline)
const world = JSON.parse(await readFile('studio/input/geo/countries-50m.json', 'utf8'));
const otherLines = (() => {
  const [sx, sy] = world.transform ? world.transform.scale : [1, 1], [tx, ty] = world.transform ? world.transform.translate : [0, 0];
  const arcs = world.arcs.map(a => { let x = 0, y = 0; return a.map(([dx, dy]) => world.transform ? [(x += dx) * sx + tx, (y += dy) * sy + ty] : [dx, dy]); });
  const users = arcs.map(() => new Set());
  for (const g of world.objects.countries.geometries) {
    const rings = g.type === 'Polygon' ? g.arcs : g.type === 'MultiPolygon' ? g.arcs.flat() : [];
    for (const ring of rings) for (const i of ring) users[i < 0 ? ~i : i].add(g);
  }
  return arcs.filter((a, i) => users[i].size === 2 && ![...users[i]].some(g => g.id === '398'));
})();

const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  const files = { '/bm.jpg': BM };
  await page.route('http://terrain.local/**', route => {
    const p = new URL(route.request().url()).pathname;
    if (p === '/elev.bin') return route.fulfill({ body: Buffer.from(elev.buffer), contentType: 'application/octet-stream' });
    return files[p] ? route.fulfill({ path: files[p] }) : route.fulfill({ status: 200, contentType: 'text/html', body: '<!doctype html><title>terrain</title>' });
  });
  await page.goto('http://terrain.local/');
  await page.evaluate(async ({ BOUNDS, rows, cols, kzRings, otherLines }) => {
    const [W, S, E, N] = BOUNDS;
    const elev = new Int16Array(await (await fetch('/elev.bin')).arrayBuffer());
    // bilinear elevation at a lon/lat (grid nodes at whole arc-minutes, south row first)
    const H = (lon, lat) => {
      const fx = Math.min(cols - 1.001, Math.max(0, (lon - W) * 60)), fy = Math.min(rows - 1.001, Math.max(0, (lat - S) * 60));
      const x = fx | 0, y = fy | 0, tx = fx - x, ty = fy - y, i = y * cols + x;
      return (elev[i] * (1 - tx) + elev[i + 1] * tx) * (1 - ty) + (elev[i + cols] * (1 - tx) + elev[i + cols + 1] * tx) * ty;
    };
    window.__T = { H, W, S, E, N, kzRings, otherLines };
  }, { BOUNDS, rows, cols, kzRings, otherLines });

  /* colour: Blue Marble resampled, multiplied by a multi-directional hillshade, lightly graded */
  const colour = await page.evaluate(async () => {
    const { H, W, S, E, N } = window.__T, w = 4096, h = 2048;
    const im = new Image(); im.src = '/bm.jpg'; await im.decode();
    const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d');
    x.imageSmoothingQuality = 'high'; x.drawImage(im, 0, 0, w, h);
    const img = x.getImageData(0, 0, w, h), px = img.data;
    const R = 6371000, D2R = Math.PI / 180, dlon = (E - W) / w, dlat = (N - S) / h, Z = 3.2; // Z: relief exaggeration for shading only
    // sun azimuths (clockwise from north) and weights: the cartographic north-west light, softened by two neighbours
    const SUNS = [[315, .6], [270, .2], [360, .2]].map(([az, k]) => [Math.sin(az * D2R), Math.cos(az * D2R), k]), ALT = 42 * D2R;
    const ca = Math.cos(ALT), sa = Math.sin(ALT), flat = sa;
    for (let j = 0, i = 0; j < h; j++) {
      const lat = N - (j + .5) * dlat, mx = R * Math.cos(lat * D2R) * dlon * D2R, my = R * dlat * D2R;
      for (let k = 0; k < w; k++, i += 4) {
        const lon = W + (k + .5) * dlon;
        const gx = (H(lon + dlon, lat) - H(lon - dlon, lat)) / (2 * mx) * Z, gy = (H(lon, lat + dlat) - H(lon, lat - dlat)) / (2 * my) * Z;
        // surface normal (-gx, -gy, 1); shade = weighted Lambert against each sun
        const nl = Math.hypot(gx, gy, 1); let s = 0;
        for (const [ex, ny, wt] of SUNS) s += wt * Math.max(0, (-gx * ex * ca - gy * ny * ca + sa) / nl);
        const shade = Math.min(1.28, Math.max(.42, s / flat));
        let r = px[i], g = px[i + 1], b = px[i + 2];
        // grade: slightly less saturated and a touch warmer, so steppe reads sandstone rather than lime
        const l = .2126 * r + .7152 * g + .0722 * b;
        r = l + (r - l) * .86; g = l + (g - l) * .8; b = l + (b - l) * .84;
        r *= 1.03; b *= .96;
        const m = .18 + .82 * shade;
        px[i] = r * m; px[i + 1] = g * m; px[i + 2] = b * m; px[i + 3] = 255;
      }
    }
    x.putImageData(img, 0, 0);
    const half = document.createElement('canvas'); half.width = 2048; half.height = 1024;
    const hx = half.getContext('2d'); hx.imageSmoothingQuality = 'high'; hx.drawImage(c, 0, 0, 2048, 1024);
    return { big: c.toDataURL('image/png').split(',')[1], small: half.toDataURL('image/png').split(',')[1] };
  });

  /* fields: exact distances to the borders, plus the elevation */
  const fields = await page.evaluate(() => {
    const { H, W, S, E, N, kzRings, otherLines } = window.__T, w = 2048, h = 1024;
    const P = ([lon, lat]) => [(lon - W) / (E - W) * w, (N - lat) / (N - S) * h]; // texel space (texel centres at .5)
    // segments into a coarse grid, so each texel only tests the few segments near it
    function index(lines, cell) {
      const grid = new Map(), segs = [];
      for (const line of lines) for (let i = 1; i < line.length; i++) {
        const a = P(line[i - 1]), b = P(line[i]); segs.push([a[0], a[1], b[0], b[1]]);
        const s = segs.length - 1, x0 = Math.floor(Math.min(a[0], b[0]) / cell), x1 = Math.floor(Math.max(a[0], b[0]) / cell),
          y0 = Math.floor(Math.min(a[1], b[1]) / cell), y1 = Math.floor(Math.max(a[1], b[1]) / cell);
        for (let gx = x0; gx <= x1; gx++) for (let gy = y0; gy <= y1; gy++) { const key = gx * 4096 + gy; (grid.get(key) || grid.set(key, []).get(key)).push(s); }
      }
      return (x, y, reach) => {
        let best = reach; const gx0 = Math.floor((x - reach) / cell), gx1 = Math.floor((x + reach) / cell), gy0 = Math.floor((y - reach) / cell), gy1 = Math.floor((y + reach) / cell);
        for (let gx = gx0; gx <= gx1; gx++) for (let gy = gy0; gy <= gy1; gy++) for (const s of grid.get(gx * 4096 + gy) || []) {
          const [ax, ay, bx, by] = segs[s], dx = bx - ax, dy = by - ay, l2 = dx * dx + dy * dy;
          const t = l2 ? Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / l2)) : 0;
          best = Math.min(best, Math.hypot(x - ax - t * dx, y - ay - t * dy));
        }
        return best;
      };
    }
    const kzRingsClosed = kzRings.map(r => (r[0][0] === r[r.length - 1][0] && r[0][1] === r[r.length - 1][1]) ? r : r.concat([r[0]]));
    const kzDist = index(kzRingsClosed, 8);
    // inside test by even-odd fill of every ring (the islands are their own rings)
    const mc = document.createElement('canvas'); mc.width = w; mc.height = h; const mx = mc.getContext('2d');
    mx.fillStyle = '#fff'; mx.beginPath();
    for (const r of kzRingsClosed) r.forEach((p, i) => { const [x, y] = P(p); i ? mx.lineTo(x, y) : mx.moveTo(x, y); });
    mx.fill('evenodd'); const mask = mx.getImageData(0, 0, w, h).data;
    const pip = (x, y) => { let c = false; for (const r of kzRingsClosed) for (let i = 0, j = r.length - 1; i < r.length; j = i++) {
      const a = P(r[i]), b = P(r[j]); if ((a[1] > y) !== (b[1] > y) && x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; };
    const otherDist = index(otherLines, 8);
    const out = new ImageData(w, h), px = out.data, ele = new ImageData(w, h), ep = ele.data;
    for (let j = 0, i = 0; j < h; j++) for (let k = 0; k < w; k++, i += 4) {
      const x = k + .5, y = j + .5;
      const d = kzDist(x, y, 16);
      let inside = mask[i] > 127;
      if (d < 1.5) inside = pip(x, y);
      px[i] = Math.round(Math.max(0, Math.min(255, 128 + (inside ? d : -d) * 8)));
      px[i + 1] = Math.round(Math.min(255, otherDist(x, y, 16) * 16));
      px[i + 2] = 0; px[i + 3] = 255;
      const lon = W + x / w * (E - W), lat = N - y / h * (N - S);
      ep[i] = ep[i + 1] = ep[i + 2] = Math.round(255 * Math.sqrt(Math.max(0, Math.min(7000, H(lon, lat))) / 7000)); ep[i + 3] = 255;
    }
    const png = im => { const c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d').putImageData(im, 0, 0); return c.toDataURL('image/png').split(',')[1]; };
    return { borders: png(out), elevation: png(ele) };
  });

  const enc = async (b64, name, opts) => {
    const tmp = join(cache, name.replace('.webp', '.png')), out = `assets/terrain/${name}`;
    await writeFile(tmp, Buffer.from(b64, 'base64'));
    execFileSync('cwebp', ['-quiet', ...opts, tmp, '-o', out]);
    console.log(`${out} ${((await stat(out)).size / 1024).toFixed(0)} KB`);
  };
  await enc(colour.big, 'colour-4096.webp', ['-m', '6', '-sharp_yuv', '-q', '60']);   // q60: no visible loss at 1:1, and a selected licence stays inside the page budget
  await enc(colour.small, 'colour-2048.webp', ['-m', '6', '-sharp_yuv', '-q', '74']);
  // lossless: the channels are data, and lossy WebP would mix them through its colour conversion
  await enc(fields.borders, 'borders-2048.webp', ['-lossless', '-z', '9']);
  // a single grey channel survives lossy coding (no chroma to mix); the relief does not need exact metres
  await enc(fields.elevation, 'elevation-2048.webp', ['-m', '6', '-q', '82']);
} finally { await browser.close(); }
