# AREMCA website

Single-page company website for AREMCA, a critical-minerals exploration platform (London, UK / Astana, KZ).
Plain HTML, CSS and JavaScript with no build step. Every library, font and image is served from this folder; the page
makes no third-party requests.

Since 2026-11-05 the page follows "The Descent" (owner approval of T-1 to T-5 in
`studio/research/terminal-industries/`; build report in `07-build-report.md`). It opens on one pinned scene: the Kazakh
valley with the headline between sky and ridge. On scroll a copper survey line lifts the land away, and under it lies
the record: a Soviet survey sheet of Sayak, the same ground in Sentinel-2, and the target where they agree. From there
the page runs on white with one night chapter (the funnel and the licences map) and a Brand Navy close. Every night/light
boundary is cut along a real Copernicus DEM transect of the Sayak hills. Type is Inter Tight with Martian Mono, and copper
is the single accent.
The design system is documented in `DESIGN.md`. The decisions and evidence are in `studio/` (see "Website Studio"
below).

The site has two pages:

- `index.html`, the company page described below.
- `metal-explorer/index.html`, the **Metal Explorer**, an interactive periodic table of all 118 elements
  (history, atom view, uses, supply map and prices). It is a self-contained page with its own README in
  `metal-explorer/README.md`. The main menu links to it ("Metal Explorer"), and its logo and "AREMCA home"
  link go back to the main page. Its features are unchanged; its look was moved onto the same design system
  (self-hosted fonts, site colours, no gold ribbon) by an override block at the end of its stylesheet.

## Run it locally

Serve the page over HTTP. Opened straight from disk (`file://`), the browser will not hand the textures to WebGL, so
the licences map and the About section show their still images instead; the single-file build in `dist/` works from
disk.

```bash
python3 -m http.server 8000      # or: npx serve .
# open http://localhost:8000
```

Two generated copies come from the working source, through `node tools/build-dist.mjs`:
- `aremca-public/`: the deploy copy, holding exactly the files the two pages load;
- `dist/aremca-website-standalone.html`: the company page as one self-contained file that opens from disk with no
  server and no network.

`node tools/build-dist.mjs --check` (part of `node scripts/checks.mjs`) fails when either is out of date. Rebuild
after any change, and never edit them by hand. `dist/kazakhstan-globe-standalone.html` is a legacy viewer from the
previous design (see `dist/README.md`).

## Folder structure

```
index.html                  page markup (all sections)
css/style.css               all styles; design tokens at the top in :root
js/main.js                  header, menu, links, copy email, and the GSAP/Lenis motion (see "Behaviour and motion")
js/archives.js              the Descent: the pinned hero and archive scene (no GSAP; one rAF per scroll change)
js/survey-grid.js           About's survey-grid canvas (2D, 30fps cap, on screen only)
js/steps.js                 the Platform sequence: sticky panel, survey tick, frame counter
js/terrain.js               the terrain engine behind the licences map (three.js; see "The licences map")
js/licences.js              the licences map: pins, place names, flights to each site
js/funnel.js                the traction funnel: one dot per target, 174 → 19 → 4 (Canvas 2D)
js/vendor/                  vendored libraries (GSAP, ScrollTrigger, SplitText, Lenis, three.js)
  licenses/                 their licence texts
assets/fonts/               Inter Tight and Martian Mono (company page), Geologica (Metal Explorer), with OFL texts
assets/sayak/               the Descent's sheet and Sentinel-2 images (one 10 m grid) and the DEM edge profiles
assets/img/                 hero layers, portraits, platform figures, maps, logos (WebP);
                            the previous design's JPG/PNG files are kept but no longer loaded
assets/terrain/             map textures and stills (see "The licences map")
assets/globe/               the previous design's globe texture, mask and marker (kept, no longer loaded)
metal-explorer/             Metal Explorer page (self-contained; see its README)
aremca-public/              generated deploy copy (tools/build-dist.mjs); do not edit
dist/                       generated single-file build, plus a legacy globe viewer (see dist/README.md)
docs/screenshots/           reference renders of the redesign (from the latest browser audit)
tests/site.test.mjs         contract tests: approved copy, nav, local files, tokens, licence data
tools/                      build-dist.mjs, make-terrain.mjs and make-map-stills.mjs (the map textures and stills),
                            the previous design's georeferencing scripts, and tools/qa/ browser evidence tools
studio/                     Website Studio inputs, design direction, plans, evidence and reviews
docs/reference/             AREMCA pitch deck, the source of the copy
```

## Sections (in order)

