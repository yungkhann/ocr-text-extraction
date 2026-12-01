/**
 * The five map domains. Folder IDs and names come from the public API
 * (GET /open-api/folders/root on tabigat.gov.kz, 2026-10-06). Names here are the
 * fallback used only when the API is unreachable; they are the product's own
 * strings (About page, `pages.about.description_list`).
 */

export const DOMAIN_KEYS = ['ecology', 'forest', 'animal', 'water', 'fire'] as const;
export type DomainKey = (typeof DOMAIN_KEYS)[number];

export interface DomainDefinition {
  key: DomainKey;
  folderId: string;
  order: number;
  name: { kk: string; ru: string };
  /** CSS custom property names from tokens.css (DESIGN_SYSTEM.md §2.3). */
  colorVar: string;
}

export const DOMAINS: readonly DomainDefinition[] = [
  {
    key: 'ecology',
    folderId: '4c77d1ed-ac62-4819-b1e4-1b097dfb6f7d',
    order: 1,
    name: { kk: 'Экология', ru: 'Экология' },
    colorVar: '--color-domain-ecology',
  },
  {
    key: 'forest',
    folderId: '52e273d9-1830-4c7f-97dd-fbf0c348724c',
    order: 2,
    name: { kk: 'Орман ресурстары', ru: 'Лесные ресурсы' },
    colorVar: '--color-domain-forest',
  },
  {
    key: 'animal',
    folderId: '9fa53d8c-ead5-4a14-a1f1-7aae99c4e84b',
    order: 3,
    name: { kk: 'Жануарлар әлемі', ru: 'Животный мир' },
    colorVar: '--color-domain-animal',
  },
  {
    key: 'water',
    folderId: '8ee95326-c020-4d0c-9243-7c8c027b1056',
    order: 4,
    name: { kk: 'Су ресурстары', ru: 'Водные ресурсы' },
    colorVar: '--color-domain-water',
  },
  {
    key: 'fire',
    folderId: '4c51c47f-8899-4078-b9ae-97ce1fe167a1',
    order: 5,
    name: { kk: 'Табиғи өрттер', ru: 'Природные пожары' },
    colorVar: '--color-domain-fire',
  },
];

export function isDomainKey(value: unknown): value is DomainKey {
  return typeof value === 'string' && (DOMAIN_KEYS as readonly string[]).includes(value);
}

export function domainByKey(key: DomainKey): DomainDefinition {
  const found = DOMAINS.find((d) => d.key === key);
  if (!found) throw new Error(`Unknown domain ${key}`);
  return found;
}

export function domainByFolderId(folderId: string): DomainDefinition | undefined {
  return DOMAINS.find((d) => d.folderId === folderId);
}
