# Tabigat Redesign — Motion System

Status: **source of truth for all remaining pages.** Updated 2026-10-07 — implemented with Tailwind v4 utilities, `src/styles/motion.css` and `src/scripts/motion.ts`; the primitives are catalogued in §12.
Visual system: [`DESIGN_SYSTEM.md`](DESIGN_SYSTEM.md). Reference evidence: [`research/REFERENCE_STUDY.md`](research/REFERENCE_STUDY.md), Conservation International section.

---

## 1. Philosophy

> Motion reveals the land. It never stands between a person and the data.

1. **Motion tells a story only in the Atlas register.** Home, About and domain introductions can use reveals, cross-fades and one sticky hero.
2. **The Instrument register is still.** On the map, in forms, in the fishing flow and in sign-in, motion only *confirms state changes* (a panel opens, a layer turns on) in 150–240 ms. There are no scroll effects, no entrances and no parallax.
3. **Each transition plays once.** Things settle into place a single time. Nothing loops, pulses or demands attention.
4. **Small distances, long ease-outs.** Movement travels 8–24 px with a long deceleration. The calm of a distant horizon, not the bounce of an app.
5. **Content is visible by default.** Motion is an enhancement added by script. Without JavaScript, with reduced motion, or for search crawlers, every element is in its final state from the first paint.
6. **The map's edge is a hard boundary.** No editorial effect crosses into the map view.

What we take from Conservation International: single-pass entrances with `cubic-bezier(.22,1,.36,1)`, a ~0.45 s photo cross-fade, a CSS-only sticky hero curtain, and motion built from CSS and IntersectionObserver without heavy libraries or scroll hijacking. What we reject: autoplay video, infinite loops, 3–5 s text sweeps, and JS spring transforms that ignore reduced motion (`REFERENCE_STUDY.md`).

---

## 2. Tokens

### 2.1 Durations

| Token | Value | Use |
|---|---|---|
| `--dur-instant` | `100ms` | Button press, checkbox tick |
| `--dur-fast` | `150ms` | Hover colour and underline, layer opacity toggle |
| `--dur-base` | `240ms` | Instrument state changes: panels, dropdowns, bottom sheet snap, header state change |
| `--dur-slow` | `450ms` | Photo cross-fades (the domain index), the page cross-fade |
| `--dur-reveal` | `800ms` | Atlas entrances (text and entries) |
| `--dur-cinematic` | `1100ms` | Large image reveal (the horizon opening), the hero settle. At most one at a time |

### 2.2 Easing

| Token | Value | Use |
|---|---|---|
| `--ease-standard` | `cubic-bezier(.4, 0, .2, 1)` | Interface state changes in both directions |
| `--ease-out` | `cubic-bezier(0, 0, .2, 1)` | Things entering: dropdowns, panels opening, hover-in |
| `--ease-in` | `cubic-bezier(.4, 0, 1, 1)` | Things leaving: dropdowns closing, panels closing (use about 70% of the entering duration) |
| `--ease-reveal` | `cubic-bezier(.22, 1, .36, 1)` | Atlas entrances and image reveals (ease-out-quint: fast start, long settle) |

No springs, no bounce, no overshoot. Overshoot reads as playful, and this is a national atlas.

### 2.3 Distances and limits

| Token | Value | Use |
|---|---|---|
| `--reveal-distance` | `24px` | Text and entry entrance travel (upward) |
| `--reveal-distance-s` | `12px` | Small elements such as captions and index rows |
| `--stagger` | `80ms` | Delay between siblings |
| `--stagger-max` | `4` | Maximum staggered items; the rest appear with the fourth |
| `--hover-scale` | `1.03` | Image hover zoom |
| `--parallax-max` | `8%` | Maximum image travel relative to its own height |

**Where they live** (`src/styles/theme.css`, one source — `DESIGN_SYSTEM.md` §13):

| Kind | Declared as | Use in a component |
| --- | --- | --- |
| Easing | Tailwind `--ease-standard`, `--ease-out`, `--ease-in`, `--ease-reveal` | `ease-standard`, `ease-reveal` |
| Durations | `:root` `--dur-instant … --dur-cinematic` | `duration-(--dur-base)` |
| Load-time animations | Tailwind `--animate-settle`, `--animate-rise`, `--animate-fade-in`, `--animate-drop-in`, `--animate-progress` (+ keyframes) | `animate-settle`, `motion-safe:animate-rise`, `[--motion-delay:280ms]` |
| Distances, stagger, hover scale | `:root` `--reveal-distance(-s)`, `--stagger`, `--hover-scale` | read by `motion.css` and utilities (`scale-(--hover-scale)`) |

