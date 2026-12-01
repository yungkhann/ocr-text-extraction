# Reference analysis

Status: **analyzed in a real browser** for ZettaJoule (ZJ). Old AREMCA site reviewed as anti-reference. Cycle 9 (the
two Kazakhstan maps): **no visual reference was named or observed**; see "Cycle 9" at the end. Cycle 10 (one map, the
About cross-section, the profile funnel): **benchmarks were named but none was opened**; see "Cycle 10" at the end.
2026-11-05: terminal-industries.com was **analysed in a real browser**; the full study is in
`studio/research/terminal-industries/01-reference-analysis.md`.

## Access and method

- **Reference:** https://zetta-joule.com/ (home page), public, no login. Inspected 2026-10-25.
- **Browser:** Playwright 1.61.1 driving Chromium (build 1228), headless, from this project's `tooling/visual-qa`.
- **Viewports:** desktop 1440×900 (DPR 1) and mobile 390×844 (iPhone 13 profile, touch).
- **What was captured:**
  1. Loading frames at 0.1, 0.4, 0.8, 1.3, 2, 3, 4.5 and 6.5 s.
  2. A wheel-driven scroll through the whole page in 0.3–0.5 viewport steps, with a frame after each step.
  3. Timing bursts at 60, 180, 400 and 900 ms after a wheel step, to observe easing and reveal timing.
  4. The runtime ScrollTrigger and Lenis configuration, read from the live page through `ScrollTrigger.getAll()` and `lenis.options`.
  5. The network request list.
  6. Hover samples.
- **Evidence:** `studio/evidence/reference/` holds contact sheets of these frames (`zj-sheet-*.webp`), the runtime trigger dump (`zj-runtime-scrolltriggers.json`) and the page/library inventory (`zj-runtime-info.json`). These are internal analysis captures, not assets.
- **Limits:**
  - Headless Chromium is not a real device, so frame rate and GPU cost were not measured.
  - Automated clicks on the mobile menu button and the chart tabs did not trigger (selector/visibility timeouts), so those two interactions are **unobserved**.
  - The Lottie icon animations and hover micro-states were only sampled, not studied frame by frame.
  - The hero video is time-based, so frames vary between runs.
  - Labels below: **Observed** = seen in captures or read from runtime config; **Inferred** = reasoned from those; **Unobserved** = not checked.

## Stack and loading (Observed)

- **Platform and libraries:** Webflow, with GSAP 3.15 (ScrollTrigger, SplitText, Flip, ScrollToPlugin), Lenis 1.0.23, three.js r128 (loaded; no realtime 3D scene was seen on the home page), Swiper, Splide, jQuery and Lottie icon files. There are three `<canvas>` elements:
  - `#sequence-canvas`: the reactor image sequence.
  - A CTA-card background canvas.
  - A footer background canvas.
- **Hero media:** a single 1920×1080 looping MP4 montage, used in the pinned "name" section.
- **Fonts:** Geist (200/250/400) for display and headings, Inter (300/400/500) for labels and UI. All are self-hosted woff2.
- **Loader:** a fixed full-screen layer on a pale sky blue. A small striped brand mark pulses for about 2.5 s, expands into the full wordmark at about 3 s, and the hero is revealed through vertical white stripes wiping away at about 4.5 s. The hero is settled at about 6.5 s. *Inferred:* the loader hides asset and font loading and doubles as a brand moment.
- **Console:** GSAP "target not found" warnings and unused preload warnings. The production build is not spotless.

## Composition, type and colour (Observed)

- **Hero:**
  - Sky gradient from periwinkle to peach.
  - A giant headline, "Powering / the World", at 200 px, Geist weight 250, line-height 1.0, letter-spacing −3%, white.
  - A photoreal reactor render stands in the centre **in front of** the headline, so the type reads as being behind the object.
  - A small three-line subtitle bottom-left with a 1 px vertical rule.
  - The nav is a thin row of 13 px links plus one filled button.
