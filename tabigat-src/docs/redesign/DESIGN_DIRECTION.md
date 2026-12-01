# Tabigat Redesign — Design Direction

Status: **proposal for approval**. Written on 2026-10-06, before any implementation.
Companion documents: [`DESIGN_SYSTEM.md`](DESIGN_SYSTEM.md), [`MOTION_SYSTEM.md`](MOTION_SYSTEM.md), [`HOMEPAGE_PLAN.md`](HOMEPAGE_PLAN.md).
Evidence: [`research/REFERENCE_STUDY.md`](research/REFERENCE_STUDY.md) (reference sites) and `tabigat-documentation/` (the current product).

Facts about the current product are cited to `tabigat-documentation/`. Everything else in this document is a design decision, written as one.

---

## 1. The thesis

**Tabigat is a national atlas, not a portal.**

The current product is an interactive map of natural-resource data from the National Data Bank on the state of the environment. It covers five domains: ecology, forest resources, animal world, water resources and natural fires (`tabigat-documentation/README.md`). It also includes public services (fishing permits, the 2-billion-trees map, Poymay) and government services behind an EDS sign-in (`SITE_MAP.md`).

The redesign keeps all of that. It changes how the product feels: from a government software shell to a calm, authoritative, photographic atlas of Kazakhstan. In that atlas, every picture is a real place and every place can be opened on the map.

| | |
|---|---|
| **Subject** | The land of Kazakhstan and the state data that describes it. |
| **Audience** | Citizens and visitors, anglers buying permits, forestry and wildlife staff, local officials, researchers and journalists. Kazakh-first, Russian second. Many use phones on regional mobile networks. |
| **The site's single job** | Get people to the right data on the map, or to the right service, and make five large domains of environmental information understandable along the way. |

---

## 2. Concept: «Кең дала», wide land

Six principles. Every later decision should trace back to one of them.

1. **The land first.** Photography of real Kazakh landscapes carries the emotion. Typography and interface stay quiet so the land can speak.
2. **Every image is a place.** Every photograph has a caption with its place name, region and coordinates, and a link that opens the map at that spot. This is the **signature** of the identity (see §11). It ties the editorial layer to the functional map instead of decorating it.
3. **One point of gold.** The interface has one accent, Saryarka gold, and it means one thing: *here, selected, go*. Think of a single tulip in a spring steppe. The restraint around it is what makes it visible.
4. **Two registers, one system.** The **Atlas** register (home, About, domain introductions) is editorial, spacious, photographic and lightly animated. The **Instrument** register (the map, forms, the fishing flow, sign-in) is dense, precise and still. Both share the same tokens, so the product feels like one thing.
5. **Bilingual by design.** Kazakh is the default language and Russian is equal, so layouts are built for long agglutinative Kazakh words and long Russian compounds. Neither language is the "real" one with the other squeezed in.
6. **Quiet confidence.** This is a state institution describing national resources. The tone is authoritative and calm: no fundraising urgency, no marketing gloss, no novelty for its own sake.

---

## 3. How the three references were combined

Each reference was used for exactly one job (per `CLAUDE.md`). The table shows what was taken, how it changes for Tabigat, and what was rejected. Values come from `research/REFERENCE_STUDY.md`.

