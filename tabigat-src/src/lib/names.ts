import type { Locale } from '../i18n/locales.ts';

/** Any API record carrying Kazakh/Russian names (folders, layers, attributes, regions). */
export interface Named {
  nameKk?: string | null;
  nameRu?: string | null;
}

/**
 * The live data contains placeholders and corrupt values where a name should be
 * ("??????", null, or a number such as "728422.433908502" in a district name).
 * Those must never reach the interface.
 */
export function isUsableName(value: string | null | undefined): value is string {
  if (typeof value !== 'string') return false;
  const trimmed = value.trim();
  if (trimmed === '') return false;
  if (/^[?\s]+$/.test(trimmed)) return false;
  // A lone number is a corrupt value; dates such as «01.10.2026» are real layer
  // names (the daily fire-danger maps) and must stay.
  if (/^-?\d+(?:[.,]\d+)?$/.test(trimmed)) return false;
  return true;
}

/** Name in the requested locale, falling back to the other locale, then to `fallback`. */
export function localName(record: Named | null | undefined, locale: Locale, fallback = ''): string {
  if (!record) return fallback;
  const primary = locale === 'kk' ? record.nameKk : record.nameRu;
  const secondary = locale === 'kk' ? record.nameRu : record.nameKk;
  if (isUsableName(primary)) return primary.trim();
  if (isUsableName(secondary)) return secondary.trim();
  return fallback;
}
