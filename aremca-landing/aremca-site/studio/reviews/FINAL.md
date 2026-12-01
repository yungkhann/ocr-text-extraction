# Impeccable audit fixes (2026-11-24): handoff

**Status: implemented and checked. Not committed and not deployed.** Branch `stakeholder-revision`.

`scripts/verify.mjs` says NOT VERIFIED (run on cycle 18, the final code), for these reasons:

- The check "generated copies are current" fails, because `aremca-public/` and `dist/` are deliberately not
  regenerated (the brief and `AGENTS.md`). Vercel runs `tools/build-dist.mjs` on deploy.
- The visual audit's `home-768-no-preference` case fails to capture. See "Known".
- The independent review stopped at its third round, the most the workflow allows, with the verdict "fail" on two
  minor findings (F6, F7). Both were fixed after that round and checked here, not by the reviewer.
- Because of that, the review covers run `4a961cab` (cycle 17), not the final run `5899e2c8` (cycle 18), and
  `studio/plans/IMPLEMENTATION.md` was edited after it. The code differs from cycle 17 only in those two Explorer
  fixes. Cycle 18 differs from 17 in two home captures only, where two Sentinel-2 plates had not lazy-loaded yet
  (checked by a pixel diff and by eye).

The previous handoff (the stakeholder revision of 2026-11-23) is in `studio/reviews/FINAL-stakeholder-2026-11-23.md`.

Brief: `studio/research/IMPECCABLE_AUDIT_FIX_PROMPT.md`. The audit scored 13/20 (3 / 3 / 2 / 3 / 2). Records:

- root `DESIGN.md`, including its "Changes" list with one dated line per decision
- `.impeccable/design.json` and `.impeccable/surfaces/index-html.md`
- the top note of `studio/design/DESIGN.md`
- `studio/plans/IMPLEMENTATION.md`
- `studio/input/CONTENT.md` (the letter case of the four titles)
- `studio/input/asset-register.json`

## Changes by step

| Step | What changed |
| --- | --- |
| 1 Document | `DESIGN.md` rewritten from the shipped code: tokens, named rules (one accent, floor, ruled list, radius), the copper keep-list, the navy rule, the Explorer notes and the dated changes. The sidecar and the surface brief were regenerated to match. |
| 2 Colorize | Evaluate moves from Brand Navy to Map Ground, under its own horizon edge (47.12°N). The night chapter is now one ground. The sources are two ruled columns on chalk, with labels in Ink 2 (4.4:1 on chalk with Ink 3 failed axe). Navy is kept only for the primary button on light, the sheet's markers and the "Ranked target" row. Navy labels became Ink. |
| 3 Quieter | The hero's second line is Paper 2 with a Scrim 2 shadow: 3.6:1 median and 3.0:1 at p90 over the photo at 1440, against 2.9:1 and 2.4:1 for the old copper. `.fig` is Ink at 500 with tabular figures. Kickers are no longer copper. The reporting codes are Soft mono. |
| 4 Distill | Why AREMCA and the six factors are hairline-topped columns. Titles are in sentence case (recorded in CONTENT.md). The combine panel is removed: A to D are ruled rows and "Ranked target" is the one emphasised row. |
| 5 Typeset | The licences head is left-aligned with its note, like every other chapter. "What AREMCA does" is on one line on desktop. No dotted underline under MIMMM and (QP). Explorer: nothing under 11px (cell names hidden, the name stays as the label; on phones the mass leaves the cells; badges, shell labels and drawing labels are larger on phones; thumbnails drop their drawing labels). |
| 6 Layout | Method uses subgrid rows from 900px, so picture, index, title, text and "Its limits" line up across the columns (checked at 1440, 1280 and 1024). Explorer: the company measure (1720 inside `--margin`), and section tops at `--sec-t` (the dead gaps of about 160px are gone). |
| 7 Explorer colorize | Copper replaces interface blue: focus on night, the chosen chip, the motion switch, the map/globe switch, tags and tier bars. Buttons get radius 6 and the wipe. The "Z / Sym / Name" placeholder becomes "Pick any element to begin". Header links use the capsule's type with a copper active dot; the bar is kept and the reason is noted in DESIGN.md. Two dead rules (gradient text, blue glow) were removed. |
| 8 Adapt | 44px targets for the nav links, the logo link and the licence metal links ("gold" and "copper" through a centred 44px hit area). In the Explorer: carousel arrows, chips, the motion switch, "Open copper history", Sources, trail steps, Earlier/Later, drawing parts and price chips. |
| 9 Polish | One radius rule: documents 0, photographs and panels `--r-l` (12 to 20px), controls `--r-s` (6px). New tokens `--copper-text` and `--scrim-1..4`. 240px logo renditions (3.9 and 3.3 KB) with a srcset, plus their register entries. The licence map's pale sheet over the Ustyurt plateau was a bug (neighbour dimming scaled with brightness): it is fixed by a soft knee in `js/terrain.js`, and the seven stills were re-rendered on the GPU (3 to 5% smaller). The Tleumbet image is listed for the owner below. |