| Reference | Job | Taken | Changed for Tabigat | Rejected |
|---|---|---|---|---|
| **Future Forest Company** | Visual direction | The *method*: a very small palette (one ground, one neutral, under 5% accent); large **light-weight** display type (FFC uses 300 by default and 500 for emphasis); full-bleed, naturally graded landscape photography with a low horizon; wide frames paired with tight detail frames. | The palette is rebuilt from Kazakh land: a cool salt ground instead of warm beige, and gold instead of ember orange (§8). The typeface had to change because Kazakh coverage is mandatory (§7). | Pill buttons and `rounded-2xl` cards, multi-colour audience tiles, e-commerce panels, the topographic-contour background motif (a literal FFC device), and its exact hex values and typefaces. |
| **Conservation Northwest** | Information architecture | A clear top-level grouping that the whole site hangs from; one repeated section rhythm (eyebrow → one-sentence heading → short paragraph → one action); the *same entity names* reused in nav, lists and tags; a region list paired with a map. | CNW's three pillars become Tabigat's **five verified domains**. The region list ⇄ map pattern uses Kazakhstan's real oblasts and links into the real map's region filter. Headings never skip levels (CNW jumps h2 → h5). | Donate-first chrome, a newsletter capture as the second section, testimonial carousels, repeated "Learn more" link text, and an illustrated map pretending to be data. |
| **Conservation International** | Motion | Single-pass entrances with `cubic-bezier(.22,1,.36,1)` and small travel; a ~0.45 s photo cross-fade driven by hover or selection; a CSS-only sticky "curtain" hero; motion built from CSS and IntersectionObserver with no heavy library and no smooth-scroll hijacking. | All motion is gated by `prefers-reduced-motion`, including the JS-driven parts (CI leaves its spring transforms ungated). Motion **stops at the edge of the map**. | Autoplay background video, infinite pulse, heartbeat and marquee loops, 3–5 s text-fill sweeps, and spring-driven transforms with no reduced-motion gate. |

The result should not read as any of the three. Visitors should see Kazakhstan, not a UK forestry brand, a Pacific Northwest NGO or a global charity.

---

## 4. Visual philosophy

- **Scale is the subject.** Kazakhstan is the ninth-largest country in the world. Its defining visual experience is distance: an unbroken steppe horizon, a ridge 100 km away, a lake you cannot see across. The layout expresses that with generous negative space, wide images and long horizontal lines, and very few things on screen at once.
- **Restraint is the luxury.** The premium feel comes from precision (exact spacing, exact type, exact crops), not from effects. If an element doesn't help someone understand the land or reach the data, it is removed.
- **Information is honoured, not hidden.** The product holds 21+ map layers, region filters, attribute search and services (`map/MAP_LAYERS.md`, `map/MAP_OVERVIEW.md`). The atlas layer makes these understandable. It never buries them behind marketing.
- **Calm and still by default.** Motion is used only where it helps a story (Atlas). The Instrument register is still on purpose.

---

## 5. Art direction

### 5.1 Composition rules

1. **Type lives in the sky.** Over photography, headlines sit in the sky or another calm area and never cross the horizon line. Choose and crop images so there is a calm field for type. If an image has no calm field, it carries no type.
2. **Low horizon for heroes, high horizon for detail.** Hero and band images keep the horizon at 35–55% from the top, so a large sky leaves room for a headline. Detail frames (grass, bark, water surface, an animal) can fill the frame.
3. **Wide frame + tight frame.** Pair every wide landscape with a close detail from the same place or domain: feather grass with the steppe, spruce bark with the Ile-Alatau slope, ice crystals with the Kaindy surface. This is FFC's pairing method applied to Kazakh subjects.
4. **Asymmetry over symmetry.** Text blocks start off-centre (grid columns 2–4) and images run to one edge or bleed. Centred, symmetric hero stacks are the exception.
5. **One idea per viewport.** One section has one message and at most one primary action.

### 5.2 The two registers in practice

| | Atlas | Instrument |
|---|---|---|
| Where | Home, About, Instructions intro, domain introductions, the editorial band | `/map`, fishing flow, sign-in, contacts directory, feedback form |
| Density | Spacious; 96–192 px between sections | Compact; 8–24 px rhythm |
| Type | Commissioner Light with flare (display), Literata (reading) | Commissioner without flare at fixed UI sizes |
| Photography | Full-bleed and dominant | Small and functional (for example, fishing water-body tiles) or none |
| Colour | Salt and spruce grounds, gold for the one action | Salt and paper surfaces, gold only for *selected* or *current* |
| Motion | Scroll reveals, photo cross-fades, one sticky hero | State transitions only (150–240 ms), no scroll-linked effects |

---

## 6. Photography direction

Photography is the single most important visual asset. Without real, excellent photographs of Kazakhstan, the direction fails, so sourcing is a project workstream in its own right (§6.6).

### 6.1 Subjects, by the five domains

