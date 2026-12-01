# AREMCA: issue register

Audit of 2026-11-11, branch `ti-redesign`, commit `7cfea81`, working tree clean. This is an audit only: nothing in the site was changed.
Companion files: [AREMCA-UX-AUDIT.md](AREMCA-UX-AUDIT.md) (findings and scores) and
[AREMCA-IMPROVEMENT-PLAN.md](AREMCA-IMPROVEMENT-PLAN.md) (order of work).

**How to read this register**

- **Severity:** Critical / High / Medium / Low.
- **Priority:** P0 = must fix; P1 = should fix; P2 = polish.
- **Type:** *Measured* means checked by a tool or a script (keyboard order, computed styles, axe, section heights). *Observed*
  means visible in a named screenshot. *Judgement* means a design preference, argued but not provable. Treat
  judgements as recommendations, not defects.
- **Effort:** S is up to half a day, M is up to two days, L is more than two days. These estimates assume this plain
  HTML/CSS/JS codebase.
- **Evidence:** screenshots are in [`screenshots/`](screenshots/). File prefixes: `d` desktop 1440×900, `t` tablet 768×1024,
  `m` phone 390×844, `x` Metal Explorer. Headless Chromium on the real GPU (ANGLE Metal); not a real phone, not Safari.
- **Copy changes:** any rewrite below changes approved copy. Under `studio/input/CONTENT.md`, it needs AREMCA sign-off
  before it ships. Every suggested line uses only facts already approved there.

## Summary

| ID | Priority | Severity | Page · section | Issue | Type | Effort |
| --- | --- | --- | --- | --- | --- | --- |
| A11Y-01 | P0 | Critical | Company · Licences → Contact | Content below the hero is hidden from keyboard and screen-reader users until it is scrolled into view | Measured | S |
| CLR-01 | P0 | Critical | Company · Hero | The first viewport doesn't say what AREMCA is or mention the AI platform, and the headline is grammatically unfinished | Observed | S (copy) |
| CRED-01 | P0 | High | Company · Hero (Descent) | The hero's central proof is a labelled placeholder ("Placeholder sheet, not the Sayak survey"), and the label slides under the header | Observed | S–M |
| IA-01 | P1 | High | Company · Hero + Platform | The archive → satellite → target story is told twice, and the page spends 11.2 of 16.7 screens on pinned scenes | Measured | L |
| CLR-02 | P1 | High | Company · global | Unclear identity: is AREMCA an explorer, a "platform" or a services firm? | Observed | S (copy) |
| FUN-01 | P1 | High | Company · Funnel | 174 → 19 → 4 takes 2.6 pinned screens for three numbers and never shows how sites were chosen | Measured | M |
| IA-02 | P1 | Medium | Company · Services | Section named "Services" lists no services; three of its four claims repeat other sections | Observed | S |
| PLT-01 | P1 | Medium | Company · Platform | The "Drill-ready targets" step is illustrated with an OCR field-extraction table; steps 1 and 3 use the same image | Observed | S |
| LIC-01 | P1 | Medium | Company · Licences | Selecting a licence card flies the map, but on desktop the selected pin lands off screen or under the header | Observed | M |
| LIC-02 | P1 | Medium | Company · Licences | Specimen photos need four "not from this site" disclaimers; decoration that costs trust | Observed | S |
| MOT-01 | P1 | Medium | Company · About, Platform | Text that inks itself word by word delays reading; unreached About words are 3.25:1 | Measured | S |
| TYP-01 | P1 | Medium | Company · all sections | Section titles render at four sizes on one page; seven display sizes in total | Measured | S |
| CON-01 | P1 | Medium | Company · global | Repeated claims: "four sites" 7×, "data-driven" 3×, "50 million pages" 2×, "seven years" 2×, "19 sites" 2× | Measured | S |
| CON-02 | P1 | Medium | Company · Licences, Platform, Services, Team | Unexplained jargon; the definitions are hover-only `abbr` tooltips that touch and keyboard users cannot open | Observed | S |
| VIS-01 | P1 | Medium | Metal Explorer · global | Explorer looks like a separate product: different header, buttons, cards, accent, icons | Observed | M |
| MOT-02 | P1 | Medium | Company · About; Explorer · Hero | Decorative render loops: survey-grid canvas behind About, floating three.js crystals in the Explorer hero | Observed | S |
| MOB-01 | P1 | Medium | Company · phone | 15.8 screens on a phone (hero 4.6); team grid mixes the executive and advisory groups; a name lags its photo; cities and map pin names are hidden | Measured | M (follows IA-01) |
| EXP-03 | P1 | Medium | Metal Explorer · load | A timed 000→100 counter preloader (about 2.6s, not tied to loading) hides the page on every visit | Measured | S |
| CON-04 | P1 | Medium | Company · Services, Management | Claims that need AREMCA's check: "ranks hundreds of targets" vs 174; "Tier-1 potential"; an *Independent* QP under "Executive management" | Observed | S (sign-off) |
| CRED-02 | P1 | Medium | Company · footer | No legal entity, company number or registered office anywhere on the site | Observed | S (needs AREMCA/legal) |
| EXP-01 | P2 | Medium | Metal Explorer · element view | No bridge back to AREMCA: the copper story never mentions that AREMCA explores for copper at Sayak | Observed | S |
| EXP-02 | P2 | Medium | Metal Explorer · header, element view | Header links are 17–22px tall on tablet and phone; a programmatic focus box shows on the element heading; there is no `<main>` landmark | Measured | S |
| NAV-01 | P2 | Low | Company · header | Seven header items, one mislabelled ("Services"); "Metal Explorer" leaves the page without a cue | Judgement | S |
| BTN-01 | P2 | Low | Company · Hero | Two different primary-button colours in the first viewport (navy header CTA, copper hero CTA) | Observed | S |
| LIC-03 | P2 | Low | Company · Licences | Four stacked text layers before the map; the kicker sits under its own heading | Observed | S |
| A11Y-02 | P2 | Low | Company · Hero | The `h1` becomes `visibility:hidden` once the hero is scrolled past (axe `page-has-heading-one`) | Measured | S |
| CON-03 | P2 | Low | Company · Contact | The info row repeats the email (3× in one screen) and gives cities without addresses | Observed | S |
| DEC-01 | P2 | Low | Company · Descent, Platform | Decorative mono garnish: 17 coordinate ticks, the "01 / 03" frame counter, mono indices | Judgement | S |
| MOT-03 | P2 | Low | Company · buttons | Button wipe hover runs 0.7s; Lenis smooth scroll overrides native scroll feel | Judgement | S |
| TEAM-01 | P2 | Low | Company · Management | Lord Richards' role line sits off the row's baseline; the Mark Parker portrait shows halftone noise | Observed | S |
| TYP-02 | P2 | Low | Metal Explorer · global | Six weights (400–800), 9–10px text, and a heading whose two lines have different tracking | Measured | S |
| EXP-04 | P2 | Medium | Metal Explorer · element view | One usage split drawn three ways; red for the #1 producer; globe as the default; a grammar bug in the atom sentence | Observed | S |
| FOOT-01 | P2 | Low | Company · footer | Legal image credits are set as a prominent paragraph block | Judgement | S |
| TYP-03 | P2 | Low | Company · Platform, Services, footer | Single-word last lines ("Russian.", "licences.") and a credits line about 140 characters long (Impeccable overlay) | Measured | S |
| DOC-01 | P2 | Low | Project docs | DESIGN.md and the Impeccable surface brief no longer match the build (pin length, radii, fonts, nav) | Measured | S |

