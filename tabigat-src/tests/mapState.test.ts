import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseMapState, serializeMapState, mapHref } from '../src/lib/mapState.ts';

test('parses every supported parameter', () => {
  const s = parseMapState(
    '?domain=forest&region=13&at=43.35,79.08,9&layers=f8fb8f8f-13f9-4793-9922-44d27284efc7&panel=search',
  );
  assert.deepEqual(s, {
    domain: 'forest',
    region: 13,
    at: { lat: 43.35, lon: 79.08, zoom: 9 },
    layers: ['f8fb8f8f-13f9-4793-9922-44d27284efc7'],
    panel: 'search',
  });
});

test('parses a layer group inside a domain', () => {
  const s = parseMapState('?domain=fire&group=12c67b7d-031c-4452-902b-0df671f1470e');
  assert.deepEqual(s, { domain: 'fire', group: '12c67b7d-031c-4452-902b-0df671f1470e' });
  assert.equal(parseMapState('?group=..%2F..%2Fetc').group, undefined);
});

test('ignores invalid or hostile values', () => {
  const s = parseMapState(
    '?domain=space&region=13;drop&at=200,10&layers=<script>,../x&panel=admin',
  );
  assert.deepEqual(s, {});
});

test('clamps zoom and defaults it when omitted', () => {
  assert.deepEqual(parseMapState('at=43,77,99').at, { lat: 43, lon: 77, zoom: 20 });
  assert.deepEqual(parseMapState('at=43,77').at, { lat: 43, lon: 77, zoom: 9 });
});

test('round-trips through serialize', () => {
  const state = { domain: 'water' as const, region: 4, at: { lat: 46.5, lon: 74.9, zoom: 7 } };
  assert.deepEqual(parseMapState(serializeMapState(state)), state);
});

test('mapHref keeps commas readable and omits empty state', () => {
  assert.equal(mapHref('/map', {}), '/map');
  assert.equal(mapHref('/ru/map', { at: { lat: 43.35, lon: 79.08, zoom: 9 } }), '/ru/map?at=43.3500,79.0800,9');
});