| Domain | Subjects (real Kazakh places and species) |
|---|---|
| **Ecology** | Clear air over the steppe and the polluted haze over a winter city (both, honestly); salt flats and the drying and restored shores of the North Aral; recycling points and public-hearing rooms photographed with dignity, documentary not stock |
| **Forest resources** | Schrenk spruce (*Picea schrenkiana*) on the Ile-Alatau slopes; the ribbon pine forests near Semey; Burabay pines and granite; saxaul in the desert; wild apple forests (*Malus sieversii*) in the Alatau foothills; tree-planting work for the 2-billion-trees programme |
| **Animal world** | Saiga in Betpak-Dala (as distant herds: texture and scale, not close-up portraits); snow leopard (irbis) terrain and pelage detail; argali and kulan in Altyn-Emel; goitered gazelle; flamingos on Lake Tengiz (Korgalzhyn); Caspian seal; fish and fishing on rivers and reservoirs |
| **Water resources** | Lake Balkhash with its two-colour shoreline; Kolsai lakes; Kaindy's submerged spruce; Alakol; Markakol; the flat Caspian shore; the Ile, Syrdarya and Ertis rivers; irrigation canals and reservoirs |
| **Natural fires** | Steppe after a burn; firebreak lines seen from above; ranger and fire crews at work; seasonal dry grass in July and August. Documentary and calm, never sensational flames used as spectacle |

Landscape range across the site: steppe (Saryarka, Torgai, Betpak-Dala), mountains (Tien Shan, Altai, Zhetysu Alatau), canyons and deserts (Charyn, Altyn-Emel, Mangystau, Ustyurt, Bozzhyra), forests, lakes and rivers.

### 6.2 Seasons

Kazakhstan's seasons are extreme and visually distinct, so the hero photograph changes with the season. This is a static asset set chosen by date and needs no backend.

| Season | Window (approx.) | Subject |
|---|---|---|
| Spring | Apr–May | Wild tulips in the steppe and the Alatau foothills; green steppe; snowmelt rivers |
| Summer | Jun–Aug | Gold feather-grass steppe under a high sky; mountain lakes |
| Autumn | Sep–Oct | Altai larch gold; harvested steppe; saiga migration country |
| Winter | Nov–Mar | Snow steppe; frozen Kaindy; spruce in snow |

### 6.3 Light and grade

- **Dry, high, clear light.** Kazakhstan is continental and arid, and the light is hard and bright. Keep that clarity; don't push for a moody, misty, northern-European feel.
- **True colour, slightly restrained.** Each place keeps its own colour: Charyn stays ochre and red, Kaindy stays turquoise, Saryarka stays straw gold. Desaturate overall by a small amount (about 5–10%) to keep the page calm, but never remove a place's character.
- **No:** HDR halos, teal-and-orange grading, crushed blacks, oversaturated drone colour, heavy vignettes, colour overlays, duotones.

### 6.4 People

People appear as scale and stewardship: a ranger on a ridge, an angler on a riverbank, a planting crew. They are photographed in place, with consent, and never posed for stock. Folkloric staging (eagle hunters in costume for the camera, yurts as tourism props) belongs to tourism marketing, not a national data atlas, so the site doesn't use it.

### 6.5 Captions, credit and alt text

- Every photograph carries a **place caption**: place name, region, coordinates and photographer credit (format in `DESIGN_SYSTEM.md` §12). Where the map can open at a location, the caption includes «Картадан көрсету» / «Показать на карте».
- Alt text describes what is actually in the frame ("A saiga herd crossing flat spring steppe under a pale sky"), never "beautiful landscape".

### 6.6 Sourcing rules

- **Only real, identifiable Kazakh locations.** Never use a Western stand-in (Alpine lakes, Scandinavian forests, American canyons).
- **No AI-generated or composited imagery.** This is a state data portal, and an invented landscape undermines trust and the "every image is a place" signature.
- Licensed photography from Kazakh photographers, protected-area administrations and ministry archives, with written licences that cover web use. Stock images are allowed for prototypes only and must be replaced before launch.
- The minimum launch set is about **24 images**: 4 seasonal heroes, 5 domains × 2 (wide + detail), 4–6 editorial band images and 4 service images. Each needs a mobile crop and focal metadata.

---

## 7. Typography direction

### 7.1 The hard constraint: Kazakh glyph coverage

