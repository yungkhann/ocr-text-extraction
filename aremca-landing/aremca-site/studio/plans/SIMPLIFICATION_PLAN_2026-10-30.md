# P0/P1 simplification plan: AREMCA company page

**Date:** 2026-10-30 · **Status:** plan only. No implementation file has been changed. Nothing is committed, deployed
or published.

**Inputs:**
- Usability evidence: `studio/reviews/USABILITY_AUDIT_2026-10-30.md`, with its screenshots in
  `studio/evidence/usability-audit-2026-10-30/`.
- Approved facts: `studio/input/CONTENT.md`.
- Open decisions: `studio/DECISION_REGISTER.md` (D8, D10, D12, D16, D18, D19, D20).
- Contract tests: `tests/site.test.mjs`.

**Audit IDs:** "D1" to "D28" refer to the copy rows in section D of the audit, and "E1" to "E12" to its UX items.
Decision-register IDs are always written as "register D10" and so on.

---

## 0. Ground rules for every batch

1. **Facts.** Every word on the page is either verbatim approved copy, a recombination of approved facts, a standard
   definition of a term, or a UI label that makes no claim. Anything else waits for the owner.
2. **The contract tests pin the copy verbatim.** `tests/site.test.mjs`:
   - pins the approved copy (lines 27–49);
   - pins the nav labels (lines 15–19);
   - checks that the About figures are exactly `['500','01','02','03']` (line 176);
   - checks that the About canvas and still alt text begin "Illustrative geological cross-section" (lines 178–179).

   Every copy change updates **in the same change**:
   - the row in `CONTENT.md`, with its status;
   - the assertion in `tests/site.test.mjs`;
   - the matching register entry.
3. **Evidence goes stale.** Editing `studio/input/` or the source changes the fingerprint that `scripts/verify.mjs`
   checks, so browser evidence is re-captured after each batch, not once at the end.
4. **Baseline, measured 2026-10-30 on `ae66078`:**
   - `node --test tests/site.test.mjs`: **19/19 pass**.
   - axe: **0 violations** on both pages.
   - `node tools/build-dist.mjs --check`: **fails before any change**. `aremca-public/index.html`,
     `aremca-public/js/main.js` and `dist/aremca-website-standalone.html` are out of date. Under `AGENTS.md` they are
     regenerated only when asked, so the "generated copies are current" check, and therefore `verify.mjs`, cannot
     pass until the owner asks for regeneration. This is called out, not fixed.
5. **What must be preserved:**
   - the navy and paper palette;
   - Geologica and Martian Mono;
   - the survey-line motif;
   - the responsive menu (hamburger at 1080 px and below, focus trap, Escape);
   - the skip link, the gold focus ring, `aria-pressed` on the licences, `role="img"` labels on the canvases;
   - every Metal Explorer function.
6. **Animations: what stays and what changes.**
   - **Stay (they explain something):** the cross-section camera following the drill hole (depth), the Platform layer
     stack (data fusion), the licence fly-to (location), and the funnel narrowing (selection).
   - **Stay, but must never block reading:** the intro, the section sweeps, the ledger traces and the hero parallax.
     They are decorative.
   - **Only decorative effect changed in P1:** the About word-fill.

---

## 1. The two unresolved owner decisions

Nothing in Batch 1 depends on either decision. Batches 3 and 4 are blocked on them.

### Decision A: AREMCA's approved positioning and audience

**The question for AREMCA:** In one sentence, what is AREMCA, and who should contact it?

| Option | One-line positioning (drafted only from approved facts) | What the page must then say | Fit with approved content |
| --- | --- | --- | --- |
| **A1. Exploration company** (recommended on the evidence) | "AREMCA explores for critical minerals in Kazakhstan, using its own AI platform built on Soviet-era archives." | The platform is the method, not a product. "Services" becomes "Why AREMCA". The contact "Company" field becomes "Critical minerals exploration" | Strong: licences, funnel, drill-ready targets and team all describe an explorer |
| A2. Platform or service provider | "AREMCA's AI platform finds drill-ready targets for explorers in Central Asia." | It needs an offer: who buys, what they get, how to engage. **None of this exists in `CONTENT.md`**, so new approved copy is needed | Weak: the licences and funnel then read as a case study, and that has to be said |
| A3. Both | "AREMCA explores its own licences in Kazakhstan and works with partners using its AI platform." | Two clear paths ("our sites" / "work with us"). "Work with us" needs approved copy | Medium: the partner offer is undefined |
| A0. No answer yet (default) | — | Keep the approved headline verbatim. Ship only fact-class changes (Batch 1, 2) | — |