- **Type scale:** display 200 px, then a large jump to section headings at 48 px (weight 250, −3%), body leads at 24 px (weight 250), labels at 14 px Inter 500, and body at 14–16 px. The **jumps are extreme and few**, which is a large part of the calm, expensive feel.
- **Colour:**
  - The page alternates pale sections (white, duck-egg #F1F5F8, peach tint) with dark graphite #1B1B1B sections.
  - One accent blue, #3D5E86 for text and #6A8BD0 for fills.
  - Photography carries the colour; the UI stays almost monochrome.
- **Layout:** a 12-column grid with a narrow left column for small labels ("The Name Reflects our Mission") against a wide right column of large lead text. Lots of empty space, with every section built from 2–3 elements.
- **Imagery:** cinematic aerial industrial photography (refinery, tank farm, airport, town), a composited render of the facility in a landscape, an isometric grey illustration, and studio portraits on soft blue gradients.

## Scroll choreography (Observed from runtime config and frames)

| Moment | Mechanism | Values |
| --- | --- | --- |
| Smooth scroll | Lenis | `lerp 0.12`, `wheelMultiplier 0.6`, expo easing. Timing bursts show a 450 px wheel step settles in about 600–800 ms. |
| Hero object parallax | ScrollTrigger scrub on the reactor image, `yPercent` | trigger heading `top bottom`→`bottom top`, `scrub 0.6` |
| "The name" image expand | GSAP Flip, pinned | pin `top top` → `+=100%`, `scrub 0.4`. An inset image in the right column grows to full-bleed while pinned. Overlay text: the word, its phonetics, a definition. |
| Text reveals | SplitText lines, `y` + `opacity` | 1.6–2.4 s, `expo.out` / `power4.out`, line stagger 0.07–0.1 s, delay 0–0.4 s, `toggleActions: play none none none` (once, never reversed) |
| Small labels | per-character opacity flicker | 0.17–1.2 s, `sine.out`, stagger 0.02 s (a "typed" feel) |
| Image parallax | `yPercent` inside overflow-hidden frames | `top bottom`→`bottom top`, `scrub 0.6` (scrub `true` in the slider) |
| Reactor sequence | pinned canvas, a GSAP tween on a `frame` property | pin `bottom bottom` → `+=120%`, `scrub 1`. Pre-rendered frames of the reactor assembling and exploding; four use-case blocks and spec labels sit around it. |
| Temperature chart | horizontal bars, tabs | bars grow on enter; ZJ's bar is highlighted in the accent blue |
| Sector slider | Swiper with an arrow button | image `yPercent` parallax inside each slide |
| Cover section | pinned "24/7" section, `bottom bottom`→`top top` | the next section slides up over it |
| Section transition | a 160 px stripe band | `top 40%`→`top 0%`, `scrub 2`. Vertical stripes (the logo motif) wipe between sections. |
| CTA copy | word colour fill | `top 90%`→`bottom 70%`, `scrub 0.8` |
| Footer | sticky footer revealed under the CTA | CTA `scrub 0.6`, from `bottom bottom` to `bottom top` |

*Inferred principles from these numbers:*

1. Scrubbed motion uses **short scrub lags (0.4–1)** so it feels attached to the hand, while one-shot reveals use **long, decelerating durations (1.6–2.4 s)** so text settles slowly.
2. Pins are few (three) and each carries one idea.
3. Transitions reuse the brand mark's geometry.
4. Nothing reverses on scroll-up except scrubbed scenes.

## Interaction and navigation (Observed unless noted)

- The fixed nav stays visible. The "Get in Touch" button is the only filled element in it.
- Buttons are small rectangles with an arrow tile.
- The chart has tabs; the clicking itself is **unobserved**.
- The team section is a carousel with prev/next buttons on mobile.
- The mobile menu opens from a hamburger; the menu itself is **unobserved**.
- No cursor followers or gimmicks. Interaction is sparse and functional.

## Mobile (Observed at 390 px)

- The same loader runs.
- Pinned scenes collapse into stacked flow: the video section becomes an inline media block, and the reactor appears as a static image (the canvas is hidden on mobile landscape via `hide-mobile-landscape`).
- Type steps down sharply: the display headline goes to about 60 px and body to 14–16 px.
- The chart and the team become swipeable, with arrow buttons.
- The footer stacks into two link columns.
- *Inferred:* the mobile version keeps the art direction and drops the choreography. It is not trying to replay desktop pins on a phone.

## What makes it exceptional (synthesis)

1. **One hero object, rendered beautifully and staged in depth.** The text-behind-object layering gives instant depth without realtime 3D.
2. **Pre-rendered 3D as an image sequence.** Film-quality objects at the cost of images, scrubbed by scroll.
3. **A slow, consistent motion grammar.** Long expo reveals, short scrub lags and very few pins.
4. **Extreme type contrast with few sizes.** Giant thin display, then quiet small text.
5. **Brand geometry reused as transitions,** so sections feel joined rather than stacked.
6. **Photography carries the colour; the UI recedes.**
7. **A mobile-specific simplification** instead of a squeezed desktop.

## Weaknesses observed

- A heavy dependency stack (jQuery, two slider libraries, Webflow chunks).
- Console warnings.
- Body text at 14 px and light grey is low-contrast in places.
- A long loader of about 4.5 s before content.
- The hero video is decorative and has no pause control that we observed.

## Transferable principles for AREMCA

- Stage **one hero subject in depth**, with the display type layered between foreground and background. The subject is AREMCA's Kazakh landscape, with type set between the sky and the mountain slopes. (Built as two raster layers: the photo's foreground is cut out with alpha along the detected ridge line, and the headline sits between the layers. No 3D model.)
- Turn the platform story (archive → fuse → output) into the **one pinned, scrubbed centrepiece**, equivalent to ZJ's reactor. Use AREMCA's own authentic materials (the Soviet survey map, the magnetics survey, satellite imagery, the platform interface) as layered 2D planes in CSS 3D space, instead of a pre-rendered object.
- Adopt the motion grammar:
  - Lenis at around `lerp 0.1`.
  - One-shot line reveals at 1.2–1.8 s `expo.out` with a 0.08 s stagger.
  - Scrubbed parallax with `scrub 0.5–1`.
  - At most three pins.
