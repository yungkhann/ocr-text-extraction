# 07 · Build report: "The Descent", as built (2026-11-05)

The owner approved T-1 to T-5. This file records:
- what was built from `01`–`06`;
- how it looks and behaves;
- where and why it departs from the plan;
- what is missing;
- how it was tested.

Nothing is committed, pushed or deployed.

## 1. What was implemented

| Area | Files | Result |
| --- | --- | --- |
| The Descent (T-1) | `index.html` (`#hero`), `js/archives.js`, `css/style.css` | The hero and the About archive sequence are one pinned stage (300vh of scroll, 240vh on phones): valley at rest → sink → lift → sheet → satellite wipe → ghost and outline → camera on the target → link |
| Type (T-2) | `css/style.css`, `index.html` | Inter Tight 400 (450 for small titles) for display and text; Martian Mono for controls, indices, coordinates and figures. The Geologica face and its preload are gone from the company page (Metal Explorer keeps it) |
| Removals (T-3) | `index.html`, `js/main.js`, `css/style.css` | Preloader and its count, hero dust canvas and arcs, the licence-name marquee, pointer ring, magnetic buttons and the pinned horizontal Platform strip are removed |
| Horizon edges (T-4) | `tools/make-sayak.py --profiles-only`, `assets/sayak/profiles.json`, four `.edge` SVGs | Four real Copernicus DEM GLO-30 transects of the Sayak footprint (47.12, 47.14, 47.16, 47.18°N; 160 samples, 3-point mean, normalised per transect), one per night/light boundary, rising from flat as each boundary scrolls up |
| Scroll cue (T-5) | `.ds-cue` | Wordless: a copper bead slides down a short hairline twice at bottom centre of the rest state, then stays still. It fades over the first 300px of scroll |
| Capsule header | `index.html`, `css/style.css`, `js/main.js` | Floating glass capsule (max 1040px): chalk glass over light grounds and over the valley's sky, night glass over dark ones. Six links, a copper dot under the section in view, one mono wipe CTA (Contact us). Phone and tablet: logo and menu button; a night-glass drawer under the capsule with a scrim, staggered links, and Metal Explorer and Contact us as buttons at its foot |
| Buttons | `css/style.css` | One wipe component (mono 11px, 44px minimum, radius 6px): navy with a copper wipe on light, copper with a paper wipe on dark, ghost outlines, and an XL email variant |
| About | `js/survey-grid.js`, `css/style.css` | Centred kicker, title and statement written by word behind a copper head (unreached words stay Ink 2, 7.8:1), signed in mono. Behind it, the survey-grid canvas |
| Platform | `js/steps.js`, `css/style.css` | A sticky 3:2 panel; the step at the reading line wipes its picture up, a copper survey tick slides along the panel's edge, the frame counter rolls 01 / 03, and the step text inks by word |
| Funnel | `css/style.css` only | Re-typed (mono figures, Inter Tight labels). `js/funnel.js` is unchanged |
| Licences | `css/style.css` only | Re-typed. `js/terrain.js` and `js/licences.js` are unchanged |
| Services | `index.html` (`ol.svc`), `css/style.css`, `js/main.js` | Four columns, every claim visible. Under a mouse a chalk ground wipes up and the profile trace turns copper. The traces draw once on arrival |
| Management | `css/style.css` | Hairline lattice with gradient crosshairs at every corner, a cascade on entry, and the toned-to-colour portraits under the pointer kept |
| Contact | `index.html`, `css/style.css`, `js/main.js` | Brand Navy under its own edge. "Let's talk." is written by letter; the email is the largest button, with Copy email beside it; then the info row, a quiet outlined wordmark and the footer |
| Build | `tools/build-dist.mjs` | Ships and inlines `js/survey-grid.js` and `js/steps.js` |
| Tests | `tests/site.test.mjs` | The archive test now targets `#hero` (new track and scan-line rules). Two new tests: the edges are the recorded DEM profiles, and the Trionn extras and Geologica are gone. 32 tests |

## 2. How it looks and behaves

### The opening, scroll by scroll (1440×900)

