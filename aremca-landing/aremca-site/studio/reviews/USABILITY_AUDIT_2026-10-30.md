# Usability and simplicity audit: AREMCA site

**Date:** 2026-10-30 · **Commit audited:** `ae66078` (clean working tree) · **Scope:** company page (`index.html`) and
Metal Explorer (`metal-explorer/index.html`), the only two pages a visitor can reach. **Mode:** audit only. No
implementation file was changed.

Evidence is in `studio/evidence/usability-audit-2026-10-30/`: screenshots, contact sheets, and the Playwright scripts
in `scripts/` that produced them. File names in this report, such as `d-012.png`, refer to that folder. Contact sheets
are named `sheet-<viewport>-<n>.png`, with `d` = 1440×900, `t` = 768×1024, `m` = 390×844, `m-r` = 390×844 with reduced
motion, and `x` = Metal Explorer.

## How it was tested

| What | How | Result |
| --- | --- | --- |
| Rendered layout | Local `python3 -m http.server`, Playwright 1.61.1 Chromium with SwiftShader WebGL. Viewport screenshots every 0.6 viewport heights at 390, 768 and 1440 px, full motion and reduced motion | 94 + 32 screenshots, all inspected |
| Interactions | Mobile menu open, menu jump to Licences, each licence button, nav jumps, team hover, copy-email, keyboard Tab cycle, Explorer element click and all eight learning steps (copper), desktop and mobile | Done; results below |
| Accessibility | axe-core 4.11.1 (WCAG 2 A/AA, 2.1 AA, 2.2 AA) at 390 and 1440 on both pages | **0 violations** on both pages |
| Measurements | Font-size histogram of visible text, tap-target sizes, section height in screens, broken in-page anchors, console errors, intro/loader timing | Below |
| Not tested | Real screen readers (VoiceOver/NVDA); Safari and Firefox; real touch devices; slow networks; the Explorer's globe on a real GPU; any user other than this simulated walkthrough. **No real users were tested.** Statements about what an 8-year-old would understand are expert judgement, not observed behaviour | Unverified |

**Verified** below means seen in a screenshot or measured. **Hypothesis** means it is a judgement that needs real
users to confirm.

---

## A. Executive summary

### Overall simplicity score: **56 / 100**

The site looks premium, is technically very clean, and passes automated accessibility checks with zero violations. It
does **not** yet pass the five-second test. A first-time visitor cannot tell what AREMCA does, where it works, or what
they are meant to do about it, until they have scrolled about ten screens. The two biggest costs are abstract,
repeated slogans in the places where the visitor looks first, and long scroll-driven scenes that use the visitor's
attention on drawings before it is spent on the offer.

### The most important usability failures

1. **The hero does not say what AREMCA does or where.** "Unlocking critical mineral security through a data-driven
   exploration" names no activity a layperson recognises (searching for metal deposits), no place (Kazakhstan appears
   only at screen 10), and is grammatically unfinished (R1 in `CONTENT.md`). *Verified* (`d-000.png`, `m-000.png`).
2. **The company's identity is ambiguous: an exploration company, or a software platform?** The meta description and
   the contact block call it a "Critical minerals platform". Services says "Everything exploration needs, in one
   platform", which reads as a product for sale. The licences say AREMCA explores its own ground. A potential customer
   (User C) cannot tell whether there is anything to buy. An investor cannot tell which business they are looking at.
   *Verified in copy*; how visitors read it is a *hypothesis*.
3. **Nobody is told who the site is for or why to make contact.** The only action on the page is "Let's talk." plus an
   email address. There is no "for investors", "for partners" or "for governments" signal anywhere. *Verified.*
4. **Licence descriptions are chemical symbols.** "Zr–Nb–Mo & HREE, alkaline granite" is unreadable to Users A–C.
   These four lines are the company's core asset. *Verified* (`index.html:190-193`).
5. **Illustrations may read as data.** The funnel's twelve wavy "profiles" labelled L01–L12, and the cross-section with
   a live "500 m" scale bar, look like survey data. Their "illustrative" disclosures were removed on 2026-10-27 (D20).
   `CONTENT.md` itself says the disclosure "must stay while the drawing is shown". For User D this is a credibility
   risk. *Verified* (`d-021.png`–`d-025.png`, `CONTENT.md` rows "About section caption" and "Traction note").
6. **Too many screens for too few words.** The page is 18–19 viewport heights long at every width. About (4 screens)
   plus the funnel (4.4–4.6 screens) take about 45% of the scroll and carry 3 captions and 4 figures. *Measured*
   (table in C).
7. **The page repeats itself.** The hero headline is repeated as the About heading. "Seven years" appears twice,
   "50 million pages" twice, "19 sites"/"4" three times, and "data-driven" three times. *Verified.*
8. **"Services" are not services.** The four rows are strengths (resources, AI, relationships, track record), and
   three of them restate the sections that follow. *Verified.*
