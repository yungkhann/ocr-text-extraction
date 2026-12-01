# Tabigat redesign — reference implementation

The redesigned Atlas home page and the interactive map for
[tabigat.gov.kz](https://tabigat.gov.kz), built to the design language in
[`docs/redesign/`](docs/redesign/). This is the reference implementation for the
rest of the site; other routes are not redesigned yet and keep their live URLs.

## Run it

```bash
npm install
cp .env.example .env   # defaults point at the live public services
npm run dev            # http://localhost:4321  (/, /ru/, /map, /ru/map)
```

| Command | What it does |
|---|---|
| `npm run dev` | Dev server |
| `npm run build` | Refreshes the domain snapshot (keeps the old one if offline), then builds static output to `dist/` |
| `npm run preview` | Serves `dist/` |
| `npm test` | Unit tests (Node's built-in test runner, no extra dependencies) |
| `npm run check` | Type-checks `.astro` and `.ts` |
| `npm run data:domains` | Refreshes `src/data/domains.snapshot.json` from the public API |
| `npm run data:regions` | Rebuilds `src/data/oblasts.generated.json` from the official region layer (WFS) |

## Routes

| Route | Page |
|---|---|
| `/`, `/kk/`, `/ru/` | Atlas home page (Kazakh default, unprefixed, as on the live site) |
| `/map`, `/kk/map`, `/ru/map` | The interactive map, moved from `/` (decision D1, `docs/redesign/HOMEPAGE_PLAN.md` §1) |

The map accepts URL state, so the home page and shared links can open a specific view:
`?domain=forest`, `?domain=fire&group=<id>`, `?region=13`, `?at=43.35,79.08,9`,
`?layers=<id>,<id>` and `?panel=search` (`src/lib/mapState.ts`).

## Architecture

- **Astro 7, static output.** Atlas pages are content; the map is a client-side module on its own route, so the home page never loads the map stack.
- **Tailwind CSS v4** is the styling system (`CLAUDE.md`). Tokens are declared once in `src/styles/theme.css` (`@theme static`): they are both the `:root` CSS variables and the utilities (`bg-salt`, `text-display-l`, `ease-reveal`). Global CSS is limited to tokens, fonts, base behaviour (grounds, focus, typography roles) and specialised motion.
- **Component library** in `src/components/` — layout, typography, actions, lists, media, navigation, forms, tabs, feedback, motion. Every page is composed from it; see `docs/redesign/DESIGN_SYSTEM.md` §17 (catalogue) and §18 (how to build a page).
- **OpenLayers 10**, the renderer the live map already uses.
- **No animation library.** Motion is CSS, IntersectionObserver, CSS scroll timelines and View Transitions, all gated by `prefers-reduced-motion` (`docs/redesign/MOTION_SYSTEM.md` §12).
- **Self-hosted OFL fonts** (Commissioner, Literata, IBM Plex Mono), subset to Latin + Cyrillic (Kazakh in both scripts), with measured fallback metrics.

```
src/
  pages/              routes (thin wrappers)
  layouts/            BaseLayout (head, skip link, icon sprite, motion loader)
  components/
    layout/           Container, Section, Split, SectionHeader, HeaderSentinel
    ui/               Icon, Button, Link, Heading, Eyebrow, DomainMark, IndexList, IndexRow,
                      Entry, Steps, Notice, Tabs, TabPanel, SkipLink, classes.ts (shared recipes)
    media/            Photo, PlaceCaption, PageHero, MediaBand, CrossfadeStage
    nav/              SiteHeader, SiteFooter, DisclosureMenu, MenuItem, MenuGroup, LangSwitch, Brand
    form/             Field, Select, TextInput, Checkbox, SegmentedControl
    motion/           Reveal
    home/             the home page sections (composed from the above)
    map/              MapPage
  scripts/            motion.ts; ui/ (disclosure, dialog, tabs, crossfade, linked-highlight); map/
  styles/             global.css → theme.css, fonts.css, base.css, motion.css; map.css (map chrome, to migrate)
  lib/                tested logic: qaztrf, mapState, names, format, season; domainClasses
  config/             domains, regions, seasons, site (endpoints, external links)
  i18n/               strings (each marked `live` or `new`), about (verbatim live copy)
  data/               generated: domains snapshot, region outlines
  assets/photos/      photographs + manifest.json (place, coords, credit, licence)
scripts/              data generators
tests/                unit tests
```

## Data and services (all existing and public; no new backend)

| What | Source |
|---|---|
| Layer tree (5 domains) | `GET /api/v1/gis/main/open-api/folders/root`, `…/folders/{id}/tree` |
| Map search | `GET …/open-api/features/search` |
| Attribute search | `POST …/open-api/features/filter`, `GET …/open-api-layers/{id}/attrs` |
| Regions and districts | `GET …/configs/type/GLOBAL_MAP_SEARCH` |
| Map layers, legends, identify | GeoServer WMS `/geoserver/gis/wms` (GetMap, GetLegendGraphic, GetFeatureInfo) |
| Feature and region geometry | GeoServer WFS `/geoserver/gis/wfs` |
| Base layers | OSM; «Қазақстан» = `arcgis.gharysh.kz/…/Bazovye_sloi` (as in the live public config) |
| Interface labels | The product's own i18n bundle; new copy is marked `new` in `src/i18n/strings.ts` |

### Data issues found in the live system (report upstream)

- **Region labels:** gid 4 is labelled «Астана» but its polygon is Pavlodar Region; gid 18
  is labelled «??????» and is the city of Astana. Verified by centroids and by the government
  base map. The interface shows the correct names and still sends the backend's gid
  (`src/config/regions.ts`).
- Some district names in `GLOBAL_MAP_SEARCH` are numbers (e.g. «728422.433908502»). They fall back
  to the other locale or are hidden (`src/lib/names.ts`).
- The forest folder «Ауыстырылған кесу қабаттары (2026)» is empty. It is hidden, as on the map.

## Photography

All 16 photographs are real Kazakh places from Wikimedia Commons under CC BY-SA, CC BY or CC0,
credited in every caption with a licence link (`src/assets/photos/manifest.json`). They are
placeholders for commissioned or ministry-licensed photography (decision D5). Keep the
manifest shape when replacing them. Nine images have park- or town-level coordinates, not exact
shot locations (`coordsSource: "place"`).

## Known limits

- **Live-map tools not documented in `tabigat-documentation/`** are not reimplemented. The live
  public config enables them, but they need backend contracts: layer compare (swipe/lens), waste
  clustering and waste comparison, fire point simulation, forest-ticket analysis, and reviews.
- The documented "upward-arrow" control is implemented as «Менің орным» (my location).
  This is inferred from the live map's strings.
- The home page season (hero and spotlight) is fixed at build time. Rebuild at least at each season change.
- All `new` copy and the custom domain icons need an editorial and illustration pass before launch.
