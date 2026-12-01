# Tabigat Redesign — Homepage Plan

Status: **proposal for approval**. Written on 2026-10-06. No production code yet.
Uses: [`DESIGN_DIRECTION.md`](DESIGN_DIRECTION.md), [`DESIGN_SYSTEM.md`](DESIGN_SYSTEM.md), [`MOTION_SYSTEM.md`](MOTION_SYSTEM.md).
Product facts come from `tabigat-documentation/` (README, SITE_MAP, NAVIGATION, COMPONENTS, pages/HOME_MAP, map/MAP_OVERVIEW, map/MAP_LAYERS).

All Kazakh and Russian copy below is **draft** and must be reviewed by a native-speaking editor. Where the product already has a label, the plan uses that label verbatim.

---

## 1. The route decision (D1)

**Today:** the root route `/` *is* the interactive map. There is no editorial home page, and map states (category, search mode, region, layers, zoom) do not change the URL (`SITE_MAP.md`, "Root map: route vs UI state").

### Option A: Atlas home at `/`, map at `/map` (recommended)

- `/`, `/kk` and `/ru` become the Atlas home page described in this document.
- The map moves, **with every state and control intact**, to `/map`, `/kk/map` and `/ru/map`.
- The «Карта» item is the first item in the header on every page, and the hero's primary action opens the map, so getting to the map from anywhere takes one click.

### Option B: map-first home at `/`, with editorial content below (rejected)

The map would fill the first viewport at `/` and the Atlas sections would follow underneath.

**Why A over B:**

1. **Scroll conflict.** A full-viewport map captures wheel and touch gestures for zoom and pan. Page scrolling past it requires "cooperative gestures" (Ctrl+wheel to zoom, two fingers to pan). That is a real usability cost for the map's everyday users and a trap on mobile.
2. **`CLAUDE.md`: "Animation must never make the functional map harder to use."** The motion direction (reveals, a sticky hero, cross-fades) cannot live safely on the same page as the map. Separate routes give a clean boundary (`MOTION_SYSTEM.md` §1, principle 6).
3. **Performance.** The map renderer is heavy. Option A lets the home page reach LCP on a photograph without loading the map stack, and `/map` loads only the map.
4. **No broken links.** Because current map states don't appear in the URL, there are no existing deep links into map states to break. A bookmark to `/` lands on a home page whose first action is the map.
5. **Addressable map state.** Moving the map to its own route is the natural moment to give it URL state (D3), which the home page's deep links need anyway.

**Cost of A:** returning map users take one extra click from `/`. This is mitigated by the header «Карта» item, the hero action, and deep links from every domain, region and place on the home page.

**Nothing is removed under either option.** Every header destination, service, layer, filter, search mode and legal link in the documentation stays reachable (the checklist is in §11).

---

## 2. What the home page must do

The home page serves these audiences (`DESIGN_DIRECTION.md` §1). Its tasks are listed in priority order, and the section order follows them.

| # | Visitor task | Where it's served |
|---|---|---|
| 1 | Open the map | Header «Карта»; hero primary action |
| 2 | Go straight to a domain's data (ecology, forest, animal world, water, fires) | §5 Five domains |
| 3 | See their own region on the map | §7 Regions |
| 4 | Get a fishing permit or reach another service | §8 Services; header «Сервистер» |
| 5 | Sign in for government services | §8; header «Мемлекеттік қызметтер» and «Кіру» |
| 6 | Understand what Tabigat is and whose data it shows | §9 About and help |
| 7 | Learn how to use the map, or contact someone | §9; header «Анықтама» |

---

## 3. Page outline

| § | Section | Register | Ground | Primary content source |
|---|---|---|---|---|
| 4 | Header + Hero | Atlas | Photograph | `README.md`, `NAVIGATION.md` |
| 5 | Five domains | Atlas | Salt | `map/MAP_LAYERS.md`, `README.md` |
| 6 | Seasonal spotlight (editorial band) | Atlas | Full-bleed photograph | `map/MAP_LAYERS.md` (existing layers only) |
| 7 | Regions | Atlas → Instrument hand-off | Salt | `map/MAP_OVERVIEW.md` (the «Облыс» filter) |
| 8 | Services | Atlas | Mist | `SITE_MAP.md`, `NAVIGATION.md`, `COMPONENTS.md` |
| 9 | About and help | Atlas | Salt | `README.md`, `SITE_MAP.md` (instructions assets) |
| 10 | Footer | — | Spruce | `SITE_MAP.md` |

