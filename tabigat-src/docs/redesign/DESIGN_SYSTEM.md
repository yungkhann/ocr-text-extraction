# Tabigat Redesign — Design System

Status: **source of truth for every remaining page.** Updated 2026-10-07 — now implemented: tokens in `src/styles/theme.css` (Tailwind v4 `@theme`), primitives in `src/components/` (§17), page recipe in §18. The approved home page is the reference implementation.

Rationale for each choice: [`DESIGN_DIRECTION.md`](DESIGN_DIRECTION.md). Motion tokens: [`MOTION_SYSTEM.md`](MOTION_SYSTEM.md).

All contrast ratios below are WCAG 2.x values, computed from the hex values with the WCAG relative-luminance formula. Colour-blind separation was checked with the Viénot (1999) dichromat simulation (ΔE76 in CIELAB). Font coverage was checked against each font file's character map. The scripts were run in the session scratchpad; recompute if any value changes.

---

## 0. Codebase status and implementation baseline

**Decided and implemented (2026-10-07).** The frontend is greenfield against the existing public Tabigat services.

| Concern | Decision | Where |
| --- | --- | --- |
| Framework | **Astro 7** + TypeScript, static output; the map is a client-side module on its own route | `astro.config.mjs`, `src/pages/` |
| Styling | **Tailwind CSS v4** (`@tailwindcss/vite`), utility-first; variant logic inside components; no UI kit | `src/styles/global.css` |
| Tokens | **One source:** CSS custom properties declared once in `@theme static` — they are both the `:root` variables and the Tailwind utilities (`bg-salt`, `text-display-l`, `rounded-control`, `ease-reveal`, `animate-settle`) | `src/styles/theme.css` |
| Global CSS | Limited to tokens, `@font-face`, base behaviour (grounds, focus, typography roles as `@utility`) and specialised motion | `theme.css`, `fonts.css`, `base.css`, `motion.css` |
| Map renderer | **OpenLayers 10** — the renderer the live map uses (WMS/WFS from GeoServer, EPSG:3857) | `src/scripts/map/` |
| Motion | CSS + IntersectionObserver + CSS scroll timelines + View Transitions. **No GSAP, Lenis or Framer Motion.** | `MOTION_SYSTEM.md` |
| Fonts | Self-hosted WOFF2, subset to Latin + Latin-Ext + Cyrillic(-Ext); metric-matched fallbacks (measured) | `public/fonts/`, `src/styles/fonts.css` |
| Icons | One inline SVG sprite: UI line icons + five custom domain icons (§11.4); attributes, not CSS | `src/components/ui/IconSprite.astro`, `Icon.astro` |

**Tailwind implementation decision.** The semantic tokens are the design system; Tailwind is the implementation layer. Because the tokens are declared in Tailwind's `@theme`, the utility and the `var()` resolve to the same value — there is no second palette. Tailwind's default colours, font sizes and the `md` breakpoint are removed (`--color-*: initial`, `--text-*: initial`, `--breakpoint-md: initial`), so generic framework values (`green-700`, `text-sm`, `md:`) cannot creep in.

The existing `tabigat-documentation/DESIGN_SYSTEM.md` records the _*current*_ (as-is) visual system. This document defines the _*new*_ system and supersedes it for new UI only. The as-is record stays the evidence base.

---

## 1. Principles in one line each

1. Tokens first: no raw hex, px or ms values in components.

2. Two registers (Atlas and Instrument) share every token. They differ only in which tokens they use.

3. Colour is never the only carrier of meaning.

4. Everything works at 320 CSS px, in Kazakh and in Russian, with reduced motion and at 200% zoom.

5. Forest-forward, not forest-only: roughly 60% of the visual atmosphere comes from forest imagery, forest-derived aesthetic colours and forest-like depth, while the product still represents all five environmental domains.

6. Tailwind is the implementation layer; semantic tokens are the design system. Never let framework defaults determine the visual identity.

---

## 2. Colour tokens

### 2.1 Core palette

| Token                 | Hex       | Use                                                                     | Contrast (verified)                                                        |
| --------------------- | --------- | ----------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| `--color-salt`        | `#F3F4F0` | Page ground                                                             | Ink on it: **16.29:1**                                                     |
| `--color-paper`       | `#FBFBF9` | Raised surfaces: inputs, map panels, menus                              | Ink on it: 17.37:1                                                         |
| `--color-mist`        | `#E4E7DF` | Alternate section ground, hover fill, disabled fill                     | Ink on it: 14.39:1                                                         |
| `--color-ink`         | `#121815` | Primary text, icons                                                     | —                                                                          |
| `--color-ink-2`       | `#4A534C` | Secondary text                                                          | 7.22:1 on Salt, 6.38:1 on Mist                                             |
| `--color-ink-3`       | `#5F685F` | Tertiary text: captions, metadata, placeholders                         | 5.23:1 on Salt, 4.62:1 on Mist, 5.58:1 on Paper                            |
| `--color-line`        | `#CDD2C6` | Decorative hairlines between rows (**not** for component boundaries)    | 1.39:1 (decorative only)                                                   |
| `--color-line-strong` | `#7C8479` | Input borders, outlined buttons, any boundary that identifies a control | 3.50:1 on Salt, 3.73:1 on Paper, 3.09:1 on Mist (≥ 3:1, WCAG 1.4.11)       |
| `--color-wormwood`    | `#A7AE9C` | Secondary text and rules **on Spruce only**                             | 7.08:1 on Spruce; 2.07:1 on Salt, so never use it as text on light grounds |
| `--color-spruce`      | `#17231E` | Dark ground: inverted sections, footer, mobile menu, map header         | Salt on it: 14.67:1                                                        |
| `--color-spruce-2`    | `#24342D` | Raised surface on Spruce, hover on dark                                 | Salt on it: 11.85:1                                                        |
| `--color-line-dark`   | `#5E6E66` | Control boundaries on Spruce                                            | 3.01:1 on Spruce                                                           |

### 2.1A Aesthetic forest palette

These colours create the **forest-forward visual identity**. They are aesthetic tokens, not map-domain semantics. In particular, **never use `--domain-forest` as a decorative green**; it remains reserved for the Forest data domain in §2.3.

| Token                 | Hex       | Primary use                                                                                             | Contrast notes                                                        |
| --------------------- | --------- | ------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| `--color-pine`        | `#28533F` | Major forest-led sections, editorial bands, large typographic grounds, selected photographic companions | Salt on Pine: **7.92:1**; Paper on Pine: 8.45:1                       |
| `--color-moss`        | `#73866B` | Muted decorative fields, metadata accents, subdued environmental diagrams                               | Ink on Moss: **4.58:1**; do not use Salt text on Moss for normal text |
| `--color-sage`        | `#A8B49D` | Calm pale-green section ground, soft informational grouping                                             | Ink on Sage: **8.29:1**                                               |
| `--color-forest-mist` | `#E8ECE5` | Very pale forest-tinted ground, transitions between photographic and editorial sections                 | Ink on Forest Mist: **15.05:1**                                       |
| `--color-bark`        | `#705B46` | Restrained earthy accent, botanical/scientific metadata, rare supporting graphic detail                 | Salt on Bark: **5.81:1**; Paper on Bark: 6.19:1                       |

Usage rules:

- The dominant site relationship is **Spruce / Pine + Salt / Paper + Moss / Sage + photography**.
- Saryarka Gold remains the rare high-energy accent; the forest palette does not increase the amount of accent colour.
- Forest identity comes from **large planes, photography and section rhythm**, not from turning every button, input, icon and border green.
- `--color-moss`, `--color-sage` and `--color-forest-mist` are supporting surfaces and details, not body-text colours by default.
- `--color-bark` is deliberately restrained. It should evoke soil, bark and field-guide annotation, not rustic styling.
- Recompute contrast if any hex value changes.

### 2.2 Accent: Saryarka gold

| Token              | Hex       | Use                                                                                                             | Contrast (verified)                                                                                                                             |
| ------------------ | --------- | --------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| `--color-gold`     | `#D9A532` | Fill for the primary action on Spruce or photos; _*selected / current*_ fills and markers; the outer focus ring | Ink on Gold **8.03:1**; Gold on Spruce **7.24:1**; Gold on Salt only 2.03:1, so on light grounds Gold is never text and never the only boundary |
| `--color-gold-ink` | `#8A6410` | Gold as **text or icon** on Salt or Paper (for example, the link hover underline and the "current" label)       | 4.86:1 on Salt, 5.18:1 on Paper; **4.29:1 on Mist (fails AA), so don't use it on Mist**                                                         |