**Audience:** AREMCA picks one or two primary audiences: investors, joint-venture or exploration partners,
government and institutions, off-takers, or recruits. The answer sets the contact line (audit row D24) and the
primary hero button.

**Sub-decision A-R1 (register R1).** May the hero headline be completed with the deck's own sentence, "…through a
data-driven exploration platform in high-potential geographies"? Or may it be replaced by the plain headline that
Decision A produces?

**Blocked until Decision A is answered:**
- the hero H1 and its sub-line (P0-3);
- the About statement rewrite (P1-6);
- the Services heading and kicker (P1-7);
- the contact line and "Company" field (P1-8);
- the meta description (P1-9).

### Decision B: treatment of the illustrative scientific graphics

**The question for AREMCA:** The cross-section and the funnel profiles are drawings, not AREMCA data. How should the
page make that clear?

The conflict to resolve: on 2026-10-27 the owner asked for the "illustrative" captions to be removed (register D20).
`CONTENT.md` says the disclosure "must stay while the drawing is shown". Screen-reader users still hear "Illustrative…"
through the canvas label and the alt text, but sighted users see nothing. So today the two groups get different
information.

| Option | What changes | Pros | Cons |
| --- | --- | --- | --- |
| **B1. Short visible disclosure** (recommended) | One quiet line in the existing caption slots: "Illustration, not survey data." in About (`.geo-meta`) and in the funnel (under `.fz-frame`). The live scale bar becomes "Schematic · not to scale". Optionally "Relief exaggerated" joins the footer credit (register D16) | Smallest visual change; restores the `CONTENT.md` rule; sighted and screen-reader users get the same information | Reverses part of the owner's register-D20 request |
| B2. Make the drawings self-evidently schematic, with no text | Drop the scale bar. Flatten the photoreal rock textures to the palette. Replace the funnel's 12 profiles with plain converging dots | No caption text | Medium–large effort. Professionals may still read the drawings as data. Needs the `CONTENT.md` rule changed by the owner |
| B3. Remove the drawings | About becomes the statement only, and the funnel becomes a static four-figure ladder | Zero risk of misreading; shortest page | Loses the page's only "what is exploration" explainer, and the cinematic identity |
| B0. Status quo | — | — | Not recommended: it conflicts with `CONTENT.md`, and the credibility risk with User D remains |

**Sub-decision B-D10.** Until the basis of "US$100M+ Identified value" is supplied, may the figure be set at the same
size as the other three figures instead of hero size under the drawing?

**Sub-decision B-step01.** May the caption "Below the valley" become "Below a valley like this"? Today it implies the
hero photo's own valley.

**Blocked until Decision B is answered:** P0-4, P0-5, P1-12 and P1-13. Removing L01–L12 (P0-2) is **not** blocked:
those labels are not in `CONTENT.md` at all.

---

## 2. Graphics that could be mistaken for real data

