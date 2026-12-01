# 05 · Build prompts

Copy-ready prompts for Claude Code or Codex in this repository. Run them in order: one prompt per session or per phase.
Each one names its inputs, its limits, what "done" means and the one check that proves it.

The **master prompt** goes first in every session. The phase prompts refer to `03-redesign-concept.md` (what it looks
like) and `04-implementation-plan.md` (how to build it). The section numbers below point into those files.

---

## Master prompt (paste at the start of every build session)

```text
You are building the "Descent" redesign of the AREMCA company page in this repository.

Read first, in this order:
1. AGENTS.md (working agreement and permission boundaries)
2. studio/research/terminal-industries/03-redesign-concept.md (the look and behaviour: source of truth)
3. studio/research/terminal-industries/04-implementation-plan.md (files, phases, code sketches, tests)
4. studio/input/CONTENT.md (the only source of words and facts)
5. The Impeccable skill at ../../.claude/skills/impeccable/ (SKILL.md, then reference/craft-floor.md)
   and the frontend-design skill.

Hard rules:
- No new visible words, alt text, aria-labels or facts. Move existing strings only. Anything new is a question for
  the owner, not an edit.
- Plain HTML/CSS/JS. No build step and no new libraries. Use the vendored GSAP, ScrollTrigger, SplitText and Lenis.
- Kazakhstan is drawn only in #licences. Keep section ids, order, anchors and navigation labels.
- No generated or procedural 3D, no Blender, no AI imagery.
- Do not change the logic of js/funnel.js, js/licences.js or js/terrain.js.
- Never pre-translate .fz-step downward.
- Every scene has three tiers: motion, prefers-reduced-motion, and no JS.
- Only transform, opacity, clip-path, stroke-dashoffset and colour animate.
- Browser automation: one Playwright browser and one page at a time, --disable-gpu, no SwiftShader flags, a CPU
  watchdog, close() in finally, output in the session scratchpad. Never touch the user's own Chrome. Terrain renders
  only with the Metal GPU preload from studio/research/EARTH_AI_REDESIGN_PROMPT.md.
- Do not regenerate aremca-public/ or dist/ until the final phase. Never commit, push or deploy.

Working style: implement directly. One focused check per phase; fix what fails. Report in five lines or fewer: what
changed, the check, its result, anything pre-existing, and any owner question.
```

---

## Phase 0 · Baseline

```text
Phase 0 of the Descent redesign (04 §3, Phase 0). Change no site files.

1. Save to the scratchpad the strict and set text snapshots of index.html (the method in
   studio/research/TRIONN_FULL_PROMPT.md §2).
2. Run node --test tests/site.test.mjs and node tools/build-dist.mjs --check, and record the pass/fail counts.
3. Capture today's page at 1440×900 and 390×844, top to bottom, under the browser rules, into the scratchpad.

Done when the snapshots, the test counts and the captures exist. Report their paths and counts.
```

---

## Phase 1 · System: tokens, type, buttons, capsule, removals

```text
Phase 1 of the Descent redesign. Follow 03 §2 (tokens), §5.0 (header) and §6 (global behaviour), and 04 §3 Phase 1
steps 1 to 7. Use Impeccable typeset and layout; read craft-floor.md before the first edit.

Build:
- The :root tokens of 03 §2. Keep every token name that tests or modules read.
- Inter Tight and Martian Mono only. Remove the Geologica @font-face and its preload.
- The 12-column grid with fluid margins and gutters (4 columns under 768 px).
- One .btn wipe component (04 Phase 1, step 4) used by the header CTA, the hero actions and the contact email and
  copy buttons.
- The floating glass capsule header. Its theme follows data-theme and switches instantly: no colour, background or
  opacity transition, as the test "the header never fades its text and its ground together" requires. Add a copper
  active-link dot (aria-current).
- The phone drawer as a right-hand night-glass panel, links fading letter by letter. Keep the existing open, close,
  Escape and focus-trap code.
- Remove the preloader (#intro and the intro-on code), hero dust, hero arcs, the marquee band, the column hairlines,
  the pointer ring and the magnetic buttons.

Acceptance:
- Every resting text colour meets AA.
- The capsule fits at 1440, 1024, 768 and 390 with no overflow.
- The drawer opens, traps focus, closes on Escape and scrolls when it is short.
- The strict and set text snapshots differ only by the removed preloader line.

Check: node --test tests/site.test.mjs. The only acceptable failures are the ones 04 §7 lists for Phase 2. Then run
tools/qa/nav-contrast.mjs.
```

---

## Phase 2 · The Descent (signature)

