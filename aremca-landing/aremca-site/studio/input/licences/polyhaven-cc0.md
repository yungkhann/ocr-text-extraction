# Poly Haven textures (the About section's rock)

Used for the rock that shows where light reaches in the About section's illustrative cross-section (`js/geology.js`):
`assets/geology/{sandstone,siltstone,limestone,shale,intrusion,skarn,soil,fracture}.webp`, and through them the stills
`assets/geology/still-*.webp`. Built by `node tools/make-geology.mjs`.

## Source

Eight photoscanned materials from Poly Haven, each downloaded through the Poly Haven API at 2k as the diffuse map and
the OpenGL normal map (JPEG). The tool checks every download against the md5 the API lists.

| Role in the section | Poly Haven asset | Page | Authors (from the API) |
| --- | --- | --- | --- |
| Sandstone | Cliff Side (`cliff_side`) | https://polyhaven.com/a/cliff_side | James Ray Cock, Dario Barresi (photography), Jenelle van Heerden (processing) |
| Siltstone | Rock Surface (`rock_surface`) | https://polyhaven.com/a/rock_surface | Amal Kumar |
| Limestone | Marble Cliff 03 (`marble_cliff_03`) | https://polyhaven.com/a/marble_cliff_03 | Amal Kumar |
| Shale | Dark Rock 02 (`dark_rock_02`) | https://polyhaven.com/a/dark_rock_02 | Amal Kumar |
| Granite intrusion | Tiger Rock (`tiger_rock`) | https://polyhaven.com/a/tiger_rock | Dario Barresi |
| Skarn | Rock Face 04 (`rock_face_04`) | https://polyhaven.com/a/rock_face_04 | Dimitrios Savva |
| Weathered cover | Excavated Soil Wall (`excavated_soil_wall`) | https://polyhaven.com/a/excavated_soil_wall | Amal Kumar |
| Fractures (the veinlets follow them) | Marble Cliff 01 (`marble_cliff_01`) | https://polyhaven.com/a/marble_cliff_01 | Amal Kumar |

The materials stand for rock types in a drawing. They are not photographs of a place, of AREMCA's licences or of
samples, and the section is labelled "Illustrative section, not drawn from survey data." on the page.

## Modifications

Each material is reduced to one 512×512 image: red holds the diffuse luminance stretched to its 1st to 99th
percentile, green and blue hold the normal map's x and y. The colour is discarded; the shader tints, grades, lights
and masks the result. WebP q66 (q70 until the cycle-10 review: 26 KB more in total). The stills are renders of the section, not the source images.

## Terms, as read on 2026-10-26

Poly Haven's licence page (copy: `studio/evidence/cycle-10/licences/polyhaven-license.html`; asset records from the
API: `studio/evidence/cycle-10/licences/polyhaven-info-*.json`):

> All assets (HDRIs, textures and 3D models) on this site are the original work of Poly Haven staff, or artists who
> willingly and directly donate/sell their work to Poly Haven. Our assets are all licensed as CC0, which is
> effectively Public Domain even in jurisdictions that do not support the Public Domain.
>
> You can use our assets for any purpose, including commercial work. You do not need to give credit or attribution
> when using them.

- Licence: CC0 1.0 Universal, https://polyhaven.com/license (CC0 deed: https://creativecommons.org/publicdomain/zero/1.0/).
- Attribution: not required. The authors are credited here and in `ASSETS.md`; the page does not carry a credit.
- Restrictions: none stated. The textures are not trademarks, people or places.