| # | Element | Where | What is real | What is invented | Risk | Recommendation | Plan ID |
| --- | --- | --- | --- | --- | --- | --- | --- |
| G1 | Geological cross-section (layers, fault, granite, skarn, drill hole), photoreal CC0 textures | `index.html` `#about`, `js/geology.js`, `assets/geology/` | Rock names; general geology | The section itself; no AREMCA site | **High.** It sits under a real photo, starts with "Below the valley", and carries a scale | Decision B. Under B1, a visible disclosure plus the "Below a valley like this" wording | P0-4, P1-13 |
| G2 | Live scale bar (50–500 m) | `.geo-scale`; `js/geology.js:482-485` | — | The scale of an invented section | **High** for experts | Replace with "Schematic · not to scale" (B1), or remove (B2/B3) | P0-5 |
| G3 | Funnel "survey profiles" with 12 lines and 174 marks | `#traction`, `js/funnel.js` | The counts 174, 19 and 4 | The profiles, the mark positions and the lines | **High.** They look like line-survey data | Decision B. Under B1, the disclosure plus a legend "each dot = one target" | P0-4 |
| G4 | Line labels "L01–L12" | `js/funnel.js:172` (`fillText('L'+…)`) | — | Everything; **not in `CONTENT.md`** | **High.** They imply named survey lines | Remove (fact class; restores the `CONTENT.md` rule "anything not listed here is not shown") | P0-2 |
| G5 | Hero-size "US$100M+" under the point where the profiles converge | `.fz-out`, `css/style.css:404-406` | The approved figure | The implied link to the drawn data | Medium–high. The basis is unstated (register D10) | Same size as the other figures until the basis is given (B-D10) | P1-12 |
| G6 | Licence map relief ×22 | `js/terrain.js` (register D16) | ETOPO1 elevation | The exaggeration | Low–medium | "Relief exaggerated" in the footer credit (B1 optional) | P1-13 |
| G7 | Licence pin positions | `.site[data-lat]` | Approximate positions | — | Low (already disclosed as "Approximate locations") | Keep | — |
| G8 | Platform images (archive map, magnetics, interface) | `assets/img/platform-*` | From the AREMCA deck (asset register, approved) | — | Low | Keep. The legibility of the Output image is P2 (audit E6) | — |
| G9 | Hero contour lines, section sweeps, ledger traces | `.hero-lines`, `.sweep`, `.trace` | — | Decorative | Low (clearly ornamental) | Keep | — |
| G10 | Explorer Bohr model, compressed timeline | `metal-explorer/index.html` | Electron counts, dates | Sizes, time scale | Low (already disclosed on the page) | Keep; this is the model for G1 and G3 | — |

---

## 3. Change classes

| Class | Meaning | Who approves |
| --- | --- | --- |
| **F: fact-safe** | Adds, removes or alters no claim. Covers: grammar; expanding a symbol or acronym to its standard meaning; reusing approved strings in a new place; UI labels with no claim; removing exact duplicates or content not in `CONTENT.md`; layout and timing | AREMCA reviews the wording. No business decision needed |
| **O-A** | Depends on Decision A | Owner |
| **O-B** | Depends on Decision B | Owner |
| **O-S** | Changes approved structure (section order, removing an approved section) | Owner (as register D14 did) |

---

## 4. Phased plan

| Phase | Batch | Scope | Needs |
| --- | --- | --- | --- |
| 1 | **Batch 1 (small, first)** | Hero comprehension and Kazakhstan visibility, immediate company explanation, removal of data-like labels | Nothing. All F class |
| 1 | Decision packet | Send sections 1 and 2 to AREMCA | — |
| 2 | Batch 2 | Licence accessibility and plain-language glosses | Nothing. All F class |
| 2 | Batch 3 | Positioning copy | Decision A |
| 2 | Batch 4 | Graphics credibility | Decision B |
| 3 | Batch 5 | Scroll reduction and de-duplication; section order | F; O-S for reordering |
| 3 | Batch 6 | Metal Explorer P1 (mobile table, naming, bridge) | F; deep links need engineering |
| — | Later | Audit P2/P3 items | — |

### Batch 1: hero, immediate company explanation, scientific credibility (F only)

Kept deliberately small: three files (`index.html`, `js/funnel.js`, `css/style.css`), plus `CONTENT.md` and
`tests/site.test.mjs`.

