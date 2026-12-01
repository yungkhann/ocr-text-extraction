# Prompt: rebuild the AREMCA company page as a Trionn site, keeping only the licences map and the management board

To run it, paste this into a new Claude Code session opened in this folder:
`Read studio/research/TRIONN_FULL_PROMPT.md and carry it out end to end.`

Prepared 2026-11-04 (night). It supersedes `studio/research/TRIONN_REDESIGN_PROMPT.md`, whose restrained pass is already
on disk (Inter Tight, mono links, pills, registration frames, column hairlines, the dark close). This prompt goes the
rest of the way: the owner wants the page to **look like [trionn.com](https://trionn.com/), with its animations and
everything**, and wants every section's design replaced **except the licences map (`#licences`) and the management
board (`#management`)**, which stay exactly as they are now.

## 0. How to work

1. Do not ask questions. Every decision is below; where one is still open, take the option closest to Trionn that
   needs no 3D, no new copy and no extra assets, note it in one line in the report, and keep going.
2. Direct execution: no critique rounds, no `scripts/verify.mjs`, no `studio/reviews/FINAL.md`, no new folders under
   `studio/evidence/`. Do the work, run section 8 once, fix what fails, report briefly.
3. Do not commit, push or deploy. Everything stays uncommitted on `main` with the owner's other uncommitted work.
4. Read `index.html`, `css/style.css`, `js/main.js`, `js/archives.js`, `js/funnel.js`, `js/licences.js` and
   `tests/site.test.mjs` first. Save the text baseline (section 2) before the first edit.

## 1. What stays

- `#licences`: the heading, note, site list, terrain map, pins, place names, Metal Explorer links, `js/licences.js`,
  `js/terrain.js`, the stills and every style under `/* ---------- licences:` in `css/style.css`. Do not touch them.
- `#management`: the grid, portraits, black-and-white-to-colour hover, hairlines, names, roles, bios, the advisory card
  and its styles under `/* ---------- management`. Do not touch them.
- Section order and ids: hero, about, platform, traction, licences, services, management, contact.
- The data pictures and their scripts: the About archives sequence (`js/archives.js`, its beats, coordinates, caption
  plate, scan line, outline, zoom, link, placeholder tag and credits) and the funnel's 174 → 19 → 4 dot field
  (`js/funnel.js`, its canvas, list, names and settled states). Restyle their frames and type; keep their logic.
- Lenis, GSAP, ScrollTrigger and SplitText are vendored; three.js r128 is used only by the terrain. No new libraries.

## 2. Copy rule

No new words. **Visible text, `<title>`, the meta description, `alt`, `aria-label`, `title`, labels, captions,
credits, coordinates and figures stay as they are.** Two things are allowed because Trionn's patterns need them and
they add no copy:

- **Repeats** of strings already on the page, marked `aria-hidden="true"`: the marquee band repeats the four licence
  names, and the closing wordmark repeats "AREMCA".
- **Decorative numerals written by JavaScript** and hidden from assistive technology: the preloader's 0 to 100 count.

Draw every "+" and cross with CSS lines, never a glyph. Check it with the two snapshots: the strict one (every word in
order) may differ only by those repeats; the set one (each distinct word once, plus every text attribute) must not
differ at all.

```js
// <scratchpad>/text-snapshot.mjs      strict: every word in order, then the text attributes
// <scratchpad>/text-snapshot-set.mjs  set: each distinct word once, then the text attributes
import { readFileSync } from 'node:fs';
const h = readFileSync(process.argv[2], 'utf8').replace(/<!--[\s\S]*?-->/g, '').replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, ' ');
const attrs = [...h.matchAll(/\s(alt|aria-label|title|content|placeholder|value|label)="([^"]*)"/g)].map(m => `@${m[1]}: ${m[2]}`);
const words = h.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').split(/\s+/).filter(Boolean);
const set = process.argv[1].includes('-set');
console.log([...(set ? [...new Set(words)].sort() : words), '-----', ...attrs.sort()].join('\n'));
```

## 3. The look (Trionn, dark opening)

- **Grounds.** Open near-black like Trionn: the hero on `--dark` (#05080f) with light-grey type (`--ink-d`, never
  white) and grey hairlines (`--line-night`). About and Platform on the cool light gradients (`--g-up`, `--g-down`),
  Traction and Licences on `--map-bg`, Services and Management light, Contact on `--dark`. Light sections meet each
  other edge to edge; dark meets light with a hard cut, as on Trionn.
- **Type.** Inter Tight display (already self-hosted) for h1, h2, h3, the About statement, the funnel figures, the
  marquee and the wordmark: weight 400 to 500, tracking about −0.045em, leading 0.92 to 0.98, hero h1 up to
  `clamp(52px, 9.5vw, 150px)`. Geologica body at 18px (17px on phones). Martian Mono, uppercase, 13px, for kickers,
  indices, coordinates, labels, the preloader count and every link-style action.
- **Components.** The mono underline link with the arrow (`.btn-under`), the pill (`.pill`), the registration frame
  (`.reg`: a hairline box with a small cross outside each corner), column hairlines (`.cols`) in Platform and Services,
  and Trionn's two-cell hairline info box in the hero.

## 4. Motion (all of Trionn's that need no 3D and no new copy)

Everything below runs only with JavaScript, GSAP and no `prefers-reduced-motion`. Reduced motion shows every section
settled and still, in flow; without JavaScript everything is visible in flow.

1. **Preloader** (once per session, as now): the emblem in a registration frame, LONDON · ASTANA, a mono count from 0
   to 100 with a 1px progress line, about 1.5s, then a fade. Failsafe at 2.6s.
2. **Hero.** Headline lines rise behind masks (0.8s, 90ms stagger, `--ease-soft`); the hairline arcs draw across the
   screen (1.6s); sparse dust drifts on a 2D canvas (about 70 particles, DPR capped at 1.5, drawn only while the hero
   is on screen, stopped otherwise); the links and the info box fade up. On scroll the landscape plate parallaxes
   gently (up to 8%) and opens from 6% inset to its frame, and the headline sinks and fades.
3. **Reveals.** Every h2 and "Let's talk." rise behind line masks (SplitText lines) once; paragraphs, labels, rows and
   cards fade up 20px; figures open with a clip-path wipe and settle from scale 1.06 to 1.
4. **Marquee band** before the funnel: the four licence names, giant and outlined, separated by CSS crosses, moving
   with the scroll (scrubbed, no loop).
5. **Platform strip.** On wide screens (1100px and up) the three steps pin and slide horizontally between column
   hairlines as the visitor scrolls, like Trionn's work strip; two columns on tablets, a stack on phones.
6. **Stat cards.** The funnel's three rows are hairline cards that tilt in (rotateX 10° to 0) once, and each figure's
   digits rise behind a mask when its stage arrives (the digits are the existing text, wrapped in spans).
7. **Services.** Rows reveal with the existing trace draw; on hover the title shifts 8px and the trace turns copper.
8. **Closing.** "Let's talk." left, the email and "Copy email" right, the label columns, then a giant outlined wordmark
   that fills on hover, then the footer.
9. **Pointer.** With a fine pointer: a small copper ring follows the cursor and grows over links and buttons; pills and
   underline links are magnetic (up to 6px). The native cursor stays.
10. **Lenis** with a touch more inertia (lerp 0.08).

Left out, because they need 3D, sound, new copy or stock media: the glass logo, press-and-hold, the line toys, sound,
videos, local time, awards and partner logos.

## 5. Section by section

1. **Header.** As now: logo left, plain nav, "Contact us" as the filled pill, translucent backdrop once scrolled, the
   outline pill menu button on phones. It is light-on-dark over the hero by `data-theme`.
2. **Hero** (dark): the dust canvas and the arcs behind; the headline top left with the sub-line in `--paper-2`; the
   two mono links; the plate lower right in a registration frame; the descriptor and LONDON · ASTANA as two dark
   hairline cells in its corner.
3. **About** (light): label and heading left, the statement right with its word fill, the signature, then the archive
   stage in its registration frame, unchanged in behaviour.
4. **Platform** (light): the strip of section 4.5. Each card: figure in a registration frame, mono index and label, h3,
   text. Never upscale a raster past 1.5× its pixel width.
5. **Traction** (dark): the marquee band, then the funnel stage with the stat cards.
6. **Licences**: untouched.
7. **Services** (light): the hairline table between column hairlines.
8. **Management**: untouched.
9. **Contact** (dark): section 4.8.

## 6. Engineering constraints

- Real assets only; no AI imagery, no 3D, no new WebGL, no stock, no video.
- One `requestAnimationFrame` per scene, rendering paused off screen, DPR capped, GPU-composited properties only
  (`transform`, `opacity`, `clip-path`), CLS near 0, the hero image preloaded.
- Files you may change: `index.html` (structure and classes), `css/style.css`, `js/main.js`, `js/archives.js`,
  `js/funnel.js` (style hooks only), `tests/site.test.mjs` (structural assertions only), `DESIGN.md` (a short note),
  `studio/STATE.md` (five lines). Regenerate `aremca-public/` and `dist/` only with `node tools/build-dist.mjs`.
- Do not touch `metal-explorer/`, `studio/input/CONTENT.md`, `docs/`, `js/vendor/`, `js/terrain.js`, `js/licences.js`,
  `tools/`, or the licences and management markup and styles.

## 7. Browser QA limits

As in the previous prompt: every Playwright run goes through the GPU preload (`<scratchpad>/gpu-launch.mjs`, Metal,
with the CPU watchdog), one browser at a time, output in the scratchpad, never `tools/qa/geology-check.mjs`. If the
watchdog fires, stop all browser QA and report the visual checks as unverified. Finish with the process check.

## 8. One verification pass

1. Both snapshot diffs from section 2.
2. `node --test tests/site.test.mjs`.
3. `node tools/build-dist.mjs`, then `--check`.
4. With `python3 -m http.server 4317` running: `tools/qa/scroll-states.mjs` at 1440x900 and 390x844, motion and
   `--reduced`; `tools/qa/funnel-check.mjs`; `tools/qa/map-check.mjs` (its no-WebGL case still looks for the removed
   geology section and throws there; report that as pre-existing); `tools/qa/dist-smoke.mjs`. Open the contact sheets
   and look at them. Fix what is visibly wrong and re-capture once.
5. Stop the server and run the process check.

## 9. Report

What changed, section by section, in a few lines each; the files touched; each check passed or failed with its output
if it failed; both snapshot results; anything not verified; the judgment calls under rule 0.1. Nothing else.
