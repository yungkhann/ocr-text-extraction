# Stakeholder revision (2026-11-23): handoff

**Status: implemented, checked, NOT deployed, NOT committed.** Branch `stakeholder-revision` (from `ti-redesign`, the
live site). `scripts/verify.mjs` is not run to a pass: the check "generated copies are current" fails on purpose,
because `AGENTS.md` says `aremca-public/` and `dist/` are regenerated only when asked. The same build run on a scratch
copy of the repository passes (`tools/build-dist.mjs`, then `--check`), which is what Vercel runs. The previous handoff
(2026-11-06 redesign) is in git history.

Brief: "AREMCA Website: Full Revision Based on Stakeholder Feedback" (14 comments) and the photo-library addendum.
Records: `studio/input/CONTENT.md` ("Stakeholder revision", items R13 to R19), `studio/DECISION_REGISTER.md` D26,
`studio/design/DESIGN.md` (top note), `studio/STATE.md`.

## Changes by comment

| # | Comment | What changed |
| --- | --- | --- |
| 1 | London / Astana | Removed from the hero, the hero chip and the contact office list. "Astana" stays only as a city name on the map. |
| 2 | Unnecessary line | The hero's vertical scroll-cue line is removed; the platform's copper rail and the signature dash went with their sections. Which line the stakeholder meant is not certain (flagged). |
| 3 | Empty space | The 460svh pinned Descent is gone; the hero is one photograph at 88svh; section padding and heading gaps reduced; the funnel pin is 220svh (was 260); the map is shorter. Page: 14.5 screens at 1440 (was 16.7). |
| 4 | Headline | "Data-driven mineral exploration. World-class expertise." with a two-sentence summary and two actions. |
| 5 | Historical map | The deck's sheet (slide 7, 848 x 1034) at its own resolution, with a four-point key, what an archive holds, why it matters, how AREMCA uses it. Not upscaled. A better scan is requested. |
| 6 | CEO statement | Removed with its signature. |
| 7 | Archives and sources | New Archives section; the platform's sources (deck slide 7) kept apart from further references (Kaznedra, public datasets, publications, textbooks), which are marked as not platform inputs. |
| 8 | 50M vs 100M | 50 million kept (R13). |
| 9 | Ishimski image | No photograph from any licence exists in the library; each licence card shows a dated Sentinel-2 plate of the ground around its approximate position, labelled as such (R17). |
| 10 | Methods | Method section: remote sensing, geophysics, geochemistry (what, why, limits), and how they combine. General geology only; needs Zahid's review (R15). |
| 11 | Economics | Evaluation section: six factors; JORC, NI 43-101 and KAZ RC govern disclosure and do not make a project economic; "No Mineral Resource or Ore Reserve is reported on this website." |
| 12 | Funnel | 174 Prospects listed / 19 Sites acquired and explored / 4 Sites selected, with the stakeholder's stage descriptions; no value figure; the existing reduced-motion version kept. |
| 13 | Licences heading | "AREMCA exploration licences: four prioritised sites."; pins are approximate, no boundaries drawn. |
| 14 | Sites | Names, metals and order unchanged (R18); symbols written with hyphens (no en dashes in copy). |

## Commands and results

- `node --test tests/site.test.mjs`: 34/34 pass (contracts updated to the new copy and structure; a new test bans em and en dashes in copy and alt text).
- `node scripts/assets.mjs`: PASS. 14 retired images unregistered; 23 photo and Sentinel-2 files and the archive sheet registered.
- `node scripts/checks.mjs`: 21/22; the failure is "generated copies are current" (see Status).
- `tools/build-dist.mjs` on a scratch copy: builds, `--check` passes.
- Browser audit (`scripts/visual-audit.mjs`, GPU Chromium): full run `studio/evidence/stakeholder-2026-11-23/audit-final/` (run 7ab72538), then a home-only rerun after the last CSS change, `audit-home-2/`. No axe violations; home 2.53 MB at 1440 and 2.83 MB at 1920 (budget 3 MB). `home-768-no-preference` cannot be captured full-page: the page is 19,453 px tall with the live WebGL map, beyond Chromium's capture limit (the reduced-motion case and the scroll walk at 768 render fine).
- Scroll walks at 1440, 768 and 390 (reduced motion at 390): no horizontal overflow, no console errors. Licence selection flies the map (Ishimski checked).
- Impeccable detector on source and on the rendered page (1440, 390): fixed caption contrast on chalk, the phone headline's contrast over the sky, one-word last lines, credit line length, token drift, the kicker over the licences heading. Remaining: a false positive on "Copy email" (the hidden wipe panel is read as its background), the stakeholder's "World-class" wording, Inter Tight (brand).
- Independent review (one agent, no edits): 12 of 14 addressed, 2 partly. Fixed from it: three sentences that went beyond the sources, the magnetics caption, hero height, the Archives head and platform-screen gaps, the platform crop (its review chips showed dashes). Hiding the screen on phones was tried and reverted: the hidden lazy image registered as broken in the audit, and the screen is captioned. Not changed: the platform screen's small text on phones; map pins appear about a second after the map enters (entrance timing unchanged), "Why AREMCA" keeps the approved Services wording (flagged), night grounds for the funnel and map (owner decision of 2026-11-03).

## Limitations

- `aremca-public/` and `dist/` are stale until regenerated on request.
- Remote-sensing copy awaits Zahid; the photographs await publishing consent (R19); the funnel periods and "19 acquired" await confirmation (R16).
- `js/archives.js`, `js/steps.js` and the `assets/sayak/` archive and satellite files remain on disk, unloaded.

## Run locally

`python3 -m http.server 4317 --bind 127.0.0.1` in the repository root, then open http://127.0.0.1:4317/.