| ID | Pri | Change | Files and components | Before → After | Rationale (audit ref) | Acceptance criterion (testable) |
| --- | --- | --- | --- | --- | --- | --- |
| **P0-1** | P0 | Kazakhstan and the activity visible on screen 1, through a descriptor line under the H1 built only from approved facts | `index.html` `.hero-copy` (after `#heroH`); `css/style.css` hero block (`.hero-h`, line 508 mobile size); `js/main.js` hero entrance (`heroLines` set, line 115) so the new line enters with the headline | Before: H1 only; geography only in the `aria-hidden` "LONDON · ASTANA". After: H1 unchanged, plus `<p class="hero-desc">Copper, gold, tungsten and rare earths · Four priority sites in Kazakhstan</p>` (approved Service 1 metals plus the approved licences heading). Not `aria-hidden` | Five-second test: "what" and "where" (audit A1, B screen 1) | (1) At 1440×900, 1280×720, 768×1024, 1024×768, 390×844, 360×640 and 844×390, with reduced motion, "Kazakhstan" is inside the first viewport and in the accessibility tree. (2) `tools/qa/hero-ridge.mjs` passes on its full 22×21 grid: headline and new line clear of the ridge, at least 8 px from the buttons. (3) `CONTENT.md` gains a row "Hero descriptor", status *review*, with its sources. (4) The site test asserts the string |
| **P0-1b** | P0 | Hero buttons say where they go | `index.html:68-69` `.hero-actions` | "Active licences" → **"Our four sites in Kazakhstan"**; "Our platform" → **"How we find targets"** (structure labels; the facts are approved) | "Licence" and "platform" mean little to Users A–C (audit D3) | (1) Each button's accessible name equals its visible text. (2) At 390 px, both buttons fit on one line each, with no overflow (`scrollWidth ≤ clientWidth`). (3) The `href`s are unchanged (`#licences`, `#platform`). (4) Each is at least 44 px high at every width |
| **P1-1** | P1 | Remove the duplicated About heading; give the section a plain structural H2 | `index.html:102` `#aboutH` (keep the `id`, which `aria-labelledby` uses) | "Unlocking critical-mineral security." → **"What AREMCA does"**. The statement on line 103 stays verbatim | An exact repeat of the hero (audit A7, D4) | (1) The page text contains "Unlocking critical" exactly once. (2) `#about` still has an accessible name. (3) The heading outline is H1 → H2 "What AREMCA does" → H3 steps. (4) `CONTENT.md`: the About heading row is marked *superseded* with the date |
| **P1-2** | P1 | The company statement is fully readable on arrival | `css/style.css:175` `.fill .w{opacity:.5}`; `js/main.js` word-fill block (lines 165–169) | Before: unread words at 50% opacity until scrolled. After: they start at **0.8**; the fill effect is kept | Decorative effect delaying the key paragraph (audit C About) | (1) At every scroll position, every word of `#fill` has computed opacity ≥ 0.8. (2) Contrast of the unfilled words against `--night` is ≥ 4.5:1 (measured). (3) No change under reduced motion (already 1) |
| **P1-3** | P1 | Remove the empty half-screen between the statement and the drawing | `css/style.css:226` `.geo-on .geo-intro{min-height:100svh}` and the step spacing on line 229 | The statement block shrinks to its content plus `var(--sec)`; the first caption follows within about 0.5 screen | Empty scrolling (audit `m-002.png`) | At 390, 768 and 1440 px, the vertical gap between the bottom of `.sign` and the top of the ridge in the drawing is ≤ 0.5 × viewport height (measured from a screenshot or `getBoundingClientRect`) |
| **P0-2** | P0 | Remove the line labels L01–L12 from the funnel drawing | `js/funnel.js:172` (the `fillText('L'+…)` call and its layout margin `fr.x-8`) | Before: L01–L12 beside the profiles. After: no labels; the profiles widen into the freed margin | Not in `CONTENT.md`; implies named survey lines (G4) | (1) `js/funnel.js` contains no `fillText('L'`. (2) A new site test asserts it. (3) `tools/qa/funnel-check.mjs` passes. (4) Screenshots of stages 0–3 at 1440, 768 and 390 show no "L0"/"L1" glyphs |

**Batch 1 exit check:** `node --test tests/site.test.mjs` passes, with the updated assertions. axe shows 0 violations
at 390 and 1440. The full regression matrix (section 6) has been run. The new evidence lives in
`studio/evidence/batch-1/`. `STATE.md` records the batch.

### Batch 2: licence accessibility and plain language (F only)

