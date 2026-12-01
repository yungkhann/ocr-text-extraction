import type { Locale } from '../i18n/locales.ts';

/**
 * Official region names, keyed by the `gid` used in the live region layer
 * (GLOBAL_MAP_SEARCH config → oblastLayer `imported_layer_24508`).
 *
 * The live data abbreviates names ("ШҚО", "Алматы обл", "Западно-Каз") and has
 * two labelling errors, verified by comparing each polygon's centroid with the
 * region's location (2026-10-06):
 *   - gid 4 is labelled «Астана» but its polygon is Pavlodar Region;
 *   - gid 18 is labelled «??????» and its polygon is the city of Astana.
 * We display the correct names but keep sending the backend's own gid, so the
 * region filter returns exactly what the polygon covers. Report upstream.
 * Russian forms follow the government base map (arcgis.gharysh.kz «Базовые слои»),
 * which also labels these two polygons correctly.
 */
export interface RegionName {
  gid: number;
  kind: 'oblast' | 'city';
  name: { kk: string; ru: string };
}

export const REGION_NAMES: readonly RegionName[] = [
  { gid: 7, kind: 'oblast', name: { kk: 'Абай облысы', ru: 'область Абай' } },
  { gid: 2, kind: 'oblast', name: { kk: 'Ақмола облысы', ru: 'Акмолинская область' } },
  { gid: 11, kind: 'oblast', name: { kk: 'Ақтөбе облысы', ru: 'Актюбинская область' } },
  { gid: 13, kind: 'oblast', name: { kk: 'Алматы облысы', ru: 'Алматинская область' } },
  { gid: 9, kind: 'oblast', name: { kk: 'Атырау облысы', ru: 'Атырауская область' } },
  { gid: 10, kind: 'oblast', name: { kk: 'Батыс Қазақстан облысы', ru: 'Западно-Казахстанская область' } },
  { gid: 14, kind: 'oblast', name: { kk: 'Жамбыл облысы', ru: 'Жамбылская область' } },
  { gid: 20, kind: 'oblast', name: { kk: 'Жетісу облысы', ru: 'область Жетысу' } },
  { gid: 5, kind: 'oblast', name: { kk: 'Қарағанды облысы', ru: 'Карагандинская область' } },
  { gid: 6, kind: 'oblast', name: { kk: 'Қостанай облысы', ru: 'Костанайская область' } },
  { gid: 15, kind: 'oblast', name: { kk: 'Қызылорда облысы', ru: 'Кызылординская область' } },
  { gid: 12, kind: 'oblast', name: { kk: 'Маңғыстау облысы', ru: 'Мангистауская область' } },
  { gid: 4, kind: 'oblast', name: { kk: 'Павлодар облысы', ru: 'Павлодарская область' } },
  { gid: 3, kind: 'oblast', name: { kk: 'Солтүстік Қазақстан облысы', ru: 'Северо-Казахстанская область' } },
  { gid: 16, kind: 'oblast', name: { kk: 'Түркістан облысы', ru: 'Туркестанская область' } },
  { gid: 8, kind: 'oblast', name: { kk: 'Ұлытау облысы', ru: 'область Улытау' } },
  { gid: 1, kind: 'oblast', name: { kk: 'Шығыс Қазақстан облысы', ru: 'Восточно-Казахстанская область' } },
  { gid: 18, kind: 'city', name: { kk: 'Астана', ru: 'Астана' } },
  { gid: 17, kind: 'city', name: { kk: 'Алматы', ru: 'Алматы' } },
  { gid: 19, kind: 'city', name: { kk: 'Шымкент', ru: 'Шымкент' } },
];

export function regionName(gid: number, locale: Locale): string | undefined {
  return REGION_NAMES.find((r) => r.gid === gid)?.name[locale];
}

/**
 * Regions sorted for display: oblasts alphabetically in the locale's collation
 * (Kazakh order puts Ә after А, Қ after К, etc.), then the three cities of
 * republican significance.
 */
export function sortedRegions(locale: Locale, available?: ReadonlySet<number>): RegionName[] {
  const collator = new Intl.Collator(locale);
  const pool = REGION_NAMES.filter((r) => !available || available.has(r.gid));
  const byName = (a: RegionName, b: RegionName) => collator.compare(a.name[locale], b.name[locale]);
  return [
    ...pool.filter((r) => r.kind === 'oblast').sort(byName),
    ...pool.filter((r) => r.kind === 'city').sort(byName),
  ];
}