The rhythm is photograph → functional → photograph → functional → functional → quiet → dark. Emotional sections and useful sections alternate, so the page never feels like a brochure or a link directory.

```
┌──────────────── HERO (photo, sticky curtain) ────────────────┐
│ header over photo · headline in the sky · map action · caption│
└───────────────────────────────────────────────────────────────┘
┌──────────────── FIVE DOMAINS (salt) ──────────────────────────┐
│ index rows (left)              │ cross-fading photo (right)   │
└───────────────────────────────────────────────────────────────┘
┌──────────────── SEASONAL SPOTLIGHT (full-bleed photo) ────────┐
│ horizon reveal · one domain · one layer link · caption        │
└───────────────────────────────────────────────────────────────┘
┌──────────────── REGIONS (salt) ───────────────────────────────┐
│ Kazakhstan oblast map (left)   │ region index (right)         │
└───────────────────────────────────────────────────────────────┘
┌──────────────── SERVICES (mist) ──────────────────────────────┐
│ heading + photo                │ service rows; fishing 1-2-3-4│
└───────────────────────────────────────────────────────────────┘
┌──────────────── ABOUT AND HELP (salt) ────────────────────────┐
│ what the platform is           │ instructions · contacts      │
└───────────────────────────────────────────────────────────────┘
┌──────────────── FOOTER (spruce) ──────────────────────────────┐
└───────────────────────────────────────────────────────────────┘
```

---

## 4. Header + Hero

**Purpose:** say what Tabigat is in one line, show the land, and open the map.

### Content

| Element | kk (default) | ru |
|---|---|---|
| h1 | Қазақстан табиғаты — картада | Природа Казахстана — на карте |
| Standfirst | Экология, орман ресурстары, жануарлар дүниесі, су ресурстары және табиғи өрттер туралы мемлекеттік деректер — бір интерактивті картада. | Государственные данные об экологии, лесных ресурсах, животном мире, водных ресурсах и природных пожарах — на одной интерактивной карте. |
| Primary action | Картаны ашу | Открыть карту |
| Secondary (text link) | Онлайн сервистер (→ §8) | Онлайн-сервисы |
| Place caption | e.g. Қорғалжын · Ақмола облысы · [coords] · Фото: [author] · Картадан көрсету ↗ | (localised) |

- The headline's longest word is 8 characters (kk) and 10 (ru), so `--text-display-xl` is allowed (`DESIGN_SYSTEM.md` §3.4).
- The standfirst restates the five domains the About page names (`README.md`, "What Tabigat is"). It is factual, not promotional.
- **Seasonal photograph** (`DESIGN_DIRECTION.md` §6.2): spring wild tulips, summer gold steppe, autumn Altai larch, winter snow steppe. It is chosen by date at build time or on the client, with no backend.

### Layout, desktop (≥ 1024 px; full header shown from 1440 px, compact header below that, per `DESIGN_SYSTEM.md` §11.3)

```
┌──────────────────────────────────────────────────────────────────────────────────────┐
│ [logo]  Карта  Сервистер▾  Мемлекеттік қызметтер🔒  Платформа туралы  Анықтама▾   ҚАЗ|РУС  [Кіру] │
│                                                                                      │
│   Қазақстан табиғаты —                                                               │
│   картада                                          (sky: calm field for type)        │
│                                                                                      │
│   Экология, орман ресурстары, жануарлар дүниесі,                                     │
│   су ресурстары және табиғи өрттер туралы мемлекеттік                                │
│   деректер — бір интерактивті картада.                                               │
│                                                                                      │
│   [ Картаны ашу ]    Онлайн сервистер →                                              │
│                                                                                      │
│ ─────────────────────────────── horizon (≈ 48%) ──────────────────────────────────── │
│                                (steppe / land)                                       │
│                                                                                      │
│ Қорғалжын · Ақмола облысы · 50,4° с. е. 69,2° ш. б. · Фото: …        Картадан көрсету ↗ │
└──────────────────────────────────────────────────────────────────────────────────────┘
  height: min(100svh, 56rem) · text block in columns 2–7 · photo full-bleed 16:9
```