| ID | Pri | Change | Files and components | Before → After | Rationale | Acceptance criterion |
| --- | --- | --- | --- | --- | --- | --- |
| **P1-4** | P1 | Licence descriptors in words, with the symbols kept for experts | `index.html:190-193` `.site-m`; `css/style.css:307` (adds a `.site-sym` style); `js/licences.js` (the pin label reads `.site-n` only, so it is unaffected) | **Sayak:** "Skarn Au–Cu–Mo" → "Gold, copper, molybdenum" + small "Skarn · Au–Cu–Mo"<br>**Kyzylsay:** "Zirconium, niobium, molybdenum, heavy rare earths" + "Alkaline granite · Zr–Nb–Mo & HREE"<br>**Tleumbet:** "Beryllium, zirconium, heavy rare earths" + "Alkaline granite · Be–Zr & HREE"<br>**Ishimski:** "Heavy rare earths, niobium, zirconium" + "Nepheline syenite · HREE & Nb–Zr" | The core asset is unreadable to Users A–C (audit A4, D15–D18) | (1) Each button's accessible name starts with the site name and contains the plain metal names. (2) Every original descriptor string is still on the page verbatim (the site test still passes for the symbols). (3) The list at 1440×900 still fits beside the map without clipping, including "Approximate locations". (4) The plain names are ≥ 14 px and the symbol line ≥ 13 px |
| **P1-5** | P1 | One-line definition of "licence" | `index.html` `#licences .sec-head`, after the H2 | New: *"A licence is government permission to explore an area."* (standard definition) | The word recurs four times and is undefined (audit D14) | (1) The sentence is visible within the first viewport of `#licences` at all three widths. (2) It is not `aria-hidden` |
| **P1-10** | P1 | Expand acronyms and symbols where they first appear | `index.html` Service 1 (REE), Platform step 3 (JORC, NI 43-101, KAZ RC), Mark Parker (QP, MIMMM) | `<abbr title>` plus an inline gloss: "rare earths (REE)"; "international and Kazakh reporting standards (JORC, NI 43-101, KAZ RC)"; "Independent Qualified Person (QP)". MIMMM gets `title="Member of the Institute of Materials, Minerals and Mining"` | Jargon for Users A–C (audit D7, D13, D23) | (1) Every acronym in the list has an expansion on first use. (2) The approved strings are still present (glosses are added around them). (3) The `<abbr>` elements raise no axe violations |
| **P1-11** | P1 | Platform step labels as verbs | `index.html:143,151,159` `.pf-k` | "Ingest · Fuse · Output" → **"Read · Combine · Choose"** (UI labels; the H3s "Soviet state archives / Modern signals / Drill-ready targets" are unchanged) | Data-engineering jargon (audit D11) | (1) The H3 text is unchanged. (2) The pinned desktop sequence still shows each label with its own step (screenshots at three scroll points) |

### Batch 3: positioning copy (O-A, blocked until Decision A)

| ID | Pri | Change | Files | Before → After (A1 wording; changes with the answer) | Acceptance criterion |
| --- | --- | --- | --- | --- | --- |
| **P0-3** | P0 | Plain hero headline | `index.html:61` `#heroH`; `css/style.css` `.hero-h` and `.hl-sub` | "Unlocking critical mineral security through a data-driven exploration" → **"Exploring Kazakhstan for critical minerals."**, plus the sub-line "We use AI to read 50 million pages of Soviet-era geological records, then point to the best places to drill." The descriptor from P0-1 is then removed (no duplication). Fallback A-R1: complete the sentence with the deck wording | (1) `hero-ridge.mjs` passes on the full grid. (2) The H1 is ≤ 2 lines at ≥ 768 px and ≤ 3 lines at 360 px. (3) The site test is updated and `CONTENT.md` marks the row *approved* with the date and approver |
| **P1-6** | P1 | Plain About statement | `index.html:103` `#fill` | → "AREMCA combines its own AI software, built on Soviet-era geological records and modern satellite data, with seven years of experience working in Kazakhstan." (The owner must confirm that "in-country" means Kazakhstan.) | The word-fill still works (one `.w` per word); the site test is updated |
| **P1-7** | P1 | Services become "Why AREMCA" | `index.html:119-126`; the nav item `#services` label | Kicker "Our services" → "Why AREMCA". H2 → "What sets us apart." Nav "Services" → "Why AREMCA". The rows are reworded per audit D7–D10 | The nav test (lines 15–19) is updated. The menu fits at 1081 px without wrapping. The anchor `#services` keeps working (keep the `id`) |
| **P1-8** | P1 | The contact says who should write | `index.html:261-268` | Add under "Let's talk.": "*[Audience from Decision A]*: write to us." "Company: Critical minerals platform" → "Critical minerals exploration" (A1) | The copy button and email are unchanged. In the Tab order the email still comes before "Copy email" |
| **P1-9** | P1 | Meta description matches the positioning | `index.html:6` | The new one-line positioning | Matches the `CONTENT.md` row |

