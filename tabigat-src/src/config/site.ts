import type { Locale } from '../i18n/locales.ts';

/**
 * Environment-dependent endpoints. In production everything is same-origin on
 * tabigat.gov.kz; during development the defaults point at the live public
 * services so the map works with real data (see .env.example).
 */
const env = import.meta.env;

export const API_BASE: string = env.PUBLIC_TABIGAT_API || 'https://tabigat.gov.kz/api/v1/gis/main';
export const GEOSERVER: string = env.PUBLIC_GEOSERVER || 'https://tabigat.gov.kz/geoserver/gis';
const LEGACY_ORIGIN: string = (env.PUBLIC_LEGACY_ORIGIN ?? '').replace(/\/$/, '');

/** Routes that are not redesigned yet. They keep their current URLs (HOMEPAGE_PLAN.md §11). */
export type LegacyRoute =
  | '/about'
  | '/instructions'
  | '/contacts'
  | '/login'
  | '/privacy'
  | '/responsibility'
  | '/online-buy-fishing'
  | '/portal/services';

export function legacyHref(locale: Locale, route: LegacyRoute): string {
  const prefix = locale === 'ru' ? '/ru' : '';
  return `${LEGACY_ORIGIN}${prefix}${route}`;
}

/** External destinations, taken from the live product (2026-10-06). */
export const EXTERNAL = {
  feedbackTelegram: 'https://t.me/tabigatgovkz',
  treesMap: 'https://orman.gharysh.kz/',
  poymayGooglePlay: 'https://play.google.com/store/apps/details?id=kz.poymay',
  poymayAppStore: 'https://apps.apple.com/kz/app/poymay/id1598883961',
  ndbEcology: 'https://ndbecology.kz',
} as const;

/** Instruction assets linked from /instructions (tabigat-documentation/SITE_MAP.md). */
export const INSTRUCTION_ASSETS = {
  registrationPdf: { path: '/docs/регистрация.pdf', pages: 8 },
  manualPdf: { path: '/docs/инструкция.pdf', pages: 36 },
} as const;

export function legacyAsset(path: string): string {
  return `${LEGACY_ORIGIN}${encodeURI(path)}`;
}
