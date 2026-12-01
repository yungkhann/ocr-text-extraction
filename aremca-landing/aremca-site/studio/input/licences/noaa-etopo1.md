# NOAA ETOPO1 (terrain elevation)

Used for the relief of both Kazakhstan maps: the vertex heights and the screening stage's contours
(`assets/terrain/elevation-2048.webp`), and the hillshade baked into the colour textures (`colour-*.webp`). Built by
`node tools/make-terrain.mjs`.

## Source

- Dataset: ETOPO1 1 Arc-Minute Global Relief Model, ice surface, grid-registered. NOAA National Geophysical Data Center
  (now NCEI). Reference: Amante, C. and B. W. Eakins, *ETOPO1 1 Arc-Minute Global Relief Model: Procedures, Data
  Sources and Analysis*. NOAA Technical Memorandum NESDIS NGDC-24, 19 pp, March 2009.
  https://www.ngdc.noaa.gov/mgg/global/global.html
- Delivery: NOAA ERDDAP at `upwell.pfeg.noaa.gov`, dataset `etopo180`, netCDF subset
  `altitude[(34):1:(60)][(38):1:(96)]` (1561×3481 values, metres above mean sea level, WGS-84).
- Processing (all local): bilinear resampling to 2048×1024 plate carrée; heights encoded as 255·√(h / 7000 m), with
  sea and land below sea level at 0; greyscale WebP. The browser raises the ground about 22 times true scale so the
  relief reads at country scale. The hillshade in the colour textures uses 3.2 times true slope. These are display
  choices; no terrain is invented or moved.

## Terms, as read on 2026-10-25

The dataset's own `license` attribute, carried in the downloaded file (copy of all its global attributes:
`studio/evidence/cycle-9/licences/etopo1-erddap-netcdf-attributes.txt`):

> The data may be used and redistributed for free but is not intended for legal use, since it may contain
> inaccuracies. Neither the data Contributor, ERD, NOAA, nor the United States Government, nor any of their employees
> or contractors, makes any warranty, express or implied, including warranties of merchantability and fitness for a
> particular purpose, or assumes any legal liability for the accuracy, completeness, or usefulness, of this
> information.

## How the site complies

- Credit: "Elevation: NOAA ETOPO1." under both maps, in every tier.
- The maps make no legal or survey claim: licence positions are labelled approximate, and the relief is exaggerated for
  display.

## Not used

- ETOPO 2022 was not used: it includes the Copernicus DEM, whose terms were not restated with the dataset.