### Batch 4: graphics credibility (O-B, blocked until Decision B; specified for B1)

| ID | Pri | Change | Files | Detail | Acceptance criterion |
| --- | --- | --- | --- | --- | --- |
| **P0-4** | P0 | Visible disclosure on both drawings | `index.html` `.geo-meta` (About) and a new `<p class="fz-note">` under `.fz-frame`; `css/style.css:197,223` | "Illustration, not survey data." 13 px Martian Mono in `--paper-2`, in the existing sticky caption slot, so it stays on screen through every frame | (1) The text is in the viewport in **every** sticky frame of `#about` and `#traction` at 1440, 768 and 390, with and without reduced motion (checked in `scroll-states.mjs` frames). (2) Contrast ≥ 4.5:1. (3) It does not overlap a caption card (bounding boxes disjoint). (4) The canvas label and the alt text still start "Illustrative" |
| **P0-5** | P0 | No live measurement on an invented section | `js/geology.js:347,482-485`; `.geo-scale` markup | The scale bar becomes the static text "Schematic · not to scale" (B1), or is removed (B2/B3) | (1) No "m" distance value is rendered at any zoom. (2) The site test on line 176 expects `['01','02','03']`. (3) `tools/qa/geology-check.mjs` is updated and passes |
| **P1-12** | P1 | The value figure is no bigger than its basis supports | `css/style.css:404-408` `.fz-big .fz-out` | Hide `.fz-out`, or set it at the same scale as the 174/19/4 figures, until register D10 is resolved | At stage 3, the font size of `US$100M+` ≤ the font size of the active `.fz-n` at the other stages |
| **P1-13** | P1 | Caption and map honesty | `index.html` About step 01 heading; footer `.credit` | "Below the valley" → "Below a valley like this". The credit gains "Relief exaggerated." | The site test for About figures and claims (lines 172–181) still passes |

### Batch 5: scroll reduction and de-duplication (F, with O-S for reordering)