`--parallax-max` is now a rule, not a variable: the parallax layer overhangs 4% and drifts 3.5% (§5.3).

---

## 3. Entrance animations (Atlas only)

### 3.1 Text reveal

- **What moves:** section eyebrow, heading, standfirst and action, as one group.
- **Motion:** `opacity 0 → 1` + `translateY(var(--reveal-distance)) → 0`, `var(--dur-reveal) var(--ease-reveal)`.
- **Stagger:** eyebrow → heading → paragraph → action, `--stagger` apart, up to 4 items.
- **Trigger:** when the group's top crosses 85% of the viewport height (IntersectionObserver `rootMargin: "0px 0px -15% 0px"`, `threshold: 0`). It plays **once**; the element is unobserved after it reveals.
- **Never animated:** body paragraphs after the first, lists inside running text, forms, anything in the Instrument register.

### 3.2 Entries and index rows

- **Entries** (image + caption + title): the image uses the image reveal (§4.1, the soft variant) and the text follows `--stagger` later with `--reveal-distance-s`.
- **Index rows** (domains, services, regions): each row fades in with `--reveal-distance-s` and an `--stagger` of 60 ms. The hairline draw-in (`scaleX 0 → 1`, echoing the steppe horizon) is **specified but not built in v1** — rows fade and rise only. Add it to `IndexList` if a later page needs it; it must stay a single pass and be off under reduced motion.

### 3.3 Progressive-enhancement contract

Content is in its final state in HTML; script opts elements in. Markup uses the `Reveal` primitive (or `data-reveal` directly — `SectionHeader`, `IndexList reveal` and `MediaBand` already set it):

```astro
<Reveal as="header">…eyebrow, heading, lead…</Reveal>      <!-- data-reveal -->
<IndexList reveal>…rows…</IndexList>                      <!-- data-reveal="rows" -->
<MediaBand …/>                                             <!-- data-reveal="horizon" -->
```

- **CSS** (`src/styles/motion.css`, utilities layer): elements are hidden only under `.motion-ok` **and** `prefers-reduced-motion: no-preference`; children fade + rise `--reveal-distance` with `--ease-reveal`, staggered by `nth-child` (`--stagger`, max 4); rows use `--reveal-distance-s` and a 60 ms stagger via `--i`.
- **Script** (`src/scripts/motion.ts`, loaded only when `BaseLayout register="atlas"`): adds `.motion-ok`, marks everything already in the first viewport as revealed *before* the hiding rule applies, then reveals each group once via IntersectionObserver (`rootMargin: 0 0 -12% 0`). Anchor jumps (`hashchange`) and printing reveal everything.

Rules:
- **Above-the-fold content never starts hidden.** If an element is in the first viewport at load, it is marked revealed before the class takes effect, so it never "pops". The hero has its own settle (§3.4).
- Elements revealed by anchor links or by in-page find (Ctrl+F) must be visible: the reveal observer must not hide content the user has jumped to.

### 3.4 Home hero settle (once per load)

- **Photo:** `scale(1.04) → scale(1)`, `--dur-cinematic`, `--ease-reveal`, starting at first paint. The photo is **fully opaque from the first frame**. Only scale changes, so the LCP paints at once.
- **Headline:** the standard text reveal, but starting 200 ms after load, not on intersection.
- **Place caption:** fades in last (`opacity` only, `--dur-slow`, about 600 ms delay).
- This does not replay on back/forward navigation if the page is restored from the bfcache.
- **Implemented in `PageHero`:** photo `animate-settle` (+ `motion-reduce:animate-none`); headline, lead and actions `motion-safe:animate-rise` with `--motion-delay` 200 ms, 200 ms + `--stagger`, 200 ms + 2×`--stagger`; caption `animate-fade-in` at 600 ms. Every page hero gets the same sequence.

---

## 4. Image reveals

### 4.1 The horizon opening (signature motion)

The image opens from its horizon line outward, as if the land is coming into view across the steppe.

