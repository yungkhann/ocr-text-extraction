# 03 · Redesign concept: "The Descent"

This file describes what the redesigned AREMCA page looks like, how it behaves and why. It follows the frontend-design
skill (subject → tokens → layout → signature → self-critique) and Impeccable's Persuade mode (the visitor decides and
acts; design is the product).

**Status:** proposal, 2026-11-05. Not built. It replaces the "engineered register / Trionn" look of 2026-11-04. On
approval, it becomes `DESIGN.md` (Impeccable's redesign rule: the old look is evidence, not a base to polish).

## 1. Subject, audience, the page's one job

- **Subject:** AREMCA reads Soviet-era geological archives with its own AI, layers them with modern remote sensing,
  and turns them into drill-ready targets on four licences in Kazakhstan.
- **Audience scene:** an investor, partner or official in London or Astana opens the link from an email, at a desk or
  on a phone between meetings. Most are not geologists.
- **The page's one job:** within the first minute, make a non-geologist *see* how AREMCA finds a target (old map + new
  imagery → one place worth drilling), believe it is a serious operator (funnel, licences, people), and write to
  hq@aremca.net.
- **Thesis:** *the same ground, read twice.* A landscape, the Soviet survey of it, the satellite image of it, and the
  place where the two agree.

## 2. Tokens

### 2.1 Palette (six named colours, all existing brand tokens; nothing new)

| Name | Hex | Role | Contrast |
| --- | --- | --- | --- |
| **White** | #FFFFFF | Main ground (About, Platform, Services, Management) | – |
| **Chalk** | #F6F8F9 / surface #EEF2F5 | Panels and cards on white, the light glass header | – |
| **Ink** | #0A1633 (ink-2 #46526B, ink-3 #687489) | Text on light. ink-2 is body text and unrevealed text; ink-3 is eyebrows | ink 17.8:1, ink-2 7.8:1, ink-3 4.7:1 on white |
| **Night** | #061433 (space #030A1D) | The dark ground: the Descent's letterbox band, funnel, licences | paper 16.9:1, paper-2 8.9:1 on night |
| **Navy** | #002060 | Brand: primary buttons on light, links, the logo, and the **Contact ground** (the owner's daylight pass of 2026-11-03 closed the page on Brand Navy, not Night; the later Trionn pass's near-black #05080F is undone) | 15.3:1 on white; paper 14.0:1, paper-2 7.5:1, copper-hi 7.0:1 on navy |
| **Copper** | #C87945 (highlight #E5A16D) | The single accent: the write head, the survey tick, the target outline, the selected licence, primary buttons on dark | copper-hi on night 8.4:1; copper on white 3.4:1, so never body text on white |

Ratios: about **75% light grounds**, **15% night**, **5% navy**, **5% copper**. Copper appears only where something is happening or
can be done.

### 2.2 Typography (two families, both already self-hosted under the SIL OFL)

| Role | Family | Size (fluid) | Weight / leading / tracking | Use |
| --- | --- | --- | --- | --- |
| Hero h1 | Inter Tight | `clamp(48px, 8.4vw, 132px)` | 400 / 0.94 / −0.04em | Beat 0 only |
| Beat caption | Inter Tight | `clamp(28px, 4.2vw, 64px)` | 400 / 1.04 / −0.025em | Descent beats 1 to 4, centred in the band |
| Section title (h2) | Inter Tight | `clamp(40px, 4.9vw, 76px)` | 400 / 1.0 / −0.04em | Centred chapter titles |
| Lead | Inter Tight | `clamp(26px, 3vw, 46px)` | 400 / 1.14 / −0.02em | About statement |
| Step / card title (h3) | Inter Tight | `clamp(22px, 2vw, 30px)` | 450 / 1.2 / −0.01em | Platform steps, services, names |
| Body | Inter Tight | `clamp(16px, 1.25vw, 18px)` | 400 / 1.45 / +0.01em, ink-2 | Paragraphs, max 62ch |
| Eyebrow | Inter Tight | `clamp(15px, 1.4vw, 20px)` | 400 / 1 / 0, ink-3, sentence case | "About us", "Our platform"… (existing kickers) |
| Control / index | Martian Mono | 11 px (13 px for tabs) | 500 / 1.2 / +0.14em, uppercase, `font-stretch: 87.5%` | Buttons, step indices, odometer, coordinates, licence descriptors |
| Figures | Martian Mono | `clamp(40px, 5vw, 80px)` | 300 / 1 / −0.02em, tabular | Funnel 174 / 19 / 4 |

