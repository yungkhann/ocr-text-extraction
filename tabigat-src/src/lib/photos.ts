import type { ImageMetadata } from 'astro';

/**
 * Photography registry. Images live in src/assets/photos/ with a manifest that
 * records place, region, coordinates, credit and licence for every file
 * ("every image is a place", DESIGN_DIRECTION.md §2 and §6.6).
 *
 * Current set: openly licensed Wikimedia Commons photographs of real Kazakh
 * places, used for the prototype. Replace with commissioned or ministry-licensed
 * photography before launch; the metadata shape stays the same.
 */
export interface PhotoMeta {
  file: string;
  commonsUrl?: string;
  author: string;
  license: string;
  licenseUrl?: string;
  place: { kk: string; ru: string };
  region: { kk: string; ru: string };
  coords: [number, number];
  alt: { kk: string; ru: string };
  horizon: number | null;
  focalDesktop: string;
  focalMobile: string;
  dominant: string;
  textSafeTopLeft?: boolean;
  season?: string;
}

export interface Photo extends PhotoMeta {
  slot: string;
  image: ImageMetadata;
}

const manifests = import.meta.glob<{ default: Record<string, PhotoMeta> }>('../assets/photos/manifest.json', {
  eager: true,
});
const images = import.meta.glob<{ default: ImageMetadata }>('../assets/photos/*.{jpg,jpeg,JPG,png,webp}', {
  eager: true,
});

const manifest: Record<string, PhotoMeta> = Object.values(manifests)[0]?.default ?? {};

export function getPhoto(slot: string): Photo | undefined {
  const meta = manifest[slot];
  if (!meta) return undefined;
  const entry = Object.entries(images).find(([path]) => path.endsWith(`/${meta.file}`));
  if (!entry) return undefined;
  return { ...meta, slot, image: entry[1].default };
}

/** First available photo among candidate slots (lets sections degrade gracefully). */
export function firstPhoto(...slots: string[]): Photo | undefined {
  for (const slot of slots) {
    const photo = getPhoto(slot);
    if (photo) return photo;
  }
  return undefined;
}