9. **The Metal Explorer is disconnected from AREMCA.** It never mentions AREMCA's licences, or that Kyzylsay holds
   zirconium and niobium. The company page never explains what the Explorer is. The two pages also use three names:
   "Metal Explorer", "Elements Exploration" and "periodic table". *Verified.*
10. **On phones, the Explorer's periodic table is too small to use comfortably.** Cells are 30×33 px, and the atomic
    numbers are set in 7 px type. It needs horizontal scrolling, and it tells touch users to "Hover". *Measured*
    (`x2-m-0-table.png`).

### What works and should stay

- Zero axe violations, a working skip link, a visible 2 px gold focus ring, a logical 14-stop Tab order, a menu that
  traps focus and closes on Escape, `aria-pressed` on the licence buttons, and text alternatives for the canvases.
  This is rare quality.
- The Metal Explorer's copy. "The orange metal inside almost every wire. When you switch on a light, electricity is
  racing through copper." is exactly the reading level this brief asks for, with the technical detail one step deeper.
- The mobile menu (`i-menu-m.png`): large, clear and calm.
- The contact section: one email, one copy button with "Copied" feedback, nothing else.
- The licence map and list pairing: real geography, four names, and buttons that fly the camera.
- Body text is 15–17 px at all widths. Only labels and credits go below 14 px.
- Reduced motion keeps all content (`sheet-m-r-*.png`), and the intro plays only once per session.

### Biggest opportunities to improve comprehension

Say what AREMCA does in one plain sentence in the hero. Translate the licence symbols into words. Put one label on
each funnel row. Turn Services into "Why AREMCA" and remove the repeated numbers. Make the drawings obviously
diagrammatic. Connect the Explorer to the licences.

---

## B. First-time visitor journey (company page, 1440×900 and 390×844)

| Time / scroll | What the visitor sees | Moment of uncertainty |
| --- | --- | --- |
| 0–2.7 s | Navy intro: emblem, "LONDON · ASTANA" (measured: the intro is gone at 2.7 s and the CTAs are visible at 2.8 s) | "Is this loading? What is this?" Acceptable once per session |
| Screen 1 | Mountain valley photo; "Unlocking critical mineral security through a data-driven exploration"; buttons "Active licences", "Our platform" | **"What does this company do? Mining? Security? Software?"** "What is a licence?" "Platform for what?" The photo suggests a travel or nature brand |
| Screen 2 | The same headline again as the About heading; "AREMCA pairs a proprietary AI platform, built on Soviet-era archives and modern remote sensing…"; the words light up as you scroll (unlit words at 50% opacity) | "Didn't I just read this?" First concrete fact: AI plus old Soviet records. "Remote sensing" and "in-country" are unexplained. The signature makes the statement read as a quote |
| Screens 3–6 | A large geological cross-section; the camera follows a drill hole; three captions; labels "Sandstone… Skarn… Granite intrusion"; the scale bar changes 500 m → 100 m → 50 m | Beautiful, and the best beginner content on the page. **"Is this one of AREMCA's sites?"** (there is no "illustrative" note). "Skarn"? "Intrusion"? The link to AREMCA only arrives in caption 03 |
| Screens 7–8 | "Everything exploration needs, in one platform." Four rows: Vast Resources, Data-Driven Targeting, Local Relationships, Exploration Expertise | **"So they sell a platform?"** "Tier-1", "REE" unexplained. "Services" in the menu, but these are not things you can order |
| Screens 9–11 | "From archive to drill target." On desktop the section pins for 2.4 screens while three images tilt into an exploded 3D stack | The idea is clear (old map → satellite data → result). On desktop, mid-transition frames show the text at almost zero opacity (`d-012.png`). The "Output" image is a screenshot of a software UI with illegible text: **"Where is the drill target?"** "JORC, NI 43-101, KAZ RC" unexplained |
| Screens 11–12 | "Four priority sites in Kazakhstan." A satellite map, four pins, and a list with symbols | **First time the country is named.** "Zr–Nb–Mo & HREE"? Clicking a site zooms the map and nothing else: no description or payoff (`i-lic-kyzylsay-d.png`) |
| Screens 13–17 | "A disciplined, data-driven funnel." Twelve wavy lines labelled L01–L12; marks drop out; four names; "US$100M+ Identified value" in very large type | "What are these lines? Real survey data?" "L01?" Each row has two labels ("Broad screening" / "Targets surveyed"). **"Value of what, to whom?"** The largest number on the site has no explanation |
| Screens 17–19 | Four portraits with biographies | Clear. "QP", "MIMMM", "Competent Person" are unexplained. On mobile, four people take 3.6 screens |
| Screen 19 | "Let's talk." hq@aremca.net | "Talk about what? Am I the right person to write?" |

**Where understanding finally lands:** at about screen 12 (licences), a careful adult can say "a London/Astana company
that uses AI and old Soviet maps to look for metals in Kazakhstan, and has four sites". That sentence should be on
screen 1.