One display weight (400) for all headings, as Terminal does: hierarchy from size and colour. Geologica leaves the
company page (owner decision T-2, §9). The Metal Explorer keeps its own fonts.

### 2.3 Grid, spacing, shape

```css
--margin: max(20px, min(3.65vw, 93px));   /* 52 px at 1440, 70 px at 1920, 20 px at 390 */
--gutter: max(10px, min(1.05vw, 27px));   /* 15 px at 1440, 20 px at 1920, 10 px at 390 */
--cols: 12;                                /* 4 below 768 px */
--sec-t: clamp(90px, 8.4vw, 128px);  --sec-b: clamp(60px, 6.3vw, 96px);
--stack: clamp(32px, 2.8vw, 44px);         /* eyebrow → title → content */
--r-s: 6px;  --r-l: 18px;                  /* objects you use are rounded */
--edge-h: clamp(28px, 4.2vw, 72px);        /* horizon edge height */
```

Shape rule: **documents are square, objects are round.** The survey sheet, satellite stage and map keep square frames
with registration ticks and coordinates in the margin. Buttons (6 px), the header capsule (10 px), the Platform media
panel and cards (18 px) are rounded.

### 2.4 Motion tokens

```css
--ease: cubic-bezier(.16, 1, .3, 1);        /* expo-out: every move (already the project's --ease) */
--ease-q: cubic-bezier(.39, .575, .565, 1); /* sine-out: colour and opacity */
--d-move: 1s;  --d-fill: .7s;  --d-colour: .3s;  --stagger-char: 14ms;  --stagger-card: 100ms;
```

## 3. Signature and system

- **The signature, the one thing remembered:** **the Descent.** The opening scroll drops the headline behind the
  ridge, lifts the Soviet survey sheet out of the ground, sweeps it into the satellite image of the same hills, lays
  the archive over the image as a ghost, and traces the one outline where they agree, at Sayak. It is the method,
  filmed from real documents, driven by the visitor's scroll.
- **The recurring motif:** **the horizon edge.** Every boundary between night and light is cut along a real elevation
  transect of the Sayak footprint (Copernicus DEM GLO-30), so the ground from the film keeps returning as the page's
  silhouette. It rises from flat as the boundary scrolls up.
- **The quiet system:** copper write head, survey tick, survey-station lattice, mono controls, wipe buttons, one easing
  family.

### Self-critique against the generic defaults (and what changed)