| ID | Pri | Change | Files | Detail | Acceptance criterion |
| --- | --- | --- | --- | --- | --- |
| **P1-14** | P1 | Shorter cross-section track | `css/style.css:231` `.geo-on .geo-step{min-height:100svh}`; `js/geology.js` camera keyframes, which follow the track | Steps to about 70svh. The camera path keeps its three stops (the explanatory value is kept) | `#about` ≤ 2.6 screens at 390, 768 and 1440 (from 4.0), measured with `scripts/measure.mjs` from the audit folder |
| **P1-15** | P1 | Shorter funnel track | `css/style.css:375` `.fz-on{height:460svh}` and line 488 (`440svh`); `js/funnel.js` stage thresholds | To about 260svh, with the four stages kept | `#traction` ≤ 2.8 screens at the three widths (from 4.4–4.6). Each stage holds for ≥ 0.4 screen (`funnel-check.mjs`) |
| **P1-16** | P1 | Remove the empty space before the funnel heading | `.fz-stage` and `.fz-ui` top spacing; the licences bottom padding | — | The gap from "Approximate locations" to the funnel H2 is ≤ 0.5 screen at 390 and 1440 (audit `m-016.png`, `d-019.png`) |
| **P1-17** | P1 | One label per funnel row | `index.html:216-235` `.fz-name` / `.fz-l` | The stage names become a small eyebrow or are dropped (they are register-D12 *review* copy); the metric labels stay | The site test keeps "Targets surveyed / Sites explored / Priority sites / Identified value". At 390 px each row is one visual line plus the figure |
| **P1-18** | P1 | Funnel heading tells the story | `index.html:214` | "A disciplined, data-driven funnel." → "How 174 targets became 4 priority sites." (approved figures). **O-A**: it replaces approved copy | `CONTENT.md` and the site test are updated |
| **P1-19** | P1 | Remove repeated figures from Services | `index.html:124,126` | Remove "~50M pages" (Platform owns it) and "19 sites… 4" (the funnel owns it) once Batch 3 rewrites the rows. **O-A** | Every figure (50M, 19, 4, seven years) appears once in the visible page text, except "4" in the licences heading |
| **P1-20** | P1 | Section order: Hero → Licences → About → Platform → Funnel → Why AREMCA → Team → Contact. **O-S** | `index.html` section order; `js/main.js` header theme probe (it reads `data-theme`, so it is order-independent); the nav order; `tests/site.test.mjs` nav assertion | The concrete content arrives at screen 2 instead of screen 11 (audit E1) | (1) The header theme is correct over every section (`tools/qa/nav-contrast.mjs` passes). (2) Every nav anchor scrolls to its target. (3) The skip link targets the first content section. (4) The page totals ≤ 14.5 screens at all three widths (from 17–19) |

### Batch 6: Metal Explorer P1 (F)

| ID | Pri | Change | Files | Acceptance criterion |
| --- | --- | --- | --- | --- |
| **P1-21** | P1 | Touch-friendly table below 600 px: a "Find an element" list or search by default, with the full table one tap away | `metal-explorer/index.html` `#table`, `#tgrid` | (1) On 390×844 every element can be opened with targets ≥ 44×44 px and text ≥ 14 px. (2) The full table is still reachable. (3) `tools/qa/explorer-checks.mjs` passes |
| **P1-22** | P1 | Instruction works on touch | The table hint text | "Hover an element for its basics…" → "Tap or click any element to open its story." |
| **P1-23** | P1 | One name: the Explorer H1 matches the nav, and the mobile header keeps "← AREMCA" | Explorer `.hero h1`, `.tnl` CSS | (1) The H1 text equals the nav label. (2) At 390 px a visible link back to `../index.html` is present |
| **P1-24** | P1 | Bridge: deep links (`metal-explorer/index.html#Zr`) and links from the licence metal names (P1-4) | Explorer `hashchange` handler (none exists today); `index.html` `.site-m` | (1) Opening `#Zr` opens zirconium's story with focus on its heading. (2) The back button returns to the company page at `#licences`. (3) The licence buttons stay buttons: the links sit outside them, because nesting interactive elements is not allowed |

---

## 5. Requirement → plan traceability

| Requirement | Plan IDs |
| --- | --- |
| First-screen comprehension | P0-1, P0-1b, P0-3 |
| Company positioning | Decision A; P0-3, P1-6 to P1-9 |
| Kazakhstan visibility | P0-1, P0-1b, P0-3, P1-20 |
| Licence accessibility | P1-4, P1-5, P1-24 |
| Scientific credibility | Section 2; Decision B; P0-2, P0-4, P0-5, P1-12, P1-13 |
| Less scrolling and redundancy | P1-1, P1-3, P1-14 to P1-20 |
| Preserve visuals, animation, navigation, accessibility, Explorer | Section 0 rules 5–6; regression matrix (section 6) |

---

## 6. Regression checks (run after every batch)

### Viewports

| Group | Sizes | Why these |
| --- | --- | --- |
| Desktop | 1440×900, 1280×720, 1920×1080 | Standard plus short-height desktop |
| Pin and menu thresholds | 899 and 900 wide (Platform pin-mode); 1080 and 1081 (hamburger) | Layout switches at these widths |
| Tablet | 768×1024, 1024×768 | Portrait and landscape |
| Mobile | 390×844, 360×640, 844×390 landscape | Covers the open register item Q1 (thin strip) |