**The 8-year-old's summary today** (*hypothesis*): "There are mountains and rocks and a map of a big country, and some
men in suits." **The target:** "They look for useful metals under the ground in Kazakhstan, using old maps and new
satellite pictures to work out where to dig."

---

## C. Page-by-page audit

### Audit matrix

Scores are out of 10. For cognitive load, 10 = effortless and 0 = overwhelming.

| Page / Section | Clarity | Navigation | Cognitive load | Main problem | Priority |
| --- | --- | --- | --- | --- | --- |
| Company: header and menu | 6 | 7 | 8 | "Services" is mislabelled; "Metal Explorer" is unexplained; the funnel has no entry; the header hides after a menu jump | P2 |
| Company: hero | 3 | 7 | 8 | No activity, no place, unfinished sentence | **P0** |
| Company: About statement | 5 | 7 | 7 | Repeats the hero; jargon ("proprietary", "remote sensing", "in-country") | P1 |
| Company: About cross-section | 5 | 4 | 5 | 4 screens; looks like real data; relevance only in step 03 | P0 (disclosure) / P1 (length) |
| Company: Services | 4 | 6 | 7 | These are strengths, not services; they duplicate later sections; REE and Tier-1 are unexplained | P1 |
| Company: Platform | 6 | 5 | 5 | Desktop 3D stack with near-invisible text phases; illegible UI screenshot; JORC and others unexplained | P1 |
| Company: Licences | 4 | 7 | 6 | Chemical symbols; selecting a site teaches nothing new | **P1** |
| Company: Funnel | 4 | 4 | 4 | Abstract drawing; double labels; unexplained US$100M+; 4.5 screens | **P0** (data-looking drawing) / P1 |
| Company: Management | 8 | 7 | 8 | Acronyms; very long on mobile | P2 |
| Company: Contact | 7 | 9 | 9 | No audience or purpose for contact | P1 |
| Explorer: header and hero | 6 | 6 | 6 | Naming mismatch; symbol-only chips; unexplained K/L/M/N shells; 1.6 s fake loader on every visit | P2 |
| Explorer: Highlights | 9 | 7 | 8 | Very good; the carousel continues off-screen on mobile | Keep |
| Explorer: Periodic table | 6 | 5 | 5 | On mobile: 30×33 px cells, 7–10 px type, horizontal scroll, "Hover" instruction | P1 |
| Explorer: Element story (8 steps) | 7 | 7 | 5 | Strong layering, but steps 3 and 6 are dense; mobile chart labels collide; grammar bug | P2 |
| Explorer ↔ company link | 3 | 4 | — | No bridge between the two pages in either direction | P1 |

### Evidence per section

**Measured section lengths in screens** (`main > section` height ÷ viewport height, `scripts/measure.mjs`):

| Section | 390×844 | 768×1024 | 1440×900 |
| --- | --- | --- | --- |
| Hero | 1.0 | 1.0 | 1.0 |
| About (cross-section) | **4.0** | **4.0** | **4.0** |
| Services | 1.4 | 1.1 | 1.4 |
| Platform | 2.3 | 2.8 | 2.5 |
| Licences | 1.5 | 1.4 | 1.4 |
| Traction (funnel) | **4.4** | **4.4** | **4.6** |
| Management | 3.6 | 1.4 | 2.0 |
| Contact | 1.0 | 0.8 | 1.0 |
| **Whole page** | **19.1** | **17.0** | **18.0** |

**Other measurements**

- **Text below 14 px** (company page, identical at all widths): the cross-section labels (13 px), the services index
  numbers "01–04" (13 px), "Approximate locations" (13 px), the contact labels Company/London/Astana/Email (13 px), and
  the map credit (12 px). Everything else is 14–17 px or larger. **Body readability is good.**
- **Tap targets under 44 px:** only the logo link (132×29 px on mobile). On desktop the nav links are 43 px high.
  These pass WCAG 2.2 AA (24 px) but fall short of the 44 px guideline.
- **Broken in-page anchors:** none. **Console errors:** none on either page. **Failed requests:** none (the Explorer's
  CDN scripts loaded).
- **Keyboard:** 14 stops in the Tab cycle (skip link, logo, 7 nav items, 2 hero buttons, 4 licences, email, copy). The
  focus ring is a visible 2 px gold outline on every stop. *Verified.*
- **Header after a menu jump:** after "Licences" was clicked on desktop, the header hid itself (it hides on scroll
  down), and the next nav click could not find a visible link. *Verified* (Playwright timeout). This is standard
  behaviour, but it means a visitor using the menu to jump around must scroll up first. P3.

**Section-specific notes (verified unless marked)**

- **Hero** (`index.html:61`): the headline is split into three lines, and the third, "through a data-driven
  exploration", is the weakest. "LONDON · ASTANA" is `aria-hidden` and is the only hint of geography.
