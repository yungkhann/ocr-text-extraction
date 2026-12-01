# Implementation plan: AREMCA "Survey Lines" redesign

Status: built and in review (2026-10-25). The brief is in `studio/input/BRIEF.md`. The direction and its evidence are in
`studio/design/DESIGN.md` and `studio/design/REFERENCE_ANALYSIS.md`. The documented system is in the root `DESIGN.md`.

## Routes and content sources

| Route | Change | Content source |
| --- | --- | --- |
| `/` (`index.html`) | Redesigned | `studio/input/CONTENT.md`: approved copy taken verbatim from the existing page; open items R1–R12 |
| `/metal-explorer/index.html` | Re-skinned onto the site system in cycle 2: an override block at the end of its stylesheet, self-hosted Geologica and Martian Mono instead of Google Fonts, gold ribbon removed, all text at WCAG AA. Its features, data and scripts are unchanged | Unchanged |

Navigation keeps its seven labels, order and targets. Section ids are unchanged (`#about`, `#services`, `#platform`,
`#licences`, `#management`, `#contact`), so existing deep links still work. New copy is limited to "Approximate
locations" under the licence list (for R2), the "Copy email" button with its status messages, and, in the funnel, the
four stage names, the line naming the four sites beside "4 Priority sites", and the note on illustrative marks with
the data credit. The stage names and the note await approval (D12). Cycle 9 removed the globe and its interaction
hints, and added map place names (geographic names, not claims) and the data credit under the licences map.

## Journeys

1. Land, read the headline and the descriptor under it, and reach the licences from "See the four sites" (until
   Batch 1, "Active licences") or the nav.
2. Pick a licence from the list. The terrain map flies there, and the button's `aria-pressed` and colour change;
   pressing it again returns to the country.
3. Read the platform steps and the funnel figures (174 → 19 → 4, US$100M+).
4. Reach Contact, then open the mail client (`mailto:`) or copy the address.
5. On a phone, open the menu, move to a section, and close it with a link or Escape.
6. With reduced motion, no JavaScript, or no WebGL, read everything in its final state; the still map replaces the
   terrain in the licences section, and the About section shows its still (cycle 10).

## Architecture and stack

- **Stack:** static HTML, one stylesheet and five page scripts (main, terrain, licences, funnel, geology), with no build step. This matches the existing site and
  its hosting. `tools/build-dist.mjs` writes the generated copies (`aremca-public/`, the single-file `dist/` build) and
  `--check` fails when they are stale.
- **`js/main.js`:**
  - The header, menu, anchors, copy-email and service traces.
  - Motion is layered on top: Lenis, GSAP ScrollTrigger and SplitText.
  - Wide screens with motion allowed get one pin (the Platform stack) under `gsap.matchMedia` and `html.pin-mode`; the
    About map pin was removed in cycle 10. The About statement's word fill is scrubbed at every width.
  - Without motion, final states are set and the script returns.
- **`js/terrain.js` (cycle 9):** the terrain behind the licences map (both maps until cycle 10; the funnel no longer
  registers, and the funnel-era scan and contour uniforms stay in the shader, unused, so the protected map's code is
  unchanged). three.js r128 draws a sphere patch over 38–96° E,
  34–60° N, raised by ETOPO1 elevation (×22) and coloured by Blue Marble, with the copper border, the screening grade,
  the survey sweep and the fades as shader uniforms. One WebGL context: the most visible map holds the canvas, the
  other keeps its last frame in a 2D canvas. It loads within 1.5 screens, frees GPU memory beyond 3, draws only on
  change, caps the pixel ratio at 1.5 (0.65 without antialiasing for software WebGL), and on any failure or context
  loss sends each map to its still. API: `window.AremcaTerrain`.
- **`js/licences.js` (cycle 9):** the licences map: entrance, copper pins and place names projected each frame with
  collision culling, flights to each licence from the list, the sharper colour texture on intent.
- **`js/funnel.js` (cycle 4, redrawn in cycles 9 and 10):**
  - The traction funnel over a sticky stage, drawn from scroll progress only while the scroll position changes: since
    cycle 10 one Canvas 2D layer draws twelve survey profiles, their 174 marks, the 19 and the 4, and the converging
    funnel. No map, no WebGL.
  - Tiers: the motion version; stepped (reduced motion, Save-Data, under 4 GB memory or 4 cores); static (no JS, or a
    window too short for the stage).
- **`js/geology.js` (cycle 10):** the About cross-section. Raw WebGL 1, one triangle, one fragment shader: the section
  model (the hero ridge as a cosine series, eleven units, a dome, a fault, the intrusion and its skarn), lithology
  patterns, eight rock textures revealed where light reaches, the drill hole's lamp, labels placed each frame with
  collision culling. Built within 1.5 screens; released beyond 3, or when the licences map comes within 1.5 screens
  (so the page never holds two WebGL contexts); distances are measured when an observer fires, not cached. Pixel ratio
  1.5 (1 lite, 0.5 software). Tiers: motion, stepped, static (no JS, no WebGL or high-precision floats, or under 420px
  tall). `window.AremcaGeologyOptions = {still: true}` renders the stills for `tools/make-geology.mjs`.
- **Vendoring:** every library, font and image used by the company page is vendored or self-hosted, so that page makes
  no third-party requests. This is enforced by `tests/site.test.mjs`. Metal Explorer still loads Chart.js, three.js and
  globe.gl from cdn.jsdelivr.net as before, which is the only origin allowed in `studio.config.json`. Its fonts are now
  self-hosted.