**Keep (verified strengths):** the licences terrain map with named pins (`d13`), the management board (`d18`), the
single-action contact close (`d19`), the phone menu (`m02`; focus moves in, Escape closes it), the reduced-motion and
no-JS tiers (`sheet-desktop-1440-reduced-motion.jpg`), visible 2px focus rings (`d20`), the absence of a preloader (the
hero reads at 0.5s, `d02`), the plain gloss "A licence is government permission to explore an area.", and the Metal
Explorer's periodic table, price story and visible sources (`x03`, `x07`).

---

## P0: must fix

### A11Y-01 · Content below the hero is hidden from keyboard and screen-reader users until scrolled into view

- **Page / section:** Company page. Licences, Services, Management and Contact (the shared reveal system).
- **Evidence (measured):** Chromium, 1440×900, motion on. The Tab order runs: Skip to content → logo → seven
  header items → "See the four sites" → "How we find targets" → "See all four licences" → `<body>` → back to the top.
  The four licence buttons, the six Metal Explorer links, `hq@aremca.net` and Copy email are never reached. At load,
  these blocks compute `visibility:hidden`: Licences 14 of 19, Services 12 of 13, Management 16 of 18, Contact 13 of 14.
  Under `prefers-reduced-motion`, the same Tab sequence reaches all of them.
- **Cause:** `js/main.js:158-163`. `reveal()` runs `gsap.set(els,{autoAlpha:0,y:20})`, and GSAP's `autoAlpha:0`
  sets `visibility:hidden`. Content becomes visible only when a ScrollTrigger fires on scroll.
- **Problem:** a visitor who navigates with the keyboard, or who uses a screen reader without scrolling the page
  visually, cannot reach the licences, the team or the email address, which is the page's one conversion action.
- **Why it hurts:** WCAG 2.1.1 Keyboard and 2.4.3 Focus Order. Hidden content is also removed from the accessibility
  tree, so screen-reader users miss the licences, team and contact entirely. Not tested with a real screen reader;
  the conclusion follows from the computed `visibility`.
- **Fix:** animate `opacity` and `transform` only (replace `autoAlpha` with `opacity`), so content stays focusable and
  readable. Add a `focusin` listener that completes any pending reveal at once. Add a test to `tests/site.test.mjs`
  that tabs from the top and reaches `#mail`.