- **About** (`index.html:74-114`): the word-fill effect keeps unread words at 50% opacity (`css/style.css:175`). It is
  decorative and passes contrast, but it makes the paragraph look unfinished until you scroll (`m-001` in
  `sheet-m-0.png`). There is about half a screen of empty navy between the statement and the drawing (`m-002.png`).
  The scale bar changes between 500, 250, 200, 100 and 50 m: meaningless for Users A–C, and for User D it implies
  measured data.
- **Services** (`index.html:116-129`): the hover state changes only colour. The rows are not links, which is correct.
- **Platform** (`js/main.js:182-204`): on desktop, the text crossfade leaves moments where neither step's text is
  readable (`d-012.png`, step 1 text at about 10% opacity while the archive tilts). Below 900 px it is a plain
  image-and-caption stack, which communicates better than the 3D stack. On mobile and tablet each image sits nearer
  the *next* caption than its own, so which caption belongs to which picture is ambiguous (`m-012` in `sheet-m-1.png`,
  *hypothesis* about perception).
- **Licences** (`index.html:170-198`, `js/licences.js`): at 1440×900, after the menu jump, "Approximate locations"
  falls below the fold (`i-nav-licences-d.png`). Selecting Kyzylsay zooms into an area with a border and little else.
  The visitor loses the national context and gains no information (`i-lic-kyzylsay-d.png`).
