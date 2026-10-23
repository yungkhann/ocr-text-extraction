---
name: AREMCA
description: Company site and Metal Explorer for AREMCA, a critical-minerals exploration platform (London · Astana).
colors:
  gold: "#c9962c"
  gold-deep: "#a97a1d"
  gold-nav: "#ba8b2a"
  gold-light: "#e3b452"
  charcoal: "#2d2e2d"
  ink: "#1d1d1f"
  head: "#313131"
  text: "#5f5f5f"
  mute: "#c4c1b8"
  paper: "#ffffff"
  stone: "#f3f2ee"
  night: "#121214"
  space: "#02040a"
  accent-red: "#fc5f45"
  accent-teal: "#38c695"
  accent-violet: "#b27cf5"
  accent-amber: "#f2a93b"
  explorer-focus: "#6aa7ff"
typography:
  display:
    fontFamily: "Cormorant SC, Georgia, serif"
    fontSize: "clamp(32px, 5.2vw, 78px)"
    fontWeight: 500
    lineHeight: 1.08
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Libre Baskerville, Georgia, serif"
    fontSize: "clamp(40px, 6.4vw, 92px)"
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Poppins, Arial, Helvetica, sans-serif"
    fontSize: "20px"
    fontWeight: 500
    lineHeight: 1.45
  body:
    fontFamily: "Poppins, Arial, Helvetica, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.8
  label:
    fontFamily: "Poppins, Arial, Helvetica, sans-serif"
    fontSize: "12px"
    fontWeight: 500
    letterSpacing: "0.22em"
rounded:
  pill: "30px"
  card: "16px"
  media: "18px"
  stage: "26px"
  chip: "8px"
spacing:
  gutter: "16px"
  container: "1240px"
  section: "120px"
  section-mobile: "90px"
  card-gap: "24px"
components:
  button-gold:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    padding: "0 30px"
    height: "50px"
  button-dark:
    backgroundColor: "{colors.charcoal}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    padding: "0 30px"
    height: "50px"
  card:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.card}"
    padding: "34px 28px 30px"
  explorer-stage:
    backgroundColor: "{colors.night}"
    textColor: "{colors.paper}"
    rounded: "{rounded.stage}"
  explorer-step-current:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.paper}"
    rounded: "{rounded.chip}"
  nav-link:
    textColor: "{colors.gold-nav}"
    typography: "{typography.label}"
---

# Design System: AREMCA

> Documented on 2026-10-23 by scanning `css/style.css`, `index.html` and the computed styles of
> `metal-explorer/index.html` in headless Chrome. The metaphor and color names below are descriptive labels chosen during
> documentation. The team has not confirmed them.

## Overview

**Creative North Star: "The Lamplit Ledger"**

AREMCA reads like a well-bound investor document that has learnt to move. The pages are white and stone-grey paper.
Large serif headlines carry one italic gold phrase, and small uppercase gold labels mark each section. Cards are white
with soft shadows and a thin coloured rule along the bottom.

Interactive and data-heavy moments sit on dark rounded "stages", like exhibits under a lamp: the licence globe, the
Explorer's hero, its periodic table and its element viewer. A gold ribbon drawn by scrolling ties sections together.

The company page's layout and card language deliberately follow londonexpertise.com, and its motion follows lusion.co
(counting loader, rise-in reveals, the scroll-drawn ribbon). Both choices are recorded in `README.md`.

**Key Characteristics:**
- Paper and stone surfaces, with dark stages reserved for interactive or data content.
- Serif headlines with one italic gold phrase. Poppins does all the UI and body work.
- Four accent colours (red, teal, violet, amber). They mark categories as base rules and icons, never as large fills.
- Gold pill buttons with a small leading dot.
- Motion is staged: loader, rise-in reveals and the scroll ribbon. All of it must stand down for reduced motion.

## Colors

The palette is warm neutrals with one gold signature and four categorical accents.

