/**
 * Locale routing, mirroring the live site: Kazakh is the default and is served
 * unprefixed ("/", "/map"); "/kk/…" and "/ru/…" are also valid. "/kk/…" pages
 * declare the unprefixed URL as canonical.
 */

export const LOCALES = ['kk', 'ru'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'kk';

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (LOCALES as readonly string[]).includes(value);
}

/** Path for a redesigned route in a locale. `route` is '' (home) or 'map'. */
export function localePath(locale: Locale, route: '' | 'map' = ''): string {
  const tail = route ? `${route}` : '';
  if (locale === DEFAULT_LOCALE) return `/${tail}`;
  return `/${locale}/${tail}`;
}

/** The same page in the other locale (used by the language switch). */
export function alternatePath(target: Locale, route: '' | 'map'): string {
  return localePath(target, route);
}

/** BCP-47 tag used for `lang`, Intl formatters and collation. */
export function htmlLang(locale: Locale): string {
  return locale === 'kk' ? 'kk' : 'ru';
}

/** Locale of the page being rendered, from its URL (for primitives that need text, e.g. Link). */
export function localeFromUrl(url: URL): Locale {
  const first = url.pathname.split('/')[1];
  return isLocale(first) ? first : DEFAULT_LOCALE;
}

/** Links leaving tabigat.gov.kz open in a new tab and say so (DESIGN_SYSTEM.md §8.4). */
export function isExternalHref(href: string, site?: URL): boolean {
  if (!/^https?:\/\//i.test(href)) return false;
  try {
    const host = new URL(href).hostname;
    return !(site && host === site.hostname);
  } catch {
    return false;
  }
}