- **Images:** responsive WebP with explicit `width`/`height`. The hero ships at 1200/1600/2000 and the map still at
  1200/1600/2400. The About still ships wide at 1200/1600/2400 and tall (phones) at 800/1200; the rock textures are
  eight 512px images (0.51 MB in all). The terrain textures are 2048 px (colour, elevation, borders), plus a 4096 colour texture loaded
  only when a licence is selected on a large screen.

## Checkpoints (all done)

1. Integrate Website Studio and record the content and review items.
2. Analyse the reference and capture the baseline (`studio/evidence/cycle-0-before`).
3. Write the direction and design system, and self-host the fonts.
4. Produce images from AREMCA material only (the register is in `studio/input/asset-register.json`).
5. Build the page, the motion and the globe.
6. Run checks, the browser audit, scroll-state captures and manual-check evidence (`studio/evidence/cycle-1`).
7. Run the Impeccable detector, document the system (`DESIGN.md`, `.impeccable/design.json`) and get an independent
   review.
8. Cycle 2: fix the review findings, including the contact focus, the service traces, the hero placement on short
   screens, the globe labels and the Metal Explorer re-skin. Then re-run every check (`studio/evidence/cycle-3`).
9. Cycle 3: clear the Metal Explorer hero crystals from its text, quieten the globe loader and hint, and re-run every
   check (`studio/evidence/cycle-4`). This is the last of the three refinement cycles.
10. Cycle 4, requested by the owner after the limit:
    - Fix N3 (globe hint over Baku), P1 (header readability, with a nav-contrast probe), P3 (Sources gap), P4
      (explorer gold) and P5 (periodic-table intro). P2 (Mark Parker photo) stays open for a clean original (D1).
    - Redesign the traction funnel as "From data to discovery" (`js/funnel.js`).
    - Rebuild the generated copies, keep the decision register (`studio/DECISION_REGISTER.md`), and re-run every check
      (`studio/evidence/cycle-5`).
11. Cycle 5, after independent review 4 (FAIL on one medium finding):
    - R1: the three funnel captions quoted from the CONFIDENTIAL deck are removed, and a test now rejects any funnel
      caption that makes a claim.
    - Low findings: globe labels hidden from assistive technology and until first placed (R2, R3), licence pills
      win over place labels (R6), funnel latitude labels give way to marks and names, and the open squares carry a
      dark rim above the scrims (R4, R5), a solid header without JavaScript (R7), the hero subline below the
      headline at 400% zoom (R8), and refreshed budget figures (R9).
    - Re-run every check (`studio/evidence/cycle-6`) and get a fresh independent review.
12. Cycle 6, after independent review 5 (FAIL on one medium finding):
    - S1: the last stage paired "US$100M+ Identified value" with the four licence names, a claim no source makes. The
      line naming the four sites moved to the "4 Priority sites" step, and the canvas names now arrive with the red
      sites in stage 3. A test keeps the names off the value step.
    - S2 and S3: documentation drift (figure size, the pin count, the funnel copy list, the register header, the state
      file).
    - Re-run every check (`studio/evidence/cycle-7`) and get a fresh independent review.
13. Cycle 7, after independent review 6 (FAIL on one medium finding):
    - T1: at the value stage the camera still closed on the four named licences. The descent now happens inside stage
      3, where the names arrive. At the value stage the names fade and the camera pulls back to the whole country with
      every mark lit, so US$100M+ reads as the output of the whole funnel. `funnel-check.mjs` fails if a name is shown
      at the value stage.
    - Low findings: the no-JS and no-WebGL licence map sits under the list's gradient (T2), longitude labels give way
      to marks (T3), licence pills are placed before place labels in each frame (T4), and documentation drift (T5).
    - Re-run every check (`studio/evidence/cycle-8`) and get a fresh independent review.
14. Cycle 9, the owner's "Cinematic Geospatial Redesign" brief:
    - Data: NOAA ETOPO1 elevation and NASA Blue Marble Next Generation, downloaded and processed locally into four
      textures (`tools/make-terrain.mjs`), with licences and evidence in `studio/input/licences/` and
      `studio/evidence/cycle-9/licences/`.
    - Map 1: the licences section becomes a satellite terrain map with a copper border, copper pins and minimal place
      names (`js/terrain.js`, `js/licences.js`). Map 2: the funnel's four stages on the same terrain (`js/funnel.js`).
      The About plate becomes a still of the new map (`tools/make-map-stills.mjs`).
    - Removed: the globe (`js/globe.js`), its vendored d3-geo, d3-array, topojson-client and OrbitControls, the survey
      plates and their builder, the derived globe files and the licence-map images. The original site's files stay.
    - New QA: `tools/qa/map-check.mjs`, `map-perf.mjs` and `map-shots.mjs`. Every check re-run
      (`studio/evidence/cycle-9`).
    - After the owner's commit `87a3206`: the visual audit reported the two hidden stills as broken images (lazy, so
      never loaded while the live maps show). Both scripts now take their still out of the page while live and put it
      back for the static layout; map-check checks both halves. `js/licences.js` also falls back to the still when
      `js/terrain.js` is missing.
    - Independent review 8 (fail, 7 defects): fixed in the maps. Static frames at the still's 3:2 (nothing cropped);
      stills rendered at three widths and picked by `<picture>`, so baked-in names stay legible on tablets and phones;
      pin names take the first free side of their pin or give way; pins and names stay clear of the list, and the
      ground fades further under it while a licence is selected; the screening sweep only shades Kazakhstan.
      map-check gained a 320 px case, overlap checks in the selected state and list contrast with a licence selected.
      The review's focus-ring finding (the open mobile menu, navy on Night since before cycle 9) was fixed with the
      owner's approval, though outside the maps: the open menu always uses the dark-ground ring; a contract test holds
      it at 3:1 or more on Night. The About plate's scroll-time layout shift (also present before cycle 9) is recorded,
      not fixed.

