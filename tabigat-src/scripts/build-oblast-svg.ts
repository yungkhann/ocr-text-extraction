/**
 * Builds src/data/oblasts.generated.json: simplified SVG outlines of
 * Kazakhstan's regions for the home page's region index (HOMEPAGE_PLAN.md §7).
 *
 * Geometry comes from the same official region layer the live map uses for its
 * «Облыс» filter (GeoServer gis:imported_layer_24508, via WFS), so the
 * illustration and the filter always agree (decision D4).
 *
 *   node scripts/build-oblast-svg.ts            fetch from GeoServer
 *   node scripts/build-oblast-svg.ts file.json  use a saved WFS GeoJSON response
 */
import { readFile, writeFile } from 'node:fs/promises';

const GEOSERVER = process.env.PUBLIC_GEOSERVER ?? 'https://tabigat.gov.kz/geoserver/gis';
const LAYER = 'imported_layer_24508';
const OUT = new URL('../src/data/oblasts.generated.json', import.meta.url);

type Ring = [number, number][];
interface Feature {
  id: string;
  geometry: { type: 'Polygon'; coordinates: Ring[] } | { type: 'MultiPolygon'; coordinates: Ring[][] };
}

// Albers equal-area conic tuned for Kazakhstan (standard parallels 45° and 52°, centre 67°E).
const DEG = Math.PI / 180;
const phi1 = 45 * DEG;
const phi2 = 52 * DEG;
const lambda0 = 67 * DEG;
const phi0 = 48 * DEG;
const n = (Math.sin(phi1) + Math.sin(phi2)) / 2;
const C = Math.cos(phi1) ** 2 + 2 * n * Math.sin(phi1);
const rho0 = Math.sqrt(C - 2 * n * Math.sin(phi0)) / n;
function albers([lon, lat]: [number, number]): [number, number] {
  const rho = Math.sqrt(C - 2 * n * Math.sin(lat * DEG)) / n;
  const theta = n * (lon * DEG - lambda0);
  return [rho * Math.sin(theta), rho0 - rho * Math.cos(theta)]; // y grows northward
}

// Douglas–Peucker simplification in projected units.
function simplify(points: [number, number][], tolerance: number): [number, number][] {
  if (points.length <= 3) return points;
  const sq = tolerance * tolerance;
  const keep = new Uint8Array(points.length);
  keep[0] = keep[points.length - 1] = 1;
  const stack: [number, number][] = [[0, points.length - 1]];
  while (stack.length) {
    const [a, b] = stack.pop()!;
    const [ax, ay] = points[a]!;
    const [bx, by] = points[b]!;
    let maxD = 0;
    let idx = -1;
    for (let i = a + 1; i < b; i++) {
      const [px, py] = points[i]!;
      const dx = bx - ax;
      const dy = by - ay;
      const len = dx * dx + dy * dy;
      const t = len ? Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / len)) : 0;
      const d = (px - ax - t * dx) ** 2 + (py - ay - t * dy) ** 2;
      if (d > maxD) {
        maxD = d;
        idx = i;
      }
    }
    if (maxD > sq && idx > 0) {
      keep[idx] = 1;
      stack.push([a, idx], [idx, b]);
    }
  }
  return points.filter((_, i) => keep[i]);
}

async function load(): Promise<{ features: Feature[] }> {
  const file = process.argv[2];
  if (file) return JSON.parse(await readFile(file, 'utf8'));
  const url =
    `${GEOSERVER}/wfs?service=WFS&version=1.0.0&request=GetFeature&typeName=gis:${LAYER}` +
    `&outputFormat=application/json&srsName=EPSG:4326&propertyName=geom`;
  const res = await fetch(url, { signal: AbortSignal.timeout(60_000) });
  if (!res.ok) throw new Error(`WFS ${res.status}`);
  return res.json();
}

const data = await load();
const polygonsOf = (f: Feature): Ring[][] =>
  f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates;

// Project everything first to compute the shared viewBox.
const projected = data.features.map((f) => ({
  gid: Number(f.id.split('.').pop()),
  lonLat: polygonsOf(f),
  xy: polygonsOf(f).map((poly) => poly.map((ring) => ring.map(albers))),
}));
const all = projected.flatMap((p) => p.xy.flat(2));
const minX = Math.min(...all.map((p) => p[0]));
const maxX = Math.max(...all.map((p) => p[0]));
const minY = Math.min(...all.map((p) => p[1]));
const maxY = Math.max(...all.map((p) => p[1]));
const WIDTH = 1000;
const scale = WIDTH / (maxX - minX);
const HEIGHT = Math.round((maxY - minY) * scale);
const toView = ([x, y]: [number, number]): [number, number] => [(x - minX) * scale, (maxY - y) * scale];

const regions = projected
  .map(({ gid, lonLat, xy }) => {
    const rings = xy.flat().map((ring) => simplify(ring.map(toView), 0.9)).filter((r) => r.length >= 4);
    const d = rings
      .map((r) => 'M' + r.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L') + 'Z')
      .join('');
    const lons = lonLat.flat(2).map((p) => p[0]);
    const lats = lonLat.flat(2).map((p) => p[1]);
    const bbox = [Math.min(...lons), Math.min(...lats), Math.max(...lons), Math.max(...lats)].map(
      (v) => Math.round(v * 1e4) / 1e4,
    );
    return { gid, d, bbox };
  })
  .sort((a, b) => a.gid - b.gid);

await writeFile(
  OUT,
  JSON.stringify(
    {
      source: `${GEOSERVER} WFS gis:${LAYER}`,
      generated: new Date().toISOString().slice(0, 10),
      viewBox: `0 0 ${WIDTH} ${HEIGHT}`,
      regions,
    },
    null,
    1,
  ) + '\n',
);
console.log(`Wrote ${regions.length} regions, viewBox 0 0 ${WIDTH} ${HEIGHT}, ${(JSON.stringify(regions).length / 1024).toFixed(1)} KB of paths`);