**Implemented:** `MediaBand` sets `data-reveal="horizon"` and gives its photo `imgClass="horizon-img"`; `Photo` passes the manifest's `--horizon`. The clip-path rules live in `src/styles/motion.css` (the image starts clipped to a line at its horizon, scaled 1.06, and opens over `--dur-cinematic`). Text inside the band is not hidden by this variant.

- `--horizon` comes from the image metadata (`DESIGN_SYSTEM.md` §12.4), so each image opens from *its own* horizon.
- **Use it only for large editorial images** (the editorial band, domain hero images): at most **one per viewport** and **one animating at a time**. `clip-path` animation repaints every frame in most browsers. It is acceptable on one large element, not on a grid.
- **Never** use it on the home hero (it is the LCP and must be visible at once), on entries in lists, or anywhere in the Instrument register.

### 4.2 Soft reveal (entries)

`opacity 0 → 1` + `scale(1.03) → 1` on the image, inside an `overflow: hidden` frame, at `--dur-reveal`. This is compositor-only (no repaint) and safe for grids. **Not built in v1:** wrap an `Entry` grid in `Reveal` (group: fade + rise) until a page needs the scale variant. `Entry` already implements the hover zoom (§6).

### 4.3 Photo cross-fade (domain index)

When a domain index row is hovered or focused (`HOMEPAGE_PLAN.md` §4), the photo panel changes to that domain's image:

- Stacked `<img>` layers, with the active one at `opacity: 1`. The transition is `opacity var(--dur-slow) var(--ease-standard)`, adapted from CI's 0.45 s background cross-fade.
- Change on **hover intent** (after the pointer has rested 80 ms) or immediately on **focus**. Moving quickly down the list doesn't flicker through every image.
- Images are `loading="lazy"`: none load with the page; all stage images load when the stage nears the viewport (not on first hover — simpler, and the stage is below the fold).
- **Implemented:** `CrossfadeStage` (items stacked, `opacity` utilities, `inert` on inactive items) + `scripts/ui/crossfade.ts`; any element with `data-crossfade-target` + `data-crossfade-key` is a trigger (the domain `IndexRow`s).
- Keyboard and touch: focus or tap changes the image. On touch, the row links straight to the map, and the image is shown inline above each row (no hover dependency).

---

## 5. Scroll behaviour and parallax

### 5.1 Scrolling

- **Native scrolling only.** No smooth-scroll library (Lenis, Locomotive) and no scroll-jacking. CI also avoids them (`REFERENCE_STUDY.md`). Scroll hijacking conflicts with map wheel-zoom, screen readers, keyboard paging and trackpad momentum.
- **No scroll snapping** on vertical pages. Horizontal snapping is allowed only for an image rail if one is ever introduced (none is planned).
- `scroll-behavior: smooth` is applied **only** to in-page anchor jumps, and only under `prefers-reduced-motion: no-preference`.
- `scroll-margin-top: calc(var(--header-h) + var(--space-4))` on anchor targets, so headings don't hide under the header.

### 5.2 Sticky hero curtain (page heroes) — the section transition

Adapted from CI's CSS-only "parallax": the home hero is `position: sticky; top: 0`, and the next section, with an opaque Salt background, slides up over it. The edge is **straight**, like a horizon, not CI's organic wave.

**Implemented:** the `curtain` utility (`motion.css`) on `PageHero`, and every `Section` sits above it (`relative z-1`, opaque ground) — `Section overlap` is on by default. A page without a photo hero simply has nothing to slide over.

- No JavaScript and no per-frame work.
- It applies only when the viewport is at least 640 px tall and wide. On small or short screens, the hero scrolls away normally.
- Turned off under `prefers-reduced-motion: reduce`. Strictly speaking it is user-driven scrolling, not animation, but the layered movement can still trouble people who are motion-sensitive.

### 5.3 Parallax rules

Parallax is allowed in **page hero photos only** (`PageHero parallax`). The editorial band already has the horizon reveal and gets no parallax.

- **Travel:** the layer overhangs its frame by 4% top and bottom and drifts **3.5%** of its own height — well inside the original 8% ceiling, and no edge can ever show.
- **Direction:** vertical only, and slower than the scroll (the image lags). No horizontal or multi-layer parallax and no rotation.
- **Implementation:** CSS scroll-driven animations, as a progressive enhancement. No JavaScript fallback: browsers without support show a static image, which is a perfectly good outcome.

