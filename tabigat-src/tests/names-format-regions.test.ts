import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isUsableName, localName } from '../src/lib/names.ts';
import { formatLatLon, formatNumber, countLabel } from '../src/lib/format.ts';
import { sortedRegions, regionName, REGION_NAMES } from '../src/config/regions.ts';
import { seasonFor } from '../src/lib/season.ts';

test('rejects corrupt names seen in live data', () => {
  assert.equal(isUsableName('??????'), false);
  assert.equal(isUsableName('728422.433908502'), false);
  assert.equal(isUsableName('  '), false);
  assert.equal(isUsableName(null), false);
  assert.equal(isUsableName('Зеренді ауданы'), true);
  // Daily fire-danger layers are named by date and must not be dropped.
  assert.equal(isUsableName('01.10.2026 '), true);
  assert.equal(isUsableName('2018'), false);
});

test('falls back to the other locale, then to the fallback', () => {
  assert.equal(localName({ nameKk: '728422.4', nameRu: 'Зеренді ауданы' }, 'kk'), 'Зеренді ауданы');
  assert.equal(localName({ nameKk: ' Автодороги', nameRu: 'Автодороги' }, 'kk'), 'Автодороги');
  assert.equal(localName({ nameKk: null, nameRu: '??????' }, 'ru', '—'), '—');
});

test('formats coordinates with decimal comma and local hemisphere abbreviations', () => {
  assert.equal(formatLatLon(43.3512, 79.0823, 'kk'), '43,35°\u00A0с. е. 79,08°\u00A0ш. б.');
  assert.equal(formatLatLon(43.3512, 79.0823, 'ru'), '43,35°\u00A0с. ш. 79,08°\u00A0в. д.');
});

test('never emits a narrow no-break space (missing from our fonts)', () => {
  for (const locale of ['kk', 'ru'] as const) {
    const s = formatNumber(12_345_678, locale);
    assert.ok(!s.includes('\u202F'), `${locale}: ${JSON.stringify(s)}`);
    assert.match(s, /^12\u00A0345\u00A0678$/);
  }
});

test('decimal comma, trimmed fraction, minus sign', () => {
  assert.equal(formatNumber(1234.5, 'kk', 2), '1\u00A0234,5');
  assert.equal(formatNumber(1000, 'ru', 2), '1\u00A0000');
  assert.equal(formatNumber(-12.25, 'ru', 1), '−12,3');
});

test('Russian plural forms', () => {
  const forms = { kk: 'қабат', ru: { one: 'слой', few: 'слоя', many: 'слоёв' } };
  assert.equal(countLabel(1, 'ru', forms), '1\u00A0слой');
  assert.equal(countLabel(3, 'ru', forms), '3\u00A0слоя');
  assert.equal(countLabel(38, 'ru', forms), '38\u00A0слоёв');
  assert.equal(countLabel(38, 'kk', forms), '38\u00A0қабат');
});

test('region list: 17 oblasts + 3 cities, corrected labels, Kazakh collation', () => {
  assert.equal(REGION_NAMES.length, 20);
  assert.equal(regionName(4, 'kk'), 'Павлодар облысы'); // labelled «Астана» in live data
  assert.equal(regionName(18, 'ru'), 'Астана'); // labelled «??????» in live data
  const kk = sortedRegions('kk').map((r) => r.name.kk);
  assert.equal(kk.length, 20);
  assert.deepEqual(kk.slice(-3), ['Алматы', 'Астана', 'Шымкент']);
  // Kazakh alphabet: …К, Қ… so Қарағанды comes after Жетісу and before Маңғыстау.
  assert.ok(kk.indexOf('Жетісу облысы') < kk.indexOf('Қарағанды облысы'));
  assert.ok(kk.indexOf('Қызылорда облысы') < kk.indexOf('Маңғыстау облысы'));
  assert.equal(sortedRegions('ru', new Set([13, 17])).length, 2);
});

test('seasons follow Kazakhstan time', () => {
  assert.equal(seasonFor(new Date('2026-10-06T12:00:00Z')), 'autumn');
  assert.equal(seasonFor(new Date('2026-11-30T20:00:00Z')), 'winter'); // already 1 Dec in UTC+5
  assert.equal(seasonFor(new Date('2026-04-15T00:00:00Z')), 'spring');
  assert.equal(seasonFor(new Date('2026-07-01T00:00:00Z')), 'summer');
});