```text
Phase 2 of the Descent redesign: the signature scene. Follow 03 §5.1 exactly (layout sketch, beat script table, phone,
reduced motion, credits) and 04 §3 Phase 2 (markup, layering, score, captions, phones, tiers). Use Impeccable animate,
then adapt.

Build:
- Move the #fa archive stage from #about into #hero as one pinned track: 400vh on desktop, 340vh under 600 px wide.
  Beat 0 is today's hero, full bleed: sky layer, h1, land layer in front, the descriptor on a night chip, the two
  actions as .btn, LONDON · ASTANA, and a wordless copper scroll bead.
- Extend js/archives.js with the beat-0 sink, the upward copper lift (land → survey sheet), the night letterbox band,
  the letter-scrubbed captions (copper head, then paper, then fade out by letter) and the exit (stage yPercent 0 → 30).
  Keep the existing wipe, ghost, outline draw, zoom, label and the link-focus handler.
- Keep the IntersectionObserver gating and the image priming. Write styles directly. No GSAP inside archives.js.
- The Copernicus credit stays directly under the stage.
- Reduced motion: no pin; a static beat 0, then stills cross-fading at thresholds. No JS: beat 0, then today's
  side-by-side layout.

Acceptance:
- At p = 0, the first screen shows the h1, descriptor and both actions, unobstructed.
- Each caption is readable on its band at 1440, 1920 and 390.
- The h1 passes behind the ridge, never in front of it.
- All four captions stay in the DOM; none is display:none.
- No long task over 50 ms while scrubbing.

Tests: update only "About reads one licence twice…" so that it looks for the same four captions in #hero (04 §7).
Check: tests, tools/qa/hero-ridge.mjs, and tools/qa/scroll-states.mjs in both motion tiers at 1440 and 390. Look at
beats 0 to 4 yourself before reporting.
```

---

## Phase 3 · Horizon edges

```text
Phase 3 of the Descent redesign. Follow 03 §3 (the motif) and 04 §3 Phase 3.

1. Add --profiles-only <out.json> to tools/make-sayak.py:
   - read the Copernicus DEM GLO-30 over studio/input/geo/sayak-footprint.json with the same STAC and COG range
     requests as the hillshade;
   - take four W–E transects (47.12, 47.14, 47.16 and 47.18°N, 160 samples each), apply a 3-point mean, and normalise
     to y ∈ [10, 100] in a 0 0 1600 100 viewBox;
   - write the four d strings with their metadata to assets/sayak/profiles.json.
   Run it once, with python -I.
2. Put one .edge SVG (aria-hidden, focusable=false) as the first child of #about, #traction, #services and #contact,
   each with one profile's d string, filled with that section's own ground.
3. Scrub --rise from 0 to 1 per edge (start "top bottom", end "top 30%"). It stays 1 under reduced motion and without
   JS.
4. Register the profiles in studio/input/asset-register.json: derived, decorative, with the hillshade's Copernicus
   notice.

Acceptance:
- No seam line at any boundary at 1440 or 390.
- Section content clears the edge.
- The path data matches profiles.json.

Check: add the test "the horizon edges are decorative and come from the DEM profiles" (04 §7) and run the tests.
```

---

## Phase 4 · About: the statement and the survey grid

```text
Phase 4 of the Descent redesign. Follow 03 §5.2 and 04 §3 Phase 4.

- About is now the eyebrow, h2, statement (.fill) and signature, centred, with the horizon edge on top.
- Add the shared writeHead(el, {by, start, end}) helper to js/main.js and expose it as window.AREMCA.writeHead.
  Words go ink-2 → copper → ink. Unreached words stay at opacity 1 in ink-2, so the test "the About statement is
  readable before it fills" stays green.
- Add js/survey-grid.js:
  - a 2D canvas at DPR 1: a 72 px station lattice (48 px on phones);
  - a drifting two-blob anomaly mask that tints stations copper;
  - at most two flight-line streaks along lattice rows;
  - at most 30 fps, running only while visible and the tab is shown;
  - one static frame under reduced motion.
- Content drift of ±12% of spare height (scrubbed).

Acceptance:
- Each canvas frame takes 2 ms or less at 1440×900, and no long tasks appear in a 5 s scroll trace.
- The text is fully inked under reduced motion.

Check: the tests, plus a 5-second performance trace of scrolling About, one browser.
```

---

## Phase 5 · Platform: the sticky steps

```text
Phase 5 of the Descent redesign. Follow 03 §5.3 and 04 §3 Phase 5.

- Replace the pinned horizontal strip with the sticky split:
  - left: the three steps (existing index, verb, h3 and body; body text through writeHead by word);
  - right: a sticky 18 px-radius media panel with the three existing images and alt text, a clip-path wipe upward
    between them, and a copper survey tick on its left edge that slides to the active step;
  - a mono odometer 01/03 (aria-hidden).
- Add js/steps.js. Desktop (1024 px and up): one ScrollTrigger per step on a 45% reading line. Below 1024 px: a
  scroll-snap row with prev/next buttons, the active card picked by an IntersectionObserver, and the tick on the
  bottom edge.
- Reduced motion and no JS: a plain stack with each image above its step.

Acceptance:
- The sticky panel fits at 1280×720.
- Tab reaches prev/next and every abbreviation keeps its title expansion.
- No new words.

Check: tests, then a look at 1440, 1280×720, 768 and 390.
```

---

## Phase 6 · Funnel and licences: restyle only