- **Expected impact:** every visitor can reach every action. This removes the only Critical accessibility defect found.
- **Effort:** S.

### CLR-01 · The first viewport doesn't say what AREMCA is

- **Page / section:** Company page, hero. Evidence: `d01-hero.jpg`, `m01-hero.jpg`, `t01-hero.jpg`.
- **Problem (observed):** in its first viewport, the hero offers:
  - the headline "Unlocking critical mineral security";
  - a much smaller line, "through a data-driven exploration";
  - a bottom-left descriptor, "Four priority sites in Kazakhstan: rare earths, gold, copper and other metals";
  - two buttons;
  - LONDON · ASTANA, at 11px.

  Absent from the first viewport:
  - what kind of company AREMCA is;
  - the AI platform (it is first mentioned at 2.4 screens, and About sits at 5.6 screens);
  - what visitors should expect from the company.

  The headline's last line reads as unfinished. This was already logged as R1 in `studio/input/CONTENT.md`. The deck's
  sentence continues "…exploration platform in high-potential geographies."
- **Why it hurts:** the five-second test fails on three of six questions (see the audit, §2). An investor's first
  question, "what do you do and how?", is answered only after more than 5 screens of scroll. The hero is visually
  impressive, but its message is generic: a mission phrase over a lake photograph that any outdoor or energy brand
  could use.
- **Fix:** keep the photograph and the layout. Change the words so the first viewport answers *what*, *where*
  and *how*. A draft built only from approved facts (needs AREMCA sign-off):
  - **H1:** "Mineral exploration in Kazakhstan, led by our own AI."
  - **Sub-line:** "Our platform reads 50 million pages of Soviet-era geological archives alongside modern satellite
    data to find drill-ready targets. Four priority sites today: rare earths, gold, copper and other metals."

  Alternatively, finish the approved sentence (R1): "Unlocking critical mineral security through a data-driven
  exploration platform in high-potential geographies." This is grammatical, but still abstract. Set the whole
  sentence at one size rather than splitting it 96px/26px.
- **Expected impact:** five of six five-second-test questions answered without scrolling.
- **Effort:** S (copy and one CSS rule), plus AREMCA sign-off.

### CRED-01 · The hero's main proof is a placeholder, and its label slides under the header

- **Page / section:** Company page, hero sequence ("The Descent"). Evidence: `d03-descent-placeholder-sheet.jpg`,
  `d04-descent-end-tag-under-header.jpg`.
- **Problem (observed):** the Soviet survey sheet that opens the story is not the Sayak sheet. It is tagged
  "Placeholder sheet, not the Sayak survey" (awaiting AREMCA, per `studio/STATE.md`). At the end of the sequence, the
  tag sits partly under the header capsule (`d04`: "…heet, not the Sayak survey"). The copper "target zone" is traced
  from that placeholder, not from Sayak data.
- **Why it hurts:** the first thing an investor or a geologist scrolls into is an honestly labelled stand-in, and
  the honesty reads as "not real yet". For a geologist, an outline traced from a different sheet and labelled
  "Sayak · Skarn Au–Cu–Mo · Target zone" invites exactly the question the site cannot answer.
- **Fix:** either obtain the real Sayak sheet (the existing open item) or take the sheet out of the hero until it
  arrives. The Sentinel-2 image is real and can carry the satellite step alone. In both cases, keep the tag clear of
  the header: start it below the capsule's 80px band, or move it into the caption band.
- **Expected impact:** removes the single most credibility-damaging element on the page.
- **Effort:** S to remove the sheet; M to integrate the real sheet when it arrives (`tools/make-sayak.py`).

---

## P1: should fix

### IA-01 · One story told twice, through 11 screens of pinned scenes

- **Page / section:** Company page. Hero ("The Descent") and Platform. Evidence: `sheet-desktop-1440.jpg`,
  `sheet-phone-390.jpg`, `d03`, `d07`, `d08`.
- **Problem (measured):** section heights at 1440×900:

  | Section | Screens | Words | Words per screen |
  | --- | --- | --- | --- |
  | Hero | 5.6 | 71 | 13 |
  | About | 0.67 | 27 | 40 |
  | Platform | 3.0 | 60 | 20 |
  | Funnel | 2.6 | 22 | 8 |
  | Licences | 1.5 | 96 | 63 |
  | Services | 1.15 | 75 | 65 |
  | Management | 1.2 | 77 | 65 |
  | Contact | 1.0 | 102 | 102 |

  The page is 16.7 screens for 530 words, and three pinned scenes take 11.2 of those screens (67%). The phone is
  15.8 screens; its hero alone is 4.6.

  The hero's captions tell the platform story: archive ("Mapped by Soviet geologists"), satellite ("Sentinel-2…"),
  combined reading leading to a target ("Same ground, read again…", "Target zone"). Platform then tells it again:
  Read → Combine → Choose.
