import type { Locale } from '../i18n/locales.ts';

/**
 * Number formatting for Kazakh and Russian: groups of three separated by a
 * no-break space (U+00A0) and a decimal comma — the convention in both
 * languages. Done explicitly rather than through Intl: browsers without Kazakh
 * (or Russian) locale data silently fall back to English ("12,531,362",
 * "52.56"), and Intl can emit U+202F, which our fonts lack (DESIGN_SYSTEM.md §3.1).
 */
function group(intPart: string): string {
  return intPart.replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0');
}

function formatFixed(value: number, _locale: Locale, digits: number): string {
  const sign = value < 0 ? '−' : '';
  const [int = '0', frac] = Math.abs(value).toFixed(digits).split('.');
  return `${sign}${group(int)}${frac ? `,${frac}` : ''}`;
}

export function formatNumber(value: number, locale: Locale, maximumFractionDigits = 0): string {
  const fixed = formatFixed(value, locale, maximumFractionDigits);
  return maximumFractionDigits > 0 ? fixed.replace(/,?0+$/, '') : fixed;
}

const HEMISPHERES: Record<Locale, { n: string; s: string; e: string; w: string }> = {
  // солтүстік ендік / оңтүстік ендік · шығыс бойлық / батыс бойлық
  kk: { n: 'с. е.', s: 'о. е.', e: 'ш. б.', w: 'б. б.' },
  // северной широты / южной широты · восточной долготы / западной долготы
  ru: { n: 'с. ш.', s: 'ю. ш.', e: 'в. д.', w: 'з. д.' },
};

/** "43,35° с. е. 79,08° ш. б." — the place-caption coordinate format (DESIGN_SYSTEM.md §12.3). */
export function formatLatLon(lat: number, lon: number, locale: Locale, digits = 2): string {
  const h = HEMISPHERES[locale];
  const latPart = `${formatFixed(Math.abs(lat), locale, digits)}°\u00A0${lat >= 0 ? h.n : h.s}`;
  const lonPart = `${formatFixed(Math.abs(lon), locale, digits)}°\u00A0${lon >= 0 ? h.e : h.w}`;
  return `${latPart} ${lonPart}`;
}

/** Plural-aware count label, e.g. 38 → "38 слоёв" (ru) / "38 қабат" (kk). */
export function countLabel(
  count: number,
  locale: Locale,
  forms: { kk: string; ru: { one: string; few: string; many: string } },
): string {
  const n = formatNumber(count, locale);
  if (locale === 'kk') return `${n}\u00A0${forms.kk}`;
  const rule = new Intl.PluralRules('ru-RU').select(count);
  const word = rule === 'one' ? forms.ru.one : rule === 'few' ? forms.ru.few : forms.ru.many;
  return `${n}\u00A0${word}`;
}
