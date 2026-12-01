---
name: AREMCA
description: Company page and Metal Explorer for AREMCA, a critical-minerals exploration company (London · Astana). The system as shipped on branch stakeholder-revision, 2026-11-24 (stakeholder revision of 2026-11-23, then the Impeccable audit fixes).
colors:
  white: "#ffffff"
  chalk: "#f6f8f9"
  surface: "#eef2f5"
  sky: "#e9eef2"
  night: "#061433"
  space: "#030a1d"
  map-ground: "#061426"
  navy: "#002060"
  ink: "#0a1633"
  ink-2: "#46526b"
  ink-3: "#687489"
  ink-4: "#858fa3"
  paper: "#f2f5f8"
  paper-2: "#a9b6cf"
  soft-white: "#e8edf2"
  slate: "#8294a5"
  mist: "#b4c0cc"
  copper: "#c87945"
  copper-highlight: "#e5a16d"
  copper-text: "#a35d2f"
  copper-ring: "rgba(200,121,69,.55)"
  anomaly-deep: "#b3202f"
  line: "rgba(0,32,96,.13)"
  line-strong: "rgba(0,32,96,.3)"
  line-night: "rgba(216,221,227,.16)"
  line-night-strong: "rgba(216,221,227,.34)"
  scrim-1: "rgba(6,20,51,.35)"
  scrim-2: "rgba(6,20,51,.6)"
  scrim-3: "rgba(6,20,51,.75)"
  scrim-4: "rgba(6,20,51,.94)"
  capsule-light: "rgba(246,248,249,.96)"
  capsule-dark: "rgba(6,20,51,.92)"
typography:
  hero:
    fontFamily: "EB Garamond, Garamond, Times New Roman, serif"
    fontSize: "clamp(40px, min(5.2vw, 8.6svh), 84px)"
    fontWeight: 400
    lineHeight: 1.04
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "EB Garamond"
    fontSize: "clamp(42px, 5vw, 80px)"
    fontWeight: 400
    lineHeight: 0.98
    letterSpacing: "-0.015em"
  lead:
    fontFamily: "EB Garamond"
    fontSize: "clamp(30px, 3.9vw, 64px)"
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: "-0.012em"
  title:
    fontFamily: "EB Garamond"
    fontSize: "clamp(26px, 2.6vw, 40px)"
    fontWeight: 500
    lineHeight: 1.08
    letterSpacing: "-0.01em"
  small-title:
    fontFamily: "EB Garamond"
    fontSize: "clamp(19px, 1.45vw, 23px)"
    fontWeight: 500
    lineHeight: 1.2
  section-lead:
    fontFamily: "EB Garamond"
    fontSize: "clamp(17px, 1.35vw, 21px)"
    fontWeight: 400
    lineHeight: 1.45
  body:
    fontFamily: "EB Garamond"
    fontSize: "clamp(16px, 1.2vw, 18px)"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "EB Garamond"
    fontSize: "14px"
    fontWeight: 500
  control:
    fontFamily: "EB Garamond"
    fontSize: "15px"
    fontWeight: 500
  meta:
    fontFamily: "EB Garamond"
    fontSize: "12px"
    fontWeight: 600
    letterSpacing: "0.1em"
    textTransform: "uppercase"
  data:
    fontFamily: "Martian Mono, ui-monospace, Menlo, monospace"
    fontSize: "11px"
    fontWeight: 500
    letterSpacing: "0.04em"
    fontStretch: "87.5%"
    fontFeature: "'tnum' 1"
rounded:
  document: "0px"
  control: "6px"
  panel: "clamp(12px, 1.4vw, 20px)"
  dot: "50%"
spacing:
  margin: "max(20px, min(3.65vw, 93px))"
  gutter: "max(10px, min(1.05vw, 27px))"
  max-width: "1720px"
  section-top: "clamp(72px, 6.6vw, 108px)"
  section-bottom: "clamp(56px, 5.2vw, 88px)"
  edge-height: "clamp(28px, 4.2vw, 72px)"
  capsule: "20px from the top, 60px tall"
  minimum-target: "44px"
  minimum-text: "11px"
motion:
  move: "cubic-bezier(.16,1,.3,1) (expo-out)"
  fill: "0.35s expo-out"
  colour: "0.3s cubic-bezier(.39,.575,.565,1) (sine-out)"
  smooth-scroll: "Lenis"
