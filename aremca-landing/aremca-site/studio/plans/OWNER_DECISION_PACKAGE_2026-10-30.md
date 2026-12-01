# Owner decision package: the changes that wait for AREMCA (2026-10-30)

**Status:** prepared, **not implemented**. Each change below needs an owner answer first. Everything that did not
need one was built in the 2026-10-30 implementation cycle (`studio/reviews/FINAL.md`).

Each item lists:
- the exact proposed wording;
- where it goes;
- what must change with it (the `CONTENT.md` row, the contract test, the register entry).

Built on these answers, each item is a single change that keeps the tests in step. Wording is drafted only from
facts already in `studio/input/CONTENT.md`; where a word goes beyond them, the item says so.

How to answer: reply with the item IDs and "approve", "approve with this wording: …" or "reject".

---

## Decision A: positioning and audience

**Question:** In one sentence, what is AREMCA, and who should contact it?

- **Recommendation:** A1, an exploration company. The licences, the funnel, the drill-ready targets and the team all
  describe a company that explores for itself. The working draft for this cycle was: "AREMCA is a mineral
  exploration company operating in Kazakhstan that uses geological expertise, data analysis, and its own technology
  to identify and evaluate exploration opportunities." It is treated as an editorial direction, **not** an approved
  claim.
- **Also open: the audience.** Choose one or two of investors, joint-venture or exploration partners, government and
  institutions, off-takers, or recruits.

| ID | What changes | Where | Current (approved) | Proposed (A1) | Also changes |
| --- | --- | --- | --- | --- | --- |
| P0-3 | Hero headline and sub-line | `index.html` `#heroH` (`.hl` spans and `.hl-sub`) | "Unlocking critical mineral security / through a data-driven exploration" | "Exploring Kazakhstan for critical minerals." + sub-line "We use AI to read 50 million pages of Soviet-era geological records, then point to the best places to drill." (the plan's wording; "50 million pages" is approved, Platform step 1) | Remove the Batch 1 descriptor (it would then repeat the headline); `tools/qa/hero-ridge.mjs` must pass on its 462 viewports; site test "approved copy" and "first screen"; CONTENT rows "Hero headline" and "Hero descriptor"; register R1 |
| P0-3 fallback (R1) | Complete the current headline instead | same | "…through a data-driven exploration" | "…through a data-driven exploration platform in high-potential geographies" (2026 deck slide 2) | Same as above; the descriptor stays |
| P1-6 | Plain About statement | `#fill` | "AREMCA pairs a proprietary AI platform, built on Soviet-era archives and modern remote sensing, with seven years of in-country expertise." | "AREMCA combines its own AI software, built on Soviet-era geological records and modern satellite data, with seven years of experience working in Kazakhstan." | **Needs confirmation** that "in-country" means Kazakhstan. The word-fill keeps working (one `.w` per word, built by `js/main.js`); CONTENT row "About statement" (R3) |
| P1-7 | Services become "Why AREMCA" | `#services` kicker, H2, nav label | Kicker "Our services"; H2 "Everything exploration needs, in one platform."; nav "Services" | Kicker "Why AREMCA"; H2 "What sets us apart."; nav "Why AREMCA" (the `#services` id is kept, so links still work) | Site test "navigation keeps the approved labels"; the menu must still fit at 1081 px; CONTENT rows "Services heading" and "Nav" |
| P1-8 | The contact says who should write | `#contact` under "Let's talk." and the "Company" field | "Company: AREMCA / Critical minerals platform" | Add "[the audience from Decision A]: write to us." Under A1, "Company" reads "AREMCA / Critical minerals exploration" | The audience must be named by AREMCA. The email and "Copy email" are unchanged; CONTENT rows "Contact" |
| P1-9 | Meta description | `<meta name="description">` | "AREMCA - a critical minerals platform for global markets. Data-driven exploration across Central Asia." | "AREMCA explores for critical minerals in Kazakhstan, using its own AI platform built on Soviet-era archives." | CONTENT row "Meta" |
| P1-18 | Funnel heading that tells the story | `#tractionH` | "A disciplined, data-driven funnel." | "How 174 targets became 4 priority sites." (approved figures only) | Replaces approved copy, so it needs an owner yes; CONTENT row "Traction heading"; site test "approved copy" |
| P1-19 | Remove the figures Services repeats | Services rows 02 and 04 | "AI reads ~50M archive pages…" and "19 sites explored and 4 advanced…" | Done together with P1-7's row rewording: drop "~50M" (Platform states 50 million) and "19 … 4" (the funnel states them) | Needs the P1-7 row wording; site test "approved copy" |

---

## Decision B: how the drawings say they are illustrations

**Question:** The About cross-section and the funnel's profiles are drawings, not AREMCA data. How should the page
make that clear to sighted visitors?

- **The conflict.** On 2026-10-27 the owner removed the visible "Illustrative…" captions (D20). Screen-reader users
  still hear "Illustrative geological cross-section…", but sighted users see nothing. `CONTENT.md` says the
  disclosure "must stay while the drawing is shown".
- **What is not touched here.** None of the changes below was made. D20 is an explicit owner instruction, and it
  stays in force until AREMCA answers.
- **Recommendation:** B1, a short visible disclosure.

| ID | What changes | Where | Proposed (B1) | Also changes |
| --- | --- | --- | --- | --- |
| P0-4 | Visible disclosure on both drawings | About: `.geo-meta`, the Night chip that already holds the scale, lower right of the sticky stage. Funnel: a new `<p class="fz-note">` under `.fz-frame` | "Illustration, not survey data." in 13 px Martian Mono, `--paper-2` on the existing Night chip. It sits in the sticky layer, so it is on screen in every frame | `tools/qa/scroll-states.mjs` gains a check that the line is in view in every drawing frame; `geology-check` and `funnel-check` gain contrast and overlap checks; CONTENT rows "About caption" and "Funnel note"; register D20 (reversal) |
| P0-5 | No live measurement on an invented section | `.geo-scale` in `index.html`; `js/geology.js` `place()` (the bar's width and text follow the zoom) | The scale bar becomes the static text "Schematic · not to scale" (B1), or is removed (B2/B3) | Site test "About figures" (expects `['500','01','02','03']`, becomes `['01','02','03']`); `geology-check` scale assertions |
| P1-13 | Caption and map honesty | About step 01 heading; footer `.credit` | "Below the valley" → "Below a valley like this" (B-step01); the credit gains "Relief exaggerated." (register D16) | CONTENT rows "About captions" and "Footer credit"; site test for the About copy |
| P1-12 | The value figure no bigger than its basis | — | **No longer needed.** The owner removed US$100M+ from the funnel and the page on 2026-10-30 | — |

---

## Decision S (structure): recorded, not waiting

**P1-20, section order.** The owner's implementation brief of 2026-10-30 sets the narrative order: activity and
location, how the company explores, how targets are selected, the four sites, capabilities, contact. The page was
reordered to follow it: Hero → About → Platform → Funnel → Licences → Services → Management → Contact. This also
settles register D14(a), which had waited for owner sign-off to move the funnel before the licences. If AREMCA
prefers the plan's own order (Licences straight after the hero), it is a markup move plus the nav-order assertion in
`tests/site.test.mjs`.
