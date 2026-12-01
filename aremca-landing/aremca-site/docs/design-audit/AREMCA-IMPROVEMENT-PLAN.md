# AREMCA: improvement plan

From the audit of 2026-11-11 ([AREMCA-UX-AUDIT.md](AREMCA-UX-AUDIT.md); issue IDs refer to
[AREMCA-ISSUES.md](AREMCA-ISSUES.md)). The quick wins Q1–Q13 were implemented on 2026-11-11 (status below); nothing
else has been. Every copy change needs AREMCA sign-off under `studio/input/CONTENT.md`, and every suggested line uses
only approved facts. The decisions are on one sheet for AREMCA: [AREMCA-SIGNOFF.md](AREMCA-SIGNOFF.md).

## The goal in one sentence

Tell the same true story in about half the scroll: what AREMCA is, how its platform works, where its four sites are,
who runs it, and how to write to them. Make it readable on arrival and reachable by every visitor.

## Targets (measured today → after)

| Measure | Today | Target | How to check |
| --- | --- | --- | --- |
| Page length at 1440×900 | 16.7 screens | ≈ 9 | `document.documentElement.scrollHeight / innerHeight` |
| Page length at 390×844 | 15.8 screens | ≈ 10 | same |
| Screens in pinned scenes | 11.2 (67%) | ≤ 1 | section heights |
| First mention of the AI platform | 2.4 screens down | first viewport | screenshot `d01` |
| Five-second-test questions answered in the first viewport | 3 of 6 | 5 of 6 | §2 of the audit |
| Keyboard reach from the top (motion on) | stops after the hero | every link and button, including `#mail` | Tab test, new site test |
| Section-title sizes | 4 | 1 | computed styles |
| Repeated claims ("four sites" etc.) | 7 / 3 / 2 / 2 / 2 | 1 each, plus nav labels | text search |
| Explorer header, buttons and accent | own skin | the company page's components | screenshots `x01` and `d01` side by side |

## Quick wins (about one day, no structural change)

These are safe, independent and reversible. Do them first, whatever is decided about the structure.

| # | Issue | Change | Files | Effort |
| --- | --- | --- | --- | --- |
| Q1 | A11Y-01 | Reveal with `opacity` and `transform` only; never `autoAlpha` or `visibility`. Complete pending reveals on `focusin`. Add a site test that tabs from the top and reaches `#mail` | `js/main.js:158-163`, `tests/site.test.mjs` | S |
| Q2 | A11Y-02 | Fade the hero `h1` by opacity only | `js/archives.js`, CSS | S |
| Q3 | CRED-01 | Move the placeholder tag clear of the header band (or into the caption band) | `css/style.css` (`.fa-tag`) | S |
| Q4 | LIC-02 | Remove the specimen photographs, their four captions and the GeoDIL credit | `index.html`, CSS | S |
| Q5 | MOT-01 | Show the About statement and the Platform step text fully inked; remove the grey "unreached" state | `js/main.js`, `js/steps.js`, CSS | S |
| Q6 | MOT-02 | Remove the survey-grid canvas behind About and the three.js crystals in the Explorer hero | `index.html`, `js/survey-grid.js`, `metal-explorer/index.html` | S |
| Q7 | TYP-01 | One section-title size (token `--h2`, no per-section overrides); hero headline at one size | `css/style.css` (lines 330, 564, 586, 606, 719) | S |
| Q8 | LIC-03, CON-03 | Licences header: heading and gloss only. Contact: drop the info row or reduce it to "London · Astana" | `index.html`, CSS | S |
| Q9 | MOT-03, BTN-01 | Button wipe at 0.35s. One primary per viewport (hero CTA in navy, or header CTA quiet over the hero) | `css/style.css` | S |
| Q10 | EXP-02 | Explorer header links padded to at least 44px; `:focus-visible` on the element heading; a `<main>` landmark | `metal-explorer/index.html` | S |
| Q11 | TEAM-01, MOB-01 | Reserve two lines for names in the management row; give the advisory board its own row on phones; show "London · Astana" on phones | CSS | S |
| Q12 | EXP-03 | Delete the Explorer's timed preloader (markup, script, styles) | `metal-explorer/index.html` (lines 1393, 2925) | S |
| Q13 | EXP-04 | Explorer: keep one usage chart (bar list), single-hue supply ranking, flat map as default, fix "1 outer electron … do / they" | `metal-explorer/index.html` | S |

