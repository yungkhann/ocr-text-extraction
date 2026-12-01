# Asset register (summary)

Generated from `asset-register.json` on 2026-10-25 and updated by hand for cycle 10 (2026-10-26). That file is normative: it holds SHA-256 hashes, sizes, sources
and permission evidence for each file. This page is the readable summary. It covers every file the redesigned home
page loads. Metal Explorer keeps its own assets and was not changed. The old `assets/img/*.jpg|png` files and the
original site's globe files (`assets/globe/*.jpg|png`) remain in the repository but are no longer loaded. Cycle 9
replaced the globe, the licence-map images and the survey plates with the terrain files below. Cycle 10 keeps the
terrain for the licences map only, gives the About section an illustrative cross-section textured with CC0 rock
materials (below), and stops loading the Contact section's REE belt map (`assets/img/ree-belts.webp`, kept in the
repository; decision register D17).

## Rights position

- **AREMCA material** (photographs, portraits, maps, logo): supplied by AREMCA in this repository.
  Every image already appears on the current site; the redesign uses re-processed or higher-resolution copies of the
  same pictures.
- **Open: portraits (R11).** No written photographer or sitter release has been seen. Confirm before publishing.
- **Licence-map imagery (D2): no longer loaded.** The satellite imagery inside AREMCA's old licence map (also the old
  globe texture) has no recorded upstream source. Cycle 9 stopped loading it; the original files stay in the
  repository.
- **Terrain data** (the licences map; until cycle 10 also the funnel and the About still): NASA Earth Observatory, *Blue Marble: Next Generation*,
  via NASA GIBS; NOAA ETOPO1 elevation (public domain, "may be used and redistributed for free"); Natural Earth
  borders (public domain). Credited in the page footer (moved off the map, D20). **Open: D8.** The NASA use is commercial and promotional, so the
  maps must not imply NASA endorsement, and the copyright position outside the US is not stated. AREMCA should confirm
  the use before release. See `licences/nasa-blue-marble.md` and `licences/noaa-etopo1.md`.
- **Rock textures** (the About cross-section, cycle 10): eight photoscanned materials from Poly Haven, CC0 1.0, no
  attribution required (authors credited below anyway). They are reduced to grey luminance and relief and graded by
  the shader, inside an illustrative drawing (its on-page label was removed, D20), so no place or sample is
  recognisable. See `licences/polyhaven-cc0.md` and decision register D18.
- **Not used:** images from the confidential 2026 deck that are not already on the site (R10). No stock photographs,
  no generated imagery and no generated 3D.

## AREMCA material