- **Why it hurts:** the visitor scrolls about 5 screens of nearly identical satellite imagery (`sheet-desktop-1440.jpg`,
  frames 03–07) before learning what AREMCA does, then meets the same three steps again. Minimalism here is spent
  on the surface (clean type, few colours), while the structure is the opposite: a lot of scrolling for a small
  amount of information.
- **Fix:**
  - The hero becomes one viewport: photograph, headline, sub-line and actions, with no pin.
  - The archive, Sentinel-2 and target images move into Platform as the illustrations of its three steps, which
    makes PLT-01 disappear.
  - Platform uses the three-across row that the reduced-motion tier already renders well
    (`d22-reduced-motion-platform-row.jpg`): 1 screen instead of 3.
  - If a moment of motion is wanted, make it a short archive-to-satellite comparison inside step 2 that the visitor
    controls (a drag or a toggle), not a scroll pin.
- **Expected impact:** about 16.7 → 9 screens at 1440 (estimate). The AI platform is explained within the first two
  screens, and the story is told once.
- **Effort:** L. It touches `index.html`, `css/style.css`, `js/archives.js` and `js/steps.js`, plus tests
  (`tools/qa/hero-ridge.mjs` and the site tests assert today's hero). The Descent was approved by the owner on
  2026-11-05, so this is the owner's decision.

### CLR-02 · Unclear identity: explorer, platform or services firm?

- **Page / section:** Company page, global. Evidence: `d16-services.jpg`, `d19-contact.jpg`, the meta description.
- **Problem (observed):** the page calls AREMCA:
  - "a critical minerals platform" (meta description, and the Contact info row "Critical minerals platform");
  - an explorer with licences (hero, funnel, licences);
  - a provider of "Services" (header item and section). That section's heading is "Everything exploration needs, in
    one platform."
- **Why it hurts:** an investor needs to know the business model: does AREMCA hold and develop licences, or sell
  software and services to other explorers? The page implies both and states neither. A generalist reader will not
  resolve it.
- **Fix:** pick one framing and use it everywhere. Approved facts support "an exploration company with its own AI
  platform". Remove "Services" as a label (see IA-02), and change the Contact descriptor to match (needs sign-off).
- **Expected impact:** a single, repeatable answer to "what is AREMCA?".
- **Effort:** S (copy), plus sign-off.

### FUN-01 · The 174 → 19 → 4 funnel is slow and shows numbers but not selection

- **Page / section:** Company page, Funnel. Evidence: `d09-funnel-174.jpg`, `d10-funnel-19.jpg`, `d11-funnel-4.jpg`,
  `m04-funnel.jpg`, `t02-funnel.jpg`.
- **What works:**
  - The idea is honest: one dot per target, with a key ("Each dot is one target").
  - The final state (`d11`), with four copper pins named, is clear.
  - The figures are approved and are the page's strongest traction proof.
- **Problem (measured and observed):**
  - The section is pinned for 2.6 screens and delivers 22 words, about 8 per screen.
  - On arrival (`d09`), the field is a uniform grid of identical dots with "174" in the lower left. The narrowing
    becomes clear only at the last stage.
  - Dot positions are arbitrary, so the four "lifted" sites sit in an even row that doesn't match their map positions
    one section later.
  - Nothing says *how* 19 became 4. The stage names were removed on 2026-10-30. The heading "A disciplined,
    data-driven funnel." asserts discipline instead of showing it.
  - On tablet (`t02`) the stage is mostly empty dark space.
- **Why it hurts:** it takes time without adding understanding. A static diagram would communicate the same thing in
  one glance.
- **Fix:** replace the pin with one static or one-shot (≤1.2s, on entry) composition. Three numbers in a row with
  arrows (174 targets surveyed → 19 sites explored → 4 priority sites), each with one line on what happened at that
  stage (the criteria need AREMCA's wording). Keep the dot field as a single still if wanted. Then let the four
  sites hand over straight to the map (the next section). Headline from approved figures: "From 174 targets to four
  priority sites."
- **Expected impact:** −1.6 screens, and the selection story reads in about 3 seconds.
- **Effort:** M (`js/funnel.js`, CSS, `tools/qa/funnel-check.mjs`).

### IA-02 · "Services" lists no services and repeats other sections

- **Page / section:** Company page, Services. Evidence: `d16-services.jpg`, `t03-services.jpg`.
- **Problem (observed):** the four items are strengths, not services:
  - Vast Resources;
  - Data-Driven Targeting;
  - Local Relationships;
  - Exploration Expertise.

  Three repeat earlier sections: ~50M pages (Platform), seven years (About), and 19 sites with 4 advanced (Funnel).
  The headings are Title Case, while every other heading on the page is sentence case. The heading "Everything
  exploration needs, in one platform." is a generic claim. On desktop, the sticky heading leaves a tall empty left
  column.
- **Fix:** delete the section. Fold its two unique claims into About as two short proof lines: "<1% of manual time"
  (Service 2) and "trust at every level of government, and a proven route to new licences" (Service 3). Remove
  "Services" from the header.
- **Expected impact:** −1.15 screens, one fewer header item, and no repetition.
- **Effort:** S (needs sign-off for the regrouped copy).

### PLT-01 · The Platform pictures don't match their steps

- **Page / section:** Company page, Platform. Evidence: `d07-platform-step1.jpg`, `d08-platform-step3-ui.jpg`.
- **Problem (observed):** step 03, "Choose · Drill-ready targets · Economically ranked, auditable reports…", shows
  a field-extraction table from an archive index page. It has rows such as `page_number`, `handwritten_note`
  and `derived:archive_organisation`, and chips that read "No fabrication — page left null". That is the *output of
  step 01* (reading a page), not a target. Steps 01 and 03 crop the same source file
  (`platform-interface-1874.webp`). While the sticky panel switches pictures, a 10–16px strip of the neighbouring
  picture shows along its top edge (`d07`, `d08`).
- **Why it hurts:** the visual promise ("drill-ready targets") and the picture disagree. The internal-tool vocabulary
  ("page left null") is meaningless to an investor, and it makes the AI read as OCR.
- **Fix:** step 01 keeps the archive page. Step 02 keeps the magnetics, or uses the Sentinel-2 image. Step 03 shows a
  target: the copper outline on Sentinel-2 that today sits in the hero, or the licences map. If the field table stays,
  it belongs to step 01 with a plain caption ("Each field read from the page carries a confidence score; nothing is
  guessed.").
- **Expected impact:** the platform's three steps become self-evident.
- **Effort:** S (asset swap and alt text).

### LIC-01 · The licence-card click lands off screen on desktop

- **Page / section:** Company page, Licences. Evidence: `d14-licence-click-pin-offscreen.jpg` (versus `d15`).
- **Problem (observed):** with the cards in view at 1440×900, clicking "Kyzylsay" flies the map, but the pin ends up
  above the viewport. Only a copper leader line runs up under the header. The visitor sees a card turn copper and
  must scroll up to see what happened.
- **Fix:** on desktop, keep the map in view while the cards are used. Either make the map sticky with the cards
  beside it, or scroll the map into view on selection (`scrollIntoView({block:'start'})`, adjusted for the header).
  Ensure that the flown-to pin sits below the 80px header band.
- **Expected impact:** clicks produce visible feedback where the visitor is looking.
- **Effort:** M (`js/licences.js` and CSS; re-run `tools/qa/map-check.mjs`).

### LIC-02 · The specimen photographs cost more trust than they add

- **Page / section:** Company page, Licences cards. Evidence: `d13-licences-map-rest.jpg`, `m05-licences.jpg`.
- **Problem (observed):** each card carries a cut-out mineral photograph and a disclaimer: "Native copper · reference
  specimen, not from Sayak" (×4). Four disclaimers in a row tell the reader four times that these are not AREMCA's
  stones.
- **Fix:** remove the specimens and their captions, and remove the GeoDIL credit line with them. The metal names
  already say what each site holds. The cards shrink by about a third.
- **Expected impact:** less noise, shorter cards on phones, and no repeated "not ours".
- **Effort:** S.

### MOT-01 · Text that writes itself delays reading

- **Page / section:** Company page. Affected:
  - About: the statement inks word by word on scroll; unreached words are Ink 4 (#858fa3, 3.25:1).
  - Platform: step text inks word by word from Ink 3 (`js/steps.js`).

  The hero captions don't write themselves: each fades and rises in its own slice of the scroll (`js/archives.js`),
  so reading still waits on scroll position (covered by IA-01). "Let's talk." rises line by line like the other
  titles. *Corrected on 2026-11-11: an earlier draft of this entry said those two were letter-by-letter.*

  Evidence: `d05-about.jpg` (the last line still grey), `m03-about.jpg` (half the statement grey on a phone).
- **Problem (measured):** the core message sits at 3.25:1 until the reader scrolls far enough. DESIGN.md itself
  flags this as below its own 7:1 rule for unreached text ("the owner decides which stands").
- **Why it hurts:** the effect makes the visitor wait for words they could already be reading. That suits a design
  studio showing craft (Trionn uses it), but not an investor page.
- **Fix:** show the About statement and the Platform step text fully inked, with no grey state.
- **Expected impact:** the About statement is readable on arrival; about 3 KB less JS logic.
- **Effort:** S.

### TYP-01 · Section titles at four sizes, seven display sizes in total

- **Page / section:** Company page. Evidence: computed styles at 1440 (`scratchpad` typography inventory).
- **Problem (measured):** `h2` renders at:

  | Size | Where |
  | --- | --- |
  | 80.6px | Platform, Licences, Management |
  | 70.6px | Funnel (`.fz-on .fz-ui .h2`) |
  | 63.4px | Services (`.services .h2`) |
  | 24.5px | About; "What AREMCA does" is an `h2` styled as a small label (`.about .h2`) |

  The other display sizes:

  | Size | Element |
  | --- | --- |
  | 138px | "Let's talk." |
  | 96px | Hero |
  | 56px | About statement, hero captions |
  | 44.6px | Platform step titles |

  That makes seven display sizes. The hero sets one sentence at 96px and 26px.
- **Why it hurts:** the eye reads size as importance. Uneven title sizes make sections feel individually tuned rather
  than one system. Terminal Industries, for comparison, holds every section title at one size.
- **Fix:** a four-step display scale:
  - hero: 96px;
  - section title: one size, about 72px;
  - statement or lead: about 48px;
  - title: about 32–40px.

  Give "What AREMCA does" a real role: delete it (the statement is self-explanatory), or make it the section title.
  Set the hero sentence at one size.
- **Expected impact:** visible rhythm; the page reads as one designed system.
- **Effort:** S (CSS tokens).

### CON-01 · The same claims repeat

- **Page / section:** Company page, global.
- **Problem (measured from `index.html`):**
  - "Four priority sites": hero descriptor, hero button, hero link ("See all four licences"), funnel stage and names,
    licences heading, and Services ("4 advanced").
  - "Data-driven": hero, funnel heading, and the Service 2 title.
  - "~50M / 50 million pages": Platform and Services.
  - "Seven years": About and Services.
  - "19 sites explored": Funnel and Services.
- **Fix:** say each fact once, in the section that proves it. Most of this disappears with IA-01, IA-02 and FUN-01.
- **Effort:** S (follows the structural changes).

### CON-02 · Jargon with hover-only definitions

- **Page / section:** Company page. Licences ("Skarn Au–Cu–Mo", "Zr–Nb–Mo & HREE, alkaline granite", "nepheline
  syenite"), Platform ("JORC, NI 43-101 and KAZ RC"), Services ("Tier-1", "REE"), Management ("MIMMM", "QP",
  "Competent Person"). Evidence: `d13`, `d08`, `d16`, `d18`.
- **Problem (observed):** the definitions live in `<abbr title>`. Touch devices and keyboard users cannot open
  those tooltips, and the dotted copper underlines draw the eye *to* the jargon.
- **Fix:**
  - Keep the approved descriptors (CONTENT.md requires them verbatim) as a quiet second line for geologists.
  - Lead every card with the plain metal names, which already exist.
  - Replace `abbr` tooltips with short inline glosses where a term must appear, e.g. "reported to the JORC, NI 43-101
    and KAZ RC standards that investors and regulators use".
  - Drop "Tier-1" or explain it.
- **Effort:** S (needs sign-off for glosses).

### VIS-01 · Metal Explorer looks like a different product

- **Page / section:** Metal Explorer, global. Evidence: `x01-explorer-landing.jpg`, `x04-explorer-copper-meet.jpg`,
  compared with `d01`, `d19`.
- **Problem (observed):**

  | Element | Company page | Metal Explorer |
  | --- | --- | --- |
  | Header | Floating 1040px glass capsule | Full-width chalk bar |
  | Buttons | 6px radius, navy or copper wipe | Square white blocks |
  | Cards | Hairlines, a few 18px panels | Square bordered cards and near-black panels |
  | Selection accent | Copper | Bright blue |
  | Ranking colours | — | Red, orange, yellow and green bars |
  | Icons | None | Line icons on the eight step tabs |
  | Footer | Night | White |
  | Hero | Photograph | Floating 3D crystals and a glowing Bohr atom |
- **Why it hurts:** PRODUCT.md principle 3 is "One AREMCA. The Explorer is part of the AREMCA site, not a separate
  product." Visitors who follow the "Metal Explorer" link land somewhere that feels like another company's tool.
- **Fix:**
  - Reuse the company page's capsule header (with a "Back to AREMCA" item), button classes, radii and copper selection
    state.
  - Keep data colours for data only (element families, charts).
  - Make the supply ranking single-hue, so that #1 isn't red.
  - Remove the crystals (MOT-02).
- **Expected impact:** one brand across both pages.
- **Effort:** M (the Explorer's "Survey Lines skin" block).

### MOT-02 · Decorative render loops

- **Page / section:**
  - Company page, About: the survey-grid canvas, with stations, Lissajous "anomalies" and flight lines, at up to 30fps
    behind the statement.
  - Metal Explorer hero: floating three.js crystals, loaded from cdn.jsdelivr.net.

  Evidence: `d05-about.jpg`, `x01-explorer-landing.jpg`.
- **Problem (judgement, supported by source):** neither conveys information. The grid depicts a survey that isn't
  AREMCA's. The crystals are a generic "3D shapes floating" trope, and they add a third-party request and GPU work.
- **Fix:** remove both. A still survey grid is acceptable if a texture is wanted behind About.
- **Effort:** S.

### MOB-01 · Phone experience inherits the length and adds two layout slips

- **Page / section:** Company page on phones. Evidence: `sheet-phone-390.jpg`, `m06-management-name-missing.jpg`,
  `m04-funnel.jpg`.
- **Problem:**
  - Measured: 15.8 screens in all, of which the hero is 4.6 and the funnel 2.5.
  - Observed: the team grid puts Mark Parker (executive) and Lord Richards (advisory) in the same row, with the
    "Advisory board" label floating above the right cell only.
  - Observed: at one scroll position the advisory portrait shows with its role but no name, because the name's
    reveal lags (`m06`).
- **What works:** no horizontal overflow, no tap target under 24px, and a well-built menu (`m02`).
- **Also observed:**
  - LONDON · ASTANA is hidden on phones (`css/style.css:765`, `.hero-cities{display:none}`), so a phone visitor never
    sees the two offices in the first viewport.
  - The phone map shows four copper pins with no names (`m05`); the names appear only in the cards below.
- **Fix:**
  - IA-01 and FUN-01 remove most of the length.
  - Give the advisory board its own row. With A11Y-01's fix (opacity only, earlier trigger), the name never lags its
    photo.
  - Show "London · Astana" under the descriptor on phones.
  - Label the pins on the phone map, or number them to match the cards.
- **Effort:** M (mostly from IA-01).

### EXP-03 · Metal Explorer opens behind a timed preloader

- **Page / section:** Metal Explorer, page load. Source: `metal-explorer/index.html:1393` (markup) and `:2925` (script).
- **Problem (measured from source):** a full-screen counter runs from 000 to 100 over 1.4s, waits 0.18s and fades over
  1s. It shows "LONDON · ASTANA" and is driven by a timer, not by loading progress. It is skipped under reduced
  motion. Every visit from the company page's "Metal Explorer" link waits about 2.6s.
- **Why it hurts:** it is a fake progress bar, which DESIGN.md's Don'ts ruled out site-wide on 2026-11-05 ("Add a
  preloader… removed"). It delays the moment of highest curiosity.
- **Fix:** delete the preloader markup, script and styles.
- **Effort:** S.

### CON-04 · Claims to check with AREMCA

- **Page / section:** Company page, Services and Management. Evidence: `d16-services.jpg`, `d18-management.jpg`.
- **Problem (observed):**
  - Service 2 says the AI "ranks hundreds of targets", while the funnel says 174 targets were surveyed. Both are
    approved copy, and they don't obviously agree.
  - "Tier-1 potential" is a strong, unsupported term at exploration stage.
  - Mark Parker, "Independent Qualified Person (QP)", is listed under "Executive management". The heading contradicts
    his independence, which is the point of the role for investors. His bio also says "Competent Person" (the JORC
    term), so readers meet both terms for one role.
- **Fix:** ask AREMCA to confirm "hundreds" or align it with 174, and to keep or drop "Tier-1". Retitle the group
  "Management and qualified person", or give the QP a separate label.
- **Effort:** S (sign-off).

### CRED-02 · No legal entity or registered details

- **Page / section:** Company page, footer. Evidence: `d19-contact.jpg`.
- **Problem (observed):** the footer shows "© 2026 AREMCA" and the email. There is no registered company name, number
  or registered office. `studio/input/CONTENT.md` R9 records that the legal entity is unresolved (an LEL company, or a
  subsidiary of Anglo REM Exploration Mining Ltd).
- **Why it hurts:** investors look for the entity before anything else. UK-registered companies are generally
  expected to show these details on their website. That is a legal point, not a design one, so confirm it with
  AREMCA's adviser.
- **Fix:** once AREMCA confirms the entity, add one footer line with the registered name, number and office.
- **Effort:** S (content from AREMCA).

---

## P2: polish

### EXP-01 · The Explorer never connects back to AREMCA's work
Evidence: `x04`, `x06-explorer-copper-supply.jpg`. The copper story's supply chart lists Chile, Australia, Peru and
others, with no mention of Kazakhstan or of AREMCA's copper interest at Sayak (an approved fact). **Fix:** on the
element pages for the licences' metals (Au, Cu, Mo, Zr, Nb, Be and the heavy rare earths), add one line with a link,
such as "AREMCA explores for copper at Sayak, Kazakhstan → see the site" (`../index.html#licences`). **Effort:** S.

### EXP-02 · Explorer touch targets, focus box and landmarks
- **Touch targets (measured):** at 768px, the header links "Highlights", "Periodic table" and "← AREMCA home" are 17px
  tall. At 390px, "AREMCA home" is 22px, "Open copper history" 22px and "Live price" 20px. 147 of 163 targets at
  768px are under 44px.
- **Focus box (observed, `x04`, `x10`):** opening an element from a link moves focus to its heading, which then shows
  a large blue rectangle to mouse users.
- **Landmarks (measured, axe):** `landmark-one-main` and `region` (6 nodes).

**Fix:**
- Pad the header links to at least 44px.
- Apply `:focus-visible` styling, so programmatic focus shows no ring to mouse users.
- Wrap the content in `<main>`.

**Effort:** S.

### NAV-01 · Header items
There are six links plus Contact us, one more than the five-item guideline. "Services" goes away with IA-02.
"Metal Explorer" opens a different page with no cue. Consider a small "↗" or a short description in the phone
menu, such as "Metal Explorer: an element guide". **Effort:** S. *Judgement.*

### BTN-01 · Two primary-button colours in the first viewport
`d01`: the header's "Contact us" is navy, while the hero's "See the four sites" is copper on a navy chip. Both read as
primary. **Fix:** one primary per viewport. Make the hero's primary navy-on-light like the header, or make the header
CTA quiet (ghost) while the hero is on screen. **Effort:** S.

### LIC-03 · Licences header stack
`d12`, top to bottom:
- the heading "Four priority sites in Kazakhstan.";
- the gloss "A licence is government permission…";
- the kicker "AREMCA ACTIVE LICENCES", placed *under* the heading;
- then, at the map, "APPROXIMATE LOCATIONS".

**Fix:** heading and gloss only. Fold "approximate locations" into the gloss: "A licence is government permission to
explore an area. Locations are approximate." **Effort:** S.

### A11Y-02 · `h1` hidden after the hero
Measured: `.hero-h` computes `visibility:hidden` once scrolled past, and axe reports `page-has-heading-one` at the
foot of the page. **Fix:** fade with opacity only. Resolved by IA-01 if the hero no longer pins. **Effort:** S.

### CON-03 · Contact info row
`d19`: the email appears as the button, in Copy email and again in the info row. "London / United Kingdom" and
"Astana / Kazakhstan" carry no address. **Fix:** remove the info row, or reduce it to one line, "London · Astana". The
email button already does the job. **Effort:** S.

### DEC-01 · Decorative mono garnish
There are 17 coordinate ticks around the Descent frame (aria-hidden), plus the "01 / 03" frame counter and the
mono "01 02 03" indices in Platform. These are cartographic and terminal flourishes. **Fix:** remove them with
IA-01. Keep mono for real data only. *Judgement.*

### MOT-03 · Hover and scroll feel
The wipe hover takes 0.7s (expo-out) on every button; 0.3–0.4s feels responsive. Lenis smooth scroll (lerp 0.1)
replaces native scrolling physics; once the pins are gone it buys little. Consider removing it and keeping native
scrolling. *Judgement.*

### TEAM-01 · Management details
- `d18`: "Field Marshal Lord Richards" wraps to two lines, so his role sits 3px off the row's role baseline and the
  bio rule shifts.
- The Mark Parker portrait shows halftone noise (already logged as D1).

**Fix:** reserve two lines for names in that row. Replace the portrait when a clean original arrives.

### TYP-02 · Explorer typography
Measured on `metal-explorer/index.html` at 1440:
- weights 400, 450, 500, 600, 700 and 800;
- 9px and 10px text (lanthanide ranges, the "Name" key);
- 237 atomic-number and mass labels at 11px;
- "Elements shaping" at −1.47px tracking, while its second line "our future" is at normal tracking.

**Fix:** align with the company scale (400/500/600; nothing under 12px except the periodic-table cells), and give
both heading lines the same tracking.

### EXP-04 · Explorer data views and copy

These were observed in the copper journey.
- **The same split, three times:** "Where it's used" draws one five-value split (42 / 23 / 18 / 10 / 7%) as a waffle, a
  donut and a bar list (`x11-explorer-copper-usage-three-charts.jpg`).
- **Ranking colours:** the supply ranking colours #1 red, #2 orange and #3 yellow (`x06`). Red reads as "bad".
- **Globe default:** the supply view defaults to a WebGL globe whose bars sit partly behind the sphere (`x06`).
- **Grammar bug:** the atom sentence's template renders "The **1 outer electron** (the coloured dots) **do** the
  chemistry: **they** decide…" (`x05`; source line 1964 pluralises only the noun).

**Fix:** keep the bar list only, make the ranking single-hue, default to the flat map, and fix the verb and pronoun
agreement for counts of 1. **Effort:** S.

### TYP-03 · Single-word last lines and an over-long credits line
The Impeccable in-page overlay found:
- "Russian." alone on the fourth line of Platform step 01;
- "licences." alone on the last line of Service 3;
- the Copernicus credit running about 140 characters per line at 12px (745px wide).

**Fix:**
- `text-wrap: pretty` on body paragraphs (the headings already use `balance`).
- Cap the credits at about 75 characters (`max-width: 60ch`).

**Effort:** S.

### DOC-01 · Design docs out of date
The docs no longer match the build:
- DESIGN.md describes a 300vh hero pin; the CSS is `100svh + 460svh` (`css/style.css:247`).
- DESIGN.md gives the panel radius as 18px; the code uses 12px and 20px.
- `.impeccable/surfaces/index-html.md` still names Geologica, the globe, "no cards" and seven nav links.

Stale docs will mislead the next redesign. **Fix:** update both after the structural changes. **Effort:** S.

### FOOT-01 · Credits block
The Copernicus licence text is a four-line paragraph in the footer (`d19`). It must stay visible, but it can be set
smaller, under a single "Image credits" line. *Judgement.*