- Header: the **over-photo** variant (`DESIGN_SYSTEM.md` §11.2) with the monochrome Salt logo (pending D4 in `DESIGN_DIRECTION.md`).
- The text block sits above the horizon line, in the sky. The primary action is **Gold fill / Ink text** (the dark-ground and photo variant), the only gold on screen.
- The place caption runs along the bottom edge, in Mono and Salt, over the land, with a scrim if the image check requires one.

### Layout, mobile (< 640 px)

```
┌──────────────────────────────┐
│ [logo]           [🗺] [≡]   │
│                              │
│ Қазақстан                    │
│ табиғаты —                   │
│ картада                      │
│                              │
│ Экология, орман ресурстары,  │
│ … бір интерактивті картада.  │
│                              │
│ [  Картаны ашу            ]  │  full-width L button
│ Онлайн сервистер →           │
│ ──────── horizon ──────────  │
│        (land, 4:5 crop)      │
│ Қорғалжын · Ақмола облысы    │
│ 50,4° с. е. … · Картадан ↗   │
└──────────────────────────────┘
```

- 4:5 art-directed crop with the horizon at about 55%, so the sky holds the type.
- On mobile, the header shows the logo, a «Карта» icon button and the menu button.

### Motion

The hero settle (`MOTION_SYSTEM.md` §3.4): the photo scales 1.04 → 1, it is never hidden, the headline reveals 200 ms after load, and the caption fades in last. The sticky curtain (§5.2) is on for viewports at least 640 px tall and wide. Parallax (§5.3): up to 8%, CSS only. With reduced motion, all of these are off.

### Accessibility

- The h1 is the headline (the logo is not a heading). The photo has meaningful alt text.
- The hero's text contrast is verified per seasonal image (`DESIGN_SYSTEM.md` §2.5) and recorded in its metadata.
- Skip link to `main`.

### Performance

- The hero image is the LCP: AVIF ≤ 200 KB at 1440 px, `fetchpriority="high"`, never lazy.
- Only Commissioner (and Plex Mono for the caption) is needed above the fold. Literata loads from §5 onward.

---

## 5. Five domains («Бес бағыт»)

**Purpose:** make the 21+ map layers understandable by showing the product's own structure, and send each visitor straight into the part of the map they care about. This is the core of the information architecture, CNW's "three pillars" pattern applied to Tabigat's five verified domains.

### Content

| Element | kk | ru |
|---|---|---|
| Eyebrow | Бес бағыт | Пять направлений |
| h2 | Картадағы деректер бес бағытқа бөлінген | Данные на карте разделены на пять направлений |
| Paragraph | Бағытты таңдаңыз — карта сол бағыттың қабаттарымен ашылады. | Выберите направление — карта откроется с его слоями. |

**Rows**, one per domain, in the order the documentation gives (`README.md`):

| Domain | Layers shown in the row (exact labels from the map; current list per `map/MAP_LAYERS.md`) | Link |
|---|---|---|
| Экология | ҚТҚ ғарыштық мониторингі · Қайталама шикізатты қабылдау пункттері · МАЖ · Экологиялық шиеленіс картасы · Қоғамдық тыңдаулар · Атмосфералық ауаның жағдайы | `/map?domain=ecology` |
| Орман ресурстары | Ормандарды кесу 2026 · Орман шекаралары · ЕҚТА · 2 миллиард ағаш отырғызу · Туристік инфрақұрылым | `/map?domain=forest` |
| Жануарлар дүниесі | Аңшылық шаруашылықтары · Тіршілік ету ортасы, жануарлардың, құстардың және балықтардың қоныс аудару жолдары · Балық шаруашылығы объектілері | `/map?domain=animal` |
| Су ресурстары | Су объектілері · Су шаруашылығы аудандастыру объектілері | `/map?domain=water` |
| Табиғи өрттер | Негізгі қабаттар · Өрт қауіптілігі картасы · Қауіпті аймақтар · Болжам және ауа райы жағдайы · Өртке қарсы шаралар | `/map?domain=fire` |

- **Domain names:** take the exact Kazakh and Russian labels from the live map configuration. The names above are draft translations of the documented English domain names.
- **Layer lists and counts are data, not copy.** The layer set changes over time: «Ормандарды кесу 2026» was added recently and «Термальные точки» is unstable (`map/MAP_LAYERS.md`, "Inventory caveat"). Rows read the layer names and the count («6 қабат» / «6 слоёв») from the same layer configuration the map uses, at build time or runtime. **Never hard-code them.** If the configuration is unavailable, the row shows the domain name and link only.
- The layer names in each row are **not individually linked** in v1 (one link per row keeps the list simple for keyboard and screen-reader users). Per-layer deep links can come later, once D3 is in place.

