# Independent review 5 (cycle 5 evidence) and the builder's response

- **Reviewer:** a fresh Claude agent with no build context. It used the code, `studio/evidence/cycle-6/` and live
  headless Chromium passes:
  - 1440×900, 768×1024 and 390×844, with motion and with reduced motion;
  - runs without JavaScript and without WebGL;
  - 12 globe selections;
  - zoom at 720×450 and 640×400 (2×), 844×390, and 320×568 and 320×256.
- **Audit run reviewed:** `6dd89d8a`. The reviewer confirmed that the 22 capture hashes match the files, that
  `build-dist --check` is current and that the tests pass 12/12.
- **Date:** 2026-10-25.
- **Reviewer evidence:** kept in the session scratch directory, not in the repository.

## Verdict: FAIL

One medium finding was open: S1, a content claim. Every visual, functional and accessibility check passed, and no
regression was found.

## Prior findings

| Id | Reviewer's status | Evidence it cited |
| --- | --- | --- |
| R1 unapproved funnel copy | **Partly resolved** | The deck captions are gone from the page and both generated copies. The stage names and the note remain with status "review" in `CONTENT.md` (tracked in D12). Apart from S1, the reviewer rated what is left as low |
| R2 globe labels and loader for screen readers | Resolved | `#labels` and the canvas are `aria-hidden`; the loader is `visibility: hidden` once loaded |
| R3 label flash | Resolved | A per-frame sampler found no unplaced visible label in three runs |
| R4 latitude label overlap | Resolved | "50°N" gives way near Tleumbet; no overlaps at 768 or 390 |
| R5 stage-2 squares | Resolved | 19 squares countable at all three sizes; the rim reads over bright desert |
| R6 Tleumbet pill over Semey | Resolved | 12 selections, 0 pill overlaps |
| R7 no-JS header | Resolved | Solid sky bar at 1440 and 390 |
| R8 hero at 320×256 | Resolved | 18.4px headline, 14.4px subline; unchanged at 320×568 |
| R9 page-weight figures | Resolved | They match `page-weight.json` and `page-weight-2x.json` |
| P2 Mark Parker checkerboard | **Open** | Visible in all six 390 captures; waits on AREMCA (D1) |
| Earlier fixes (N3, P1, P3, P4, P5) | No regression | |

## New findings and what cycle 6 did

| Id | Type, severity | Finding (reviewer) | Cycle 6 action |
| --- | --- | --- | --- |
| S1 | Content claim, **medium** | At the last stage the list sets "Sayak, Kyzylsay, Tleumbet and Ishimski." under "US$100M+ Identified value", and the canvas names the dots only then. That says the US$100M+ is the value of those four licences, which no source states. Deck slide 9 credits the figure to the funnel and calls the four "queued for full economic assessment"; D10 already flags that the figure's basis is unknown. The builder had classed the line "approved (structure)", a class defined as carrying no factual claim | The site line moved to the "4 Priority sites" step, matching the approved heading "Four priority sites in Kazakhstan". The canvas names now arrive with the red sites in stage 3 (p 0.66–0.72). The value step carries no caption, and a contract test enforces both. `funnel-check.mjs` now checks the names from stage 3 on. **Residue, recorded in D10:** the last stage's camera still closes on the four licences while the figure lights, so AREMCA should say whether the figure relates to them |
| S2 | Doc drift, low | Root `DESIGN.md`: the figure token and "three pinned scenes" are out of date. `studio/design/DESIGN.md`: the figure size is out of date | All three corrected (two pins plus the funnel's sticky stage; `clamp(36px, min(4.2vw, 6.4vh), 66px)`) |
| S3 | Doc drift, low | IMPLEMENTATION's funnel copy list leaves out the site line and the NASA credit; the register header says cycle 4; `studio/STATE.md` is stale | All three updated |
| — | Preference | The funnel note is 12px (11px on phones); 13px would read better for a disclosure | Not changed. Its contrast passes (8.2:1 at the 5th percentile) |
| — | Preference | R10 to R12 from review 4, unchanged | Not changed |

## Artifacts (reviewer)

- **`studio/plans/IMPLEMENTATION.md`:** complete. Its budgets match the evidence; lines 14 to 16 drifted (S3); fixed.
- **`studio/design/DESIGN.md`:** complete. Line 114 drifted (S2); fixed.
- **`studio/design/REFERENCE_ANALYSIS.md`:** complete, no drift.

## Manual checks (reviewer)

| Check | Result | Notes |
| --- | --- | --- |
| Keyboard | Pass | 17 stops at 1440 and 11 at 390; skip link to `#about`; the menu cycles focus, closes on Escape and returns focus; choosing a menu link focuses its section |
| Focus | Pass | 2px rings with a 3px offset, navy on light and #F2D04B on dark; never under the header |
| Zoom | Pass | No sideways scroll at 2× (720×450, 640×400) or at 320px; the funnel falls back to static at 844×390 |
| Reduced motion | Pass | Stepped funnel, no loader, final states |
| Motion | Pass | No errors, 0 header mismatches, stages matched, contact reached |

## Limitations it stated

- Headless Chromium on software WebGL with synthetic wheel input; no Safari, Firefox, real devices, touch, trackpad
  inertia or screen reader. R2 was judged from the DOM.
- The lite funnel tier was checked in code only.
- The owner's cycle-4 brief is not in the repository, so the reviewer could not tell whether the stage-4 pairing was
  requested. It was not: the brief named the stages and the figures, not the pairing.
- It opened only the Copper detail panel in Metal Explorer.
- A script-only click on the hidden `#tbtoggle` throws in `setTable`. Users cannot reach that state, so it is not a
  defect.