- Derive a **brand transition motif** from AREMCA's own world, not from ZJ's vertical logo stripes. This analysis first proposed horizontal earth-toned strata bands. The direction work (`studio/design/DESIGN.md`) replaced them with **airborne survey lines**: navy flight lines and profile traces that sweep in at section edges and open the hero.
- Keep the **dark/light section rhythm**, with photography and maps carrying the colour.
- Keep the **small label in a narrow left column, large lead on the right** grid. It suits AREMCA's evidence-first copy.
- Use a **sticky reveal footer** for the contact close.
- On mobile, **collapse pins into stacked flow** and keep the art direction.

## Rejected for this brief

- ZJ's colours, Geist-thin type, stripe motif, reactor imagery, isometric illustration style and copy (identity).
- A long loader of about 4.5 s. AREMCA's intro runs about 2.4 s, shows only on the first visit in a session, and is skipped for reduced motion.
- An autoplay video montage. There is no approved AREMCA footage, and stock footage would add weight without evidence.
- Swiper/Splide/jQuery. Native scroll-snap and small handlers are enough.
- A realtime or pre-rendered 3D reactor-equivalent. Generated models are ruled out by the brief's constraint update; the existing three.js globe is kept as the one realtime 3D element. (Cycle 9 replaced the globe with the terrain maps; three.js is still the one realtime 3D library.)
- 14 px light-grey body text. AREMCA body text stays at 16 px or larger with AA contrast.

## Resulting project-specific choices

These are developed in `studio/design/DESIGN.md`:

- The intro uses survey lines that part to reveal the hero (about 2.4 s, once per session).
- The hero layers the landscape and the type in depth.
- The platform story is a pinned "reading" sequence.
- The licences use a globe flight with site selection (since cycle 9: a satellite terrain map with flights to each
  licence).
- The traction funnel is visualised as 174 → 19 → 4 marks (since cycle 9: on the same terrain, ending on the whole
  country; since cycle 10: on twelve survey profiles, with no map, ending in one funnel output).
- The pinned image that expands from inset to full-bleed (About) became, in cycle 10, a sticky stage under the About
  text: the hero's ridge cut open as a geological section, with the camera following a drill hole down.
- Portraits share one editorial grade.
- The close is a sticky reveal footer.

---

## Cycle 9: the two Kazakhstan maps

