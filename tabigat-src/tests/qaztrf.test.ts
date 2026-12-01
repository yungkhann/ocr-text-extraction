import { test } from 'node:test';
import assert from 'node:assert/strict';
import { toQazTrf23, qazTrfZone } from '../src/lib/qaztrf.ts';

test('zone numbering follows the live map: ⌊1 + λ/6⌋', () => {
  assert.equal(qazTrfZone(69.0), 12); // Astana area, central meridian 69°
  assert.equal(qazTrfZone(76.95), 13); // Almaty, central meridian 75°
  assert.equal(qazTrfZone(51.9), 9); // Atyrau
});

test('on the central meridian, easting equals the zone false easting', () => {
  const p = toQazTrf23(45, 69); // zone 12, CM 69°
  assert.equal(p.zone, 12);
  assert.ok(Math.abs(p.easting - 12_500_000) < 1e-6);
});

test('northing on the central meridian equals the GRS80 meridian arc', () => {
  // Meridian arc length from the equator to 45° on GRS80 ≈ 4 984 944.378 m.
  const p = toQazTrf23(45, 69);
  assert.ok(Math.abs(p.northing - 4_984_944.378) < 0.01, `northing ${p.northing}`);
});

test('equal longitude offsets east and west are symmetric', () => {
  const east = toQazTrf23(50, 69 + 2);
  const west = toQazTrf23(50, 69 - 2);
  assert.ok(Math.abs(east.easting - 12_500_000 - (12_500_000 - west.easting)) < 1e-6);
  assert.ok(Math.abs(east.northing - west.northing) < 1e-6);
});

test('Almaty lands in a plausible place in zone 13', () => {
  const p = toQazTrf23(43.238, 76.946);
  assert.equal(p.zone, 13);
  // ~158 km east of the 75° central meridian and ~4 790 km north of the equator.
  assert.ok(p.easting > 13_650_000 && p.easting < 13_665_000, `easting ${p.easting}`);
  assert.ok(p.northing > 4_785_000 && p.northing < 4_795_000, `northing ${p.northing}`);
});
