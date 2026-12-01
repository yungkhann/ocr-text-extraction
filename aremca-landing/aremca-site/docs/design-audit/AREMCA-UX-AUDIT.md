# AREMCA: website minimalism and UX audit

Method: dual-agent (A: a525e55740b6e61fa · B: a8aa44ebea0931aeb), plus my own browser measurements and inspection.

| | |
| --- | --- |
| Date | 2026-11-11 |
| Build | branch `ti-redesign`, commit `7cfea81`, working tree clean |
| Pages | Company page `index.html` (Persuade) and Metal Explorer `metal-explorer/index.html` (Read and Operate) |
| Viewports | 1440×900 desktop, 768×1024 tablet, 390×844 phone; motion on and `prefers-reduced-motion` |
| Browser | Headless Chromium (Playwright 1.61.1) on the real GPU (ANGLE Metal, Apple M4 Pro); axe-core 4.11.4 |
| Status | **Audit only.** No production file was changed. Nothing was committed, pushed or deployed |

Companion files:
- [AREMCA-ISSUES.md](AREMCA-ISSUES.md): every finding with its evidence, severity, fix and effort.
- [AREMCA-IMPROVEMENT-PLAN.md](AREMCA-IMPROVEMENT-PLAN.md): quick wins, the decisions needed from AREMCA, the structural changes and the order of work.
- [`screenshots/`](screenshots/): 49 captures. Prefixes: `d` desktop, `t` tablet, `m` phone, `x` Metal Explorer, `sheet-` full-scroll contact sheets.

---

## 1. Executive summary

**Verdict: the site is well made, but it is not minimal and it is hard to understand quickly.** Each screen is
clean: one typeface, a restrained palette, generous space, honest labels, and a real map with real people. The
problems are in the structure, the first viewport and one serious accessibility defect.

- **The page explains itself late.** The first viewport doesn't say what AREMCA is or mention its AI platform. The
  clearest sentence on the site ("AREMCA pairs a proprietary AI platform…") arrives after 5.6 screens of scrolling
  (4.6 on a phone).
- **The page is long for what it says.** It is 16.7 screens at 1440×900 for 530 words. Three pinned scroll scenes
  take 11.2 of those screens (67%). The archive → satellite → target story is told twice: once in the hero, once in
  Platform. The 174 → 19 → 4 funnel spends 2.6 screens on three numbers.
- **Keyboard and screen-reader users can't reach most of the page (Critical).** The scroll reveals set
  `visibility:hidden`. With motion on, Tab skips from the third link on the page straight back to the top, past the
  licences, the team and the email address.
- **The hero's main "proof" isn't real yet.** It is an honestly labelled placeholder survey sheet, with a "target zone"
  traced from the wrong sheet.
- **Metal Explorer looks like another company's product.** It has a different header, buttons, accent colour,
  panels and icons, plus a fake preloader and decorative 3D crystals.

**The good news is that most of the fix is removal.** Cutting the pins, the duplicate story, the Services section,
the decorative loops and the text-writing effects would shorten the page to about 9 screens. It would also answer
the visitor's first questions on arrival and make the page reachable by every visitor, without adding new design
work. Keep the licences map, the management board, the contact close and the reduced-motion tier: they already show
what the simpler site looks like.

### The five changes that matter most

1. **Fix the reveal system** so nothing is ever `visibility:hidden` (A11Y-01; small change, Critical).
2. **Rewrite the first viewport** to say what AREMCA is, where it works and what its AI does (CLR-01; needs AREMCA
   sign-off).
3. **Remove the placeholder sheet** and the target traced from it until the real Sayak sheet arrives (CRED-01).
4. **Make the hero one screen and tell the platform story once,** in Platform, as a three-step row (IA-01, PLT-01).
5. **Replace the pinned funnel** with a static 174 → 19 → 4 row that hands over to the map, and fold Services into
   About (FUN-01, IA-02).

---

## 2. Scores

Scores are out of 100. They are expert judgements anchored to the measurements cited, not survey results. No real
users were tested.

