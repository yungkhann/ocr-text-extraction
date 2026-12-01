# Independent review 4 (cycle 4 evidence) and the builder's response

- **Reviewer:** a fresh Claude agent with no build context. It used the code, `studio/evidence/cycle-5/` and live
  headless Chromium passes at 1440×900, 768×1024 and 390×844, with motion and with reduced motion. It also checked
  keyboard, focus, 200% zoom, 320px reflow, no JavaScript and Metal Explorer.
- **Audit run reviewed:** `0589925e-0b1e-4cd8-915b-2220edef696d`.
- **Date:** 2026-10-25.
- **Reviewer evidence:** kept in the session scratch directory, not in the repository.

## Verdict: FAIL

One medium finding was open: R1, unapproved funnel copy. Every visual and functional check passed.

The reviewer's own summary:
- No page errors, no failed requests and no console errors in six live passes. The only console output was the
  headless "GPU stall" warning.
- The header theme matched the section beneath it on every frame.
- The funnel matched its stage at each hold point, with the disclosure note and the NASA credit present.
- Contact was reachable at the end of the page at every size.

## Prior defects

| Id | Reviewer's status | Evidence it cited |
| --- | --- | --- |
| N3 globe hint over "Baku" | Fixed | `targeted/globe-768-licence-1..4`, `labelsUnderHint: []`; its own run selected all four sites |
| P1 header readability | Fixed with JavaScript on | 0 theme mismatches in six live passes; nav-contrast minimum 11.7:1 (links) and 12.5:1 (logo) at 1440. Without JavaScript it was still weak (R7) |
| P2 Mark Parker checkerboard | **Open** | Still visible at 1:1 and in the 390 captures; waits on AREMCA (D1) |
| P3 Sources gap | Fixed | 16px at 1440 and 768, 53px at 390 |
| P4 Metal Explorer gold | Fixed | `goldUI: []` in every state; #FFD36B only inside SVG illustrations |
| P5 periodic-table intro | Fixed | Outside the scroller at 390, 768 and 1440 |

## New findings and what cycle 5 did

| Id | Type, severity | Finding (reviewer) | Cycle 5 action |
| --- | --- | --- | --- |
| R1 | Defect, **medium** | The funnel stage names and captions are not in `CONTENT.md`. Three captions are verbatim from slide 9 of the deck marked CONFIDENTIAL, one of them a forward-looking claim ("Strong potential for gold and HREE; drill-ready and queued for full economic assessment."). This contradicts `CONTENT.md` ("Anything not listed here is not shown") and IMPLEMENTATION line 14 | The three deck captions were **removed** from the page and the generated copies. The last stage keeps one line of the four approved site names. The stage names (from the owner's brief) and the note are now listed in `CONTENT.md` with status "review". A contract test rejects any funnel caption that makes a claim. IMPLEMENTATION line 14 is corrected. The wording stays in register D12 for AREMCA to decide |
| R2 | Defect, low | Globe labels read as run-on text to screen readers, and "Building globe" stays in the accessibility tree after it fades | `#labels` is `aria-hidden="true"` (the licence buttons carry the names), and the finished loader becomes `visibility: hidden` |
| R3 | Defect, low | 116 globe labels flash stacked at the top-left before the first placement | Labels start `visibility: hidden` in CSS and are shown only once placed |
| R4 | Defect, low | The funnel's "50°N" label overlaps the Tleumbet ring at 390 and a square at 1440 | A latitude label now gives way to any explored square, priority site or site name it would cover |
| R5 | Defect, low | Stage-2 squares are hard to count at 1440: the westernmost is dimmed by the scrim, and white squares are faint on bright desert | The marks are drawn above the scrims, clipped only on the text sides, and the open squares carry a dark rim |
| R6 | Defect, low | At 768 the Tleumbet pill covers the "Semey" label | Licence pills now win over the place labels they cover, by the same box test used for the hint (N3) |
| R7 | Defect, low | Without JavaScript the header stays transparent, so the navy logo and links almost vanish over dark sections | `.no-js .site-header::before{opacity:1}`: a solid sky bar |
| R8 | Defect, low | At 320×256 (400% zoom reflow) the hero subline reads larger than the headline | On phones the subline is `max(14px, min(19px, .78em))` of the headline: 14.4px under an 18.4px headline at 320×256, and unchanged on normal phones |
| R9 | Doc drift, low | The page-weight figures in IMPLEMENTATION and `studio/design/DESIGN.md` are stale | Updated from a new measurement. A new 2× measurement shows the page over budget on high-density screens at 1440 and 768 (register D15) |
| R10 | Preference | The straight Kazakhstan–Uzbekistan border reads like a missing tile | Not changed. It is the real border with the neighbour dimmed; noted with the creative assessment |
| R11 | Preference | The Metal Explorer family legend wraps awkwardly at 390 | Not changed |
| R12 | Preference | At 390 the Metal Explorer header hides the "AREMCA home" pill; the logo still links home | Not changed |

## Artifacts (reviewer)

- **`studio/plans/IMPLEMENTATION.md`:** complete. It drifted at line 14 (R1) and line 127 (R9); both are fixed in
  cycle 5.
- **`studio/design/DESIGN.md`:** complete. Its tokens, funnel heights, hold points, tiers and breakpoints match the
  code. Line 256 drifted (R9); fixed.
- **`studio/design/REFERENCE_ANALYSIS.md`:** complete, no drift found. The creative assessment separately notes that
  its claim of a mobile loader on the reference was not reproduced.

## Manual checks (reviewer)

| Check | Result | Notes |
| --- | --- | --- |
| Keyboard | Pass | Full stop order at 1440 and 390; skip link to `#about`; the menu traps focus and closes on Escape |
| Focus | Pass | 2px rings, navy on light and #F2D04B on dark |
| Zoom | Pass, with R8 | |
| Reduced motion | Pass | |
| Motion | Pass | |

## Limitations it stated

- Headless Chromium on software WebGL; no Safari, Firefox, real devices, touch or screen reader.
- Full-page captures misrepresent pinned sections, so those were judged live.
- It did not open the Metal Explorer detail panels itself, and relied on the 33-state evidence.
- The lite tier was checked only in code.