Apply parallax to a **wrapper** around the image (`.parallax-layer`), never to the `<img>` itself. The hero settle (§3.4) and the horizon reveal (§4.1) already use `transform` on the `<img>`, and two animations on the same `transform` property would override each other.

**Implemented:** the `parallax-layer` utility (`motion.css`). It is driven by the **root scroll timeline** over `--parallax-range` (the hero's height), not a `view()` timeline: inside a sticky curtain the hero never moves relative to the viewport, so a view timeline would never advance. Under `@supports (animation-timeline: scroll())` and `prefers-reduced-motion: no-preference` only; otherwise static.

- **Never on text**, never on the map, never on more than one element per viewport.
- Support for CSS scroll-driven animations varies by browser (Chromium has supported them since version 115). Check current support at implementation time. The fallback is static by design.

---

## 6. Hover and press behaviour

All hover effects use Tailwind's `hover:` / `group-hover:` variants, which only apply where hover exists (`@media (hover: hover)`). Touch devices get press and active feedback only. **Arrow nudges** are built into `Icon nudge="x|diag"`: they react to the nearest `group/action` ancestor (`Button`, `Link`, `IndexRow`) on hover *and* keyboard focus, under `motion-safe:` only. The entry zoom is `group-hover/entry:scale-(--hover-scale)` with `duration-[600ms]`.

| Element | Hover | Duration and easing |
|---|---|---|
| Inline link | Underline 1 → 2 px, colour → Gold-ink (light) or Gold (dark) | `--dur-fast`, `--ease-out` |
| Standalone link / index row | Row background → Mist (or the domain tint); arrow icon `translateX(4px)` | `--dur-fast` for colour, `--dur-base` for the arrow, `--ease-out` |
| Entry image | `scale(var(--hover-scale))` inside `overflow: hidden` | `600ms`, `--ease-out` (slow, calm) |
| Primary / secondary button | Fill change only | `--dur-fast`, `--ease-standard` |
| Button press | `translateY(1px)` | `--dur-instant` |
| External link icon ↗ | `translate(2px, -2px)` | `--dur-base`, `--ease-out` |
| Place caption link | Text Ink-3 → Ink; underline appears | `--dur-fast` |

**Not used:** lifting cards, growing shadows, glow, colour-shifting gradients, magnetic cursors, custom cursors, tilt.

Hover effects that move things (arrow nudge, image zoom, icon shift) turn off under reduced motion. Colour changes stay.

---

## 7. Page transitions

### 7.1 Between Atlas pages

Use cross-document **View Transitions** (`@view-transition { navigation: auto; }`) as a progressive enhancement:

- **Default:** the root cross-fades. Old page `opacity 1 → 0` over 160 ms `--ease-in`, new page `opacity 0 → 1` over 240 ms `--ease-out`. No sliding or zooming whole pages.
- **Shared element:** when a page's hero image is the same image as the entry the user clicked (for example, a domain image on the home page and that domain's introduction), give both the same `view-transition-name`. The image then morphs into place over `--dur-slow` with `--ease-reveal`. Use this for at most one element per navigation.
- **Header:** `view-transition-name: header`, so it stays fixed while the content cross-fades.
- Browsers without cross-document View Transitions simply navigate. Nothing is polyfilled.

### 7.2 Into and out of the map

- Navigating to `/map`: a plain cross-fade (`--dur-base`), and **no shared-element morph** into the map. The map canvas must initialise without any transition interfering with its first render or WebGL context.
- Deep links into the map (domain, region, place) open the map **already at that view**. Don't play a fly-in animation from a default national view. The user asked to go somewhere; take them there.

### 7.3 Within the Instrument register

There are no page transitions between steps of the fishing flow or sign-in. Step changes update in place and move focus to the new step's heading, which matters more than any animation.

---

## 8. Instrument register motion (the map and forms)

The complete list of what moves in the Instrument register:

| Interaction | Motion |
|---|---|
| Layer toggled on or off | Layer opacity 0 ↔ 1 over `--dur-fast` (if the renderer supports it). The control changes state instantly. |
| Side panel open/close (desktop) | `translateX` at `--dur-base`: `--ease-out` to open, `--ease-in` at 70% duration to close. The map canvas does **not** resize-animate; it resizes once at the end. |
| Bottom sheet (mobile) | Follows the finger directly while dragging; on release, snaps to the nearest height over `--dur-base` with `--ease-standard`. |
| Dropdown / select open | `opacity` + `translateY(-4px → 0)` at `--dur-fast`, `--ease-out` (`animate-drop-in`, `motion-reduce:animate-none`). Closes instantly. |
| Map pan/zoom from controls | The renderer's own easing, ≤ 300 ms per zoom step. |
| "Show on map" or search result jump | The renderer's fly/ease at **≤ 1000 ms**, or an instant jump when the distance is very large (fly-overs across 2,000 km are disorienting, not helpful). |
| Selected feature highlight | Gold outline appears instantly. No pulsing halo. |
| Loading layer data | A 2 px indeterminate bar (`progressClass`, `animate-progress`). With reduced motion: a static bar plus the text «Жүктелуде…» / «Загрузка…». |
| Error (for example, the current thermal-points load failure, `pages/HOME_MAP.md`) | The message appears instantly in a polite live region. No shake. |
| Step change (fishing stepper) | The completed step's marker fills instantly. Focus moves to the new step heading. |

**Forbidden in the Instrument register:** scroll-linked effects, entrance animations on repeatedly opened panels, staggered list entrances, parallax, sticky curtains, image reveals, decorative loops, skeleton shimmer.

---

## 9. Reduced motion

`prefers-reduced-motion: reduce` is honoured everywhere, including in JavaScript. Unlike CI's Framer Motion setup (library default `reducedMotion: "never"`), every JS motion path checks the preference.

| Pattern | Normal | Reduced |
|---|---|---|
| Text and entry reveals | Fade + 24 px rise | **None**: content is visible immediately (the `motion-ok` class is never added) |
| Hero settle | Scale 1.04 → 1 | None |
| Horizon image reveal | Clip from the horizon | None |
| Photo cross-fade (domain index) | 450 ms opacity | **120 ms opacity** (a fast cross-fade is not vestibular motion; an instant cut can be harsher) |
| Sticky hero curtain | On | Off: normal scrolling |
| Parallax | On (if supported) | Off |
| Hover arrow nudge / image zoom | On | Off; colour changes remain |
| View Transitions | Cross-fade / morph | Turned off: `@media (prefers-reduced-motion: reduce) { @view-transition { navigation: none; } }` |
| Map fly-to | ≤ 1000 ms ease | **Instant jump** |
| Panels and bottom sheet | 240 ms slide | Instant, or a ≤ 120 ms opacity change |
| Loading indicator | Indeterminate bar | Static bar + text |

**Implemented:** CSS motion uses `motion-safe:` / `motion-reduce:` variants or media queries in `motion.css`; `scripts/motion.ts` never adds `.motion-ok` under reduced motion; the map's `dur()` helper returns 0 ms under reduced motion (fly-to becomes a jump, panels snap).

A site-level "Reduce motion" toggle is **not** in v1, because the OS setting is the standard. Revisit if accessibility testing shows a need.

---

## 10. Performance constraints

### 10.1 Rules

1. **Animate only `transform` and `opacity`**, plus `clip-path` for the single horizon reveal (§4.1). Never animate `width`, `height`, `top`, `left`, `margin`, `box-shadow`, `filter` or `background-position` — with one declared exception: the 2 px indeterminate progress bar animates `background-position` (a tiny repaint, shown only while loading, static under reduced motion).
2. **No scroll event listeners.** Use IntersectionObserver for reveals and CSS scroll timelines for parallax. Header state uses an IntersectionObserver on a sentinel element, not `scroll` events.
3. **`will-change` only during the animation.** Add it on `transitionstart` (or just before) and remove it on `transitionend`. Never leave it set permanently in CSS.
4. **The LCP element is never hidden or delayed by motion.** The hero photo paints at full opacity on the first frame (§3.4).
5. **At most one `clip-path` animation and one parallax element per viewport.**
6. **Nothing animates off-screen.** There are no loops at all, so nothing can run unseen.
7. **Motion JavaScript budget:** ≤ 3 KB gzipped for the editorial motion layer (reveal observer, cross-fade, header state). No animation library.
8. **The map is isolated.** Editorial motion code is never loaded on `/map`. The map route loads its renderer and nothing else.

