# Independent review 6 (cycle 6 evidence) and the builder's response

- **Reviewer:** a fresh Claude agent with no build context. It used the code, `studio/evidence/cycle-7/` and live
  headless Chromium passes:
  - 1440×900, 768×1024 and 390×844, with motion and with reduced motion;
  - 360×640 up to 1920×1080 for the funnel;
  - runs without JavaScript and without WebGL;
  - a faked low-core lite tier.
- **Confirmed checks:** the 22 capture hashes match the files, `build-dist --check` is current and the tests pass
  12/12.
- **Date:** 2026-10-25.
- **Reviewer evidence:** kept in the session scratch directory, not in the repository.

## Verdict: FAIL

One medium finding was open: T1, the rest of S1. Nothing had regressed, and the reviewer described the build as being
in good shape. It found the funnel's mark counts exact: 170 illustrative marks plus 4 sites make 174, and 15 squares
plus 4 sites make 19.

## Prior findings

| Id | Reviewer's status | Evidence it cited |
| --- | --- | --- |
| S1 value paired with the site names | **Partly resolved**, carried on as T1 | The text no longer pairs them, and the no-JS tier is clean. In both JS tiers the names stay at opacity 1 while stage 4 is active, and stage 4's only change is the camera closing on the four named sites |
| S2 documentation drift | Partly resolved | The figure token and pin count are fixed. The root `figure-phone` token was still stale, and the root `DESIGN.md` sentence "never paired" was untrue for the canvas labels |
| S3 documentation drift | Resolved | |
| R1 unapproved funnel copy | Partly resolved, acceptable as low | Every claim shown is tracked (D12). The globe interaction hints were not listed in `CONTENT.md` (instructions, not claims) |
| P2 Mark Parker checkerboard | **Open** | Waits on AREMCA (D1) |
| Earlier fixes | No regression | Globe labels, latitude labels, stage-2 squares, pills and hint in settled states, no-JS header, hero at 320×256, header contrast, Metal Explorer gap, gold and intro |

## New findings and what cycle 7 did

| Id | Type, severity | Finding (reviewer) | Cycle 7 action |
| --- | --- | --- | --- |
| T1 | Defect, **medium** | At stage 4 the camera frames the four named licences while US$100M+ lights, which links the value to them. The stage name "Priority opportunities", echoing "Priority sites", strengthens the reading | The descent now happens inside stage 3 (p 0.63–0.73), where the names arrive beside "4 Priority sites". At the value stage the names fade (p 0.85–0.90) and the camera pulls back to the whole country (p 0.85–0.95), with all 174 marks and 19 squares lit again. US$100M+ then reads as the output of the whole funnel, as deck slide 9 presents it. `funnel-check.mjs` fails if any name shows at stage 4, and `dist-smoke.mjs` checks the names at the stage-3 hold. The stage name comes from the owner's brief and was not changed |
| T2 | Defect, low | Without JS or WebGL, at 900px and wider, the flat licence map paints over the list's gradient, so the commodity lines sit on bright land | `.gfallback` moved below the gradient (`z-index: 1` under `2`) |
| T3 | Defect, low | At 360×640, explored squares sit on the "60°E" and "75°E" labels | Longitude labels now go through the same `busy()` test as latitude labels |
| T4 | Defect, low | During a fly-to, the Tleumbet pill covered "Semey" for up to about 0.45 s, because place labels were tested against the previous frame's pill boxes | Licence labels are placed first in each frame, so place labels are tested against the current boxes |
| T5 | Doc drift, low | Root `figure-phone` token and "never paired"; studio `DESIGN.md` body size (16px under 400px) and DCL; IMPLEMENTATION DCL and its new-copy list without the globe hints; REFERENCE_ANALYSIS "hand-traced clip path" | All corrected. The globe hints are listed in `CONTENT.md` as "approved (structure)" and in IMPLEMENTATION's new-copy list |
| T6 | Preference | At 900×700 "Identified value" wraps; the funnel note is 11–12px | Not changed |

## Artifacts (reviewer)

- **`studio/plans/IMPLEMENTATION.md`:** complete, mostly accurate. The DCL row and the new-copy list drifted; both are
  fixed.
- **`studio/design/DESIGN.md`:** complete. The body size and DCL drifted; both are fixed. Its "never with the value
  figure alone" wording was rewritten for the new behaviour.
- **`studio/design/REFERENCE_ANALYSIS.md`:** complete. One stale detail (the clip path) is fixed.

## Manual checks (reviewer)

| Check | Result |
| --- | --- |
| Keyboard | Pass |
| Focus | Pass |
| Zoom | Pass |
| Reduced motion | Pass |
| Motion | Pass |

## Limitations it stated

- Headless Chromium on software WebGL with synthetic wheel input; no touch, trackpad, devices, Safari, Firefox or
  screen reader.
- The lite tier was checked only by faking the core count.
- T4 was measured by DOM sampling, not seen in a screenshot.
- Page weight at 2× was not re-measured; the reviewer used the evidence files.