Usage cap: Gold covers at most about **5% of any viewport**. At most one gold-filled button is visible at a time.

### 2.3 Domain colours (data only)

These encode the five map domains verified in `tabigat-documentation/README.md`. Use them only for legend markers, layer-group indicators, domain labels and selected-row tints. Never use them for decoration.

| Token              | Base                         | On-dark variant | 12% tint (row background) | Base on Salt | White on base |
| ------------------ | ---------------------------- | --------------- | ------------------------- | ------------ | ------------- |
| `--color-domain-ecology` | `#7A2386` (plum)             | `#AA77B0`       | `#E4DBE3`                 | 7.88:1       | 8.71:1        |
| `--color-domain-forest`  | `#267D64` (spruce green)     | `#4F9580`       | `#DAE6DF`                 | 4.53:1       | 5.00:1        |
| `--color-domain-animal`  | `#513B21` (steppe earth)     | `#968A79`       | `#E0DED7`                 | 9.52:1       | 10.51:1       |
| `--color-domain-water`   | `#285168` (Caspian deep)     | `#748E9B`       | `#DBE0E0`                 | 7.71:1       | 8.51:1        |
| `--color-domain-fire`    | `#B14C21` (Charyn ochre-red) | `#C27655`       | `#EBE0D7`                 | 4.84:1       | 5.35:1        |

- Every base colour passes **4.5:1 on Salt**, so it can be used as text or as a marker. Every on-dark variant passes **≥ 4.5:1 on Spruce**. Ink on every 12% tint is ≥ 13:1.

- **Colour-blind separation:** the smallest pairwise ΔE76 across the five domains plus Gold, under normal vision, deuteranopia and protanopia, is **16.2** (water/ecology under deuteranopia). That is distinguishable but close, so **every domain colour must be shown with its icon and its name** (WCAG 1.4.1). Before tuning, the first-draft palette scored ΔE 5, which would have been indistinguishable.