| File | Use | Size | Source |
| --- | --- | --- | --- |
| `assets/img/hero-sky-2000.webp` | Hero background layer (sky and far ridges), wide screens | 234 KB · 2000x1334 | AREMCA_LEL_Expl_Mining_Deck_20231017.pptx → ppt/media/image2.jpg (2500x1667), the same photograph as the old assets/img/hero.jpg (960x542). Cool grade and edge-detected ridge layer split. |
| `assets/img/hero-sky-1600.webp` | Hero background layer, laptop screens | 167 KB · 1600x1068 | As hero-sky-2000, resized (cwebp q68). |
| `assets/img/hero-sky-1200.webp` | Hero background layer, small screens | 103 KB · 1200x801 | As hero-sky-2000, resized. |
| `assets/img/hero-land-2000.webp` | Hero foreground layer (valley floor cut out with alpha), wide screens | 318 KB · 2000x1334 | As hero-sky-2000; foreground separated along the detected ridge line. |
| `assets/img/hero-land-1600.webp` | Hero foreground layer, laptop screens | 180 KB · 1600x1068 | As hero-land-2000, resized (cwebp q68, alpha q85). |
| `assets/img/hero-land-1200.webp` | Hero foreground layer, small screens | 147 KB · 1200x801 | As hero-land-2000, resized. |
| `assets/img/team-afzal-amin.webp` | Management portrait: Afzal Amin | 20 KB · 448x560 | Old assets/img/team-afzal-amin.jpg (480x560), cropped 4:5 and toned black and white. **Open item R11: no written photographer or sitter release has been seen. Confirm before publishing.** |
| `assets/img/team-brooks-newmark.webp` | Management portrait: Brooks Newmark | 9 KB · 480x600 | docs/reference/AREMCA_Pitch_Deck.pptx → ppt/media/image7, higher-resolution copy of the old site portrait; cropped 4:5 and toned. **Open item R11: no written photographer or sitter release has been seen. Confirm before publishing.** |
| `assets/img/team-mark-parker.webp` | Management portrait: Mark Parker | 76 KB · 800x1000 | docs/reference/AREMCA_Pitch_Deck.pptx → ppt/media/image31, higher-resolution copy of the old site portrait; cropped 4:5 and toned. **Open item R11: no written photographer or sitter release has been seen. Confirm before publishing.** |
| `assets/img/team-lord-richards.webp` | Advisory portrait: Field Marshal Lord Richards | 45 KB · 800x1000 | docs/reference/AREMCA_Pitch_Deck.pptx → ppt/media/image27, higher-resolution copy of the old site portrait; cropped 4:5 and toned. **Open item R11: no written photographer or sitter release has been seen. Confirm before publishing.** |
| `assets/img/platform-archive.webp` | Platform step 01 (Ingest): Soviet archive map sheet | 67 KB · 848x1034 | docs/reference/AREMCA_Pitch_Deck.pptx → ppt/media/image22, the source of the old assets/img/platform-ingest.jpg. |
| `assets/img/platform-magnetics-1800.webp` | Platform step 02 (Fuse): magnetic survey over satellite imagery | 230 KB · 1800x1262 | docs/reference/AREMCA_Pitch_Deck.pptx → ppt/media/image20, the source of the old assets/img/traction-bg.jpg; white margin trimmed. |
| `assets/img/platform-magnetics-960.webp` | Platform step 02, small screens | 82 KB · 960x674 | As platform-magnetics-1800, resized. |
| `assets/img/platform-interface-1874.webp` | Platform step 03 (Output): platform report interface | 122 KB · 1874x994 | docs/reference/AREMCA_Pitch_Deck.pptx → ppt/media/image3, the source of the old assets/img/platform-output.jpg. |
| `assets/img/platform-interface-1000.webp` | Platform step 03, small screens | 46 KB · 1000x531 | As platform-interface-1874, resized. |
| `assets/img/logo-navy.webp` | Header logo on light grounds | 5 KB · 560x122 | docs/reference/AREMCA_Pitch_Deck.pptx → ppt/media/image26 (same mark as old assets/img/logo.png), recoloured navy. |
| `assets/img/logo-paper.webp` | Header and footer logo on dark grounds | 5 KB · 560x122 | As logo-navy, recoloured paper white. |
| `assets/img/favicon-64.png` | Favicon | 7 KB · 64x64 | Emblem, 64x64. |

## Terrain data (cycle 9)

Built locally by `tools/make-terrain.mjs` (textures) and `tools/make-map-stills.mjs` (stills) from NASA Blue Marble
Next Generation (NASA GIBS WMS layer `BlueMarble_NextGeneration`), NOAA ETOPO1 (NOAA ERDDAP) and Natural Earth borders
(`studio/input/geo/`). Credit shown in the page footer: "Map imagery: NASA Earth Observatory. Elevation: NOAA ETOPO1.
Borders: Natural Earth." (under the licences map until 2026-10-27, D20) Terms, quotes and evidence: `licences/nasa-blue-marble.md`, `licences/noaa-etopo1.md` and
`studio/evidence/cycle-9/licences/` (decision D8 open).