### Layout, desktop

```
┌──────────────────────────────────────────────────────────────────────────────────┐
│ БЕС БАҒЫТ                                                                        │
│ Картадағы деректер бес бағытқа бөлінген                                         │
│ Бағытты таңдаңыз — карта сол бағыттың қабаттарымен ашылады.                    │
│                                                                                  │
│ ──────────────────────────────────────────────┐ ┌─────────────────────────────┐ │
│ [◇] Экология                       6 қабат  → │ │                             │ │
│     ҚТҚ ғарыштық мониторингі · МАЖ · …        │ │   photo for the hovered or  │ │
│ ──────────────────────────────────────────────│ │   focused domain (4:5),     │ │
│ [♠] Орман ресурстары               5 қабат  → │ │   sticky while the list     │ │
│     Ормандарды кесу 2026 · Орман шекаралары … │ │   scrolls                   │ │
│ ──────────────────────────────────────────────│ │                             │ │
│ [♞] Жануарлар дүниесі              3 қабат  → │ │                             │ │
│     Аңшылық шаруашылықтары · …                │ │                             │ │
│ ──────────────────────────────────────────────│ │                             │ │
│ [≈] Су ресурстары                  2 қабат  → │ │                             │ │
│     Су объектілері · …                        │ └─────────────────────────────┘ │
│ ──────────────────────────────────────────────│  Қайыңды көлі · Алматы облысы … │
│ [ᐃ] Табиғи өрттер                  5 қабат  → │  (place caption for the photo)  │
│     Өрт қауіптілігі картасы · …               │                                 │
│ ──────────────────────────────────────────────┘                                 │
└──────────────────────────────────────────────────────────────────────────────────┘
  rows: columns 1–7 · photo: columns 8–12, position: sticky · section padding --section-y-l
```

- Row: the domain icon in its domain colour (`DESIGN_SYSTEM.md` §2.3 and §11.4), the name in `--text-display-m` (Commissioner Light, flare), and the count in Mono, Ink-3. Layer names are on a second line in `--text-ui-s`, Ink-3, and **wrap rather than truncate**.
- Hover or focus on a row: the row background becomes the 12% domain tint, the arrow nudges, and the photo panel cross-fades to that domain's image.
- Domain photographs (`DESIGN_DIRECTION.md` §6.1), for example: Ecology, clear steppe air or Aral shore; Forest, Schrenk spruce on Ile-Alatau; Animal world, a saiga herd in Betpak-Dala; Water, Kaindy or Balkhash; Fires, firebreak lines over the steppe.

### Layout, mobile

```
┌──────────────────────────────┐
│ БЕС БАҒЫТ                    │
│ Картадағы деректер бес       │
│ бағытқа бөлінген             │
│ …                            │
│ ┌──────────────────────────┐ │
│ │      photo 3:2           │ │  each row carries its own image (lazy)
│ └──────────────────────────┘ │
│ [◇] Экология          →      │
│ 6 қабат                      │
│ ҚТҚ ғарыштық мониторингі ·   │
│ МАЖ · …                      │
│ ──────────────────────────── │
│ ┌──────────────────────────┐ │
│ │      photo 3:2           │ │
│ └──────────────────────────┘ │
│ [♠] Орман ресурстары  →      │
│ …                            │
└──────────────────────────────┘
```

On touch there is no hover dependency: the image is inline and the whole block is one link.

### Motion

- Rows: the index-row reveal with the hairline draw (`MOTION_SYSTEM.md` §3.2).
- Photo: a 450 ms cross-fade on hover intent or focus (§4.3); 120 ms with reduced motion.
- The other four domain images load lazily (on first interaction or when the browser is idle).

### Accessibility

- A `<ul>` of five links. Each link's accessible name is the domain name plus "open on the map" (visually hidden text), so it doesn't repeat "→".
- The photo panel is `aria-hidden="true"` (decorative relative to the links). Its place caption is still in the DOM for sighted users.
- Domain colour always comes with its icon and name.

### Dependencies

