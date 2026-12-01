# 04 · Implementation plan

How to build the concept in `03-redesign-concept.md` in this repository: plain HTML, CSS and JS, no build step, with
the vendored GSAP 3, ScrollTrigger, SplitText and Lenis (three.js r128 is used only by the licences map). No new
libraries.

## 1. Ground rules for the build

1. **Copy:** no new words. Every visible string, `alt`, `aria-label` and `title` already exists in `index.html` or
   `studio/input/CONTENT.md`. Moving a string between sections is allowed (the archive captions move from `#about` to
   `#hero`). Check with the two text snapshots from `studio/research/TRIONN_FULL_PROMPT.md` §2:
   - the set snapshot must not change;
   - the strict snapshot may differ only in order, and by the removed preloader line.
2. **Facts:** nothing outside `CONTENT.md`. The placeholder tag stays on the archive sheet until AREMCA sends the real
   Sayak sheet.
3. **Kept untouched (logic):** `js/funnel.js`, `js/licences.js`, `js/terrain.js`. Only their containers' styles change.
4. **Funnel rule:** never pre-translate `.fz-step` downward (funnel.js measures overflow to decide whether the stage
   fits). Use opacity or a bottom-hinged rotation.
5. **Browser automation:**
   - one Playwright browser and one page at a time, closed in `finally`;
   - `--disable-gpu` and no SwiftShader flags; the terrain only through the Metal GPU preload from
     `studio/research/EARTH_AI_REDESIGN_PROMPT.md`;
   - a CPU watchdog;
   - QA output stays in the session scratchpad.
6. **Delivery:** no commit, push or deploy. `aremca-public/` and `dist/` are regenerated (`node tools/build-dist.mjs`)
   only when the owner asks, or as the final step of an approved build.

## 2. Files

| File | Change |
| --- | --- |
| `index.html` | **Hero:** the Descent stage (the `#fa` markup moves in). **About:** statement only. **Platform:** steps markup. **Services:** columns. Horizon edge SVGs at four boundaries. **Header:** capsule markup. **Removed:** `#intro`, `.hero-dust`, `.hero-lines`, `.band`, `.cols` |
| `css/style.css` | New tokens (03 §2). Rewritten: header, buttons, hero/Descent, About, Platform, Services, edges, Contact. Restyled: funnel, licences, management (logic-bound selectors kept). Geologica `@font-face` removed. Reduced-motion and no-JS tiers for each scene |
| `js/main.js` | **Removed:** preloader, hero masks/arcs/dust, marquee, Platform strip, pointer ring, magnetic buttons. **Added:** write-head helper, horizon-edge scrub, section-title entrance, Services column focus, capsule active-link dot. **Kept:** header theme, mobile menu, in-page links, copy email, portrait hover |
| `js/archives.js` | Extended into the Descent: beat 0 (land), the upward lift wipe, the night band, the letter-scrubbed captions, the exit. Its no-JS and reduced-motion tiers are kept |
| `js/steps.js` (new) | The Platform sticky steps (desktop) and swipe row (phones) |
| `js/survey-grid.js` (new) | The About background canvas |
| `tools/make-sayak.py` | New flag `--profiles-only <out.json>`: four W–E transects of the Copernicus DEM across the Sayak footprint |
| `assets/sayak/profiles.json` (new) | The transects, with the path strings pasted into the four edge SVGs |
| `studio/input/asset-register.json`, `CONTENT.md`, `DECISION_REGISTER.md`, `STATE.md` | A few lines each: profiles registered; the preloader row marked removed; T-1 to T-5 recorded; state |
| `DESIGN.md` | Replaced at the end with the shipped system (Impeccable `document`) |
| `tests/site.test.mjs` | Updated only where markup moves on purpose (§7) |

## 3. Phases

Each phase ends with one focused check. Fix what fails before moving on; report in a few lines.

### Phase 0 · Baseline (S)