| id            | Section                    | Notes |
|---------------|----------------------------|-------|
| `#hero`       | The Descent                | One pinned scene (300vh; 240vh on phones): the valley with the headline, the descriptor and two actions; the land lifts away to the Soviet sheet (placeholder, labelled), Sentinel-2 wipes over it, the outline draws, the camera moves in on the target, and the last caption links to the licences (`js/archives.js`) |
| `#about`      | About us                   | Kicker, title and the statement written word by word behind a copper head, over a survey-grid canvas (`js/survey-grid.js`) |
| `#platform`   | Our platform               | Read / Combine / Choose; with motion a sticky panel swaps the three pictures, with a copper tick and a 01 / 03 counter (`js/steps.js`) |
| `#traction`   | Funnel                     | One dot per target: 174, then 19, then 4 named in copper (`js/funnel.js`) |
| `#licences`   | AREMCA active licences     | Satellite terrain of Kazakhstan with four licence pins; the list flies the map to each site (`js/licences.js`) |
| `#services`   | Our services               | Four columns, each with a profile trace that draws once |
| `#management` | Executive management, advisory board | Portraits on a hairline lattice with corner crosshairs; colour under a mouse pointer |
| `#contact`    | Contact                    | "Let's talk.", the email button, copy button, company details, footer |

## Design tokens

Defined at the top of `css/style.css`; documented with roles and contrast ratios in `DESIGN.md`.

