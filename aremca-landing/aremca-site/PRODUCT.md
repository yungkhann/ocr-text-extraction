# Product

<!-- impeccable:product-schema 1 -->

> Written on 2026-10-23 from existing project context only: `README.md`, `metal-explorer/README.md`, the page copy, and
> the first Impeccable audit. There was no interview. Facts marked *(inferred)* come from the code and copy, not from
> the AREMCA team. Confirm them before using them to justify design decisions.

## Platform

web

## Users

- **Investors, partners and institutions** evaluating AREMCA. They read the company page (`index.html`) to understand
  what AREMCA does, where its licences are, and who runs it. All copy on that page comes from
  `docs/reference/AREMCA_Pitch_Deck.pptx`.
- **Curious non-specialists** using the Metal Explorer (`metal-explorer/`) to learn what an element is, where it comes
  from and what it is worth. The data field for the opening sentence is named `kid`, and the copy uses plain,
  school-level explanations, so the reading level is deliberately low *(inferred)*.
- **Visitors moving between the two pages.** The main menu links to the Explorer, and the Explorer's logo and
  "AREMCA home" link go back.

## Product Purpose

The site presents AREMCA, a critical-minerals exploration company (London, UK and Astana, KZ), and its claim of
"data-driven exploration across Central Asia". The Metal Explorer is an educational companion. It is an interactive
periodic table of all 118 elements, and each element has a story: history, atom and science, uses, future
technologies, supply map and price story.

Success, as far as the project records it: visitors understand AREMCA's proposition and licences, and the Explorer
makes element supply and pricing understandable *(inferred; no metrics are defined)*.

## Positioning

AREMCA pairs a proprietary AI platform with in-country expertise. The platform is built on Soviet-era geological
archives (about 50 million pages, read in the original Russian) and modern remote sensing. The company page states
seven years of in-country expertise. It frames the platform as Ingest (Soviet state archives), Fuse (modern signals)
and Output (drill-ready targets aligned to JORC, NI 43-101 and KAZ RC).

## Operating Context

- Plain HTML, CSS and JavaScript. There is no build step. Libraries load from public CDNs: three.js, d3, topojson and
  Lenis on the main page; Chart.js, three.js and globe.gl in the Explorer.
- The Explorer is a single self-contained file (`metal-explorer/index.html`, about 1.1 MB) with its data and logo
  inlined. `metal-explorer/assets/metals-data.json` is a reference copy that the page does not load.
- `aremca-public/` is a deploy copy of the site, and `dist/` holds single-file standalone builds. Both are manual
  copies, so they drift unless updated together.
- The globe needs the page to be served over HTTP. WebGL features fall back to flat maps when unavailable.

## Capabilities and Constraints

- **Company page:** hero, About, Services, Platform, Active licences (interactive 3D globe of Kazakhstan with four
  licence cards), traction stats, management and advisory board, contact (email only, no form).
- **Metal Explorer:** periodic table picker, highlights row, eight-step learning trail per element (Meet it, History,
  Atom & science, Superpowers, Where it's used, Future tech, Where it comes from, Price story), supply map or globe
  by reserves, mining or processing, country rankings, price charts and comparisons.
- **Data provenance:**
  - Prices are USGS Mineral Commodity Summaries annual averages for 2016 to 2025, converted to US$/kg.
  - Element properties come from the *mendeleev* data set (CRC Handbook values).
  - History comes from published histories.
  - "Live price" links go out to Shanghai Metals Market.
  - The Explorer must keep showing its sources.
- **Open items** (listed in `README.md`): licence names on the globe markers, real licence centroids, a
  higher-resolution hero photo, office addresses, and the hero headline that reads as unfinished.

## Brand Commitments

- The name is **AREMCA**. The logo and emblem assets are in `assets/img/` and `metal-explorer/assets/`.
- The company page deliberately follows the layout and card language of londonexpertise.com and the motion language of
  lusion.co (stated in `README.md`). The coloured base rule on cards is intentional and is not an anti-pattern here.
- The voice is plain, confident and concrete, with no hype words. The Explorer explains things with everyday
  analogies.

## Evidence on Hand

- **Pitch deck:** `docs/reference/AREMCA_Pitch_Deck.pptx`, the source of all company copy.
- **Team:** real portraits and biographies (`assets/img/team-*.jpg`).
- **Licences:**
  - Four priority sites: Sayak, Kyzylsay, Tleumbet and Ishimski.
  - Mineral descriptors come from the deck.
  - Marker positions were read from a map, not from survey coordinates.
- **Traction figures:** 174 targets surveyed, 19 sites explored, 4 priority sites, US$100M+ identified value.
- **Explorer datasets:** USGS MCS 2026 snapshot (as of 2026-02-06), plus discovery case files that each list their
  sources.
- **What does not exist:** no customer testimonials, no press, no contact form, no office addresses. Do not invent
  them.

## Product Principles

1. **Evidence before hype.** Every figure traces to the deck, USGS, or a named data set, and sources stay visible.
2. **Plain language first.** Explain with everyday analogies, and let the detail sit one step deeper.
3. **One AREMCA.** The Explorer is part of the AREMCA site, not a separate product. It shares the gold, serif and card
   language.
4. **Factual content is fixed.** Design work does not change data, figures or claims without the AREMCA team's sign-off.

## Accessibility & Inclusion

- Target: WCAG 2.2 AA for both pages *(inferred from the audit's use of WCAG criteria; no standard was set by the
  team)*.
- Respect `prefers-reduced-motion`. Animations that loop or advance on their own must be pausable (WCAG 2.2.2).
- Everything must be operable by keyboard, with focus that stays put or moves on purpose after each selection.
- Content must work from 360 px phones to wide desktops.
