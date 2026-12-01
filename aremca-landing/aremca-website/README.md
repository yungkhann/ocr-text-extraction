# AREMCA website

Single-page company website for AREMCA, a critical-minerals exploration platform (London, UK / Astana, KZ).
Plain HTML, CSS and JavaScript with no build step. Libraries load from public CDNs.

The layout follows londonexpertise.com: section order, card style with coloured base lines, gold buttons and serif headings.
The motion follows lusion.co: preloader, smooth scrolling, scroll-driven reveals and a gold ribbon. The page also embeds
an interactive 3D globe of Kazakhstan in the *Active Licences* section.

## Run it locally

The globe loads its data with `fetch()`, so the page must be served over HTTP. Opening `index.html` straight
from disk (`file://`) shows everything except the globe.

```bash
cd aremca-website
python3 -m http.server 8000      # or: npx serve .
# open http://localhost:8000
```

To preview without a server, open `dist/aremca-website-standalone.html`. It is the same page with every asset inlined.

## Folder structure

```
index.html                  page markup (all sections)
css/style.css               all styles; design tokens are at the top in :root
js/main.js                  page effects (see "Effects" below)
js/globe.js                 the 3D globe (three.js)
assets/img/                 photos, logos, team portraits
assets/globe/               globe data (see "Globe data")
dist/                       single-file builds (everything inlined), for quick sharing or previewing
  aremca-website-standalone.html
  kazakhstan-globe-standalone.html   the full-screen globe on its own
tools/                      Python scripts used to georeference the Kazakhstan satellite map
docs/screenshots/           reference renders, desktop and mobile
docs/reference/             AREMCA pitch deck, the source of all copy
```

## Sections (in order)

| id            | Section                    | Notes |
|---------------|----------------------------|-------|
| `#top`        | Hero                       | Full-bleed mountain photo with headline and two buttons |
| `#about`      | About us                   | Word-by-word fill paragraph and the licence-location map |
| `#services`   | Our services               | Four tilt cards |
| `#platform`   | Our platform               | Ingest / Fuse / Output rows with parallax images |
| `#licences`   | AREMCA active licences     | 3D globe and four licence cards |
| `#traction`   | Stats band                 | Counters animate when they come into view |
| `#management` | Executive management, advisory board | Grayscale portraits that turn to colour on hover |
| `#contact`    | Contact                    | Email with a copy button; footer |

## Design tokens

These are defined at the top of `css/style.css`:

- **Colours:** gold `#c9962c`, charcoal `#2d2e2d`, stone background `#f3f2ee`, night `#121214`.
  Card accents are red `#fc5f45`, teal `#38c695`, violet `#b27cf5` and amber `#f2a93b`.
- **Fonts (Google Fonts):** Cormorant SC for the hero, Libre Baskerville for headings, Poppins for body and UI.
  Orbitron and Exo 2 are used for the globe labels only.

## Effects (`js/main.js`)

Everything runs from one `requestAnimationFrame` loop. Each effect is a labelled block.