## Tests and checks (`studio.config.json`)

- `node --check` on `js/main.js`, `js/terrain.js`, `js/licences.js`, `js/funnel.js`, `js/geology.js`, every QA tool
  in `tools/qa/`, `tools/make-terrain.mjs`, `tools/make-map-stills.mjs` and `tools/make-geology.mjs`.
- `node tools/build-dist.mjs --check`: the generated copies match the working source.
- `node --test tests/site.test.mjs`, which checks:
  - nav labels, order and targets;
  - approved copy verbatim, and that the funnel shows no figure beyond 174/19/4/100;
  - every referenced local file exists, and nothing loads from a third party;
  - unique ids, and alt text plus intrinsic size on every image;
  - licence buttons carry the recorded positions (`data-lat`/`data-lon`), and the "Approximate locations" label is
    present;
  - the licences map credits its data in every tier, and the old globe, licence map and survey plates are gone;
  - Kazakhstan appears only in the licences section (no terrain, still, REE map or `data-lon` elsewhere; only
    `js/licences.js` registers with the terrain) (cycle 10);
  - the map palette: copper tokens, the shader's copper matching them, no cyan or red in the map styles, no glow;
  - vendored library versions;
  - WCAG AA ratios for the colour tokens;
  - the funnel draws illustrative profiles: the four names in the caption's order, the illustrative note, 174 picks (12
    profiles of 14 and 15), 15 explored besides the four; the old chart is gone from the markup, script and styles;
  - the About cross-section: labelled illustrative, no figures beyond the scale and step numbers, no licence names,
    grades or resource words, an accessible name and alt text, the script loaded, and every rock texture registered
    as CC0 with its evidence (cycle 10);
  - the header never fades its text and its ground together;
  - Metal Explorer's interface styles carry no old gold.
- `node scripts/assets.mjs`: the asset register validator.
- **Not applicable, with reasons:**
  - Build, bundling and type checks: there is no build step and no TypeScript.
  - A linter: none is configured in the repository, and adding one is out of scope.
  - Syntax checks and contract tests cover the gap.

### Browser QA

- `scripts/visual-audit.mjs`: 2 routes × 1440/768/390 × motion on and reduced, with axe (WCAG 2.2 AA tags), overflow
  checks and budgets.
- The home journey adds licence selection, and opening and closing the menu (≤1080px).
- `tools/qa/scroll-states.mjs`: real wheel-scroll frames, plus click checks for the licence, copy and menu.
- `tools/qa/manual-checks.mjs`: keyboard order, focus screenshots, 200% zoom and 320px reflow, reduced motion and
  motion state.
- `tools/qa/hero-ridge.mjs`: headline clearance over the photo's ridge on 462 viewports (320–1920 wide). It was added in
  cycle 2 after the review found the subline hidden at 200% zoom.
- Added in cycle 4:
  - `tools/qa/nav-contrast.mjs`: header logo and link contrast over what is behind them, sampled every 48px down and
    up the page at 1440, 768 and 390 with motion and reduced, plus menu open and close.
  - `tools/qa/explorer-checks.mjs`: Metal Explorer detail states (33), with axe, a computed-colour scan for the
    retired gold, the footer gap and the periodic-table intro at 320–700px.
  - `tools/qa/funnel-check.mjs`: approved figures in every tier, contrast over the real pixels at each stage, label
    overlap, reduced-motion stillness, frame timing against the platform pin, and the static fallback at 200% zoom and
    on landscape phones.
  - `tools/qa/dist-smoke.mjs`: the deploy copy serves from its own folder with no missing files, and the single-file
    build opens from disk with no network requests. In both, the licences map finishes its entrance and the funnel's
    terrain is drawn.
  - `tools/qa/page-weight.mjs`: transfer after a full scroll at 1440, 768 and 390, against the 3.0 MB budget.
- Added in cycle 9:
  - `tools/qa/map-check.mjs`: both maps' entrance, idle frames (none), flight frames and timing, reduced-motion cuts,
    name contrast against the real pixels and overlap, layout shift from the map sections, renderer memory and pixel
    ratio, release and rebuild, and the no-WebGL and no-JS fallbacks.
  - `tools/qa/map-perf.mjs`: idle main-thread time, flight and funnel frame timing, and heap, for two builds side by
    side, on the GPU (`--gpu`) or in software.
  - `tools/qa/map-shots.mjs`: screenshots of both maps at 1440, 1920, 768 and 390 (every funnel stage), before and
    after, with side-by-side images.
- Added or changed in cycle 10:
  - `tools/qa/geology-check.mjs` (new): the About section at 1920, 1440, 768 and 375: every beat drawn, names inside
    the stage and apart, text contrast over the real pixels and name contrast with their halos, reduced-motion
    stillness, no draws at rest or far away, the context released far away and never alive with the licences map's,
    rebuilt on return, the static layout without JS and under 420px tall, frame timing; after the independent review,
    the note never covered (hit-tested through the track) and, in six short windows down to 200% zoom, the About text
    on clear ground at the top of the track.
  - `tools/qa/funnel-check.mjs`: the profile drawing instead of the terrain (blankness threshold for fine lines; the
    static tier shows the list without a drawing); after the independent review, also at 1920x1080, 320x640 and 375x560: the
    value stage's display figure (shown only at its stage, at least 1.3 times the heading, inside the frame and the
    gutters, clear of the heading, list and note; at 375x560 the frame is too small and the list's figure must grow
    instead), nothing drawn past the gutters, and a frame that is never empty.
  - `tools/qa/map-check.mjs`: the licences map only; without WebGL it also checks the About still and that the funnel
    still runs.
  - `tools/qa/map-shots.mjs`: each of the four licences selected in turn (pressed state checked), the About beats,
    and a `--compare-label`.
  - `tools/qa/dist-smoke.mjs`: the About section drawn from inlined textures in the single-file build; the funnel's
    profiles instead of its terrain.
  - `scripts/visual-audit.mjs` viewports: 1920, 1440, 768, 390 and 375 (the brief's widths plus the gate's 390).