1. **Rest.**
   - The valley fills the window. On load the photograph settles from 1.045 to 1, and the headline's lines rise.
   - The navy headline sits in the sky's V, with the land in front of it. Its clearance from the ridge is checked at
     462 viewports.
   - The descriptor and the two actions are on a night chip at bottom left, LONDON · ASTANA is at bottom right, and the
     chalk capsule floats above.
2. **Sink (first ~400px).** The land grows 8% from its foot and the sky 2%, so the ridge rises. The headline sinks 27%
   of the screen (36% on portrait screens), passes behind the ridge and fades. The chip fades and drops 14px.
3. **Lift.**
   - A copper survey line climbs the stage. The land is cut away below it and drifts up 7% (the sky 3%), dimming as it
     goes.
   - Underneath lies the record: the Soviet sheet in a centred frame (at most 16:9) on the night ground, settling from
     1.05 as it comes up.
   - Registration crosses and round coordinates fade in around the frame.
   - The capsule turns to night glass once the line has passed under it.
4. **Beat 1.**
   - In the night band below the frame: "Mapped by Soviet geologists. Filed away for decades." It writes in letter by
     letter behind a three-letter copper head and dissolves the same way.
   - The tag "Placeholder sheet, not the Sayak survey" shows whenever the sheet does.
5. **Beat 2.** A copper scan line runs down the sheet, and the Sentinel-2 image appears behind it, settling about the
   line so ridges stay registered. "Sentinel-2, 29 August 2026, at ten metres a pixel."
6. **Beat 3.** The sheet returns as a 25% ghost, and the anomaly outline draws itself in copper. "Same ground, read
   again with satellite, geophysics and AI."
7. **Beat 4.**
   - The camera moves onto the outline: centred on it, sized to fit, 1.1 to 1.35×, kept inside the picture. The
     coordinates move with it.
   - The label "SAYAK · SKARN AU–CU–MO · TARGET ZONE" arrives, and the last caption is the link "See all four licences
     →".
8. **Exit.** After the pin, the stage sinks at 40% of the scroll speed while the credit and About's white DEM skyline
   rise over it.

### Phone (390×844)

- **Valley:** full screen, with the headline in the sky and the chip across the foot (the actions stacked, 48px tall).
- **Descent:**
  - the frame is about 57% of the screen, using the tall 900-column crops, with the caption band below at 26 to 31px;
  - the scan line runs down, as on desktop;
  - the label wraps to two lines.
- **Platform:** the panel sticks under the capsule and the steps scroll beneath it. The tick runs along the panel's
  bottom edge.
- **Services and Management:** single columns.
- **Contact:** the email is a full-width button.
- **Menu:** the drawer opens at its top with focus on About us. The two action buttons sit at its foot, within thumb
  reach.

### Reduced motion

- The Descent:
  - the valley is a still;
  - past 10% of the scene, four stills cross-fade as their captions switch, and the captions are shown whole;
  - the stage does not sink after the pin.
- All text is fully inked and the edges are static profiles. The survey grid is one still frame, the Platform is the
  plain picture-over-text layout, and there is no smooth scroll.

### No JavaScript

- The valley is a full screen, followed by the sheet and the satellite image side by side with the captions in flow.
- Every section is in normal flow, the edges are static and the email is a plain mailto link.

## 3. Deviations from the plan, and why