```text
Phase 6 of the Descent redesign. Follow 03 §5.4 and §5.5 and 04 §3 Phase 6. Restyle only; the scripts stay untouched.

- Funnel:
  - put it on the night ground with the top horizon edge, and re-type .fz-* to the tokens;
  - give .fz-step an entrance that is opacity only, or a tilt hinged on its bottom edge: never a downward translate;
  - remove the marquee band if any trace of it is left.
- Licences:
  - re-type the site rows (names in Inter Tight 22 px, metals in body text, descriptors in mono);
  - add a copper marker on [aria-pressed=true] and hairline separators;
  - leave the map container and its scripts as they are.

Acceptance: funnel-check reports active:true in the motion tiers at 1440, 1280×720, 768 and 390. Selecting a licence
still flies the map.

Check: tools/qa/funnel-check.mjs in both motion tiers, then tools/qa/map-check.mjs with the GPU preload. Report its
removed-#geo crash and its reduced-motion 3-frame cut as pre-existing.
```

---

## Phase 7 · Services, Management, Contact

```text
Phase 7 of the Descent redesign. Follow 03 §5.6 to §5.8 and 04 §3 Phase 7.

- Services:
  - four columns, every text always visible;
  - hover or keyboard focus (tabindex 0, :focus-within) widens a column from flex 1 to 1.4 and draws its trace;
  - a 100 ms cascade on entry;
  - phones: a scroll-snap row of cards with an index row that tracks the visible card.
- Management:
  - the survey-station lattice (hairline cells, CSS-gradient crosshairs at the corners);
  - a cascade reveal;
  - keep the colour-on-hover portraits exactly.
- Contact:
  - the horizon edge;
  - "Let's talk." through writeHead by letter;
  - the email as a large primary .btn and Copy email as a ghost .btn (the copy logic and live region unchanged);
  - the info row with mono labels;
  - the quiet outlined wordmark, aria-hidden.

Acceptance:
- The Services keyboard path expands each column.
- Copy email shows its status.
- The portrait hover works.
- No new words.

Check: tests, then a manual pass through these three sections at 1440 and 390.
```

---

## Phase 8 · Phone pass

```text
Phase 8 of the Descent redesign. Use Impeccable adapt. Walk 390×844, 360×740, 768×1024 and 844×390, top to bottom
(03 §5, the Phone lines).

Fix:
- touch targets under 44 px;
- any horizontal overflow (scrollWidth must equal innerWidth);
- band captions longer than three lines;
- drawer scrolling;
- swipe rows that do not snap or whose index rows do not track;
- edges taller than 28 px;
- any h1 crop in landscape.

Below 600 px of window height, drop the pins to the static stack, as under reduced motion.

Check: tools/qa/scroll-states.mjs at those sizes in both motion tiers, then tools/qa/manual-checks.mjs.
```

---

## Phase 9 · Review, polish, record, regenerate

```text
Phase 9 of the Descent redesign: the finish. Follow 04 §3 Phase 9, §5 (budgets) and §6 (accessibility).

1. Engineering: node scripts/checks.mjs, node --test tests/site.test.mjs and node scripts/assets.mjs. Only the known
   placeholder-sheet failure is acceptable.
2. Browser, one at a time:
   - scroll-states, hero-ridge, nav-contrast, funnel-check and page-weight;
   - map-check with the GPU preload;
   - axe at 1440 and 390 in both motion tiers.
3. Impeccable:
   - critique and audit; fix defects, not preferences;
   - optimize against the 04 §5 budgets;
   - polish.
4. frontend-design self-review:
   - Does every section read as AREMCA's and nobody else's?
   - Is anything decorative without meaning? Remove it.
   - Check the originality guard in 02 (no Terminal colours, fonts, notch shape, copy or imagery).
5. Records:
   - Impeccable document regenerates DESIGN.md from the shipped code;
   - add a few lines each to CONTENT.md (captions moved, preloader removed), DECISION_REGISTER.md (T-1 to T-5) and
     STATE.md.
6. Regenerate with node tools/build-dist.mjs, then confirm with node tools/build-dist.mjs --check and run
   tools/qa/dist-smoke.mjs. If dist-smoke fails only because the archive sequence moved to #hero, update that one
   selector in a separate, named step.

Report:
- each check with its result;
- the page length at 1440 and 390 (target about 14.6 and 15 screens);
- transfer weight;
- anything pre-existing;
- open owner questions.
```

---

## Single-shot critique prompt (any time after Phase 2)

```text
Act as a senior design reviewer. Compare the AREMCA page at http://127.0.0.1:4317/ with the intent in
studio/research/terminal-industries/03-redesign-concept.md. One browser, low CPU.

At 1440 and 390, give at most ten findings. For each: the section; what is off (hierarchy, rhythm, motion timing,
contrast, comprehension for a non-geologist, or performance); the evidence (a screenshot path or a measured value);
and the smallest fix.

Rank the findings by how much they hurt the page's one job: show how AREMCA finds a target, and get an email to
hq@aremca.net.

Do not propose new copy or facts.
```