### 10.2 Budgets (75th percentile, mid-range Android on 4G; regional networks in Kazakhstan can be slower, so test on throttled 3G too)

| Metric | Home (Atlas) | `/map` (Instrument) |
|---|---|---|
| LCP | ≤ 2.5 s | ≤ 3.0 s (map tiles excluded; first panel and header) |
| CLS | ≤ 0.05 | ≤ 0.02 |
| INP | ≤ 200 ms | ≤ 200 ms (layer toggles and panel actions) |
| Initial JS (gzip) | ≤ 60 KB | Renderer + app, set once the renderer is chosen |
| Fonts on first view | ≤ 3 files, ≤ 170 KB total WOFF2 | Commissioner only |
| Hero image | ≤ 200 KB AVIF at 1440 px wide | — |

### 10.3 Why no animation library

CI's motion runs on Framer Motion for React. Tabigat's planned motion (single-pass reveals, one cross-fade, one sticky curtain, CSS parallax, View Transitions) is fully covered by the platform. A library would add 30–60 KB of JavaScript, a second motion model, and, as CI shows, reduced-motion defaults that must be overridden by hand. Per `CLAUDE.md`, "Do not add dependencies without a good reason". There isn't one here. Revisit only if a future feature needs timeline sequencing that CSS cannot express.

---

## 11. Review checklist for any new motion

- [ ] Is it in the Atlas register? If it's in the Instrument register, is it only a state confirmation of ≤ 240 ms?
- [ ] Does it play once and settle?
- [ ] Is the content visible without JavaScript and with reduced motion?
- [ ] Does it use only tokens (duration, easing, distance)?
- [ ] Does it animate only `transform` and `opacity` (or the one permitted `clip-path`)?
- [ ] Does it leave the LCP element, the map and form inputs alone?
- [ ] Has it been tested with reduced motion, keyboard only, a screen reader and a throttled CPU (4× slowdown)?
- [ ] Is it built from an existing primitive (§12) — and if not, is the new one added to §12 and to `motion.css` or the theme `--animate-*`, rather than as page-specific CSS?
- [ ] Are Tailwind motion utilities gated (`motion-safe:` for entrances, `motion-reduce:animate-none` for load animations)?

---

## 12. Motion primitives (implemented)

Use these; don't write page-specific motion CSS (`DESIGN_SYSTEM.md` §15.10).

| Primitive | Where | Use |
| --- | --- | --- |
| `Reveal` (`variant="group|rows|horizon"`) | `components/motion/Reveal.astro` + `motion.css` + `scripts/motion.ts` | Scroll entrances (§3). `SectionHeader`, `IndexList reveal` and `MediaBand` already use it. |
| `animate-settle` | theme `--animate-settle` | One-time 1.04 → 1 settle of a large image; never hides it (LCP-safe). `Photo motion="settle"`. |
| `motion-safe:animate-rise` + `[--motion-delay:…]` | theme `--animate-rise` | Load-time text entrance (page hero). |
| `animate-fade-in` + `[--motion-delay:…]` | theme `--animate-fade-in` | Late fade (hero caption). |
| `animate-drop-in` | theme `--animate-drop-in` | Menus and floating panels appearing (150 ms). |
| `animate-progress` / `progressClass` | theme + `ui/classes.ts` | Indeterminate loading bar. |
| `curtain` | `motion.css` `@utility` | Sticky hero that the next `Section` slides over (§5.2). |
| `parallax-layer` | `motion.css` `@utility` | Page-hero photo drift, root scroll timeline (§5.3). |
| `.horizon-img` + `data-reveal="horizon"` | `motion.css` | The horizon opening (§4.1). |
| `CrossfadeStage` + `scripts/ui/crossfade.ts` | `components/media/` | Hover/focus-driven photo cross-fade (§4.3). |
| `Icon nudge="x|diag"` | `components/ui/Icon.astro` | Arrow nudge on hover/focus of the nearest `group/action` (§6). |
| Header solid switch | `scripts/motion.ts` + `HeaderSentinel` | Photo header becomes solid light when the first `Section sentinel` reaches it (240 ms colour transition). |
| View Transitions | `motion.css` | Cross-document root cross-fade; header keeps `view-transition-name: header` (§7). |

