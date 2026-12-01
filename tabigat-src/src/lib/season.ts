export type Season = 'spring' | 'summer' | 'autumn' | 'winter';

/**
 * Meteorological seasons in Kazakhstan time (UTC+5, the single national zone
 * since 2024). The home page is static, so the season is fixed at build time;
 * schedule a rebuild at least at each season change.
 */
export function seasonFor(date: Date): Season {
  const kzMonth = new Date(date.getTime() + 5 * 3600_000).getUTCMonth(); // 0 = January
  if (kzMonth >= 2 && kzMonth <= 4) return 'spring';
  if (kzMonth >= 5 && kzMonth <= 7) return 'summer';
  if (kzMonth >= 8 && kzMonth <= 10) return 'autumn';
  return 'winter';
}