components:
  button-primary:
    backgroundColor: "{colors.navy}"
    textColor: "#ffffff"
    wipe: "{colors.copper-highlight}, label turns Night"
    typography: "{typography.control}"
    rounded: "{rounded.control}"
    height: "44px (48px in the hero, 64px for the email)"
  button-primary-on-dark:
    backgroundColor: "{colors.copper-highlight}"
    textColor: "{colors.night}"
    wipe: "{colors.paper}"
  button-ghost:
    backgroundColor: "transparent"
    border: "1px {colors.line-strong} (rgba(242,245,248,.4) on dark)"
    wipe: "{colors.ink} ({colors.paper} on dark)"
  capsule:
    background: "{colors.capsule-light} or {colors.capsule-dark}, solid, inset hairline, no blur"
    rounded: "{rounded.panel}"
---

# Design System: AREMCA

The company page (`index.html`, `css/style.css`, `js/`) and Metal Explorer (`metal-explorer/index.html`) as shipped on
branch `stakeholder-revision`. This file is written from the code. Where `studio/design/DESIGN.md` or older notes
describe the Descent, the scanner, the Services section or the founder's statement, they are history: the stakeholder
revision of 2026-11-23 removed them.

## Overview

**Creative North Star: "Read the Ground"**

A plain company page with one photograph to open it and one night chapter in the middle. The ground itself carries
the design: real elevation transects cut the boundaries, real archive sheets and satellite plates are the pictures, and
the interface adds only rules, one family of type and one accent.

**Key Characteristics:**

- **Order**: hero, About (with Why AREMCA), Archives (with the sources), Method (three methods, then how they combine),
  Evaluate, the traction funnel, Licences, Management, Contact.
- **Grounds**: white and chalk for the light chapters; Night for the hero and the close; Map Ground for the night
  chapter (Evaluate, the funnel and the licences read as one ground, no seam).
- **Horizon edges**: every boundary between night and light is cut along a real elevation transect of the Sayak hills.
  Boundaries between two light grounds are straight.
- **One voice**: EB Garamond, the Garamond of the AREMCA wordmark. Display at regular weight; titles, labels and
  controls a step heavier (500) in sentence case; small capitals (600) for metadata only; lining figures. Martian Mono
  for data only.
- **One accent**: copper, spent where something is happening or can be done (list below).
- **Documents and objects**: documents (the archive sheet, satellite images, the survey, the map) are square;
  photographs and panels are rounded; controls take the small radius.

Every section has three tiers: no JS (a static flow layout), reduced motion (final states, no scrub, pin or loop) and
motion (reveals, the horizon edges rising, the funnel and the live map).

## Colors

### Grounds

| Token | Value | Use |
| --- | --- | --- |
| White | #ffffff | About, Method, Management |
| Chalk | #f6f8f9 | Archives and its sources; the light glass |
| Surface | #eef2f5 | Image placeholders |
| Night | #061433 | The hero, Contact, the dark glass and open menu |
| Map Ground | #061426 | Evaluate, the funnel, the licences |

### Text

| Token | Value | Use |
| --- | --- | --- |
| Ink | #0a1633 | Text, labels, roles and figures on light |
| Ink 2 | #46526b | Body on light, the A to D letters, the sources' labels on chalk (7.6:1) |
| Ink 3 | #687489 | Meta labels on white (4.7:1; on chalk it is 4.4:1, so labels on chalk use Ink 2) |
| Paper | #f2f5f8 | Text on dark |
| Paper 2 | #a9b6cf | Secondary text on dark; the hero's second line |
| Soft | #e8edf2 | Body and the reporting codes on Map Ground |

### Brand Navy (#002060)

Not a ground and not a text colour. Kept for three things on light grounds, and the focus ring there:

- the primary button (and the header's Contact us over light grounds);
- the archive sheet's numbered markers;
- the "Ranked target" row of the combine ledger.

Labels that were navy (the About row labels, the Method kickers and "Its limits", the team roles) are Ink.

### Copper

**The One Accent Rule.** Copper #c87945 and Copper Highlight #e5a16d; as text on light, Copper Text #a35d2f (5.1:1 on
white). Copper is spent only on:

