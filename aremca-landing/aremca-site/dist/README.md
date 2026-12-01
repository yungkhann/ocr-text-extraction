# dist/

| File | What it is | Generated? |
| --- | --- | --- |
| `aremca-website-standalone.html` | The company page as one file. Styles, fonts, scripts, images (about 1600px wide), the terrain library and the map textures are inlined, so it opens from disk with no server and makes no network requests. The Metal Explorer link still points to `metal-explorer/index.html`, which a single file cannot carry. | Yes, by `node tools/build-dist.mjs` from the working source. The comment at the top records the sha256 of its inputs. `node tools/build-dist.mjs --check` (part of `node scripts/checks.mjs`) fails if it is out of date. Do not edit it by hand. |
| `kazakhstan-globe-standalone.html` | **Legacy.** The previous design's full-screen globe viewer (2026-10-23). The redesign has no counterpart: the company page's Licences section shows a terrain map of the licences instead. It uses the old typefaces and loads three.js, d3, topojson and Google Fonts from public CDNs. | No. It is kept unchanged until AREMCA decides to keep, retire or rebuild it (decision D6 in `studio/DECISION_REGISTER.md`). |

The deploy copy in `aremca-public/` comes from the same script. It holds byte-identical copies of the files the two
pages load and nothing else.