- **In code:** `--color-domain-<key>`, `-on-dark` and `-tint` (Tailwind's colour namespace). Use `<DomainMark>` (§17.2); for literal classes use `src/lib/domainClasses.ts` (`domainTextClass`, `domainTintClass`) — it switches to the on-dark variant on dark and photo grounds. Domain colours never sit on Pine or Sage grounds.

- **Scope:** these colours style Tabigat's _*UI*_. The symbology of the layers themselves comes from the backend services and is UNKNOWN (`map/MAP_OVERVIEW.md`). The design does not recolour backend layers.

### 2.4 Status colours

| Token                   | Hex       | Use                                                                                        | Contrast         |
| ----------------------- | --------- | ------------------------------------------------------------------------------------------ | ---------------- |
| `--color-error`         | `#A3261B` | Error text, error icon, invalid input border                                               | 6.67:1 on Salt   |
| `--color-error-on-dark` | `#E0745F` | Errors on Spruce                                                                           | 5.27:1 on Spruce |
| `--color-success`       | `#2F6B45` | Confirmation text and icon (rare)                                                          | 5.74:1 on Salt   |
| `--color-info-bg`       | `#DBE0E0` | Information banner background (replaces the current pale-blue banner, `COMPONENTS.md` #18) | Ink on it ≥ 13:1 |

Status is always shown with an icon and text, never with colour alone.

### 2.5 Text over photographs

Text on a photograph must reach **4.5:1** (body) or **3:1** (text ≥ 24 px, or ≥ 19 px bold) against the _*lightest pixel inside the text box*_.

1. **Preferred:** choose and crop images so the text sits on a naturally dark or calm area (the "type lives in the sky" rule).

2. **Fallback:** a local scrim of Spruce behind the text region only. Verified worst case (Salt text on a pure-white sky): Spruce at **55%** gives 3.37:1 (display text only), and at **65%** gives 4.61:1 (body text). This is the only gradient allowed in the system: a single linear fade from the scrim edge to transparent.

3. Each hero image is checked once at authoring time and the result is recorded in its metadata (§12.4).

---

### 2.6 Forest-forward visual balance

The redesign is explicitly **forest-forward**. Treat the following as an art-direction target, not a literal pixel quota:

- **~60% forest-derived visual atmosphere:** forest photography, Spruce/Pine grounds, Moss/Sage transitions, canopy-like depth, field-guide annotations and forest-led storytelling.
- **~25% neutral editorial space:** Salt/Paper grounds, reading space, functional controls and typographic breathing room.
- **~15% other environmental identities:** water, steppe, wildlife, fire, atmosphere and geographic/map-specific colour where the subject requires it.

Forest is the **primary visual identity**, not the only content domain. A Water page can become strongly aquatic; a fire layer can use its semantic fire colour; the entire product should still feel like one forest-led Tabigat system.

Do not achieve the 60% target by colouring controls green. Prefer:

1. one strong forest photograph over several decorative images;
2. large Spruce/Pine editorial planes over many tinted cards;
3. neutral functional UI over chromatic UI noise;
4. natural transitions between dark forest, photography and warm light grounds.

### 2.7 Grounds — semantic colour roles

A ground re-themes everything inside it. Set it with `<Section ground="…">` (§17.1) or `data-ground` on any element; components read the roles through Tailwind's variable shorthand (`text-(--text-3)`, `bg-(--primary-bg)`, `border-(--rule)`), so the same component works on every ground. Defined once in `src/styles/base.css`.

| Role | light (Salt) | mist | dark (Spruce) / photo | pine | forest-mist | sage |
| --- | --- | --- | --- | --- | --- | --- |
| `--bg` | Salt | Mist | Spruce / transparent | Pine | Forest Mist | Sage |
| `--text` | Ink | Ink | Salt | Salt (7.92:1) | Ink (15.05) | Ink (8.29) |
| `--text-2` | Ink-2 | Ink-2 | Mist | Mist (7.00) | Ink-2 (6.67) | **Ink** (Ink-2 3.68 fails) |
| `--text-3` | Ink-3 | Ink-3 | Wormwood | **Mist** (Sage 4.03 / Wormwood 3.83 fail) | Ink-3 (4.84) | **Ink** (Ink-3 2.67 fails) |
| `--rule` | Line | Line | Line-dark | Moss (decorative) | Line | Moss |
| `--control-border` | Line-strong | Line-strong | Line-dark / Salt | Sage (4.03) | Line-strong (3.23) | Ink-2 (3.68) |
| `--accent-text` | Gold-ink | **Ink** (Gold-ink 4.29 fails) | Gold | Salt | **Ink** (Gold-ink 4.49 fails) | Ink |
| `--primary-bg` / text | Spruce / Salt | Spruce / Salt | Gold / Ink | Gold / Ink (Gold on Pine 3.91 ≥ 3:1 as a boundary) | Spruce / Salt | Spruce / Salt |
| focus | Ink ring + Gold edge | same | Gold ring | Gold ring (3.91) | Ink ring + Gold edge | Ink ring + Gold edge |

Rules (verified ratios above; recompute if a hex changes):

- **Pine** is the forest-forward plane for major editorial sections (§2.6). Keep forms, captions-as-data and domain colours off Pine; errors there fall back to Salt + alert icon.
- **Sage** is a calm grouping ground for short display content only — no forms, no captions, no domain colours.
- **Forest Mist** is a pale forest-tinted alternative to Salt/Mist; everything that works on Salt works here except Gold-ink text.
- The photo header switches its own ground from `photo` to `light` when it turns solid (§11.2), so it re-themes through these roles.

---

## 3. Typography

### 3.1 Families

| Token          | Stack                                                                     | Files                                                                |
| -------------- | ------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| `--font-sans`  | `"Commissioner", "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif` | One variable file (wght 100–900, slnt −12–0, FLAR 0–100, VOLM 0–100) |
| `--font-serif` | `"Literata", Georgia, "Times New Roman", serif`                           | Variable roman + italic (opsz 7–72, wght 200–900)                    |
| `--font-mono`  | `"IBM Plex Mono", ui-monospace, "SF Mono", Menlo, Consolas, monospace`    | Static 400, 500                                                      |

All three are SIL Open Font License 1.1 (verified from each font's licence name record) and cover Kazakh Cyrillic (Әә Ғғ Ққ Ңң Өө Ұұ Үү Һһ Іі) and 2021 Latin Kazakh (Ää Ğğ Ññ Öö Şş Ūū Üü İı). The full coverage audit is in `DESIGN_DIRECTION.md` §7.1.

**Verified glyph gaps to design around:**

- Commissioner has **no arrows** (→ ← ↗), so use SVG icons.

- Literata has no ↗.

- None of the three has U+202F (narrow no-break space). If number formatting (`Intl.NumberFormat`) emits U+202F as a group separator for `kk` or `ru`, normalise it to U+00A0 (present in all three). Otherwise the browser substitutes a fallback font for that one character. Test the output on target browsers.

- All three have **₸** (tenge sign), **«»**, **№** and **°**.

Fallback faces carry measured metric overrides (`Commissioner Fallback` on Arial: size-adjust 100.4%, ascent 101.3%, descent 20.5%; `Literata Fallback` on Georgia: 108.1%, 108.9%, 28.5%) so the font swap barely moves layout (`src/styles/fonts.css`). Number formatting is done explicitly (NBSP grouping, decimal comma) in `src/lib/format.ts`, because some browsers lack Kazakh/Russian `Intl` data and fall back to English.

### 3.2 Roles

| Role              | Family        | Settings                                                                                            |
| ----------------- | ------------- | --------------------------------------------------------------------------------------------------- |
| Display (Atlas)   | Commissioner  | wght 250 (xl) or 300 (l, m); `font-variation-settings: "FLAR" 100`; tracking −0.02em; sentence case |
| Headings          | Commissioner  | wght 400; FLAR 50; tracking −0.01em                                                                 |
| Interface         | Commissioner  | wght 400 (text) or 500 (buttons, active nav); FLAR 0; tracking 0                                    |
| Label (eyebrow)   | Commissioner  | wght 500; 13 px; uppercase; tracking +0.08em; **≤ 3 words**, true category labels only              |
| Reading           | Literata      | wght 400; `font-optical-sizing: auto`; italic for water names and Latin species names               |
| Lead (standfirst) | Literata      | wght 350                                                                                            |
| Data and caption  | IBM Plex Mono | 400; `font-variant-numeric: tabular-nums`                                                           |

### 3.3 Scale

The scale is fluid between a 360 px and a 1440 px viewport: `clamp(min, intercept + slope·vw, max)`. Instrument UI uses **fixed** sizes so map panels don't reflow while you resize.

| Token               | Min → max (px) | CSS value                                         | Line height | Use                                                             |
| ------------------- | -------------- | ------------------------------------------------- | ----------- | --------------------------------------------------------------- |
| `--text-display-xl` | 40 → 112       | `clamp(2.5rem, 1rem + 6.667vw, 7rem)`             | 1.02        | Home hero headline only                                         |
| `--text-display-l`  | 34 → 80        | `clamp(2.125rem, 1.167rem + 4.259vw, 5rem)`       | 1.05        | Page titles (h1), editorial band                                |
| `--text-display-m`  | 30 → 56        | `clamp(1.875rem, 1.333rem + 2.407vw, 3.5rem)`     | 1.08        | Section headlines (h2) in the Atlas register, domain index rows |
| `--text-heading-l`  | 26 → 40        | `clamp(1.625rem, 1.333rem + 1.296vw, 2.5rem)`     | 1.15        | h2 in content pages                                             |
| `--text-heading-m`  | 21 → 28        | `clamp(1.3125rem, 1.167rem + 0.648vw, 1.75rem)`   | 1.2         | h3, entry titles                                                |
| `--text-heading-s`  | 18 → 20        | `clamp(1.125rem, 1.083rem + 0.185vw, 1.25rem)`    | 1.3         | h4                                                              |
| `--text-lead`       | 19 → 24        | `clamp(1.1875rem, 1.083rem + 0.463vw, 1.5rem)`    | 1.45        | Standfirst (Literata)                                           |
| `--text-body`       | 17 → 19        | `clamp(1.0625rem, 1.021rem + 0.185vw, 1.1875rem)` | 1.6         | Reading text (Literata)                                         |
| `--text-ui`         | 16             | `1rem`                                            | 1.4         | Interface text, buttons, nav                                    |
| `--text-ui-s`       | 14             | `0.875rem`                                        | 1.4         | Dense UI, map panel metadata, helper text                       |
| `--text-label`      | 13             | `0.8125rem`                                       | 1.3         | Eyebrows (uppercase)                                            |
| `--text-caption`    | 13             | `0.8125rem`                                       | 1.45        | Place captions, credits, coordinates (Mono)                     |

No text below 13 px, anywhere.

### 3.4 Long-word rule (measured)

At a 360 px viewport with 16 px gutters, the text column is **328 px**. Measured widths in Commissioner Light (FLAR 100, −0.02em) give these maximum font sizes before a single word overflows:

| Word                         | Language | Max size at 328 px |
| ---------------------------- | -------- | ------------------ |
| «табиғатының» (11 chars)     | kk       | 55 px              |
| «Жануарлардың» (12)          | kk       | 47 px              |
| «Атмосфералық» (12)          | kk       | 48 px              |
| «водохозяйственного» (18)    | ru       | 35 px              |
| «достопримечательности» (21) | ru       | 30 px              |

Rules:

1. `--text-display-xl` (40 px minimum) is used only for headlines whose longest word is **≤ 13 characters in both languages**. Editors check this; the copy in `HOMEPAGE_PLAN.md` complies.

2. Otherwise use `--text-display-l` (34 px minimum), which fits words up to about 18 characters.

3. Safety net on all headings: `overflow-wrap: break-word`. Add `hyphens: auto` with `lang="ru"` (Russian has browser hyphenation dictionaries; Kazakh does not, so don't rely on hyphenation for `kk`).

4. Navigation, layer names and buttons **wrap**. They are never truncated with an ellipsis. The longest current layer name, «Тіршілік ету ортасы, жануарлардың, құстардың және балықтардың қоныс аудару жолдары» (`map/MAP_LAYERS.md`), must display in full.

### 3.5 Measure

| Token              | Value   | Use                                           |
| ------------------ | ------- | --------------------------------------------- |
| `--measure`        | `38rem` | Reading text (≈ 64–68 characters of Literata) |
| `--measure-narrow` | `28rem` | Standfirsts beside images, captions           |

### 3.6 Typography in code

- **Roles are utilities** (defined once in `base.css` with `@utility`): `t-display-xl`, `t-display-l`, `t-display-m`, `t-heading-l`, `t-heading-m`, `t-heading-s`, `t-lead`, `t-lead-sans`, `t-body`, `t-label`, `t-caption`, `t-hydronym` (water names and Latin species names). Each sets family, weight, flare, tracking, size and line height together — use them, don't rebuild them from parts.
- **Headings:** `<Heading level={2} size="display-m">` — the semantic level and the visual size are independent (§17.2). One h1 per page; never skip levels.
- **Scale tokens as utilities:** `text-display-l`, `text-ui`, `text-ui-s`, `text-caption` set size **and** line height. To set only the size (keep the inherited line height) use `text-(length:--text-ui)`.
- **Interface text** is plain `text-ui` / `text-ui-s` in Commissioner; flare 0 is the body default.

---

## 4. Spacing

Base unit **4 px** — Tailwind's spacing scale (`p-4` = 16 px). The design tokens map onto it:

| Design token | px | Tailwind | Design token | px | Tailwind |
| --- | --- | --- | --- | --- | --- |
| space-1 | 4 | `1` | space-7 | 48 | `12` |
| space-2 | 8 | `2` | space-8 | 64 | `16` |
| space-3 | 12 | `3` | space-9 | 96 | `24` |
| space-4 | 16 | `4` | space-10 | 128 | `32` |
| space-5 | 24 | `6` | space-11 | 192 | `48` |
| space-6 | 32 | `8` | | | |

Use only these steps. (`--space-1…8` still exist as CSS variables for `map.css` until the map page migrates, §19.)

Fluid layout spacing:

| Token           | Min → max | CSS value                                 | Use                                     |
| --------------- | --------- | ----------------------------------------- | --------------------------------------- |
| `--gutter`      | 16 → 80   | `clamp(1rem, -0.333rem + 5.926vw, 5rem)`  | Page side margin (16 px on phones)      |
| `--grid-gap`    | 16 → 24   | `clamp(1rem, 0.833rem + 0.741vw, 1.5rem)` | Column gap                              |
| `--section-y`   | 64 → 128  | `clamp(4rem, 2.667rem + 5.926vw, 8rem)`   | Standard section padding                |
| `--section-y-l` | 96 → 192  | `clamp(6rem, 4rem + 8.889vw, 12rem)`      | Atlas sections around major photography |

In code: `px-(--gutter)`, `gap-x-(--grid-gap)`, `py-(--section-y)` — or `<Section spacing="default|large">` and `<Container>` (§17.1), which apply them for you.

Instrument register: use only space-1 to space-6 (Tailwind `1`–`8`).

---

## 5. Containers

| Token              | Max width         | Use                                                                         |
| ------------------ | ----------------- | --------------------------------------------------------------------------- |
| `--container-text` | `46rem` (736 px)  | Long-form pages (About, Privacy): `--measure` text plus room for side notes |
| `--container-content` | `76rem` (1216 px) | Standard content                                                         |
| `--container-wide` | `90rem` (1440 px) | Atlas layouts, the footer                                                   |
| full-bleed         | 100vw             | Photography, the editorial band, the map                                    |

Containers are centred with `--gutter` padding. Photography escapes the container and text never does. In code: `<Container size="text|content|wide">` (§17.1); the outer widths are tokens `--max-w-text|content|wide` (content width + both gutters).

---

## 6. Grid and breakpoints

| Range       | Columns | Notes                                            |
| ----------- | ------- | ------------------------------------------------ |
| < 640 px    | 4       | Single-column flow; images full-bleed            |
| 640–1023 px | 8       | Two-column splits begin                          |
| ≥ 1024 px   | 12      | Asymmetric Atlas layouts; map side panel appears |

Tailwind breakpoints (rem, so they follow the user's font size): `sm` 40rem (640) · `lg` 64rem (1024) · `xl` 80rem (1280) · `2xl` 90rem (1440). `md` is removed — it is not a system boundary. Use `max-lg:` etc. for below-breakpoint rules.

Atlas layout conventions (12 columns):

- Section heading: columns 1–7. Standfirst: columns 1–5 or 8–12.

- Text-led split: text in columns 2–6, image bleeding from column 7 to the viewport edge.

- Image-led split: image from the viewport edge to column 7, text in columns 9–12.

- Never centre a symmetric text stack in Atlas sections except the footer sign-off.

- **In code:** `<Split a gap b startCol>` builds these splits (§17.1): `a={7} gap={1} b={4}` → 1–7 | 9–12; `a={4} gap={1} b={7}` → 1–4 | 6–12; `startCol={2} a={6} gap={1} b={4}` → 2–7 | 9–12.

Use **container queries** for components that appear in different widths (index rows, entries, panels), so they adapt to their slot, not to the viewport.

---

## 7. Borders, radius, elevation

### 7.1 Borders

| Token               | Value                                | Use                                                            |
| ------------------- | ------------------------------------ | -------------------------------------------------------------- |
| `--border-hairline` | `1px solid var(--color-line)`        | Separators between index rows, footer columns                  |
| `--border-control`  | `1px solid var(--color-line-strong)` | Inputs, selects, outlined buttons, unselected selectable tiles |
| `--border-selected` | `2px solid var(--color-ink)`         | Selected tile or row (with a check icon; never colour alone)   |
| `--border-error`    | `2px solid var(--color-error)`       | Invalid input (with an error message)                          |

### 7.2 Radius

| Token              | Value | Use                                                                                       |
| ------------------ | ----- | ----------------------------------------------------------------------------------------- |
| `--radius-0`       | `0`   | **Default**: images, sections, entries, panels, menus                                     |
| `--radius-control` | `2px` | Buttons, inputs, selects, tags, checkboxes                                                |
| `--radius-round`   | `50%` | True circles only: map zoom buttons, status dots, the step markers in the fishing stepper |

No pill shapes. No radius above 2 px on any rectangle. In code: `rounded-control` (2 px) and `rounded-full` (true circles only). Borders: `border-b border-(--rule)` (hairline), `border border-line-strong` (control).

### 7.3 Elevation

There are no shadows in the Atlas register. One token exists for the Instrument register:

| Token            | Value                                                           | Use                                                                                   |
| ---------------- | --------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| `--shadow-float` (`shadow-float`) | `0 1px 2px rgb(18 24 21 / .16), 0 4px 16px rgb(18 24 21 / .12)` | Elements that float **over the map canvas** (panel, zoom, legend), and dropdown menus |

### 7.4 Focus

Focus is always visible for keyboard users (`:focus-visible`), and never removed. It is global (`base.css`) and follows the ground (§2.7); components only adjust the offset (e.g. `focus-visible:-outline-offset-2` on full-width rows).

| Ground                    | Ring                                                                                                                                                                             |
| ------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Light (Salt, Paper, Mist) | `outline: 2px solid var(--color-ink); outline-offset: 2px; box-shadow: 0 0 0 2px var(--color-gold);` (a gold edge, a gap, then an ink ring; the ink provides the ≥ 3:1 contrast) |
| Dark (Spruce) and photos  | `outline: 2px solid var(--color-gold); outline-offset: 2px;` (7.24:1 on Spruce)                                                                                                  |

---

## 8. Buttons

### 8.1 Variants

| Variant       | Light ground                                                                                 | Dark ground or photo                                                                              | Use                                                      |
| ------------- | -------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- | -------------------------------------------------------- |
| **Primary**   | Spruce fill, Salt text (14.67:1); hover: Ink fill                                            | **Gold fill, Ink text** (8.03:1); hover: `#DDB14E` (Gold mixed 15% toward Salt; Ink on it 8.97:1) | The one main action in a view. **At most one per view.** |
| **Secondary** | Transparent, `--border-control`, Ink text; hover: Mist fill                                  | Transparent, 1px Salt border, Salt text; hover: Spruce-2 fill                                     | Alternative actions                                      |
| **Outline**   | Transparent, 1px `currentColor` border, inherited text; hover: `--hover-fill`              | Same (follows the text colour)                                                                   | Quiet control on photo/dark chrome — the header sign-in only |
| **Text**      | Ink label + 16 px arrow icon; hover: underline plus the arrow nudges (`MOTION_SYSTEM.md` §6) | Salt label                                                                                        | Tertiary and "more" actions; links styled as actions     |
| **Icon**      | 40 or 44 px square (circular only on the map), with an `aria-label`                          | Same                                                                                              | Zoom, close, menu                                        |

### 8.2 Sizes

| Size        | Height                                 | Padding (horizontal) | Text                    |
| ----------- | -------------------------------------- | -------------------- | ----------------------- |
| L           | 56 px                                  | 28 px                | `--text-ui`, wght 500   |
| M (default) | 48 px                                  | 24 px                | `--text-ui`, wght 500   |
| S           | 40 px; 44 px under `(pointer: coarse)` | 16 px                | `--text-ui-s`, wght 500 |

Every button has a minimum target of 44 × 44 px on touch devices. Corners use `--radius-control` (2 px). Labels are sentence case and verb-first: «Картаны ашу», «Жалғастыру», «Кіру».

### 8.3 States

- **Hover:** a fill change only. No lift and no shadow.

- **Active:** inset by 1 px (`translateY(1px)`) for 100 ms.

- **Focus:** §7.4.

- **Disabled:** Ink-3 text on a Mist fill with no border, plus a visible **reason** next to it. For example, the fishing flow's «Далее» (`COMPONENTS.md` #23) explains which selection is still missing.

- **Loading:** the label stays, a 2 px indeterminate bar runs along the bottom edge (a static bar with reduced motion), and the button gets `aria-busy="true"`.

### 8.4 Icon conventions (in code: `<Icon>` sizes `s` 1em · `m` 1.25em · `l` 24 px · `xl` domain size; `nudge="x|diag"`)

| Icon     | Meaning                                                                      | Required companion                                                           |
| -------- | ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| →        | Goes to another page in Tabigat                                              | —                                                                            |
| ↗        | Opens an external site in a new tab (Telegram, orman.gharysh.kz, app stores) | Visually hidden text: «(жаңа бетте ашылады)» / «(откроется в новой вкладке)» |
| Lock     | Requires EDS sign-in (`/portal/services`)                                    | Visible text «Кіру қажет» / «Требуется вход» in lists                        |
| Download | A file (instruction PDFs, `pages/INSTRUCTIONS.md`)                           | File type and page count, for example «PDF · 36 бет»                         |

### 8.5 In code

`<Button href? type? variant="primary|secondary|outline|text" size="s|m|l" icon? iconPosition? iconSize?>` (§17.3). It renders `<a>` with `href`, otherwise `<button>`. Default icon: → for links, ↗ for external links (which also get `target="_blank"`, `rel="noopener"` and the localized "opens in a new tab" note), none for buttons. The class recipe is `buttonClass(variant, size)` in `src/components/ui/classes.ts`, shared with DOM built in TypeScript.

---

## 9. Links

| Kind                                     | Rest                                                                                                        | Hover / focus                                                |
| ---------------------------------------- | ----------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| **Inline (reading text)**                | Ink text; underline 1 px `currentColor`, `text-underline-offset: 0.18em`                                    | Underline 2 px, colour Gold-ink (on light) or Gold (on dark) |
| **Standalone (nav, index rows, footer)** | No underline; position and arrow make it clear it's a link                                                  | Underline 1 px                                               |
| **Place caption link**                   | Mono, Ink-3, ↗ icon                                                                                         | Ink; underline                                               |
| **Current page (nav)**                   | `aria-current="page"`; wght 500 plus a 2 px Gold bar under the label (on dark) or a 2 px Ink bar (on light) | —                                                            |

Link text must make sense out of context: «Орман ресурстарын картадан ашу», not «Толығырақ» repeated three times.

In code: `<Link href variant="inline|standalone|plain" icon="auto|arrow|none">` (§17.3). External links (another host than tabigat.gov.kz) are detected automatically.

---

## 10. Cards → entries, rows, panels

The system has **no general-purpose card**. It has four specific patterns.

### 10.1 Entry (borderless)

Image (3:2 or 4:5, `--radius-0`) → place caption (Mono) → title (`--text-heading-m`) → an optional one-line description. No background, border or shadow. The whole entry is clickable through the title link's stretched `::after`, so screen readers hear one link. Hover: the image scales to 1.03 and the title gets an underline. **Component:** `<Entry>` (§17.4) — use for collections of places, pages or stories; never for navigation lists.

### 10.2 Index row

The main pattern for grouping large amounts of information (domains, services, layers, regions, contacts).

```

──────────────────────────────────────────────────────────────────────────── hairline

 [icon] Label (heading-m or display-m)            meta (ui-s / mono)      →

──────────────────────────────────────────────────────────────────────────── hairline

```

- Minimum height 64 px (Atlas) or 48 px (Instrument). Full row clickable.

- Hover: Mist fill, or a domain tint for domain rows; the arrow nudges.

- **Selected** (Instrument): `--border-selected` on the left edge (4 px), a check icon and `aria-selected` / `aria-checked`.

- **Linked highlight** (`data-hot`, e.g. region list ⇄ outline map): Mist fill + a 3 px Gold inside edge.

- **Component:** `<IndexList>` + `<IndexRow>` (§17.4), densities `default` (64 px) · `roomy` (Atlas headline rows) · `snug` (56 px) · `compact` (48 px lists).

### 10.3 Panel (surface)

A Paper surface with `--border-control` or `--shadow-float` (over the map), and `--radius-0`. Use it for forms, the map side panel, the contacts information block (`COMPONENTS.md` #14) and the sign-in form (`COMPONENTS.md` #16). Panels hold tools, not marketing content. No shared component yet — the map's panels live in `map.css` (§19).

### 10.4 Selectable tile

For choices that are better shown as images, such as the fishing water bodies (`COMPONENTS.md` #21). Image + title, `--border-control`. When selected: `--border-selected`, a check icon in the corner, and radio semantics (`role="radio"` within a `radiogroup`, or a native radio input). Not built yet — build it with the fishing flow, from `Photo` + native radios, following §17 conventions.

---

## 11. Navigation

### 11.1 Global header: information architecture

Every destination in the current header (`NAVIGATION.md`) is kept. The proposal regroups them to reduce nine top-level items to five primary items plus two controls.

| Proposed slot                                     | Contains                                                                                                                 | Current source              |
| ------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ | --------------------------- |
| Logo                                              | Home                                                                                                                     | `TABIGAT.GOV.KZ` logo       |
| **Карта / Карта**                                 | `/map` (new route for the map; see `HOMEPAGE_PLAN.md` D1)                                                                | Previously the root route   |
| **Сервистер / Сервисы ▾**                         | Fishing permit → `/online-buy-fishing`; 2-billion-trees map ↗ (orman.gharysh.kz); Poymay.kz (Google Play ↗, App Store ↗) | Services dropdown (3 items) |
| **Мемлекеттік қызметтер / Госуслуги** + lock icon | `/portal/services` (redirects to sign-in when unauthenticated)                                                           | «Қызметтер / Услуги»        |
| **Платформа туралы / О платформе**                | `/about`                                                                                                                 | Same                        |
| **Анықтама / Справка ▾**                          | Instructions `/instructions`; Contacts `/contacts`; Feedback ↗ (Telegram)                                                | Three separate header items |
| Language                                          | ҚАЗ / РУС                                                                                                                | Language selector           |
| **Кіру / Войти**                                  | `/login`                                                                                                                 | «КІРУ» button               |

**Label clarity (proposal, needs owner sign-off):** today «Сервистер» and «Қызметтер» both translate as "services", and nothing tells them apart. The proposal keeps «Сервистер» for public online services and renames the sign-in-gated item «Мемлекеттік қызметтер» with a lock icon. Russian equivalents need the same review.

The internal `/feedback` form route exists but the header currently points to Telegram (`SITE_MAP.md`). The redesign keeps Telegram as the header target, as today. Whether the `/feedback` form should also be linked (for example, in the footer) is an open question (`HOMEPAGE_PLAN.md` D5).

### 11.2 Header variants

| Variant         | Where                                   | Spec                                                                                                                                                                                    |
| --------------- | --------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Over photo**  | Home hero, editorial heroes             | Transparent; Salt text; monochrome Salt logo; a Spruce scrim at 0→40% from the top, 160 px tall (legibility only). When the first Section (its `sentinel`) reaches the header, it becomes **Solid light**: `scripts/motion.ts` switches its `data-ground` from `photo` to `light`. |
| **Solid light** | Atlas pages after scroll, content pages | Salt background, `--border-hairline` bottom, Ink text. Height 72 px (desktop) / 64 px (mobile).                                                                                         |
| **Instrument**  | `/map`, fishing flow, sign-in           | Spruce background, Salt text. Height **56 px** to give the map space. Same items; the «Карта» item is marked current.                                                                   |

### 11.3 Behaviour

- Dropdowns open on click or Enter/Space (hover opening is optional for pointer devices, with a 150 ms intent delay), close on Esc and outside click, and return focus to their trigger. They use disclosure button semantics (`aria-expanded`), not ARIA menu roles, because the items are links.

- **Language switch:** a two-option segmented control «ҚАЗ | РУС». Both options are always visible and the current one has `aria-current="true"` and wght 500. Each option links to _*the same page*_ in the other locale (`/kk/...` ↔ `/ru/...`). Pages set `lang="kk"` or `lang="ru"` and include `hreflang` alternates.

- **Header widths (measured).** At 16 px Commissioner, the full Kazakh header (logo, five items, chevrons, lock, language, «Кіру») needs about **1,300 px** of content width, about 1,375 px with the page gutters at that size. Russian needs about 1,130 px. So:

  \- **≥ 1440 px (`2xl`):** full header.

  \- **640–1439 px (compact):** logo, «Карта», the language control, «Кіру» and a menu button. The other items move into the menu sheet described below.

  \- **< 640 px:** as described in the next bullet.

  Never shrink the type or truncate labels to make the full header fit.

- **Mobile (< 640 px):** logo, a «Карта» icon button, and a menu button. The menu opens as a full-screen **Spruce sheet**: items in `--text-display-m` (Commissioner Light, FLAR 100), sub-items expanded inline, and language and sign-in pinned to the bottom. It traps focus, closes on Esc, locks body scroll and restores focus on close. (Current mobile navigation is UNKNOWN per `NAVIGATION.md`, so this is new behaviour.)

- **Skip link:** the first focusable element, «Негізгі мазмұнға өту» / «Перейти к основному содержанию». On `/map` it also offers «Карта басқаруына өту» (skip to map controls).

### 11.4 Domain icons (custom) — `<Icon name="d-forest">`, coloured via `<DomainMark>`

Five 24 px line icons (1.5 px stroke, square caps), drawn for Tabigat:

| Domain        | Motif                                                                                                     |
| ------------- | --------------------------------------------------------------------------------------------------------- |
| Ecology       | Wind lines over a horizon (air, the environment)                                                          |
| Forest        | A narrow columnar **Schrenk spruce** silhouette (distinctively Tien Shan, unlike a generic triangle tree) |
| Animal world  | A **saiga** head in profile (the nose makes it unmistakable)                                              |
| Water         | Two horizontal wave lines                                                                                 |
| Natural fires | A flame reduced to two strokes                                                                            |

### 11.5 Footer (new)

There is no global footer today (`COMPONENTS.md` lists only the Poymay footer inside the fishing flow). The proposed footer is additive: a Spruce ground with Wormwood and Salt text, using `--container-wide`.

Columns:

1. Logo and a one-sentence description of the platform (from the About page).

2. Карта and the five domains (deep links).

3. Сервистер and Мемлекеттік қызметтер.

4. Платформа туралы, Нұсқаулар, Байланыс, Feedback ↗.

5. Legal: Privacy (`/privacy`), Responsibility (`/responsibility`).

Plus the language control. The Poymay footer inside the fishing flow stays as it is (`NAVIGATION.md`).

**Components (§17.6):** `<SiteHeader variant="photo|light|instrument">`, `<SiteFooter>`, `<DisclosureMenu>` + `<MenuItem>` / `<MenuGroup>`, `<LangSwitch>`, `<Brand tone="mono|color|auto">`, `<SkipLink>`.

---

## 12. Imagery treatment

### 12.1 Aspect ratios

| Ratio                           | Use                                           |
| ------------------------------- | --------------------------------------------- |
| 16:9 (desktop) → 4:5 (mobile)   | Home hero                                     |
| 21:9 (≥ 1024 px) → 4:5 (mobile) | Editorial band                                |
| 3:2                             | Landscape entries, domain images              |
| 4:5                             | Portrait entries, detail frames               |
| 1:1                             | Avoid; only for app-store-style service icons |

Mobile crops are **art-directed** with `\<picture>` and separate source crops, not automatic centre crops.

### 12.2 Treatment rules

- Square corners, no borders, no shadows, no filters, no duotone, no colour overlays.

- The only overlay allowed is the legibility scrim from §2.5.

- Placeholder while loading: a solid fill of the image's dominant colour, stored in metadata. No blur-up effect, no shimmer.

- `object-fit: cover` with `object-position` from the image's focal point.

### 12.2A Forest-led photography direction

Approximately 60% of the site's overall photographic atmosphere should come from forest and woodland environments where the page content allows it. Prefer geographically credible Kazakhstan imagery:

- Schrenk spruce and Tien Shan woodland;
- pine forests and forested mountain slopes;
- mist between trees and low cloud in mountain woodland;
- sunlight through canopy rather than artificial green overlays;
- aerial forest landscapes;
- forest meeting rivers, lakes or steppe;
- close botanical and bark textures used sparingly;
- wildlife shown inside authentic habitat rather than isolated stock portraits.

Photography should feel **documentary, cinematic, calm, premium and geographically real**.

Avoid:

- generic stock forests with no Kazakhstan connection;
- oversaturated green processing;
- sustainability clichés (hands holding seedlings, people hugging trees, generic eco icons);
- fake-looking AI nature imagery;
- decorative leaves scattered through the interface;
- filters, duotones or green colour washes.

The visual system should suggest a **digital environmental atlas / field guide**, not a forestry corporation, camping brand or tourism landing page.

### 12.3 Place caption format

Set in IBM Plex Mono, `--text-caption`, Ink-3 (Wormwood on Spruce or photos with a scrim).

```

kk:  Шарын шатқалы · Алматы облысы · 43,35° с. е. 79,08° ш. б. · Фото: А. Автор     Картадан көрсету ↗

ru:  Чарынский каньон · Алматинская область · 43,35° с. ш. 79,08° в. д. · Фото: А. Автор     Показать на карте ↗

```

- Coordinates use 2 decimal places, a decimal comma, and the locale's hemisphere abbreviations. (The Kazakh abbreviations «с. е. / ш. б.» must be confirmed by the editor.)

- Water names in captions use Literata italic, following the cartographic convention (`DESIGN_DIRECTION.md` §7.3).

- On narrow screens, the caption wraps to two lines: place and region on line one, coordinates, credit and link on line two.

### 12.4 Image metadata (per asset)

```yaml

id: charyn-autumn-01

place: { kk: "Шарын шатқалы", ru: "Чарынский каньон" }

region: { kk: "Алматы облысы", ru: "Алматинская область" }

coords: [43.35, 79.08] *# decimal degrees, WGS84*

credit: "А. Автор"

licence: "…" *# written licence reference*

alt: { kk: "…", ru: "…" }

focal: { desktop: "50% 40%", mobile: "60% 45%" }

horizon: 0.48 *# fraction from top; text must sit above it*

dominant: "#8C5A3C"

scrim: 0 *# 0, 0.55 or 0.65 after contrast check*

season: autumn

domain: water | forest | animal | ecology | fire | null

```

### 12.5 Delivery

- Formats: AVIF, then WebP, then JPEG. Widths: 480, 768, 1080, 1440, 1920, 2560. Always set accurate `sizes`.

- Always set `width` and `height` attributes, or `aspect-ratio`, so images never cause layout shift.

- `loading="lazy"` on everything except the LCP image. The LCP image gets `fetchpriority="high"` and is never hidden by an entrance animation (`MOTION_SYSTEM.md` §2.3).

### 12.6 Editorial image/text compositions

| Composition | Component | Rules |
| --- | --- | --- |
| **Page hero** | `<PageHero size="full|page">` | Full-bleed photo; h1 in the sky (`display-xl` home, `display-l` other pages); lead + actions low over land/water; place caption along the bottom; sticky curtain + ≤ 3.5% drift; photo settles once and is never hidden (LCP). One per page. |
| **Media band** | `<MediaBand>` | Full-bleed 4:5 → 21:9 photo; eyebrow + h2 in the sky; body copy and caption **below** on the page ground (never body text on a photo); horizon-opening reveal — at most one per viewport. |
| **Split with image** | `<Split>` + `<Photo aspect>` | Text-led or image-led 12-column split (§6); the image never carries text. |
| **Cross-fade stage** | `<CrossfadeStage>` + triggers | A sticky photo panel that follows the hovered/focused row (desktop); on touch each row carries its own image. |
| **Entry grid** | `<Entry>` | Borderless photo + title collections (§10.1). |

Every photograph used by these is a `Photo` from the manifest (§12.4) and carries its place caption unless it is decorative relative to adjacent text.

---

## 13. Where tokens live

`src/styles/theme.css` **is** the token block — one `@theme static` declaration that emits every token as a `:root` CSS variable *and* generates the matching Tailwind utilities. This document lists the values (§2–§7); the file is what code reads. Do not copy tokens elsewhere.

| Namespace in `@theme` | Example utility | Notes |
| --- | --- | --- |
| `--color-*` | `bg-salt`, `text-ink-3`, `border-line-strong`, `bg-pine`, `text-domain-water` | Core, forest (§2.1A), gold, domain, status. Default palette cleared. |
| `--font-*` | `font-sans`, `font-serif`, `font-mono` | |
| `--text-*` (+ `--line-height`) | `text-display-l`, `text-ui-s`, `text-caption` | Size **and** line height; `text-(length:--text-ui)` for size only. |
| `--tracking-*` | `tracking-display`, `tracking-label` | |
| `--breakpoint-*` | `sm:` `lg:` `xl:` `2xl:` | `md` removed. |
| `--radius-control`, `--shadow-float` | `rounded-control`, `shadow-float` | |
| `--container-*` | used through `--max-w-*` by `<Container>` | |
| `--ease-*` | `ease-standard`, `ease-reveal`, `ease-out`, `ease-in` | |
| `--animate-*` + keyframes | `animate-settle`, `animate-rise`, `animate-fade-in`, `animate-drop-in`, `animate-progress` | `MOTION_SYSTEM.md` §2 |

Fluid and motion values without a Tailwind namespace live in the same file under `:root` and are used with the variable shorthand: `--gutter`, `--grid-gap`, `--section-y(-l)`, `--measure(-narrow)`, `--max-w-*`, `--size-domain-icon`, `--header-h(-instrument)`, `--dur-*`, `--reveal-distance(-s)`, `--stagger`, `--hover-scale`.

A dark theme for the whole site is **out of scope for v1**. Dark _*sections*_ (Spruce) are part of the system, and the token names allow a full theme to be added later.

---

## 14. Responsive principles

1. **Mobile first, with content parity.** Every function available on desktop is available on mobile. Nothing is hidden for small screens; it is reorganised.

2. **The map on mobile:** the map is full-screen under the 56 px Instrument header, and layers, search and filters live in a **bottom sheet** with three heights (peek 96 px, half, full). It is drag-operable _*and*_ button-operable (a toggle for keyboard and switch users). Current mobile behaviour is UNKNOWN (`pages/HOME_MAP.md`, "Responsive Behavior"), so this is new.

3. **Reflow at 320 CSS px** without horizontal scrolling (WCAG 1.4.10). Designs are drawn at 360 and must also pass at 320, and at 200% and 400% zoom.

4. **Touch:** targets ≥ 44 × 44 px under `(pointer: coarse)`; no hover-only information; hover effects wrapped in `@media (hover: hover)`.

5. **Type** is fluid in the Atlas register and fixed in the Instrument register. The long-word rule (§3.4) applies at every size.

6. **Landscape phones:** heroes use `min-height: min(100svh, 56rem)` and never lock exactly to `100vh`, so the browser's UI bars don't hide content.

7. **Test matrix:** 320, 360, 390, 768, 1024, 1280, 1440 and 1920 px; both locales; reduced motion on and off; Windows high-contrast / `forced-colors` mode (system colours replace tokens, so check that focus and selected states survive).

---

## 15. Tailwind CSS implementation rules

### 15.1 Source of truth

Tailwind CSS is the **primary styling system for redesigned components**, but the semantic CSS custom properties in §13 remain the canonical design tokens.

Use Tailwind as a thin implementation layer over the Tabigat system:

```astro
<section class="bg-salt text-ink">            <!-- theme token utilities -->
<div class="px-(--gutter) py-(--section-y)">   <!-- fluid tokens via variable shorthand -->
```

Implemented this way: the tokens are declared in Tailwind v4's `@theme`, so `bg-salt`, `bg-spruce`, `text-ink` and `text-display-l` exist and **resolve to the approved semantic token** (§13). Never use a generic Tailwind palette value; the defaults are removed.

Do not create two sources of truth.

### 15.2 New component styling

New redesigned UI should use Tailwind utilities for:

- layout and grid;
- spacing;
- typography;
- semantic colours;
- borders and radii;
- responsive behavior;
- hover, focus-visible, active, disabled and selected states;
- simple transitions and reduced-motion variants.

Prefer:

```astro
<Section spacing="default"><Container> … </Container></Section>
<!-- which render: py-(--section-y) relative z-1 / mx-auto w-full max-w-(--max-w-wide) px-(--gutter) -->
```

instead of creating a page-specific class solely to reproduce those declarations.

### 15.3 Plain CSS exceptions

Plain CSS remains appropriate for:

- `@font-face` definitions and metric overrides;
- the global token block;
- base/reset behavior;
- browser/forced-colors fixes that are clearer in CSS;
- third-party map/GIS library requirements and unavoidable overrides;
- complex keyframes or scroll-driven behavior that Tailwind cannot express clearly;
- print rules if added later.

Do **not** create large page-specific files such as `About.css`, `Contacts.css` or `Home.css` for redesigned UI.

Existing third-party GIS/map CSS does not need to be rewritten merely for stylistic consistency.

### 15.4 No default-Tailwind aesthetic

Do not reach for generic framework patterns such as:

- `rounded-xl` / `rounded-2xl`;
- `shadow-lg` marketing cards;
- default blue/emerald/green palettes;
- generic pill badges;
- repetitive `grid of cards` layouts;
- gradients added because they are easy to express.

The approved Tabigat rules still apply: mostly square geometry, no general-purpose cards, no Atlas shadows, restrained colour, strong editorial typography and large photography.

### 15.5 Responsive utilities

The design system's breakpoint logic remains authoritative:

- `< 640 px`: 4-column / single-flow mobile register;
- `640–1023 px`: 8-column range;
- `≥ 1024 px`: 12-column Atlas layout;
- `≥ 1280 px`: large desktop refinements;
- `≥ 1440 px`: full desktop navigation and wide layouts.

Configure or use Tailwind breakpoints so they correspond to these approved boundaries. Do not silently change the IA because Tailwind ships different defaults.

Components that need to respond to their **container**, not the viewport, should continue using container queries.

### 15.6 Variants and accessibility

Use Tailwind variants where they improve clarity:

- `hover:` only where hover exists;
- `focus-visible:` for keyboard focus;
- `active:` for press feedback;
- `disabled:` for disabled controls;
- data/ARIA variants for selected and expanded state;
- `motion-reduce:` for reduced-motion alternatives;
- `forced-colors` support where necessary.

No interaction may depend on colour or hover alone.

### 15.7 Arbitrary values

Arbitrary values are allowed where the editorial system genuinely needs a precise value:

```tsx
className = "text-[clamp(2.5rem,1rem+6.667vw,7rem)]";
```

However, if the same arbitrary value appears repeatedly, promote it to a semantic token or shared utility. Repetition is evidence that it belongs in the system.

### 15.8 Component extraction

Extract a component when it represents a real recurring UI pattern, not merely to shorten a `className`.

Good candidates include:

- global header variants;
- section heading / standfirst compositions;
- index rows;
- entries;
- map panels;
- button variants;
- place captions;
- image reveal wrappers;
- language controls;
- map/domain selectors.

Do not create a generic `Card` component; §10 intentionally has no general-purpose card.

### 15.9 Motion

Use Tailwind/CSS for simple transitions such as opacity, transform, underline, colour and small image scale changes.

Sophisticated scroll storytelling continues to follow `MOTION_SYSTEM.md`. Do not add GSAP, Framer Motion, Lenis or another motion dependency unless an actual implementation limitation is demonstrated and documented.

All motion respects `prefers-reduced-motion`.

### 15.10 Conventions in this codebase (learned while extracting the home page)

1. **One source per CSS property.** Tailwind does not resolve two utilities that set the same property by class order. A component's base, size and variant class strings must never both set, e.g., `gap`, `px`, `text-*` size, `border-color` or `display`. Expose a prop instead (`IndexRow rowGap`, `DomainMark gap`, `Button variant`).
2. **Display belongs to the component.** To show/hide a component per breakpoint, wrap it: `<span class="hidden sm:contents"><Button …/></span>` — don't pass `hidden` into a component whose root sets `inline-flex`.
3. **Literal class maps.** Tailwind only generates classes it can read in source. Map props to whole class strings (`Split`'s `lg:col-span-*`, `domainTextClass`) — never build `lg:col-span-${n}`.
4. **Shared recipes for TypeScript-built DOM.** `src/components/ui/classes.ts` (buttons, notices, progress, checkboxes) and `src/scripts/map/dom.ts` `icon()` are the TypeScript twins of the Astro components. Use them; don't copy class strings.
5. **No scoped `<style>` in redesigned components.** Page-specific layout is utilities in the page component. (Scoped styles also cannot reach elements rendered by child components — the source of several bugs during extraction.)
6. **Inline `style` only for per-item data** (photo focal points, horizon, dominant colour from the manifest). Everything else is a class.
7. **Arbitrary values once; tokens when repeated** (§15.7): repeated values were promoted to `--max-w-*` and `--size-domain-icon`.
8. **Verify by pixels.** Refactors of approved pages are compared against screenshots at 390 / 1024 / 1280 / 1440 px in both locales; intentional differences are listed in the change report.

---

## 16. Forest-forward implementation audit

Before a redesigned page is considered complete, verify all of the following:

1. **Identity:** the page unmistakably belongs to the same forest-led Tabigat system as the homepage.
2. **Content truth:** forest art direction has not replaced or distorted the actual subject of the page.
3. **Balance:** visual atmosphere is broadly forest-led without making every control green.
4. **Palette:** aesthetic forest tokens and domain/data tokens are not confused.
5. **Photography:** imagery is strong, geographically credible and not generic eco stock.
6. **Editorial restraint:** no unnecessary cards, pills, shadows, gradients or decorative clutter have appeared.
7. **Tailwind:** new UI is utility-first and uses semantic tokens; large page-specific CSS has not been introduced.
8. **Typography:** Commissioner, Literata and IBM Plex Mono retain their assigned roles.
9. **Accessibility:** contrast, focus, reflow, touch targets, reduced motion and non-colour state cues still pass.
10. **Responsive:** desktop, tablet and mobile preserve content parity and the approved information hierarchy.
11. **Performance:** hero/LCP imagery, lazy loading, font delivery and motion stay within the performance strategy.
12. **Map integrity:** decorative forest styling never recolours backend layer symbology or weakens map readability.

The target is **a premium digital environmental atlas of Kazakhstan with a sophisticated forest-led identity** — not a SaaS dashboard, NGO template, forestry-company website, camping brand or national-park tourism page.

---

## 17. Component library

The approved home page is built entirely from these primitives; every remaining page must be too. Paths are under `src/components/`. Props in the component files are typed and commented — this table is the map.

### 17.1 Layout

| Component | Use | Key props |
| --- | --- | --- |
| `layout/Section` | Every Atlas section: one idea, one ground, standard vertical rhythm; slides over a sticky hero | `ground` (§2.7) · `spacing="default|large|none"` · `rule` · `sentinel` (photo header turns solid here) · `labelledby` |
| `layout/Container` | Centred content width with the gutter | `size="text|content|wide"` · `as` |
| `layout/Split` | The asymmetric 12-column two-column layout | `a` `gap` `b` `startCol` · `gapY` · `gapX` · `stack` · `stickyEnd` · `endFrom="desktop"` · slots `start`, `end` |
| `layout/SectionHeader` | Eyebrow → heading → lead, revealed as a group | `eyebrow` `title` `titleId` `lead` `level` `size` `titleClass` `leadMeasure` |
| `layout/HeaderSentinel` | Marks where the photo header turns solid (used by `Section sentinel`) | — |

### 17.2 Typography and labels

| Component | Use | Key props |
| --- | --- | --- |
| `ui/Heading` | Any heading: level and size independent | `level` `size` `id` |
| `ui/Eyebrow` | True category label, optional leading icon (slot `icon`) | `as` |
| `ui/DomainMark` | Domain icon in its colour (+ name) | `domain` `size="s|m|l|xl"` `tone="color|mono"` `gap` |

Typography roles are utilities (§3.6).

### 17.3 Actions

| Component | Use | Key props |
| --- | --- | --- |
| `ui/Button` | Actions; `<a>` with `href` | `variant="primary|secondary|outline|text"` `size="s|m|l"` `icon` `iconPosition` `iconSize` `external` `disabled` |
| `ui/Link` | Inline reading links, standalone links, plain links styled by a parent | `variant="inline|standalone|plain"` `icon="auto|arrow|none"` `nudge` `external` |
| `ui/SkipLink` | First focusable element on every page (and the map's controls) | `href` |
| `ui/Icon` | Sprite icon | `name` `size` `nudge="x|diag"` `label` |

### 17.4 Lists, entries, steps

| Component | Use | Key props |
| --- | --- | --- |
| `ui/IndexList` | Container for index rows | `reveal` (rows stagger in) · `columns={2}` |
| `ui/IndexRow` | The main grouping pattern (§10.2) | `href` `title` `meta` `icon="auto|arrow|download|none"` `iconSize` `density` `rowGap` `sideGap` `divider` `srSuffix` · slots `leading`, default, `meta`, `below`, `before`, `after` |
| `ui/Entry` | The only card — borderless (§10.1) | `href` `title` `text` `photo` `aspect` `caption` |
| `ui/Steps` | Numbered steps — **real sequences only** | `items` `label` `columns` |

### 17.5 Media

| Component | Use | Key props |
| --- | --- | --- |
| `media/Photo` | Every photograph (§12) | `photo` `sizes` `widths` `priority` `aspect` `caption` `motion="settle"` `decorative` `mapZoom` |
| `media/PlaceCaption` | The signature caption (§12.3) | `photo` `zoom` `as` `linkAlign` |
| `media/PageHero` | Page hero (§12.6) | `photo` `title` `lead` `size="full|page"` `curtain` `parallax` · slot `actions` |
| `media/MediaBand` | Cinematic band (§12.6) | `photo` `title` `titleId` `level` `reveal` · slots `eyebrow-icon`, `eyebrow`, default (copy) |
| `media/CrossfadeStage` | Sticky cross-fading photo panel | `name` `items` `sizes` · triggers: `data-crossfade-target` + `data-crossfade-key` |

### 17.6 Navigation

| Component | Use | Key props |
| --- | --- | --- |
| `nav/SiteHeader` | The global header on every page | `variant="photo|light|instrument"` `route` |
| `nav/DisclosureMenu` + `MenuItem` / `MenuGroup` | Header dropdowns (disclosure, not ARIA menu) | `id` `label` `align` `triggerClass` |
| `nav/LangSwitch` | ҚАЗ \| РУС, keeps the map view | `route` |
| `nav/Brand` | The existing logo + wordmark | `tone="mono|color|auto"` |
| `nav/SiteFooter` | The global footer | `route` |

### 17.7 Forms (Instrument register)

| Component | Use | Key props |
| --- | --- | --- |
| `form/Field` | Label/legend + control + hint + hidden error (`data-error-for`) | `label` `for` `group` `hint` `error` `errorKey` |
| `form/Select`, `form/TextInput` | Native controls, 44 px, shared `controlClass` | native attributes |
| `form/Checkbox` | Checkbox row | native attributes · slot `leading` |
| `form/SegmentedControl` | Radio group drawn as joined buttons | `name` `label` `options` `value` |

Errors are text with an icon; `aria-invalid="true"` thickens the border to 2 px Error. Keep forms on Salt, Paper, Mist or Forest Mist (§2.7).

### 17.8 Tabs

`ui/Tabs` (`name` `label` `tabs` `selected`) + `ui/TabPanel` (`id` `selected`). Roving tabindex, ←/→/Home/End; selection dispatches `tabs:change`; `selectTab(list, name)` from `scripts/ui/tabs.ts` for programmatic selection.

### 17.9 Feedback

`ui/Notice` (`tone="info|error|success"` `live`) — icon + text, never colour alone. The indeterminate progress bar (`progressClass`) and toast are class recipes in `ui/classes.ts` (used by the map).

### 17.10 Motion

`motion/Reveal` (`variant="group|rows|horizon"`) and the motion utilities — see `MOTION_SYSTEM.md` §12.

### 17.11 Behaviour scripts (`src/scripts/`)

| Script | Does |
| --- | --- |
| `motion.ts` | Scroll reveals (Atlas only) and the photo header's solid/ground switch |
| `ui/disclosure.ts` | Dropdowns and popovers: toggle, exclusive, Esc, outside click, focus return |
| `ui/dialog.ts` | Modal sheet: focus trap, Esc, scroll lock, focus restore |
| `ui/tabs.ts` | WAI-ARIA tabs |
| `ui/crossfade.ts` | Cross-fade stages and their triggers |
| `ui/linked-highlight.ts` | `data-link-group` / `data-link-key` items highlight together (`data-hot`) |

---

## 18. Building a new page

1. **Route and locale.** Add `src/pages/<route>.astro` (Kazakh, unprefixed) and the `[locale]` variant; render through `BaseLayout` with `register="atlas"` (editorial) or `"instrument"` (tools).
2. **Header.** `SiteHeader variant="photo"` if the page opens with a `PageHero`, otherwise `"light"`; `"instrument"` for tool pages.
3. **Compose sections** from §17: `PageHero size="page"` (optional, one) → `Section` + `Container` + `SectionHeader` + `Split` / `IndexList` / `MediaBand` / `Entry` → `SiteFooter`. Give the first Section after a photo hero `sentinel`.
4. **Grounds for rhythm.** Alternate Salt with Mist, Forest Mist, Pine and Spruce planes to reach the forest-forward balance (§2.6) — through grounds and photography, never by colouring controls.
5. **Content.** Real strings from `src/i18n/` (mark new copy `new`), real places from the photo manifest, live data from the API — never invented statistics.
6. **Page-specific layout** is utilities on the page's own elements; no new global CSS, no scoped `<style>`.
7. **Verify** (§16 audit + §14 test matrix): type check, build, both locales, 320–1920 px, reduced motion, keyboard, `forced-colors`; screenshot review.

---

## 19. Known exceptions and migration debt

| Item | Why it exists | Plan |
| --- | --- | --- |
| `src/styles/map.css` | The map's own chrome (panel layout, layer tree, active layers, results, floating controls, identify) — mostly DOM built in TypeScript — and OpenLayers overrides | Migrate to utilities when the map page is redesigned; keep OpenLayers overrides as plain CSS (§15.3) |
| `--space-1…8`, `--border-*`, `--radius-round` CSS variables | Used by `map.css` | Remove with the map migration |
| Panel (§10.3) and Selectable tile (§10.4) components | Not needed by the home page | Build with the map / fishing-flow redesigns |
| Domain icons | Drawn by hand for the prototype | Illustrator pass before launch |