Tabigat is Kazakh-first. A typeface without **Ә Ғ Қ Ң Ө Ұ Ү Һ І** is disqualified, however good it looks. Kazakhstan is also moving to a Latin alphabet, so the 2021 Latin letters (**Ä Ğ Ñ Ö Ş Ū Ü İ ı**) were checked too.

Coverage was verified by reading the character map of each font file served by Google Fonts and the `google/fonts` repository on 2026-10-06:

| Result | Typefaces |
|---|---|
| **Kazakh Cyrillic and Latin both covered** | Commissioner, Literata, Source Serif 4, Piazzolla, Spectral, Alegreya, Noto Serif Display, Cormorant, EB Garamond, Ysabeau, Lora, PT Serif, Onest, Golos Text, Geologica, IBM Plex Sans, Inter, Inter Tight, Rubik, Roboto Flex, Mulish, Raleway, IBM Plex Mono, PT Mono, Fira Code |
| **Kazakh letters missing (disqualified)** | Fraunces, Instrument Serif, Playfair Display, Newsreader, Young Serif, Gloock, Bona Nova, Manrope, Hanken Grotesk, Wix Madefor Text, Albert Sans, Schibsted Grotesk, Instrument Sans, Unbounded, Jost, JetBrains Mono, Spline Sans Mono, Martian Mono, Red Hat Mono |

Several of the most fashionable "editorial" faces of the moment are on the disqualified list. That is useful: it keeps Tabigat away from the default look by necessity, not just by taste.

### 7.2 The chosen voices

| Role | Typeface | Why |
|---|---|---|
| **Display and interface** | **Commissioner** (variable: weight 100–900, slant, *flare* 0–100, volume; SIL OFL) | A light, open grotesque that echoes FFC's "large light type" lesson. Its **flare axis** adds a faint chiselled swelling at stroke ends, like letters cut into stone (the petroglyphs of Tamgaly are part of Kazakhstan's own visual history). It covers Kazakh Cyrillic and Latin, plus ₸, «», № and °. |
| **Reading** | **Literata** (variable: optical size 7–72, weight 200–900, with italics; SIL OFL) | A warm book serif designed for long screen reading. It makes About texts and domain introductions feel editorial, not bureaucratic. Its Қ, Ң and Ұ were the best-drawn of the serifs tested. |
| **Data and captions** | **IBM Plex Mono** (400/500; SIL OFL) | The atlas voice for coordinates, layer codes, dates, counts and photo credits. Tabular figures and a technical calm. |

**One typographic system, not three fonts:** in Commissioner, the flare axis tracks the register.

- **Flare 100** is the Atlas voice: hero and display headlines, chiselled and ceremonial.
- **Flare 0** is the Instrument voice: navigation, buttons, map panels and forms, crisp and neutral.

One font file serves both, and the personality change is deliberate and meaningful.

### 7.3 Typographic rules

- **Light display, medium emphasis.** Display weight is 250–300 and emphasis is 500. Bold (700+) is not used in the Atlas register.
- **Sentence case everywhere.** That includes buttons: the current «КІРУ» becomes «Кіру». Small uppercase labels are allowed only for true category labels (domain names), at most three words, tracked +0.08em, because uppercase Cyrillic gets heavy and hard to read fast.
- **Cartographic italics.** By atlas convention, **water names** (Балқаш көлі, Ертіс өзені) and **Latin species names** (*Saiga tatarica*, *Panthera uncia*) are set in Literata italic in editorial text and captions. This is structure, not decoration: the italic tells the reader what kind of name it is.
- **Long words are a design input.** Kazakh is agglutinative («Жануарлардың», «аудандастыру») and Russian has long compounds («водохозяйственного»). Browsers have no hyphenation dictionary for Kazakh, so display sizes are capped by measurement (`DESIGN_SYSTEM.md` §3.4). Copy is never truncated with an ellipsis in navigation or layer lists.
- **Never fake glyphs.** Commissioner has no arrow glyphs (→ ← ↗ were verified missing), so arrows are always SVG icons, never typed characters.

---

## 8. Colour philosophy

### 8.1 Five land colours and one accent