| Area | Score | Why | What blocks 90+ |
| --- | --- | --- | --- |
| **Minimalism** | **52** | Each screen is clean and restrained, but the page is 16.7 screens for 530 words (about 32 words per screen). The same story is told twice, Services repeats other sections, and the survey grid, specimen photos, coordinate ticks and frame counter decorate without informing. | Halve the length; one telling of each fact; no decoration that needs a disclaimer. |
| **First-impression clarity** | **50** | Five-second test: 3 of 6 questions answered in the first viewport (§3). No "AI", "platform" or "company" in view; the headline is grammatically unfinished (R1). | A first viewport that answers *what*, *where* and *how* in one sentence plus a sub-line. |
| **User-friendliness** | **56** | Pinned scenes hold the visitor with no sign of how long they last. Card clicks fly the map off screen. Hover-only definitions. Copy email has a good fallback. | No scroll pins; visible feedback where the visitor is looking; plain-language definitions inline. |
| **Visual hierarchy** | **66** | Strong hero, a clear map, clear people. But section titles come in four sizes, the About title is a 24px label beside a 56px statement, and the licences kicker sits under its own heading. | One title size, one statement size, labels above headings. |
| **Typography** | **68** | One family (Inter Tight) with a mono for data. Confident display setting, good line lengths in body copy. But there are 32 distinct styles on desktop, seven display sizes, grey "unreached" text at 3.25:1 and two one-word last lines. The serif wordmark has no relation to the type. | A four-step display scale, about 10 styles, no grey text states. |
| **Navigation** | **66** | Floating capsule header, current-section dot, a good phone menu with focus management. But there are seven items, "Services" is mislabelled, "Metal Explorer" leaves the page without a cue, and on phones Contact sits only in the menu. | Five clear links and one action; a cue for the other page. |
| **Content clarity** | **55** | Claims are honest and sourced. But AREMCA is called an explorer, a platform and a services firm. "Four sites" appears 7 times. Some numbers disagree ("hundreds of targets" vs 174). Jargon (skarn, HREE, nepheline syenite, QP) is unexplained on touch. | One identity line; each fact said once; plain words first, specialist terms second. |
| **Animation quality** | **58** | The craft is high: smooth, GPU-friendly, well-tiered for reduced motion. The purpose is low. 11.2 screens of pinned motion, text that writes itself, decorative loops, and a reveal system that breaks keyboard access. | Motion that follows the reader rather than holding them; no motion that hides content. |
| **Mobile experience** | **60** | No horizontal overflow; nothing under 24px on the company page; good menu. But the phone page is 15.8 screens (hero 4.6), 7 of 16 targets are under 44px, the cities and map pin names are hidden, and the team grid mixes groups. On the Explorer, chips overflow and tabs clip. | The structural cuts, labelled pins, 44px targets. |
| **Accessibility** | **45** | Focus rings, skip link, reduced-motion and no-JS tiers are good. But content after the hero is unreachable by keyboard with motion on (WCAG 2.1.1, 2.4.3). The `h1` is hidden after the hero; definitions are hover-only. The Explorer has no `main` landmark and 17–22px header links. | A11Y-01 fixed and tested; axe clean on both pages; a real screen-reader pass. |
| **Visual consistency** | **58** | The company page alone is coherent (about 70). The Explorer uses its own header, square buttons, blue and red accents, charcoal panels, icons and 15 radii. The company page itself drifts from DESIGN.md: radii of 2, 12 and 20px against a 0/6/10/18 scale. | One component set across both pages. |
| **Overall** | **58** | A carefully crafted site whose structure works against its audience. The fixes are mostly subtraction. | All of the above; then a real-device and screen-reader pass. |

### Impeccable scores