- **References: explicitly none.** The owner's brief ("Cinematic Geospatial Redesign") named no reference site. It set
  a bar in words ("premium interactive experiences built with Three.js, WebGL, MapLibre, and sophisticated
  scroll-driven storytelling") and a list of anti-references: a generic SaaS dashboard, a video game interface or
  minimap, a cryptocurrency site, a science-fiction radar screen, a flat satellite image pasted into a section, a
  generic Three.js demonstration. No external map or geospatial site was opened or analysed in a browser for this
  cycle, so nothing here is presented as observed from one. The design rests on the brief's own phases (palette,
  border, markers, typography, camera, funnel stages) and on the ZJ principles above that still apply: one restrained
  accent, pinned storytelling that collapses to stacked flow on mobile, motion that explains rather than decorates.
- **Pages consulted for data and rights, not for design** (2026-10-25; copies or quotes in `studio/input/licences/` and
  `studio/evidence/cycle-9/licences/`):
  - NASA Earth Observatory, Blue Marble: Next Generation; NASA Earthdata GIBS API; Earth Observatory image use policy.
    Used: the imagery (decision D8 open for promotional use).
  - NOAA NCEI ETOPO global relief pages and the NOAA ERDDAP `etopo180` dataset. Used: ETOPO1. ETOPO 2022 was not used:
    it includes the Copernicus DEM, whose terms were not restated with the dataset.
  - EOX Sentinel-2 cloudless (preview, licence summary, usage). Not used: its licence page states that commercial use
    needs the EOX Commercial Attribution-RestrictedUse licence.
- **Why three.js, not MapLibre (the brief lists both):** three.js r128 was already vendored and licensed; the two maps
  need one fixed region in relief with a scripted camera, not a pannable world map; MapLibre would need a tile source,
  and the brief rules out commercial tiles, so it would mean adding a tile pipeline as well as the library. The brief's
  own rule applies: "Do not add a large dependency simply because it sounds impressive."
- **How the anti-references were avoided:** no grid, scan-line or radar motif on the licences map; the funnel's
  screening grade is monochrome terrain with a single soft sweep, kept inside the country; no glow anywhere (a
  contract test asserts it); copper is the only accent; labels are sparse, set in the site's own type, and give way
  rather than overlap; the imagery is draped on real ETOPO1 relief and dimmed outside Kazakhstan, so it never reads as
  a flat picture.

---

## Cycle 10: one map, a cross-section and a profile funnel

- **Benchmarks named, none opened.** The owner's brief ("AREMCA, Cinematic Website Redesign") names studios as
  benchmarks "for craftsmanship rather than templates to copy": Active Theory, RESN, Unseen Studio, Locomotive,
  Immersive Garden and Awwwards-recognised experimental sites, and says to research them "if useful". None of their
  sites was opened or analysed in a browser for this cycle, so nothing here is presented as observed from them. The
  design rests on the brief's own phases for each section, on the existing Survey Lines system, and on the ZJ
  principles above that still apply: hold each state long enough to read, let the camera explain, step down to settled
  states for reduced motion.
- **Drawing conventions used instead of a visual reference.** The cross-section follows the ordinary conventions of a
  geological section, as a geologist would draw one: lithology patterns (stipple for sandstone, dash and dot for
  siltstone, dashes for shale, brick for limestone, scattered crosses for granite), hairline contacts, a fault drawn
  as a single line with bedding offset across it, and a drill hole with its target hatched. The surface is the hero's
  own ridge trace, so the section is "beneath" the valley the visitor has just seen. The funnel draws on the survey
  profile, already the page's signature (the hero's traces, the ledger rules): stacked profiles carrying marks, which
  then converge.
- **Pages consulted for rights, not for design** (2026-10-26; copies in `studio/evidence/cycle-10/licences/`):
  Poly Haven's licence page and the Poly Haven API records of the eight materials used (CC0; authors recorded in
  `studio/input/licences/polyhaven-cc0.md`).