- buttons on dark grounds (the hero's primary, Contact over dark grounds, the email, the Metal Explorer's "Explore the table");
- the active nav dot;
- the selected licence and its pin, the leader between them, and the pins' keys; Kazakhstan's border on the map;
- the funnel's progress rail and its active "4";
- focus rings on dark grounds.

Not copper: figures picked out in a sentence (`.fig`: Ink at 500, tabular), the hero's second line, the sources'
labels, the reporting codes, the Method names (the indices 01 to 03 were cut on 2026-12-02).

### Scrims

Night at four strengths, used for every shade over a photograph and for the glass:

| Token | Alpha | Use |
| --- | --- | --- |
| Scrim 1 | .35 | Soft text shadows, the hero's band under the headline |
| Scrim 2 | .6 | The hero's second line's shadow, text shadows over the foot of the photograph |
| Scrim 3 | .75 | The hero's top, the dark glass, the image tags |
| Scrim 4 | .94 | The hero's foot, the open menu |

### Data colours

`--anomaly-deep` (#b3202f) is kept for data. The platform's confidence chips (the phone field table in Archives) are data colours too: high #1d5e4c on #e1efe9, review #7a4e0c on #f3e9d6, illegible `--anomaly-deep` on #f6e1e3, each above 4.5:1. In Metal Explorer the element-family colours, the price-chart series and
the confidence and status pills are data colours and are not part of this palette.

## Typography

- **EB Garamond**, SIL OFL 1.1, self-hosted (`assets/fonts/eb-garamond-latin.woff2`), roman, variable 400 to 800, chosen
  to match the wordmark's Garamond capitals. Its `@font-face` carries `size-adjust: 113%`: Garamond sets 11.5% narrower
  than Inter Tight, the face the sizes were tuned in, so every size keeps its line length and cap height. Lining
  figures throughout (`font-variant-numeric: lining-nums`). Display line-heights open to 1.04 for Garamond's longer
  descenders. The Metal Explorer is set in it too since 2026-12-02; Inter Tight is no longer loaded by either page.
- **Martian Mono**, SIL OFL, at 87.5% width: coordinates, deposit codes, measurements, and in the Metal Explorer the
  figures in table cells and data sheets. Never a label or a heading.
- Weights: 400 display and text; 500 titles, labels and controls; 600 small capitals.
- Titles use `text-wrap: balance`, paragraphs `pretty`.
- **The Floor Rule.** The floor is 11px on screen and 44px for targets, on both pages, including SVG lettering (measured with the drawing's scale).
- Tabular figures where figures stand in columns or count; proportional in prose, except a `.fig` figure.
- Acronyms with a title (`<abbr>`) carry a dotted underline, except in the team's names and roles.

## Layout

- A 12-column grid, `--margin` and `--gutter` fluid, 1720px maximum; four columns on phones.
- A chapter head puts the title on the grid's left edge and its lead or note beside it (`.sec-split`: columns 1 to 7
  and 8 to 12 from 1024px). Every chapter does this, the licences included.
- Rhythm: `--sec-t` above, `--sec-b` below. A section above a horizon edge adds `--edge-h` to its foot.
- **The Ruled List Rule.** Lists are ruled rows: a hairline above and between, a label column and a text column (`.about-how`, `.code-list`,
  `.src-list`, the A to D ledger). Groups of claims are hairline-topped columns (Why AREMCA, the six factors).
- Breakpoints: 1080px (the capsule becomes logo and menu), 1023px, 899px (Method stacks; grids reflow), 599px (phones).

## Radius

**The Radius Rule.** One rule, in tokens:

- **Documents are square (0)**: the archive sheet, the Sentinel-2 split and its band tags, the licence plates, the
  survey, the map.
- **Photographs and panels take `--r-l`** (12px on phones to 20px on desktop): the field photographs, the platform
  screen, the capsule, the open menu, the licence cards.
- **Controls take `--r-s` (6px)**: buttons, the capsule's call to action, crops inside a panel.
- Dots and pins are round.

No other radius literals are used.

## Motion

- Expo-out for every move, sine-out for colour and opacity.
- Section titles rise by line (SplitText) once; blocks fade up once.
- The horizon edges rise from flat as their boundary scrolls up; static without motion or JS.
- The funnel (`js/funnel.js`) holds a sticky stage; it measures its list's overflow to decide whether the stage fits,
  so no reveal may translate `.fz-step` downward.
- Reduced motion: final states, no smooth scroll, no scrub, no loops; transitions are 0s.

## Components

### Capsule header

Fixed, centred, 60px tall, radius `--r-l`, a solid fill following the section under it (Chalk at 96% on light, Night at
92% on dark; an inset hairline; no blur and no shadow, since 2026-12-02, owner pick B1). The swap is instant. Six links
in EB Garamond 14px/500, each a 44px target: About, Archives, Platform, Licences, Management and Contact (B3); the section
in view gets a copper dot under its link (`aria-current`). The logo link is 44px tall. Contact is the one call to action:
a primary button (an outline over the hero, so the hero's own button is the one filled button in view). At 1080px and
below: logo and a two-bar menu button opening a solid night panel, Contact the one button at its foot.

### Buttons

The wipe button: a panel rises from the bottom and the label turns, only under pointer or focus. 15px/500, sentence
case, 44px minimum (48px in the hero), radius 6px. Primary on light: Navy, Copper Highlight wipe. Primary on dark:
Copper Highlight, Paper wipe. Ghost: an outline wiping to Ink (Paper on dark).

### Hero

One AREMCA photograph, full bleed, one screen (capped at 960px), settling once on load. The headline sits in the sky;
its second line ("Soviet archives, read again in the field.", owner pick A1) is Paper with a two-step Scrim 2/3 shadow
(7.4:1 median against the sky at 1440). One button, the copper primary "See the four licences"; the second action is a
text link, "How AREMCA evaluates ground" (B2). The summary and the actions sit on the darkened foot; on phones the foot
carries its own Scrim 3 shade, so the summary keeps 4.5:1 wherever the crop puts the horizon.

### Horizon edges

Cut from `assets/sayak/profiles.json` (Copernicus DEM GLO-30, `tools/make-sayak.py --profiles-only`), painted in the
lower section's ground:

| Boundary | Transect | Painted in |
| --- | --- | --- |
| Hero → About | 47.14°N | White |
| Method → Evaluate | 47.12°N | Map Ground |
| Licences → Management | 47.16°N | White |
| Management → Contact | 47.18°N | Night |

### About

The title on one line on desktop; the statement; What / How / Why it matters as ruled rows; the field photograph
without a caption. "Why AREMCA" is an h3, then four plain sentences in hairline-topped columns (no titles since
2026-12-02, A2), with no fill, radius or shadow.

### Archives

The Soviet sheet at its own resolution with four numbered keys (Brand Navy markers), the reading key beside it, the
platform screen cropped to its field table (a panel at `--r-l`, the crop at `--r-s`); on phones the crop gives way to
the same four fields as a ruled table with their confidence chips. The sources follow as one compact band: an h3, the
four platform sources in a row, and a one-line note that the further references are read by the geologists and are
not platform inputs. No panel.

### Method

The lead method (remote sensing, with its layer switch) spans the row: picture left, text right. Geophysics and
geochemistry follow as two columns. Each method's name is its h3 (no index, no slogan, B4); "Its limits." closes each
as one ruled sentence. Then "Combining the evidence": the text, then the survey over satellite imagery of the same
ground.

### Evaluate

On Map Ground under its horizon edge. The six factors as ruled rows of a definition list beside a drill-core
photograph ("Grade and tonnage are measured from cores like these."). The reporting codes as one paragraph naming JORC,
NI 43-101 and KAZ RC, then "No Mineral Resource or Ore Reserve is reported on this website."

### Traction funnel

`js/funnel.js`: a sticky stage with a field of dots and the three stages as rows on hairlines; the copper rail and the
active "4". The archive drawer at the end is drawn in flat fills with hairlines (no paper grain, shading or stamp, owner
pick C1). Its four files, 2 by 2, carry only the licence's name and "See on the licence map", in the licence cards'
order; each is a link that scrolls to the licences, selects that licence and lights its pin. The metals and the
descriptor belong to the licence card alone. Nothing in `.fz-step` is translated: the script measures the list's
overflow to decide whether the stage fits.

### Licences

The chapter head as every other (title left, note right). The terrain map (`js/terrain.js`, `js/licences.js`): Kazakhstan
lit, neighbours dimmed towards the ground with a soft knee on their brightness, a copper border; four cards, each the
map's button for its site, with a square Sentinel-2 plate. The metal links under the cards are 44px targets. Stills
(`assets/terrain/still-*.webp`) are renders of the live map by `tools/make-map-stills.mjs`.

### Management

"Management and advisory board." One row of four portraits in colour (no hover swap, no vignette and no mask since
2026-12-02, C3; a busy background is handled by a tighter crop), the executives then the advisory board. Roles in Ink.
No dotted underline under "MIMMM" or "QP" (the titles stay).

### Contact

Night under its horizon edge. "Write to the AREMCA team." aligned left, the email as the large button, Copy email as a
ghost, the footer with the map and imagery credits.

## Metal Explorer

A single file, on the company system since 2026-12-02 (owner decision; it supersedes "the Explorer keeps its own
skin"):

- **Tokens.** One token block (`html body`) holds the grounds, the stage's text, the radii and the data colours; the
  stacked theme layers that each redefined them are gone, as are the starfield, the sealed history quiz, the discovery
  case files, the ribbon, the hidden "Refresh data" control and its `window.claude` call.
- **Type.** EB Garamond for every word, at the company sizes (h2 42 to 80px, h3 26 to 36px). Martian Mono only for the
  figures in table cells and data sheets (atomic number and mass, price, density, melting point, timeline years).
- **Header.** The company capsule, light, with Highlights, Periodic table and a navy "AREMCA home" button with a drawn
  chevron. It steps out of the way while the pinned step bar shows.
- **Hero.** Night. "Metal Explorer", one sentence, one copper primary ("Explore the table") and one featured element:
  copper's tile, which opens its story. No atom, stats, chips, motion switch or scroll cue.
- **Highlights.** White cards with a hairline at `--r-l`, each led by its element's tile; the name and the one plain
  line about what it is used for (owner pick D2). No atom art and no tag above the name.
- **Stages.** The table and the explorer sit on Night at `--r-l`; panels inside take the deeper navy `--panel` and a
  hairline all round. No glows, gradients, side stripes, coloured top bars, tilt, ripple, count-ups, 3D flip, entrance
  stagger or globe autorotation. Arrows are drawn SVG chevrons, not glyphs.
- **Steps.** Overview, History, Atom, Properties, Uses, Future uses, Supply, Price (D1); each tab's label is its step's
  heading. "Next: <step>" closes each step. The Atom step keeps one static shell diagram.
- **Data colours.** The ten family colours are a quieter set, each above 6:1 on `--panel`; tiles take the family tint
  and a family-coloured edge. Price, rank and confidence colours stay data.
- **NdPr.** Not in the table or the list (D3); neodymium and praseodymium say they are "sold together as NdPr oxide for
  magnets". A `#NdPr` link opens neodymium.
- Kept from the 2026-11-24 alignment: the company measure, copper focus rings on Night, 44px targets, the 11px floor, the
  18-column table fitting its box from 600px, the phone element list below 600px.

## Do's and Don'ts

### Do

- Show real places and documents. Keep the edge profiles data-true; regenerate them, never draw them.
- Spend copper only on the list above. Keep Brand Navy to its three uses.
- Use the tokens: grounds, text, scrims and radii. Keep text at 11px or more and targets at 44px.
- Keep every section readable without JS and calm under reduced motion.

### Don't

- Box lists or claims in filled, rounded, shadowed cards; use rules.
- Set a word or line of a heading in copper.
- Translate `.fz-step` downward in a reveal.
- Draw Kazakhstan outside the licences section.
- Use generated or procedural 3D, or AI imagery.

## Changes

One line per decision, newest first.

- 2026-12-02 · Audit round 1 (owner picks A1 to D3, all delegated to the agent): the solid capsule, a text-link second hero action, "About" and "Contact", no Method indices, the flat funnel drawer, no portrait mask or vignette; the Metal Explorer joins the company system (EB Garamond, capsule, Night stages, quieter family colours, no decoration) and drops NdPr from the table.
- 2026-11-24 · Evaluate moves from Brand Navy to Map Ground under its own horizon edge (47.12°N); Method keeps the edge's height clear at its foot. The same edge rule now closes the licences (47.16°N) and Management (47.18°N).
- 2026-11-24 · The sources leave the navy panel: two ruled columns on chalk under a stronger rule; their labels in Ink 2.
- 2026-11-24 · Brand Navy is kept for the primary button on light, the sheet's markers and the Ranked target row; navy labels become Ink.
- 2026-11-24 · The hero's second line moves from Copper Highlight to Paper 2 with a Scrim 2 shadow (3.6:1 median, 3.0:1 at p90 over the photo at 1440; the copper measured 2.9:1).
- 2026-11-24 · `.fig` figures lose copper: Ink, 500, tabular. The reporting codes lose copper: Soft mono. The A to D letters lose copper: Ink 2.
- 2026-11-24 · Why AREMCA: hairline-topped columns, no fill, radius or shadow; titles in sentence case (recorded in `studio/input/CONTENT.md`).
- 2026-11-24 · The six factors: a 3 × 2 grid of hairline-topped columns. The combine panel is removed; A to D are ruled rows; Ranked target is the one emphasised row.
- 2026-11-24 · The licences' head is left-aligned with its note beside it, as every chapter.
- 2026-11-24 · "What AREMCA does" fits its column on one line (the 14ch cap is gone).
- 2026-11-24 · No dotted underline under "MIMMM" and "(QP)" in the team; the titles stay.
- 2026-11-24 · Method: subgrid rows across the three columns from 900px.
- 2026-11-24 · Radius rule: documents square, photographs and panels `--r-l` (12 to 20px), controls `--r-s`; the 12px, 10px and 4px literals and `var(--r-m,12px)` are gone.
- 2026-11-24 · `--copper-text` replaces three hard-coded #a35d2f; `--scrim-1` to `--scrim-4` replace the scattered rgba(6,20,51,α).
- 2026-11-24 · The header and footer logos load a 240px rendition (srcset keeps the 560px master): 3.9 and 3.3 KB.
- 2026-11-24 · 44px targets: the nav links, the logo link, the licence metal links (with a 44px-wide target for "gold").
- 2026-11-24 · Licence map: the pale sheet over the Ustyurt plateau (Uzbekistan) was the neighbour dimming scaling with brightness; a soft knee on neighbour brightness in `js/terrain.js` fixes it; the stills were re-rendered.
- 2026-11-24 · Hero, phones: the summary carries its own Scrim 3 shade fading in 56px above it; on short phones it had risen onto the sunlit horizon (1.4:1 at 360 × 740; now 8.4:1 or better on every line from 320 to 430 wide).
- 2026-11-24 · Metal Explorer, after review round 3: the collapsed table keeps 24px-tall cells in narrow containers (a 1/.87 ratio; the round-2 change had left them 22px at 600 to 607); the info tile's atomic mass is 11px (the base skin set 10px).
- 2026-11-24 · Metal Explorer, review round 2: symbols keep 11px in the collapsed and phone table views (the base skin allowed 9 and 10px); the full table drops its 560px minimum from 600px, so it no longer scrolls sideways at 600 to 630.
- 2026-11-24 · Metal Explorer, after review: the copper focus token now wins over the base skin's `html[data-theme] body`; links, disclosures and fields get the same ring as buttons; the trail's steps lose their yellow ring; the series ranges wrap after the hyphen in the mid-width table.
- 2026-11-24 · Metal Explorer: company measure and section tops, copper for interface blue, 6px controls, 44px targets, the 11px floor, the plain empty state, header links in the capsule's type with the copper dot.
- 2026-11-24 · The company page is set in EB Garamond to match the wordmark (owner request), with `size-adjust: 113%` so no line reflows; the Metal Explorer keeps Inter Tight.
- 2026-11-24 · The licence cards, the funnel's names and its closing line follow the map, west to east: Kyzylsay, Ishimski, Tleumbet, Sayak (owner request).
- 2026-11-24 · The management portraits are in colour for every visitor (owner request); the toned copies and the hover swap are gone.
- 2026-11-23 · Stakeholder revision: photograph hero, Archives, Method and Evaluate sections; the Descent, Services and the founder's statement removed.
- 2026-11-11 · One family, Inter Tight, on both pages; Contact moves to Night.
