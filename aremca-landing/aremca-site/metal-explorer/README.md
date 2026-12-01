# AREMCA Metal Explorer: developer handover

Interactive periodic table and element explorer. All 118 elements have a history, atom and science view, uses, future technologies, supply map and price story.

## What is in this folder

| File | Purpose |
|---|---|
| `index.html` | **Metal Explorer, the complete page.** One self-contained file: all HTML, CSS, JavaScript, data and the logo (embedded as base64) are inside it. |
| `assets/metals-data.json` | Reference copy of the data the page uses (elements, prices, supply, history, discovery cases, future technologies). The page does **not** load this file; it is for review or reuse. |
| `assets/aremca-logo-white.png` | White logo used on the dark page (transparent background). |
| `assets/aremca-logo-original.png` | Original navy logo. |

## Running it

Open `index.html` in any modern browser, or upload it to any static web host (Netlify, GitHub Pages, IIS, Nginx, Apache). No build step, no server code, no database.

## External resources (need internet)

- three.js 0.160.0 from `https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js` (floating 3D crystals in the hero; loaded after the page loads, needs WebGL; the hero still works without it).
- globe.gl 2.44.0 from `https://cdn.jsdelivr.net/npm/globe.gl@2.44.0/dist/globe.gl.min.js` (3D globe in the "Where it comes from" step; loaded only when that step opens, needs WebGL; falls back to the flat map if unavailable).
- Chart.js 4.4.1 from `https://cdn.jsdelivr.net/npm/chart.js@4.4.1/dist/chart.umd.js` (charts). If you need fully offline hosting, download that file, put it next to `index.html` and change the `<script src>` to the local path.
If the site has a Content Security Policy, allow `cdn.jsdelivr.net` (script).

## Look and fonts

Since the October 2026 site redesign, the page uses the AREMCA site's "Survey Lines" system (see `../DESIGN.md`).
The colours, type and square geometry come from the **Survey Lines skin** block at the end of the `<style>` element,
which overrides the older house-style rules above it. The fonts are Geologica and Martian Mono, loaded from
`../assets/fonts/` (SIL Open Font License; licence texts in the same folder), so the page needs the site's `assets/`
folder beside it. The old scroll-drawn gold ribbon was removed. The `ribbon()` function still exists but returns
immediately, because its SVG is gone.

## How it sits in the AREMCA site

This folder is served at `/metal-explorer/` alongside the main AREMCA page (`../index.html`). The main menu has a
**Metal Explorer** item (between Management and Contact us) pointing here, and the explorer's logo and its
"AREMCA home" link (hidden below 760 px, where the logo does the job) point back to `../index.html`.
If you move the explorer to another path, update both links.

## Adding it to another website

**Option A, recommended: embed with an iframe.** The page has its own full-page dark design, global styles and fixed top bar, so an iframe keeps it isolated from the host site's CSS:

```html
<iframe src="/metal-explorer/index.html" title="AREMCA Metal Explorer"
        style="width:100%;height:100vh;border:0;display:block" loading="lazy"></iframe>
```

**Option B: serve it as its own page** at a path such as `/metal-explorer/` and link to it from the main site menu.

Merging the code directly into another page is not recommended. The stylesheet sets global rules on `html`, `body` and `*` that would restyle the host site.

## Look and feel

The explorer uses the AREMCA site's design: white page, gold accents (#c9962c / #a97a1d), gold text menu, gold eyebrow labels, large serif headings with an italic gold phrase, white cards with a red/teal/violet/amber base rule, pill buttons, the dark loader with counter, and the scroll-drawn gold ribbon. The hero, periodic table and element viewer sit on dark rounded stages, like the globe card on the main site.

## Notes for the developer

- The page includes one optional hook, `window.claude`, for refreshing stored data. It is only present on the original hosting platform. Elsewhere it is skipped automatically, and the page uses the built-in data.
- Prices: USGS Mineral Commodity Summaries annual averages, 2016 to 2025, converted to US$/kg. "Live price" buttons link out to Shanghai Metals Market (metal.com).
- Responsive from 360 px phones to wide desktops.
- Motion follows the device's `prefers-reduced-motion` setting: with it on, the loader, reveals, orbits, 3D crystals,
  globe rotation and chart animations are skipped. The "Motion on/off" switch under the hero atom pauses or resumes
  the looping animations for any visitor, and the "Play animations" link overrides the device setting. The choice is
  stored in `localStorage` under `me-motion`. Nothing advances on its own: the hero atom changes only when a visitor
  picks one.
- Keyboard focus: most controls are re-rendered with `innerHTML`, so the "focus continuity" block in the script puts
  focus back on the same control after every click, key press or change. When you add a handler, change steps with
  `goStep(j)`, and call `wantFocus(selector)` when a selection opens new content, so focus lands on that content's
  heading. The supply map is a single tab stop: the arrow keys move between countries and Enter selects.
- File size is about 850 KB, mostly embedded data and map shapes. Enable gzip or brotli on the server; it compresses to roughly 200 KB.