- Save the text snapshots (strict and set) of today's `index.html` to the scratchpad.
- Run `node --test tests/site.test.mjs` and `node tools/build-dist.mjs --check`; record the results.
- Capture today's page at 1440×900 and 390×844 (scratchpad only) for the before/after.

### Phase 1 · System: tokens, type, grid, buttons, capsule, removals (M)

**Impeccable:** `typeset` and `layout`, then `craft-floor.md` before the first edit.

1. **Tokens.** Replace the `:root` block with 03 §2 tokens. Keep the names that tests and modules read (`--ink`,
   `--paper`, `--night`, `--copper`, `--copper-hi`, `--map-bg`, `--ease`); add `--ink-3`, `--margin`, `--gutter`,
   `--cols`, `--r-s`, `--r-l`, `--edge-h`, `--ease-q`, `--d-*`.
2. **Type.** Remove the Geologica `@font-face` and its preload. Set `--sans` and `--grot` to Inter Tight. Apply the
   type table (03 §2.2) to `h1, .h2, .h3, .lead, p, .kicker, .mono`. Martian Mono labels use `font-stretch: 87.5%`.
3. **Grid.**
   `.wrap{padding-inline:var(--margin)} .grid{display:grid;grid-template-columns:repeat(var(--cols),1fr);column-gap:var(--gutter)}`,
   with `--cols:4` below 768 px.
4. **Buttons.** One component used by the header CTA, the hero actions, the Contact email and Copy email:

   ```css
   .btn{position:relative;isolation:isolate;overflow:hidden;display:inline-flex;align-items:center;gap:.7em;
     min-height:44px;padding:0 22px;border-radius:var(--r-s);background:var(--btn-bg);color:var(--btn-fg);
     font:500 11px/1 var(--mono);font-stretch:87.5%;letter-spacing:.14em;text-transform:uppercase}
   .btn::before{content:"";position:absolute;inset:-1px;z-index:-1;background:var(--btn-wipe);
     transform:translate3d(0,101%,0);transition:transform var(--d-fill) var(--ease)}
   @media (hover:hover) and (pointer:fine){
     .btn:hover::before{transform:none}
     .btn:hover{color:var(--btn-fg-on);transition:color var(--d-colour) var(--ease-q)}}
   .btn:focus-visible::before{transform:none}
   .btn:focus-visible{color:var(--btn-fg-on);outline:2px solid var(--focus);outline-offset:3px}
   [data-theme=light] .btn-primary{--btn-bg:var(--navy);--btn-fg:#fff;--btn-wipe:var(--copper-hi);--btn-fg-on:var(--night)}
   [data-theme=dark]  .btn-primary{--btn-bg:var(--copper-hi);--btn-fg:var(--night);--btn-wipe:var(--paper);--btn-fg-on:var(--night)}
   .btn-ghost{--btn-bg:transparent;--btn-fg:currentColor;--btn-wipe:var(--surface);--btn-fg-on:var(--ink);box-shadow:inset 0 0 0 1px currentColor}
   @media (prefers-reduced-motion:reduce){.btn::before{transition:none}}
   ```

5. **Capsule header.**
   - The `.site-header` rule keeps `transition:translate .6s var(--ease)` and **no** colour, background or opacity
     transition (test).
   - The inner `.hdr-in` becomes the capsule: `max-width:1040px; margin:20px auto 0; height:60px; border-radius:10px;
     backdrop-filter:blur(14px) saturate(140%)`, with the glass colour set by `[data-theme]`.
   - "Contact us" stays the last `<li>` of `#nav`, so the navigation test is unchanged; only its link gets
     `class="btn btn-primary"`.
   - Active-link dot: an IntersectionObserver on the sections toggles `aria-current="true"` on the matching link; CSS
     draws a 4 px copper dot under it.