**Status, 2026-11-11: done, with these deviations.**
- Q3: the tag holds its place below the header while the stage drifts up (`js/archives.js`), rather than moving in CSS.
- Q6: the survey-grid canvas left the company page, but `js/survey-grid.js` and its CSS stay for `funnel-lab.html`.
- Q7: one `--h2` size for the section titles; the About label and the hero headline wait for the structural step.
- Q8: the "AREMCA active licences" line is approved copy, so it stays (moved above the heading; D-I on the sheet). The
  Contact row lost only its Email cell, a repeat of the button; the rest is approved copy (D-B on the sheet).
- Q10 also removed the Explorer's count-up on the hero figures, which played only behind the preloader.
- Q13: the waffle stays and the doughnut goes, because the lesson text refers to the waffle ("each square is one bag").

Checks run:
- `node --test tests/site.test.mjs`: 33/33, including a new test that no reveal hides a block with `visibility`. That
  test fails on the old code.
- Tab from the top, in both motion tiers, reaches every link and button down to `#mail` and Copy email.
- axe: 0 violations on the company page (1440 and 390 with motion, 1440 reduced) and on the Explorer (landing and an
  element page, 1440).
- `tools/qa/funnel-check.mjs` and `tools/qa/nav-contrast.mjs`: PASS (nav minimum 6.74:1, as before).
- Screenshots of the changed areas: the company page at 1440 and 390, the Explorer at 1440, 768 and 390.
  `tools/qa/scroll-states.mjs` and a 768 pass of the company page were not run.

**Verify after the quick wins:**
- `node --test tests/site.test.mjs`;
- the new Tab test;
- axe at 1440 and 390 (target: 0 violations on the company page);
- one screenshot pass at 1440, 768 and 390 in both motion tiers;
- `tools/qa/funnel-check.mjs` (Q1 touches the reveals; see its note on transforms).

Run every browser check through the GPU preload, one browser at a time.

## Decisions needed from AREMCA (block the copy and structure work)

| # | Decision | Options | Recommendation |
| --- | --- | --- | --- |
| D-A | Hero wording (R1 and CLR-01) | (a) The draft in CLR-01, "Mineral exploration in Kazakhstan, led by our own AI." plus a sub-line built from approved facts; (b) the deck's full sentence at one size; (c) keep today's words | (a) |
| D-B | Company identity (CLR-02) | "Exploration company with its own AI platform" vs "critical minerals platform" | The first: it matches the licences, funnel and team |
| D-C | The Soviet sheet (CRED-01) | Supply the real Sayak sheet, or remove the sheet from the page until then | Remove now; add it back when it arrives |
| D-D | The Descent (IA-01) | Keep the 5.6-screen pinned hero, or a single-viewport hero with the archive → satellite → target images moved into Platform | **Decided by the owner, 2026-11-11: single viewport.** Waits for D-A |
| D-E | Funnel stage wording (FUN-01) | One line per stage on what happened (the old stage names "Broad screening · Target selection · Detailed exploration" are on record, status "review") | Approve three short stage lines |
| D-F | Services (IA-02) | Keep, rename, or fold its two unique claims into About | Fold into About; remove from the header |
| D-G | Claims (CON-04) | "Ranks hundreds of targets" vs the funnel's 174; "Tier-1 potential"; the Independent QP listed under "Executive management" | Align "hundreds" with 174 or confirm it; drop "Tier-1" unless it has a basis; list the QP separately |
| D-H | Legal entity (CRED-02) | Which entity the site represents (R9), with its company number and registered office | Confirm with AREMCA's adviser; add one footer line |
| D-I | Licences kicker (LIC-03) | Keep or remove the approved "AREMCA active licences" line above the heading | Remove |

## Structural changes (after D-A to D-F)

Order matters: each step shortens the page and removes work from the next.

1. **Hero: one viewport (IA-01, CLR-01, CRED-01).** Keep the valley photograph, the land cut-out in front of the
   headline (a real, quiet signature) and the two actions. Use the D-A wording, with no pin and no lift. Keep a short
   parallax on the headline if wanted. `js/archives.js` shrinks to the photo settle, or goes. Update
   `tools/qa/hero-ridge.mjs` expectations. *Impeccable:* `/impeccable distill` then `/impeccable clarify`.
2. **About: one statement and two proof lines (MOT-01, IA-02, CON-01).**
   - The approved statement, fully inked.
   - The Founder & CEO sign-off.
   - The two unique claims from Services: "<1% of manual time" and the government relationships.

   No canvas behind it. *Impeccable:* `/impeccable distill`.
