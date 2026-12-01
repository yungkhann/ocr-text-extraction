# Reference Study — Tabigat Redesign

Research date: 2026-10-06. Method: raw HTML, CSS and JS fetched with `curl` (desktop Chrome UA) and grepped. Case-study images were downloaded and inspected visually. No browser screenshots were taken, so scroll and hover behaviour is reconstructed from code. All three reference sites (and FFC's live site) returned HTTP 200. Nothing was blocked.

Labels:
- **VERIFIED**: the value appears verbatim in a source file. The source key is in brackets; see [Sources](#sources).
- **OBSERVED**: seen in an image or in rendered page text, not in code.
- **INFERRED**: my interpretation of code or images.

---

## Summary

- **Future Forest Company (visual):** a very small palette works. One deep "ground" green (`#283821`), one warm neutral (`#F2EFE6`) and one hot accent (`#E67337`), set against large, light-weight grotesque type (Neue Haas Unica, 300 by default) over naturally graded landscape photography [S2][S5][S6]. A topographic-contour line motif ties brand to land [S3][S4]. Tabigat should take the method: one land-derived ground, one neutral, one rare accent, light large type.
- **FFC, do not copy:** the rounded panels (`rounded-lg`/`rounded-2xl`), pill buttons, three-colour audience tiles, the sky-blue/spring-green accents and the e-commerce card patterns [S3][S5]. Together they read as a friendly UK DTC brand, not a national atlas.
- **Conservation Northwest (IA):** everything hangs off three verb-led pillars (Protect / Connect / Restore → Wildlands / Habitat / Wildlife). Each pillar page repeats one template: hero → approach → programme groups (h5 + sub-project links) → monitoring → latest news filtered to the pillar [S8][S9]. Places are shown as a numbered static relief map tied to a short region list [S9][S10].
- **CNW, do not copy:** donation-first chrome ("Donate" in nav plus a hero CTA [S8]), testimonial carousels, and skipped heading levels (h2 → h5/h6 [S9]).
- **Conservation International (motion):** motion is built from Framer Motion (`motion` for React), CSS keyframes and IntersectionObserver. There is **no GSAP, Lenis, Locomotive, AOS or Swiper** [S13]. The signature moves are cheap:
  - a sticky 100vh hero that later content slides over (a curtain, not real parallax) [S12]
  - a 0.45 s opacity cross-fade between hero backgrounds [S12]
  - staggered entrances with `cubic-bezier(.22,1,.36,1)` [S12]
  - a scroll-linked spring offset on foreground images, `stiffness:250, damping:30` [S13]
- **CI, do not copy:** autoplay Mux background video in the hero [S12][S13], the infinite heartbeat/ripple donate button [S12], the 15 s marquee [S12], and the Framer Motion default `reducedMotion:"never"` [S13]. Some CSS animations do honour `prefers-reduced-motion` [S12], but JS spring transforms are not shown to.
- **For Tabigat:** no reference handles a functional map. All their "maps" are pictures [S3][S10]. Motion belongs in the editorial layer and stops at the map's edge.

---

## Future Forest Company — visual direction

The Giant Peach page is an agency case study. Its own chrome uses the agency's font **Mabry** (`@font-face{font-family:Mabry;…font-weight:400…}`, 500) [S7]. That is Giant Peach branding and is **not** part of the FFC identity. FFC's actual identity values below come from the case-study images [S2][S3] and from FFC's live site, which uses the same system [S4][S5][S6].

### Brand rationale (VERIFIED, case-study text [S1])
- "we gave it a refresh… rather than a full overhaul"; "We introduced new colours including a vibrant orange, brought in new fonts and reworked an existing brandmark to make it more suited to digital platforms."
- Workshop-led: "an immersive brand workshop… to extract the brand essence and purpose".
- The site serves several audiences ("individuals… organisations… landowners and residents near forests"). The design expresses this as three audience entry tiles: "I'm a Business / I'm an Individual / I'm a Landowner" (OBSERVED, `Brand-Type.jpg` [S3]).

### Logo (OBSERVED, `Brand-Overview.jpg` [S2])
- A circular mark containing two line-drawn trees on a hand/landform, plus the wordmark "Future Forest" with "COMPANY" set small, widely tracked and uppercase underneath.
- Board note, verbatim: "Exploring use of existing typeface 'Mark Pro' and use of new website typeface 'Neue Haas Unica' within the word-mark. Experimenting with… stacked text, linear text, increased tracking, combined font weights, text on circular paths."

### Palette (VERIFIED twice: brand board [S2] and live CSS [S5])

| Name on brand board [S2] | Hex | Live-CSS occurrences [S5] | Role (INFERRED) |
|---|---|---|---|
| Forest Green | `#283821` | 28 | Primary ground: dark panels, CTA blocks, stats band |
| Ember Orange | `#E67337` | 28 (`.bg-orange`, `.text-orange`, `.border-orange`) | The single hot accent: primary button, prices, active slider dot |
| Beige | `#F2EFE6` | 6 (`.bg-cream`) | Warm page ground behind contour lines |
| Soft White | `#FAFAFA` | 2 | Card/page white |
| Spring Green | `#9DE670` | 8 | Secondary accent: eyebrow labels on green, next-arrow fill, "MONTHLY" tag |
| Sky Blue | `#A0E1E1` | 2 | Audience tile ("Landowner") |
| Charcoal / White | `#000000` / `#FFFFFF` | 14 / 28 | Text |

Body text is pure black: `html,body{…color:rgb(0 0 0 …);font-size:18px}` [S5]. The ratio that matters (INFERRED from [S3] screens) is roughly 70% photo plus beige/white, 20% forest green and under 5% orange.

### Typography (VERIFIED [S5][S6])
- Adobe Fonts kit `https://use.typekit.net/ino8dmh.css` loads `font-family:"neue-haas-unica"` at weights 300/400/500/600/700 [S6].
- Light is the default weight: `body *,.neue-haas-light{font-family:neue-haas-unica,sans-serif;font-style:normal;font-weight:300}` [S5]. Emphasis is only 500: `.neue-haas-med{…font-weight:500}`, `strong{font-weight:500}`.
- Fluid display scale [S5]:
  - `.text-fluid-100px{font-size:clamp(66px,6.25vw,100px);line-height:1.11111}`
  - `.text-fluid-90px{clamp(40px,5.625vw,90px)}`
  - `.text-fluid-72px{clamp(44px,4.5vw,72px);line-height:1.2}`
  - `.text-fluid-52px{clamp(32px,3.25vw,52px)}`
  - `.text-fluid-48px`, `-32px` (lh 1.16667), `-28px` (lh 1.31), `-22px`/`-20px` (lh 1.33333)
- CMS headings: h1 `clamp(38px,3.25vw,52px)` 500; h2 `clamp(28px,2vw,32px)` 500; h3 `clamp(20px,1.625vw,28px)` 500 [S5].
- Letter-spacing: one value only, `.tracking-tight{letter-spacing:-.025em}` [S5]. Case: sentence case for headlines (OBSERVED: "Restore, Connect & Thrive", "Climate Impact You Can Touch" [S3]). Uppercase with wide tracking appears only in the "COMPANY" logotype line [S2].
- **Takeaway (INFERRED):** large *light* type, not heavy, is what makes the hero headlines feel premium and calm.

### Photography (OBSERVED [S3])
- **Subjects:** open moorland and rough grassland with scattered trees under big cumulus skies (`Homepage-Header.jpg`); backlit leaves shot upward against the sky (`Brand-CTA.jpg`, `Brand-Type.jpg`); mature trunks and canopy; the team photographed in situ on a wet track (`Intro-Cover-scaled.jpg`).
- **Grade:** natural, slightly desaturated and warm. Straw-gold grasses, muted blue skies, no HDR, no teal-orange push. The team photo has lifted, faded blacks.
- **Scale:** the photo is always full-bleed behind the hero. One headline of five or six words sits centred over the image, with an approximately 2-line standfirst and two buttons. Text holds under ~15% of the hero area.
- **Crop:** wide landscape crops with a low horizon (sky ≈ 40–50%) for heroes, and tight macro or vertical crops for secondary panels. Split panels pair flat colour with a photo 50/50 (`Brand-Cover-scaled.jpg`).

### Layout and composition
- Case-study page rhythm (VERIFIED via image-request sizes in HTML [S1]): full-bleed covers at `w=1920&h=1080`, half-width portrait images at `w=942&h=1080` that alternate with text, and wide inserts at `w=1800&h=1012`. INFERRED: a 50/50 alternating split grid with a lot of air.
- Live FFC: Tailwind container max-widths 640/768/1024/1280 px, with breakpoints extending to 1536 and 2048 [S5]. Common spacing utilities: `py-16`, `lg:py-120`, `px-5`/`px-10` [S4].
- Motifs (VERIFIED filenames [S4]): `background-contours.svg`, `background-contours-green.svg`, `mobile-contours.svg`. Topographic contour lines sit at low contrast behind beige and green panels (OBSERVED [S3]).
- A dotted-grid silhouette map of Scotland with location dots, and stats set in thin dashed circles ("482k+ trees planted", "2,804 ha") (OBSERVED, `UX-Desktop-Mobile-scaled.jpg` [S3]).
- Shape language: heavy rounding. `rounded-full` appears 34× and `rounded-lg` 18× in the homepage markup [S4]. Cards have ~16 px radii and buttons are pills (OBSERVED [S3]). **This conflicts with Tabigat's "avoid excessive rounded rectangles" rule.**

---

## Conservation Northwest — IA and content presentation

### Primary navigation (VERIFIED, header markup [S8])
```
Our Work            /our-work/
  Protecting Wildlands   /our-work/wildlands/
  Connecting Habitat     /our-work/habitat/
  Restoring Wildlife     /our-work/wildlife/
News Hub            /news-hub/
  Newsletters
Get Involved        /get-involved/
  Volunteer · Events · Charitable Giving · Advocacy
About Us            /about-us/
  Our Legacy · Our Team · Contact Us Today · Careers
[Donate]            (button, ?campaign=541026)
```
There are four top-level items and one CTA. Labels are plain nouns and verbs, with no jargon.

### Homepage section order (VERIFIED, `<main>` text in order [S8])
1. **Hero:** h1 "Conservation Northwest", tagline "Protect. Connect. Restore.", Donate Now. Eight portrait photo strips sit behind it (`Cons-home-Img-1…4-354x1024.webp` plus 180 px banner variants).
2. **Newsletter capture:** "Protect Nature. Stay Informed".
3. **Mission** (eyebrow "Our mission"): one long h2 that bolds the three verbs, a paragraph naming the communities served, then "About Us".
4. **Our Work** (eyebrow "Our Work", h2 "Explore What We Do"): three h3 pillar teasers (Protecting Wildlands / Connecting Habitat / Restoring Wildlife), each about 40 words with "Learn More".
5. **Action Center:** h2 "When You Support…", then six action links (Volunteer, Events, Advocacy, News, Support, Get Involved).
6. **Latest News:** h2 "The Latest in Conservation". Three posts, each with two category tags, a date and an h3 title.
7. **Our Legacy:** h2 "37 Years of Conservation Wins". Eight attributed quotes (supporters, a USFS biologist, a former Commissioner, a Colville Tribes chairman), then "Visit Our Legacy Page".

INFERRED pattern: eyebrow label, then a sentence-length h2, then a short paragraph and one CTA. It repeats every section, so the page is easy to scan.

### Grouping large amounts of information (VERIFIED [S9])
- **Three tiers:** pillar (3) → programme (4 per pillar, h5) → project (about 4 per programme, plain links). For example, *Connecting Habitat* → **Landscape Connectivity** (Cascades to Olympics, Coast to Cascades, Connected Backbone, Cascades to Rockies), **Wildlife Crossings** (Highway 97, Interstate 5, I-90 East/Central), **Sagelands Heritage** (shrub-steppe: Virtual Fencing, Working Lands, Conservation & Clean Energy, Habitat Restoration), **Championing Connectivity**.
- **Pillar-page template:** h1 → "Our Approach" h2 with an h6 "Key focus areas:" list of three → "Our Work …" programme grid with line icons (`Cons-work-planet-earth-1.svg`, `…forest-alt-1.svg`, `…reforestation-1.svg`) → "Community Wildlife Monitoring Program" (data and volunteers) → "Latest … Updates" (news filtered to the pillar).
- **News taxonomy** works as a second, cross-cutting axis. Tags are programme or place names (Sagelands Heritage, Cascades to Olympics, Landscape Connectivity, Species Recovery, Fire, CNW Updates…). Most posts carry two or three tags [S9]. INFERRED: the same entity names are reused in nav, programme lists and news tags, which ties the site together.

### Surfacing places and maps
- `/our-work/` has h2 "Our Work Across the Northwest" and a "Key Regions Across the Northwest" list: Olympic Peninsula Lowlands, Cascade Region, Sagelands & Shrub Steppe, Northeast Washington (VERIFIED [S9]). Beside it sits a **static stylised relief map** with four translucent orange region overlays on a dark-green hillshade. Thin white leader lines run to numerals "1." to "4." that match the list (OBSERVED, `image-84-1.webp` [S10]).
- There is no interactive map anywhere on the pages fetched (VERIFIED: no map library or iframe in [S8][S9]).

### Type and colour (VERIFIED, Elementor globals [S8])
- `--font-secondary:"Bricolage Grotesque"` (700/800) for headings and `--font-primary:"Inter"` (400/500/600) for body.
- Display style: 800 weight at 98/56/48 px, `letter-spacing:-0.03em`, `line-height:0.84em`. Eyebrow: Inter 500, 16–18 px, `letter-spacing:0.1em`, `text-transform:uppercase`.
- Colours: `--e-global-color-primary:#BDD156` (lime), `-secondary:#60733F`, `-accent:#3F4E34`, `-text:#211D1E`, cream `#FAF4ED`.
- Shown for context only. CNW is the IA reference, not the visual one.

### Heading hierarchy (VERIFIED [S9])
Pillar pages jump h2 → h5 (programmes) and use an h6 as a label ("Key focus areas:"). Tabigat should not repeat this.

---

## Conservation International — motion and interaction

### Stack (VERIFIED, grep of all 26 Next.js/Turbopack chunks: 22 JS, 4 CSS [S12][S13])
- **Framer Motion / `motion` for React**: `motion.div`, `useScroll`, `useTransform`, `useSpring`, `whileInView`, `MotionConfig`, `data-framer` all present in `10cblik-i_1zn.js` / `01rkb31~xfwqa.js`.
- **Not present:** `gsap`, `ScrollTrigger`, `Lenis`/`lenis`, `locomotive`, `data-aos`, `Swiper`, `embla`, `splide`, `lottie`, `rellax` (0 hits each).
- **No smooth-scroll hijack:** no `scroll-behavior` rule and no scroll library. `scroll-snap-type:x` is used only for horizontal rails [S12].
- **Video:** Mux (`LazyMuxPlayer`, `mux-player{--media-object-fit:cover}`) for hero and card background media [S12][S13].
- **UI primitives:** Radix accordion (`accordion-down/up .25s ease-in-out`) [S12].

### Tokens (VERIFIED, CSS [S12])
```
--default-transition-duration: .15s
--default-transition-timing-function: cubic-bezier(.4, 0, .2, 1)
--ease-in-out: cubic-bezier(.4, 0, .2, 1)
--ease-out:    cubic-bezier(0, 0, .2, 1)
--hero-enter-ease: cubic-bezier(.22, 1, .36, 1)     /* ease-out-quint */
--hero-title-font-size: clamp(4rem, calc(-1.4rem + 9.6vw), 7rem)
--hero-card-enter-base-delay: .35s
--hero-card-enter-stagger:    .1s
--hero-card-enter-duration:   .75s
--hero-background-fade-duration: .45s
```
Typical UI durations: `color .35s`, `background-color .3s/.4s`, `opacity .4s, transform .4s`, `transition-duration:.8s` (one instance) [S12].

### Patterns, from code
1. **Hero entrance** (VERIFIED [S12]):
   - Title: `@keyframes heroCardsTitleEnter{0%{opacity:0;transform:translateY(1.5rem)}to{opacity:1;transform:translateY(0)}}` at `.85s var(--hero-enter-ease)`.
   - Cards: `translateY(1.25rem)` → 0, `.75s`, delay `calc(.35s + index × .1s)` through `--enter-index` 0–7.
   - Content: small distances, opacity plus translate only, a single pass.
2. **Hero background swap** (VERIFIED [S12]): hovering or selecting a pillar card ("Stabilizing our climate / Protecting our oceans / Supporting biodiversity" [S11]) cross-fades stacked background layers with `transition:opacity var(--hero-background-fade-duration) ease 0s` (0.45 s). A fixed overlay `#152d4473` (whale blue at ~45%) keeps text legible. The active card fills with `--color-ozone`; the summary fades and lifts in (`opacity .4s, transform .4s`).
3. **"Parallax" is a sticky curtain** (VERIFIED [S12][S13]): `.HomepageHeroCards…__hero{height:100vh;max-height:100vh;position:sticky}`. Every block after the hero renders inside `<div class="parallax-scroller">` (`z-index:2`, opaque `background-color`, `margin-top:15rem` at ≥75rem). Its top edge is an organic SVG (`/hero-parallax-border.svg`, aspect 1440/202), so content slides up over the pinned hero. No per-frame JS.
4. **Scroll-linked image offset** (VERIFIED [S13], `AnimatedImageContent`):
   - `useScroll({target, offset:["start end","start start"]})`
   - Foreground image `y: useTransform(p,[0,1],[120,0])`, `x: [-35,0]`, each through `useSpring({stiffness:250,damping:30,restDelta:.001})`
   - The foreground photo drifts into place over a background photo as the section enters.
   - A card variant uses `[0,1]→[0,-16]` on both axes, a 16 px "lift".
5. **Theme panels** (VERIFIED [S13]): `motion.div` opacity cross-fade, `transition:{duration:.75, ease:[.4,0,.2,1]}`, with Mux video inside.
6. **Text effects** (VERIFIED [S12]):
   - `MaskedText`: background-position fill sweep, `3s` (slow variant `5s`) ease-in-out.
   - Heading highlight: underline `scaleX(0→1)`, `.45s cubic-bezier(.22,1,.36,1)`.
7. **Hover** (VERIFIED [S12]):
   - Image zoom `group-hover:scale-105` inside `@media (hover:hover)`.
   - Secondary button "lift": `--button-lift:.5rem` and a pseudo-element translate.
   - Tertiary arrow `rotate:45deg`, applied only under `prefers-reduced-motion:no-preference`.
8. **Attention loops** (VERIFIED [S12]): sticky donate `ripplePulse 2s infinite` and `heartBeat 2s infinite` (gated to no-preference); announcement `marquee 15s linear infinite`.

### Reduced motion
- **CSS (VERIFIED [S12]):** `@media (prefers-reduced-motion:reduce)` sets hero title, cards and arrows to `opacity:1;animation:none;transform:none`; MaskedText jumps to its end state; the highlight is shown at `scaleX(1)`. This is good practice.
- **JS (VERIFIED [S13]):** the only `reducedMotion` literal is the library default `reducedMotion:"never"`. No app-level `MotionConfig reducedMotion="user"` was found, so the scroll-linked spring offsets probably ignore the OS setting (INFERRED).

### Assessment for a map product (INFERRED)
- **Restrained and reusable:** the 0.45 s background cross-fade, the one-pass 0.75–0.85 s entrance with 0.1 s stagger, ease-out-quint, the CSS-only sticky curtain, and small translate distances (16–120 px).
- **Too heavy or wrong for Tabigat:** autoplay background video, the infinite pulse/heartbeat/marquee loops, the 3–5 s text-fill sweeps, spring-driven transforms with no reduced-motion gate, and a sticky 100vh hero that would compete with a full-screen map.

---

## Transferable principles for Tabigat

1. **One ground, one neutral, one accent** (from FFC [S2][S5]). Derive them from Kazakh land instead of a UK forest:
   - ground: a deep steppe-night or Tien Shan spruce green-black, in place of `#283821`
   - neutral: a dry-grass or loess warm off-white, in place of `#F2EFE6`
   - accent: one mineral accent used under 5% of the time, such as Charyn red sandstone or saxaul/steppe-tulip ochre, in place of `#E67337`

   Keep the palette to two or three accents at most. Reserve saturated colour for map data so the brand accent never collides with protected-area category colours.
2. **Large, light type over photography** (FFC [S5]): a light (300) grotesque for display at fluid `clamp()` sizes up to ~100 px, a medium (500) weight for emphasis, and a single tight tracking value. Tabigat must also support **Kazakh and Russian Cyrillic**: Neue Haas Unica's Cyrillic coverage was not verified, so check Cyrillic glyph coverage before choosing a face.
3. **Photography brief** (FFC [S3]): wide crops with a low horizon and natural, slightly desaturated grades. Apply it to the scale of the steppe (Betpak-Dala, saiga herds as distant texture), the Tien Shan and Altai ridgelines, Charyn's layered canyon walls, the turquoise-and-ochre split of Balkhash, and the flat Caspian shore. Add close detail frames: feather grass (*Stipa*), juniper, snow-leopard pelage. Pair each wide frame with one tight one, as FFC pairs moorland with backlit leaves.
4. **Cartographic motif as identity** (FFC contours [S4]). Kazakhstan's real relief, from the Mangystau plateaus to the Tien Shan, is a legitimate motif: hillshade or contour textures at very low contrast in editorial sections. It must never appear *on* the functional map.
5. **Three-tier IA with shared entity names** (CNW [S8][S9]):
   - tier 1: domain (for example protected areas / flora and fauna / ecology and reports, aligned to the existing Tabigat functionality in `tabigat-documentation/`)
   - tier 2: category (such as reserve type or region)
   - tier 3: entity (such as an individual park or species)

   Reuse the exact entity names in nav, lists, map labels and news tags. Use the CNW section rhythm (eyebrow → one-sentence heading → short paragraph → one CTA) to keep long pages scannable.
6. **Region list ⇄ numbered map** (CNW [S10]). On the homepage, a static or lightly interactive Kazakhstan map with numbered regions or parks tied to a list gives an editorial overview, and each entry deep-links into the real map. Use oblast or ecoregion groupings (steppe, desert, mountains, wetlands, Caspian) as the "Key Regions".
7. **Motion budget** (CI [S12][S13]):
   - one-pass entrance at 0.6–0.85 s with `cubic-bezier(.22,1,.36,1)`, translate ≤ 24 px, stagger 0.08–0.1 s
   - image cross-fades around 0.45 s
   - UI state changes at 0.15–0.35 s with `cubic-bezier(.4,0,.2,1)`
   - a CSS sticky curtain for the editorial hero only
   - native IntersectionObserver plus CSS, which needs no new dependency (FFC's live theme does the same with IntersectionObserver and reduced-motion checks [S4])

   Gate every JS-driven transform behind `prefers-reduced-motion`, unlike CI's library default.
8. **Map-first exemption:** inside the map view, apply no scroll-linked effects, no sticky curtains, no parallax and no entrance animations on panels the user opens repeatedly. Allow only 150–250 ms state transitions (layer toggle, panel slide).

---

## What NOT to take

- **American NGO tropes:** donation-first chrome ("Donate" in nav plus hero CTA plus a sticky pulsing heart [S8][S12]), celebrity quotes (Harrison Ford block [S11]), supporter-testimonial carousels [S8], the "Head in the Sky, Feet in the Mud"-style slogan voice [S11], and the newsletter capture as the second homepage section [S8]. Tabigat is a state information portal, not a fundraising funnel.
- **Agency-portfolio and DTC tropes:** tilted mock-up collages and device mock-ups [S3], soft pill buttons and `rounded-2xl` cards [S5], multi-colour audience tiles [S3], e-commerce price cards [S3], the agency's Mabry chrome [S7], and lorem-heavy marketing panels.
- **Literal palette or type copying:** do not reuse `#283821`/`#E67337`/`#A0E1E1`/`#9DE670`, Neue Haas Unica, CNW's lime `#BDD156` with Bricolage Grotesque, or CI's whale/ozone pair. Kazakhstan's palette should come from its own landscapes.
- **Heavy motion:** autoplay background video (Mux) [S12], infinite loops (marquee, ripple, heartbeat) [S12], 3–5 s text-fill sweeps [S12], spring transforms without a reduced-motion gate [S13], and sticky 100vh heroes on any page whose main job is the map.
- **IA anti-patterns:** skipped heading levels (h2 → h5/h6 [S9]), and generic "Learn More" link text repeated three times per section [S8], which is weak for screen readers.
- **Decorative maps standing in for real data:** CNW's map [S10] and FFC's dotted map [S3] are illustrations. Tabigat's map is the product, so any illustrative map must link clearly to the functional one and never be confused with it.

---

## Sources

| Key | URL / file (local copies under `scratchpad/refs/`) |
|---|---|
| S1 | https://giantpeach.agency/our-work/the-future-forest-company/ (`gp/index.html`) |
| S2 | https://giantpeach.agency/img/2024/05/Brand-Overview.jpg (`gp/img/bo-full.jpg`, crops `palette.jpg`, `typenote.jpg`) |
| S3 | https://giantpeach.agency/img/2024/05/{Brand-Type, Homepage-Header, Brand-Cover-scaled, Brand-CTA, Web-Highlight, Intro-Cover-scaled, UX-Desktop-Mobile-scaled, Mobile-Screens, User-Flow}.jpg (`gp/img/`) |
| S4 | https://thefutureforestcompany.com/ (`ffc/index.html`); `…/cdn/shop/t/12/assets/animations.js` (`ffc/animations.js`) |
| S5 | https://thefutureforestcompany.com/cdn/shop/t/12/assets/main.css (`ffc/main.css`) |
| S6 | https://use.typekit.net/ino8dmh.css (`ffc/typekit.css`) |
| S7 | https://giantpeach.agency/app/themes/schnapps/dist/main.css (`gp/main.css`); `…/dist/main.js` (`gp/main.js`, Alpine.js, no GSAP) |
| S8 | https://conservationnw.org/ (`cnw/index.html`, inline Elementor CSS) |
| S9 | https://conservationnw.org/our-work/ , /our-work/habitat/ , /our-work/wildlands/ , /our-work/wildlife/ , /news-hub/ (`cnw/*.html`) |
| S10 | https://conservationnw.org/wp-content/uploads/2026/03/image-84-1.webp (`cnw/regions.webp`) |
| S11 | https://www.conservation.org/ (`ci/index.html`) |
| S12 | https://www.conservation.org/_next/static/chunks/*.css: `03ml1xpstuw~3.css`, `0cvovj-c.2i4n.css`, `15~k8npkbcvxj.css`, `15wa96ej1tzf6.css` (`ci/assets/`, concatenated `ci/all.css`) |
| S13 | https://www.conservation.org/_next/static/chunks/*.js, all 22 JS chunks linked from the homepage, notably `10cblik-i_1zn.js` / `01rkb31~xfwqa.js` (Framer Motion and app components) (`ci/assets/`) |

Not verified: live scroll and hover feel on any site (no browser session was used), and the Cyrillic coverage of any of the fonts named above.