6. **Mobile drawer.** Restyle the existing menu as the right-hand night-glass panel (03 §5.0). Links fade letter by letter
   with SplitText (12 ms stagger, opacity only), and the two buttons sit at the bottom. Keep the existing open, close,
   Escape and focus code.
7. **Removals.**
   - Delete `#intro` and its script and styles, plus the `intro-on` code in the head `<script>` (keep the `js`/`no-js`
     switch).
   - Delete `.hero-dust` with its canvas code, `.hero-lines`, the `.band` marquee, the `.cols` hairlines, the pointer
     ring and the magnetic code.
   - In `CONTENT.md`, mark the Preloader row removed.

**Check:** tests pass (expect only the intended failures of §7, which are fixed in Phase 2); the capsule at 1440, 768
and 390; the drawer open and Escape; `tools/qa/nav-contrast.mjs`.

### Phase 2 · The Descent (L)

**Impeccable:** `animate` (motion), then `adapt` (phones).

**Markup.** `#hero` holds one track:

```html
<section class="hero" id="hero" data-theme="light" aria-labelledby="heroH">
  <div class="fa" id="fa"><div class="fa-track"><div class="fa-stage">
    <div class="ds-land">                                    <!-- beat 0: today's hero, full bleed -->
      <img class="hero-sky" …>                               <!-- sky layer (behind) -->
      <h1 class="hero-h" id="heroH">…three existing lines…</h1>
      <img class="hero-land" …>                              <!-- land layer, in front of the h1 -->
      <div class="ds-chip"><p class="hero-desc"><span>Four priority sites in Kazakhstan: …</span></p>
        <div class="hero-actions">…the two existing links as .btn…</div></div>
      <p class="hero-cities" aria-hidden="true">LONDON · ASTANA</p>
      <span class="ds-cue" aria-hidden="true"><i></i></span>
    </div>
    …today's .fa-ticks, .fa-frame (map, sat, ghost, zone, fx, line, tag, target), .fa-grat, unchanged…
    <div class="ds-band"><div class="fa-caps">…the four existing .fa-cap paragraphs…</div></div>
  </div></div>
  <p class="wrap fa-credit">…existing Copernicus credit…</p></div>
</section>
```

The h1 stays the first heading of `#hero`, and the descriptor and actions stay inside `#hero`, so the first-screen test
is unchanged.

**Layering (z-index, bottom to top):**

1. `.fa-frame` (sheet, satellite, ghost, outline);
2. `.ds-land` (sky, h1, land);
3. `.fa-line`;
4. `.ds-band`;
5. the chip, cue and tag.

The land layer is above the h1, so the headline sinks *behind* the ridge (`tools/qa/hero-ridge.mjs` checks the resting
clearance).

**The score** (`js/archives.js`): replace `score()` and the caption slots with the beat script of 03 §5.1. The track is
`400vh` on desktop and `340vh` on phones.

```js
const CAP=[.20,.46,.60,.78];             // caption slots: archive, satellite, read again, link
function score(p){return{
  sink:ramp(p,.04,.14), chip:ramp(p,.02,.08),            // h1 behind the ridge; descriptor and actions out
  band:ramp(p,.12,.20), lift:ramp(p,.12,.20),            // night band up; copper line upward: land → sheet
  wipe:ramp(p,.38,.46),                                  // existing downward scan: sheet → satellite
  ghost:ramp(p,.60,.66), draw:ramp(p,.64,.76),           // archive ghost 25%; outline draws
  zoom:ramp(p,.78,.90), label:ramp(p,.86,.92),           // camera to the target; label
  exit:ramp(p,.92,1)};}                                   // stage sinks under About's edge
// beat 0 paint (new):
//   h1 lines translateY(sink*60%) and stay behind .hero-land;
//   .ds-chip opacity 1-chip; sky brightness 1-.15*sink;
//   .ds-land clip-path: inset(0 0 ${lift*100}% 0); .fa-line top = (1-lift)*100% during the lift;
//   .ds-band translateY((1-band)*100%); stage translateY(exit*-30%) ... (the existing paint for everything else)
```