| Plan (03/04/06) | As built | Why |
| --- | --- | --- |
| The sheet frame spans the stage's full width | A centred frame, at most 16:9, on the night ground | At full width (≈2.4:1 at 1440×900) the frame shows only 63% of the sheet's height and cuts the tall Sayak outline top and bottom. 16:9 keeps the whole outline in view and reads more clearly as a document on a table |
| Zoom 1 → 1.35 about the outline's centre | A camera move: centred on the outline, sized to fit (clamped to 1.1–1.35), kept inside the picture | A fixed 1.35 crops the outline at 16:9. The fitted move always ends with the target framed, and it never shows the empty ground outside the image on the phone crop |
| Capsule dark over the hero | Chalk glass while the valley shows, then night glass once the survey line passes under it | Dark glass over the bright sky read as a grey slab; the light capsule continues the navy headline. The header follows a `data-hdr` hint from the Descent |
| Hero headline in display lines | The same lines, shrink-wrapped (inline-block) and height-aware on phones and short windows | Needed for the ridge clearance at 462 viewports (`hero-ridge.mjs`: 0 failing) |
| Phone Platform: a horizontal swipe row with prev/next | A sticky panel on top, with the steps scrolling beneath it | One interaction model on every size; no hidden steps and no extra controls. The tick still tracks the visible step |
| Services: hover widens a column (flex 1 → 1.4) | Under a mouse a chalk ground wipes up and the trace turns copper; no widening | Widening reflows all four columns' text while the pointer moves across them. The wipe gives the same response with no reflow |
| Phone Services: a swipe row with an index | A stacked list | Four short claims read faster stacked, and nothing is hidden off screen |
| Menu links fade in letter by letter | Links stagger in, one at a time (45ms) | Per-letter splitting of nav links would fight the tests' plain-anchor contract and adds little at 26px |
| Captions dissolve then the wipe | As planned, with a gap: no caption is on screen during the wipe | "Text never fights a transition" (02, P2) |
| Placeholder tag always shown | Shown whenever the sheet is visible (rest, beat 1, and with the ghost in beats 3 and 4); hidden over the satellite image alone | The tag describes the sheet; over the satellite alone it would mislabel Sentinel-2 imagery |
| Edge paths with `L` per point | One lineto, then implicit coordinates | `L10.0…` matched the funnel test's guard against survey-line numbers (`L01`–`L12`) |

## 4. Limitations and missing assets

- **The real Sayak survey sheet is still missing.** Beat 1 shows a placeholder sheet from another area, labelled on the
  page and in its alt text. The outline is traced from the placeholder, not from Sayak data. `scripts/checks.mjs` and
  `scripts/assets.mjs` fail on these four placeholder files on purpose. When the sheet arrives, follow the steps in
  `studio/STATE.md`.
- **The Platform step 01 picture** is 540×360, shown in a panel up to about 650×420 at 1440, so it is slightly soft. A
  larger crop of AREMCA's own archive would fix it.
- **Safari and iOS were not tested.** All browser checks ran in headless Chromium (Playwright, Metal GPU). The Descent
  relies on `position: sticky`, `clip-path: inset()`, container query units (`cqw`, `cqh`), the individual `translate`
  and `scale` properties and `backdrop-filter` (with the `-webkit-` prefix). All are supported in current Safari, but
  were not observed there.
- **Not measured:**
  - frame timing on a real phone or tablet (the figures below are headless Chromium on this Mac at 120 Hz, with
    phone and tablet viewports, not phone hardware);
  - axe (no axe run; keyboard, focus, names and contrast were checked directly, below).
- **`tools/qa/map-check.mjs`** still looks up the removed `#geo` section in its no-WebGL case and stops there. This was
  already recorded on 2026-11-04. Its cases before that one pass. Its reduced-motion "3-frame cut" case was not
  reached this time.