| File | Use | Size | Source |
| --- | --- | --- | --- |
| `assets/terrain/colour-2048.webp` | The licences map (js/terrain.js): the ground colour, loaded first | 212 KB · 2048x1024 | NASA Earth Observatory, Blue Marble: Next Generation (500 m, no baked relief), via the NASA GIBS WMS layer BlueMarble_NextGeneration (EPSG:4326, 38-96°E, 34-60°N, 8192x3672 JPEG), resampled to plate carrée, multiplied by a hillshade computed from NOAA ETOPO1 (sun from the north-west, relief x3.2 for shading only) and lightly desaturated. |
| `assets/terrain/colour-4096.webp` | The licences map: the sharper ground colour, loaded only when a view zooms in past what 2048 gives (a selected licence on most screens) | 591 KB · 4096x2048 | NASA Earth Observatory, Blue Marble: Next Generation (500 m, no baked relief), via the NASA GIBS WMS layer BlueMarble_NextGeneration (EPSG:4326, 38-96°E, 34-60°N, 8192x3672 JPEG), resampled to plate carrée, multiplied by a hillshade computed from NOAA ETOPO1 (sun from the north-west, relief x3.2 for shading only) and lightly desaturated. |
| `assets/terrain/elevation-2048.webp` | The licences map: the 3D relief (vertex heights). (The funnel drew its screening contours from it until cycle 10.) | 82 KB · 2048x1024 | NOAA ETOPO1 1 arc-minute global relief, ice surface, grid-registered (Amante & Eakins 2009), subset 38-96°E, 34-60°N from NOAA ERDDAP (upwell.pfeg.noaa.gov, dataset etopo180, netCDF). |
| `assets/terrain/borders-2048.webp` | The licences map: distance fields for Kazakhstan's copper border, its mask, and the quieter neighbouring borders | 108 KB · 2048x1024 | Natural Earth: Kazakhstan at 1:10m (studio/input/geo/kz-border.json, the Baikonur lease hole dropped as it is Kazakh territory) and every other international border from world-atlas 2.0.2 countries-50m (studio/input/geo/countries-50m.json). |
| `assets/terrain/still-2400.webp` | The licences map without WebGL (wide screens) | 126 KB · 2400x1601 | A render of the live licences map (js/terrain.js, js/licences.js) at 1600x1067 CSS px, 1.5x, reduced motion, by tools/make-map-stills.mjs; full size, cwebp q74. |
| `assets/terrain/still-1600.webp` | Licences map still (no WebGL), laptop screens | 79 KB · 1600x1068 | A render of the live licences map (js/terrain.js, js/licences.js) at 1600x1067 CSS px, 1.5x, reduced motion, by tools/make-map-stills.mjs; resized, cwebp q78. |
| `assets/terrain/still-1200.webp` | Licences map still (no WebGL), small screens | 53 KB · 1200x801 | A render of the live licences map (js/terrain.js, js/licences.js) at 1600x1067 CSS px, 1.5x, reduced motion, by tools/make-map-stills.mjs; resized, cwebp q78. |
| `assets/terrain/still-md-1560.webp` | Licences map still (no WebGL), tablet screens (up to 1099 px), 2x; drawn near the width it is shown at, so the names keep their live size | 74 KB · 1560x1040 | A render of the live licences map (js/terrain.js, js/licences.js) at 780x520 CSS px, 2x, reduced motion, by tools/make-map-stills.mjs; cwebp q76. Licence positions are AREMCA's approximate positions (studio/input/geo/licence-markers.json); place names are geographic. |
| `assets/terrain/still-md-780.webp` | Licences map still (no WebGL), tablet screens (up to 1099 px), 1x; drawn near the width it is shown at, so the names keep their live size | 34 KB · 780x520 | A render of the live licences map (js/terrain.js, js/licences.js) at 780x520 CSS px, 2x, reduced motion, by tools/make-map-stills.mjs; resized, cwebp q80. Licence positions are AREMCA's approximate positions (studio/input/geo/licence-markers.json); place names are geographic. |
| `assets/terrain/still-sm-1260.webp` | Licences map still (no WebGL), phones (up to 599 px), 3x; drawn near the width it is shown at, so the names keep their live size | 48 KB · 1260x840 | A render of the live licences map (js/terrain.js, js/licences.js) at 420x280 CSS px, 3x, reduced motion, by tools/make-map-stills.mjs; cwebp q74. Licence positions are AREMCA's approximate positions (studio/input/geo/licence-markers.json); place names are geographic. |
| `assets/terrain/still-sm-840.webp` | Licences map still (no WebGL), phones (up to 599 px), 2x and 1x; drawn near the width it is shown at, so the names keep their live size | 32 KB · 840x560 | A render of the live licences map (js/terrain.js, js/licences.js) at 420x280 CSS px, 3x, reduced motion, by tools/make-map-stills.mjs; resized, cwebp q78. Licence positions are AREMCA's approximate positions (studio/input/geo/licence-markers.json); place names are geographic. |

## Geology textures and stills (cycle 10)