**Captions with the write head (by letter, scrubbed):** split each `.fa-cap` with SplitText (`chars`, class `c`). For
the active slot's local progress *t*:

- letter *i* of *n* becomes visible as *t* passes `i/n·0.35`, with `pow2.out`;
- the front 3 letters are copper-hi, the rest paper;
- hold until *t* = 0.8;
- fade out letter by letter with `pow2.in`.

Write opacity and colour directly, as funnel.js and archives.js do. Visually hidden captions stay in the DOM and are not
`display:none` (screen readers read all four).

**Exit.** About's horizon edge (Phase 3) rises over the stage while `exit` sinks the stage by 30%.

**Phones (≤ 599 px):**

- the tall crops (`archive-tall-900`, `satellite-tall-900`);
- `object-position` set so the valley's lake stays in frame;
- the band is 38svh and the captions `clamp(26px, 7.4vw, 32px)`;
- the coordinates move to the band's top edge;
- stage height `100svh`.

**Reduced motion:** add `fa-still`. Beat 0 is static; the four stills cross-fade at `STILL` thresholds; no lift, no
sink, no exit; the captions are fully shown when active. **No JS:** today's side-by-side layout, below a static beat 0.

**Check:**

- tests (§7 updated);
- `tools/qa/hero-ridge.mjs`;
- `tools/qa/scroll-states.mjs` in both motion tiers at 1440 and 390;
- `tools/qa/dist-smoke.mjs` (expect its archive check to need the new location: §7);
- a look at beats 0 to 4 at 1440, 1920 and 390.

### Phase 3 · Horizon edges (S)

1. **Data.** Add `--profiles-only out.json` to `tools/make-sayak.py`:
   - read the Copernicus DEM GLO-30 COG over the footprint in `studio/input/geo/sayak-footprint.json` (the same source
     and range requests as the hillshade);
   - sample four W–E transects at 47.12, 47.14, 47.16 and 47.18°N with 160 points each;
   - smooth with a 3-point mean and normalise to y ∈ [10, 100] in a `0 0 1600 100` viewBox (100 is the baseline);
   - write the four `d` strings plus metadata (latitudes, min/max elevation, date, source) to
     `assets/sayak/profiles.json`.
2. **Markup.** Paste one `d` string into each edge, as the first child of `#about`, `#traction`, `#services` and
   `#contact`:

   ```html
   <div class="edge" aria-hidden="true"><svg viewBox="0 0 1600 100" preserveAspectRatio="none"
     focusable="false"><path d="M0 100 L0 64 L10 61 … L1600 58 L1600 100 Z"/></svg></div>
   ```

3. **CSS.**

   ```css
   .edge{position:absolute;inset:0 0 auto;height:var(--edge-h);transform:translateY(-99%);pointer-events:none;z-index:3}
   .edge svg{display:block;width:100%;height:100%;transform-origin:50% 100%;transform:scaleY(var(--rise,1))}
   .edge path{fill:var(--edge-fill)}  /* the section's own ground: white, or night */
   ```

4. **JS** (main.js; only when motion is allowed):

   ```js
   document.querySelectorAll('.edge').forEach(e=>{
     e.style.setProperty('--rise',0);
     ScrollTrigger.create({trigger:e.parentElement,start:'top bottom',end:'top 30%',scrub:true,
       onUpdate:st=>e.style.setProperty('--rise',st.progress.toFixed(3))});
   });
   ```

   Under reduced motion and without JS, `--rise` stays at 1: a static profile.
5. **Register** the profiles (source Copernicus DEM GLO-30, the same notice as the hillshade, decorative and derived).

**Check:** the four boundaries at 1440 and 390, scrolled through; no gap line between edge and section (overlap by 1%);
content padding ≥ `--edge-h`.

### Phase 4 · About: the statement and the survey grid (M)

