# 01 · Reference analysis: terminal-industries.com

Inspected 2026-11-05, home page only (`https://terminal-industries.com/`), public, no login. Every finding is labelled:

- **[O] observed** in the browser captures, the served HTML, CSS or JavaScript;
- **[I] inferred** from the code or the pictures, likely but not proven;
- **[N] not observed**: I could not check it.

Nothing here is an instruction to copy Terminal's brand, artwork, footage, fonts or copy. Section 02 says what AREMCA
borrows as a technique and what it rejects.

## 0. How the evidence was gathered

| Step | What | Result |
| --- | --- | --- |
| Static fetch | `curl` of the HTML (553 KB, server-rendered), its 13 CSS files and 51 JS chunks, saved in the session scratchpad | Framework, design tokens, fonts, breakpoints, easing curves and the source of the main scroll components |
| Code reading | The components that make the page feel cinematic: `VideoCarousel` (hero), `VideoSequence` (frame player and worker), `BackgroundCanvas`, `NotchSection`, `FeaturesSteps`, `SectionIntroduction`, `PaddedCounter` (odometer), the header CTA styles | Exact scroll triggers, easing, timing and the frame-loading strategy (§4) |
| Browser | Playwright 1.61.1, one headless Chromium with the GPU off, trackers blocked, a CPU watchdog, one page at a time. The site draws only 2D canvas (no WebGL), so nothing fell back to software GL | 25 desktop frames (1440×900), 28 mobile frames (390×844 at 2×), 3 reduced-motion frames, hover and menu states, computed type for every text role, the hero's letter-by-letter timeline sampled at 21 scroll positions |
| Credits | Web search | Design credited to **Propagande** ([DesignRush](https://www.designrush.com/best-designs/websites/terminal-industries-website-design)); built by **REJOUICE** (footer credit "Made by rejouice" [O]; a 2026 Webby nominee, Best User Experience, [Webby](https://winners.webbyawards.com/2026/websites-and-mobile-sites/features-design/best-user-experience/372393/terminal-industries)) |

Contact sheets are in `captures/` (internal reference only; do not publish them or reuse them as assets):

- `ti-desk-sheet-01…08.jpg`: the desktop scroll, top to bottom, plus hover and menu states;
- `ti-mob-sheet-01…08.jpg` and `ti-mob-menu.jpg`: the phone scroll and the drawer menu;
- `ti-rm-sheet-01.jpg`: the reduced-motion run;
- `aremca-before-*.jpg`: the current AREMCA page, for comparison.

[N] What I could not check: real Safari and iOS behaviour, real-device frame rates, scroll feel under a trackpad (headless
scrolls by jumps), the other pages of the site, and the hover states of every card.

## 1. Stack and architecture

| Item | Finding |
| --- | --- |
| Framework | Nuxt (Vue 3) with server rendering, Storyblok CMS, Tailwind 3.4 utilities alongside scoped component CSS [O] |
| Motion | GSAP with ScrollTrigger, SplitText, Flip and CustomEase; Lenis smooth scroll (`html.lenis`) [O]. Lenis options were not inspected [N] |
| 3D | None in the browser. The "3D" is **pre-rendered CGI**: a 410-frame WebP sequence for the hero (409 for phones) and four MP4 loops for the benefit steps [O] |
| Canvas | 2D only (`getContext("2d")`, five calls) [O]: the hero frame player and a decorative grid background used by some sections |
| Fonts | **Suisse Intl** (400, 450, 500, 600; commercial) and **Geist Mono** (400, 600, 700) [O], self-hosted, two preloaded |
| Weight | 553 KB of HTML, about 1.1 MB of JS across 51 preloaded chunks, plus Contentsquare, Apollo, Google Tag Manager and a Salespeak chat widget [O]. Heavy for a marketing page; the polish does not come from the payload |

## 2. Global system

### 2.1 Grid and spacing [O]

- Desktop: **12 columns**. Margin `min(3.646vw, 93.33px)` and gutter `min(1.042vw, 26.67px)`: 52.5 px and 15 px at
  1440, 70 px and 20 px at 1920, capped at 93 px and 27 px from 2560. The design was drawn on a 1920 artboard: 70 px
  margin and 20 px gutter.
- Phones: **2 columns**, margin `5.128vw` (20 px at 390), gutter `2.564vw` (10 px).
- Breakpoints: 768, 1024 and 1280 (min-width), and `(hover:hover) and (pointer:fine)` for every hover effect, so touch
  devices never get sticky hovers.
- Section padding: 120 px top and 90 px bottom on desktop, 90 and 60 on phones (`--pt-xl`, `--pb-lg`). Inside the
  sections the rhythm is generous and even: about 40 px between an eyebrow and its title, and 60 to 120 px between the
  title and the content.
- Section titles are centred on most chapters. The content under them sits on the grid: cards, columns, a sticky
  split.

### 2.2 Typography [O]

One family does all the speaking. Every heading is **Suisse Intl at weight 400**. Hierarchy comes from size and colour,
never from weight. A mono face labels things.

| Role | Desktop (1440) | Phone (390) | Notes |
| --- | --- | --- | --- |
| Hero sequence lines | 82.5 px / 0.95, tracking −1.47 px (−0.018em), white | 58 px / 0.95 | Centred, about 900 px measure (9 columns) |
| Section title (`title-si`) | 70 px / 1.0, tracking −3.6 px (−0.051em), dark green | 40 px / 1.0, −1.2 px | Centred, 900 to 970 px measure |
| Large sub-title (`title-h3`) | 46 px / 1.2, −0.46 px | 46 px | "One Modular Platform…" |
| Panel title (`title-h2`) | 38 to 48 px | 26 to 40 px | Calculator and contact headings |
| Card title | 22.5 px / 1.46, −0.4 px | 24 px | Product cards |
| Quote | 34.5 px / 0.96, white | 32 px / 1.2 | Testimonial |
| Body (`body-4`) | 18 px / 1.4, **+0.36 px (+0.02em)**, dark green at 70% opacity | 18 px | Positive tracking on body, negative on display |
| Eyebrow (`label-5`) | 20 px / 0.95, #C2C2C2, sentence case | 17 px | "Why Terminal", "Platform", "Built by the Industry" |
| Mono label (`label-3`) | Geist Mono 13 px, weight 400 to 600, uppercase, +2.34 px (0.18em), #7F7F7F | same | Card eyebrows "01 FAST START", tabs |
| Mono button | Geist Mono 11 px, weight 600, uppercase, +1.5 to 1.98 px (0.14 to 0.18em) | same | Every button and footer column label |

What it achieves: the page reads as **one calm voice**. The negative display tracking makes 70 px lines feel dense and
engineered; the positive body tracking and 70% ink keep long text airy. Mono appears only where something is a
control, an index or a category, so it works as a signal.

### 2.3 Colour [O]

| Token | Hex | Use |
| --- | --- | --- |
| White | #FFFFFF | Main ground (about 70% of the page) |
| Dark green | #052424 | Ink on light, and the dark ground: calculator result, form card, footer |
| Lime | #ABFF02 | The one accent: primary CTA fill, the "write head" of every text reveal, list bullets, the footer logo mark, the second layer of underlines |
| Orange | #FB6B3C | Tiny computer-vision labels inside the footage |
| Dirty white | #F0F0F0 | Card surfaces and inactive buttons |
| Greys | #DDD (unrevealed letters), #C2C2C2 (eyebrows), #7F7F7F (mono labels), #454742 | Secondary text and states |
| Near-black | #020202 | Behind the hero film |

The rule is plain: white ground, one dark colour that is both ink and the dark ground, and **one electric accent spent
only on motion and action**. Lime never sits as a large flat area except the primary button.

Contrast problems [O, computed]: eyebrows #C2C2C2 on white are **1.8:1**, mono labels #7F7F7F are **4.0:1** at 13 px,
and unrevealed letters #DDD are **1.4:1**. All three fail WCAG AA. AREMCA must not copy these values (§8).

### 2.4 Shape [O]

- Radii: 8 px on buttons, about 16 to 20 px on cards and media panels, 8 px on images inside cards.
- **The notch** (`NotchSection`, `NotchClip`): a tab-shaped cut on a section's top or bottom edge, 65% of the width,
  20 px corner radius, offset 40 px on desktop and 20 px on phones. Its offset is **scrubbed by scroll** from −1 to +1
  as the boundary passes through the viewport, so the tab grows from the edge as you scroll. It appears where the hero
  meets the logo wall, around the testimonial photo, on the calculator's dark card (left edge) and at the top of the
  footer. It echoes the chamfered corners of the "T" logo. [I] It is the page's signature silhouette.
- **The travelling notch** in the benefit steps: the sticky media panel has a notch on its left edge whose vertical
  position follows the active step (`position = lerp(0.3, 0.7, progress)`). On phones the notch moves to the bottom
  edge and slides horizontally with the swipe position [O].
- Hairline lattices with small **+ crosshairs** at the intersections behind the logo walls [O]: the grid made visible.

### 2.5 Header [O]

- A **floating capsule**, fixed 46 px from the top on desktop and 25 px on phones, centred, about 938 px wide and 78 px
  tall at 1440. Translucent grey glass with a backdrop blur: content blurs as it passes underneath. It never hides on
  scroll and never changes colour.
- Left to right: logo; four dropdown triggers (System, Markets, Featured, Resources) and About in Suisse 14 px, weight
  450, +0.42 px tracking; three CTAs ranked by fill colour: **lime** "Explore product", **white** "Request demo",
  **light grey** "Contact us", each in Geist Mono 11 px uppercase, two lines when the label is two words.
- Dropdowns open as a **mega panel inside the same glass**: a list on the left, each row with a chevron, the first row
  highlighted; a description with a lime "Read more" link on the right. The active trigger turns lime with a small
  lime dot under it.
- CTA hover: a dark-green panel **wipes up from the bottom** (`translate3d(0,100%,0) → 0`, 0.7 s,
  `cubic-bezier(.19,1,.22,1)`) while the label turns lime (0.3 s). A 1 px underline inside the label draws from the
  right.
- Phones: the capsule holds only the logo and a two-bar burger. The menu is a **right-hand glass drawer** of the full
  height: five rows at 16 px with chevrons, **drill-down** sub-menus with a back arrow and title, and the three CTAs
  stacked at the bottom, full width. Menu letters fade in one by one (`.mobile-menu-items .--char`).

## 3. Motion system [O]

| Ingredient | Value |
| --- | --- |
| Main ease | `cubic-bezier(.19,1,.22,1)` (expo-out), 11 uses: 1 s for scale, rotate and translate; 0.7 s for button fills |
| Quick ease | `cubic-bezier(.39,.575,.565,1)` (sine-out), 0.2 to 0.3 s for colour and opacity |
| Cascade | Card groups enter with `scale` over 1 s at delays of 0.2, 0.3, 0.35 and 0.45 s |
| Scroll | Lenis smooth scroll; nearly every scene is **scrubbed** (tied to the scroll position) rather than timed |
| Parallax | Section content drifts ±25% of its spare height across the section's pass (`SectionIntroduction`); the hero wrapper sinks `yPercent 0 → 50` as it leaves |
| Letter reveal, the "write head" | SplitText splits words into characters. A character turns on with a 0.5 s keyframe **#DDD → lime at 30% → dark green**, staggered 14 ms per character. Across a paragraph a lime band seems to travel through the text like a cursor |
| Underlines | Two layers under a keyword: dark green over lime, `scaleX` from 0 to 1 as the reveal passes the word |
| Odometer | `PaddedCounter`: digit columns roll to the active index (01/04) with 1 s expo-out |
| Snap | One pinned section snaps to whole items (`snap: round(progress·n)/n`) |
| Scroll cue | Desktop: "Scroll to explore" follows the pointer with damping, and its letters shimmer grey to white in a loop; it fades letter by letter over the first 500 px of scroll. Phones: a short vertical line with a lime bead sliding down in a loop, above a mono "SCROLL TO EXPLORE" |
| Reduced motion | One `prefers-reduced-motion` query in the CSS. The scrubbed hero and the letter reveals **still run** (see `ti-rm-sheet-01.jpg`) |

What it achieves: because almost everything is scrubbed, the visitor's own hand drives the film. Nothing plays at
them; scrolling back rewinds. Fills and cascades all share one expo-out curve, so even unrelated parts feel made by one
hand.

## 4. Section by section

Heights at 1440×900. The page is **15,766 px = 17.5 screens** on desktop and **17,237 px = 20.4 screens** at 390×844.

### 4.1 Hero film: `video-carousel`, 0 to 2,700 px (3 screens) [O]

**Look.** A full-bleed, sticky canvas plays a pre-rendered CGI film as you scroll:

1. A white semi-truck in silhouette at dusk on an empty plain, warm peach sky, a black foreground (frame 0, shown at
   load with no text);
2. the truck pulls into a yard of containers and a warehouse at blue hour;
3. the yard dissolves into a **wireframe and point-cloud digital twin**, with floating particles;
4. abstract light ribbons, like data streams, in dark blue-grey;
5. a dark **lattice of square cells** with faint glows, the "system".

Over it, three centred white statements in sequence: "We have reinvented the future of logistics through the yard."
/ "AI-native technology that turns the space between your gate and your dock…" / "…into one connected, automated
system."

**Behaviour.**

- The section is 300vh; a `ScrollTrigger` maps `top top → bottom bottom` to a progress of 0 to 1 that picks the frame.
- Each statement owns a third of the progress. Within its third, letters fade in with `pow2.out` in lime and turn white
  once fully in, hold, then fade out with `pow2.in`. The timeline sampled at 1440 is in the table below.
- Frames: a Web Worker fetches frame 0 first, then the other 409 **in batches of 8 every 50 ms**, as blobs. Each frame
  is drawn with `cover` fit on a 2D canvas sized to the device pixel ratio. Separate portrait frames for phones (409)
  are art-directed, not cropped.
- At the end, the hero's bottom edge carries the white notch of the next section, and the wrapper sinks
  `yPercent 0 → 50` as the logo wall slides over it.

| Scroll progress | Statement 1 (51 letters) | Statement 2 (65) | Statement 3 (33) |
| --- | --- | --- | --- |
| 0.00 to 0.05 | hidden | hidden | hidden |
| 0.10 | 7 lit, the front edge lime | – | – |
| 0.25 | 51 lit, all white | – | – |
| 0.30 | fading out (36) | – | – |
| 0.35 to 0.40 | gone (a beat of film only) | – | – |
| 0.45 to 0.60 | – | 15 → 65 lit | – |
| 0.70 | – | gone | – |
| 0.75 to 0.95 | – | – | 1 → 32 lit |
| 1.00 | – | – | fading |

**Why it works.**

1. The film is the product argument (physical → seen → abstracted → systematised), so the visitor understands the
   pitch before reading a feature.
2. The **gaps between statements** let the image breathe; text never competes with a transition.
3. The scrub gives the visitor control.
4. The warm first frame feels familiar; the abstraction arrives only once the visitor has invested a scroll.

**Weaknesses.**

1. The first screen has **no words at all**: the claim appears only after about 180 px of scroll. A visitor who does
   not scroll learns nothing.
2. 410 frames are heavy.
3. Reduced motion is ignored.

### 4.2 Logo wall: "Powering the yards behind the brands you know", 641 px [O]

A centred title, then client logos in black and white on a hairline grid with + crosshairs, ten across on desktop and
two across on phones (where it becomes a tall 2,076 px block). The white section's top edge carries the notch that bit
into the hero. **Why it works:** proof straight after the promise; the lattice turns a logo dump into an orderly
instrument panel.

### 4.3 Product grid: "Fix one yard problem today. Expand on your timetable.", 1,028 px [O]

A centred title, then three light grey cards (#F0F0F0, radius about 16 px): mono eyebrow "01 FAST START", card title,
70% body, a rounded aerial photograph of a real yard, and a full-width light button in mono ("Fix now"). On phones they
stack. **Why it works:** it lets the visitor choose by their own scale (one yard, a few, a network). This part is
plainer and more SaaS-like than the rest.

### 4.4 Yard efficiency calculator, about 1,300 px [O]

- Eyebrow "Yard Efficiency Calculator", title "What's your yard costing you?".
- Left: a form of underlined fields (gates, shifts, days, spotters, check-ins, wage) and a slider (1 to 10).
- Right: a **dark-green card with a notch on its left edge** and a soft green radial glow, showing a large live total
  ("$ 641,626"), the percentage saved, a breakdown by category and a nested email form.

**Why it works:** the visitor gets a personal number; the dark card is the page's first dark "object" on white.

### 4.5 "Why Terminal": "Introducing the Terminal Yard Operating System", about 480 px, then the benefit steps, 3,101 px [O]

The intro is centred: eyebrow, title, paragraph. The benefit steps (`FeaturesSteps`) follow:

- **Left (about 4 columns):** four benefits ("Orchestrate Yard Execution", "Build System You Need", "Eliminates
  Unnecessary Labor", "Fast Payback"), each with a tiny mono index (01 to 04), a title in about 20 px medium, and a
  paragraph in about 22 px. Text you have not reached is light grey; as the scroll passes it, **each letter darkens in
  order with the lime write head** (14 ms stagger). Keywords get the two-layer underline. An odometer counter rolls to
  the active step.
- **Right (about 7 columns):** a **sticky rounded media panel** playing CGI loops shot from above: a truck at a gate on
  warm ground, then the same scene as an "x-ray" in dark wireframe with numbered bays and computer-vision labels
  ("CHECK IN: 1:54 PM", "AMERICAN FREIGHT"). The videos restart when the active step changes; images stack up as
  steps advance. The **notch on the panel's left edge slides down** to point at the active step.
- **Phones:** the list becomes a horizontal swipe row with prev/next buttons and a 01 02 03 04 index; the media sits
  above with its notch on the bottom edge, sliding horizontally.

**Why it works:** this is the page's best "explain" pattern. The reading position, the picture and the pointer all
move together, so cause and effect are visible: read "computer vision automates check-in" and see the wireframe truck
being checked in.

### 4.6 Platform: "One Modular Platform Infinite Possibilities", 1,340 px [O]

- A centred 46 px title swept by the write head (lime visible mid-sweep, "Platf**orm**").
- A paragraph, then mono **outlined tabs** (At the gate / In the yard / At the dock / Across operations; active tab
  filled light grey) and square prev/next buttons on the right.
- Below, a horizontal carousel of **expandable cards**: the active card is wide (about 890 px) over a blurred
  photograph, with an eyebrow, a two-line 46 px title in white, a paragraph and a "More" button. The next card is
  narrow and grey, showing only its title.

**Why it works:** depth on demand, with four parallel ideas in one screen height.

### 4.7 "Built by the Industry" + investor logos, about 1,200 px [O]

A centred three-line title, then investor logos (8VC, Ryder, Lineage, Prologis, NFI) in grey on the same crosshair
lattice. The same component as the logo wall, reused, which keeps the page coherent.

### 4.8 Testimonial, about 900 px [O]

A full-bleed dark photograph (a truck on a snowy forest road at dusk) with **notches top and bottom**. A centred
34.5 px white quote, then name, role and company stacked, the role in a faint tone. **Why it works:** a cinematic pause;
the photo returns to the warm, real register of frame 0.

### 4.9 Contact, about 1,300 px [O]

- The title "Contact us and we will be in touch same day, your way" is swept by the write head (grey → lime → dark).
- A short intro, three bullets with **lime dots and a lime left rule**, and a "Trusted by those in the know" logo row.
- On the right, a **dark-green form card** with underlined fields and a soft shadow.

### 4.10 FAQ, 787 px [O]

- Left: "FAQs" title and intro.
- Right: mono outlined tabs (Core technology / Value / Implementation / Site operations) and accordion rows with thin +
  icons, separated by faint lime-tinted hairlines.

### 4.11 Footer, about 1,100 px [O]

- A dark-green ground with **the notch on its top edge** and a faint curved line drawn across it (`PathBackground`).
- A centred closing line in 70 px, "The yard of the future starts today.", and a dark translucent mono CTA, "Take
  charge of your yard".
- Then a grid: logo (lime mark), Gartner badge, two link columns with mono labels (Technology, Company), "Reach us",
  social icons, the copyright line and "Made by rejouice".

## 5. Mobile experience [O]

- The **same film**, with portrait frames composed for the phone: the truck fills the height. Lines are 58 px,
  centred, 351 px measure.
- The scroll cue is the line-and-bead indicator with "SCROLL TO EXPLORE".
- Every centred title stays centred at 40 px. Cards stack full width with a 20 px margin. The logo wall is two columns
  (tall). The calculator stacks with the dark card below, its notch now on the top edge.
- Benefit steps: a horizontal swipe with prev/next buttons and the notch on the bottom edge; platform tabs scroll
  sideways.
- The header capsule is 25 px from the top and holds the logo and burger; the right-hand glass drawer has drill-down
  menus and stacked CTAs.
- Weakness: 20.4 screens is long, and the logo wall alone is 2.5 screens.

## 6. What makes it feel polished, cinematic and modern

1. **One film carries the thesis.** The opening is a story, not a banner. Everything after explains a part of it.
2. **One signature shape (the notch) repeats with variation**: on section edges, on the dark card, on the sticky panel
   (where it points). Repetition with purpose turns a quirk into an identity.
3. **One family at one weight.** Hierarchy from size and colour gives the typography a quiet confidence that heavy
   weights cannot.
4. **One accent, spent only on motion and action.** Lime marks where your attention is (the write head, the active
   tab, the primary CTA), so colour itself becomes the cursor.
5. **Everything is scrubbed.** The visitor drives; there are no auto-playing intros to wait through, and no preloader.
6. **One easing family.** Expo-out on everything that moves, sine-out on everything that changes colour.
7. **Whitespace as structure.** 120/90 px section padding, centred titles, about 900 px measures. Density only inside
   tools (calculator, form).
8. **Dark objects on a light page.** The dark-green card, the form, the testimonial and the footer are placed like
   heavy objects on white, which gives depth without shadows.
9. **Glass header as a fixed instrument.** It never jumps, never hides, always offers the three actions.
10. **Mobile is art-directed** (its own frames), not shrunk.

## 7. Weaknesses not to copy

1. **No message on the first screen.** The claim arrives only after scrolling (AREMCA's own test requires the first
   screen to say what and where).
2. **Reduced motion ignored.** The scrubbed film and letter reveals still animate.
3. **Contrast failures**: eyebrows 1.8:1, mono labels 4.0:1, unrevealed text 1.4:1. Unrevealed text is unreadable for
   anyone who reads ahead of the scroll.
4. **Weight**: 410 frames, 1.1 MB of JS, four trackers and a chat widget.
5. **Generic middle**: the product cards, calculator, FAQ and form are competent SaaS patterns; the award-level craft
   is concentrated in the hero, the notch system, the benefit steps, the reveals and the header.
6. **Length on phones**: 20 screens, with logo grids taking 2.5 of them.
7. Hidden content in the expandable platform carousel (inactive cards show only titles).