- **One long task, 55ms,** about 430ms after the licences map creates its WebGL contexts (the unchanged terrain
  engine's first draw). There are none during the Descent.
- **The paper emblem** (`assets/img/emblem-paper.webp`) was used only by the removed intro curtain and the old
  Platform ring. Its register entry was removed so the deploy copy stops shipping an unreferenced file. The image
  stays in `assets/img/`, and git history keeps its provenance.

## 5. Testing results

Browser runs:
- headless Chromium only (Playwright from `tooling/visual-qa`, Metal GPU);
- one browser at a time;
- local server `http://127.0.0.1:4317/`.

Evidence is in `studio/evidence/descent-2026-11-05/`. **Safari and iOS Safari were not tested.**

| Check | Result |
| --- | --- |
| `node --test tests/site.test.mjs` | 32 / 32 pass |
| `node scripts/checks.mjs`, `node scripts/assets.mjs` | Fail only on the four placeholder Sayak sheet files (`sayak-archive-*`), as intended until the real sheet arrives |
| `node tools/build-dist.mjs`, then `--check` | Generated copies current: 65 files in `aremca-public/`, plus `dist/aremca-website-standalone.html` (4.45 MB) |
| `tools/qa/dist-smoke.mjs` | PASS. Checks the deploy copy (company page and Metal Explorer) and the standalone build with every request blocked. Results: no page or console errors and no failed requests; both faces load; the satellite layer is loaded; the outline adds 0.32% copper pixels (0 with it hidden); the funnel names all four sites |
| `tools/qa/hero-ridge.mjs` (462 viewports, 320–2560 wide) | 0 failing. Smallest clearances: 11px between a headline baseline and the ridge, 9px for the subline's descenders, 74px from the subline to the buttons |
| `tools/qa/nav-contrast.mjs` (1440×1000, 768×1024, 390×844; motion and reduced; 5,162 samples) | PASS. Minimum 6.74:1 for links, the menu button and the logo (thresholds 4.5 and 3) |
| `tools/qa/funnel-check.mjs` (13 sizes, 1920×1080 to 320×640, plus short windows) | PASS. Motion frames p95 8.9–9.7ms against a baseline of 9.0–9.6ms. Reduced motion shows the settled stages |
| `tools/qa/map-check.mjs` | 1440 motion, 390@2 and 320@2 motion, 390@2 full and 1440 reduced all pass. Entrance 1.7s, flights 194–198 frames, frame p95 9.5ms, heap 12–13 MB, page CLS ≤ 0.0084. It then stops on the pre-existing `#geo` lookup |
| `tools/qa/page-weight.mjs` | 1440×900: 2.36 MB in 33 requests (2.97 MB with a licence selected). 768×1024: 2.23 MB. 390×844: 2.26 MB |
| Descent frame timing (wheel through the whole pin) | p95 9.1ms at 1440×900, 8.6ms at 768×1024 and 9.1ms at 390×844, against a page at rest of 9.1, 9.7 and 9.4ms. The worst frame is 10.3ms, and none exceed 25ms |
| Interaction run, 19 checks | All pass (details below) |
| Visual review | The Descent at 1440×900, 768×1024 and 390×844 in motion, every beat. Reduced motion at 1440 and 390. Every section at 1440 and 390. The menu at 390 and 768. The no-JS page at 1440. No console errors, page errors or failed requests in any run |

Interaction checks:
- **Keyboard into the Descent:**
  - focusing a hero action from mid-scene returns to the rest state;
  - focusing the caption link jumps to beat 4, with its caption shown and the link on screen;
  - the captions keep their whole sentences for assistive technology (the split letters are `aria-hidden`).
- **Navigation:** the copper dot follows the section in view.
- **Platform:**
  - the active step, picture and counter follow the reading line (01 → 02 → 03);
  - the tick moves 25% → 50% → 75% along the panel's edge.
- **Contact:** Copy email copies `hq@aremca.net` and shows "Copied". "Let's talk." keeps its name.
- **Phone menu:**
  - it opens with focus on About us;
  - Metal Explorer and Contact us sit at its foot (758–810px of 844);
  - Shift+Tab wraps inside it;
  - Escape closes it and returns focus to the button;
  - a tap on the dimmed gutter closes it, on the phone and on the tablet.
- **Page length:** 15.7 screens at 1440×900 and 17.4 at 390×844.
- **No JavaScript:** the captions are in flow at full opacity, and so is every section.

Fixes made during verification:
- **Capsule glass:** densified to chalk .8 and night .72. The night value is needed for paper links over the white
  "Let's talk." letters at the close.
- **`nav-contrast.mjs`:** now reads the capsule's own glass (`.hdr-in::before`) and the Contact us button's ground.
  Before, it compared the links with the bare page and failed even where they read well.
- **Shortest narrow windows:** a rule for 599px wide or less and 380px tall or less moves the headline up 4px and
  tightens the gap above the subline. With the real font measured, the subline had come within 1px of the ridge at
  320px tall.
- **`hero-ridge.mjs`:** measures with the computed font family (it named Geologica).
- **`dist-smoke.mjs`:**
  - it measures the Descent at 78% of the track, after the outline is drawn and before the camera moves, instead of
    the old About score's 68%;
  - it counts the copper-hi outline against a frame with it hidden;
  - it checks Inter Tight instead of Geologica.
- **Asset register:** the unused paper emblem is removed (see section 4).
