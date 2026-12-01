// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Static output: the Atlas pages are content; the map is a client-side island
// that talks to the existing public Tabigat API and GeoServer (see src/config/site.ts).
export default defineConfig({
  site: 'https://tabigat.gov.kz',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  devToolbar: { enabled: false },
  // Tailwind CSS v4 is the styling system (CLAUDE.md, "Styling / Tailwind CSS").
  vite: { plugins: [tailwindcss()] },
});
