# Implementation plan: "Read the Ground" (2026-11-06)

Direction: `studio/design/DESIGN.md` (top section). Architecture unchanged: static HTML, `css/style.css`, the page
scripts in `js/`, vendored GSAP 3.13 / Lenis / three r128, no build step. `aremca-public/` and `dist/` are regenerated
with `node tools/build-dist.mjs` only at the end (the configured check fails while they are stale).

## Changes by file

- `index.html`: hero credit moves to the footer; beat 1 caption becomes an annotation (`fa-cap fa-note`); licence
  buttons gain a specimen image and caption; services lose their traces; footer gains the satellite/relief and
  specimen credits. Approved copy, ids, nav and section order unchanged.
- `css/style.css`: new type scale and `--ink-4`; quiet labels; the full-bleed opening; About statement; the large
  platform panel; site cards on the map foot; services list; management grid; footer credits.
- `js/archives.js`: the frame is the whole stage; the land is scanned away top to bottom by the read-line instead of
  lifted; statements in the lower third; beat 1 is a note; coordinates only on the left and bottom inside edges.
- `js/licences.js`: `measure()` learns the bottom card row (the camera frames Kazakhstan above it; pins avoid it).
- `js/main.js`: mask-line title rises, the read-line on service rules, no section-head parallax, no traces.
- `js/steps.js`: unchanged behaviour (larger panel is CSS).
- `tests/site.test.mjs`: updated only where the contract changes on purpose (credit location, beat 1 class, traces).
- Records: `studio/input/asset-register.json` (specimens; satellite attribution location), `studio/input/ASSETS.md`,
  `studio/input/CONTENT.md` (specimen captions, review), `studio/STATE.md`.

## Verification

`node --test tests/site.test.mjs`, `node scripts/checks.mjs`, `tools/qa/` (funnel-check, hero-ridge, nav-contrast,
map-check with GPU, page-weight, dist-smoke), `node scripts/visual-audit.mjs`, then up to three rounds of headed GPU
captures (1440, 1920, 768, 390, reduced motion) with an independent creative-director review each round.

## Critique rounds (independent creative-director reviewer each round; evidence in the session scratchpad)

**Round 1** (reviewer score 5.5/10; captures 1440, 768, 390, reduced motion, motion sheets). Fixed:
- Opening: the headline stays until the read-line takes it; pin 380svh (300 on phones) so each statement holds; a match
  beat (the sheet over the satellite at 62%, multiply, while the outline draws, then down to a trace); the target label
  on a copper leader from the outline's outermost point; the Sentinel note's rule only with the note; coordinates on
  night plates; the placeholder tag a one-line night annotation; a firmer grade and deeper foot on the valley; reduced
  motion cuts (200ms) with the valley hidden, so no double exposure.
- Line masks padded so descenders are not cut; "Let's talk." rises by line like every title; the About glint is
  capped at four words.
- Platform: the 540px sheet detail shown as a filed sheet on a dark desk instead of a thumbnail in a cream box; the
  tick is a progress rail; on narrow screens the panel is full gutter width over an opaque band.
- One horizon edge only (About), with the copper crest drawn along it; the other boundaries are straight cuts.
- Licences: on wide screens the title sits on the map, so one screen holds the country, the four pins and the cards;
  the legend keys the pins above the cards; card and pin light each other; specimens share one box; captions reserve
  two lines.
- Board: one vignette, per-portrait crops for similar head size and eye-line, the busy background behind one sitter
  softened; the advisory portrait at the board's size; two-up on phones.
- Funnel rows on hairlines instead of boxes, pending figures shown; services titles on one line, rows tighter, each
  figure inked in copper; scrollbar track and the Contact capsule follow the chapter under them.
- Weight: specimens at 120/240/520px (1440 with a licence selected: 2.99 MB, inside the 3 MB budget).

**Round 2** (a fresh reviewer, score 5/10; captures r2 and beats b2/b3). Fixed:
- Opening, one motion: the headline, descriptor and actions leave together before any picture changes; the copper
  survey line lifts the valley away (the owner's T-1) while the sheet settles from 1.1; the sheet becomes the satellite
  in one dissolve (the satellite comes up under it, the sheet stays over it multiplied until the outline is drawn): no
  wipes, no satellite-only beat, no clip-path. Captions rise 28px and fade like every title (the letter-by-letter
  write-on and its copper head are gone). Phones show the tall crop's full width, top-aligned, so the anomaly is framed.
  Coordinates on darker plates, inset 24px.
- Platform: each picture matches its step (the platform screen's two halves: the Russian page as received for 01, the
  fields read from it with confidence and review flags for 03; the title bar with "Test Case 001" and the side rail are
  cropped away); the magnetic survey recoloured into the palette with its order of values kept (D25); every picture
  full bleed (the desk still life went); below 1024px no sticky panel, the steps stacked with their pictures.
- Licences (wide): the title back above the map, so the map's height is the country's (about 870px wide at 1440, was
  about 430); tighter cards (caption without a rule, symbols at 10px); the ground's edges feathered wider (no
  trapezoid); names 16px; Astana shows; the Metal Explorer line left-aligned.
- Each middle chapter its own composition: Services a sticky title on the left with the four claims passing on the
  right; Management one row of four with the advisor fourth behind a hairline (two by two on narrower screens, no
  orphan); Contact ends on one mark (the outlined wordmark went).