### Checks

| Area | Check | Tool | Pass condition |
| --- | --- | --- | --- |
| Engineering | Syntax, contract tests, asset register | `studio.config.json` checks; `node --test tests/site.test.mjs` | All pass (19+ tests). **Known pre-existing failure:** `build-dist --check` until the owner asks for regeneration |
| Hero | Headline, new line and buttons clear of the ridge | `tools/qa/hero-ridge.mjs` | 0 failing viewports on the 22×21 grid |
| Header | Theme and contrast over each section; hides and shows | `tools/qa/nav-contrast.mjs` | Pass at all sizes |
| Scroll scenes | Frames of the cross-section, Platform pin, licences and funnel with real wheel input | `tools/qa/scroll-states.mjs --clicks` (motion) and `--reduced` | (1) No frame where all text in view is below 0.8 opacity. (2) The disclosures are visible in every drawing frame (after Batch 4). (3) 0 console or page errors |
| Graphics | Geology and funnel logic | `tools/qa/geology-check.mjs`, `tools/qa/funnel-check.mjs` | Pass, with the assertions updated for P0-2 and P0-5 |
| Map | Licence fly-to, still fallback without WebGL | `tools/qa/map-check.mjs` | Pass; `aria-pressed` toggles on each button |
| Page length | Section heights in screens | audit `scripts/measure.mjs` | Targets: Batch 1 total ≤ 18.5; Batch 5 total ≤ 14.5 |
| Weight | 3 MB budget | `tools/qa/page-weight.mjs` | No regression beyond the current 0.04 MB at 1440 @2× (register D15) |
| Reduced motion | The intro is skipped; all content is visible statically; the camera cuts instead of flying | `manual-checks.mjs` reduced shots; audit `scroll.mjs reduce` | Every section's copy is readable with no animation; there are no animation-only states |
| Keyboard | Tab order | `tools/qa/manual-checks.mjs` focus walk | Order: skip → logo → nav (7) → hero buttons (2) → licence buttons (4) → email → copy (plus the P1-24 links if added). Every stop shows the 2 px gold ring and is inside the viewport when focused. The skip link moves focus to the first section |
| Keyboard | Mobile menu | Manual and Playwright | Opens on Enter and Space; focus goes to the first link; Tab wraps; Escape closes and returns focus to the button; body scroll is locked while open |
| Keyboard | In-page links | Playwright | Each nav link moves focus to its section (`tabindex=-1`). A focus inside the sticky contact section scrolls to the page end |
| Screen reader semantics | Heading outline; landmarks | axe plus heading dump | 1 H1. H2s in section order. Every `aria-labelledby` resolves. 0 axe violations at 390 and 1440 |
| Zoom and reflow | 200% and 400% text zoom at 1280 | `manual-checks.mjs` zoom shots | No horizontal scroll at 320 CSS px; nothing clipped |
| Metal Explorer | Untouched until Batch 6 | `tools/qa/explorer-checks.mjs`; nav link round trip | Pass; 0 console errors; the "Metal Explorer" menu link opens it and the logo returns |
| Visual review | Screenshot inspection | Contact sheets per batch; independent reviewer per `studio/QUALITY_GATES.md` | No new P0/P1 visual defect; the premium look is judged unchanged (navy, type, spacing) |

**Comprehension re-test (manual, recommended after Batches 1 and 3).** Show the first screen for 5 seconds to five
people outside the company, then ask: what does AREMCA do, where, and what would you click? **Pass:** at least 4 of 5
name "minerals/metals" and "Kazakhstan". This is the only real check of the audit's central hypothesis.

---

## 7. What this plan does not do

- It does not change data, figures or approved claims without the owner. Every O-class row says so.
- It does not regenerate `aremca-public/` or `dist/`.
- It does not touch the P2/P3 items in the audit (the Platform dead-text frames, the Explorer loader, the mobile team
  grid and the rest). Schedule them after Batch 5.
- It does not edit `STATE.md` or `CONTENT.md` yet. Those edits belong to each batch when it is implemented.
