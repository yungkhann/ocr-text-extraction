# Graph Report - aremca-site  (2026-12-02)

## Corpus Check
- 129 files · ~361,849 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 15 file(s) not represented in the graph (top: .woff2 8, (none) 5, .pptx 2)

## Summary
- 1139 nodes · 1414 edges · 91 communities (77 shown, 14 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 42 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `57f53d38`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- visual-audit.mjs
- make-geology.mjs
- explorer-checks.mjs
- map-perf.mjs
- ref_node_path
- ref_node_module
- manual-checks.mjs
- make-sayak.py
- assets.md
- critique.md
- design.md
- implementation.md
- motion.md
- planning.md
- verification.md
- ref_node_path
- geology.js
- demo.mjs
- build-dist.mjs
- Components
- hero-ridge.mjs
- playwright
- 2. Catalogue (33 live sites)
- Impeccable audit, after the fix pass (2026-11-24)
- Usability and simplicity audit: AREMCA site
- Design direction: Survey Lines
- P0/P1 simplification plan: AREMCA company page
- INTEGRATIONS.md
- P1: should fix
- js/terrain.js
- bootstrap.mjs
- Reference analysis
- The work, in order
- make-terrain.mjs
- AREMCA: website minimalism and UX audit
- AREMCA website
- 05 · Build prompts
- archives.js
- 03 · Redesign concept: "The Descent"
- Prompt: redesign the AREMCA company page in the spirit of Trionn, calm and serious
- funnel-check.mjs
- geology-check.mjs
- Prompt: redesign the AREMCA company page in the spirit of Earth AI
- 01 · Reference analysis: terminal-industries.com
- map-check.mjs
- Product
- Prompt: rebuild the AREMCA company page as a Trionn site, keeping only the licences map and the management board
- Creative review: AREMCA company page vs ZettaJoule (frames captured in a real browser)
- Studio state
- AREMCA: improvement plan
- js/licences.js
- AREMCA Metal Explorer: developer handover
- Asset register (summary)
- map-shots.mjs
- Critique round 2 of 3: typography pass (company page + Metal Explorer)
- Critique round 2 of 3: typography pass (company page + Metal Explorer)
- codex-discovery.mjs
- Impeccable audit fixes (2026-11-24): handoff
- nav-contrast.mjs
- scroll-states.mjs
- Critique round 1 of 3: typography pass (company page + Metal Explorer)
- Critique round 1 of 3: typography pass (company page + Metal Explorer)
- Critique round 3 of 3 (final): typography pass (company page + Metal Explorer)
- Critique round 3 of 3 (final): typography pass (company page + Metal Explorer)
- js/funnel.js
- doctor.mjs
- Independent review 4 (cycle 4 evidence) and the builder's response
- Independent review 5 (cycle 5 evidence) and the builder's response
- Independent review 6 (cycle 6 evidence) and the builder's response
- 2026-11-11T08-27-37Z__index-html.md
- 2026-11-11T08-27-37Z__metal-explorer-index-html.md
- js/survey-grid.js
- Decision register: items that need AREMCA
- Content and facts
- NASA Blue Marble: Next Generation (terrain colour)
- NOAA ETOPO1 (terrain elevation)
- Implementation plan: "Read the Ground" (2026-11-06)
- Stakeholder revision (2026-11-23): handoff
- index-html.md
- Prevent Slop
- Copernicus Sentinel-2 and Copernicus DEM GLO-30 (About, Forgotten Archives)
- James St. John photographs (the About scanner's rock)
- Poly Haven textures (the About section's rock)
- Owner decision package: the changes that wait for AREMCA (2026-10-30)
- Project brief
- Website Studio
- CLAUDE.md
- REFERENCES.md
- QUALITY_GATES.md
- WORKFLOW.md

## God Nodes (most connected - your core abstractions)
1. `P1: should fix` - 18 edges
2. `main()` - 17 edges
3. `playwright` - 17 edges
4. `P2: polish` - 16 edges
5. `build()` - 15 edges
6. `Reference analysis` - 15 edges
7. `AREMCA: website minimalism and UX audit` - 15 edges
8. `main()` - 14 edges
9. `Components` - 13 edges
10. `within()` - 13 edges

## Surprising Connections (you probably didn't know these)
- `The simplification plan, all six batches (2026-10-30)` --references--> `size()`  [INFERRED]
  studio/plans/IMPLEMENTATION_2026-10-25.md → js/terrain.js
- `8. Risks and how the plan handles them` --references--> `prime()`  [INFERRED]
  studio/research/terminal-industries/04-implementation-plan.md → js/archives.js
- `Cycle 10: "Cinematic Website Redesign" brief (2026-10-26)` --references--> `surfaceView()`  [INFERRED]
  studio/plans/IMPLEMENTATION_2026-10-25.md → js/geology.js
- `setLive()` --indirect_call--> `read()`  [INFERRED]
  js/steps.js → tools/build-dist.mjs
- `server` --calls--> `within()`  [EXTRACTED]
  scripts/fixture-server.mjs → scripts/lib.mjs

## Import Cycles
- None detected.

## Communities (91 total, 14 thin omitted)

### Community 0 - "visual-audit.mjs"
Cohesion: 0.17
Nodes (9): a, add(), base, capture(), ids, md, report, root (+1 more)

### Community 1 - "make-geology.mjs"
Cohesion: 0.20
Nodes (6): args, cache, { chromium }, MATERIALS, port, require

### Community 2 - "explorer-checks.mjs"
Cohesion: 0.22
Nodes (6): args, axe, { chromium }, out, report, require

### Community 3 - "map-perf.mjs"
Cohesion: 0.25
Nodes (6): args, { chromium }, out, report, require, urls

### Community 4 - "ref_node_path"
Cohesion: 0.14
Nodes (10): a, port, root, server, args, { chromium }, log, out (+2 more)

### Community 5 - "ref_node_module"
Cohesion: 0.33
Nodes (5): args, { chromium }, out, require, result

### Community 7 - "manual-checks.mjs"
Cohesion: 0.29
Nodes (5): args, { chromium }, out, require, result

### Community 8 - "make-sayak.py"
Cohesion: 0.08
Nodes (34): cost(), tf(), cost(), tf(), cost(), prep(), candidates(), clouds() (+26 more)

### Community 47 - "ref_node_path"
Cohesion: 0.23
Nodes (15): validateAssets(), a, results, root, args(), config(), fingerprint(), walk() (+7 more)

### Community 96 - "geology.js"
Cohesion: 0.10
Nodes (31): anchorAt(), build(), captionRoom(), check(), ensure(), fail(), fit(), layout() (+23 more)

### Community 104 - "demo.mjs"
Cohesion: 0.20
Nodes (6): c, server, args, { chromium }, require, VARIANTS

### Community 105 - "build-dist.mjs"
Cohesion: 0.08
Nodes (22): activate(), check(), setLive(), check, css, dataURI(), digest, existing (+14 more)

### Community 107 - "Components"
Cohesion: 0.06
Nodes (31): About, Archives, Brand Navy (#002060), Buttons, Capsule header, Changes, Colors, Components (+23 more)

### Community 114 - "hero-ridge.mjs"
Cohesion: 0.22
Nodes (8): args, { chromium }, failing, H, require, rows, summary, W

### Community 135 - "playwright"
Cohesion: 0.15
Nodes (14): @axe-core/playwright, playwright, dependencies, @axe-core/playwright@4.11.1, playwright@1.61.1, engines, node, name (+6 more)

### Community 137 - "2. Catalogue (33 live sites)"
Cohesion: 0.09
Nodes (20): 1. Method, legend and limits, 2. Catalogue (33 live sites), 3. Top 15 for AREMCA, 4.1 Montfort (Immersive Garden): [mont-fort.com](https://mont-fort.com/), 4.2 Persepolis Reimagined (Monks for Getty): [persepolis.getty.edu](https://persepolis.getty.edu/), 4.3 Igloo Inc (abeto with Bureaux): [igloo.inc](https://www.igloo.inc/), 4.4 Terminal Industries (REJOUICE and PROPAGANDE): [terminal-industries.com](https://terminal-industries.com/), 4.5 Oryzo AI (Lusion): [oryzo.ai](https://oryzo.ai/) (+12 more)

### Community 138 - "Impeccable audit, after the fix pass (2026-11-24)"
Cohesion: 0.09
Nodes (21): Audit health score, round 2, Audit health score, round 3, Brief steps 2 to 9, Environment notes (not scored), Executive summary, Impeccable audit, after the fix pass (2026-11-24), Implementation integrity verdict, Nits (+13 more)

### Community 139 - "Usability and simplicity audit: AREMCA site"
Cohesion: 0.09
Nodes (21): A. Executive summary, Audit matrix, B. First-time visitor journey (company page, 1440×900 and 390×844), Biggest opportunities to improve comprehension, C. Page-by-page audit, D. Copywriting improvements, E. UX and navigation improvements, Evidence per section (+13 more)

### Community 143 - "Design direction: Survey Lines"
Cohesion: 0.10
Nodes (20): Catalog challengers (fused, then judged on audience identification and product clarity), Colour tokens and contrast, Components and states, Composition by chapter, Concept, Design direction: Read the Ground (2026-11-06; stakeholder revision 2026-11-23), Design direction: Survey Lines, Direction contract (+12 more)

### Community 149 - "P0/P1 simplification plan: AREMCA company page"
Cohesion: 0.10
Nodes (19): 0. Ground rules for every batch, 1. The two unresolved owner decisions, 2. Graphics that could be mistaken for real data, 3. Change classes, 4. Phased plan, 5. Requirement → plan traceability, 6. Regression checks (run after every batch), 7. What this plan does not do (+11 more)

### Community 156 - "P1: should fix"
Cohesion: 0.11
Nodes (18): CLR-02 · Unclear identity: explorer, platform or services firm?, CON-01 · The same claims repeat, CON-02 · Jargon with hover-only definitions, CON-04 · Claims to check with AREMCA, CRED-02 · No legal entity or registered details, EXP-03 · Metal Explorer opens behind a timed preloader, FUN-01 · The 174 → 19 → 4 funnel is slow and shows numbers but not selection, IA-01 · One story told twice, through 11 screens of pinned scenes (+10 more)

### Community 165 - "js/terrain.js"
Cohesion: 0.13
Nodes (21): arbitrate(), build(), attach(), draw(), fit(), freeze(), heightAt(), invalidate() (+13 more)

### Community 176 - "bootstrap.mjs"
Cohesion: 0.13
Nodes (12): bootstrap(), noSymlinks(), roots, stat(), studioRoot, templateFiles(), walk(), css (+4 more)

### Community 177 - "Reference analysis"
Cohesion: 0.12
Nodes (15): 2026-11-06: Terminal Industries, inspected live (owner brief "bring AREMCA to the visual execution quality of Terminal Industries"), Access and method, Composition, type and colour (Observed), Cycle 10: one map, a cross-section and a profile funnel, Cycle 9: the two Kazakhstan maps, Interaction and navigation (Observed unless noted), Mobile (Observed at 390 px), Reference analysis (+7 more)

### Community 178 - "The work, in order"
Cohesion: 0.12
Nodes (15): 1. Make the docs match the site: `/impeccable document`, 2. One night, not three blues: `/impeccable colorize`, 3. Copper only where something happens or can be done: `/impeccable quieter`, 4. Lists, not card grids: `/impeccable distill`, 5. Typography consistency: `/impeccable typeset`, 6. Alignment and rhythm: `/impeccable layout`, 7. Make the Explorer part of AREMCA: `/impeccable colorize` on `metal-explorer/index.html`, 8. Tap targets: `/impeccable adapt` (+7 more)

### Community 179 - "make-terrain.mjs"
Cohesion: 0.13
Nodes (14): args, BM, BOUNDS, cache, { chromium }, elev, ETOPO, get() (+6 more)

### Community 185 - "AREMCA: website minimalism and UX audit"
Cohesion: 0.07
Nodes (30): 10. Accessibility, 11. Impeccable detector and overlay (Assessment B), 12. Benchmarks: principles, not copies, 13. What already works (keep), 14. Method and limits, 1. Executive summary, 2. Scores, 3. Five-second test (expert walk-through, not user research) (+22 more)

### Community 188 - "AREMCA website"
Cohesion: 0.13
Nodes (14): AREMCA website, Behaviour and motion (`js/main.js`), Content still to confirm, Design tokens, Folder structure, Licences and credits, Map data (`assets/terrain/`), Rebuilding the map data (`tools/make-terrain.mjs`, `tools/make-map-stills.mjs`) (+6 more)

### Community 189 - "05 · Build prompts"
Cohesion: 0.04
Nodes (39): 02 · Patterns, and how each one translates to AREMCA, Originality guard (never reuse from Terminal), The translation table, What the redesign removes from today's page, and why, 05 · Build prompts, Master prompt (paste at the start of every build session), Phase 0 · Baseline, Phase 1 · System: tokens, type, buttons, capsule, removals (+31 more)

### Community 195 - "archives.js"
Cohesion: 0.09
Nodes (31): cam(), caption(), frameTick(), paint(), paintCaps(), paintFrame(), paintLand(), paintMap() (+23 more)

### Community 198 - "03 · Redesign concept: "The Descent""
Cohesion: 0.08
Nodes (24): 03 · Redesign concept: "The Descent", 1. Subject, audience, the page's one job, 2.1 Palette (six named colours, all existing brand tokens; nothing new), 2.2 Typography (two families, both already self-hosted under the SIL OFL), 2.3 Grid, spacing, shape, 2.4 Motion tokens, 2. Tokens, 3. Signature and system (+16 more)

### Community 199 - "Prompt: redesign the AREMCA company page in the spirit of Trionn, calm and serious"
Cohesion: 0.14
Nodes (13): 0. How to work, 10. One verification pass, 11. Final report (short), 1. The audience and the bar, 2. Copy freeze (hard rule), 3. Preserved sections: Licences map and Management board, 4. What Trionn does (checked on the live site, 2026-11-04), 5. AREMCA design system (decided) (+5 more)

### Community 200 - "funnel-check.mjs"
Cohesion: 0.14
Nodes (7): APPROVED, args, { chromium }, HOLD, out, report, require

### Community 201 - "geology-check.mjs"
Cohesion: 0.14
Nodes (6): args, BEATS, { chromium }, out, report, require

### Community 213 - "Prompt: redesign the AREMCA company page in the spirit of Earth AI"
Cohesion: 0.15
Nodes (12): 0. How to work, 10. Final report (short), 1. The audience and the bar, 2. Copy freeze (hard rule), 3. Preserved sections: Licences map and Management board, 4. What to take from Earth AI (checked on the live site, 2026-11-04), 5. AREMCA design system (decided), 6. Section by section (order and ids unchanged) (+4 more)

### Community 214 - "01 · Reference analysis: terminal-industries.com"
Cohesion: 0.08
Nodes (25): 01 · Reference analysis: terminal-industries.com, 0. How the evidence was gathered, 1. Stack and architecture, 2.1 Grid and spacing [O], 2.2 Typography [O], 2.3 Colour [O], 2.4 Shape [O], 2.5 Header [O] (+17 more)

### Community 216 - "map-check.mjs"
Cohesion: 0.17
Nodes (7): args, { chromium }, collisions(), out, overlap(), report, require

### Community 222 - "Product"
Cohesion: 0.17
Nodes (11): Accessibility & Inclusion, Brand Commitments, Capabilities and Constraints, Evidence on Hand, Operating Context, Platform, Positioning, Product (+3 more)

### Community 224 - "Prompt: rebuild the AREMCA company page as a Trionn site, keeping only the licences map and the management board"
Cohesion: 0.17
Nodes (11): 0. How to work, 1. What stays, 2. Copy rule, 3. The look (Trionn, dark opening), 4. Motion (all of Trionn's that need no 3D and no new copy), 5. Section by section, 6. Engineering constraints, 7. Browser QA limits (+3 more)

### Community 225 - "Creative review: AREMCA company page vs ZettaJoule (frames captured in a real browser)"
Cohesion: 0.17
Nodes (11): 1. Method, 2. What the reference does well (observed), 3. What the AREMCA page does well, 4. Genuine creative problems, ranked, 5. Matters of taste, 6. The funnel (`#traction`, js/funnel.js), 7. Correctness is not excellence, 8. Top five changes, ordered by impact for the effort (+3 more)

### Community 226 - "Studio state"
Cohesion: 0.15
Nodes (12): 2026-11-03: About lens replaces the cross-section (owner request), 2026-11-03 (evening): "Forgotten Archives" replaces the scanner (owner brief), 2026-11-03 (late): daylight pass (owner: "the website is too dark"), 2026-11-03 (later): the lens rebuilt as a photographic scanner (owner brief), 2026-11-04 (late night): the Trionn pass, uncommitted, 2026-11-04 (night): the engineered register (Trionn direction), uncommitted, 2026-11-05 (night): "The Descent" built (owner approval T-1 to T-5), uncommitted, 2026-11-05: Terminal Industries study and the "Descent" plan (research only, no site files changed) (+4 more)

### Community 244 - "AREMCA: improvement plan"
Cohesion: 0.05
Nodes (41): AREMCA: improvement plan, Consistency: Metal Explorer (VIS-01, EXP-01, TYP-02), Decisions needed from AREMCA (block the copy and structure work), Quick wins (about one day, no structural change), Recommended implementation order, Structural changes (after D-A to D-F), Targets (measured today → after), The goal in one sentence (+33 more)

### Community 245 - "js/licences.js"
Cohesion: 0.31
Nodes (6): after(), frame(), lead(), measure(), mixFade(), views()

### Community 250 - "AREMCA Metal Explorer: developer handover"
Cohesion: 0.20
Nodes (9): Adding it to another website, AREMCA Metal Explorer: developer handover, External resources (need internet), How it sits in the AREMCA site, Look and feel, Look and fonts, Notes for the developer, Running it (+1 more)

### Community 251 - "Asset register (summary)"
Cohesion: 0.20
Nodes (9): AREMCA material, Asset register (summary), Geology textures and stills (cycle 10), Licensed external files, Platform and board, redesign round 2 (2026-11-06), Reference specimens (2026-11-06), Reviewed and declined, Rights position (+1 more)

### Community 253 - "map-shots.mjs"
Cohesion: 0.20
Nodes (9): args, builds, { chromium }, errors, out, require, shots, STAGES (+1 more)

### Community 262 - "Critique round 2 of 3: typography pass (company page + Metal Explorer)"
Cohesion: 0.22
Nodes (8): Critique round 2 of 3: typography pass (company page + Metal Explorer), Detector (B), Heuristics, Notes on A's regression flags, Persona red flags, Priority issues, Round-1 status, Verdict

### Community 263 - "Critique round 2 of 3: typography pass (company page + Metal Explorer)"
Cohesion: 0.22
Nodes (8): Critique round 2 of 3: typography pass (company page + Metal Explorer), Detector (B), Heuristics, Notes on A's regression flags, Persona red flags, Priority issues, Round-1 status, Verdict

### Community 267 - "codex-discovery.mjs"
Cohesion: 0.22
Nodes (5): child, cwd, lines, pending, timeout

### Community 268 - "Impeccable audit fixes (2026-11-24): handoff"
Cohesion: 0.22
Nodes (8): Changes by step, Checks, Detector, Files, Impeccable audit fixes (2026-11-24): handoff, Known, not changed, Owner decisions, Review and re-audit

### Community 269 - "nav-contrast.mjs"
Cohesion: 0.22
Nodes (6): args, { chromium }, MIN, report, require, sizes

### Community 270 - "scroll-states.mjs"
Cohesion: 0.22
Nodes (8): args, { chromium }, log, out, require, sizes, step, wait

### Community 342 - "Critique round 1 of 3: typography pass (company page + Metal Explorer)"
Cohesion: 0.25
Nodes (7): Critique round 1 of 3: typography pass (company page + Metal Explorer), Design-specificity verdict, Detector (B), Heuristics, Minor, Persona red flags, Priority issues

### Community 343 - "Critique round 1 of 3: typography pass (company page + Metal Explorer)"
Cohesion: 0.25
Nodes (7): Critique round 1 of 3: typography pass (company page + Metal Explorer), Design-specificity verdict, Detector (B), Heuristics, Minor, Persona red flags, Priority issues

### Community 344 - "Critique round 3 of 3 (final): typography pass (company page + Metal Explorer)"
Cohesion: 0.25
Nodes (7): Critique round 3 of 3 (final): typography pass (company page + Metal Explorer), Detector (B), Heuristics, Persona red flags, Priority issues, Round-2 status, Verdict

### Community 345 - "Critique round 3 of 3 (final): typography pass (company page + Metal Explorer)"
Cohesion: 0.25
Nodes (7): Critique round 3 of 3 (final): typography pass (company page + Metal Explorer), Detector (B), Heuristics, Persona red flags, Priority issues, Round-2 status, Verdict

### Community 346 - "js/funnel.js"
Cohesion: 0.21
Nodes (12): build(), dfold(), dguide(), draw(), layout(), measure(), P(), place() (+4 more)

### Community 348 - "doctor.mjs"
Cohesion: 0.25
Nodes (7): home, matches, require, root, scan(), skillRoots, tools

### Community 351 - "Independent review 4 (cycle 4 evidence) and the builder's response"
Cohesion: 0.25
Nodes (7): Artifacts (reviewer), Independent review 4 (cycle 4 evidence) and the builder's response, Limitations it stated, Manual checks (reviewer), New findings and what cycle 5 did, Prior defects, Verdict: FAIL

### Community 352 - "Independent review 5 (cycle 5 evidence) and the builder's response"
Cohesion: 0.25
Nodes (7): Artifacts (reviewer), Independent review 5 (cycle 5 evidence) and the builder's response, Limitations it stated, Manual checks (reviewer), New findings and what cycle 6 did, Prior findings, Verdict: FAIL

### Community 353 - "Independent review 6 (cycle 6 evidence) and the builder's response"
Cohesion: 0.25
Nodes (7): Artifacts (reviewer), Independent review 6 (cycle 6 evidence) and the builder's response, Limitations it stated, Manual checks (reviewer), New findings and what cycle 7 did, Prior findings, Verdict: FAIL

### Community 362 - "2026-11-11T08-27-37Z__index-html.md"
Cohesion: 0.29
Nodes (6): Design Health Score (company page, Persuade), Design Specificity Verdict, Minor Observations, Persona Red Flags, Priority Issues, Questions to Consider

### Community 363 - "2026-11-11T08-27-37Z__metal-explorer-index-html.md"
Cohesion: 0.29
Nodes (6): Design Health Score (Metal Explorer, Read/Operate), Design Specificity Verdict, Minor Observations, Persona Red Flags, Priority Issues, Questions to Consider

### Community 376 - "js/survey-grid.js"
Cohesion: 0.53
Nodes (4): blobs(), draw(), frame(), spawn()

### Community 382 - "Decision register: items that need AREMCA"
Cohesion: 0.33
Nodes (5): Company facts and copy, Decision register: items that need AREMCA, Image rights and source files, Licence information, Release decisions

### Community 383 - "Content and facts"
Cohesion: 0.33
Nodes (5): Company page copy, Content and facts, Items for AREMCA review, Map and geographic data, Stakeholder revision (2026-11-23)

### Community 384 - "NASA Blue Marble: Next Generation (terrain colour)"
Cohesion: 0.33
Nodes (5): How the site complies, NASA Blue Marble: Next Generation (terrain colour), Open points (decision register D8), Source, Terms, as read on 2026-10-25 (copies of the pages: `studio/evidence/cycle-5/licences/`)

### Community 385 - "NOAA ETOPO1 (terrain elevation)"
Cohesion: 0.33
Nodes (5): How the site complies, NOAA ETOPO1 (terrain elevation), Not used, Source, Terms, as read on 2026-10-25

### Community 386 - "Implementation plan: "Read the Ground" (2026-11-06)"
Cohesion: 0.33
Nodes (5): Changes by file, Critique rounds (independent creative-director reviewer each round; evidence in the session scratchpad), Impeccable audit fixes (2026-11-24), Implementation plan: "Read the Ground" (2026-11-06), Verification

### Community 387 - "Stakeholder revision (2026-11-23): handoff"
Cohesion: 0.33
Nodes (5): Changes by comment, Commands and results, Limitations, Run locally, Stakeholder revision (2026-11-23): handoff

### Community 395 - "index-html.md"
Cohesion: 0.40
Nodes (4): Direction contract, Memorable moment, Scope, Unresolved

### Community 398 - "Prevent Slop"
Cohesion: 0.40
Nodes (4): Editing and conversation, Interface copy, Prevent Slop, Prose

### Community 399 - "Copernicus Sentinel-2 and Copernicus DEM GLO-30 (About, Forgotten Archives)"
Cohesion: 0.40
Nodes (4): Copernicus Sentinel-2 and Copernicus DEM GLO-30 (About, Forgotten Archives), On the page, Sources, Terms, as read on 2026-11-03

### Community 400 - "James St. John photographs (the About scanner's rock)"
Cohesion: 0.40
Nodes (4): Attribution, Changes made, James St. John photographs (the About scanner's rock), Source and licence

### Community 401 - "Poly Haven textures (the About section's rock)"
Cohesion: 0.40
Nodes (4): Modifications, Poly Haven textures (the About section's rock), Source, Terms, as read on 2026-10-26

### Community 402 - "Owner decision package: the changes that wait for AREMCA (2026-10-30)"
Cohesion: 0.40
Nodes (4): Decision A: positioning and audience, Decision B: how the drawings say they are illustrations, Decision S (structure): recorded, not waiting, Owner decision package: the changes that wait for AREMCA (2026-10-30)

### Community 408 - "Project brief"
Cohesion: 0.50
Nodes (3): Original brief (verbatim), Project brief, Summary

## Knowledge Gaps
- **14 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `AREMCA: issue register` connect `AREMCA: improvement plan` to `P1: should fix`?**
  _High betweenness centrality (0.007) - this node is a cross-community bridge._
- **Should `ref_node_path` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Why does `AREMCA: website minimalism and UX audit` connect `AREMCA: website minimalism and UX audit` to `AREMCA: improvement plan`?**
  _High betweenness centrality (0.007) - this node is a cross-community bridge._
- **Should `make-sayak.py` be split into smaller, more focused modules?**
  _Cohesion score 0.08018648018648018 - nodes in this community are weakly interconnected._
- **Why does `playwright` connect `playwright` to `make-geology.mjs`, `explorer-checks.mjs`, `map-perf.mjs`, `ref_node_path`, `ref_node_module`, `manual-checks.mjs`, `demo.mjs`, `funnel-check.mjs`, `geology-check.mjs`, `nav-contrast.mjs`, `scroll-states.mjs`, `hero-ridge.mjs`, `make-terrain.mjs`, `map-check.mjs`, `map-shots.mjs`?**
  _High betweenness centrality (0.007) - this node is a cross-community bridge._
- **Should `geology.js` be split into smaller, more focused modules?**
  _Cohesion score 0.0957983193277311 - nodes in this community are weakly interconnected._
- **Should `build-dist.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.08465608465608465 - nodes in this community are weakly interconnected._