- Funnel: the field takes the stage's full height; the four land on grid points with the field cleared around them.
- Motion: the About glint at most two words and the fill done by mid-screen; the edge keeps its rise but not the copper
  crest (copper for findings only).
- Tablets: titles about 58px, the About statement about 40px, the hero headline about 66px at 768.
- Weight (1440 with a licence selected 2.92 MB): the platform screen re-encoded from the deck original; 480px copies of
  two portraits in a srcset.
- Not done, and why: the valley stays the rest state (owner decision T-1); portraits keep colour on hover (D21);
  Contact stays on Brand Navy (D24); the funnel dots on a map outline need AREMCA's approval of an approximate layout;
  the sheet's softness on phones is the 848px placeholder's.

**Round 3, the last** (a fresh reviewer, score 6/10; captures r3, beats b8/b9, probe p2). Fixed:
- Opening pacing: the pin is 460svh (360 on phones); no empty beat (the lift starts as the headline's exit ends); each
  statement holds about 13% of the pin and the link about 19%; the land fades as it lifts; the sheet settles from 1.05.
  The phone picture is full height again (round 2's top-aligned crop left a slate band). The traced outline is dimmed
  where it passes under the statements; in the target label the formula recedes behind the place and the finding.
- Platform: exact crops of the platform screen (01 the archive page alone, 03 the field table with confidence and review
  chips, inset on night), at every width, so no toolbar, test-case selector or raw JSON shows; panels flat at 12px; the
  rail sits closer to the panel.
- Licences: a copper leader joins a lit card to its pin; pins larger (9px with a 22px ring). Platform's and Licences'
  labels clear the capsule when an anchor link lands on them.
- One numeral voice (funnel figures in Inter Tight 300 tabular); the board's roles on one baseline; the headline's
  tracking -0.035em; the survey grid quieter; the tablet subline in proportion.
- Not done, and why: Services stays a sticky title with the claims passing (round 2's composition; round 3's reviewer
  asked for a row of four, the reverse of round 2's ask); word-by-word statements in the opening (titles rise by line
  everywhere, one language); the edge amplitude (DEM transects, owner-approved T-5); the valley rest state (T-1); the
  placeholder tag stays while the traced outline shows (the outline is traced from the placeholder).

## Impeccable audit fixes (2026-11-24)

Brief: `studio/research/IMPECCABLE_AUDIT_FIX_PROMPT.md` (audit 13/20; steps 1 to 9). Refinement only: copy, section
order, the three tiers and the Explorer's data colours unchanged. Changes by file:

- `css/style.css`: `--copper-text`, `--scrim-1..4`, `--r-l` as a clamp; Evaluate on `--map-bg` with an edge; sources as
  ruled columns; navy labels to Ink; `.fig`, kickers and codes off copper; hairline columns (Why AREMCA, factors); the
  combine ledger; Method subgrid from 900px; one radius rule; 44px nav, logo and licence-link targets; the hero's second
  line Paper 2 with a Scrim 2 shadow.
- `index.html`: edges for Evaluate (47.12), Management (47.16) and Contact (47.18); the licences head as `.sec-split`;
  sentence-case titles (letter case only, recorded in `studio/input/CONTENT.md`); 240px logo renditions by `srcset`.
- `js/terrain.js`: a soft knee on neighbour brightness (the pale sheet over the Ustyurt plateau); stills re-rendered.
- `metal-explorer/index.html`: one override block (company measure, section tops, copper for interface blue, 6px
  controls, 44px targets, 11px floor, plain empty state, header links in the capsule's type with an active dot); two
  dead rules (gradient text, blue glow) removed.
- `assets/img/logo-*-240.webp` and `assets/terrain/still-*.webp`, with `studio/input/asset-register.json`.
- `tests/site.test.mjs`: the four titles in sentence case; four edges, each its own transect.
- Docs: `DESIGN.md`, `.impeccable/design.json`, `.impeccable/surfaces/index-html.md`, the top note of
  `studio/design/DESIGN.md`.

Review rounds (one independent reviewer, `studio/reviews/AUDIT_2026-11-24.md`):

- Round 1 (13 → 15/20; defects F1 to F3): the hero summary on short phones gets its own Scrim 3 shade (it fell to 1.5:1
  over the horizon at 360 × 740); the Explorer's copper focus token now beats the base skin's `html[data-theme] body`,
  links, disclosures and fields share the button ring, and the trail's steps lose their yellow ring; the series ranges
  ("57-71", "89-103") wrap after the hyphen in the mid-width table.
- Round 2 (16/20; F4, F5): table symbols keep 11px in the collapsed and phone views; the full table drops its 560px
  minimum from 600px (it scrolled sideways by up to 32px at 600 to 630); a stale code comment corrected.
- Round 3 (16/20; F6, F7; the last round the workflow allows): fixed after the round and checked here, not by the
  reviewer. The collapsed table's cells keep 24px height in narrow containers (the round-2 change had left them 22px
  at 600 to 607px; axe target-size 88 → 0); the info tile's atomic mass goes from 10 to 11px.

Verification: `scripts/checks.mjs`, `tools/build-dist.mjs --check` (drift reported, not regenerated), the QA tools on
the GPU (map, funnel, Explorer, page weight), a rendered sweep (1440/1024/390, reduced motion, no JS), the Impeccable
detector, the visual audit, one independent review.