## Performance budgets

| Measure | Budget | Measured (loopback, uncompressed) |
| --- | --- | --- |
| Initial load at 1440 / 390 | ≤ 1.6 MB | 0.96 MB / 0.71 MB (cycle 1); 1.26 MB / 1.23 MB (cycle 10, with the About rock textures) |
| Whole page after a full scroll | ≤ 3.0 MB | Cycle 10 (`cycle-10/page-weight.json`): 2.60 MB at 1440, 2.50 MB at 768 and 390; with a licence selected 3.20 and 3.10 MB; at 2× 3.04 MB at 1440 (over by 0.04 MB), 2.83 MB at 768, 2.50 MB at 390 (D15). Cycle 9: 2.28 MB at 1440; 2.16 MB at 768 and 390 (cycle 9, `cycle-9/page-weight.json`; 2.97 MB at 1440 before). With a licence selected (the 4096 texture): 2.89 MB at 1440, 2.76 MB at 768. At 2× density: 3.38 MB at 1440 and 3.12 MB at 768 (over; 3.80 and 3.44 MB before), 2.16 MB at 390 (`page-weight-2x.json`; D15) |
| DOMContentLoaded | ≤ 3000 ms (studio) / 2000 ms (design) | 52–64 ms (company page); 407–508 ms (Metal Explorer, which waits on Chart.js from cdn.jsdelivr.net, so it includes an internet fetch) (`cycle-7/report.json`) |

- **Terrain data (cycle 9):** colour 212 KB (2048) and 591 KB (4096, on demand), elevation 82 KB, borders 108 KB
  (lossless), stills 32–126 KB (seven files, three renders); three.js 0.6 MB is the only library. All are reproducible with
  `tools/make-terrain.mjs` and `tools/make-map-stills.mjs`.

## Risks and decisions

- **Open content items (R1–R12, `CONTENT.md`):** the unfinished hero headline, inferred marker names, conflicting
  year and site counts, photo rights, and the legal entity. None were resolved by invention. Each is listed in
  `studio/DECISION_REGISTER.md`.
- **Photo rights (R11):** every portrait already appears on the current site. No written release has been seen.
- **Upstream imagery source:** the satellite imagery inside AREMCA's old licence map has no recorded upstream source.
  Cycle 9 stopped loading it (D2); the files stay in the repository.
- **GSAP:** the standard "no charge" licence page could not be read on 2026-10-25. It is recorded from the package
  metadata and should be re-checked before release.
- **Generated copies:** `aremca-public/` and `dist/aremca-website-standalone.html` are rebuilt from the working source
  by `tools/build-dist.mjs` (cycle 4). `dist/kazakhstan-globe-standalone.html` is the legacy viewer (D6). Nothing was
  pushed or deployed.
- **NASA imagery (D8):** the terrain behind both maps and the About still are credited NASA imagery used on a
  promotional site. AREMCA must confirm the use.
- **Funnel copy (D9–D12):** the stage names and the illustrative-marks note are new and await approval. The captions
  quoted from the CONFIDENTIAL deck were removed in cycle 5. The basis for US$100M+ is not stated anywhere.
- **Lab limits:** headless Chromium only. There are no real-device, Safari or Firefox runs and no field Core Web
  Vitals. Most checks ran WebGL on the software path (SwiftShader); cycle 9's screenshots and one performance run
  used this machine's GPU (Apple M4 Pro through ANGLE Metal).

## Cycle 10: "Cinematic Website Redesign" brief (2026-10-26)

The owner's brief (pasted in session, 2026-10-26) asks for three distinct experiences instead of one Kazakhstan
satellite map repeated: geological exploration, geographic presence (the licences map, protected and unchanged), and
data-driven discovery (the funnel without a map). Full creative autonomy; no questions on ordinary design decisions.

**Inspection (before any change):** the Kazakhstan silhouette appeared four times. (1) The About plate: a still of the
terrain map (`assets/terrain/still-*.webp`) that expands from an inset to full bleed (GSAP pin). (2) The licences map,
live WebGL (`js/terrain.js`, `js/licences.js`), protected. (3) The funnel on the same terrain (`js/funnel.js`), with the
stills as its fallback. (4) The REE-belts map (`assets/img/ree-belts.webp`) dimmed behind Contact. (1) and (3) share the
terrain engine and stills with (2); they are views of the same assets, not separate map implementations.

**Decisions:**

