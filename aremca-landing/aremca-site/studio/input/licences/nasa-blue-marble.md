# NASA Blue Marble: Next Generation (terrain colour)

Used for the ground colour of both Kazakhstan maps (`assets/terrain/colour-2048.webp`, `colour-4096.webp`) and, through
them, the map stills (`assets/terrain/still-*.webp`). Built by `node tools/make-terrain.mjs`; the stills by
`node tools/make-map-stills.mjs`. This replaces the six survey plates of cycles 4 to 7, which used the same dataset with
baked relief (`BlueMarble_ShadedRelief`) and are removed.

## Source

- Dataset: NASA Earth Observatory, *Blue Marble: Next Generation*, 500 m per pixel (monthly MODIS composites from 2004),
  the version without baked relief.
  https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/
- Delivery: NASA Global Imagery Browse Services (GIBS), WMS 1.3.0 layer `BlueMarble_NextGeneration`, EPSG:4326.
  `https://gibs.earthdata.nasa.gov/wms/epsg4326/best/wms.cgi`. GetCapabilities lists `Fees: none` and
  `AccessConstraints: none` (extract: `studio/evidence/cycle-9/licences/gibs-wms-bluemarble-nextgeneration.xml`).
- Request: one JPEG, bounds 38–96°E, 34–60°N, 8192×3672 px.
- Processing (all local): resampled to plate carrée at 4096×2048 and 2048×1024, multiplied by a hillshade computed from
  NOAA ETOPO1 elevation (see `noaa-etopo1.md`), lightly desaturated and warmed, encoded with cwebp. In the browser the
  shader dims and cools the neighbouring countries, grades the funnel's screening stage to monochrome, and draws the
  borders from Natural Earth. Nothing is painted in by hand.

## Terms, as read on 2026-10-25 (copies of the pages: `studio/evidence/cycle-5/licences/`)

- Earth Observatory, Blue Marble: Next Generation page: "Anyone using or republishing Blue Marble: Next Generation
  please credit 'NASA Earth Observatory.'"
- NASA Images and Media Usage Guidelines (https://www.nasa.gov/nasa-brand-center/images-and-media/):
  - "NASA content … generally are not subject to copyright in the United States."
  - "NASA should be acknowledged as the source of the material."
  - Commercial use: "If the NASA material is to be used for commercial purposes, including advertisements, it must not
    explicitly or implicitly convey NASA's endorsement of commercial goods or services."
  - The same section also says: "NASA imagery can be generally used editorially within published works that are not
    promotional in nature."
- NASA Earthdata, GIBS API page: "NASA supports full and open sharing of data." Suggested acknowledgement: "We
  acknowledge the use of imagery provided by services from NASA's Global Imagery Browse Services (GIBS), part of NASA's
  Earth Science Data and Information System (ESDIS)."

## How the site complies

- Credit: both maps carry "Imagery: NASA Earth Observatory. Elevation: NOAA ETOPO1. Borders: Natural Earth." in every
  tier (WebGL, reduced motion, no WebGL and no JS): under the licences map (`p.lx-credit`) and in the funnel's note
  (`p.fz-note`). The About plate is the same still as the licences map, one section above that credit.
- No endorsement: the maps carry no NASA logo, insignia or person. The credit is factual, and the page does not
  suggest that NASA reviewed, produced or supports AREMCA's work.
- The licence pins are AREMCA's approximate positions, labelled "Approximate locations". The funnel's survey marks are
  illustrative, and the page says so. Neither is NASA data.

## Open points (decision register D8)

- The pages describe a US copyright position ("not subject to copyright in the United States"). The position in other
  jurisdictions (UK, Kazakhstan) is not stated. NASA does not assert copyright abroad in practice, but this is not
  legal advice.
- A company website is promotional. The NASA guidance allows commercial use without implied endorsement, but it also
  notes that editorial, non-promotional use is the general case. AREMCA should confirm it is comfortable with this use
  before release.