**Critique (Nielsen's heuristics), Assessment A:**

| Heuristic | Company page | Metal Explorer |
| --- | --- | --- |
| 1 Visibility of system status | 2 | 2 |
| 2 Match system / real world | 2 | 3 |
| 3 User control and freedom | 2 | 3 |
| 4 Consistency and standards | 2 | 2 |
| 5 Error prevention | 3 | 3 |
| 6 Recognition rather than recall | 2 | 3 |
| 7 Flexibility and efficiency | n/a (Persuade page) | 3 |
| 8 Aesthetic and minimalist design | 2 | 2 |
| 9 Error recovery | 3 | 2 |
| 10 Help and documentation | n/a (Persuade page) | 3 |
| **Total** | **18/32 (Acceptable)** | **26/40 (Acceptable)** |

**Audit health score:** 11/20 (Acceptable: significant work needed). Both pages were scored together.

| Dimension | Score (0–4) | Key finding |
| --- | --- | --- |
| Accessibility | 1 | Keyboard access fails after the hero with motion on (WCAG A). The rest is good |
| Performance | 3 | DOMContentLoaded at 50ms; about 1MB at load; hero readable at 0.5s. Decorative render loops and an Explorer preloader cost time |
| Theming (tokens) | 2 | Tokens exist but are overridden per section; the Explorer carries 100 off-system values |
| Responsive design | 3 | No overflow; good phone menu. Small targets, and Explorer chip overflow on phones |
| Implementation integrity | 2 | A placeholder as the main proof, a mismatched step image, design-doc drift, decorative content |

---

## 3. Five-second test (expert walk-through, not user research)

This is a heuristic walk-through of the first viewport (`d01-hero.jpg`, `m01-hero.jpg`) against the questions in the
brief. It is not a test with real participants.

![Desktop hero](screenshots/d01-hero.jpg)

| Question | Desktop answer | Phone | Result |
| --- | --- | --- | --- |
| What is AREMCA? | "Unlocking critical mineral security through a data-driven exploration" could be a policy body, a fund, a consultancy or a data vendor. "Company", "explorer" and "licence" don't appear. | Same | **Fail** |
| What does it do? | Something about exploring for minerals, vaguely. | Same | Partial |
| Where does it operate? | "Kazakhstan" (bottom left) and "LONDON · ASTANA" (11px, bottom right). | Kazakhstan only; the cities are hidden by CSS | Pass |
| What is the AI platform for? | Not mentioned. The only hint is the nav word "Platform". | Not mentioned; the nav is collapsed | **Fail** |
| What are the four priority sites? | Count and metals are clear: rare earths, gold, copper and other metals. Names and status are not given. | Same | Pass |
| What should I do next? | "See the four sites" (copper), "How we find targets", plus the navy "Contact us". Two primary colours compete. | Two full-width buttons; Contact is in the menu | Pass |

**Result:** 3 of 6 questions are answered in the first viewport. The two failures are the most important ones for
an investor. Also confusing:
- the photograph is a forested alpine lake valley, which looks nothing like the arid Sayak ground shown a few screens
  later (`d04`);
- the 26px second half of the headline reads like a tagline.

---

## 4. Page-by-page findings

Each section below says what works, what doesn't, and the recommendation. IDs refer to the issue register.

### 4.1 Header and navigation

The floating glass capsule is light and clear. It switches theme between light and dark sections, and the copper dot
marks the current section. The focus ring is strong (`d20`). The phone menu moves focus in, Escape closes it, and
focus returns sensibly (`m02`, `t04`).

**Problems:**
- seven items, one of them mislabelled ("Services", IA-02);
- "Metal Explorer" leaves the page without a cue (NAV-01);
- the header's navy "Contact us" and the hero's copper button are both primary (BTN-01).

**Keep the component; cut it to five links and one action.**

### 4.2 Hero and "the Descent" (5.6 screens)

![Placeholder sheet in the Descent](screenshots/d03-descent-placeholder-sheet.jpg)

**What works:**
- the photograph is beautiful;
- the land cut-out that overlaps the headline is a quiet, real signature;
- there is no preloader, and the hero is readable at 0.5s (`d02`).

**What doesn't:**
- The words (CLR-01).
- The pinned sequence after it: about five screens of near-identical satellite imagery, with captions that fade
  in and out with the scroll (`sheet-desktop-1440.jpg`, frames 3–7). The opening document is a declared placeholder
  ("Placeholder sheet, not the Sayak survey"). The tag ends up clipped under the header (`d04`).
- The copper "target zone" is traced from that placeholder and labelled "Sayak · Skarn Au–Cu–Mo · Target zone". A
  geologist will see that it doesn't match the ground (CRED-01).
- The sequence tells the Platform story (archive → satellite → target) before Platform does it again (IA-01).

![Descent end: tag under the header](screenshots/d04-descent-end-tag-under-header.jpg)

**Recommendation:** one viewport, with the photograph, the new headline, a sub-line, the two actions and no pin. The
archive, satellite and target images move into Platform. *Subjective note:* the photograph is generic for the
subject. A real Kazakh landscape from one of the licences would be more specific, but this is not required.

### 4.3 About (0.67 screens)

![About](screenshots/d05-about.jpg)

**What works:** the approved statement is the clearest description of AREMCA on the site, and the CEO sign-off adds
a person.

**What doesn't:**
- The statement inks word by word as you scroll, and unreached words sit at 3.25:1 grey. On a phone, half the
  statement is grey on arrival (`m03`) (MOT-01).
- The animated survey grid behind it is decoration (MOT-02).
- "What AREMCA does" is an `h2` styled as a 24px label (TYP-01).
- There is about 250px of empty space before Platform (`d06`).

**Recommendation:** keep the statement, fully inked, and move it up to directly after the hero. Add Services' two
unique claims as short proof lines.

### 4.4 Platform (3.0 screens)

![Platform step 3](screenshots/d08-platform-step3-ui.jpg)

**What works:** three clear verbs (Read, Combine, Choose) and a real archive page. The reduced-motion tier shows all
three steps in one row (`d22`), and it is easier to scan than the animated version.

![Reduced-motion Platform row](screenshots/d22-reduced-motion-platform-row.jpg)

**What doesn't:**
- Step 03, "Drill-ready targets", shows an OCR field table with "No fabrication — page left null" chips. That is
  step 01's output, and steps 01 and 03 use the same image (PLT-01).
- A strip of the neighbouring image shows along the panel's top edge.
- The text inks word by word.
- The standards (JORC, NI 43-101, KAZ RC) are explained only in hover tooltips (CON-02).

**Recommendation:** the three-up row for everyone. Images: archive page, then Sentinel-2, then the target outline.

### 4.5 The funnel: 174 → 19 → 4 (2.6 screens)

| 174 | 19 | 4 |
| --- | --- | --- |
| ![174](screenshots/d09-funnel-174.jpg) | ![19](screenshots/d10-funnel-19.jpg) | ![4](screenshots/d11-funnel-4.jpg) |

**What works:**
- These are the strongest traction figures on the site, and they are approved.
- The key "Each dot is one target" is honest.
- The final state (four copper pins with names) is clear.

**What doesn't (FUN-01):**
- The section pins for 2.6 screens and delivers 22 words.
- On arrival it is a uniform grid of identical dots; the narrowing only becomes legible at the last stage.
- The dot positions are seeded at random (the `js/funnel.js` header says so), so the four "lifted" sites sit in an
  even row that doesn't match the map one section later.
- Nothing says how 19 became 4. The heading "A disciplined, data-driven funnel." describes the section instead of
  saying what it shows.
- On tablet the stage is mostly empty dark space (`t02`).

**Recommendation:** a static (or one-shot, ≤1.2s) row: *174 targets surveyed → 19 sites explored → 4 priority sites*.
Give each stage one line on what happened there (wording from AREMCA), and use the heading "From 174 targets to four
priority sites." Place it as the opening of the licences section, so the four names hand over directly to the map.
This saves about 1.6 screens, and the selection story reads in a glance.

### 4.6 Licences (1.5 screens): **keep**

![Licences map](screenshots/d13-licences-map-rest.jpg)

This is the best section on the site, and the most specific to AREMCA:
- real terrain, with "Approximate locations" stated honestly;
- named pins with nearby cities;
- metals in words above the specialist descriptors;
- the plain gloss "A licence is government permission to explore an area.";
- a fly-to and copper leader that link each card to its place (`d15`).

**Fix three things:**
- **Off-screen pin:** on desktop, a card click can land the pin above the viewport or under the header (`d14`) (LIC-01).
- **Specimen photos:** four photographs each carry a "reference specimen, not from X" disclaimer (LIC-02).
- **Text stack:** four layers of text before the map (LIC-03).

![Card click lands off screen](screenshots/d14-licence-click-pin-offscreen.jpg)

### 4.7 Services (1.15 screens)

![Services](screenshots/d16-services.jpg)

The four items are strengths, not services. Three of the four repeat earlier sections (50M pages, seven years, 19 →
4). The headings are in Title Case, while the rest of the page uses sentence case. "Everything exploration needs, in one
platform." competes with Platform, and the label makes AREMCA sound like a service vendor (CLR-02).

**Recommendation:** remove the section. Fold its two unique claims ("<1% of manual time" and the government
relationships) into About (IA-02).

### 4.8 Management (1.2 screens): **keep**

![Management](screenshots/d18-management.jpg)

The board is credible, the portraits are consistent, and the name / role / one-line bio pattern is clear. Only small
fixes are needed:
- **Desktop:** Lord Richards' two-line name pushes his role off the row's baseline (TEAM-01).
- **Phones:** the advisory member shares a row with an executive (`m06`).
- **Group heading:** an *Independent* QP is listed under "Executive management" (CON-04).

### 4.9 Contact and footer (1 screen): **keep**

![Contact](screenshots/d19-contact.jpg)

"Let's talk." with a single large email button is confident and clear, and Copy email has an accessible fallback.

**Trim:**
- The info row repeats the email and gives cities with no address (CON-03).
- The Copernicus credit runs about 140 characters per line (TYP-03).
- There is no registered entity, company number or office (CRED-02, needs AREMCA).

### 4.10 Metal Explorer

![Explorer landing](screenshots/x01-explorer-landing.jpg)

**What works:**
- Plain language comes first: "The orange metal inside almost every wire."
- Visible sources: USGS MCS 2026, with dates.
- A clear periodic table (`x03`).
- A price story that ends with a one-sentence summary (`x07`).
- Every step ends with a button naming the next question.
- On phones, the table becomes a search plus a list.

**What doesn't:**
- **A different visual skin (VIS-01):** chalk bar header, square white buttons, blue selection, red/orange/yellow
  ranks, charcoal panels and line icons.
- **Load and hero (EXP-03, MOT-02):** a timed 000→100 preloader of about 2.6s, and floating three.js crystals loaded
  from a CDN.
- **Data views (EXP-04):** one usage split drawn three times (`x11`), with the globe as the default supply view (`x06`).
- **Phone and keyboard (EXP-02):** 17–22px header links, a blue focus box on the element heading for mouse users,
  and clipped tabs on phones (`x10`).
- **Copy:** a grammar slip in the atom sentence ("The 1 outer electron … do … they").
- **No way back (EXP-01):** no line connects copper to AREMCA's copper licence at Sayak.

![Explorer element view](screenshots/x04-explorer-copper-meet.jpg)

**Recommendation:** keep the content and the information design. Re-skin with the company page's components, remove
the preloader and crystals, and add one bridge line per licence metal.

---

## 5. Usability findings

- **Pins take control of the scroll.** 11.2 of 16.7 screens are pinned scenes with no length indicator and no skip.
  On a trackpad, each scene feels like the page has stopped responding until it finishes.
- **Feedback lands out of view.** Licence card clicks fly the map off screen on desktop (`d14`).
- **Definitions are hover-only.** `abbr` titles never appear on touch, and keyboard focus doesn't open them either.
- **Some content is unreachable.** Keyboard and screen-reader users can't reach most of the page (A11Y-01).
- **Reading is delayed.** Grey "unreached" words, and hero captions that only appear in their slice of the scroll, make the visitor wait.
- **What works:**
  - the skip link;
  - the phone menu;
  - Copy email's fallback;
  - the licence toggle (`aria-pressed`, reversible);
  - the absence of a preloader on the company page;
  - zero console errors and zero failed requests at all three viewports.

## 6. Minimalism: what to remove, combine, keep

| Remove | Combine | Keep |
| --- | --- | --- |
| The pinned Descent (hero becomes one screen) | The About statement moves to directly after the hero | The licences map, pins and cards |
| The placeholder sheet and its traced target | Services' two unique claims → About | Management |
| The Services section and nav item | 174 → 19 → 4 → the licences section head | The contact close |
| The funnel pin | Archive, satellite and target images → Platform's three steps | The capsule header and phone menu |
| The survey-grid canvas | Contact info row → one "London · Astana" line | The reduced-motion and no-JS tiers |
| The write-heads (word-by-word inking) | | Inter Tight and the colour palette |
| The specimen photographs and their disclaimers | | The plain licence gloss |
| Coordinate ticks, frame counter, decorative mono indices | | The Explorer's table, price story, prose and sources |
| The Explorer preloader and crystals | | |

**Estimated result:** about 9 screens at 1440 (from 16.7) and about 10 on a phone (from 15.8). The same facts, with
nothing approved removed except duplicates.

## 7. Typography

Typography is the strongest part of the visual system after the map: one family, confident display sizes, sensible
measure, and mono only for data. It reads as well made but not distinctive. The problems are about discipline:

- **Section titles at four sizes:** 80.6, 70.6, 63.4 and 24.5px (TYP-01).
- **Seven display sizes:** 138, 96, 80.6, 70.6, 63.4, 56 and 44.6px. 32 distinct styles on desktop, 46 on phone.
- **Near-duplicate sizes with different roles:** hero sub-line 25.9px, Platform body 25.2px, About `h2` 24.5px.
- **The hero sentence** is split across 96px and 26px.
- **Grey text states:** "unreached" text at 3.25:1. DESIGN.md's own rule sets 7:1 (MOT-01).
- **Caps tracked four ways** (0.1, 0.12, 0.22 and 0.32em). They are used sparingly, which is good.
- **Last lines:** two one-word last lines (TYP-03).
- **Explorer:** six weights (400–800), 9–10px text, 237 labels at 11px, and a two-line heading with two different
  trackings (TYP-02).

**Recommendation:** a four-step display scale:
- hero: 96px;
- section title: about 72px;
- lead or statement: about 48px;
- title: about 32–40px.

Body stays at 17–18px. Use one caps style for meta labels, and no grey text states. *Subjective:* the serif wordmark
and the sans system don't relate. That is acceptable for a logo, but worth noting if the brand is ever revisited.

## 8. Animation inventory

Sources: `js/main.js`, `js/archives.js`, `js/steps.js`, `js/funnel.js`, `js/survey-grid.js`, `js/licences.js`,
`css/style.css`, `metal-explorer/index.html`, and the screenshots. Verdicts follow the brief: simplicity over
spectacle.

### Company page

| Animation | Purpose | Verdict |
| --- | --- | --- |
| Hero photo settle (scale 1.06→1, 2.4s) | Life on load | **Keep**, shortened to about 1.2s |
| Headline and buttons rise on load (1.3s; descriptor delayed 0.35s) | Entrance | **Simplify:** buttons visible at once (half-opacity at 0.5s in `d02`) |
| Scroll-cue bead (plays twice) | Hint for the pin | **Remove** with the pin (it also reads as a divider) |
| Descent: land sink, copper survey-line lift | Signature transition | **Remove the pin.** If kept, one short transition under 1 screen |
| Descent: sheet settle, coordinate fade, 17 coordinate ticks | Present the archive | **Remove** (placeholder) |
| Descent: captions that fade and rise in and out with the scroll (×4) | Narration | **Replace** with static text in flow |
| Descent: satellite dissolve under the sheet | Archive vs today | **Remove** for now. When the real sheet exists, **keep** it as one visitor-controlled before/after in Platform |
| Descent: copper outline draw, zoom, "Target zone" label | Show a target | **Remove** (traced from the placeholder) |
| Header theme swap and current-section dot | Wayfinding | **Keep** |
| Lenis smooth scroll (lerp 0.1) | Smooth the pins | **Simplify:** native scroll once the pins are gone (subjective) |
| Horizon edges rising from flat (scrubbed) | Night/light transition | **Simplify:** static profiles (the data is real; the motion adds nothing) |
| Survey-grid canvas behind About (30fps loop) | Decoration | **Remove** |
| About statement write-head (word inking, 3.25:1 grey) | Emphasis | **Remove** |
| SplitText title line rise (1.15s) | Polish | **Simplify** to about 0.6s or a plain fade |
| Block fade-ups with `autoAlpha` | Polish | **Replace** with opacity only (A11Y-01) |
| Platform: sticky panel, clip wipe, copper tick, odometer, word inking | Guided method | **Replace** with the static three-up row (`d22`) |
| **Funnel: card tilt, digit rise, scroll-linked dot field, four dots lift into a row** | Traction | **Replace** with a static or one-shot (≤1.2s) figure row at the head of Licences |
| Map entrance (ground fades up, border lights, pins in turn, 2.6s) | Arrival | **Simplify:** pins and names show at once; ground fade ≤0.6s |
| Licence fly-to, copper leader, selected-pin pulse | Card-to-place link | **Keep.** Fix the off-screen pin; stop the pulse after a few cycles |
| Services rule draw, hover wipe, profile trace | Decoration | **Remove** with the section |
| Management cascade; colour on portrait hover | Polish, human touch | Hover: **keep**. Cascade: **simplify** (names appear with their photos) |
| "Let's talk." rise; mail row fade-up | Close | **Simplify:** the mail row must never be hidden |
| Button wipe fill (0.7s expo) | Hover feedback | **Keep**, at about 0.35s |

### The funnel in detail

The funnel is the most expensive animation on the page for what it delivers:
- **Cost:** 2.6 pinned screens (2.5 on a phone), a scroll-linked dot field, and a measurement routine that checks the
  list fits.
- **What it says:** three numbers and four names.
- **What it doesn't say:** how sites were chosen.
- **Geography:** dot positions are random, so the motion implies a geography that doesn't exist.

A static row says the same thing in about three seconds and hands straight over to the real geography on the map. If
the owner wants one moment of motion, a single on-entry count-up or highlight under 1.2s is enough, with
reduced-motion showing the final state. *Implementation note from the project's own records:* `js/funnel.js`
measures list overflow to decide fit, so never pre-translate `.fz-step` in a reveal.

### Metal Explorer

| Animation | Verdict |
| --- | --- |
| Timed 000→100 preloader | **Remove** (EXP-03) |
| Floating three.js crystals in the hero | **Remove** (MOT-02) |
| Glowing Bohr atom with orbiting electrons on the landing and the element view | **Keep** on the element view, where it teaches; **simplify** on the landing (static, or slow under the Motion toggle) |
| Scroll-drawn ribbon script (`ribbon()`, line 2936) | Not visible: its SVG is no longer in the markup, so the script exits early. **Delete the dead code** |
| Heading rise on scroll | **Keep** (short) |
| Motion on/off toggle | **Keep.** A good user control |
| WebGL globe for supply | **Simplify:** flat map by default, globe optional |

## 9. Mobile and tablet

**What works:**
- no horizontal overflow at 390 or 768;
- no company-page tap target under 24px;
- a good phone menu;
- hero buttons stack full width;
- the licences cards and Contact read well (`m05`, `m07`).

**What doesn't:**
- 15.8 screens on a phone, with a 4.6-screen hero (`sheet-phone-390.jpg`).
- 7 of 16 company-page targets are under 44px.
- The cities and map pin names are hidden.
- The team grid groups the advisory member with an executive (`m06`).
- Half the About statement is grey on arrival (`m03`).
- On tablet, the funnel stage is mostly empty space (`t02`), and the hero crop loses the valley's shape (`t01`).
- **Explorer:** 147 of 163 targets at 768px are under 44px, the hero chips overflow on phones (`x09`), and the step
  tabs clip without a scroll cue (`x10`).

## 10. Accessibility

| Check | Result |
| --- | --- |
| Keyboard reach, motion on | **Fails.** Tab goes skip link → logo → 7 nav items → 2 hero buttons → "See all four licences" → `<body>` → top. The licence buttons, Explorer links, email button and Copy email are never reached (A11Y-01) |
| Keyboard reach, reduced motion | Pass. All controls are reached |
| Focus visibility | Pass. 2px solid rings: navy on light, copper on dark (`d20`) |
| Skip link | Pass |
| axe, company page | 1 moderate violation: `page-has-heading-one` (the `h1` is hidden after the hero, A11Y-02) |
| axe, Metal Explorer | `landmark-one-main`; `region` ×6 |
| Contrast | Body and headings pass. "Unreached" write-head text is 3.25:1 (MOT-01). The detector's other contrast warnings were false positives (§11) |
| Touch targets | Company page: 7/16 under 44px, none under 24px. Explorer: three under 24px (20–22px) |
| Reduced motion | Good. A complete static tier; arguably the better design |
| Hover-only content | `abbr` definitions; portrait colour on hover (decorative, fine) |
| Not tested | Real screen readers (VoiceOver, NVDA), Safari and iOS, real devices, zoom to 400% |

## 11. Impeccable detector and overlay (Assessment B)

`impeccable detect --json index.html metal-explorer/index.html` found 125 findings: 21 warnings and 104 advisories.
Assessment B verified each one against the source and the rendered page. Results:

**Confirmed:**
- Tight leading on the hero captions (1.06) and the About statement (1.1). Both match DESIGN.md's tokens; a
  judgement call, not a bug.
- Radii outside the documented scale: 2px tag, 12px Platform panel, 20px cards and portraits.
- 100 off-system colour, size and radius values in the Explorer. These conflict with DESIGN.md's "Survey Lines skin"
  exception, and that exception is what VIS-01 recommends ending.
- A stripe gradient on the Explorer's "Sealed event" card.

**False positives (17):**
- hero contrast (the engine read a fallback background, not the photo and gradient);
- the theme-swap logo flagged as a "buried raster";
- seven "cramped padding" flags (rendered gaps are ≥43px);
- the funnel step padding;
- Night elevation shadows flagged as "glow";
- three Explorer contrast flags read from composited gradient layers;
- an unused `gradient-text` rule and an unused hover glow, both overridden.

**In-page overlay** (live injection; headless, so no user-visible tab). Run on the company page at four scroll
positions and on the Explorer at the top. It confirmed:
- two one-word last lines ("Russian.", "licences.");
- the 140-character credit line;
- 9px lanthanide range labels in the Explorer.

It also flagged the ghost buttons' hidden wipe layer as 1:1 contrast, which is a false positive. The overlay's
visual-contrast analysis returned nothing at any position.

**Agreement between the assessments:** the design review (A) and my own measurements agree on every P0 and P1
issue. A raised several issues I then verified in source and added: the Explorer preloader, the triple usage chart,
the atom grammar bug, "hundreds" vs 174, the hidden cities on phones, and the missing legal entity. The detector (B)
found no Critical or High issue that the review had missed. Its useful additions were the radius drift and the
typographic stragglers.

## 12. Benchmarks: principles, not copies

trionn.com and terminal-industries.com were inspected in the same headless browser (screenshots kept out of this
folder; they are third-party). Neither is a model for AREMCA's audience. Both make the visitor wait: Trionn opens on
an abstract 3D scene with no words after 7 seconds, and Terminal opens on a truck with no headline. Principles worth
taking:

1. **One title size.** Terminal Industries holds section titles at one size and one weight; the rhythm comes from
   space, not size changes.
2. **One accent with one meaning.** Trionn uses colour almost only for interaction. AREMCA's copper should mean
   "action or selection" on both pages.
3. **Motion that follows the reader.** The best moments on both sites respond to the visitor, not a timeline that
   holds the visitor in place.
4. **Concrete questions as headings.** Terminal's "What's your yard costing you?" reads faster than a slogan.
   AREMCA's equivalent is a factual heading such as "From 174 targets to four priority sites."
5. **Show the real subject.** AREMCA has an advantage neither reference has: real ground, a real map, real archives,
   real people. Lead with them.

What not to take: Trionn's 28-screen statement scroll, Terminal's busy navigation and three uppercase CTAs, and
either site's wordless first viewport.

## 13. What already works (keep)

- **The licences map** with named pins, honest "approximate locations" and the card-to-pin leader (`d13`, `d15`).
- **The management board:** real, consistent portraits and a clear name/role/bio pattern (`d18`).
- **The contact close:** one action, an accessible copy fallback (`d19`).
- **The reduced-motion tier:** it is already the simpler site, and arguably the better one
  (`sheet-desktop-1440-reduced-motion.jpg`).
- **Focus rings, skip link and the phone menu's focus handling.**
- **No preloader on the company page;** the hero is readable at 0.5s; zero console errors and failed requests.
- **Honest labelling** throughout (approximate locations, image credits, placeholder tags). The fix is to need fewer
  of them, not to hide them.
- **The Explorer's content:** plain-language openers, sources on every step, the periodic table and the price story.

## 14. Method and limits

**What I ran:**
- `impeccable context` loaded PRODUCT.md, DESIGN.md and the surface brief.
- `impeccable detect --json` on both pages, and the live overlay injection (Assessment B, headless).
- `tools/qa/scroll-states.mjs` at 1440, 768 and 390, with `--clicks`, plus `--reduced` at 1440 and 390.
- Audit-only Playwright scripts kept in the session scratchpad: section heights, the type inventory, tap targets,
  axe, the Tab order, hidden-element counts, and reference-site captures.
- `impeccable critique-storage` to save this critique.

All browser runs used one headless Chromium at a time on the real GPU, with a CPU watchdog. No processes were left
running.

**Assessments:** A (design review, no browser) and B (detector and overlay) ran as independent sub-agents. Neither
saw the other's output or my draft conclusions. I synthesised the two and verified A's new claims in source before
including them.

**Impeccable playbooks:** `critique` (full), `audit` (scored above), and `distill`, `polish` and `simplify` as
rubrics only. Nothing was applied.

**Not done:**
- site-studio's `verify.mjs` and `visual-review.json` (this was an audit, not a build);
- real phones, Safari or iOS;
- screen readers;
- user testing of any kind;
- performance profiling beyond load timing and transfer size.

The five-second test is an expert walk-through. Scores are judgements anchored to the measurements cited.

**Facts:** every suggested line of copy uses only facts approved in `studio/input/CONTENT.md`, and every copy change
needs AREMCA sign-off before it ships.
