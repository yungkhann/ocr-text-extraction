# Terminal Industries study → AREMCA "Descent" redesign

**Status:** built, 2026-11-05. The owner approved T-1 to T-5. What was implemented, the deviations from this plan and
why, the limitations and the test results are in [07-build-report.md](07-build-report.md). Nothing is committed, pushed or
deployed.

## Read in this order

| File | What it answers |
| --- | --- |
| [01-reference-analysis.md](01-reference-analysis.md) | How terminal-industries.com is built and why it feels polished: stack, grid, type, colour, motion system and every section on desktop and phone, with its weaknesses |
| [02-patterns-and-translation.md](02-patterns-and-translation.md) | 22 patterns, each marked adopt, adapt or reject, with its AREMCA form; what today's page loses; the originality guard |
| [03-redesign-concept.md](03-redesign-concept.md) | The redesign: tokens, signature, page rhythm, and each section's look, behaviour, phone, reduced-motion and gain |
| [04-implementation-plan.md](04-implementation-plan.md) | Files, ten phases with code sketches, load order, budgets, accessibility, intended test changes and risks |
| [05-prompts.md](05-prompts.md) | Copy-ready build prompts: a master prompt and one per phase, each with acceptance criteria and a check |
| [06-final-experience.md](06-final-experience.md) | The finished page as a visitor lives it, on desktop, phone and reduced motion, plus success measures |
| [07-build-report.md](07-build-report.md) | The build: what shipped, how it behaves, deviations and why, limitations, missing assets and testing results |
| `captures/` | Contact sheets of the reference (desktop, phone, menu, reduced motion) and today's AREMCA page. Internal reference only, not for publication |

## The redesign in five lines

1. **The Descent:** the hero and the About archive sequence become one pinned scene. The headline sinks behind the
   ridge, the Soviet sheet lifts out of the land, the satellite sweeps over it, and the target is traced at Sayak.
2. **Horizon edges:** every night/light boundary is cut along a real Copernicus DEM transect of Sayak.
3. **One system:**
   - Inter Tight 400 with Martian Mono, and copper as the single moving accent;
   - wipe buttons and a floating glass capsule header;
   - a write-head text reveal, readable before it fills.
4. **Explain by sequence:** the Platform becomes sticky steps with a tracking copper tick, Services become four
   expanding columns, and About gets a survey-grid canvas.
5. **Less:**
   - the preloader, dust, arcs, marquee, pointer ring and magnetic buttons go;
   - about 14.6 screens instead of 16.5;
   - no new words, facts or libraries.

## Owner decisions (defaults in brackets)

| # | Decision | Default |
| --- | --- | --- |
| T-1 | Merge the archive sequence into the hero | Yes |
| T-2 | Drop Geologica | Yes |
| T-3 | Remove the Trionn-pass extras | Yes |
| T-4 | DEM horizon edges | Yes |
| T-5 | Wordless scroll cue | Yes |

Details are in 03 §9.

## Evidence limits

- **Browsers:** captures are headless Chromium at 1440×900 and 390×844, with trackers blocked and the GPU off. Real
  Safari and iOS were not observed.
- **Labels:** in 01, measured values are labelled as observed in the DOM or computed styles. Anything inferred from
  bundled code is labelled as such.
- **Sources:** credits are from [DesignRush](https://www.designrush.com/best-designs/websites/terminal-industries-website-design)
  (Propagande) and the [Webby Awards](https://winners.webbyawards.com/2026/websites-and-mobile-sites/features-design/best-user-experience/372393/terminal-industries)
  (2026, Best User Experience nominee). The footer credits REJOUICE.