1. **Markup:** the eyebrow, h2 and statement (`<p class="fill lead" id="fill">`) and `.sign` stay; `#fa` has moved out.
   Add `<canvas class="sgrid" aria-hidden="true"></canvas>` as the first child after the edge.
2. **Write-head helper** (main.js), shared by About, the Platform steps and "Let's talk.":

   ```js
   function writeHead(el,{by='word',start='top 75%',end='center 40%'}={}){
     const s=SplitText.create(el,{type:by==='word'?'words':'words,chars',wordsClass:'w',charsClass:'c'});
     const u=by==='word'?s.words:s.chars;let lit=0;el.classList.add('wh');
     ScrollTrigger.create({trigger:el,start,end,scrub:true,onUpdate(st){
       const k=Math.round(st.progress*u.length);if(k===lit)return;
       const a=Math.min(k,lit),b=Math.max(k,lit);
       for(let i=a;i<b;i++){u[i].style.setProperty('--d',`${(i-a)*14}ms`);u[i].classList.toggle('on',i<k);}
       lit=k;}});
   }
   ```

   ```css
   .fill .w{opacity:1;color:var(--ink-2);transition:color .4s var(--ease-q)}       /* readable before it fills (test) */
   .wh .on{color:var(--ink);animation:head .5s var(--ease-q) var(--d,0ms) both}
   @keyframes head{0%{color:var(--ink-2)}30%{color:var(--copper)}100%{color:var(--ink)}}
   [data-theme=dark] .wh .w,[data-theme=dark] .wh .c{color:var(--paper-2)}
   [data-theme=dark] .wh .on{color:var(--paper);animation-name:head-n}
   @keyframes head-n{0%{color:var(--paper-2)}30%{color:var(--copper-hi)}100%{color:var(--paper)}}
   @media (prefers-reduced-motion:reduce){.wh .w,.wh .c{color:inherit!important;animation:none!important}}
   ```

3. **Survey grid** (`js/survey-grid.js`, about 120 lines):
   - **Lattice:** 72 px desktop, 48 px phones, centred, at DPR 1. A station is a 2 × 2 px square in `--line-strong`;
     the connectors between neighbours are 1 px at 35% alpha. Draw both once to an offscreen canvas when the size
     changes.
   - **Anomaly:** a 16 × 16 `ImageData` alpha mask of two Gaussian blobs drifting on Lissajous paths (periods 23 s and
     31 s), scaled to the canvas with smoothing. Each frame, composite a copper-tinted copy of the station layer
     through the mask (`destination-in`) over the base layer.
   - **Flight lines:** every 2.5 to 4 s (at most two at once), a 140 px horizontal gradient streak runs along a random
     lattice row over 3.5 s (`power1.in`), fading out over its last 0.5 s.
   - **Budget:** at most 30 fps (skip frames by time); run only while visible (IntersectionObserver) and while
     `!document.hidden`; under reduced motion, draw one frame with the anomaly fixed at 65% / 40% and no flight lines.
     Target ≤ 2 ms per frame at 1440×900.
4. **Drift:** `gsap.fromTo('.about-in',{y:()=>spare*.12},{y:()=>-spare*.12,ease:'none',scrollTrigger:{trigger:'#about',start:'top bottom',end:'bottom top',scrub:true}})`.

**Check:** the readable-before-fill test; a performance trace of 5 s scrolling About (no long task > 50 ms); reduced
motion shows the inked text and a static grid.

### Phase 5 · Platform: the sticky steps (M)

**Markup:**

```html
<section class="platform" id="platform" data-theme="light" aria-labelledby="platformH">
  <div class="wrap sec-head center"><p class="kicker">Our platform</p><h2 class="h2 split" id="platformH">From archive to drill target.</h2></div>
  <div class="wrap grid pf">
    <div class="pf-list">
      <p class="odo mono" aria-hidden="true"><span class="odo-col"><i>01</i><i>02</i><i>03</i></span>/03</p>
      <article class="pf-step" data-i="0">…existing .pf-k, h3, p…</article>  …×3
    </div>
    <div class="pf-media"><div class="pf-panel">
      <figure class="pf-fig" data-i="0">…existing archive detail img…</figure> …×3 (existing images and alt text)
      <span class="pf-tick" aria-hidden="true"></span>
    </div></div>
  </div>
</section>
```