Downloaded through the Poly Haven API and packed by `tools/make-geology.mjs`; the stills are rendered by
`js/geology.js` itself through `tools/geology-still.html`. Licence evidence: `studio/evidence/cycle-10/licences/`
(the licence page and each asset's API record). Source pages: https://polyhaven.com/a/<id> for each id below.

| File | Use | Size | Source and licence |
| --- | --- | --- | --- |
| `assets/geology/sandstone.webp` | About cross-section (js/geology.js): the rock of sandstone units, where light reaches it | 53 KB · 512x512 | Poly Haven, Cliff Side (cliff_side) by James Ray Cock, Dario Barresi (photography), Jenelle van Heerden (processing): 2k diffuse and OpenGL normal maps (JPEG) from the Poly Haven API, md5-checked. Packed by tools/make-geology.mjs into one 512x512 image (R luminance stretched to its 1st-99th percentile, G/B normal x/y); colour discarded, graded in the shader. cwebp q66. CC0 1.0 Universal (Poly Haven asset licence). |
| `assets/geology/siltstone.webp` | About cross-section (js/geology.js): the rock of siltstone units, where light reaches it | 79 KB · 512x512 | Poly Haven, Rock Surface (rock_surface) by Amal Kumar: 2k diffuse and OpenGL normal maps (JPEG) from the Poly Haven API, md5-checked. Packed by tools/make-geology.mjs into one 512x512 image (R luminance stretched to its 1st-99th percentile, G/B normal x/y); colour discarded, graded in the shader. cwebp q66. CC0 1.0 Universal (Poly Haven asset licence). |
| `assets/geology/limestone.webp` | About cross-section (js/geology.js): the rock of limestone units, where light reaches it | 58 KB · 512x512 | Poly Haven, Marble Cliff 03 (marble_cliff_03) by Amal Kumar: 2k diffuse and OpenGL normal maps (JPEG) from the Poly Haven API, md5-checked. Packed by tools/make-geology.mjs into one 512x512 image (R luminance stretched to its 1st-99th percentile, G/B normal x/y); colour discarded, graded in the shader. cwebp q66. CC0 1.0 Universal (Poly Haven asset licence). |
| `assets/geology/shale.webp` | About cross-section (js/geology.js): the rock of shale units, where light reaches it | 51 KB · 512x512 | Poly Haven, Dark Rock 02 (dark_rock_02) by Amal Kumar: 2k diffuse and OpenGL normal maps (JPEG) from the Poly Haven API, md5-checked. Packed by tools/make-geology.mjs into one 512x512 image (R luminance stretched to its 1st-99th percentile, G/B normal x/y); colour discarded, graded in the shader. cwebp q66. CC0 1.0 Universal (Poly Haven asset licence). |
| `assets/geology/intrusion.webp` | About cross-section (js/geology.js): the rock of the granite intrusion, where light reaches it | 75 KB · 512x512 | Poly Haven, Tiger Rock (tiger_rock) by Dario Barresi: 2k diffuse and OpenGL normal maps (JPEG) from the Poly Haven API, md5-checked. Packed by tools/make-geology.mjs into one 512x512 image (R luminance stretched to its 1st-99th percentile, G/B normal x/y); colour discarded, graded in the shader. cwebp q66. CC0 1.0 Universal (Poly Haven asset licence). |
| `assets/geology/skarn.webp` | About cross-section (js/geology.js): the rock of the skarn at the granite contact, where light reaches it | 62 KB · 512x512 | Poly Haven, Rock Face 04 (rock_face_04) by Dimitrios Savva: 2k diffuse and OpenGL normal maps (JPEG) from the Poly Haven API, md5-checked. Packed by tools/make-geology.mjs into one 512x512 image (R luminance stretched to its 1st-99th percentile, G/B normal x/y); colour discarded, graded in the shader. cwebp q66. CC0 1.0 Universal (Poly Haven asset licence). |
| `assets/geology/soil.webp` | About cross-section (js/geology.js): the rock of the weathered cover under the surface, where light reaches it | 81 KB · 512x512 | Poly Haven, Excavated Soil Wall (excavated_soil_wall) by Amal Kumar: 2k diffuse and OpenGL normal maps (JPEG) from the Poly Haven API, md5-checked. Packed by tools/make-geology.mjs into one 512x512 image (R luminance stretched to its 1st-99th percentile, G/B normal x/y); colour discarded, graded in the shader. cwebp q66. CC0 1.0 Universal (Poly Haven asset licence). |
| `assets/geology/fracture.webp` | About cross-section (js/geology.js): the rock of the fracture pattern the veinlets above the granite follow, where light reaches it | 48 KB · 512x512 | Poly Haven, Marble Cliff 01 (marble_cliff_01) by Amal Kumar: 2k diffuse and OpenGL normal maps (JPEG) from the Poly Haven API, md5-checked. Packed by tools/make-geology.mjs into one 512x512 image (R luminance stretched to its 1st-99th percentile, G/B normal x/y); colour discarded, graded in the shader. cwebp q66. CC0 1.0 Universal (Poly Haven asset licence). |
| `assets/geology/still-wide-2400.webp` | About cross-section, static layout (no JS, no WebGL, short windows) on wide screens: the section's last beat | 123 KB · 2400x1350 | Rendered by js/geology.js itself (tools/make-geology.mjs, headless Chromium, tools/geology-still.html) from the CC0 Poly Haven textures above and the hero's ridge line. cwebp. Original work for AREMCA; contains CC0 material (Poly Haven). |
| `assets/geology/still-wide-1600.webp` | About cross-section, static layout (no JS, no WebGL, short windows) on wide screens: the section's last beat | 65 KB · 1600x900 | Rendered by js/geology.js itself (tools/make-geology.mjs, headless Chromium, tools/geology-still.html) from the CC0 Poly Haven textures above and the hero's ridge line. cwebp. Original work for AREMCA; contains CC0 material (Poly Haven). |
| `assets/geology/still-wide-1200.webp` | About cross-section, static layout (no JS, no WebGL, short windows) on wide screens: the section's last beat | 43 KB · 1200x675 | Rendered by js/geology.js itself (tools/make-geology.mjs, headless Chromium, tools/geology-still.html) from the CC0 Poly Haven textures above and the hero's ridge line. cwebp. Original work for AREMCA; contains CC0 material (Poly Haven). |
| `assets/geology/still-tall-1200.webp` | About cross-section, static layout (no JS, no WebGL, short windows) on phones: the section's last beat | 62 KB · 1200x1520 | Rendered by js/geology.js itself (tools/make-geology.mjs, headless Chromium, tools/geology-still.html) from the CC0 Poly Haven textures above and the hero's ridge line. cwebp. Original work for AREMCA; contains CC0 material (Poly Haven). |
| `assets/geology/still-tall-800.webp` | About cross-section, static layout (no JS, no WebGL, short windows) on phones: the section's last beat | 32 KB · 800x1014 | Rendered by js/geology.js itself (tools/make-geology.mjs, headless Chromium, tools/geology-still.html) from the CC0 Poly Haven textures above and the hero's ridge line. cwebp. Original work for AREMCA; contains CC0 material (Poly Haven). |

## Licensed external files

| File | Use | Licence | Restrictions |
| --- | --- | --- | --- |
| `assets/fonts/geologica-latin.woff2` | Geologica variable font. Not loaded since 2026-11-11 (typography pass); kept on disk, not registered or shipped | [SIL Open Font License 1.1](https://openfontlicense.org/open-font-license-official-text/) | Do not sell the font by itself; keep the licence text with the files; the Reserved Font Name rules apply to modified versions. |
| `assets/fonts/geologica-latin-ext.woff2` | Geologica variable font. Not loaded since 2026-11-11 (typography pass); kept on disk, not registered or shipped | [SIL Open Font License 1.1](https://openfontlicense.org/open-font-license-official-text/) | Do not sell the font by itself; keep the licence text with the files; the Reserved Font Name rules apply to modified versions. |
| `assets/fonts/martian-mono-latin.woff2` | Martian Mono variable font, self-hosted (company page and Metal Explorer) | [SIL Open Font License 1.1](https://openfontlicense.org/open-font-license-official-text/) | Do not sell the font by itself; keep the licence text with the files; the Reserved Font Name rules apply to modified versions. |
| `assets/fonts/martian-mono-latin-ext.woff2` | Martian Mono variable font, self-hosted (company page and Metal Explorer) | [SIL Open Font License 1.1](https://openfontlicense.org/open-font-license-official-text/) | Do not sell the font by itself; keep the licence text with the files; the Reserved Font Name rules apply to modified versions. |
| `js/vendor/gsap.min.js` | gsap 3.13.0, vendored so the page makes no third-party requests | [GSAP Standard License](https://gsap.com/standard-license) | Free under the GSAP Standard "no charge" licence. It does not cover a product that competes with Webflow or GSAP tools; this marketing site is a permitted use. |
| `js/vendor/ScrollTrigger.min.js` | gsap 3.13.0, vendored so the page makes no third-party requests | [GSAP Standard License](https://gsap.com/standard-license) | Free under the GSAP Standard "no charge" licence. It does not cover a product that competes with Webflow or GSAP tools; this marketing site is a permitted use. |
| `js/vendor/SplitText.min.js` | gsap 3.13.0, vendored so the page makes no third-party requests | [GSAP Standard License](https://gsap.com/standard-license) | Free under the GSAP Standard "no charge" licence. It does not cover a product that competes with Webflow or GSAP tools; this marketing site is a permitted use. |
| `js/vendor/lenis.min.js` | lenis 1.1.13, vendored so the page makes no third-party requests | [MIT](https://github.com/darkroomengineering/lenis/blob/main/LICENSE) | MIT: keep the copyright and permission notice. |
| `js/vendor/three.min.js` | three 0.128.0, vendored so the page makes no third-party requests | [MIT](https://github.com/mrdoob/three.js/blob/r128/LICENSE) | MIT: keep the copyright and permission notice. |

Licence texts: `assets/fonts/OFL-Geologica.txt`, `assets/fonts/OFL-MartianMono.txt`, `js/vendor/licenses/`.
The GSAP terms page could not be read on 2026-10-25 (it returned a "Forums Temporarily Offline" shell). The licence
is recorded from the npm package metadata in `js/vendor/licenses/gsap-standard-license.txt`; re-check before release.

## Reference specimens (2026-11-06)

Four CC0 photographs from the Geoscience Digital Image Library (GeoDIL), via Wikimedia Commons, downloaded with the
owner's approval of 2026-11-06 ("Commons only", 4 to 8 freely licensed specimen photographs, recorded with their
licences). Each was cut out of its plain studio ground (flood-filled matte, 1px feather, rim decontaminated), cropped
and saved at 120, 240 and 520px (`assets/specimens/`; the cards show them 72 to 100px wide). They sit on the four site cards of the licences map, each captioned
on the page "reference specimen, not from <site>", which answers the concern recorded below (that stock minerals could
be read as AREMCA samples). CC0 needs no credit; the footer credits GeoDIL anyway.

| File | Source | Author | Licence |
| --- | --- | --- | --- |
| `assets/specimens/copper-*.webp` (Sayak) | https://commons.wikimedia.org/wiki/File:Native_copper_(GeoDIL_number_-_854).jpg | Darla Sondrol | CC0 1.0 |
| `assets/specimens/zircon-*.webp` (Kyzylsay) | https://commons.wikimedia.org/wiki/File:Zircon_(GeoDIL_number_-_2385).jpg | Darla Sondrol | CC0 1.0 |
| `assets/specimens/beryl-*.webp` (Tleumbet) | https://commons.wikimedia.org/wiki/File:Aquamarine_(GeoDIL_number_-_1864).jpg | Shannon Heinle | CC0 1.0 |
| `assets/specimens/gadolinite-*.webp` (Ishimski) | https://commons.wikimedia.org/wiki/File:Gadolinite_(GeoDIL_number_-_270).jpg | Shannon Heinle | CC0 1.0 |

Removed from the licence cards on 2026-11-11 (audit LIC-02): the files stay in `assets/specimens/` with the sources
above, but are no longer registered or shipped. Re-register them before any return.

James St. John's CC BY 2.0 photographs (used by the removed scanner) were not reused.

## Reviewed and declined

An earlier image search returned 13 licence-checked candidates (Unsplash, Pexels, NASA public domain, Wikimedia Commons CC0
and public domain). None were shipped: AREMCA's own material covers every section, and generic mineral or landscape
stock from other countries could be read as AREMCA sites or samples.

| Candidate | Source | Licence |
| --- | --- | --- |
| kz-charyn-canyon-strata-golden-hour-01.jpg | https://unsplash.com/photos/the-sun-is-setting-over-the-canyons-in-the-desert-oCraqR8vXlc | Unsplash License |
| kz-mangystau-mesa-strata-sunset-01.jpg | https://www.pexels.com/photo/stunning-mangystau-rock-formation-at-sunset-35567844/ | Pexels License |
| kz-bozzhyra-gorge-towers-01.jpg | https://www.pexels.com/photo/bozzhyra-gorge-in-kazakhstan-21419429/ | Pexels License |
| kz-lake-balkhash-landsat8-2020.jpg | https://science.nasa.gov/earth/earth-observatory/a-delta-oasis-in-southeastern-kazakhstan-146552/ | Public domain (US Government work); NASA Earth Observatory image use policy |
| kz-alakol-dzungarian-alatau-landsat8-2013.jpg | https://science.nasa.gov/earth/earth-observatory/alluvial-fan-in-kazakhstan-83455/ | Public domain (US Government work); NASA Earth Observatory image use policy |
| kz-sor-kaydak-mangyshlak-landsat-usgs.jpg | https://unsplash.com/photos/a-satellite-image-of-a-body-of-water-surrounded-by-land-LL9S2YyUt24 | Unsplash License |
| drill-core-box-nevada-archive-01-cropped.jpg | https://commons.wikimedia.org/wiki/File:CORE_SAMPLES,_NEVADA_TEST_SITE_-_DPLA_-_a13bc41afd10638698fd30d0c2d75570.jpg | Public domain in the United States (NARA rights statement: No Copyright - United States) |
| drill-core-listwanite-macro-oman-01.jpg | https://commons.wikimedia.org/wiki/File:Listwaenite_drill_core_Oman.jpg | CC0 1.0 Universal Public Domain Dedication |
| mineral-chalcopyrite-pentlandite-ore-macro-01.jpg | https://unsplash.com/photos/brown-and-blue-stone-fragment-BUG0AInYbVY | Unsplash License |
| mineral-azurite-malachite-dark-01.jpg | https://unsplash.com/photos/a-blue-and-green-rock-on-a-black-background-79sbaNpL7_M | Unsplash License |
| mineral-scheelite-crystals-dark-01.jpg | https://commons.wikimedia.org/wiki/File:Scheelite_1.jpg | Public domain (released into the public domain by the copyright holder; Commons PD-self) |
| mineral-bastnaesite-ree-specimen-01.jpg | https://commons.wikimedia.org/wiki/File:Bastnaesite_(GeoDIL_number_-_821).jpg | CC0 1.0 Universal Public Domain Dedication |
| archive-core-library-shelves-usgs-01.jpg | https://commons.wikimedia.org/wiki/File:Rock_Core_Lab_Shelves.jpg | CC0 1.0 Universal Public Domain Dedication (USGS work; originally posted to Flickr by USGS, reviewed by FlickreviewR) |

## Platform and board, redesign round 2 (2026-11-06)

- `platform-interface-1874.webp`: re-encoded from the deck original (image3, 1874x994 PNG) at q66 with sharp YUV, since
  it now loads at this size on wide screens; it serves Platform steps 01 and 03 as its two halves (D13).
- `platform-magnetics-tone-{960,1200,1800}.webp`: AREMCA's magnetic survey recoloured into the palette with the order of
  values kept (D25, awaiting AREMCA's approval). The original copies stay in `assets/img/`, unused.
- `platform-archive-detail.webp` is no longer shown (Platform step 01 uses the platform screen); kept in `assets/img/`.
- Round 3: since the deploy copy ships every registered asset, the four unshown originals (`platform-archive-detail`,
  `platform-magnetics-{960,1200,1800}`) left the register; the files stay in `assets/img/`. To bring one back (D25),
  restore its entry from `git show HEAD:studio/input/asset-register.json`.
- `team-mark-parker-480.webp`, `team-lord-richards-480.webp`: 480px copies for the four-up board (about 330px at 1x);
  the 800px copies stay in the srcset for dense screens.

Removed from the Method cards on 2026-12-02 (audit C2, one picture per screen): `assets/photo/geophysics-backpack-480|960.webp`
and `assets/photo/soil-sample-480|960.webp` (AREMCA's own fieldwork photographs). The files stay in `assets/photo/`
but are no longer registered or shipped. Re-register them before any return.

- 2026-12-02 (audit C1/H4): `assets/fonts/inter-tight-latin.woff2` unregistered. The Metal Explorer now uses EB Garamond (already registered for the company page), so no shipped page loads Inter Tight; the file stays on disk for `funnel-lab.html`, which is not deployed.
