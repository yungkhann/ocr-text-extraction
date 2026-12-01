import type { DomainKey } from '../config/domains.ts';

/**
 * Literal Tailwind classes per domain (Tailwind only generates classes it can
 * find written out in source). Domain colours are data: use them only with the
 * domain's icon and name (DESIGN_SYSTEM.md §2.3).
 */
export const domainTextClass: Record<DomainKey, string> = {
  ecology: 'text-domain-ecology in-data-[ground=dark]:text-domain-ecology-on-dark in-data-[ground=photo]:text-domain-ecology-on-dark',
  forest: 'text-domain-forest in-data-[ground=dark]:text-domain-forest-on-dark in-data-[ground=photo]:text-domain-forest-on-dark',
  animal: 'text-domain-animal in-data-[ground=dark]:text-domain-animal-on-dark in-data-[ground=photo]:text-domain-animal-on-dark',
  water: 'text-domain-water in-data-[ground=dark]:text-domain-water-on-dark in-data-[ground=photo]:text-domain-water-on-dark',
  fire: 'text-domain-fire in-data-[ground=dark]:text-domain-fire-on-dark in-data-[ground=photo]:text-domain-fire-on-dark',
};

/** Row hover tint (12% of the domain colour) for index rows. */
export const domainTintClass: Record<DomainKey, string> = {
  ecology: '[--row-hover:var(--color-domain-ecology-tint)]',
  forest: '[--row-hover:var(--color-domain-forest-tint)]',
  animal: '[--row-hover:var(--color-domain-animal-tint)]',
  water: '[--row-hover:var(--color-domain-water-tint)]',
  fire: '[--row-hover:var(--color-domain-fire-tint)]',
};