- **About becomes "the section beneath the valley"** (`js/geology.js`). An illustrative geological cross-section under
  the hero's own ridge line (the first `.hero-lines` trace). At large scale it is a geologist's drawing on navy:
  standard lithology patterns (dots for sandstone, dash and dot for siltstone, dashes for shale, bricks for limestone,
  scattered crosses for the intrusion)
  and hairline contacts. Real rock, from CC0 photographed textures with their normal maps, appears only where light
  reaches: a band under the surface, and a drill hole that descends from the valley to a skarn at the contact of an
  intrusion, lit as it goes. Copper marks the mineralised zone, as it marks the sites elsewhere on the page. Raw WebGL
  (one triangle, no three.js), drawn only when the scroll position changes.
  - Rejected: a fully textured section (looked like a photo-filled diagram: tiling, ribbons, a tombstone intrusion);
    "powers of ten" photography (no consistent licensed set); a 3D block model (generated geometry, against the
    owner's standing rule; heavier).
  - Scroll: a sticky stage (same mechanism as the funnel, so it works at every width without GSAP pinning): surface
    with the About text, descent along the hole, the target, then a pull back to the whole section.
  - Content integrity: labelled "Illustrative section" on the page; generic rock names only; no grades, tonnages or
    depths of a deposit; the scale bar is a scale, not data.
- **The funnel becomes "signal to selection"** (`js/funnel.js` rewritten, Canvas 2D). Twelve stacked survey profiles,
  the site's signature (survey lines carrying data), with 174 picked anomalies; 19 are selected as open squares; four
  turn copper and take their names; at the value stage the names go and the profiles converge into one funnel and its
  output ring, with US$100M+ set large under it where the frame has room (added after the independent review): the
  output of the whole funnel (D10). Marks are not ranked by amplitude, so the picture implies no scoring. Labelled
  illustrative.
- **Licences:** untouched (markup, `js/licences.js`, `js/terrain.js` code). Only comments that named the funnel change.
- **Contact background:** removed after the visual pass: the REE belt map was one more Kazakhstan silhouette. The file
  and its register history stay; decision register D17 records that the brief did not name Contact.

**Assets:** eight Poly Haven textures (CC0), packed as luminance + normal at 512 px, WebP q66 (about 505 KB in all;
q70 until the review pass), built by `tools/make-geology.mjs` with the stills for no JS, no WebGL and short windows.

**Checks added:** syntax of `js/geology.js` and the new tool; contract tests for the illustrative labels, the funnel
without a map, and the geology assets.

**As built, and what the review pass changed** (screenshots in `studio/evidence/cycle-10/`):

- Visual passes on the GPU (`shots/`, `map-shots.mjs --gpu`, before and after at 1920, 1440, 768 and 390) and in
  software (`geology/`, `funnel/`). Fixes from them:
  - the About text could sit over the ridge: `surfaceView()` now searches the framing so the ridge clears the text and
    the valley stays in view (this held only at the audited sizes; see the independent review below);
  - phone labels collided: names are placed each frame with collision culling and a surface check;
  - the line function could call smoothstep with zero width, which GLSL leaves undefined: the width now has a floor;
  - the scale and note sat on the drawing at 1.8:1: they now sit on a Night chip;
  - the copper Skarn name read at 1.4:1 on the copper hatch over lit rock, even with the label halo: it now sits on a
    square Night tag, and every name gets the dark stroke the map names use (`geology-check` measures names against
    their halos);
  - the About text had a zero-offset Night glow, which the design system forbids and the Impeccable detector flagged:
    removed; contrast still passes without it;
  - at 1920 the About context and the licences terrain could both be alive for a stretch of scroll: the section now
    gives up its context when the licences map comes within 1.5 screens; a first version decided from flags set by
    several observers, whose callbacks can arrive in any order, and rebuilt far away at 375; it now measures distances
    when asked;
  - the rock textures moved from q70 to q66 (26 KB less) so the 1920 audit case, new this cycle, fits the 3.0 MB
    budget (it was 1.9 KB over).
- Results: engineering checks pass (`studio/evidence/checks.json`); `geology-check`, `funnel-check`, `map-check` and
  `dist-smoke` pass; the studio audit passes 20 cases with 0 issues (`cycle-10/report.json`); GPU frame timing while
  wheel-scrolling (Apple M4 Pro, ANGLE Metal): About p95 9.6 ms, funnel 9.3 ms, platform 9.6 to 9.8 ms, no About or
  funnel frame over 25 ms; the licences map's shots at 1440 and 1920 are byte-identical before and after for the
  overview and the country view, and within 7 levels on a few hundred pixels (one pin's anti-aliasing) for the four
  selections.
- The Impeccable detector reports the same 20 findings as on the previous commit (none new;
  `cycle-10/impeccable-detect.json`, `impeccable-detect-9e62985.json`).

**Independent review, round 1** (`studio/reviews/visual-review.json` before this round's fixes; a fresh-context agent
given the brief, the rubric, the evidence and a live GPU browser). Verdict: fail, with five defects and four
preferences. What changed:

- R1, the About text over the ridge in short windows (1366x768, 1280x720, 1536x864, 960x540, 1024x500, 200% zoom as
  720x450): `surfaceView()` kept the valley in view at any cost, clamping the camera back over the text when both
  could not fit. Text clearance now wins; in a short window the valley goes below the frame and the descent brings it
  back. `geology-check` now opens those six windows and fails if any drawn pixel lies behind the About text at the top
  of the track, or if the text loses contrast. (Round 2 found this held only at the top of the track; see below.)
- R2, the captions hid the note "Illustrative section, not drawn from survey data." on narrow screens for about a
  quarter of the track: the scale and note sat inside the sticky stage, whose stacking context sits under the flow
  of text. They moved to their own sticky layer (`.geo-over`, the stage's geometry, z-index 2), so captions pass
  under them; on narrow screens they form an opaque strip at the stage's foot that settled captions rest above.
  `geology-check` hit-tests the note every 2.5% of the track in each running tier.
- R3, US$100M+ had the same type treatment as the other stages: where the frame has room, the value stage now sets
  the figure at display size (1.3 to 2.2 times the heading, as wide as the plot allows; 128 px at 1920x1080, 59 px at
  390x844) under the point where the profiles meet, right-aligned to the output ring and joined to it by a hairline;
  the profiles close up into the top of the frame to make room. The list keeps the figure at ledger size (and for
  assistive technology, as the display is a visual copy inside the hidden plate). Where the frame is too small the
  list's own figure grows instead. The names are gone by then, so the value is still never the four sites' (D10).
- R4, the output ring touched or crossed the screen's edge on stacked layouts: the plot, the ring and the names keep
  inside the page's gutters where the frame runs edge to edge. `funnel-check` fails if anything drawn crosses the
  gutter, or if the display figure leaves the frame or overlaps the heading, list or note.
- R5, the before/after wording above overstated the match; corrected. At 390 the full-viewport shots differ because
  the page above changed height; the map element alone matches once aligned by one CSS pixel
  (`shots/element-390/`).
- Preferences taken: R7, the lit rock along the hole read as a searchlight: it now narrows and dims towards the
  collar (the stills were re-rendered; label positions unchanged). R8, the funnel's frame was empty before the
  sweep: the profiles now wait faintly (`funnel-check` fails an empty frame at the top of the track).
- Preferences left open: R6, the wide opening's empty upper right: the binding constraint there is the text's clear
  ground, and filling it would need about three times the zoom on one shoulder, losing the hero's ridge line the
  section is built on; the drawing fills from 5% of the track. R9, on narrow screens caption 01 is still being read
  as the contact appears: the beats are shared by every layout, and the narrow captions sit at the stage's foot, so
  they settle at the same moments as the wide ones but enter later.
- The new checks were run against a copy with the three defects put back (port 4319, scratch only): `geology-check`
  failed all six short windows and every note sample, `funnel-check` failed the gutter at every stacked width.
- After the fixes: `geology-check`, `funnel-check`, `map-check`, `dist-smoke`, the manual checks and the engineering
  checks pass; GPU frame timing (`perf/gpu-timing.json`): About p95 8.7 to 8.9 ms, funnel 8.6 to 9.0 ms, platform 8.8
  to 9.1 ms, no About or funnel frame over 25 ms, never two WebGL contexts; page weight unchanged. The Impeccable
  detector first reported three new type-ramp findings (a repeated ledger size, the fallback size, a measuring-only
  literal): the rule was merged, the fallback documented as a DESIGN.md token, and the figure measured on its text;
  it is back to the previous commit's 20 findings.
- One studio audit after these fixes failed at 1920 (`cycle-10/report-transient-geology-context-loss.json`): headless
  Chromium lost the About section's WebGL context after it had drawn. The page fell back to the still as designed,
  which exposed a real defect: resetting the drawn names left the bit's label with an empty `style` attribute, and
  the rule that shows names placed on the still matched it, so "Weathered cover" sat stray at the plate's left edge
  (axe: 1.53 contrast). A phone turned into a window under 420px tall mid-descent would have shown it too. The reset
  now removes an emptied attribute, and `fail()` marks the context off. `geology-check` gained both fallbacks (the
  context lost at 1920, a phone turned short), each with the bit's name lit first; the copy with the old reset
  (port 4319) fails both, the fix passes. The same run was over the byte budget (3.10 MB): after a loss the fallback
  still (123 KB at 1920) loads on top of the textures already fetched. That happens only after a context loss and is
  left as it is.

**Independent review, round 2** (a second fresh-context agent, same brief, rubric and live GPU browser). Verdict:
fail, with three defects and eight preferences. Round 1's R2, R3, R4, R5 and R8 fixes were confirmed, and the fact
rules held (the funnel's names leave before the value, nothing implies scoring, the section is labelled illustrative
in every tier). What changed:

- D1 (medium), the About text crossed by the ground during the descent in short windows: R1's fix framed the top of
  the track only, and once the camera dived, the ridge, rock and lit hole passed back behind the paragraph and byline
  (ground as low as 1.13:1 against the text at 720x450, the 200% zoom of 1440x900). Two causes, both fixed in
  `js/geology.js` and `css/style.css`:
  - The beats assume captions 01 and 02 fill the screen at 1/3 and 2/3 of the track, true only while the About text
    fits one screen. The track is now read through where the captions actually are (piecewise, through
    `(caption 01, 1/3)` and `(caption 02, 2/3)`); where the text fits, this is the identity.
  - The opening now holds until the text has gone. Each layout measures the shortest hold after which, at every
    later track position, the highest ground under the text stays below its foot (as far as at the top), in the
    tier the visitor has; the descent then catches up by caption 01. Measured holds: 5% of the track at 1920x1080,
    1440x900, 768x1024 and 390x844 (unchanged), 6 to 22% in short windows. In windows up to 620px tall the text
    filled the screen until caption 01 arrived, leaving no room, so the intro gains half a screen after the text
    there. A layout costs 3 to 12 ms in headless software Chromium (it runs on resize, as before).
- D2 (medium), the stepped tier (reduced motion, Save-Data, low memory or few cores) cut to the descent at a fixed
  17% of the track, with the copper hole and lit rock running through the byline at 390x844 (1.11:1): the same hold
  is measured for the stepped tier, where the descent arrives whole, so the cut waits for the text (holds of 7 to
  25%).
- D3 (low), on the phone still (no JavaScript, no WebGL) "Sandstone" crossed the surface line and "Drill hole" sat on
  the ridge at 320 to 390: the still's names were placed with no test against the ground. The rock names now read
  the surface across the whole name, scaled to the size the names reach against each still (shown from 320px wide
  for the tall one, 600px for the wide one); "Drill hole" sits beside the hole, under the ground, in the stills and
  in the live final frame (which used to drop it); "Fault" is anchored lower on the fault, clear of the hole. The
  still label positions in `index.html` were recomputed with the stills' own code; the still images are unchanged.
- New checks in `geology-check`: the About text on clear ground every 2% of the track while any of it is on screen,
  with the drawing settled each time (the page marks `data-at` when it settles), in 12 windows moving and 8 stepped;
  and the still's names, at six widths, on neither the surface band, the drill hole nor each other. A copy with the
  old track reading, without the short-window room and with the old still positions (port 4319) failed 98 times,
  across every short window, the stepped tier at every width and the stills at all six widths; the fix passes.
  Writing the sweep exposed a bug in the check's own measure: a text box rounded one row past the screenshot read
  that row as drawn; boxes are now kept inside the image.
- Preferences, decided: P1 (the empty upper right of the wide opening) is R6 again, left open. P2 (short windows open
  on an empty frame): the price of the text's clear ground, left open. P3 (caption 01 still on screen as the contact
  appears on narrow screens) is R9, left open. P4 (the narrow caption bands read as slabs) and P5 (the lit rock still
  reads as a beam; the rock patterns are hard to tell apart at section scale) are left for the next pass. P6 ("Priority
  opportunities" directly above US$100M+ echoes "4 Priority sites"): the stage names are the owner's (D12); added to
  D12 for their confirmation. P7 (the funnel plot about 20px under its heading at 768 and 390) is left open. P8 (the
  documents drifted from the site): the scale bar in `CONTENT.md` now reads 50 to 500 m; this note corrects R1; the
  live final frame now keeps "Drill hole" as the stills do.
- After round 2: `geology-check`, `dist-smoke` and the engineering checks pass; GPU frame timing on the final source
  (`perf/gpu-timing.json`): About p95 9.4 to 9.6 ms (8.7 to 8.9 after round 1), funnel 8.9 to 9.1 ms, the
  unchanged platform baseline 9.2 to 9.3 ms (up 0.1 to 0.4 ms in the same run); no About frame over 17 ms, none over
  25 ms in the About section or the funnel, never two WebGL contexts.
- A cold-start note: the first page of a fresh headless browser sometimes fails the WebGL probe (the About section
  then shows its still); later pages do not, and it was not seen in the GPU (Metal) runs.


**Independent review, round 3** (a third fresh-context agent, same brief, rubric and live GPU browser). Verdict:
fail, with four defects. Round 2's D1, D2 and D3 fixes were confirmed live, `#licences` was unchanged, and axe found
no violations at 1440 or 390 in either motion setting. What changed:

- N1 (medium, D10), the funnel showed the value beside the four sites in passing: the list moved to stage 04 at 84%
  of the track while the names faded only from 85 to 90% and the copper rings went with the profiles' convergence
  (85 to 96%), so for about 3.5% of the track (113px of scroll at 1440x900) "Priority opportunities · US$100M+" was
  lit next to four named copper sites, at every pinned width. The four sites now let go on their own ramp (names
  77 to 81%, copper 77 to 83%), before the list moves on; the convergence keeps its timing. `funnel-check` sweeps
  every 1% from 60% to the end at 1440, 768 and 390: wherever the list shows the value, the names must be invisible
  and the frame must hold no copper pixel.
- N2 (medium) and N3 (low), names showed through the captions: on narrow screens the settled captions sit in a 94%
  Night band at the stage's foot, but the drawing was framed for the stage's full height and `place()` kept names
  clear of each other and the ground, never of captions. In short narrow windows (720x450 at 2x, 800x500) caption 03
  covered the hole, the skarn and the granite, their names showing faintly through it; on phones and tablets names
  showed through captions passing over the drawing. Now:
  - captions count as obstacles for names, so a name under a caption, passing or settled, is hidden;
  - on narrow screens the views are fitted in the room above the tallest caption (the section, on a narrow
    landscape window, shows whole);
  - a narrow window with under 200px above the captions (720x450 at 2x, 800x500, 600x480) shows the still layout, as
    a window under 420px tall already did: the still with its names, then the About text and the captions in flow.
  `geology-check` sweeps every 2% from caption 01 to the end at 390x844, 360x640, 768x1024 and 880x560 (moving) and
  390x844 and 360x640 (stepped): no shown name may meet a caption, and the settled section must name the skarn and
  the granite above its caption; and it checks the still layout at the three short narrow sizes (the text sweep's
  short narrow windows became 880x560 and 800x600).
- N4 (low), at 768 a mark on the funnel's first profile touched the heading: the stacked frame began 6px under the
  heading and the first profile swings up to 30px above its baseline, beyond the frame's top inset. The frame now
  begins 32px under the heading; `funnel-check` measures, from the second stage, the highest drawn pixel against the
  heading (16px at least; measured 21 to 33px).
- Mutation run: a copy with the old release timing, the 6px margin, no caption obstacles, no fitting above the
  captions and no still rule (port 4319) failed `funnel-check` 43 times and `geology-check` 85 times, in each of the
  new checks; the still-layout check also now reports a missing still instead of stopping. The fix passes both.
- Preferences left open: P1 and R6 (the wide opening's empty upper right), P3 and R9 (caption 01 still on screen as
  the contact appears on narrow screens), P4 (the narrow caption bands read as slabs), P5 (the lit rock reads as a
  beam); P2 no longer applies at 720x450, which now shows the still layout. P6 is with the owner (D12).
- After round 3: `geology-check`, `funnel-check`, `map-check`, `dist-smoke` and the engineering checks pass; GPU frame
  timing (`perf/gpu-timing.json`): About p95 9.3 to 9.5 ms, funnel 8.9 to 9.3 ms, platform 9.4 to 9.6 ms; no About
  or funnel frame over 25 ms; never two WebGL contexts.

## The simplification plan, all six batches (2026-10-30)

Source: `studio/plans/SIMPLIFICATION_PLAN_2026-10-30.md`, from the usability audit
(`studio/reviews/USABILITY_AUDIT_2026-10-30.md`). Batch 1 is recorded in register D22; the rest in D23. The changes
that wait for AREMCA are prepared, not built, in `studio/plans/OWNER_DECISION_PACKAGE_2026-10-30.md`.

- **Owner request, during the cycle:** "remove the 100m text in funnel". Asked, the owner chose to remove US$100M+
  from the funnel and the page, with the value stage. The funnel is three stages (174 → 19 → 4) on a 260svh track
  (250svh on phones; was 460 and 440); `js/funnel.js` holds each for about half a screen (`HOLD=[.3,.62,.95]`).
  The review-only stage names went with it (P1-17): each row is its figure and one label.
- **Section order (P1-20):** Hero → About → Platform → Funnel → Licences → Services → Management → Contact, the
  narrative order of the owner's brief; the nav follows it. Section ids are unchanged, so deep links still work. The
  header theme reads `data-theme`, so it needed no change.
- **About (P1-3, P1-14):** the root cause of Batch 1's 19 failures was that each caption step was a screen tall and
  the camera beats were measured from the step tops, so the descent could start only once the text had gone. The
  captions are now in one sticky slot (`.geo-track`, a screen of hold) and take their turns there; `layout()` reads
  where the slot starts and places the beats C1 and C2 after it, and `geology-check` reads the beats through the same
  warp (`data-hold`, `data-c1`, `data-c2` on `#geo`). No offsets per viewport. About is 2.5 to 2.7 screens (was 4).
- **Licences (P1-4, P1-5):** the metals in words above the approved symbols; a one-line definition of a licence;
  six metals link to their Metal Explorer stories (P1-24), outside the buttons.
- **Copy (P1-10, P1-11):** acronyms expanded with `abbr`; the platform steps read Read, Combine, Choose.
- **Metal Explorer (P1-21 to P1-24):** H1 "Metal Explorer"; a visible "← AREMCA" home link on phones; a phone
  "Find an element" list (44px rows, 14px text, the full table one tap away); touch wording; `#Symbol` deep links on
  load and on hashchange, with focus on the story heading and no history entries. All eight copper steps are checked
  by keyboard, arrows and click at four widths (`tools/qa/explorer-checks.mjs`).
- **Funnel top (found by `funnel-check` after the reorder):** at 768 the stacked frame's highest swing came within
  14px of the heading. The frame's top inset is now computed from the profile amplitude (`js/funnel.js` `size()`), so
  it keeps 16px at every stacked size.
- **Page weight:** a 1200px copy of the platform magnetics image (130 KB, was 236 KB at 1800px; at 1920 the image is
  shown about 1000px wide) and the colour portraits loaded on the first pointer over the team (they are a hover
  effect). The 1920 transfer after a full scroll is 2,872,922 bytes in three runs, each with the terrain loaded
  (was 3.33 MB in the audit; budget 3,000,000, unchanged); 1440 is 2.62 MB, 768 and 390 2.52 MB
  (`studio/evidence/implementation-2026-10-30/transfer-*.txt`). With a licence selected, 1440 and 768 still load the
  4096 colour texture and go over (D15, unchanged by this cycle).
- **Not built (owner decisions):** Decision A (P0-3, P1-6 to P1-9, P1-18, P1-19) and Decision B (P0-4, P0-5,
  P1-13). P1-12 is moot.
- **Independent review, round 1 (a fresh agent, 2026-10-30): fail, three defects, all fixed.**
  - R-1 (medium): the open mobile menu was centred in a fixed overlay that could not scroll, so at 720x450 (200% zoom)
    and 844x390 (a phone held sideways) links were cut off above and below the window and one sat over the logo. The
    menu now scrolls on its own (`overflow-y:auto`, Lenis told to leave it alone with `data-lenis-prevent`), the list
    is centred only while it fits (`min-height` instead of `height`), and windows under 560px tall use smaller links.
    `studio/evidence/implementation-2026-10-30/scripts/menu-reach.mjs` checks, at six sizes, that every link is reached
    by Tab and by the wheel, clear of the bar. This predates the cycle.
  - R-2 (low): the Metal Explorer header was 339px wide at 320 (400% zoom). Under 375px the logo is drawn 18px tall
    and the links' decorative dots are dropped.
  - R-3 (low): the phone list said "All 119 elements" (it counted the NdPr mix) where the hero says 118. It now says
    "All 118 elements, plus NdPr oxide."
  - R-4 and R-5 (preferences, open): the story heading's focus box runs into the line above it, and with reduced
    motion GSAP ScrollTrigger still ticks at idle (nothing moves).
  - R-6 (documentation): the stale passages in `DESIGN.md`, `studio/design/DESIGN.md` and
    `studio/design/REFERENCE_ANALYSIS.md` were brought up to date.
- **Independent review, round 2:** R-1 to R-3 and R-6 confirmed fixed live. New, R-7 (low): opened by keyboard after
  scrolling down, the menu started scrolled by 36px, its first link half under the bar, because the link was focused
  while the header slid back in. The menu now resets to its top and focuses the link with `preventScroll`;
  `menu-reach.mjs` checks that path at six sizes.
- **Targets not met:** About is 2.68 screens at 1440 (plan P1-14: 2.6 or less; 2.60 at 390, 2.49 at 768). The page is
  16.1 screens at 1440 and 16.2 at 390 (plan: 14.5 or less; 13.8 at 768): the pinned platform stack (3.8 screens on
  wide screens) and the management section on phones (3.6 screens) are outside the plan's changes.