## Checks

| Check | Result |
| --- | --- |
| `scripts/checks.mjs` | 21 of 22 pass. The failure is generated copies: 39 site files changed or missing in `aremca-public/` (logos, photos, ground plates, stills, css, index, js, explorer), 31 stale files there, and `dist/aremca-website-standalone.html` out of date. |
| `tests/site.test.mjs` | 34/34. Two tests were updated to the intended changes: the sentence-case titles, and four edges each on its own transect. |
| `scripts/assets.mjs` | PASS |
| `tools/qa/explorer-checks.mjs` | PASS |
| `tools/qa/map-check.mjs` (GPU) | Five cases pass: 1440, 390, 320, 390 full, 1440 reduced. The no-WebGL case crashes on the removed `#geo` section, which is a known stale case, so the no-JS case did not run; the no-JS sweep below covers the licences still. |
| `tools/qa/funnel-check.mjs` | Fails, as the committed page does. It still expects the pre-revision labels ("Targets surveyed", ...), and its "holds for only 0.35 of a screen" failures appear at HEAD too (0.33 to 0.38). |
| `tools/qa/page-weight.mjs` | At 1×: 2.41 MB at 1440, 2.56 MB at 768, 2.31 MB at 390, all under the 3 MB budget. At 2×, desktop is 3.08 MB, already over budget in the committed page (3.08 MB). The +8.6 KB is the stylesheet and the three edge paths; the logos got lighter. |
| Rendered sweep, home | 1440, 1024 and 390 with motion; 1440 and 390 with reduced motion; 1440 and 390 without JS. Overflow 0, axe 0 (axe can't run without JS), no text under 11px, every target 44px or with a 44px hit area. |
| Rendered sweep, Explorer | 1440, 1024, 768, 600 and 390, and the collapsed table at 600 to 1440: overflow 0, no text under 11px. axe target-size shows 5 hits at 1440 and 8 at 1024, only when scrolled to the bottom: cells under the sticky header (the committed page shows 6 and 0). With the table at the top it is 0. The remaining small target is an inline footer link (exempt). |
| Visual audit | `studio/evidence/cycle-18` (run `5899e2c8`, the final code): 20 cases, 33 captures, 1 issue (the 768 capture). Cycles 15 to 17 were review rounds 1 to 3; 13 and 14 were earlier runs. |
| Impeccable detector | 26 warnings and 131 advisories. See "Detector" below. |

## Review and re-audit

One independent reviewer (a fresh agent with the brief, the docs, the rubric and the raw evidence, not this
assessment), three rounds. Its records: `studio/reviews/visual-review.json` (round 3, run `4a961cab`) and
`studio/reviews/AUDIT_2026-11-24.md` (all three rounds).

| Dimension | Before | Round 1 | Round 2 | Round 3 |
| --- | --- | --- | --- | --- |
| Accessibility | 3 | 3 | 4 | 4 |
| Performance | 3 | 3 | 3 | 3 |
| Theming | 2 | 3 | 3 | 3 |
| Responsive | 3 | 3 | 3 | 3 |
| Implementation integrity | 2 | 3 | 3 | 3 |
| **Total** | **13** | **15** | **16** | **16** |

The brief aimed for 17. The reviewer expected F6 and F7, now fixed, to lift Responsive and Implementation integrity;
that is its estimate, not a re-score. Performance stays at 3: three.js loads on the home page and the Explorer is a
1.1 MB single file, both outside this brief.

Defects found and fixed:

| Round | Finding | Fix |
| --- | --- | --- |
| 1 | F1 (major, there before this pass): on short phones the hero summary sat on the sunlit horizon (1.5:1 at 360 × 740) | On phones the foot carries its own Scrim 3 shade: 8.4:1 or better on every line from 320 to 599 wide |
| 1 | F2 (major): Explorer focus rings stayed interface blue; the copper token lost to `html[data-theme] body`; links, disclosures and fields used the browser ring; the trail's steps rang yellow | Matching selector; one ring rule for links, disclosures and fields; steps on the token. Copper on dark 6.7 to 8.8:1, navy on light 14 to 15:1 (reviewer, 175 Tab stops) |
| 1 | F3 (minor): "89-103" clipped in the 768 table | `<wbr>` after the hyphen; the ranges fit from 600 to 1920 |
| 2 | F4 (minor, there before): table symbols 9 to 10px in the collapsed and phone views | 11px floor |
| 2 | F5 (minor, there before): the table scrolled sideways by up to 32px at 600 to 630 | No 560px minimum from 600px |
| 3 | F6 (minor, caused by F5's fix): collapsed cells 22px tall at 600 to 607 (axe target-size, 88 cells) | A 1/.87 ratio in narrow containers: 27.8 × 24.2, axe 0, no overflow (checked here) |
| 3 | F7 (minor, there before): the info tile's atomic mass at 10px | 11px (checked here) |

Preferences the reviewer left open, not acted on:

- the Explorer's empty-state prompt sits in a slab that reads like a banner;
- the periodic table has no arrow-key navigation, so it costs 119 Tab stops;
- at 1024 one range label wraps and the other does not.

Manual checks by the reviewer, live, all passing in rounds 1 to 3:

- keyboard: skip link, header, the phone menu (trap, Escape, focus return), the disclosures, the licence cards, the
  Explorer's table and detail;
- focus;
- 200% zoom;
- reduced motion;
- motion: the edges rise and the funnel advances.

## Detector

The remaining warnings, and why they stay:

- **cramped-padding (12)**: full-bleed sections and ruled rows. Their insets come from `--margin` and the row padding, which the static scan doesn't resolve.
- **dark-glow (5)**:
  - 4 are the Night-tinted text shadows over the hero photograph (legibility shades with a 1px offset).
  - 1 is the Explorer's selected element cell, which glows in its family's data colour. It's not in the brief's list and is left for a decision.
- **low-contrast (4)**: gradients the scan can't see through. The Explorer bar is light in the final cascade, and the hero text sits over the photo, which was measured above.
- **tight-leading (2)**: titles at 1.2.
- **buried-raster (1)**: the paper logo, which cross-fades with the header theme.
- **overused-font (1)**: Inter Tight, the owner's choice of 2026-11-11.
- **marketing-buzzword (1)**: "World-class expertise.", an owner decision.

The advisories are sizes and colours outside the DESIGN.md scales: mostly in the Explorer's older skins and its data colours.

## Owner decisions

1. **"World-class expertise."** in the hero is the stakeholder's own headline, but PRODUCT.md says "no hype words" and the detector flags it.
2. **"From 174 prospects to four priority sites."** (the funnel) and **"AREMCA exploration licences: four prioritised sites."** say the same thing in consecutive chapters. One could change; the copy is fixed, so this is not changed here.
3. **Tleumbet's Sentinel-2 plate shows cloud.** No cloud-free scene is on disk, so a new download is needed (the register records the scene date).

## Known, not changed

- **Explorer targets under 44px** (detail states):
  - the atom-step property buttons (28px)
  - the family filter buttons (23px)
  - a checkbox (15px)
  - the history timeline markers
  - the drawing hotspots (21 to 36px)
  - the rank rows (29px)
  - map country paths (exempt as a graphic)
  - the inline footer link (exempt)
- **Explorer table cells**: 28 to 44px between 600 and about 1000px wide (18 columns; WCAG's 24px minimum holds, 44px
  cannot fit). The 5 to 13 axe target-size hits seen only when the page is scrolled to the bottom are cells under the
  sticky header (0 with the table in view; the committed page shows the same).
- **Phones**: "What AREMCA does" breaks after "What" below about 400px, because the heading at its 42px minimum is wider than the column.
- **The 768 capture**: Chromium can't take a full-page capture of an 18,700px page with a live WebGL canvas on this GPU path. Reduced motion (a still, no WebGL) captures fine. The page is no taller than the committed version (18,703 against 18,754px).
- `tools/qa/nav-contrast.mjs` is stale for this header (see the memory notes); `map-check`'s no-WebGL case and `funnel-check`'s labels are stale too.

## Files

- **Changed**:
  - `css/style.css`, `index.html`, `js/terrain.js`, `metal-explorer/index.html`
  - `assets/terrain/still-*.webp` (7)
  - `studio/input/asset-register.json`, `studio/input/CONTENT.md`
  - `tests/site.test.mjs`
  - `DESIGN.md`, `.impeccable/design.json`, `.impeccable/surfaces/index-html.md`
  - `studio/design/DESIGN.md`, `studio/plans/IMPLEMENTATION.md`, `studio/evidence/checks.json`
- **New**:
  - `assets/img/logo-navy-240.webp`, `assets/img/logo-paper-240.webp`
  - `studio/evidence/cycle-13/` to `cycle-15/`, `studio/evidence/explorer/`
  - `studio/reviews/visual-review-cycle-10-2026-10-26.json` and `FINAL-stakeholder-2026-11-23.md` (archived copies)
  - `studio/reviews/AUDIT_2026-11-24.md`, `studio/reviews/visual-review.json` (the reviewer's), `studio/evidence/cycle-16/` to `cycle-18/`