- **D3 (map URL state):** `?domain=` must open the map with that category expanded or selected. Until D3 is in place, links open `/map` at its default state. That still works, but it is weaker.

---

## 6. Seasonal spotlight (editorial band)

**Purpose:** the page's one cinematic pause. A single place, a single domain and a single layer, matched to the season. It shows the map's data *in context*, using **only layers that already exist**, so it needs no new backend and no CMS.

### The four spotlights (static content, authored in i18n files, rotated by date)

| Season | Domain | Place (photograph) | Layer it opens (existing, `map/MAP_LAYERS.md`) | Why this season |
|---|---|---|---|---|
| Spring (Mar–May) | Су ресурстары | Ile river or Balkhash at snowmelt | Су объектілері | Snowmelt and high water |
| Summer (Jun–Aug) | Табиғи өрттер | Dry gold steppe, firebreaks | Өрт қауіптілігі картасы (+ Болжам және ауа райы жағдайы) | Peak steppe-fire season |
| Autumn (Sep–Nov) | Жануарлар дүниесі | Saiga in Betpak-Dala | Тіршілік ету ортасы, … қоныс аудару жолдары | Migration |
| Winter (Dec–Feb) | Экология | A city under winter haze, the clear steppe beyond | Атмосфералық ауаның жағдайы | The winter air-quality season in Kazakh cities |

- Copy is short: an eyebrow (the domain), an h2 of ≤ 8 words, 2–3 sentences and one link («Өрт қауіптілігі картасын ашу» / «Открыть карту пожарной опасности»).
- **No statistics or claims unless the content owner verifies them** (D6). The band explains what the layer shows and why it matters now. It doesn't invent figures.
- If a spotlight's layer disappears from the configuration (as layers sometimes do), the band hides its link and keeps the photograph and text. Better: the build fails a check so an editor notices.

### Layout, desktop

```
┌──────────────────────────────────────────────────────────────────────────────────────┐
│                                                                                      │
│                        full-bleed 21:9 photograph                                    │
│   ТАБИҒИ ӨРТТЕР                                                                       │
│   Құрғақ дала — өрт маусымы                                    (sky)                 │
│                                                                                      │
│ ────────────────────────────── horizon ──────────────────────────────────────────── │
│                                                                                      │
└──────────────────────────────────────────────────────────────────────────────────────┘
   ┌──────────────────────────────────────┐
   │ 2–3 sentences (Literata, --text-lead)│      Place caption (Mono) · Картадан көрсету ↗
   │ Өрт қауіптілігі картасын ашу →       │
   └──────────────────────────────────────┘
   text block below the image, columns 2–6 (so body text never sits on the photo)
```

Only the eyebrow and the h2 sit on the photograph (in the sky, as display text, using the 55% scrim rule if needed). Body text sits below on Salt for legibility.

### Layout, mobile

The photograph is a 4:5 crop with the eyebrow and h2 on the sky. The paragraph, link and caption follow below.

### Motion

The **horizon opening** (`MOTION_SYSTEM.md` §4.1), the page's only clip-path reveal, opens from the image's own horizon line. Parallax ≤ 8% (§5.3). The text reveals normally. With reduced motion, everything is static.

---

## 7. Regions («Өңіріңізді табыңыз»)

**Purpose:** a second way in, by place. Many visitors think in terms of their oblast, not a data domain: an angler in Almaty region, a forester in East Kazakhstan. This adapts CNW's "region list ⇄ map" pattern, but every entry opens the **real** map with the existing «Облыс» (region) filter applied (`map/MAP_OVERVIEW.md`, "Map search").

### Content

| Element | kk | ru |
|---|---|---|
| Eyebrow | Өңірлер | Регионы |
| h2 | Өңіріңізді картадан табыңыз | Найдите свой регион на карте |
| Paragraph | Облысты таңдаңыз — карта сол өңірге жақындайды. | Выберите область — карта приблизится к этому региону. |
| List | All regions **exactly as they appear in the map's «Облыс» filter**, alphabetical in the current locale. | |

The list is expected to contain 17 oblasts and 3 cities of republican significance (Astana, Almaty, Shymkent), reflecting the 2022 creation of the Abai, Jetisu and Ulytau oblasts. **Verify against the backend's region list. Don't hard-code a count.**

### Layout, desktop

