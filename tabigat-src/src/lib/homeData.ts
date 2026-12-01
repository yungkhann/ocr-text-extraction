import { DOMAINS, type DomainKey } from '../config/domains.ts';
import type { Locale } from '../i18n/locales.ts';
import snapshot from '../data/domains.snapshot.json';
import { isUsableName } from './names.ts';

/**
 * Domain data for the home page: names, descriptions, layer groups and counts
 * come from the API snapshot (scripts/refresh-domains.ts); the domain list,
 * order and colours from src/config/domains.ts. If the snapshot lacks a domain,
 * the row still renders with its name and link (HOMEPAGE_PLAN.md §12 "States").
 */
interface SnapshotGroup {
  id: string;
  name: { kk: string; ru: string };
  layerCount: number;
}
interface SnapshotDomain {
  folderId: string;
  name: { kk: string; ru: string };
  description: { kk: string; ru: string };
  layerCount: number;
  groups: SnapshotGroup[];
}

export interface HomeDomain {
  key: DomainKey;
  name: string;
  description: string;
  layerCount: number | null;
  groups: { id: string; name: string; nameKk: string }[];
  colorVar: string;
}

const domains = (snapshot as { domains: SnapshotDomain[] }).domains;

export function homeDomains(locale: Locale): HomeDomain[] {
  return DOMAINS.map((def) => {
    const live = domains.find((d) => d.folderId === def.folderId);
    const name = live && isUsableName(live.name[locale]) ? live.name[locale] : def.name[locale];
    return {
      key: def.key,
      name,
      description: live?.description[locale] ?? '',
      layerCount: live ? live.layerCount : null,
      groups: (live?.groups ?? [])
        .map((g) => ({
          id: g.id,
          name: isUsableName(g.name[locale]) ? g.name[locale] : g.name.kk,
          nameKk: g.name.kk,
        }))
        .filter((g) => isUsableName(g.name)),
      colorVar: def.colorVar,
    };
  });
}

export function findGroup(locale: Locale, domain: DomainKey, groupKk: string) {
  return homeDomains(locale)
    .find((d) => d.key === domain)
    ?.groups.find((g) => g.nameKk === groupKk);
}

export const snapshotFetched: string = (snapshot as { fetched: string }).fetched;
