# Design direction: Read the Ground (2026-11-06; stakeholder revision 2026-11-23)

> **Impeccable audit fixes, 2026-11-24 (override the stakeholder note and the chapter notes below where they differ;
> the root `DESIGN.md` is the system as shipped).** Brand Navy is no longer a ground: Evaluate moves to Map Ground under
> its own horizon edge, so the night chapter (Evaluate, funnel, licences) is one ground; the sources become two ruled
> columns on chalk; navy stays only for the primary button on light, the sheet's numbered markers and the "Ranked
> target" row. Copper is spent on actions, the active state, the selected licence and its pins, the funnel's rail and
> the Method indices; figures, kickers, reporting codes and the hero's second line are no longer copper (the second
> line is Paper 2). Why AREMCA and the six factors are hairline-topped columns with sentence-case titles; the combine
> panel is gone (A to D are ruled rows, "Ranked target" the one emphasised row). Horizon edges now close the licences
> and Management too. One radius rule (documents square, photographs and panels 12 to 20px, controls 6px), the scrim
> tokens, 44px targets, an 11px floor on both pages, and the Metal Explorer aligned to the company measure and copper.

> **Stakeholder revision, 2026-11-23 (overrides the opening and chapter notes below where they differ).** The four-screen
> pinned Descent is gone: the first screen is one AREMCA photograph (A12, open steppe), the headline in the sky, the
> summary and two actions at the foot, no city labels and no scroll cue. The page then explains rather than performs:
> About (what, how, why; the four Services claims as "Why AREMCA") → Archives (the deck's sheet at its own resolution
> with a four-point key; what an archive holds; sources, platform inputs kept apart from wider references, on Brand
> Navy) → Method (remote sensing, geophysics, geochemistry, each with its limits in a disclosure; how they combine) →
> Evaluation on Brand Navy (six economic factors; the reporting codes govern disclosure) → the funnel (unchanged
> drawing, corrected stages, shorter pin) → licences (shorter map; each card carries a dated Sentinel-2 plate of the
> ground around its approximate position) → Management → a compact Contact. Brand Navy now carries two full sections
> and the sources panel, copper stays for figures, keys and actions; light grounds alternate white and chalk. Section
> spacing tightened (`--sec-t`, `--sec-b`, `.sec-head`). The only scroll-pinned scene left is the funnel; the hero
> photograph settles once on load and stops under reduced motion. Photographs show no identifiable faces and claim no
> location.

Status: **current, as built after three review rounds** (rounds logged in `studio/plans/IMPLEMENTATION.md`). Replaces
the "Survey Lines" look described further down (kept as history). Brief: the owner's message of 2026-11-06, "bring the
AREMCA website to the visual execution quality of Terminal Industries", used as a benchmark for execution, not as a
template. Evidence: `REFERENCE_ANALYSIS.md`, section 2026-11-06. Copy and facts: `studio/input/CONTENT.md` (nothing new
is claimed; the only new words are the specimen captions and the platform image descriptions, marked review).

**Mode:** Persuade. **Audience scene:** an investor, partner or official opens the link from an email, at a desk or on a
phone, and decides within a minute whether this is a serious exploration company, what it does and where.
**Thesis of the opening:** AREMCA finds metal by reading old Soviet maps and new satellite data of the same ground.
The first screen says what and where (headline, the four sites, two actions); the scroll then shows it happening.

## Concept

One continuous reading of the ground. The page opens on the valley; a copper survey line lifts the land away (owner
approval T-1, D24) and leaves the Soviet survey sheet of the same place; the satellite image of today comes up under the
sheet in one dissolve, the outline is traced, and the camera moves in on the target. After that, the page explains in
very large plain sentences, shows the method in one panel, counts the funnel, puts the four sites on the map with a
real mineral specimen for each, and closes on navy.

**Signature: the copper line.** A 1px copper hairline (`--copper-hi`) is AREMCA's instrument and its only moving
ornament: the survey line that lifts the valley, the traced target outline, the reading line that inks the About
statement and the platform text, the platform rail tick, and the leader from a licence card to its pin. Copper is spent
only where something is being read, found or chosen.

## Tokens (as built in `css/style.css`)

- **Grounds:** white `#fff` (light chapters), night `#061433` (the opening), map night `#061426` (funnel and map),
  Brand Navy `#002060` (the close).
- **Ink:** `--ink #0a1633`; `--ink-2 #46526b` body; `--ink-3 #687489` labels; `--ink-4 #7c879b` text still to be read
  (used only at 30px and above). On dark: `--paper #f2f5f8`, `--paper-2 #a9b6cf`.