- **Funnel** (`index.html:200-238`): each row has a stage name *and* a metric label ("Target selection" over "19
  Sites explored"), two names for one step. L01–L12 are unexplained. Between Licences and the funnel there is roughly
  half a screen of empty navy on mobile (`m-016.png`) and a large empty area on desktop (`d-019.png`). The US$100M+
  figure is the largest type on the site and has no basis or caption (its basis is still open as D10).
- **Management**: on mobile each portrait is almost full-width, 4:5 ratio, so four people take 3.6 screens. Colour on
  hover is decorative, and nothing important is hidden behind it.
- **Contact**: "Company: AREMCA / Critical minerals platform" repeats the identity ambiguity.
- **Explorer hero** (`x-d-000.png`): the H1 says "Elements Exploration", while the nav and tab say "Metal Explorer",
  and the content includes H, He and O, which are not metals. The quick-pick chips show only symbols (H, He, C, O, Si,
  Fe, Cu, Ag, Au, U). On mobile the header drops both "Metal Explorer" and "AREMCA home" (`x-m-000` in
  `sheet-x-m-0.png`), so a phone visitor sees "AREMCA · Highlights · Periodic table", with no name for where they are
  and no visible way home except the logo.
- **Explorer loader** (`metal-explorer/index.html:2800-2806`): a fixed 1.4 s counter plus fade runs on *every* visit,
  not once per session as on the company page.
- **Periodic table** (`x2-m-0-table.png`): mobile cells measure 30.2×33.2 px, with 7 px numbers and 10 px symbols. The
  instruction reads "Hover an element for its basics. Click it to open…". The "NdPr" cell is unexplained.
- **Element story**: the plain first sentence of each step is excellent ("In 2025, one kilogram of copper cost about
  $9.70. That's 99% more than in 2016."). Problems:
  - Step 3 (Atom) opens with "Bohr shell model", "[Ar] 3d¹⁰ 4s¹" and "face-centred cubic" *before* the plain sentence
    in the side column (`x2-d-step3.png`).
  - Grammar bug in a template: "The 1 outer electron (the coloured dots) do the chemistry".
  - On mobile, the price chart's year labels collide ("2016201720182019…", `x2-m-step8.png`).
  - Step 6 shows 9 technology cards, each with up to 20 element chips (`sheet-x2-d-b.png`). That is a lot of
    simultaneous choices.

---

## D. Copywriting improvements

Rules followed: every rewrite uses only facts already approved in `studio/input/CONTENT.md`. Explanations of terms
(what a licence, REE or JORC is) are general definitions, not AREMCA claims. **Every change below still needs AREMCA
sign-off (Product Principle 4).** Rows marked ⚠ touch meaning, not just wording.

| # | Location | Existing text | Why it confuses | Proposed text | Why it is better |
| --- | --- | --- | --- | --- | --- |
| 1 | Hero H1 `index.html:61` | Unlocking critical mineral security through a data-driven exploration | Abstract; no activity or place; unfinished (R1) | **Exploring Kazakhstan for critical minerals.** | Says the activity and the place in five words |
| 2 | Hero, new sub-line | — | No concrete "how" on screen 1 | **We use AI to read 50 million pages of Soviet-era geological records, then point to the best places to drill.** | The two most distinctive approved facts (archives, drill-ready targets) on screen 1 |
| 2b | Hero, alternative if the slogan must stay | (as above) | — | Keep the slogan and complete it with the deck's own sentence (R1): "…through a data-driven exploration platform in high-potential geographies", **plus** sub-line 2 | Fixes the grammar with approved wording; sub-line 2 carries the meaning |
| 3 | Hero buttons `:68-69` | Active licences · Our platform | "Licence" is industry language; "platform" is ambiguous | **See our four sites** · **How we find them** | Each says what you'll get when you click |
| 4 | About H2 `:102` | Unlocking critical-mineral security. | Exact repeat of the hero | **Old records, new technology, local know-how.** (or remove the H2 and let the statement lead) | No repetition; previews the three ingredients |
| 5 ⚠ | About statement `:103` | AREMCA pairs a proprietary AI platform, built on Soviet-era archives and modern remote sensing, with seven years of in-country expertise. | "Proprietary", "remote sensing", "in-country" | **AREMCA combines its own AI software, built on Soviet-era geological records and modern satellite data, with seven years of experience working in Kazakhstan.** | Everyday words; same claims. ⚠ confirm that "in-country" means Kazakhstan, and that "satellite data" is a fair gloss of "remote sensing" (Platform step 2 lists satellite imagery) |
| 6 | Services kicker and H2 `:119-120` | Our services · Everything exploration needs, in one platform. | The rows are not services; "platform" implies a product for sale | **Why AREMCA** · **What sets us apart.** | Matches what the rows actually are |
| 7 | Service 1 `:123` | Vast Resources: Tier-1 potential in REE, copper, gold and tungsten, in belts untouched since the Soviet era. | "Tier-1", "REE", "belts" | **Rich ground:** potential for world-class deposits of rare earths (REE), copper, gold and tungsten, in mineral belts no one has explored since Soviet times. | Plain words, acronym kept for experts. ⚠ "world-class" as a gloss of "Tier-1" needs approval |
| 8 | Service 2 `:124` | AI reads ~50M archive pages in under 1% of manual time and ranks hundreds of targets. | "~50M", "manual time", "targets" | **Our AI reads about 50 million pages of old survey records in under 1% of the time people would take, then ranks hundreds of possible sites.** | Spelled out; says who would otherwise do it |
| 9 | Service 3 `:125` | Seven years of trust at every level of government, and a proven route to new licences. | "Licences" undefined | **Seven years of working relationships at every level of government, and a proven way to win new exploration licences.** | "Win licences" signals they are permits |
| 10 | Service 4 `:126` | 19 sites explored and 4 advanced, with several licences run in parallel. | "Advanced", "run in parallel" | **19 sites explored and 4 moved forward, with several licences worked at the same time.** | Everyday verbs |
| 11 | Platform step labels `:143,151,159` | Ingest · Fuse · Output | Data-engineering jargon | **Read · Combine · Choose** (keep the H3s "Soviet state archives / Modern signals / Drill-ready targets") | Verbs a child understands; the H3s keep the detail |
| 12 | Platform step 2 `:153` | Satellite spectral imagery, geophysics, geochemistry and mineral-systems models, layered together. | Four technical nouns | **Satellite images, ground measurements and chemical tests, layered on top of the old maps** (spectral imagery, geophysics, geochemistry, mineral-systems models). | Plain first; exact terms kept for User D. ⚠ "ground measurements" for geophysics and "chemical tests" for geochemistry are simplifications |
| 13 | Platform step 3 `:161` | Economically ranked, auditable reports aligned to JORC, NI 43-101 and KAZ RC. | Three unexplained standards | **Sites ranked by likely value, in reports outside experts can check, following international and Kazakh reporting standards (JORC, NI 43-101, KAZ RC).** | Says what the codes are for |
| 14 | Licences kicker `:173` | AREMCA active licences | "Licence" undefined | **Where we explore** (and, under the H2: *"Each licence is government permission to explore an area."*) | One definition removes a recurring confusion |
| 15 | Sayak `:190` | Skarn Au–Cu–Mo | Symbols and a rock type | **Gold, copper, molybdenum** / small: *Skarn · Au–Cu–Mo* | Names first, symbols for experts |
| 16 | Kyzylsay `:191` | Zr–Nb–Mo & HREE, alkaline granite | As above | **Zirconium, niobium, molybdenum and heavy rare earths** / small: *Alkaline granite · Zr–Nb–Mo & HREE* | As above |
| 17 | Tleumbet `:192` | Be–Zr & HREE, alkaline granite | As above | **Beryllium, zirconium and heavy rare earths** / small: *Alkaline granite · Be–Zr & HREE* | As above |
| 18 | Ishimski `:193` | HREE & Nb–Zr, nepheline syenite | As above | **Heavy rare earths, niobium and zirconium** / small: *Nepheline syenite · HREE & Nb–Zr* | As above |
| 19 | Funnel H2 `:214` | A disciplined, data-driven funnel. | Abstract; "funnel" is business jargon | **How 174 targets became 4 priority sites.** | The heading *is* the story, using approved numbers |
| 20 | Funnel rows `:216-235` | "Broad screening / 174 Targets surveyed" (and so on, two labels per row) | Two names per step | One label per row: **174 targets surveyed · 19 sites explored · 4 priority sites · US$100M+ identified value**, with the stage names dropped or shown as a small eyebrow only | One idea per row |
| 21 ⚠ | Funnel value | US$100M+ Identified value | No basis; it is the largest number on the site | Add a one-line basis **once AREMCA supplies it (D10)**. Until then, consider giving it the same size as the other three figures rather than hero size | Avoids an unexplained headline claim |
| 22 ⚠ | Funnel and cross-section disclosures (removed, D20) | — | The drawings look like data | Restore a short line: **"Illustration, not survey data."** | Required by `CONTENT.md` while the drawings are shown; protects credibility with User D |
| 23 | Team, Mark Parker `:249` | Mark Parker, MIMMM · Independent QP · …Competent Person. | Three acronyms or terms of art | Role: **Independent Qualified Person (QP)**; add `<abbr title="Member of the Institute of Materials, Minerals and Mining">MIMMM</abbr>`; bio: "…Competent Person, the expert who signs off resource reports." | Expands without removing. ⚠ the definition of Competent Person is general, so confirm the wording |
| 24 ⚠ | Contact `:261-268` | Let's talk. / Company: AREMCA, Critical minerals platform | No reason to write; identity ambiguity | **Let's talk.** + *"Investors, partners and governments: write to us."* (only if AREMCA confirms these audiences); Company: **Critical minerals exploration** | Tells the visitor whether they are the right person to write |
| 25 | Explorer H1 | Elements Exploration | Doesn't match "Metal Explorer" | Use one name everywhere: **Element Explorer** (it covers H, He, O) *or* keep "Metal Explorer" in both places | One name, no doubt about where you are |
| 26 | Explorer table hint | Hover an element for its basics. Click it to open its history, atom, uses and, where data exists, supply and prices. | Hover doesn't exist on touch; long | **Tap or click any element to open its story.** | Works on every device |
| 27 | Explorer atom step | The 1 outer electron (the coloured dots) do the chemistry | Grammar (singular/plural template) | "The **1 outer electron** (the coloured **dot**) **does** the chemistry" (pluralise by count) | Correct grammar |
| 28 | Company menu item | Metal Explorer | Visitors don't know what it is | Keep the label, but add a teaser card in the licences section: *"What are zirconium and niobium? Explore every element →"* | Gives the Explorer a reason to exist in the journey |

**Test sentence for an 8-year-old** (not for the page; use it to check every rewrite): *"AREMCA looks for useful
metals under the ground in Kazakhstan. It reads old Soviet maps with a computer and adds new satellite pictures to
work out where to dig."*

---

## E. UX and navigation improvements

1. **Reorder the narrative** so each section answers the next obvious question:
   Hero (what and where) → **Licences** (where exactly) → About statement plus a *shortened* cross-section (how
   exploration works) → **Platform** (how AREMCA does it; cross-section step 03 "Read from the surface" leads straight
   into it) → Funnel (results) → Why AREMCA (the former Services, cut to non-duplicated points) → Team → Contact.
   Today Services interrupts the cross-section → Platform hand-off. The licences, the most concrete content, sit at
   screen 11.
2. **Cut the repeats.** Remove the About H2 repeat. Remove "19 sites… 4" from Services (the funnel owns it) and "50M
   pages" from Services (Platform owns it). Keep "seven years" once.
3. **Shorten the scroll scenes.** Target About ≈ 2.5 screens (from 4) and funnel ≈ 2.5 screens (from 4.4–4.6). Remove
   the empty half-screens before the drawing (`m-002.png`) and before the funnel heading (`m-016.png`, `d-019.png`).
   Expected page length: about 13–14 screens instead of 18–19.
4. **Give licence selection a payoff.** When a site is selected, show a small panel under the list or beside the pin:
   the plain metal names, the rock type and "approximate location". Keep enough zoom to see where the site sits in
   Kazakhstan, or show a small locator inset. Today the click zooms and nothing is learned.
5. **Make the illustrations unmistakably illustrative.** Restore the disclosure line, drop the live scale bar or mark
   it "not to scale", and drop the L01–L12 labels. Users A–C don't need them, and for User D they imply line-survey
   data.
6. **Platform on desktop:** keep the layered-stack idea, which genuinely shows "layering". Remove the frames where no
   text is readable by overlapping the fade-in and fade-out. Replace or crop the "Output" UI screenshot so the visible
   part shows a ranked target (for example a highlighted outline on a map) rather than illegible tables.
7. **Navigation labels.** Rename "Services" to "Why AREMCA" (or drop it if the section is merged). Consider "Results"
   for the funnel, which has no entry today. Consider "Team" instead of "Management", which is shorter and plainer.
8. **Bridge the two pages.**
   - The company page: the element names in the licence list link to the Explorer. This needs a deep-link (`#Zr`)
     handler in the Explorer, which does not exist today (no `location.hash` handling was found).
   - The Explorer: a small "Found at AREMCA's Kyzylsay licence" tag on Zr, Nb, Mo, Be, the HREEs, Au and Cu. This is
     derived only from the approved licence descriptors, but needs sign-off.
   - On mobile, keep a visible "AREMCA home" or "← AREMCA" in the Explorer header.
9. **Explorer mobile table.** Offer a list or search ("Find an element") as the default below 600 px, with the full
   table one tap away. Or enlarge the cells to at least 44 px and let the table scroll sideways with a visible
   affordance. Drop the hover instruction.
10. **Explorer step density.** In step 3 put the plain sentence first and the "Bohr model / [Ar] 3d¹⁰ 4s¹" panel
    second. In step 6 show 3–4 technology cards, then "Show all 9". Fix the mobile chart axis by labelling every
    other year or rotating the labels.
11. **Explorer loader.** Show it once per session, as the company intro does, or remove it. The content does not wait
    for it.
12. **Mobile team.** Use a 2-column grid of smaller portraits, or a smaller portrait height, to bring 3.6 screens down
    to about 1.5.

---

## F. Prioritised action plan

### P0: critical misunderstandings

| Issue | Location | Proposed solution | Why it helps | Impact | Effort | Trade-offs |
| --- | --- | --- | --- | --- | --- | --- |
| The hero doesn't say what or where | `index.html:61` | Copy rows D1 and D2 (or D2b) | Passes the five-second test | Very high | XS (copy) + sign-off | Loses some of the slogan's grandeur; 2b keeps it |
| Identity: platform vs exploration company; no audience | Meta, Services H2, Contact | AREMCA decides the one-line identity and audience; apply rows D6 and D24 | Visitors know whether the site is for them | Very high | S, but it is a business decision | Needs a decision AREMCA has not made in `CONTENT.md` |
| Drawings can be read as data | Funnel, cross-section (D20) | Row D22; remove L01–L12 and the live scale | Protects credibility with professionals and investors | High (trust) | XS | Reverses an owner request from 2026-10-27; owner decision |

### P1: high-impact simplifications

| Issue | Location | Proposed solution | Why | Impact | Effort | Trade-offs |
| --- | --- | --- | --- | --- | --- | --- |
| Licence symbols | `index.html:190-193` | D15–D18 | The core assets become readable | High | XS | Slightly longer lines; keep the symbols small |
| Licence click teaches nothing | `js/licences.js` | Info panel plus context (E4) | The interaction pays off | Medium-high | M | More UI in a calm section |
| Services mislabelled and duplicative | `index.html:116-129`, nav | D6–D10; E2; rename the nav item | Removes a false "product" signal and the repetition | High | S | Fewer "impressive" numbers early on |
| Section order | Whole page | E1 | Concrete content arrives earlier | High | M (CSS and scene triggers may depend on order) | Cross-section scripts and header theming need re-checking |
| Scroll length | About, funnel | E3 | ≈ 30% less scrolling to the same content | High | M | Slower, more cinematic pacing is lost |
| Funnel labels and heading | `index.html:214-235` | D19, D20, and D21 once the basis exists | One idea per row; the heading tells the story | Medium-high | XS–S | — |
| Jargon in Platform and Team | `:143-161`, `:249` | D11–D13, D23 | Users A–C follow along; User D still gets the codes | Medium | XS | Slightly more words |
| Explorer mobile table | Explorer `#tgrid` | E9 | Usable by touch | Medium-high (for the Explorer audience) | M | Two layouts to maintain |
| The pages don't connect | Both | E8, D28 | The Explorer explains the company's own minerals | Medium-high | M (deep links) | Adds AREMCA-specific tags to a neutral teaching tool |
| Contact has no purpose | `:258-279` | D24 | Tells people whether to write | Medium | XS | Requires an audience decision |

### P2: useful improvements

| Issue | Location | Solution | Impact | Effort |
| --- | --- | --- | --- | --- |
| Platform desktop dead-text frames, illegible Output image | `js/main.js:182-204`, `assets/img/platform-interface-*` | E6 | Medium | S–M |
| Explorer naming mismatch | Explorer H1 and nav | D25 | Medium | XS |
| Explorer hover instruction | Explorer table hint | D26 | Medium | XS |
| Explorer step 3 order, step 6 density | Explorer steps | E10 | Medium | S |
| Mobile price-chart labels collide | Explorer price step (Chart.js ticks) | Fewer ticks or rotated labels | Low-medium | XS |
| Atom-step grammar | Explorer template | D27 | Low | XS |
| Mobile team length | `.people` CSS | E12 | Medium (mobile) | S |
| Mobile Explorer header drops its name and home link | Explorer `.tnl` CSS | Keep a short "← AREMCA" | Medium | XS |
| Empty half-screens | About, before the funnel | Part of E3 | Medium | S |

### P3: optional refinements

- The Explorer loader runs on every visit (E11).
- The company intro takes 2.7 s once per session. Consider letting a click or keypress skip it.
- The header hides after a menu jump. Consider keeping it visible for about 1 s after a programmatic jump.
- Word-fill at 50% opacity in About. Consider starting at 70%, or only on desktop.
- Logo tap target is 29 px high on mobile. Pad it to 44 px.
- Unexplained K/L/M/N shell letters in the Explorer hero orbit. Add a caption or drop the letters.
- "NdPr" cell: add a title, "Neodymium–praseodymium mix (used in magnets)".
- Explorer chips: show the name on focus or hover ("Cu · Copper").

---

## G. What NOT to change

- **Accessibility foundations:** the skip link, the focus ring, the focus trap and Escape in the menu, `aria-pressed`
  on the licences, `role="img"` with labels on the canvases, live-region feedback on "Copy email", and zero axe
  violations.
- **The Metal Explorer's voice and layering.** The "kid" opening sentence, then "1 · The property", "2 · The science",
  "3 · Why industry chooses it". This is the model the company page should copy.
- **The Highlights cards** ("The gas that makes balloons float and voices squeaky…").
- **The mobile menu:** big targets, calm, with an obvious close button.
- **The contact section's single action:** one address and one copy button. Don't add a form you don't have.
- **The licence map's real geography** and the "Approximate locations" honesty.
- **The visual system:** navy and paper, the Geologica and Martian Mono type, the survey-line motif and the generous
  whitespace. Simplification here is about words and pacing, not style.
- **The cross-section as a concept.** It is the only place a beginner learns what exploration *is*. Shorten it and
  label it; don't delete it.
- **The Platform layered-stack idea** (layers of data on one map). Fix the readability gaps; keep the metaphor.
- **Reduced-motion behaviour:** all content is present without animation (`sheet-m-r-*.png`).
- **Management copy:** short, factual biographies.

---

## H. Top 10 improvements (ranked by comprehension gained per unit of effort)

1. **Hero says what and where.** "Exploring Kazakhstan for critical minerals." plus the archive/drill sub-line (D1,
   D2). *P0, XS.*
2. **One-line identity and audience decided by AREMCA**, then applied to Services, Contact and the meta (D6, D24).
   *P0, business decision.*
3. **Licence descriptors in plain metal names**, with the symbols kept small (D15–D18). *P1, XS.*
4. **Restore "Illustration, not survey data"** and drop the data-like labels (L01–L12, the live scale) (D22, E5).
   *P0, XS.*
5. **Funnel heading and single labels:** "How 174 targets became 4 priority sites." (D19, D20). *P1, XS.*
6. **Turn Services into "Why AREMCA" and remove duplicated figures** (D6–D10, E2). *P1, S.*
7. **Reorder: Licences earlier; cross-section step 03 → Platform** (E1). *P1, M.*
8. **Cut about 5 screens of scroll** from About, the funnel and the empty gaps (E3). *P1, M.*
9. **Licence selection shows an info panel** (E4), and **licence elements link to the Explorer** (E8). *P1, M.*
10. **Explorer works on phones:** a list or search mode, no hover instruction, one consistent name (E9, D25, D26).
    *P1–P2, M.*

---

## I. Final validation

| Question | Company page today | Company page after Top 10 | Metal Explorer today |
| --- | --- | --- | --- |
| 1. Purpose understood in 5 s? | **No.** The headline is abstract and the place is missing | Yes (*hypothesis*; test with 5 people) | **Mostly.** "Every element has a story…" is clear; the name mismatch costs a little |
| 2. Can an 8-year-old explain it? | No: "mountains and men in suits" | Likely: "they look for metals in Kazakhstan" | Yes: "you click an element and it tells you its story" |
| 3. Is the next action obvious? | Partly. The buttons exist, but "licences/platform" mean little; the contact has no purpose | Yes | Yes: "Explore the table" |
| 4. Impressive but unnecessary? | The 3D platform tilt (as built), the L01–L12 profiles, the live scale bar, the funnel's hero-size US$100M+, the word-fill | Reduced | The fake loader, the floating 3D crystals (decorative, low cost) |
| 5. Removable without loss? | The About H2 repeat, the Services duplicates, the empty half-screens, the double funnel labels | — | The loader; the symbol-only chips could gain names instead |
| 6. Usable without industry knowledge? | **No.** REE, HREE, Tier-1, JORC, NI 43-101, KAZ RC, QP, MIMMM, skarn, Zr–Nb–Mo | Yes, with the terms kept for experts | Mostly. The atom step is dense |
| 7. Credible and premium? | Premium, yes. Credible: at risk from the data-looking drawings without disclosure and the unexplained US$100M+ | Yes | Yes. Sources are visible |

**Bottom line:** the site is visually sophisticated and technically careful, but it asks the visitor to work out what
AREMCA is. Almost every fix in this report is a change of words or order, not of design. That means the premium
identity can stay exactly as it is.