- **How the brief's anti-references were avoided:** no crystals, glows or sci-fi interface (the rock is photographed
  texture graded to the palette, the only light is a drill-hole lamp, and the detector finds no glow); nothing reads
  as a game or a minimap (no HUD, no controls, labels in the site's own type); the funnel is not a financial dashboard
  (no axes, no scores, no numbers beyond the four approved figures); and the cross-section says on the page that it
  is illustrative, not survey data, in every tier.
- **After the independent review.** The reviewer read the value stage as the brief's climax left undelivered:
  US$100M+ had the same ledger setting as every stage. The answer stays inside the same conventions rather than
  borrowing a reference: a survey plot's output carries its reading, so the figure now sits under the point where the
  profiles meet, at display size (larger than the heading, the one place on the page where a figure is), joined to
  the output ring by a hairline, while the list recedes. The drill-hole light was narrowed towards the collar so it
  reads as a lit borehole, not a beam, which the brief's no-sci-fi rule also asks for.
- **Superseded (2026-10-30).** The owner removed US$100M+ and the value stage from the page ("remove the 100m text in
  funnel"; register D23), so the display figure described above no longer exists: the funnel ends at the four named
  sites. The other conventions above (no axes, no scores, ledger figures) still hold. No new reference was named or
  opened for the 2026-10-30 simplification; it follows the usability audit, not a benchmark.

## 2026-11-06: Terminal Industries, inspected live (owner brief "bring AREMCA to the visual execution quality of Terminal Industries")

- **Access and method.** https://terminal-industries.com/ opened in an isolated Playwright Chromium 1.61 profile,
  headed, GPU on (ANGLE Metal, Apple M4 Pro), analytics and chat requests blocked, nothing submitted. Desktop
  1440 x 900 and phone 390 x 844 at 2x with touch. Motion was recorded as CDP screencast frames while real wheel
  events scrolled the page, and kept as contact sheets in the session scratchpad (not committed: third-party imagery).
  Playwright CPU stayed at 94 to 123% average (peak 208%). The phone menu could not be opened (its button was outside
  the viewport) and is not described.
- **Observed, opening.** A 300vh sticky CGI film, full bleed, no frame. Three centred white statements (about 82px at
  1440, 58px on the phone, about -0.04em) arrive letter by letter left to right and leave the same way, with film-only
  gaps between them, so each one is read on its own over moving picture. The hero ends by cutting into white with a
  shaped edge, and the next statement (70px, centred) waits on white.
- **Observed, body.** Section titles 56 to 70px, centred, with a faint small label above. Sticky split sections: about
  40px body text on the left that inks from pale grey to dark as it reaches the reading line, and on the right a large
  rounded media panel (about 5 to 6 columns, 75 to 80vh) whose loop changes with the step; a notch on the panel points
  at the active step. Product cards with mono tab labels; investor and customer logos on a crosshair lattice; a dark
  footer with one large closing line. Buttons: small mono capitals in solid lime, white or grey capsules.
- **Observed, phone.** The same type sizes in proportion (58px statements), the film re-cut for portrait, carousels
  that swipe, a line-and-bead scroll cue. Nothing is merely shrunk.
- **Synthesis: why it reads as premium.** (1) One idea per screen, set very large, with real space around it.
  (2) One moving picture carries the opening; text never competes with a second picture. (3) The type does the
  choreography: letters and ink move, the layout does not. (4) Three surfaces (white, dark green, lime) and one grid,
  repeated without exceptions. (5) Media sits in one shape (a large rounded panel) everywhere. (6) Motion is quick to
  start and slow to settle, and it always ends still.
- **Weaknesses seen.** Long marketing paragraphs at small size between the big moments; some carousels hide content;
  the footer is generic.
- **Translation for AREMCA (not a copy).** AREMCA's moving picture is its own evidence, not CGI: the valley, the
  Soviet sheet, the satellite image of the same ground and the target, all full bleed, with three large statements
  that write themselves in and out. The ink-on-reading-line device becomes AREMCA's read-line: a copper hairline that
  scans the ground in the opening and inks the method text later. The rounded media panel holds the three platform
  pictures. The four priority sites get their own row of cards on the map, each with a reference mineral specimen
  photograph (clearly labelled as not from the licence), because a visitor without geology needs to see what a metal
  comes out of. Kept AREMCA's: navy and copper (no lime), Inter Tight and Martian Mono, the DEM horizon edges, the
  terrain map, the funnel, the write head.