```
┌──────────────────────────────────────────────────────────────────────────────────┐
│ ӨҢІРЛЕР                                                                          │
│ Өңіріңізді картадан табыңыз                                                      │
│                                                                                  │
│ ┌────────────────────────────────────────────┐   Абай облысы                  → │
│ │                                            │   Ақмола облысы                → │
│ │   simplified oblast outline map of         │   Ақтөбе облысы                → │
│ │   Kazakhstan (SVG, salt fill, line-strong  │   Алматы облысы                → │
│ │   borders); hovered or focused region      │   Атырау облысы                → │
│ │   fills Gold — gold = "here"               │   …                              │
│ │                                            │   Астана                       → │
│ │                                            │   Алматы                       → │
│ └────────────────────────────────────────────┘   Шымкент                      → │
│   map: columns 1–7                                  list: columns 9–12, 2 cols   │
└──────────────────────────────────────────────────────────────────────────────────┘
```

- Linked highlighting: hovering a list item fills its region with Gold on the SVG, and hovering a region highlights its list item. Clicking either opens `/map?region=<id>`.
- The SVG is generalised (simplified borders) and illustrative. A caption makes clear it is a navigation aid, not the data map: «Схема. Деректер картасын ашу үшін облысты таңдаңыз.»

### Layout, mobile

The SVG is shown first, full width and non-interactive (small regions are poor touch targets). The list follows as full-width index rows (48 px+ each), which are the control.

### Motion

The standard reveal for the heading and list rows. The region highlight changes colour only, at `--dur-fast`. No map animation.

### Accessibility

- **The list is the accessible control.** The SVG is `aria-hidden="true"` and its shapes are pointer-only shortcuts (`tabindex="-1"`). Keyboard and screen-reader users get a complete, simple list of links.
- Each link's accessible name is "[region] — open on the map".

### Dependencies

- **D3:** `?region=` must set the map's «Облыс» filter and zoom to it.
- **D4:** oblast boundary geometry must come from an **official, current source**. Borders are sensitive: use the boundaries the government map already uses, simplified for the illustration.

---

## 8. Services («Онлайн сервистер»)

**Purpose:** a clear, practical path to every service the product offers, with honest labels about what is public, what is external and what needs a sign-in.

### Content (all verified in `SITE_MAP.md` / `NAVIGATION.md`)

| Row | Label (current product label) | Destination | Indicator |
|---|---|---|---|
| 1 | Балық аулауға рұқсат қағазын беру | `/online-buy-fishing` | → |
| 2 | 2 миллиард ағаш отырғызу бойынша интерактивті карта | `orman.gharysh.kz` | ↗ external |
| 3 | Poymay.kz цифрлық платформасы | Google Play ↗ · App Store ↗ (store URLs UNKNOWN; obtain them, D7) | ↗ external ×2 |
| 4 | Мемлекеттік қызметтер (current label «Қызметтер / Услуги»; see D2) | `/portal/services` → sign-in when unauthenticated | 🔒 «ЭЦҚ арқылы кіру қажет» / «Требуется вход с ЭЦП» |

**Fishing permit: show the steps.** The fishing flow has four stages (`NAVIGATION.md`, "Fishing stepper"). That is a true sequence, so numbering is justified here and only here:

```
1  Балық аулау учаскесін таңдау    (ru: Выбор рыболовного участка)
2  Жеке деректерді толтыру         (ru: Заполнение персональных данных)
3  Растау және төлем               (ru: Подтверждение и оплата)
4  Жолдаманы алу                   (ru: Получение путевки)
```

The Russian labels are verified. The Kazakh labels are draft translations.

### Layout, desktop

```
┌──────────────────────────────────────────────────────────────────────────────────┐
│ (mist ground)                                                                    │
│ СЕРВИСТЕР                          ──────────────────────────────────────────────│
│ Онлайн сервистер                   Балық аулауға рұқсат қағазын беру           → │
│ Рұқсат алу, ағаш отырғызуды        1 Учаске · 2 Деректер · 3 Төлем · 4 Жолдама   │
│ бақылау және мемлекеттік           ──────────────────────────────────────────────│
│ қызметтер.                         2 миллиард ағаш отырғызу бойынша             ↗ │
│                                    интерактивті карта      orman.gharysh.kz      │
│ ┌──────────────────────┐           ──────────────────────────────────────────────│
│ │ photo 4:5            │           Poymay.kz цифрлық платформасы                 │
│ │ angler on the Ile    │           Google Play ↗   App Store ↗                   │
│ │ at dawn              │           ──────────────────────────────────────────────│
│ └──────────────────────┘           🔒 Мемлекеттік қызметтер                     → │
│ caption …                             ЭЦҚ арқылы кіру қажет                      │
│                                    ──────────────────────────────────────────────│
│  columns 1–5                        columns 7–12                                 │
└──────────────────────────────────────────────────────────────────────────────────┘
```