The digits `01 02 03` already exist in the steps (`.idx`), so the odometer adds no new words; it is aria-hidden.

**Desktop (≥ 1024 px) behaviour** (`js/steps.js`):

```js
steps.forEach((s,i)=>ScrollTrigger.create({trigger:s,start:'top 45%',end:'bottom 45%',
  onToggle:st=>st.isActive&&activate(i)}));
function activate(i){
  if(i===cur)return;cur=i;
  figs.forEach((f,j)=>f.classList.toggle('on',j<=i));     // stacked: clip-path inset(100% 0 0 0) → inset(0), 0.9 s expo-out
  gsap.to(tick,{top:`${25+50*i/(n-1)}%`,duration:1,ease:'expo.out'});
  gsap.to(odo,{yPercent:-100*i/n,duration:1,ease:'expo.out'});
}
```

- `.pf-media` is `position:sticky; top:calc(var(--hdr) + 24px); height:68vh`, and each `.pf-step` is `min-height:52vh`.
- Each step body uses `writeHead(p,{by:'word',start:'top 70%',end:'top 40%'})`.
- The tick is a 10 px copper triangle on a 24 px hairline, on the panel's left edge.

**Phones (< 1024 px):**

- the panel sits on top (56vh) and the steps are a `scroll-snap-type:x mandatory` row of 86vw cards;
- prev/next buttons call `scrollBy({left:±card})`;
- an IntersectionObserver (`threshold:.6`) picks the active card, which drives the same `activate(i)`;
- the tick runs along the panel's bottom edge (`left` instead of `top`).

**Reduced motion:** `.pf` becomes a plain stack: each figure above its step, all inked, no sticky, no wipes.

**Check:** keyboard (Tab reaches the prev/next buttons and the abbreviations); 1440, 1280×720 (the sticky fits), 768
and 390; the abbreviation-expansion test.

### Phase 6 · Funnel and licences: restyle only (S)

- **Funnel:** night ground and the top horizon edge. Re-type `.fz-*` to the tokens. The `.fz-step` entrance is opacity
  only, or a bottom-hinged tilt: **no downward translate**. Run `tools/qa/funnel-check.mjs` in both motion tiers at
  1440, 1280×720, 768 and 390 (`active:true` expected in motion tiers).
- **Licences:** re-type `.sites` rows (names in Inter Tight 22 px, metals in body, descriptors in mono); copper marker on
  `[aria-pressed=true]`; hairline separators. Do not touch `.lx-map` or its scripts. Run `tools/qa/map-check.mjs` with
  the GPU preload, and report its stale `#geo` crash and 3-frame cut as pre-existing.

### Phase 7 · Services, Management, Contact (M)

- **Services:** an `ol.svc` of four `li` columns (existing index, h3, text, trace).
  - CSS: `display:flex; gap:0`, hairline borders; `li{flex:1;transition:flex-grow var(--d-fill) var(--ease)}`.
  - Inside `(hover:hover)`: `li:hover, li:focus-within{flex-grow:1.4}`; give each `li` `tabindex="0"` so keyboard focus
    expands it too.
  - The trace draws on expansion (`stroke-dashoffset 1 → 0`, 0.9 s) and is drawn by default on phones and under reduced
    motion.
  - Phones: a scroll-snap row of 84vw cards with an index row that tracks the visible card.
