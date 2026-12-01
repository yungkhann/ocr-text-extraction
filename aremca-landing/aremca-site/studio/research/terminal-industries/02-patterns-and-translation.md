# 02 · Patterns, and how each one translates to AREMCA

Terminal's polish comes from a small number of techniques used consistently. This file lists each one and gives it a
verdict for AREMCA:

- **Adopt**: use the technique as it is, in AREMCA's own colours, type and content;
- **Adapt**: keep the idea, change the form so it comes from AREMCA's world (surveys, maps, rock, archives);
- **Reject**: it needs content AREMCA does not have, breaks a project rule, or is one of Terminal's weaknesses.

Project rules that shape every verdict (from `AGENTS.md`, `studio/input/CONTENT.md`, the tests and the owner's
standing instructions):

- **Facts:** only approved facts and copy. No logos, testimonials, figures or forms that do not exist.
- **3D:** no generated or procedural 3D and no AI imagery. Real geodata and real photographs only.
- **Map:** Kazakhstan is drawn only in the licences section (test `Kazakhstan appears only in the licences section`).
- **First screen:** it must say what and where (test `the first screen says what and where`).
- **Grounds:** mostly light (the owner's daylight pass: "the website is too dark"), with navy as the brand colour.
  Night is kept for the funnel and the licences map; the close is Brand Navy.
- **Motion:** reduced motion works; the About statement is readable before it fills (test).
- **Performance:** modest RAM and GPU, a 3 MB transfer budget, and no new libraries (GSAP, ScrollTrigger, SplitText,
  Lenis and three.js r128 are vendored).

## The translation table

| # | Terminal pattern | Why it works there | Verdict | AREMCA form | What it improves |
| --- | --- | --- | --- | --- | --- |
| P1 | **Scroll-scrubbed thesis film** (300vh, 410 CGI frames) | The opening tells the whole product story; the visitor drives it | **Adapt** | **The Descent**: one pinned stage built live from real layers: the valley photograph, the Soviet survey sheet, Sentinel-2 at Sayak, the archive as a ghost over the satellite, the traced target. No frame sequence, no CGI | The page opens with AREMCA's method shown, not described. It merges today's hero and the About archive sequence into one continuous shot, with no break between the landscape and the film |
| P2 | **Statement beats with gaps** (three lines, a third each, film-only pauses) | Text never fights a transition; the image breathes | **Adapt** | Five beats. Beat 0 holds the approved h1, descriptor and two actions *at rest* (Terminal's empty first screen is fixed). Beats 1 to 4 use the approved captions, set large in a night letterbox band under the image | Legible captions on any imagery (paper, satellite); the first screen still says what and where |
| P3 | **Signature edge shape** (the notch, scrubbed −1 → 1) | A repeated silhouette makes section changes feel like docking, and becomes the brand's mark | **Adapt** | **The horizon edge**: where a dark section meets a light one, the boundary is cut along a **real elevation transect** of the Sayak footprint (Copernicus DEM GLO-30). The profile rises from flat as the boundary scrolls up (a `scaleY` scrub), like land coming into view | The light/dark cuts become geological horizons, data-true and AREMCA's own. Terminal's tab shape is not used |
| P4 | **Pointer that tracks the active step** (the travelling notch) | Text, picture and pointer move together: cause and effect are visible | **Adapt** | A **copper survey tick** (a small triangle on a hairline, the registration-tick language of the map sheets) slides along the edge of the Platform media panel to the active step. On phones it runs along the bottom edge | The visitor always knows which picture belongs to which step |
| P5 | **Write-head letter reveal** (#DDD → lime → ink, 14 ms per letter) | Colour behaves like a reading cursor; it rewards scrolling | **Adopt, with the contrast fix** | Text goes from **ink-2 to ink** on light (from paper-2 to paper on night), and the head passes through **copper**: by letter on short display lines, by word on paragraphs. Unreached text stays readable (≥ 7:1). Used in four places only: the hero captions, the About statement, the Platform step text and "Let's talk." | The same reward without Terminal's unreadable 1.4:1 pre-state |
| P6 | **One family at one weight; mono for controls** | Hierarchy from size and colour reads as calm and engineered | **Adopt** | **Inter Tight 400** (already self-hosted, OFL) for display and text, negative tracking on display, positive on body; **Martian Mono** (self-hosted, OFL) for buttons, tabs, indices, coordinates and figures. Geologica is dropped from the company page (owner decision; see 03 §9) | A quieter, more coherent voice and two fewer font files |
| P7 | **One accent spent on motion and action** | Colour becomes the cursor | **Adopt** | **Copper** (#C87945, highlight #E5A16D), the colour of Sayak's ore and already the map accent, takes lime's role: the write head, the active marker, the primary button on dark, the selected licence | One accent through the whole page, from the archive outline to the map pins |
| P8 | **Floating glass capsule header** with ranked CTAs | A fixed instrument; the actions are always one click away | **Adopt** | A centred capsule (max 1,040 px) with theme-aware glass (night glass over imagery and dark sections, chalk glass over light); the six links in Inter Tight 14 px; one primary CTA, "Contact us", as a mono wipe button. Phones: logo and burger; a right-hand glass drawer with the CTA stacked at the bottom | A focused header; navigation and contact never more than one click away |
| P9 | **Wipe-fill buttons** (a panel rises from the bottom, 0.7 s expo-out) | A tactile, consistent response | **Adopt** | Primary buttons only (header CTA, hero actions, the contact email). On light: navy with a copper wipe; on dark: copper with a night wipe | Replaces the Trionn pass's magnetic buttons and pointer ring with one clear, consistent hover |
| P10 | **Sticky split: text steps + sticky media** | The page's best "explain" pattern | **Adopt** | **Platform**: Read / Combine / Choose on the left with the write-head text; on the right a sticky media panel (survey sheet detail → magnetics grid → platform interface) with the copper tick; an odometer "01/03" | The method becomes a guided sequence instead of three equal columns |
| P11 | **Expandable cards with tabs** | Depth on demand | **Adapt, without hiding text** | **Services**: four columns on desktop, all text always visible. Hovering or focusing a column widens it (flex 1 → 1.4) and draws its profile trace. Phones: a swipe row with a mono index | Interaction and rhythm without hiding the four claims behind clicks (Terminal's inactive cards show only titles) |
| P12 | **Hairline lattice with + crosshairs** | The grid made visible as an instrument panel | **Adopt** | The **survey-station lattice**: hairlines on the 12-column grid with small crosshairs at the stations. It sits behind the Management board and the About statement | Order and a map-sheet feel; it replaces the scattered column hairlines and registration frames |
| P13 | **Grid canvas background** (nodes, lines, a soft mask, light comets) | Ambient life that never competes with text | **Adapt** | **Survey grid** behind About: station dots on the lattice, short **flight-line comets** that run along grid lines (an airborne survey), and a slow drifting **anomaly** mask that brightens the stations under it. 2D canvas at DPR 1, 30 fps maximum, stopped off screen, a static frame under reduced motion | The original survey-line signature returns as quiet atmosphere |
| P14 | **Odometer counters** | Numbers feel mechanical and precise | **Adopt** | The Platform step counter (01/03); the funnel keeps its rising 174 → 19 → 4 | Precision without new figures |
| P15 | **Dark objects on a light page**, dark footer | Depth without shadows | **Adopt** | White and chalk grounds for About, Platform, Services and Management. One night chapter for the funnel and licences, entered and left through horizon edges. A Brand Navy close for Contact | Fits the owner's "mostly light" rule and gives the page a clear rhythm |
| P16 | **Parallax drift; the hero sinks as it leaves** | Layers at different speeds give depth | **Adopt, subtly** | Section intros drift ±12% of spare height; the Descent stage sinks `yPercent 0 → 30` as About slides over it | Depth without seasickness |
| P17 | Calculator (a personal number) | Engagement through the visitor's own data | **Reject** | AREMCA has no data to compute with, and an estimate would be an invented figure. The **licences map** is AREMCA's interactive moment | — |
| P18 | Logo walls, testimonial, contact form, FAQ | Social proof and conversion | **Reject** | None of these exist in the approved content; there is no form destination | — |
| P19 | Mega-menu dropdowns | Many pages to reach | **Reject** | Seven flat links | — |
| P20 | Pre-rendered CGI film and footage | Total art control | **Reject** | No generated 3D (owner constraint). Real photographs, Sentinel-2 and the archive sheet carry the film | Credibility: everything shown is a real place or a real document |
| P21 | Cursor-following "Scroll to explore" | An invitation to act | **Adapt, wordless** | A short hairline with a copper bead sliding down it, bottom centre of beat 0 (no new words). It fades over the first 300 px | Tells first-time visitors the page continues |
| P22 | No preloader; first frame instantly | Speed is polish | **Adopt** | Remove the Trionn preloader (count to 100). The hero sky and land images are already preloaded | About 1.4 s faster to the first meaningful screen |

## What the redesign removes from today's page, and why

The Trionn pass of 2026-11-04 added several devices that Terminal shows are unnecessary when one system is strong:

| Today | Decision | Reason |
| --- | --- | --- |
| Preloader with a 0 to 100 count | Remove | P22: it delays the first screen and adds nothing |
| Hero dust canvas and five drawn arcs | Remove | Decoration with no meaning; the Descent replaces them |
| Hero photograph in a small plate on a dark ground | Replace | Full bleed is the cinematic register, and the photo becomes beat 0 of the film |
| Marquee band of the four licence names | Remove | A repeat of names that the funnel and licences already show |
| Pinned horizontal Platform strip | Replace | P10, the sticky split, explains better |
| Pointer ring and magnetic buttons | Remove | P9, the wipe buttons, give one consistent response; a custom cursor fights the system cursor |
| Registration frames on everything | Keep only on documents | Rule: things you *read* as documents (the survey sheet, the satellite stage, the map) keep square frames and ticks; things you *use* (buttons, panels, cards) are rounded |
| Column hairlines everywhere | Replace | P12, one lattice used in two places |
| The outlined AREMCA wordmark at the close | Keep, quieter | A calm end mark under "Let's talk.", aria-hidden (an existing repeat) |

## Originality guard (never reuse from Terminal)

- **Brand:** the lime #ABFF02, the dark green #052424 and the orange #FB6B3C; Suisse Intl and Geist Mono.
- **Shape:** the notch geometry (a 65%-wide tab with 20 px radii and a ±40 px offset).
- **Words and pictures:** any copy (including "Scroll to explore"); trucks, yards, containers, wireframe vehicles;
  their photographs, frames, videos, icons, logo shapes or illustrations.
- **Composition:** the exact page structure of logo wall → product grid → calculator.

Techniques (scrubbing, char splitting, sticky splits, wipe buttons, expo-out easing, odometers) are common craft and are
used here in AREMCA's own form.