### Layout, mobile

Heading and paragraph, then rows (full width). The photo moves below the rows, or is omitted on screens under 400 px to keep the services within easy reach.

### Motion

Standard reveals. Row hover uses a fill and arrow nudge. Nothing else.

### Accessibility

- External links announce "opens in a new tab". The lock row states the sign-in requirement in visible text, not only with an icon.
- The fishing steps are an `<ol>` (a real order), and they are informational, not links.

---

## 9. About and help

**Purpose:** answer "what is this, and whose data is it?" and give practical help for using the map. Trust comes from plain facts.

### Content

**Left: about the platform**

| Element | kk | ru |
|---|---|---|
| Eyebrow | Платформа туралы | О платформе |
| h2 | Ұлттық деректер банкінің интерактивті картасы | Интерактивная карта Национального банка данных |
| Paragraph (Literata) | A 2–3 sentence summary of the About page: the interactive natural-resources map, associated with the National Data Bank on the state of the environment and natural resources, showing data geographically across five domains (`README.md`). Wording comes from the existing About text. | |
| Link | Платформа туралы толығырақ → `/about` | Подробнее о платформе |

**Right: help (from `SITE_MAP.md`, `/instructions` assets)**

| Row | Indicator |
|---|---|
| Тіркелу бойынша бейненұсқаулық (registration video) | ▶ Video · opens the player; no autoplay |
| Тіркелу нұсқаулығы (registration guide) | ⤓ PDF · 8 бет |
| Пайдаланушы нұсқаулығы (user instructions) | ⤓ PDF · 36 бет |
| Барлық нұсқаулар → `/instructions` | → |
| Байланыс → `/contacts` | → |
| Кері байланыс ↗ (Telegram, as the current header) | ↗ |

(The row labels for the PDFs and video are draft. Use the titles from the Instructions page.)

### Layout

Desktop: two columns (about in columns 1–6, help rows in columns 8–12) on Salt. No photograph: this is the quiet section before the footer. Mobile: stacked.

### Motion

Standard reveals only.

---

## 10. Footer

As specified in `DESIGN_SYSTEM.md` §11.5: a Spruce ground with the logo and one-sentence description; Карта plus the five domain deep links; Сервистер and Мемлекеттік қызметтер; Платформа туралы, Нұсқаулар, Байланыс and Кері байланыс ↗; legal (Privacy `/privacy`, Responsibility `/responsibility`); and the language control.

```
┌──────────────────────────────────────────────────────────────────────────────────┐
│ (spruce)                                                                         │
│ [logo]                      Карта              Сервистер          Платформа      │
│ One-sentence description    Экология           Балық аулау…       Нұсқаулар      │
│                             Орман ресурстары   2 млрд ағаш ↗      Байланыс       │
│                             Жануарлар дүниесі  Poymay.kz ↗        Кері байланыс ↗│
│                             Су ресурстары      Мемл. қызметтер 🔒                 │
│                             Табиғи өрттер                                        │
│ ──────────────────────────────────────────────────────────────────────────────── │
│ Құпиялық саясаты · Пайдаланушы жауапкершілігі                       ҚАЗ | РУС    │
└──────────────────────────────────────────────────────────────────────────────────┘
```

---

## 11. Functionality preservation checklist

Every destination in the current product, and where it lives in the redesign:

| Current (documentation) | Redesign location |
|---|---|
| Logo → home | Header logo → `/` |
| Root interactive map (`/`) with 5 categories, 21+ layers, map search, attribute search, region and district, base layers, zoom, overlays and errors (`pages/HOME_MAP.md`) | `/map`, all states preserved (D1); home §5 and §7 deep-link into it |
| About `/about` | Header, home §9, footer |
| Services dropdown: fishing, 2-billion-trees ↗, Poymay (+ stores) | Header «Сервистер ▾», home §8, footer |
| «Қызметтер / Услуги» → `/portal/services` (auth-gated) | Header «Мемлекеттік қызметтер 🔒», home §8, footer |
| Feedback → Telegram | Header «Анықтама ▾», home §9, footer |
| `/feedback` form route | Still served. Whether it is linked is D5 |
| Instructions `/instructions` (+ video, 2 PDFs) | Header «Анықтама ▾», home §9 (direct asset links), footer |
| Contacts `/contacts` (4 tabs) | Header «Анықтама ▾», home §9, footer |
| Language KZ/RU (`/kk`, `/ru`, unprefixed = kk) | Header segmented control, footer; unchanged URL scheme |
| Login `/login` (EDS / password; privacy and responsibility links) | Header «Кіру»; legal links also in the footer |
| Privacy `/privacy`, Responsibility `/responsibility` | Login page (as today) + footer |
| Online fishing flow `/online-buy-fishing` (+ its privacy policy, Poymay footer) | Unchanged routes; restyled in the Instrument register later |
| `/statistics` (ambiguous / legacy) | Not linked, matching current navigation (D8) |

---

## 12. Page-level requirements

### States

| Situation | Behaviour |
|---|---|
| Layer configuration unavailable | Domain rows show names and links without counts or layer lists. The spotlight shows without its layer link. |
| Region list unavailable | Fall back to a static list of official region names (i18n), linking to `/map` without the filter. |
| Hero image fails to load | The Spruce ground with Salt text remains fully legible (the text never depends on the image). |
| JavaScript disabled | The whole page renders in its final state. Links work. Only the cross-fade, region hover highlight and reveals are missing. |

### Landmarks and headings

`header` (with `nav`) → `main` (h1 in the hero; one h2 per section; h3 for rows only where needed) → `footer`. No skipped levels.

### SEO and sharing

Localised `<title>` and meta description per locale; `hreflang` alternates for `kk` and `ru`; the Open Graph image is the current seasonal hero (1200×630 crop) with its place caption in the alt text.

### Weight budget (first view, home)

HTML + CSS + motion JS ≤ 100 KB; fonts ≤ 170 KB; hero image ≤ 200 KB. Everything below the fold is lazy. The map stack is **not** loaded on `/` (`MOTION_SYSTEM.md` §10).

---

## 13. Decisions and dependencies

| # | Item | Owner | Recommendation / status |
|---|---|---|---|
| **D1** | Atlas home at `/`, map at `/map` | Product owner | **Option A** (§1) |
| **D2** | Rename the auth-gated «Қызметтер» to «Мемлекеттік қызметтер» + lock, to tell it apart from «Сервистер»; regroup Instructions, Contacts and Feedback under «Анықтама» | Product owner + editor | Recommended (`DESIGN_SYSTEM.md` §11.1) |
| **D3** | The map shell supports URL-addressable state: `?domain=`, `?region=`, and a place or coordinates (`?at=lat,lon,zoom`) | Frontend + map team | Required for deep links from §5, §6, §7 and every place caption. It's frontend state, but it depends on the map's filter and region values being addressable. Without it, links fall back to `/map` |
| **D4** | Official oblast boundary geometry for the illustrative SVG | Data owner | Use the source the government map uses |
| **D5** | Whether to link the internal `/feedback` form (in addition to Telegram) | Product owner | Open. The header keeps Telegram, as today |
| **D6** | An owner for seasonal spotlight copy and fact-checking | Content owner | Required before §6 ships; otherwise ship without §6 |
| **D7** | Poymay Google Play and App Store URLs | Product owner | Missing from the documentation |
| **D8** | `/statistics`: keep it unlinked | Product owner | Matches the current, ambiguous state (`SITE_MAP.md`) |
| — | Photography set (≈ 24 licensed images with metadata) | Content owner | `DESIGN_DIRECTION.md` §6.6; blocks the visual QA |
| — | Map renderer choice | Frontend + backend | Depends on the layer service formats (`DESIGN_SYSTEM.md` §0) |

---

## 14. Suggested next step

After this plan is approved, build a **static prototype of the home page** with real tokens and fonts and licensed or placeholder photography (marked as such). Validate these against it before building the map shell:

1. Kazakh and Russian copy lengths at 320 and 360 px.
2. Hero contrast on all four seasonal images.
3. The domain index cross-fade on hover, focus and touch.
4. The motion and reduced-motion behaviour.
5. Performance budgets on a throttled mid-range Android.