- **Management:** the lattice.
  - `.people` becomes a grid with 1 px hairline cells. The crosshairs are four `::before`/`::after` 9 px crosses at the
    cell corners, drawn with linear gradients, not glyphs.
  - Keep the portrait colour hover and `data-colour` logic.
  - Cascade: opacity plus `scale .97 → 1`, 1 s expo-out, 100 ms stagger, once.
- **Contact:**
  - The edge on top. "Let's talk." gets `writeHead(el,{by:'char',start:'top 85%',end:'top 45%'})`.
  - `#mail` gets `class="mail btn btn-primary"` (with a large type variant); `#copy` gets `class="btn btn-ghost"`. The
    copy logic and live region are unchanged.
  - The wordmark stays aria-hidden at 6% opacity outline.

**Check:** the Services keyboard path; copy email (the status text appears); the portrait hover; tests.

### Phase 8 · Phone pass (S)

**Impeccable:** `adapt`.

Walk 390×844 and 360×740, top to bottom:

- touch targets ≥ 44 px;
- no horizontal overflow (`document.documentElement.scrollWidth === innerWidth`);
- the band captions fit in two to three lines;
- the drawer scrolls;
- the swipe rows snap and their index rows track;
- the edges are 28 px high.

Then 768×1024 and a narrow landscape (844×390): the Descent must not crop the h1. Below 600 px of window height, drop
the pins to static stacks (the same as reduced motion), as archives.js does for small heights.

### Phase 9 · Review, polish, record (M)

1. **Engineering:**
   - `node scripts/checks.mjs` (all `studio.config.json` checks);
   - `node --test tests/site.test.mjs`;
   - `node scripts/assets.mjs` (expect only the known placeholder-sheet failure).
2. **Browser** (one browser, scratchpad output):
   - `scroll-states`, `hero-ridge`, `nav-contrast`, `funnel-check`, `page-weight`, `dist-smoke` (after regeneration),
     `map-check` (GPU preload);
   - axe at 1440 and 390 in both motion tiers.
3. **Impeccable** `critique` and `audit` on `index.html`; fix defects, not preferences. Then `optimize` (§5 budgets) and
   `polish`.
4. **frontend-design self-review:** does the page read as AREMCA's and nobody else's? Remove one accessory if anything
   is decorative without meaning.
5. **Records:**
   - `DESIGN.md` regenerated from the shipped code (Impeccable `document`);
   - a few lines each in `CONTENT.md` (moved captions, preloader removed), `DECISION_REGISTER.md` (T-1 to T-5) and
     `STATE.md`.
6. **Regenerate** `aremca-public/` and `dist/` with `node tools/build-dist.mjs`, and confirm
   `node tools/build-dist.mjs --check`.

## 4. Load order and module boundaries

```html
<script src="js/vendor/gsap.min.js" defer></script>
<script src="js/vendor/ScrollTrigger.min.js" defer></script>
<script src="js/vendor/SplitText.min.js" defer></script>
<script src="js/vendor/lenis.min.js" defer></script>
<script src="js/main.js" defer></script>          <!-- system: header, menu, links, buttons, write head, edges, reveals -->
<script src="js/archives.js" defer></script>      <!-- the Descent (own rAF; no GSAP dependency) -->
<script src="js/survey-grid.js" defer></script>   <!-- About canvas -->
<script src="js/steps.js" defer></script>         <!-- Platform -->
<script src="js/funnel.js" defer></script>
<script src="js/terrain.js" defer></script>       <!-- optional later: inject when #licences is within 150% of the viewport -->
<script src="js/licences.js" defer></script>
```

Each scene module owns its section, does nothing when its root is missing, stops off screen, and has the three tiers
(motion, reduced, no JS). `main.js` exposes `window.AREMCA.writeHead` for `steps.js`.

## 5. Performance budgets