- **Grounds:** night `#061433`, survey sky `#e9eef2`, chalk `#f6f8f9`. Brand navy `#002060`. (Deep space `#030a1d`
  is Metal Explorer's panel ground.)
- **Map Ground and copper (licences and funnel):** ground `#061426`; copper `#c87945` and highlight `#e5a16d` for
  Kazakhstan's border, pins, the funnel's progress and priority marks, and the About section's target; soft white
  `#e8edf2`, mist `#b4c0cc` and blue-grey `#8294a5` for names; sandstone `#b6a28b`. No cyan and no grids.
- **Signal:** deep anomaly red `#b3202f` on light grounds (service rows); three magnetic-ramp stops for data.
- **Fonts (self-hosted, OFL):** Inter Tight for all words (one display weight, 400), Martian Mono for controls, indices,
  coordinates and figures. Geologica remains for Metal Explorer only.

## Behaviour and motion (`js/main.js`)

- **Always on:**
  - The floating capsule header follows the theme of the section under it (a scene can ask for another via
    `data-hdr`), and a copper dot marks the section in view.
  - The menu (≤1080px) is a drawer under the capsule; it traps focus, closes on Escape or a tap on the dimmed page, and
    returns focus to its button.
  - Anchor links move focus to their target. Copy email reports through a live region.
  - Licence buttons fly the licences map to each site and set `aria-pressed` (`js/licences.js`).
- **With motion:**
  - Lenis smooth scrolling (lerp 0.1).
  - The Descent (`js/archives.js`).
  - The horizon edges rise from flat as each boundary comes up (ScrollTrigger scrub).
  - Section titles rise line by line (SplitText), and blocks fade up once.
  - The write head (About by word, "Let's talk." by letter, the Platform steps by word).
  - The Platform sequence (`js/steps.js`), the survey grid (`js/survey-grid.js`), and the funnel's tilting cards and
    rising digits.
- **Traction funnel (`js/funnel.js`):** a sticky stage at every width. 174 dots light up in a wave; 19 grow and take a
  ring; four lift out into a row, turn copper and are named. Reduced motion, Save-Data and low-power devices get its
  three settled states.
- **Reduced motion:** no smooth scroll, scrub, loop or write head.
  - The Descent shows the valley still, then four stills that cross-fade as their captions switch.
  - The edges are static profiles, the survey grid is one still frame, and every text is fully inked.
- **No JavaScript:**
  - The valley shows as a full screen, followed by the sheet and the satellite image side by side with the captions in
    flow.
  - The funnel shows 174 / 19 / 4 with the list of the four sites.

## The licences map (`js/terrain.js`, `js/licences.js`)

- **One engine, one map.** `js/terrain.js` draws Kazakhstan and its neighbours (38–96° E, 34–60° N) as a curved
  patch of the globe, raised by real elevation (NOAA ETOPO1, exaggerated 22 times so the relief reads at country
  scale) and coloured by NASA Blue Marble imagery. three.js r128 is the only library. Until cycle 10 the funnel was a
  second view of the same terrain; the engine's support for several maps (the one most in view holds the canvas) is
  kept, unchanged.
- **On demand.** It loads when a map comes within 1.5 screens and frees its GPU memory beyond 3. It draws a frame
  only when something changes (an entrance, a flight, a scroll step, a resize), never in a loop. The pixel ratio is
  capped at 1.5. Where WebGL runs in software (no usable GPU) it draws at 0.65 without antialiasing.
- **Licences map (`js/licences.js`):** an entrance (the ground fades up, the camera settles and the copper border draws in), then copper pins for the four licences
  and a few place names, placed by projecting their coordinates every frame and hidden where they would collide. The
  list on the left flies the camera to each site and back to the country. Reduced motion cuts instead of flying.
  The sharper 4096 colour texture loads only when a view needs it: when a visitor reaches for the list on a large
  screen.
- **Fallback:** without WebGL, if a texture fails, or if the context is lost, the map shows its still
  (`assets/terrain/still-*.webp`), which is a render of the same map, at its own 3:2. There are three renders, picked by `<picture>`: wide screens, tablets (up to 1099 px) and phones (up to 599
  px), each drawn near the width it is shown at so its names stay legible.
- **Licence positions:** each `button.site` in `index.html` carries `data-lat` and `data-lon` (decimal degrees,
  WGS84). They match `studio/input/geo/licence-markers.json`, the positions read from AREMCA's map; the contract tests
  check that they agree. They are approximate (decision R2), and the page says so.

### Map data (`assets/terrain/`)

| File | What it is |
|------|------------|
| `colour-2048.webp`, `colour-4096.webp` | Blue Marble Next Generation (NASA Earth Observatory, via NASA GIBS) times a hillshade from ETOPO1, plate carrée over the map's bounds |
| `elevation-2048.webp` | ETOPO1 heights, 255 × sqrt(h / 7000 m), sea level and below at 0 |
| `borders-2048.webp` | Red: distance to Kazakhstan's border (128 at the line, 8 per texel). Green: distance to other international borders. From Natural Earth |
| `still-2400.webp`, `still-1600.webp`, `still-1200.webp` | The licences map rendered alone at 1600 CSS px, the fallback on wide screens |
| `still-md-1560.webp`, `still-md-780.webp` | The same at 780 CSS px, for tablets |
| `still-sm-1260.webp`, `still-sm-840.webp` | The same at 420 CSS px, for phones |

## Content still to confirm

The full list (R1–R12) is in `studio/input/CONTENT.md`, and its current status is in `studio/reviews/FINAL.md`.
The main items:

- **Licence names on markers:** the mapping of markers to Sayak, Kyzylsay, Tleumbet and Ishimski is inferred, and the
  positions were read from the source map, not from survey coordinates. The page labels them "Approximate locations".
  Replace them with real licence centroids.
- **Hero headline:** it still ends at "…through a data-driven exploration", as approved, but it reads as unfinished.
- **Figures that differ between sources:** years in country, sites explored and targets surveyed. The page uses the
  current site's figures.
- **Photography rights:** portraits and photographs belong to AREMCA, but no written release has been seen.
- **Contact:** the page shows `hq@aremca.net` only. The office addresses are not in the deck, and there is no contact
  form.

## The Descent's images and edges (`tools/make-sayak.py`, `assets/sayak/`)

- **Images.** The Soviet sheet (a placeholder from another sheet until AREMCA's Sayak sheet arrives, labelled on the
  page) and the Sentinel-2 L2A scene of 29 August 2026 share one 2400 × 1600 grid of 10 m pixels around the Sayak
  licence (EPSG:32643; footprint in `studio/input/geo/sayak-footprint.json`). Phones load a tall 900-column crop.
- **Edges.** `python tools/make-sayak.py --profiles-only assets/sayak/profiles.json` samples Copernicus DEM GLO-30
  along four parallels of the footprint (47.12, 47.14, 47.16, 47.18°N), smooths and normalises each transect, and
  writes the SVG paths. The paths are pasted into the four `.edge` SVGs of `index.html`; a test checks they match.
  Needs rasterio and numpy (a virtual environment is enough).
- **Credits.** The satellite and the relief are credited under the stage (`p.fa-credit`), as their licences ask
  (`studio/input/licences/copernicus-sentinel-dem.md`).

The previous About cross-section (`js/geology.js`, `assets/geology/`, `tools/make-geology.mjs`) is no longer loaded.

## Rebuilding the map data (`tools/make-terrain.mjs`, `tools/make-map-stills.mjs`)

```bash
node tools/make-terrain.mjs --cache <dir>   # downloads ETOPO1 (NOAA ERDDAP) and Blue Marble (NASA GIBS) once into <dir>
node tools/make-map-stills.mjs              # renders the stills from the live page; needs the server on port 4317
```

`make-terrain.mjs` builds the colour, elevation and border textures from the downloads and from the Natural Earth
borders in `studio/input/geo/`. Sources and terms are in `studio/input/licences/nasa-blue-marble.md` and
`studio/input/licences/noaa-etopo1.md`. After a rebuild, update the hashes in `studio/input/asset-register.json` and
run `node tools/build-dist.mjs`.

## The previous design's satellite layer

`assets/globe/kz-satellite.jpg` and `kz-mask.png` (and `assets/img/licence-map.jpg`) come from
`tools/source/kazakhstan-map-source.jpg`, a 3D-styled Kazakhstan map in Web Mercator. They are no longer loaded. The
scripts that made them: `topo.py` decodes the Kazakhstan border from Natural Earth 10m TopoJSON (`world-atlas@2.0.2`);
`fit.py`, `fit2.py` and `fit3.py` georeference the image (median edge error about 2 px); a warp step, removed in cycle
9 and kept in git history, reprojected it to plate carrée. Requirements: Python 3, `numpy`, `scipy`, `opencv-python`,
`pillow`, `pyproj`.

## Licences and credits

- **Fonts:** Inter Tight (Copyright 2016 The Inter Project Authors), Geologica (Copyright 2020 The Geologisk Project
  Authors; Metal Explorer) and Martian Mono (Copyright 2021 The Martian Mono Project Authors), all under the SIL Open
  Font License 1.1 (`assets/fonts/OFL-*.txt`).
- **Libraries:**
  - GSAP, ScrollTrigger and SplitText 3.13.0: GSAP Standard "no charge" licence.
  - three.js r128: MIT.
  - Lenis 1.1.13: MIT.
  - Licence texts are in `js/vendor/licenses/`.
- **Map data, credited in the page footer:** imagery from NASA Earth Observatory (Blue Marble Next Generation, via NASA
  GIBS; NASA media guidelines, decision D8 open for the promotional use); elevation from NOAA ETOPO1 (public domain);
  country boundaries from Natural Earth (public domain), via world-atlas.
- **Rock textures (About section):** Poly Haven, CC0 1.0; no credit required, authors recorded in
  `studio/input/licences/polyhaven-cc0.md`.
- **AREMCA material:** photos, portraits, map imagery and logos belong to AREMCA. Confirm usage rights for all
  photography before publishing. Each shipped file, its source and its hash are in
  `studio/input/asset-register.json`, summarised in `studio/input/ASSETS.md`.

## Website Studio

This repository includes the Website Studio workflow (`AGENTS.md`, `.agents/skills/site-studio/`, `studio/`, `scripts/`,
`tooling/visual-qa/`). Project inputs live in `studio/input/`, decisions and the next action in `studio/STATE.md`, and
review results in `studio/reviews/FINAL.md`. Facts, licence details and image rights that need AREMCA's decision
are in `studio/DECISION_REGISTER.md`. In Claude Code run `/site-studio`; in Codex use `$site-studio`.

```sh
npm ci --prefix tooling/visual-qa --ignore-scripts   # browser QA tooling, project-local
node scripts/doctor.mjs                              # inventory tools and skills
node scripts/checks.mjs                              # engineering checks from studio.config.json
node scripts/visual-audit.mjs --out studio/evidence/cycle-N   # needs the preview server running
node tools/qa/scroll-states.mjs --url http://127.0.0.1:4317/ --out studio/evidence/cycle-N/scroll --clicks
node tools/qa/manual-checks.mjs --url http://127.0.0.1:4317/ --out studio/evidence/cycle-N/manual
node tools/qa/hero-ridge.mjs --url http://127.0.0.1:4317/ --out studio/evidence/cycle-N/hero-ridge.json
node tools/qa/nav-contrast.mjs --url http://127.0.0.1:4317/ --out studio/evidence/cycle-N/nav-contrast
node tools/qa/funnel-check.mjs --url http://127.0.0.1:4317/ --out studio/evidence/cycle-N/funnel
node tools/qa/geology-check.mjs --url http://127.0.0.1:4317/ --out studio/evidence/cycle-N/geology
node tools/qa/map-check.mjs --url http://127.0.0.1:4317/ --out studio/evidence/cycle-N/maps
node tools/qa/map-perf.mjs --url http://127.0.0.1:4317/ [--compare <before url>] [--gpu] --out studio/evidence/cycle-N/perf/map-perf.json
node tools/qa/map-shots.mjs --url http://127.0.0.1:4317/ [--compare <before url>] --gpu --out studio/evidence/cycle-N/shots
node tools/qa/page-weight.mjs --url http://127.0.0.1:4317/ --out studio/evidence/cycle-N/page-weight.json
node tools/qa/explorer-checks.mjs --url http://127.0.0.1:4317/metal-explorer/index.html --out studio/evidence/cycle-N/explorer
node tools/build-dist.mjs && node tools/qa/dist-smoke.mjs --out studio/evidence/cycle-N/dist-smoke
```