3. **Platform: three steps in one row (IA-01, PLT-01).**
   - Use the layout the reduced-motion tier already renders (`d22`) for every visitor.
   - The step images: 01 the archive page (the real Sayak sheet when it arrives), 02 the Sentinel-2 image of the same
     ground, 03 the copper target outline on that image.
   - Optional: one visitor-controlled archive/satellite comparison in step 02 (drag or toggle; keyboard-operable).
   - Drop the per-word inking, the frame counter and the "Read · Combine · Choose" labels (the titles carry it).

   *Impeccable:* `/impeccable layout`.
4. **Funnel → licences as one chapter (FUN-01, CON-01, LIC-01).**
   - The heading is "From 174 targets to four priority sites."
   - Three figures in a row with one line each (D-E). The dot field, if kept, is a single still or a one-shot
     animation of 1.2s or less on entry. No pin.
   - The four names hand over straight to the map.
   - On desktop, keep the map in view while the cards are used: a sticky map, or scroll the map into view on
     selection, with the pin below the header band.

   Re-run `tools/qa/funnel-check.mjs` and `tools/qa/map-check.mjs` (its `#geo` crash is pre-existing; see the
   project notes). *Impeccable:* `/impeccable distill`, `/impeccable harden`.
5. **Management and Contact.** Keep both as they are, apart from the Q8 and Q11 fixes.
6. **Header (NAV-01).** About · Platform · Licences · Team · Metal Explorer, plus Contact us: five links and one action.
7. **Plain language (CON-02, D-B).** Lead each licence card with the metal names. Keep the approved descriptors as a
   quiet second line. Replace `abbr` tooltips with inline glosses. One identity line everywhere (meta, Contact).
   *Impeccable:* `/impeccable clarify`.

## Consistency: Metal Explorer (VIS-01, EXP-01, TYP-02)

1. Replace the Explorer's chalk bar with the company page's capsule header (logo, "Back to AREMCA", Highlights,
   Periodic table).
2. Use the company button classes and radii (6px controls, square documents), with copper as the selection state.
   Keep the element-family and chart colours as data colours only. Make the supply ranking a single hue.
3. Type: weights 400/500/600, nothing under 12px outside the periodic-table cells, and the same tracking on both
   heading lines.
4. On the element pages of the licences' metals, add one bridge line back to the site, e.g. "AREMCA explores for
   copper at Sayak, Kazakhstan → see the site".
5. Default the supply view to the flat map. Keep the globe as the alternative.

*Impeccable:* `/impeccable typeset`, `/impeccable adapt`, `/impeccable polish`.

## Recommended implementation order

| Step | Content | Depends on | Size |
| --- | --- | --- | --- |
| 1 | Quick wins Q1–Q13 | none | 1–1.5 days |
| 2 | AREMCA decisions D-A to D-H | none (ask in parallel with step 1) | owner time |
| 3 | Hero to one viewport, About merge, Platform row (structure 1–3) | D-A, D-C, D-D, D-F | 2–3 days |
| 4 | Funnel and licences chapter, header (structure 4, 6) | D-E | 1–2 days |
| 5 | Plain language pass (structure 7) | D-A, D-B | 0.5 day |
| 6 | Metal Explorer consistency and bridges | none (can run in parallel with steps 3–5) | 1–2 days |
| 7 | Polish and verification | all | 1 day |

## Verification for steps 3–7

This is a full redesign of the page's structure, so the project's own rule applies: the site-studio loop, with
screenshot → critique → fix, capped at three rounds, and one independent reviewer.
- `node --test tests/site.test.mjs` (update only the assertions that describe intended changes, such as the hero pin).
- `tools/qa/scroll-states.mjs` at 1440, 768 and 390 in both motion tiers; `tools/qa/funnel-check.mjs`,
  `tools/qa/map-check.mjs` and `tools/qa/nav-contrast.mjs`; `node tools/build-dist.mjs --check` if the copies are
  regenerated on request.
- axe on both pages at 1440 and 390, the Tab test, and a manual reduced-motion pass.
- Re-run `/impeccable critique` on both pages and compare with this audit's scores.
- What headless Chromium cannot prove: Safari and iOS, a real phone's scroll feel, and a real screen reader
  (VoiceOver). Test those on a device before launch.

Run every browser step through the GPU preload (`--use-angle=metal`), one browser at a time, with the CPU watchdog.

## What not to do

- Don't add new effects to replace the removed ones. The plan removes motion; it doesn't trade it for other motion.
- Don't replace Inter Tight. The type system is sound; its scale needs discipline (TYP-01).
- Don't touch the licences map's rendering, the management portraits or the contact close beyond the fixes listed:
  they work.
- Don't change figures, names or claims without AREMCA's sign-off.