| Draft idea | Problem | Revision |
| --- | --- | --- |
| Open on Kazakhstan from orbit and dive to Sayak | Repeats the country map outside Licences (owner decision D17, a test); too familiar ("Powers of Ten") | The film starts on the land photo and dives into documents, not maps of the country |
| A tab-shaped notch on section edges | Too close to Terminal's notch | The horizon edge, from real terrain data |
| A pre-rendered frame sequence | 20 to 30 MB; generated imagery is ruled out | Live composition of real layers already on disk (about 1.2 MB) |
| A neon accent for the write head | The "dark plus acid accent" default; off-brand | Copper, the ore at Sayak and already the map accent |
| Hairlines and zero radius everywhere (today's look) | The broadsheet default; feels like a template | Lattice in two places only; rounded objects |
| Chanel's "remove one accessory" check | The hero's dust and arcs, the marquee, the pointer ring | All removed |

## 4. Page structure and rhythm

```text
#hero        THE DESCENT ................ imagery → night band   4.0 screens (pinned 400vh)
             ╲╱╲ horizon edge (white rises over the stage)
#about       Statement on the survey grid  white                  1.1
#platform    Sticky steps: Read · Combine · Choose  white          2.2
             ╲╱╲ horizon edge (night rises)
#traction    Funnel 174 → 19 → 4           night                  1.8
#licences    Four priority sites (map)     night                  1.7
             ╲╱╲ horizon edge (white rises)
#services    Four services, expanding      white                  1.1
#management  The board on the lattice      white                  1.7
             ╲╱╲ horizon edge (navy rises)
#contact     Let's talk.                   navy                   1.0
                                                         total ≈ 14.6 screens at 1440×900
```

Today: 16.5 screens at 1440 and 19.0 at 390. The owner's target is 14.5. The order, ids, anchors and navigation labels
are unchanged.

## 5. Section by section

Each section lists: **Look**, **Behaviour**, **Phone**, **Reduced motion / no JS**, **What it improves**.

### 5.0 Header: the capsule

- **Look:** a floating capsule centred 20 px from the top (16 px on phones), max 1,040 px wide, 60 px tall, 10 px
  radius, 1 px border.
  - Left: the logo. Centre: six links (About us · Platform · Licences · Services · Management · Metal Explorer) in Inter
    Tight 14 px. Right: one primary button, **CONTACT US**, mono 11 px, the wipe button.
  - Over light grounds: chalk glass (`rgba(246,248,249,.72)`, `backdrop-filter: blur(14px) saturate(140%)`) with ink
    text.
  - Over imagery and night: night glass (`rgba(6,20,51,.48)`) with paper text.
- **Behaviour:** the theme follows the section under the capsule (the existing `data-theme` logic) and switches
  **instantly**: no colour, background or opacity transition on the header (existing test: a shared fade passes through
  an unreadable mid-tone). The `translate .6s` rule stays for the drawer. The active section's link gets a copper dot
  under it. The capsule never hides on scroll.
- **Phone:** logo plus a two-bar button. The drawer is a right-hand night-glass panel (`min(86vw, 420px)`): links at
  30 px, fading in letter by letter (12 ms); at the bottom **CONTACT US** (copper wipe) and **METAL EXPLORER**
  (outline). Focus is trapped and Escape closes it (existing QA journey). It scrolls when its links are taller than the
  window (existing test).
- **Reduced motion:** no letter fade; the drawer appears with a 0.2 s fade.
- **What it improves:** one clear action at all times; the bar stops covering the full width of the imagery; the page
  feels like a single instrument.

### 5.1 Hero: the Descent (`#hero`, pinned 400vh on desktop, 340vh on phones)

The stage is one full-viewport scene. Beat 0 is the existing hero, full bleed. Beats 1 to 4 are today's About archive
sequence (`js/archives.js`), moved into the same stage so there is no section break between the landscape and the
film.

```text
BEAT 0, at rest (what the first screen shows; nothing moves until the visitor scrolls)
┌──────────────────────────────────────────────────────────────────────┐
│          ╭───────────────────────────────────────────────╮           │
│          │ ◉ AREMCA   About us  Platform  Licences  …  [CONTACT US] │ │
│          ╰───────────────────────────────────────────────╯           │
│  Unlocking critical                                     (sky layer)  │
│  mineral security                                                    │
│  through a data-driven exploration                                   │
│▁▁▂▃▅▆▇███▇▆▅▃▂▂▃▅▇██████▇▆▅▃▂▁▁  ← the land layer, in front of the h1 │
│  ┌─────────────────────────────────────────────┐                     │
│  │ Four priority sites in Kazakhstan: rare     │  night chip         │
│  │ earths, gold, copper and other metals       │                     │
│  └─────────────────────────────────────────────┘                     │
│  [ SEE THE FOUR SITES → ]  [ HOW WE FIND TARGETS → ]          ┆ ●    │
│                                                LONDON · ASTANA      │
└──────────────────────────────────────────────────────────────────────┘

BEATS 1 to 4 (the same stage; a night letterbox band rises from below)
┌──────────────────────────────────────────────────────────────────────┐
│ 76.80°E        76.85°E        76.90°E        76.95°E        77.00°E   │
│ ┌──────────────────────────────────────────────────────────────────┐ │
│ │  sheet → satellite → ghost + outline → zoom to target            │ │ ≈ 72vh
│ │                                  [Placeholder sheet, not Sayak…] │ │
│ └──────────────────────────────────────────────────────────────────┘ │
│▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓ night band ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓│
│        Mapped by Soviet geologists. Filed away for decades.          │ caption
└──────────────────────────────────────────────────────────────────────┘
```

**Beat script** (progress *p* of the pin; each caption fades in with the copper head, holds, and fades out letter by
letter, with film-only gaps between):

| *p* | Beat | Picture | Words (all approved or under review in `CONTENT.md`) |
| --- | --- | --- | --- |
| 0 to 0.04 | 0 · Land | Full-bleed valley, sky and land layers; h1 in navy in the sky; the descriptor on a night chip; the two actions; a copper scroll bead | h1, descriptor, the two actions, LONDON · ASTANA |
| 0.04 to 0.14 | 0 → 1 | The h1 **sinks behind the ridge** (`yPercent 0 → 60` under the land layer); the chip and actions fade by 0.08; the sky dims 15% | – |
| 0.12 to 0.20 | Cut | The night band rises from the bottom (to 28vh); a **copper survey line travels upward** across the image, and below it the landscape gives way to the survey sheet: the record lies under the land. The graticule ticks draw along the frame | – |
| 0.20 to 0.38 | 1 · Archive | The sheet, square, registration ticks, the coordinates in the margins | "Mapped by Soviet geologists. Filed away for decades." and the placeholder tag |
| 0.38 to 0.46 | Cut | The copper scan line sweeps **downward**: archive above becomes satellite (today's wipe) | – |
| 0.46 to 0.60 | 2 · Satellite | Sentinel-2 with the hillshade | "Sentinel-2, 29 August 2026, at ten metres a pixel." |
| 0.60 to 0.78 | 3 · Read again | The archive returns as a 25% ghost; the anomaly outline **draws** (`stroke-dashoffset`) | "Same ground, read again with satellite, geophysics and AI." |
| 0.78 to 0.92 | 4 · Target | A 1.0 → 1.35 zoom to the target box; the label slides in | "Sayak · Skarn Au–Cu–Mo · Target zone" and the link **See all four licences →** |
| 0.92 to 1.0 | Exit | The stage sinks (`yPercent 0 → 30`) as About's horizon edge rises over it | – |

- **Phone:** the same script over 340vh, with the portrait crops already on disk (`archive-tall-900`,
  `satellite-tall-900`; the hero photo is centre-cropped). The image is about 62vh, the band 38vh, captions 28 to
  32 px. Coordinates move to the band's top edge.
- **Reduced motion:** no pin. Beat 0 is a normal hero; then the four beats are four stills with their captions,
  cross-fading at fixed scroll thresholds (today's archives behaviour). **No JS:** beat 0, then the stills side by side
  (today's no-JS layout).
- **Credits:** the Copernicus credit line stays directly under the stage (`p.fa-credit`), as the licence note asks.
- **What it improves:**
  - The page opens on AREMCA's method, *shown*.
  - The first screen still says what and where (Terminal's blank first screen is fixed).
  - Hero and About stop being two unrelated scenes.
  - The h1 sinking behind the ridge (the cycle-9 idea the owner liked) gets its purpose: the story goes under the
    land.
  - About 1.5 screens shorter than hero plus About today.

### 5.2 About (`#about`): the statement on the survey grid

```text
┌──────────────────────────────────────────────────────────────────────┐
│ ·  ·  ·  ·  ·  ·  ·  ·  ·  ·  ·  ·  ·  ·  ·  ·  ·  (survey grid)      │
│                             About us                                  │
│                         What AREMCA does                              │
│      AREMCA pairs a proprietary AI platform, built on Soviet-era     │
│      archives and modern remote sensing, with seven years of         │
│      in-country expertise.                                            │
│                     AFZAL AMIN · FOUNDER & CEO                        │
└──────────────────────────────────────────────────────────────────────┘
```

- **Look:**
  - The horizon edge sits on top, white rising over the Descent stage.
  - Centred eyebrow and title, then the statement as a lead, centred, 8 columns wide.
  - Under it, the signature in mono 11 px ("Afzal Amin", "Founder & CEO", the existing strings).
  - Behind everything, the **survey grid**: 2 px station dots on a 72 px lattice, 1 px connectors at low opacity, a
    slow-drifting anomaly that warms the stations under it towards copper, and every few seconds a short flight-line
    comet running along one grid row.
- **Behaviour:**
  - The statement is **swept by the write head** (scrubbed from the section's top at 75% of the viewport to its centre
    at 40%), **word by word**: words go ink-2 → copper → ink. It keeps the existing `.fill .w` markup, so the
    readable-before-fill test stands. Long text sweeps by word; short display lines (beat captions, "Let's talk.") sweep
    by letter.
  - The content drifts upward ±12% of its spare height.
- **Phone:** the lead is 26 px, the grid spacing 48 px, one comet at a time.
- **Reduced motion:** the text is fully inked; one static frame of the grid.
- **What it improves:** one sentence carries the company and gets the page's full attention; the survey grid brings
  back AREMCA's original survey-line signature as atmosphere. The statement is readable before it fills (existing
  test, ink-2 at 7.8:1).

### 5.3 Platform (`#platform`): the sticky steps

```text
┌──────────────────────────────────────────────────────────────────────┐
│                           Our platform                                │
│                    From archive to drill target.                      │
│                                                                       │
│  01/03 ⟲                         ┌─────────────────────────────────┐  │
│  01  READ                        │                                 │  │
│  Soviet state archives          ▶│    sticky media panel           │  │
│  50 million pages of geological  │    (sheet → magnetics →         │  │
│  surveys and confirmed           │     interface)                  │  │
│  occurrences, read in the        │                                 │  │
│  original Russian.               └─────────────────────────────────┘  │
│  02  COMBINE   (ink-2 until reached)                                  │
│  03  CHOOSE                                                           │
└──────────────────────────────────────────────────────────────────────┘
```

- **Look:**
  - A centred title, then a split: text in columns 1 to 5, media in columns 6 to 12.
  - The media panel is **sticky** (top = header + 24 px, height 68vh), 18 px radius, holding the three existing
    images: `platform-archive-detail`, `platform-magnetics`, `platform-interface`.
  - A **copper survey tick** sits on the panel's left edge; an odometer **01/03** in mono sits above the steps.
  - Each step is about 52vh tall: a mono index and verb ("01 READ"), the h3, the body.
- **Behaviour:**
  - As the reading line (45% of the viewport) enters a step, that step becomes active.
  - Its text is swept by the write head; the panel's image changes with a **clip-path wipe upward** (0.9 s expo-out);
    the tick slides to the step's vertical position (1 s expo-out); the odometer rolls.
  - Abbreviations keep their `title` expansions (existing test).
- **Phone:** the media sits on top, 56vh. The three steps become a horizontal scroll-snap row with prev/next square
  buttons (40 px, mono arrows). The tick runs along the panel's bottom edge and the index reads 01 02 03.
- **Reduced motion:** no sticky. Each step shows its own image above its text, inked, with no wipe.
- **What it improves:** the method becomes a guided sequence where each claim is paired with its evidence picture,
  replacing today's horizontal strip, which scrolls sideways under a vertical gesture.

### 5.4 Funnel (`#traction`): 174 → 19 → 4

- **Look:** the horizon edge (night rising over white) opens the night chapter. The title "A disciplined, data-driven
  funnel." sits left on Inter Tight's h2 scale. The existing dot field fills the right (`js/funnel.js`, unchanged),
  with its three figure rows restyled to the new tokens (Martian Mono figures, Inter Tight labels, copper key on the
  active row).
- **Behaviour:** unchanged logic: 174 dots light, 19 ring, 4 lift out in copper and are named. The figures roll up.
  The marquee band is removed.
- **Rule:** never pre-translate `.fz-step` downward in a reveal (the funnel reads list overflow to decide whether it
  fits; see the project memory). Use opacity or a rotation hinged on the bottom edge.
- **Phone, reduced motion, no JS:** unchanged from today.
- **What it improves:** the funnel is entered through the horizon edge instead of a hard cut, and reads in the same
  type system as everything else.

### 5.5 Licences (`#licences`): the map stays, the frame changes

- **Look:**
  - Heading and note as today, centred.
  - The terrain map stays full width (`js/licences.js`, `js/terrain.js`, unchanged), framed as a document (square,
    coordinates and ticks).
  - The licence list below or beside it, as today, restyled to the type tokens: names in Inter Tight 22 px, metals in
    words at body size, descriptors in mono, a copper marker on the selected row, hairline separators.
- **Behaviour:** as today: selecting a licence flies the map and sets `aria-pressed`. The Metal Explorer links stay.
- **What it improves:** consistency with the new type and accent only. The owner has twice asked that this section
  stay as it is.

### 5.6 Services (`#services`): four columns that open

```text
┌──────────────┬──────────────┬────────────────────┬──────────────┐
│ 01           │ 02           │ 03                 │ 04           │
│ Vast         │ Data-Driven  │ Local              │ Exploration  │
│ Resources    │ Targeting    │ Relationships      │ Expertise    │
│ Tier-1 …     │ AI reads …   │ Seven years of …   │ 19 sites …   │
│              │              │ ╱╲  trace draws    │              │
└──────────────┴──────────────┴────────────────────┴──────────────┘
                       (column 03 hovered or focused)
```

- **Look:** a horizon edge (white rising over night); a centred title; four columns separated by lattice hairlines,
  each with a mono index, an h3, its sentence (always visible) and its existing profile trace at the foot.
- **Behaviour:** hover or keyboard focus widens a column (flex 1 → 1.4, 0.7 s expo-out) and draws its trace
  (`stroke-dashoffset`, 0.9 s). The columns enter with a 100 ms cascade (opacity and `scale .97 → 1`).
- **Phone:** a scroll-snap row of 84vw cards with a mono index row (01 to 04) that tracks the visible card.
- **Reduced motion:** no widening; traces drawn; no cascade.
- **What it improves:** the four claims read as one scannable row in one screen; the interaction adds rhythm without
  hiding text (Terminal's carousel weakness).

### 5.7 Management (`#management`): the board on the lattice

- **Look:** a centred eyebrow and title. Below, the three executives on the **survey-station lattice**: hairline cells
  with small crosshairs at the corners. Portraits, then name (h3), role, bio. The advisory board is a wide row (portrait
  plus text). The black-and-white to colour hover stays (D21).
- **Behaviour:** the cells cascade in (100 ms stagger); portrait colour crossfade 0.6 s.
- **Phone:** one column; the crosshairs stay at the cell corners.
- **What it improves:** an orderly, instrument-like board that matches the About grid; a minimal change to a section the
  owner wants kept.

### 5.8 Contact (`#contact`): the close

- **Look:**
  - Brand Navy ground. The horizon edge (navy rising), then "Contact us" (eyebrow) and **"Let's talk."** at
    `clamp(72px, 11vw, 176px)`, swept by the write head (paper-2 → copper-hi → paper).
  - Under it, the email as a large link (`hq@aremca.net →`) and **COPY EMAIL**, both wipe buttons.
  - Then the info row (Company / London / Astana / Email) with mono labels, the quiet outlined wordmark, and the footer
    (logo, credits, © 2026 AREMCA).
- **Behaviour:** copying shows the existing live-region status. The wipe button responds on hover and focus.
- **What it improves:** a confident, cinematic close mirroring the opening; one obvious action.

## 6. Global behaviour

| System | Spec |
| --- | --- |
| Smooth scroll | Lenis (vendored), lerp 0.1, off under reduced motion |
| Section title entrance | SplitText lines rise `yPercent 40 → 0` with opacity, 1 s expo-out, 80 ms per line, once |
| Write head | Four places only: hero captions and "Let's talk." (by letter); the About statement and Platform step text (by word) |
| Buttons | Wipe fill, 0.7 s expo-out, label colour 0.3 s; focus shows the same state plus the focus ring |
| Focus ring | 2 px solid, 3 px offset: navy on light, copper-hi on night |
| Links in text | 1 px underline at 0.12em offset; on hover it redraws left to right (0.5 s) |
| Hover | Only inside `(hover:hover) and (pointer:fine)`, as Terminal does |

## 7. Accessibility and comprehension

- **Contrast:** every resting text colour meets AA (table §2.1). The write head's copper is transient and only at
  ≥ 26 px.
- **Comprehension path for non-geologists:**
  1. A landscape;
  2. "Mapped by Soviet geologists";
  3. "Sentinel-2… ten metres a pixel";
  4. "Same ground, read again…";
  5. the outlined target, "See all four licences".
  
  Then: the verbs Read · Combine · Choose, "A licence is government permission to explore an area", the metals in words
  with Metal Explorer links, and the abbreviations expanded. No step needs geology.
- **Keyboard:** Platform prev/next and Services columns are focusable; the Descent is scrollable by keyboard (Space,
  Page Down) because it is a native-scroll pin; the skip link targets `#about`.
- **Reduced motion:** honoured everywhere (Terminal does not do this).
- **Zoom:** 200% reflow without horizontal scroll; pins fall back to static stacks below 600 px of window height.

## 8. Before and after, in one table

| Area | Today (2026-11-04) | After |
| --- | --- | --- |
| First screen | Dark ground, headline left, photograph in a plate, dust and arcs | Full-bleed valley, headline in the sky behind the ridge, descriptor and actions |
| Opening scroll | Hero ends; About intro; a separate pinned archive stage | One continuous Descent from the landscape to the target |
| Section changes | Hard light/dark cuts | Horizon edges from real terrain |
| Platform | Pinned horizontal strip of three columns | Sticky steps with a tracking copper tick |
| Type | Inter Tight + Geologica + Martian Mono, several weights | Inter Tight 400 (450 for small titles) + Martian Mono |
| Accent | Copper on maps only | Copper as the page's single cursor colour |
| Header | Full-width bar | Floating glass capsule with one CTA |
| Extras | Preloader, marquee, pointer ring, magnetic buttons | Removed |
| Length at 1440 | 16.5 screens | ≈ 14.6 screens |

## 9. Owner decisions (each has a default, so the build can proceed)

| # | Decision | Default |
| --- | --- | --- |
| T-1 | Move the About archive sequence into the hero as the Descent | **Yes** |
| T-2 | Inter Tight and Martian Mono only on the company page; drop Geologica | **Yes** (the font lab question closes) |
| T-3 | Remove the preloader, dust, arcs, marquee, pointer ring and magnetic buttons | **Yes** |
| T-4 | Horizon edges from Copernicus DEM transects at Sayak (decorative, aria-hidden, same licence as the existing hillshade) | **Yes** |
| T-5 | The scroll cue without words | **Yes** |

Still open from earlier cycles (unchanged by this plan):

- The real Sayak survey sheet (the placeholder tag stays until it arrives).
- D8 (NASA imagery on the licences map).
- R1 (the hero headline wording).
- R2 (marker names).