| Name | Hex | Taken from | Role |
|---|---|---|---|
| **Salt** | `#F3F4F0` | Salt flats (sor), winter steppe, a pale, cool, mineral white | The page ground |
| **Wormwood** | `#A7AE9C` | Жусан (steppe wormwood), the silver-sage plant whose smell means "home" in Kazakh poetry and song | Quiet neutral: rules and captions on dark grounds |
| **Spruce** | `#17231E` | Tien Shan spruce at dusk: near-black green | Dark ground for inverted sections, the footer, the mobile menu and the map header |
| **Ink** | `#121815` | A deeper Spruce | Text |
| **Saryarka gold** | `#D9A532` | The golden steppe of Saryarka (UNESCO-listed) and the sun on the national flag | **The only accent**: the primary action on dark or photo grounds, and *selected / current / here* everywhere, including selected features on the map |

### 8.2 Deliberate choices

- **No green accent.** A nature site with a green accent is the "generic green NGO" look that `CLAUDE.md` forbids. Green appears where it is true: in photographs and in the forest-domain data colour.
- **Not warm cream.** FFC's beige (`#F2EFE6`) sits almost exactly on the most common AI-generated web palette (warm cream, serif display, terracotta accent). Salt is cool and mineral, from Kazakhstan's salt flats and winter, and it lets photographs, not the paper, provide warmth.
- **Gold has one meaning.** Gold is the colour of the flag's sun and of the Saryarka steppe, and on a map it is the cartographic convention for *selection*. Using it only for "here, selected, go" turns the brand accent into a functional signal. That is the aesthetic risk this direction takes: a nature atlas whose single accent is not green.
- **Saturated colour belongs to data.** The five domain colours (`DESIGN_SYSTEM.md` §2.3) appear only where they encode a domain: legend markers, layer groups, domain labels. They were tuned numerically to stay distinguishable under protanopia and deuteranopia while passing AA contrast on Salt. Even so, colour is **never the only signal**: every domain colour also comes with its icon and its name.
- **The flag is present, not printed.** The flag's sky blue lives in the photographs' skies and its sun gold is the accent. The flag, the emblem and ornament are never used as decoration.

---

## 9. Layout philosophy

- **Index rows instead of card grids.** Large amounts of information (domains, layers, services, regions, contacts) are shown as full-width rows: a label, quiet metadata, and an arrow, separated by hairlines. This is calmer, more scannable and more editorial than boxes. "Cards" become borderless **entries**: an image, a caption and a title, with no box, shadow or radius.
- **One repeated section rhythm** (from CNW): eyebrow (true category) → one-sentence heading → short paragraph → one action. Repeated, it makes long pages easy to scan.
- **Generous, measured space.** Section spacing is fluid from 64 to 192 px. Reading text never exceeds about 68 characters per line. Photographs bleed past the container edges. Text stays inside them.
- **Square geometry.** Images, sections and entries have square corners. Controls have a 2 px radius, enough to feel crafted without looking soft. Only true circles (map zoom, status dots) are round.
- **Heading order is semantic.** Exactly one h1 per page, and no skipped levels. Visual size is set by the type scale, not by picking a heading level for its look.
- **The map gets the screen.** In the Instrument register, chrome shrinks: a compact header, a collapsible panel, and a bottom sheet on mobile.

---

## 10. Kazakhstan-specific identity

What makes this site unmistakably Kazakh, as opposed to a nature site that happens to show Kazakhstan:

1. **Its own land, named.** Real places with their names and coordinates, in Kazakh first. The steppe horizon, Tien Shan spruce, Charyn ochre, Balkhash's two-tone water, saiga, irbis, flamingos on Tengiz, wild tulips and apples.
2. **Its own colours.** Salt, wormwood (жусан), spruce and Saryarka gold: colours of Kazakh materials and plants, not a generic "earthy" palette.
3. **Its own language and script.** The design starts from Kazakh glyphs and long Kazakh words. Russian is a full partner. The fonts already cover the 2021 Latin Kazakh alphabet, so the coming script change won't force a typeface change.
4. **Its own seasons.** The hero changes with Kazakhstan's dramatic seasons.
5. **Its own cartography.** Coordinates in local notation (for example «43,35° с. е.» / «43,35° с. ш.»), water names in italic, region entry by the real oblast list, and the national map as the centre of the product.
6. **Its own restraint.** No flags, emblems, shanyrak or ornament as decoration, and no folkloric staging. Identity comes from the land and the language, which is more modern and more lasting than symbolism.