| Measure | Budget | How |
| --- | --- | --- |
| Transfer at load, 1440 at 2× | ≤ 2.6 MB (config budget 3.0 MB) | Preloader emblem, dust script and two Geologica files removed; Descent beats 1 to 4 prime only when the track is within 120% (existing) |
| DOMContentLoaded (lab) | ≤ 1.5 s local | Unchanged script set, smaller CSS |
| Largest paint | the hero sky/land, preloaded | Existing `<link rel=preload>` |
| Layout shift | ≤ 0.02 | Intrinsic sizes on every image; edges absolutely positioned |
| Scroll frame cost | no long task > 50 ms; p95 frame ≤ 16 ms at 1440 | Only transform, opacity, clip-path, scaleY and colour change; one rAF per active module |
| Canvas | ≤ 2 ms per frame, ≤ 30 fps, off when hidden | survey-grid rules |
| Decoded image memory | ≤ today's | The same three 2400 px images; the hero photo replaces nothing new |
| Optional win | −603 KB of JS at load | Lazy-inject three.js when the licences section approaches (later step; check that `dist-smoke` still passes) |

## 6. Accessibility checklist (build to it, verify at the end)

- Every resting text colour meets AA (03 §2.1). The copper write head is transient, at ≥ 26 px only.
- Focus rings show on every control in both themes; the drawer traps focus; Escape closes it.
- The skip link lands on `#about`, past the 400vh stage.
- Captions are real text and are never `display:none`; the stage images keep their alt text.
- Reduced motion: no pins, scrubs, wipes, comets or letter fades; Lenis off.
- No-JS: every section readable in flow (today's no-JS tiers, extended to Platform and Services).
- 200% zoom: no horizontal scroll; pins fall back below 600 px of window height.

## 7. Tests: intended updates only

| Test | Why it changes | New assertion |
| --- | --- | --- |
| `About reads one licence twice: archive, satellite, agreement, target` | The sequence moves to `#hero` (T-1) | The same four captions in the same order inside `section('hero')`, after the h1 and the actions |
| `the first screen says what and where…` | Unchanged | – (the descriptor and actions stay in `#hero`) |
| `the About statement is readable before it fills` | Unchanged | `.fill .w{opacity:1;…}` keeps it green |
| `the header never fades its text and its ground together` | Unchanged | The capsule complies (no colour transitions) |
| `navigation keeps the approved labels and targets` | Unchanged | "Contact us" stays the last nav item |
| `approved copy and figures are present verbatim` | Only if it lists the preloader line | Drop that one string (the preloader is removed; LONDON · ASTANA remains in the hero) |
| New: `the horizon edges are decorative and come from the DEM profiles` | New feature | Four `.edge` elements, each aria-hidden, each `d` equal to a string in `assets/sayak/profiles.json` |
| New: `no preloader, marquee or pointer ring` | Removals | `#intro`, `.band` and the pointer code are absent |

`tools/qa/dist-smoke.mjs` looks for the archive sequence in About. If it fails only for that reason, report it and update
the selector in a separate, named step. Do not change other QA tools.

## 8. Risks and how the plan handles them

| Risk | Handling |
| --- | --- |
| The h1 behind the ridge clips on unusual aspect ratios | `hero-ridge.mjs` over its viewport grid; at rest the h1 is fully clear (sinking starts only at *p* = 0.04) |
| Wipe jank when a large image first decodes | Existing `prime()` decodes beats 1 to 4 when the track is within 120% |
| Mobile Safari address-bar resizes | `100svh` for the stage; layout recalculated on `resize` only when the width changes |
| The edge shows a 1 px seam | Overlap by 1% (`translateY(-99%)`) and paint the section's own ground |
| The Descent feels long | 400vh, with film-only gaps of ≤ 0.08 *p*; the link to licences at *p* 0.78 is keyboard-reachable (existing focus handler jumps to it) |
| Copy drift while moving markup | The strict and set snapshots after every phase |
| Funnel silently falls back to its static layout | No downward translate on `.fz-step`; funnel-check in both motion tiers |
| Over-animation | Write head in four places only; one canvas; nothing loops except the survey grid, which stops off screen |