- **Accent:** copper `#c87945` and `--copper-hi #e5a16d`.
- **Type (2026-11-11, current):** Inter Tight (display and text 400, titles and labels 500, small capitals for
  metadata) and Martian Mono for data only; see the Typography section of the root `DESIGN.md`. The line below is history.
- **Type:** Inter Tight (variable 300 to 700) for everything a visitor reads, figures included (300, tabular); Martian
  Mono (87.5% width, 11px capitals, 0.14em) only for coordinates, indices, symbols, data captions and buttons.
  - display (h1): `clamp(46px, min(7vw, 11svh), 96px)`/0.94, -0.035em
  - title (h2): `clamp(42px, 5.6vw, 96px)`/0.98, -0.04em (tablets 48 to 72px)
  - statement: `--cap`/1.04, -0.03em (the opening's statements, About, the closing link)
  - step text: `clamp(24px, 2.4vw, 38px)`/1.18, -0.02em (inked on the reading line)
- **Grid:** 12 columns, margins `max(20px, min(3.65vw, 93px))`, max width 1720px; 4 columns on phones. Chapters that an
  anchor link lands on (Platform, Licences) keep their label clear of the capsule (`--hdr` + 32px).
- **Shapes:** documents (the sheet, the satellite, the map) are full bleed and square; things you use (buttons, the
  capsule, cards, the platform panel) are rounded, panels at 12px with no shadow.

## Composition by chapter

1. **Opening (pinned 460svh, 360svh on phones).** Rest: the valley full bleed, headline in the sky, descriptor and two
   actions bottom left, LONDON · ASTANA bottom right. The headline group leaves (to 7.5%); the survey line lifts the
   land away, fading as it rises, while the sheet settles from 1.05 (5.5 to 16%); "Mapped by Soviet geologists" holds
   15 to 38%; the satellite dissolves in under the sheet (36 to 47%) with the Sentinel-2 note; the outline is traced
   (50 to 64%) and dimmed where it passes under the statements; "Same ground, read again" holds 52 to 75%; the camera
   moves in (72 to 88%), the target label lands and "See all four licences" holds to the end. The placeholder tag stays
   while the outline traced from the placeholder sheet is on screen. Phones use the 900px-wide crop at full height.
2. **About.** On the survey grid (at 55%, gone by three quarters down): the approved sentence as a statement inked word
   by word on the reading line, the founder's name under it.
3. **Platform.** Wide screens: a sticky panel beside three steps, the picture changing as each step crosses the reading
   line, a copper tick on the rail. The pictures are exact crops of the approved platform screen (D13): 01 the Russian
   archive page alone; 03 the field table with confidence bars and review chips, inset on night; 02 the magnetic survey
   recoloured into the palette (D25). Below 1024px: the steps stacked with their pictures, same crops.
4. **Funnel.** (2026-12-01) An archive drawer in perspective, one dossier folder per prospect: slate, grey-board,
   kraft-grey and green-grey covers with paper edges, grain, label plates and a pressboard divider every ten; the front
   file is lit. At 19 the explored files rise with copper tabs and an inked "Explored" stamp; at 4 they come out as open
   record sheets carrying the name, metals and descriptor copied from `#licences`, each a real link that selects its
   licence. The list beside it is a ruled ledger (figure and label, no index strip), never cards. Canvas text keeps
   an 11px floor and is dropped, never shrunk. Plate numbers and which files rise are illustrative (fixed seed); the
   hover note only says what a folder stands for. `.fz-step` is never moved downward.
5. **Licences.** Title centred above the terrain map, which fills the window on wide screens; four site cards on its foot
   (name, metals in words, symbols in mono, a reference specimen). Hovering or focusing a card lights its pin and draws a
   copper leader from the card to the pin. Pins 9px with a ring.
6. **Services.** Wide screens: the title sticky on the left, the four claims passing on the right with their indices.
7. **Management.** One row of four (two by two below 1024px): three executives, then the advisor behind a hairline; names
   keep two lines' room so the roles share one baseline. Greyscale, colour on hover (D21).
8. **Close.** Brand Navy: "Let's talk.", the email as the one big button, copy email, details, the footer credits.

## Motion language

- **Moves:** expo-out (`cubic-bezier(.16,1,.3,1)`), 0.9 to 1.2s; colour and opacity sine-out 0.3 to 0.5s.
- **Titles and statements:** rise into place from below with a fade (titles by line behind a mask; the opening's
  statements 28px, scrubbed), once.
- **Ink:** statements and step text go from `--ink-4` to `--ink` word by word as they cross the reading line (scrubbed).
- **Pictures:** only transform and opacity: the lift, one dissolve, a settle, a push-in. No wipes.
- **Edges:** DEM horizon profiles rise from flat between night and light chapters.
- **Rules:** one moment per chapter; nothing loops; everything ends still. Reduced motion: every chapter in its final
  state, the opening as cross-faded stills. No JS: static flow layouts.

## Mobile

The opening uses the tall crop at full height, statements at 34 to 40px, the actions as a full-width pair. Platform
steps stack with their pictures. The site cards stack, each with its specimen at the side. Nothing is hidden on phones
except the city line and the scroll cue.

---

# Design direction: Survey Lines

Status: **selected 2026-10-25**, code-led build, **as built** (values below were corrected to the shipped code after
cycle 1). Cycle 9 (the geospatial pass, owner's brief "Cinematic Geospatial Redesign") replaced the licence globe and
the funnel's survey plates with one satellite terrain of Kazakhstan and a copper signal on the two map sections.
Cycle 10 (owner's brief "Cinematic Website Redesign") keeps that terrain for the licences map alone: About becomes an
illustrative geological cross-section under the hero's ridge, the funnel becomes stacked survey profiles with no map,
and Contact loses its REE belt map. The sections below are updated to it. The finished system is also documented in the root `DESIGN.md`. Approved copy, facts and review items are in `studio/input/CONTENT.md`; motion evidence from the
reference is in `REFERENCE_ANALYSIS.md`.

## How the direction was chosen

The Impeccable new-work flow ran with `concept-seed --scope direction --mode persuade`, seed reference
`seed:6d4b7c57e96eaa0e`. The decision page was not served: the session runs without further questions to the owner,
and the brief already pins the essentials (cinematic, geological hero, ZJ-level choreography, keep the globe, maps and
portraits, no generated 3D). The roll was resolved in-thread and is recorded here so the owner can overrule it.

**Mechanism:** AREMCA reads about 50 million pages of Soviet-era survey archives with its own AI, fuses them with modern
remote sensing, and outputs drill-ready targets in Kazakhstan.
**Audience scene:** an investor, partner or official in London or Astana opens the link from an email, at a desk or on
a phone between meetings, and decides within a minute whether this is a serious exploration operator.
**Category rut:** drone shot of an open pit, gold accents and a serif headline; or the "AI platform" neon data grid.

Grounded candidates from the audience's world, ordered by resonance:

1. The 1:200,000 State Geological Map sheet of the USSR: lithology colour plates, hatched intrusions, sheet
   nomenclature, legend columns.
2. The Kazakh mountain landscape with exposed strata, staged cinematically (the brief's literal reading; one slot only).
3. The borehole log: a vertical lithology column against a depth scale.
4. **The airborne geophysical survey: parallel flight lines over the steppe, stacked profile traces, the colour ramp of
   a magnetic intensity grid.**
5. Drill core trays: rows of core segmented by depth tags.
6. The archive registry ("fond"): typed inventory folders, rubber stamps, card indexes.
7. The competent-person technical report: numbered sections, figure plates, sign-off.

These cover three material families: printed paper, physical earth, and sensed imagery.

The roll assigned **candidate 4**.

### Directions compared

| | A. Survey Lines (assigned, built) | B. State Geological Sheet (Impeccable's pick) | C. Category standard |
| --- | --- | --- | --- |
| Thesis | The page is flown like an airborne survey: flight lines become structure, transitions and data | The page is a Soviet map sheet: legend column for navigation, lithology plates for sections | Dark cinematic landscape, gold accents, serif display, cards |
| Palette | Brand navy night, cool survey-sky light, a magnetic ramp used only for data, one anomaly red | Map-paper ground with saturated lithology pinks, violets and ochres, red hatching | Near-black, gold, white |
| First viewport | Daylight landscape; navy display type sits behind the ridge; profile traces echo the ridgeline | A map sheet with the headline set as the sheet title and a legend column | Full-bleed photo, centred serif headline, two buttons |
| Fit | Matches the platform's real "fuse" layer and AREMCA's own magnetics map; scales to the globe and the funnel | Strongest archive authenticity, but its paper ground drifts towards the cream default and fights the night globe | Familiar; reads as every mining deck |
| Risk | Flight lines can turn into decoration unless every use carries data or structure | Hard to make the mobile layout and the 3D globe belong to a paper world | Interchangeable with competitors |

**Selected: A.** It carries the product truth (AREMCA fuses geophysics and remote sensing, and its own licence magnetics
map is a survey grid). It joins the daylight surface to a navy subsurface, which gives the scroll a narrative. It also
keeps the existing globe at home in the night chapter. B's archive material still appears inside A, as the
Ingest layer of the platform.

### Catalog challengers (fused, then judged on audience identification and product clarity)

All six were declined. What each declined challenger donated as a discipline (never its look):

- *Character goods catalog*: **fixed furniture per entry.** Every licence and every person has the same plate fields
  in the same order.
- *Movida scene magazine*: **crop with conviction.** Portraits and the landscape are cropped hard, with no polite
  centred framing.
- *Versailles bosquet vistas*: **one axis, measured reveals.** The scroll is a single traverse; each section opens off
  it like a station.
- *Jacquard punched brocade*: **one data source, exact twins.** The licence data drives the globe, the list and the
  fallback map, and every visual has an exact text equivalent.
- *Teletext*: **a sacred lattice.** One line-spacing unit sets the vertical rhythm, and elements snap to it.
- *Cracktro scroller*: **no enclosure.** No cards and no boxed containers. Hierarchy comes from depth, scale and
  brightness.

## Direction contract

- **THESIS:** AREMCA sees beneath the surface. The page flies one survey traverse, from a daylight landscape down into a
  navy subsurface where archives, signals and licences resolve into targets. It refuses the dark-pit-and-gold mining
  page and the neon AI grid.
- **OWN-WORLD:**
  - Grounds: navy night (#061433) and a cool survey sky (#E9EEF2).
  - Hairline flight lines at a fixed spacing.
  - Stacked profile traces.
  - A magnetic ramp (deep blue to anomaly red) used only in data.
  - Geologica with sharpened terminals, and Martian Mono for figures.
  - No cards.
- **STORY:** The visitor sees where (the landscape), looks beneath it (the cross-section: what exploration reads),
  learns what AREMCA does (archive, fuse, output), sees the four licences on the terrain map, believes the funnel,
  meets the operators, and writes to hq@aremca.net.
- **FIRST VIEWPORT:**
  - The full-viewport graded lake valley.
  - The h1, in navy display type up to 140 px, sits in the sky and passes behind the ridge.
  - Six profile traces derived from the ridge cross the sky.
  - Low on the land, a one-line descriptor on a Night chip (where the four sites are and what they hold), then the
    primary action "See the four sites" and the secondary "How we find targets" (Batch 1, 2026-10-30, D22; before
    that "Active licences" and "Our platform").
  - The nav is on the right, the logo on the left.
- **FORM:** airborne survey flight lines, candidate 4 of 7, `seed:6d4b7c57e96eaa0e`.
- **FINISH:** unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md,
  and every shipping raster carrying its provenance.

## Signature element

**Survey lines.** These are horizontal flight lines at one spacing unit, and they become stacked profile traces wherever
there is something to measure. They appear in six places, and in each one they carry structure or data:

1. **Loader:** lines draw across a navy field and part to reveal the hero.
2. **Hero:** profiles traced from the photo's real ridgeline.
3. **Section transitions:** a band of lines sweeps across, scrubbed by scroll.
4. **Platform "Combine" layer (was "Fuse"):** a magnetic grid over satellite imagery.
5. **Traction funnel (cycle 10):** twelve stacked survey-style profiles, unnumbered since Batch 1 (2026-10-30, D22), carry 174 marks; 19 stay lit as open
   squares; four become named copper marks, and the funnel ends there (the value stage and US$100M+ were removed at
   the owner's request on 2026-10-30). (Cycle 9 drew this on the satellite terrain; until cycle 8 on a flat survey plate. The
   cycle-10 brief asked for the funnel to work without a map.)
6. **About cross-section (cycle 10):** the hero's first ridge trace becomes the surface of a geological section, so
   the line the visitor has just seen over the photo is cut open: bedding contacts as hairlines, a fault, a granite
   intrusion, and a drill hole whose lamp reveals real rock texture as it descends (the lit rock narrows and dims
   towards the collar, so the light reads as coming from the bit).

They communicate that AREMCA's work is systematic measurement, not decoration.

## Typography

| Role | Family | Settings | Size |
| --- | --- | --- | --- |
| Display (h1, contact) | Geologica variable (OFL, Monokrom) | wght 330, SHRP 60, tracking −0.035em, line-height 0.92 | clamp(46px, 8.6vw, 140px) |
| Section heading (h2) | Geologica | wght 360, SHRP 40, tracking −0.025em, line-height 1.02 | clamp(36px, 5.2vw, 80px) |
| Title (h3) | Geologica | wght 420, tracking −0.01em | clamp(22px, 2.2vw, 32px) |
| Lead | Geologica | wght 330, line-height 1.35 | clamp(21px, 2.1vw, 30px) |
| Body | Geologica | wght 380, line-height 1.6, max 62ch | 17px (16px under 600px wide) |
| Figures and labels | Martian Mono variable (OFL, Evil Martians) | wdth 87.5, wght 400, tracking 0.02em | 12.5–14px; funnel figures clamp(36px, min(4.2vw, 6.4vh), 66px) |
| Value display (funnel's last stage) | Martian Mono | wdth 87.5, wght 300, tracking −0.045em, line-height 0.9 | set by js/funnel.js: as wide as the plot allows, 1.3–2.2× the section heading, at most 14% of the window's height and 136px (128px at 1920x1080, 59px at 390x844) |

- **Why these faces:**
  - Geologica's sharpness axis cuts faceted ink-traps into the terminals at display sizes, a crystalline edge that
    reads as mineral without costume.
  - It stays a calm workhorse at text sizes, and one variable file covers every weight.
  - Martian Mono gives figures the look of an instrument readout. It is reserved for numbers, commodity formulas and
    section indices, not for every label.
- **Hosting:** both are self-hosted woff2 (latin and latin-ext subsets) from the Google Fonts API, with licence texts
  from the google/fonts repository. Provenance is in `studio/input/ASSETS.md`.
- **Loading:** `font-display: swap`; the latin Geologica file is preloaded. There are no size-adjusted fallback faces
  yet, so a short swap is visible on a cold load.

## Colour tokens and contrast

| Token | Value | Role | Contrast |
| --- | --- | --- | --- |
| `--night` | #061433 | dark ground (about, platform, contact) | — |
| `--map-bg` | #061426 | ground of the licences map and the funnel (the funnel has had no map since cycle 10) | — |
| `--navy` | #002060 | brand navy: display type on light, primary button | 13.1:1 on `--sky` |
| `--sky` | #E9EEF2 | light ground (services) | — |
| `--chalk` | #F6F8F9 | lightest ground (management) | — |
| `--ink` | #0A1633 | body text on light | 15.3:1 on `--sky` |
| `--ink-2` | #46526B | secondary text on light | 6.7:1 on `--sky` |
| `--paper` | #F2F5F8 | text on dark | 16.6:1 on `--night` |
| `--paper-2` | #A9B6CF | secondary text on dark | 8.9:1 on `--night` |
| `--line` / `--line-night` | navy at 16% / pale blue at 18% | flight lines (decorative, never the only carrier of meaning) | — |
| funnel inactive figure | #7A849A | figures while another stage leads (20–26px) | 4.9:1 on `--map-bg` |
| `--copper` | #C87945 | licence dots and pins, the funnel's progress rule | 5.5:1 on `--map-bg` |
| `--copper-hi` | #E5A16D | Kazakhstan's border (shader), the selected licence, the priority sites and their figure | 8.5:1 on `--map-bg` |
| `--soft` / `--mist` / `--slate` | #E8EDF2 / #B4C0CC / #8294A5 | map names (licences, cities, water / countries) and the funnel's step indices | 15.7 / 10.0 / 5.9:1 on `--map-bg` |
| `--anomaly-deep` | #B3202F | anomaly on light (hovered ledger row) | 5.7:1 on `--sky` |
| `--focus` | #F2D04B on dark (and in the open mobile menu), #002060 on light | 2px focus ring, 3px offset | 12.0:1 on `--night`, 13.1:1 on `--sky` |
| ramp `--m1` `--m3` `--m5` | #1E9BD7 #E9D543 #E5304D | data graphics only (the Fuse scan line) | — |

- **Colour strategy:** committed. Navy owns about half the page.
- **Where colour comes from:** photography and AREMCA's maps carry it, and on the map sections the satellite ground;
  copper is the only interface colour there (no cyan, no grids, no glows); the ramp appears only where data is shown.
- **Anomaly red** (#F2504B) left the company page in cycle 9; Metal Explorer keeps it for illustration hotspots.
- **Gold:** the old gold is retired. The logo's navy is the constant.

## Space, grid, breakpoints

- **Base unit:** 8px. The flight-line unit is `--lu: clamp(28px, 3.2vw, 44px)`, and it sets rule spacing and the gaps
  between list rows.
- **Spacing scale:** 4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 192.
- **Section padding:** `clamp(96px, 14vh, 184px)` block, with more space above a heading than below it.
- **Container:** max 1360px. Gutters are `clamp(16px, 4vw, 56px)`.
- **Grid:** 12 columns. The label column spans 3 and the content column spans 8 (offset 1).
- **Breakpoints:** 1080 (header becomes the menu button), 899 (pins off, stacked flow), 599 (single column, headline
  sized by width). Pinned scenes run at 900px wide and above, with no reduced motion; everything else runs as stacked
  flow. The traction funnel is the exception: its sticky stage runs at every width that can hold it (see Motion).

## Components and states

- **Header:** logo and seven links, transparent over the hero, then a solid ground matching the section underneath
  (light or dark). It hides on scroll down and returns on scroll up. Mobile uses a navy menu with large links, closed
  by Esc or a link, with `aria-expanded` and focus moved into the menu and back.
  - Readable on every frame (cycle 4, measured by `tools/qa/nav-contrast.mjs`): the theme swap is instant, because
    fading text and ground together passes both through the same mid-tone. The solid ground follows the scroll
    position (opaque by 64px), so the hero headline can never slide under a half-transparent bar. When the menu opens,
    the bar turns night at once and the overlay fades in below it, so the logo and close button never sit on a
    half-faded ground.
- **Buttons:**
  - Primary: solid navy (white on dark), 52px tall, square corners, with an arrow that shifts on hover.
  - Secondary: a 1px outline.
  - Visible focus ring; the pressed state darkens.
- **Editorial list (services):** numbered rows separated by flight lines. On hover or focus-within, a profile trace
  draws along the row's line.
- **Licence controls:** four buttons with fixed plate fields (name, commodity, host rock). The selected button flies
  the terrain map's camera there and takes the copper highlight with `aria-pressed`; pressing it again returns to the
  country.
- **People:** a duotone portrait with a hard 4:5 crop, then name, role and bio in fixed order. The advisor is a wide
  feature row.
- **Copy email:** a button with a live region announcing "Copied". It falls back to selecting the text.

## Imagery

All imagery is AREMCA-supplied, and rights are still to be confirmed (R11), except the terrain behind the licences map
(NASA Blue Marble imagery, credited, D8 open for the promotional use; NOAA ETOPO1 elevation; Natural Earth borders)
and the rock textures of the About cross-section (eight Poly Haven materials, CC0, D18).

- **Hero:** the lake valley from the 2023 deck at 2500px, graded cool. It is split into a sky layer and a land cutout
  along the detected ridgeline, so the type sits between them.
- **About (cycle 10):** an illustrative cross-section drawn live by `js/geology.js`: lithology patterns (stipple for
  sandstone, dash and dot for siltstone, dashes for shale, brick for limestone, scattered crosses for granite) in hairline navy
  greys, and photographed rock only where light reaches it, graded to the palette. Copper marks the target zone, as it
  marks the sites elsewhere. Labelled "Illustrative section, not drawn from survey data." Static tier: a render of its
  last beat (`assets/geology/still-*`, by `tools/make-geology.mjs`). Until cycle 9 a still of the licences map.
- **Platform:**
  - Ingest: the Soviet survey map.
  - Fuse: the magnetics-over-satellite grid. (The 3D magnetic surface was dropped: the only copy is 476px wide.)
  - Output: the platform interface.
- **Portraits:** black and white with an S-curve and a navy split-tone in the shadows, cropped 4:5.
- **Contact:** Night, no image (until cycle 9 the REE belts map, dimmed; removed in cycle 10 so that Kazakhstan
  appears once, D17).
- **Rule:** no stock imagery is used unless it carries information AREMCA's own material lacks. Any stock asset needs
  a register entry. Stock landscape or mineral photographs stay out (they could be read as AREMCA sites or samples);
  CC0 material textures are allowed as rock inside a drawing labelled illustrative, reduced to luminance and relief so
  no place is recognisable (D18).
- **Metal Explorer hero:** the page's existing three.js crystals are kept but recoloured to steel, slate and navy. They
  are placed only where they cannot touch the hero text or controls: a 48px margin around each box, with positions
  drawn in screen space. Pointer and scroll parallax were reduced so the crystals cannot swing back over the text. No
  new 3D was made (cycle 3 fix).
- **Metal Explorer panels (cycle 4):** interface accents no longer use the old gold. Selection fills, badges and the
  chart crosshair are paper, illustration hotspots are anomaly red, and the step focus ring is the dark-ground focus
  colour. Gold stays only where it is data or depiction: the precious-metals family colour, the top-three rank colours,
  and illustration art (a sun, a lightning bolt, a battery core). On screens up to 620px the periodic table's element
  info sits above the sideways-scrolling table instead of inside it.

## Motion

- **Smooth scroll:** Lenis, `lerp 0.1`.
- **Reveals:** line reveals use GSAP SplitText masks, 1.3s `expo.out`, stagger 0.08, played once.
- **Scrubbed motion:** `scrub 0.6–1`.
- **Pin (one, ScrollTrigger):** the platform layer stack (+=240%), isometric (rotateX 54°, rotateZ −36°, scale 0.84)
  with a scan line. (The About map expand pin was removed in cycle 10.) The About statement's word fill is scrubbed by
  ScrollTrigger at every width (top 85% to bottom 40%).
- **About cross-section (`js/geology.js`, no GSAP, cycle 10):** a sticky 100svh stage under the About text and three
  captions (a track of about four screens until 2026-10-30; now the captions take turns in one sticky slot and the
  section is about 2.5 to 2.7 screens, see the root `DESIGN.md`). Four beats, each held for a stretch of scroll:
  surface (the ridge low in the frame, the text in the sky; in a window too short to hold the text, the ridge and the
  valley together, the text keeps clear ground and the valley drops below the frame), held until the About text has
  gone (measured per layout and tier, so no ground rises behind the text while any of it is on screen; windows up to
  620px tall gain half a screen after the text for this), descent (the camera follows the drill bit down; the rock
  it is in is named beside it), contact (the skarn and the granite, the target hatched in copper), section (the camera
  pulls back to the whole section and names its rocks). The beats are read through where captions 01 and 02
  actually stand, so they stay together when the text is taller than the screen. Drawn only while the scroll position changes, one triangle in
  one WebGL context; built within 1.5 screens and released beyond 3. Names are placed each frame with collision
  culling and hidden where they would leave the frame, touch another or fall under a caption. On narrow screens the
  views are framed in the room above the tallest caption; a narrow window with under 200px there (720x450 at 2x,
  800x500) shows the still layout. The scale and the note "Illustrative section,
  not drawn from survey data." ride on a second sticky layer above the text and captions, so nothing ever covers
  them: a Night chip at the lower right on wide screens, an opaque strip at the stage's foot on narrow ones, which the
  captions slide under and settle above.
- **Traction funnel (`js/funnel.js`, no GSAP, Canvas 2D since cycle 10):** a 260svh track (250svh on phones, since
  2026-10-30; was 460 and 440) with a sticky stage, drawn from scroll progress at most once a frame and only while the
  scroll position changes. The stage holds each of its three states for about half a screen of scrolling: the
  profiles draw in and the 174 marks land on them; 155 fade and 19 stay as open squares; 4 turn copper and take the
  four names, which hold to the end. The value stage and its display figure were removed at the owner's request
  (2026-10-30), with the review-only stage names: each list row is its figure and one label. Before the sweep the
  profiles wait faintly, so the frame is never empty. Inside the page's gutters on every layout. No map and no WebGL.
- **Licences map (`js/licences.js`):** on first view a 2.6s entrance (the ground fades up as the camera settles, the
  border draws in, then pins and names). A licence button flies the camera in an eased arc (1.2–2.1s); over the same
  0.7s the ground fades further out under the list, and back on return. Nothing is drawn while nothing moves.
  Placement, each frame: pins first (the selected one before the others), then each site's name on the first free
  side of its pin (right, left, above, below) or hidden, then the place names; on wide screens the list column is an
  obstacle for all of them.
- **Hero:** over the hero's height the sky drifts 12% and the headline sinks 46% of the viewport behind the ridge,
  fading out before it reaches the buttons; the dusk layer deepens to 0.6. The profiles draw on load.
- **Loader:** once per session (sessionStorage `aremca-intro`), about 2.4s with the hero entrance overlapping its last
  0.6s, skipped for reduced motion. Content is in the DOM and readable without JS.
- **Reduced motion:**
  - No loader, Lenis, pins, scrub, parallax or line splitting.
  - Every section shows its final state.
  - The funnel shows its settled states (three since 2026-10-30), switched by scrolling, with no movement in between (also used for
    Save-Data and devices with under 4 GB of memory or 4 cores).
  - The About cross-section does the same: four settled beats, switched as the captions change (same devices).
  - The licences map skips its entrance, and a licence button cuts to the site instead of flying.
- **Terrain:** one WebGL context for the licences map, device pixel ratio capped at 1.5 (0.65 without antialiasing
  where WebGL runs in software), no render loop. If WebGL fails or the context is lost, the map shows its still. The
  About cross-section has its own context on the same terms (pixel ratio 1.5, 1 on low-power devices, 0.5 in
  software); the two are never needed on one screen.

## Mobile composition

- **Hero placement (all widths of 600px and up):** the photo layers are top-anchored `object-fit: cover`, so the ridge
  moves with the photo's scale `--s = max(100vw / 2000, clamp(560px, 100svh, 1240px) / 1334)`. The copy's top is
  `max(header + 12px, min(185 × --s, header + clamp(36px, 7.5vh, 96px)))` and the headline is capped at `172 × --s`
  (`150 × --s` when the viewport is 600px tall or less). `tools/qa/hero-ridge.mjs` checks 462 viewports from 320 to
  1920 wide: every headline baseline clears the ridge by 12px or more, and the subline's descenders by 11px or more.
  (Cycle 2 fix: the first build used a fixed offset, which hid the subline behind the ridge on short landscape screens
  from 667 to 1366 wide.)
- **Hero (phones):** the crop centres on the lake. The headline holds two lines in the sky down to 320px wide
  (`min(46px, 11.6vw, 7.2svh)`), clear of the ridge; the buttons go full width.
- **Sections:** pinned scenes become stacked flow. The platform becomes three figure-and-text pairs. The funnel keeps
  its sticky stage, with the heading above the drawing and the list below it. If the stage cannot hold them (text
  zoom, landscape phones), the funnel falls back to the full list without the drawing.
- **About (cycle 10):** the cross-section keeps its sticky stage on phones, framed narrower so the hole and the
  contact fill the width. Each caption sits low on a full-bleed Night band with a copper rule, so the drawing never
  shows through text. Under 420px tall (landscape phones) the section is static: the tall or wide still, its names
  laid over it, then the text and the three captions.
- **Licences map:** `min(72svh, max(380px, 118vw))` tall under 900px. The licence list moves below it: two columns on
  tablets, one on phones. The map takes no drag or zoom gestures (removed in cycle 9 as a stated default the owner did
  not object to), so it never traps the page's scroll.
- **Touch targets:** at least 44px.

## Performance budgets and fallbacks

- **Transfer:**
  - Initial load ≤ 1.6 MB at 1440px. Measured in cycle 1: 0.96 MB at 1440px, 0.71 MB at 390px (uncompressed, loopback); the maps load later (below). Cycle 10: 1.26 MB at 1440px and 1.23 MB at 390px, as the About section, one screen down, loads its rock textures with the page.
  - Whole page after a full scroll ≤ 3 MB (studio budget). Measured in cycle 9 (`studio/evidence/cycle-9/page-weight.json`):
    2.28 MB at 1440px and 2.16 MB at 768 and 390px (2.97 MB at 1440px before cycle 9, with the globe and the survey
    plates). Selecting a licence loads the sharper 4096 colour texture where the map is wide enough: 2.89 MB at 1440px
    and 2.76 MB at 768px, still inside the budget. At 2× (`page-weight-2x.json`) the responsive images pick their larger
    files and the funnel's close view asks for the sharper texture: 3.38 MB at 1440px and 3.12 MB at 768px, over the
    budget (3.80 and 3.44 MB before cycle 9), and 2.16 MB at 390px. Whether to cap image density is open (decision
    register D15).
  - Cycle 10 (`studio/evidence/cycle-10/page-weight.json`, `page-weight-2x.json`): the About section's eight rock
    textures add 0.51 MB, and the funnel no longer loads the terrain. After a full scroll: 2.60 MB at 1440px and
    2.50 MB at 768 and 390px at 1×; 3.04 MB at 1440px (0.04 MB over), 2.83 MB at 768px and 2.50 MB at 390px at 2×.
    With a licence selected the sharper map texture brings 1440px to 3.20 MB and 768px to 3.10 MB at 1×.
  - The About section's textures (eight 512px WebP images, 0.51 MB) load only when the section is within 1.5 screens.
  - The terrain (three.js and four textures, 1.0 MB with the 2048 colour texture) loads only when the licences map is
    within 1.5 screens. The textures and stills are rebuilt by `tools/make-terrain.mjs` and `tools/make-map-stills.mjs`.
- **Timing:** `domContentLoadedMs` ≤ 2000 on loopback. Measured: 52–64 ms (`studio/evidence/cycle-7/report.json`).
- **Fallbacks:**
  - No JS: every section is visible in its static layout.
  - No WebGL: the still of the licences map at its own 3:2 (never cropped), and the About cross-section's still with
    its names; the funnel needs no WebGL. Licences stills: Three renders,
    picked by `<picture>` (wide screens; tablets up to 1099px; phones up to 599px), each drawn near the width it is
    shown at, so the names in it are about 10–12px wherever it appears.
  - Reduced motion: as above.