---

## 11. The signature

**The place caption: every photograph is a place on the map.**

A small, precise line in IBM Plex Mono sits under or on each photograph:

```
Шарын шатқалы · Алматы облысы · 43,35° с. е. 79,08° ш. б. · Фото: [автор]      Картадан көрсету ↗
```

It ties the two halves of the product together: the beauty of the land and the data about it. It is useful (it tells you where you are looking and takes you there), honest (it requires real photographs of real places) and specific to an atlas. Everything else in the identity stays quiet so this one detail can be remembered.

(Opening the map at a location depends on the map shell supporting URL-addressable view state; see `HOMEPAGE_PLAN.md`, decision D3.)

---

## 12. Voice and copy, in brief

- **Plain and specific.** Say what something is or does: «Картаны ашу» (Open the map), not «Табиғатты ашыңыз!» (Discover nature!).
- **The same name everywhere.** A layer is called by its exact map label in the nav, the lists, the captions and the map (the CNW lesson).
- **Errors give direction.** Use the interface's voice and say what happened and what to do next. Example: the current «не удалось загрузить термальные точки» becomes "Thermal points couldn't load. The other layers still work. Try again." (in both languages).
- **Copy in these documents is draft.** Every Kazakh and Russian string must be reviewed by a native-speaking editor before launch.

---

## 13. What NOT to do

**Aesthetic**
- No generic government-portal look: dense link walls, emblem-heavy headers, blue-and-grey software chrome.
- No generic green NGO look: green accent, leaf icons everywhere, "Save the planet" copy.
- No SaaS dashboard styling in the Atlas register: KPI tiles, big number + small label + gradient.
- No card grids as the default, no rounded rectangles, no pill buttons, no glassmorphism, no gradients (except the one functional legibility scrim over photos), no drop shadows (except panels floating over the map).
- No warm-cream + serif + terracotta palette, no black + neon accent, no faux-newspaper hairline layout.
- No decorative motifs: contour-line backgrounds, ornament borders, dotted maps, floating blobs.
- No numbered markers (01 / 02 / 03) unless the content is a real sequence, such as the four-step fishing permit flow.

**Content and identity**
- No Western stand-in photos, no AI-generated imagery, no uncaptioned photographs.
- No folkloric or tourism staging, and no flag, emblem or ornament used as decoration.
- No American-NGO devices: donate buttons, newsletter capture as a top section, testimonial carousels, celebrity quotes, urgent fundraising voice.
- No invented functionality. If the documentation marks something UNKNOWN, the design doesn't depend on it without flagging it.

**Function and accessibility**
- Never hide or remove an existing function: every header destination, service, layer, filter and legal link stays reachable.
- No motion inside the map, no scroll hijacking, no smooth-scroll libraries, no autoplay video.
- No text over photographs without verified contrast.
- No colour-only meaning, no truncated Kazakh labels, no fonts without Kazakh glyphs, no typed arrow characters.

---

## 14. Decisions that need sign-off

| # | Decision | Recommendation |
|---|---|---|
| D1 | The root route `/` becomes the Atlas home page, and the map moves to `/map` (all states preserved). | **Yes.** See `HOMEPAGE_PLAN.md` §1 for the reasoning and the rejected alternative. |
| D2 | The single accent is Saryarka gold, with no green accent. | Yes (§8). |
| D3 | Typefaces: Commissioner + Literata + IBM Plex Mono, all OFL and self-hosted. | Yes (§7). |
| D4 | The existing logo (`TABIGAT.GOV.KZ` with a green symbol, per `COMPONENTS.md` #2) is kept as-is, with monochrome salt and ink variants for photographic and dark headers. | Ask the brand owner. A full logo redesign is out of scope. |
| D5 | Photography budget and sourcing (§6.6) are approved as a workstream. | Required before the visual design can be judged fairly. |