### Primary
- **Assay Gold** (#c9962c): button fills, the scroll ribbon (a gradient from #e3b452 to #c9962c to #9c6d14), and the
  current step in the Explorer.
- **Deep Gold** (#a97a1d): eyebrow labels, the italic phrase in headings, and gold text on light backgrounds.
- **Nav Gold** (#ba8b2a): top navigation links.
- **Lamp Gold** (#e3b452): the gold phrase in headings on dark stages (the Explorer hero).

### Secondary (categorical accents)
- **Signal Red** (#fc5f45), **Survey Teal** (#38c695), **Spectral Violet** (#b27cf5), **Amber Ore** (#f2a93b).
  - On the company page they are the card base rules (`.c1` to `.c4`), card icons, platform step colours, team names
    and contact columns.
  - In the Explorer they are the base rules on the highlight cards.

### Neutral
- **Ledger Ink** (#1d1d1f): headline text.
- **Heading Graphite** (#313131): card and person titles.
- **Body Graphite** (#5f5f5f): body copy on paper.
- **Ash** (#c4c1b8): unread words in the About word-fill.
- **Paper** (#ffffff) and **Stone** (#f3f2ee): alternating section backgrounds.
- **Charcoal** (#2d2e2d): dark buttons and menu lines.
- **Night** (#121214): the traction band, contact section, and the Explorer's element viewer.
- **Deep Space** (#02040a): the globe and the Explorer hero gradient.

### Explorer-only tokens (current state)
The Explorer defines its own `:root` set: `--bg #0E0D0F`, `--panel #19181A`, `--ink #FFFFFF`, `--muted #D3DAE5`,
`--line #3A475C`, `--focus #6AA7FF`. It also defines ten element-family colours (`--f-alk`, `--f-tm`, …) and a
teal-to-mint supply ramp. Only the white page, the gold accents and the dark stages come from the AREMCA house layer.

### Named Rules
**The One Gold Phrase Rule.** Each headline puts at most one phrase in italic Deep Gold (or Lamp Gold on dark). The gold
marks the point of the sentence.

**The Accents-Are-Rules Rule.** Red, teal, violet and amber appear as 3–4 px base rules, icons and small labels. They
never fill large surfaces.

## Typography

**Display Font:** Cormorant SC (with Georgia)
**Headline Font:** Libre Baskerville (with Georgia)
**Body/UI Font:** Poppins (with Arial, Helvetica)
**Globe labels only:** Orbitron and Exo 2

**Character:** small-caps classical display and a bookish serif for statements, paired with a clean geometric sans
for everything functional.

### Hierarchy
- **Display** (500, clamp(32px, 5.2vw, 78px), 1.08): the hero headline on the company page, and "Elements
  Exploration" in the Explorer hero (rendered at about 101 px).
- **Headline** (400, clamp(40px, 6.4vw, 92px), 1.08, −0.02em): section statements (`.big`, `.sechead h2`). Each has
  one italic gold phrase.
- **Element title** (Libre Baskerville, 44 px): element names in the Explorer. Step questions use the same serif at
  30 px.
- **Title** (Poppins 500, 20px, 1.45): card titles. Person names use 18 px.
- **Body** (Poppins 400, 15px, 1.8): paragraphs on paper. The Explorer body runs at 16–17 px.
- **Label** (Poppins 500, 12px, 0.22em, uppercase): eyebrows (with an 8 px leading dot), stat captions, roles.

### Named Rules
**The Serif States, Sans Works Rule.** Serifs are for statements and names. Poppins is for anything you read in order
to act: buttons, labels, data and body copy.

## Layout

- **Container:** 1240 px max width, with a gutter of `max(16px, safe-area inset)`.
- **Rhythm:** sections pad 120 px vertically (90 px below 860 px).
- **Grids:**
  - Cards: four columns, two below 1024 px, one below 560 px, with a 24 px gap.
  - Team: three columns.
  - Platform rows: two columns (1fr / 1.1fr) that alternate sides and stack below 860 px.
- **Explorer:** the same white page with dark stages inset at the container width. The periodic table sizes itself to
  its container through container queries. The element viewer has a sticky step bar and a compact mini-bar that
  appears once the header has scrolled away.
- **Breakpoints in use:** 1100, 1024, 900, 860, 760, 640, 600 and 560 px. The design targets 360 px phones and up.

## Elevation & Depth

Depth comes from soft ambient shadows on paper and from contrast between paper and dark stages. There are no hard drop
shadows.

### Shadow Vocabulary
- **Paper lift** (`box-shadow: 0 0 25px rgba(0,0,0,.05)`): cards and person tiles at rest.
- **Hover lift** (`box-shadow: 0 24px 50px -24px rgba(0,0,0,.25)`): cards on hover, together with a small 3D tilt.
- **Stage glow:** radial gold or blue gradients inside dark stages (the hero is
  `radial-gradient(… rgba(201,150,44,.16) …)` over a #0d0f14 to #02040a gradient).

### Named Rules
**The Lamp-Not-Shadow Rule.** Dark stages get light from inner radial glows, not from outer shadows.

## Shapes

- **Pills (30–999 px):** buttons, the Explorer's "Next" button and the hero chips.
- **Cards (16 px):** content cards and highlight cards.
- **Media (18 px):** media frames.
- **Stages (26 px):** dark stages.
- **Chips (8 px):** legend chips and step tabs.
- **Periodic-table tiles (4 px).**
- **Lines:** 1 px hairlines for data rules (`.fact`, `.dsheet`). The only thicker lines are the coloured base rules
  (3–4 px).

## Components

### Buttons
- **Shape:** full pill (30 px radius), 50 px tall.
- **Primary (`.btn.gold`):** an Assay Gold fill with white uppercase Poppins (500, 14 px, 0.06em), led by a 7 px dot in
  the text colour.
- **Dark (`.btn.dark`):** a Charcoal fill with white text.
- **Hover / Focus:**
  - Hover lifts the button 2 px and grows the dot 1.6×.
  - Focus shows a 2 px gold outline offset by 3 px on the company page, and a 3 px #6AA7FF outline in the Explorer.
- **Explorer "Next" (`#nextStep`):** a white pill with near-black text (600, 17 px) on the dark stage.

### Cards
- **Corner Style:** 16 px.
- **Background:** white, with the paper-lift shadow.
- **Border:** a 3 px bottom rule in the card's accent (`--c`).
- **Internal Padding:** 34 px 28 px 30 px.
- **Behaviour:** a pointer tilt of up to about 12°, which is off for reduced motion.

### Navigation
- **Desktop:** a fixed header, transparent at the top. After 40 px of scroll it turns into frosted white
  (`rgba(255,255,255,.92)` with a 10 px blur). It hides on scroll-down and returns on scroll-up. Links are Nav Gold
  Poppins (500, 14.5 px) with an underline that grows on hover.
- **Mobile (below 860 px):** a 44 px round stone menu button opens a full-width dropdown.
- **Explorer:** a white top bar with the logo and a "Metal Explorer" serif wordmark, and gold text links (Highlights,
  Periodic table, AREMCA home).

### Explorer learning trail (signature)
- **Step bar:** each of the eight steps is a tab-like button with a 24 px line icon. The current step is a gold
  (#c9962c) chip with white text. Other steps are #AEB8C6 text.
- **Element card:** the element box, followed by a data sheet in hairline cells (price, change, density, melting point,
  and a price sparkline).
- **Step body:** a serif question heading, a large plain-language sentence, hairline-ruled facts, and a note box (#1F1E20
  with a 3 px left rule).
- **Sources:** each step collects its notes and attributions into a "Sources" disclosure (`details.srcbox`) above the
  Next button. The footer holds the page-wide source notes.

### Periodic table (signature)
- A dark stage holding a 4 px-radius tile grid tinted by element family.
- A hover/focus info panel sits in the table's empty top-centre area.
- A legend of family chips filters the table.

## Do's and Don'ts

### Do:
- **Do** keep company copy and data exactly as sourced from the pitch deck and USGS. Change design, not facts.
- **Do** use Deep Gold (#a97a1d), not Assay Gold, for small gold text on paper. Assay Gold is for fills, rules and
  large type.
- **Do** keep source and attribution notes visible wherever data is shown.
- **Do** gate every looping or auto-advancing animation behind reduced motion, and give it a pause control.
- **Do** reuse the base-rule card, the gold pill and the eyebrow before inventing new patterns.

### Don't:
- **Don't** use red, teal, violet or amber as text on white at body sizes. They fail WCAG contrast (2.0–3.1:1).
- **Don't** put white text on Assay Gold below large-text size. It measures 2.66:1.
- **Don't** add new Explorer-only colour or font layers. The Explorer currently stacks about 15 theme layers with about
  221 `!important` rules, and it asks for Inter, which is never loaded. Fold new work into the AREMCA tokens above.
- **Don't** hide content with `display:none!important` overrides. Remove the content or design it in.

## Known drift (2026-10-23 audit)

These items describe the current state. They are not rules to copy.
- **Explorer theme stack:** about 15 stacked theme layers, dark and light variants that never apply, and blue (#3B6FD6
  / #6AA7FF) and yellow (#FFD36B) accents from an earlier theme.
- **Contrast failures:**
  - Gold button text measures 2.66:1.
  - Accent colours used as text measure 2.0–3.1:1.
  - Gold nav links measure 3.08:1.
- **Duplicate copies:** `aremca-public/` and `dist/` must be updated by hand whenever the site changes.