- **Preloader:** counts 000 to 100, shows the emblem, then slides up.
- **Smooth scrolling:** uses [Lenis](https://github.com/darkroomengineering/lenis) 1.1.13. If Lenis fails it falls back to native scrolling.
- **Reveals:** elements with `.rv`, `.big` or `.talk` rise in when they enter the viewport. `.mask` lines slide up.
- **Gold ribbon:** an SVG path (`#ribbonPath`) drawn with `stroke-dashoffset` as you scroll through `#zone`.
- **Word fill:** the About paragraph changes from grey to ink word by word.
- **Parallax:** applies to the hero background, the platform images (`.par img`) and the traction background.
- **Header:** turns solid after 40 px of scrolling, hides when scrolling down and returns when scrolling up.
- **Other:** card tilt on hover, stat counters, and copy-email.
- **Globe activation:** clicking the globe gives it the mouse wheel for zooming. Moving the pointer away hands the wheel back to the page.

All motion is turned off when the visitor's system has `prefers-reduced-motion: reduce` set.

## Globe (`js/globe.js`)

- three.js r128, plus d3 and topojson to draw the base texture.
- It builds lazily when `#licences` comes within 1200 px of the viewport. It only renders while visible.
- **Controls:** drag to rotate, click then scroll to zoom, pinch on touch screens, double-click to recentre on Kazakhstan.
- **Labels:** city, country and sea labels are HTML elements placed over the canvas. They fade in by zoom level,
  using the tier numbers in the `CITIES` array.
- **Licence markers:** the AREMCA emblem lies flat on the map at each licence position. Markers pop in as you zoom in,
  with a ripple glow that lasts `GLOW_SECONDS` (10 s).
- **Tunables (top of the file):** `MIN_ALT`, `MAX_ALT`, `HOME_ALT`, `LOGO_SIZE`, `GLOW_SECONDS`, `CITIES`, `AREAS`.

### Globe data (`assets/globe/`)

| File | What it is |
|------|------------|
| `kz-satellite.jpg` | Kazakhstan satellite mosaic in plate carrée, 120 px per degree, covering lon 46–88° E and lat 40–56° N |
| `kz-mask.png` | Anti-aliased country mask for that image, applied as an alpha map |
| `kz-border.json` | Kazakhstan border rings `[[lon,lat],...]` (Natural Earth 1:10m). Draws the glowing outline |
| `countries-50m.json` | World countries as TopoJSON (world-atlas 2.0.2, Natural Earth 1:50m) |
| `licence-markers.json` | Licence marker positions. **The `name` fields are empty and need filling in** |
| `licence-marker.png` | Transparent emblem used for the markers |

To add, move or rename a licence, edit `licence-markers.json`. The `lat` and `lon` values are in decimal degrees (WGS84).

## Content still to confirm

- **Licence names on markers:** match each marker in `licence-markers.json` to Sayak, Kyzylsay, Tleumbet or Ishimski.
  The four positions were read from the source map, not from survey coordinates. Replace them with real licence centroids.
- **Hero photo:** `assets/img/hero.jpg` is 960 × 542 px, which is soft on large screens. Swap in a file of 2000 px or wider.
- **Contact:** the page shows `hq@aremca.net` only. The office addresses are not in the deck. There is no contact form;
  wire one to a form service or backend if needed.
- **Hero headline:** it currently ends at "…through a data-driven exploration". This was left as requested, but it reads as unfinished.
- **Copy source:** all copy comes from `docs/reference/AREMCA_Pitch_Deck.pptx`.

## Rebuilding the satellite layer (`tools/`)

The source is `tools/source/kazakhstan-map-source.jpg`, a 3D-styled Kazakhstan map in Web Mercator. The scripts:

1. `topo.py` decodes the Kazakhstan border from Natural Earth 10m TopoJSON
   (`countries-10m.json` from the npm package `world-atlas@2.0.2`).
2. `fit.py`, then `fit2.py`, then `fit3.py` georeference the image. They fit a Web Mercator scale and offset by matching the
   map's top face to the real border. The median edge error is about 2 px.
3. `warp.py` removes the four logos from the imagery and reprojects it to plate carrée at 120 px per degree. It writes
   `kz_color.jpg`, `kz_mask.png`, `kz_rings.json`, `logos.json` and the marker sprite.

Requirements: Python 3, `numpy`, `scipy`, `opencv-python`, `pillow`, `pyproj`. The scripts expect `kzsrc.jpg`
and `wa/package/countries-10m.json` in the working directory, so adjust the paths for your setup.
If you have the original GeoTIFF, georeference that directly instead. It will be more accurate and higher resolution.

## Licences and credits

- Country boundaries: Natural Earth (public domain), via world-atlas.
- Libraries: three.js (MIT), d3 (ISC), topojson-client (ISC), Lenis (MIT).
- Photos, portraits, map imagery and logos belong to AREMCA. Confirm you have usage rights for all photography before publishing.
