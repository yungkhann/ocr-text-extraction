# AREMCA site: fix the Impeccable audit of 2026-11-24

You are working in `aremca-landing/aremca-site` on branch `stakeholder-revision`. An Impeccable audit of the company
page (`index.html`, `css/style.css`, `js/`) and the Metal Explorer (`metal-explorer/index.html`) scored 13/20. Fix
every finding below, verify the fixes, and leave both the design docs and the site telling the same story.

## Before you start

1. Read `AGENTS.md`, `PRODUCT.md` and `studio/input/CONTENT.md`. Follow the `site-studio` workflow
   (`.agents/skills/site-studio/SKILL.md`) for review and delivery. Its critique loop is capped at three cycles.
2. Load the Impeccable skill at `../../.claude/skills/impeccable/SKILL.md`, then run
   `../../.claude/skills/impeccable/scripts/impeccable context --target index.html` once. Read `craft-floor.md` before
   your first UI edit. For each step below, read that command's reference file (`reference/<command>.md`) and follow
   it.
3. The dev server is `python3 -m http.server 4317 --bind 127.0.0.1` from the repo root. It sends no Cache-Control
   header, so hard-reload or use a fresh browser context after JS/CSS edits.

## Hard constraints

- **Copy and facts are fixed.** Do not change any wording, figure or claim in `index.html` or the Explorer. The hero
  ("Data-driven mineral exploration. / World-class expertise."), the Why AREMCA texts (Services 1 to 4, verbatim) and
  the licences heading ("AREMCA exploration licences: four prioritised sites.", the stakeholder's own wording) are
  approved. You may change markup, classes, colour and layout around them, and you may change letter case only where
  noted below.
- **Refinement, not redesign.** Keep the section order, the photo hero, the content, all features, and the three
  tiers every scene has (no JS, reduced motion, full motion).
- **Explorer data colours stay.** The element-family colours, price-chart colours and the confidence pills in the
  platform screenshot are data, not interface.
- **`js/funnel.js` measures the list's overflow to decide whether it fits.** Never pre-translate `.fz-step`
  downward in a reveal.
- **Page weight.** The home page is about 2.4 MB against a 3 MB audit budget. Add no new images without measuring.
- **Vercel runs `tools/build-dist.mjs`.** Any asset in `studio/input/asset-register.json` that nothing references
  fails the deploy. If you stop using an asset, update the register in the same change.
- **Don't regenerate `aremca-public/` or `dist/`.** Run `node tools/build-dist.mjs --check` and report any drift;
  regenerate only if the owner asks.
- **Browser automation must stay low on CPU.** Launch one Playwright browser (from `tooling/visual-qa`), with
  `--use-angle=metal --enable-gpu --ignore-gpu-blocklist` and never SwiftShader. Open one page at a time. Run a CPU
  watchdog that stops the run if Playwright processes stay above ~400%. Close the browser in `finally`, and confirm
  with `ps` at the end that no Playwright processes are left. Kill only Playwright processes.
- Don't commit or push unless asked.

## The work, in order

### 1. Make the docs match the site: `/impeccable document`

`DESIGN.md` and `.impeccable/surfaces/index-html.md` still describe the old site: the pinned "Descent" hero, horizon
edges at every boundary, "no cards, no boxed containers", and Geologica. The 2026-11-23 stakeholder revision shipped
something else: a photo hero (`assets/photo/hero-steppe-*.webp`) and new Archives, Method and Evaluate sections.
- Rewrite both files from the shipped code, folding in the decisions from steps 2 to 9 as you make them.
- Keep the decision history short: one dated line per change.
- Update `.impeccable/design.json` if the document reference asks for it.

### 2. One night, not three blues: `/impeccable colorize`

`--navy` #002060, `--night` #061433 and `--map-bg` #061426 sit 1.02 to 1.21:1 apart, so where they meet the join
looks like a mistake.
- `.evaluate` (`css/style.css`, about line 328) is Brand Navy and cuts straight into `.traction` (`--map-bg`). Move
  Evaluate onto `--map-bg` so Evaluate → Traction → Licences is one ground with no seam.
- Then decide the boundary from the white Method section into Evaluate. Either reuse the horizon-edge component (an
  elevation profile from `assets/sayak/profiles.json`, as the hero bottom does) or keep a straight cut. Be consistent
  with Management → Contact.
- `.sources` (about line 283) is a Brand Navy rounded panel inside the light Archives section. Make it a `--night`
  panel, or drop the panel and let it sit on the chalk ground as ruled columns. Choose whichever reads better beside
  the step 4 changes.
- After this, Brand Navy appears only on the primary button on light grounds, the numbered sheet markers and the
  "Ranked target" row. Record that rule in DESIGN.md.
- Check that text on every moved ground stays AA. `--paper-2` on `--map-bg` is 9.05:1.

### 3. Copper only where something happens or can be done: `/impeccable quieter`

- **Hero:** `.hl+.hl{color:var(--copper-hi)}` (about line 200) makes "World-class expertise." the same colour as the
  primary button under it. Set that line in `--paper-2` (or paper at a lighter weight), so the copper button is the
  only copper in the first view.
- **Why AREMCA:** remove the copper from the `<b class="fig">` figures (Tier-1, ~50M, 1%, Seven years, 19, 4). Show
  them in `--ink` at weight 500, tabular where they are numbers. Keep the `<b>` markup.
- **Sources kickers** ("THE PLATFORM'S SOURCES", "FURTHER REFERENCES…"): use `--paper-2` meta style, not copper.
- **Reporting codes** (`.code-list dt`): use `--paper` or `--soft` mono. Copper stays only if the codes are links.
- **Keep copper for:** the buttons on dark, the active nav dot, the selected licence and its pin, the funnel progress
  rail and its active "4", the numbered indices in Method (01/02/03, as data labels) and focus rings on dark.
  Write this list into DESIGN.md.

### 4. Lists, not card grids: `/impeccable distill`

The About section's ruled rows (What / How / Why it matters: label column, text column, hairlines) are the strongest
pattern on the page. Reuse that pattern.
- **Why AREMCA** (`.why-item`, four chalk cards): turn it into four ruled rows or four hairline-topped columns. No
  fill, no radius, no box shadow.
  - Change the titles to sentence case: "Vast resources", "Data-driven targeting", "Local relationships",
    "Exploration expertise". That is a case change only, not a wording change.
  - Record the case change in CONTENT.md.
- **Evaluate factors** (`.factor`, six cards): turn them into a 3×2 grid of hairline-topped columns (or ruled rows)
  on the night ground.
- **Combining the evidence** (`.combine`, `.stack`): remove the outer bordered panel.
  - The A–D layer list is boxed like buttons but isn't interactive. Make it plain rows with a mono letter and a
    hairline.
  - Keep "Ranked target, where the layers agree" as the one emphasised row.
- **Licence cards:** keep them. They are interactive (they fly the map), so a container is justified there.
- Check the no-JS and reduced-motion tiers of each section you touch.

### 5. Typography consistency: `/impeccable typeset`

- **Licences heading:** it is centred, and every other section heading is left-aligned. Left-align it with its note,
  or record in DESIGN.md why the map chapter alone is centred.
- **"What AREMCA does":** at 1440px it breaks as "What / AREMCA does". Fix the wrap with a measure or `text-wrap`
  change, not a size hack.
- **Team heading:** remove the dotted `<abbr>` underline inside the "Mark Parker, MIMMM" heading (and on "(QP)" in
  the role line). Keep the `title`, or give the expansion in a visually hidden span.
- **Explorer type sizes:** periodic-table numbers and masses are 8.95px on desktop and **7px on phones** (119 nodes,
  rules around `metal-explorer/index.html` lines 823 to 825, `clamp(6px…)` and `clamp(7px…)`). Set a floor of 11px.
  On phones, drop the mass from the compact cells and show it in the element detail instead. Raise any other text
  below 11px (9px, 9.5px, 10px).

### 6. Alignment and rhythm: `/impeccable layout`

- **Method:** the first column's caption runs to three lines, so its "01 Remote sensing" index and title sit about
  38px below columns 02 and 03. Align the index, title and body across columns (`grid-template-rows: subgrid` on the
  three columns, or a fixed caption block). Check it at 1440, 1280 and 1024.
- **Explorer:** the content box is 1204px with 118px margins, and the company page uses `--maxw` 1720 with `--margin`.
  Use the company page's margin and max-width tokens. Also remove the ~160px dead gap above "Elements shaping our
  future" and "Pick any element".

### 7. Make the Explorer part of AREMCA: `/impeccable colorize` on `metal-explorer/index.html`

- Replace the interface blue (#6fb2ff and #7FB2FF glows, the active element chip, the motion toggle, focus states)
  with the company accent: copper #c87945 / #e5a16d, with #a35d2f for copper text on light grounds.
- Buttons ("Explore the table", the carousel arrows, the element chips): use the company radius (`6px`) and the wipe
  button style where practical.
- The empty state ("Sym / Name / Z" under "Pick any element to begin") reads as broken data. Replace the dummy tile
  with a plain prompt, or with a real default element such as copper, using existing copy only.
- Keep the Explorer's header bar if converting it to the capsule is large. If you keep it, match the capsule's link
  type, colours and active state, and note the decision in DESIGN.md.

### 8. Tap targets: `/impeccable adapt`

Bring these to at least 44px hit area. Use padding or a pseudo-element hit area so the visual size stays the same:
- the licence metal links (25px tall);
- the Explorer element chips (38×30);
- "Open copper history" (22px);
- the Explorer "Sources" summary (26px);
- the motion toggle (31px).

### 9. Tokens and leftovers: `/impeccable polish`

- **Radius:** one rule. Documents (the archive sheet, the satellite image, the map) are square; photographs and
  panels use `--r-l`; controls use `--r-s`.
  - Replace the `12px`, `10px` and `4px` literals.
  - `var(--r-m,12px)` refers to a token that doesn't exist: define it or remove it.
- **Colours:**
  - Add `--copper-text:#a35d2f` and use it for the three hard-coded uses.
  - Collapse the ~15 different `rgba(6,20,51,α)` scrims into a small named scale (for example `--scrim-1..4`).
- **Logos:** `logo-navy.webp` and `logo-paper.webp` are 560px wide and shown at 118px. Add a 240px rendition with
  `srcset` and register it in `studio/input/asset-register.json`.
- **Licence map:** check the lighter translucent polygon south-west of Kazakhstan (over Uzbekistan and Turkmenistan)
  at rest on desktop. It looks like a mask or neighbour-border artifact from `js/terrain.js` or
  `assets/terrain/borders-2048.webp`. Fix it if it is a bug; if it is intended, document it.
- **Tleumbet thumbnail:** the white blobs look like cloud. If a cloud-free Sentinel-2 scene is already in `assets/`,
  use it. Otherwise list it for the owner; don't fetch new imagery without asking.

## Don't change; list for the owner

Put these in the final report as owner decisions. Don't edit them:
- "World-class expertise." is flagged as a buzzword, against PRODUCT.md's "no hype words".
- "From 174 prospects to four priority sites." is followed straight away by "AREMCA exploration licences: four
  prioritised sites.", so the page says the same thing twice.
- The Tleumbet image, if no better scene is on disk.

## Verification (order matters)

Finish every edit to fingerprinted paths (tests, css, js, `studio/input`, `studio/design`) **before** the audit. Then
run, in this order: checks → audit → review → verify.

1. **Engineering checks:** the project's checks as listed in `studio/workflows/verification.md`, plus
   `node tools/build-dist.mjs --check`. Run the relevant `tools/qa/*` scripts (`map-check.mjs` with `--gpu`,
   `funnel-check.mjs`, `explorer-checks.mjs`, `page-weight.mjs`).
   - Known stale `map-check` cases: the no-WebGL case crashes on the removed `#geo`, and the reduced-motion 3-frame
     failure was already there before this work. Report them, but don't chase them.
   - `tools/qa/nav-contrast.mjs` doesn't work with the current header; skip it.
2. **Rendered pass:** one Playwright browser, with the flags and watchdog above.
   - Both pages at 1440×900 and 390×844, plus 1024×768 for Method and the Explorer.
   - Run axe-core (wcag2a, wcag2aa, wcag21aa, wcag22aa) at each size. The target is still **0 violations**.
   - Confirm `scrollWidth - innerWidth === 0`.
   - List any interactive element under 44×44.
   - Run the computed-style sweep: no text under 11px; text colours limited to the token set.
   - Also capture reduced motion (`reducedMotion: 'reduce'`) and no-JS states of every section you changed.
3. **Detector:** run `../../.claude/skills/impeccable/scripts/impeccable detect --json index.html css/style.css js/*.js metal-explorer/index.html`.
   Then check each finding in context. These were false positives last time:
   - dark-glow on the hero text shadow;
   - buried-raster on the hover portrait;
   - cramped-padding on full-bleed sections;
   - Explorer low-contrast on a gradient;
   - Explorer data colours.
4. **Re-run `/impeccable audit`** and report the new score per dimension next to the old one: 3 / 3 / 2 / 3 / 2 =
   13/20. Aim for 17 or more.
5. **Review and deliver:** do the site-studio critique with at most three cycles and one independent reviewer. Give
   the reviewer the brief, DESIGN.md, the screenshots and the rubric, but not your verdict. Then run
   `node scripts/verify.mjs --report … --review … --checks …`.
   - Draft `studio/reviews/FINAL.md` before the final gate.
   - The report covers: what changed per step, commands and results, screenshot paths, anything skipped and why, and
     the owner decisions above.
