# Prompt: redesign the AREMCA company page in the spirit of Trionn, calm and serious

To run it, paste this into a new Claude Code session opened in this folder:
`Read studio/research/TRIONN_REDESIGN_PROMPT.md and carry it out end to end.`

Prepared 2026-11-04. The owner asked for trionn.com/m, which returned 404 that day, so this prompt is based on the
homepage, [trionn.com](https://trionn.com/). The Trionn facts below come from its live HTML and CSS and six
screenshots taken that day. This prompt replaces `studio/research/EARTH_AI_REDESIGN_PROMPT.md`; ignore that file.

---

You are redesigning the AREMCA company page (`index.html`, `css/style.css`, `js/`) so it has the precise, editorial,
"engineered" look of [trionn.com](https://trionn.com/): huge tight grotesk type, hairline frames with corner
registration marks, mono underline links, and soft gradient grounds that alternate light and dark. **Keep it
restrained.** AREMCA is a serious geology and mineral-exploration company, not a creative studio. Take Trionn's
typography, layout and finish, and leave out its playfulness. AREMCA's content, imagery and data stay exactly as
they are. The owner has made every decision in this document already.

## 0. How to work

1. **Do not ask questions.** Every decision you need is below. If something is still open, choose the more
   conservative (calmer, simpler) option, note it in one line in your final report and keep going. Do not stop to
   present options, plans or concepts.
2. This prompt **replaces the site-studio cycle** for this task. The owner asked for direct execution, so do not
   run its multi-round critique or independent-review loop, do not write `studio/reviews/FINAL.md`, do not run
   `scripts/verify.mjs`, and do not create new evidence folders under `studio/evidence/`. Do the work, run the
   single verification pass in section 10, and report briefly.
3. Do not commit, push or deploy. Leave everything uncommitted on `main`, which already has the owner's uncommitted
   work. Preserve that work.
4. Before you edit anything, read `studio/input/CONTENT.md`, `index.html`, `css/style.css`, all of `js/*.js` except
   `js/geology.js`, which is unused, and `tests/site.test.mjs`. Then save the current page as the text baseline
   (section 2).

## 1. The audience and the bar

The visitors are **investors and ordinary members of the public**, not geologists. Everyone has to understand the page
on a first scroll, and it must read as **credible and serious**. Because no text may change, every gain in clarity
has to come from hierarchy, spacing, imagery and restrained motion:

- One idea per screen: a heading, one supporting line, and the action or image that goes with it.
- Nothing needs motion to be understood. Every caption, number and name is fully legible while the scroll holds
  still.
- Contrast meets WCAG 2.2 AA: 4.5:1 for body text, 3:1 for large text and UI. Text over imagery sits on a plate or
  scrim.
- Type floors: body text at least 18px on desktop and 17px on phones, line length 60–75 characters, labels and
  captions at least 14px (mono labels at least 13px with letter-spacing).
- The keyboard works throughout: the skip link, a visible focus ring, no focus trapped inside pinned stages, and nav
  anchors land at the start of their section. Touch targets are at least 44px.
- The nav stays visible and plain on desktop. Do not hide the main navigation behind a menu button on wide screens.

## 2. Copy freeze (hard rule)

**Do not change, add or remove any text.** Text means visible text, `<title>`, the meta description, `alt`,
`aria-label`, `title` (including `<abbr title>`), button and link labels, nav items, captions, credits, coordinates,
numbers, and any string that JavaScript or CSS `content:` writes onto the page.

- Allowed: re-typesetting. You may move line breaks, change the font, weight, size or tracking, apply
  `text-transform: uppercase` to mono labels and links, wrap existing words in new `<span>`s for styling, and change
  classes, structure and attributes that aren't text.
- Not allowed: new kickers, labels, taglines, counters, "scroll" or "menu" words, step names, image captions, or images
  with words in them. Draw Trionn's corner "+" marks with CSS lines or SVG, **never a "+" glyph**. Trionn patterns that
  need text AREMCA doesn't have (marquee words, "Key facts", awards, partner logos, "Est." badges, local time, a
  contact form) are dropped, not invented.
- Keep the section order and ids: hero, about, platform, traction, licences, services, management, contact.
- Keep these elements and keep them legible: `.fa-tag` ("Placeholder sheet, not the Sayak survey"), every credit
  line, every `<abbr>` and its title, the Metal Explorer links, and the LONDON · ASTANA intro.
- Leave `metal-explorer/` untouched.

Enforce it with this script. Save the baseline **before your first edit**.

```js
// <scratchpad>/text-snapshot.mjs: prints every word of visible text, then every text attribute
import { readFileSync } from 'node:fs';
const h = readFileSync(process.argv[2], 'utf8').replace(/<!--[\s\S]*?-->/g, '').replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, ' ');
const attrs = [...h.matchAll(/\s(alt|aria-label|title|content|placeholder|value|label)="([^"]*)"/g)].map(m => `@${m[1]}: ${m[2]}`);
const words = h.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').split(/\s+/).filter(Boolean);
console.log([...words, '-----', ...attrs.sort()].join('\n'));
```

```sh
cp index.html <scratchpad>/index.before.html                                  # first thing, before any edit
node <scratchpad>/text-snapshot.mjs <scratchpad>/index.before.html > <scratchpad>/text.before.txt
# ...after the redesign:
node <scratchpad>/text-snapshot.mjs index.html > <scratchpad>/text.after.txt
diff <scratchpad>/text.before.txt <scratchpad>/text.after.txt && echo "COPY FROZEN"   # must print COPY FROZEN
```

Also read `git diff -- js/ css/` and check that no added line introduces a new user-visible string, including CSS
`content:` values other than `""`.

## 3. Preserved sections: Licences map and Management board

The owner wants these two sections kept as they are now. Change them only as far as the new design system requires.

**Licences (`#licences`).** Today: a dark navy section. The heading "Four priority sites in Kazakhstan." sits above the
note "A licence is government permission to explore an area." The site list (Sayak, Kyzylsay, Tleumbet, Ishimski,
each with its metals and deposit type) is on the left. The satellite relief map of Kazakhstan with its copper
outline, the four copper pins, and labels for neighbouring countries, cities, the Caspian Sea and Lake Balkhash is on
the right. Underneath are "Approximate locations" and the Metal Explorer links.

- Keep: the layout, the map imagery, the terrain (`js/terrain.js`, `js/licences.js`), the stills fallback, the pins,
  the place labels, the copper outline, the site buttons and their selection behaviour, the dark ground, and all copy.
- You may change: the heading and site-name typefaces (to the new display face), the kicker and label typefaces (to
  mono), the colour tokens where they map one to one, the hairline rules between sites, and spacing.
- Do not touch the terrain shaders, camera, data or textures.

**Management (`#management`).** Today: a light section. Under "Operators with deep ties to Central Asia." is a
three-across board of black-and-white portraits: Afzal Amin, Brooks Newmark, and Mark Parker, MIMMM. A hairline runs
above each name, then the name, a navy role line and a short bio. Below, the "Advisory board" has one wide card for
Field Marshal Lord Richards. The photos turn to colour through `data-colour`.

- Keep: the grid, the portraits and their black-and-white-to-colour behaviour, the order, the hairlines, the
  name/role/bio order and the advisory card. The section stays light.
- You may change: the name typeface (to the display face), the ground (to the new light gradient token), ink colours
  to the matching tokens, and spacing.
- Add no new effects on the photos.

## 4. What Trionn does (checked on the live site, 2026-11-04)

- **Stack:** Next.js, Lenis smooth scroll, GSAP, a WebGL canvas (OGL), and six `<video>` elements.
- **Grounds:** near-black (`--bg:#040508`, `#111214`) for the opening and closing sections. The middle sections are
  light with soft vertical gradients (`#FFFFFF` to `#D2D2D2`, `#C3C3C3` to `#FFFFFF`), so the page alternates dark,
  light, dark. Text is light grey `#d8d8d8` on dark and `#434343` on light, never pure white or black. There is one
  sparing orange-red accent (`#d9432b`). Hairlines are `#434343` on dark and `#d8d8d8` on light.
- **Type:**
  - Display: a huge, sentence-case neo-grotesk (the CSS loads Neue Haas Display) with very tight tracking and leading,
    e.g. "Designed to / mean something." top-left at about 140px.
  - Body: Familjen Grotesk.
  - Links and CTAs: **Martian Mono**, uppercase and small, with a 1px underline and an arrow at the right end ("DISCUSS
    YOUR PROJECT →"). AREMCA already self-hosts Martian Mono.
  - Small uppercase grotesk labels.
- **Frames:** hairline boxes with **corner registration crosses** (`--pl-corner-plus-offset`), on the preloader frame
  and as separators. A small hairline info box with two cells sits bottom-right in the hero.
- **Header:** the logo left, and pill buttons right (a filled "LET'S TALK", an outline "MENU").
- **Hero:** the headline top-left with two mono underline CTAs under it, thin hairline arcs crossing the whole screen,
  sparse dust particles, and a glass 3D logo in the centre (WebGL).
- **Further down:** a giant marquee of words with "+" separators over the 3D logo; a "Key facts" heading over three
  stat cards that tilt and skew, with rolling-digit counters; a horizontally scrolling work strip between visible
  **vertical column hairlines**, with project cards and mono "EXPLORE PROJECT →" links; and a closing line "Ready to
  build something bold?" left, mono CTAs right, small uppercase contact columns, and a giant line-art wordmark that
  reacts on hover.
- **Easing:** `--ease-soft: cubic-bezier(.22,1,.36,1)`.

Take for AREMCA: the tight grotesk display type, the mono underline links, the hairline frames with corner registration
marks (they read naturally as survey and map registration marks), the vertical column hairlines, the alternating
gradient grounds, the pill header button, the hero's info box and hairline arcs, and the overall finish.

**Leave out, because AREMCA is a serious company:** the 3D/WebGL logo and anything 3D, press-and-hold "blast",
"touch/hover the lines" toys, sound, cursor followers and magnetic buttons, marquees, tilted or skewed cards,
horizontal scroll-jacking, rolling-digit odometers, the preloader counter, the line-art wordmark and the project
videos. Do not copy Trionn's text, logo, commercial fonts, images or exact layouts.

## 5. AREMCA design system (decided)

**Palette mode: light-hero (default).** On 2026-11-03 the owner said the site was "too dark", so the hero stays light.
The page alternates in Trionn's rhythm:

- Light gradient grounds: hero, about, platform, services, management.
- Dark: the funnel and licences (as now) and contact, as Trionn's dark close.

*(Owner's switch: to open dark like Trionn, replace "light-hero (default)" with "dark-hero". The hero and About then
move to the dark ground with light-grey type and hairlines, and everything else stays as described.)*

Tokens. Extend the existing `:root` rather than replacing it, and keep the names the JS reads.

- Light grounds: cool-tinted gradients in AREMCA's family rather than Trionn's neutral grey, e.g.
  `linear-gradient(180deg,#FFFFFF 0%,#DFE5EA 100%)` and the reverse, so neighbouring sections blend with no hard edge.
- Dark ground: a near-black navy, e.g. `#05080f`, between the existing `--space #030a1d` and Trionn's `#040508`. The
  licences map keeps its own `--map-bg`.
- Ink on light: AREMCA navy (`--ink #0a1633`) for headings and `--ink-2` for body text. Navy stays the brand colour.
- Ink on dark: light grey around `#D8DDE3`, not pure white, with `--paper-2` for secondary text.
- Hairlines: `rgba(0,32,96,.16)` on light (the existing `--line`) and `rgba(216,221,227,.18)` on dark.
- Accent: **copper** (`--copper`, `--copper-hi`) plays Trionn's orange-red, used sparingly for data, active and
  selected states, and the arrow on hover.
- Easing: add `--ease-soft: cubic-bezier(.22,1,.36,1)` and keep the existing `--ease`.

Type:

- **Display: Inter Tight** (SIL OFL 1.1), the closest free match to Neue Haas Display. Self-host it as a variable
  woff2, latin subset; add latin-ext only if a heading needs it. Get it through the Google Fonts CSS2 API with a
  modern user agent, and the licence from the Inter repository. Save them as `assets/fonts/inter-tight-latin.woff2`
  and `assets/fonts/OFL-InterTight.txt`, add `@font-face` with `font-display:swap` and a preload, and add a register
  entry in `studio/input/asset-register.json` modelled on Geologica's, `status: approved`, so
  `tools/build-dist.mjs` ships it. Keep it under ~90 KB.
- Display settings: weight 400–500, letter-spacing about −0.045em, line-height about 0.92–0.98, sentence case as
  written. Use it for h1, h2, h3, the About statement, the funnel numerals, the site and team names, and "Let's talk."
  The hero h1 goes up to about `clamp(52px, 9.5vw, 150px)`.
- **Body: keep Geologica**, already self-hosted and the brand's text face.
- **Mono: Martian Mono**, already self-hosted, for kickers, indices, coordinates, small labels and every link-style
  action, uppercase via CSS, 13–14px, letter-spacing about 0.04em.

Components:

- **Mono underline link:** Martian Mono, uppercase, a 1px rule under the full width, the existing `.btn-arrow`
  right-aligned. On hover or focus the rule turns copper and the arrow moves 4px (200ms). Use it for the hero's two
  buttons, the About "See all four licences" link, and the email link.
- **Pill:** a full-radius, 1px-bordered pill for "Contact us" in the header (filled navy on light, filled light grey
  on dark), the "Copy email" button (outline), and the phone menu button (outline, two-bar icon, no text).
- **Registration frame:** a 1px hairline box with four small corner crosses drawn in CSS (two 1px lines each, about
  12px long, offset outside the corners). Use it on the intro emblem, the hero landscape plate, the About archive
  stage, and the Platform figures. Do not use it on the team portraits or the licences map.
- **Column hairlines:** faint 1px vertical lines on the 12-column grid, static, in the Platform and Services sections
  only.

## 6. Motion budget (hard rule: calm and serious)

Allowed, and nothing else:

1. **On load:** the hero headline lines rise once behind a mask (SplitText lines, 0.8s, 90ms stagger, `--ease-soft`)
   and the hero hairline arcs draw once (about 1.6s).
2. **Reveals:** each block fades in once as it enters, opacity 0→1 plus a translateY of at most 20px, 0.6–0.8s,
   `--ease-soft`. They never repeat, and nothing slides in from the side.
3. **Scroll-linked, only these three:**
   - The hero landscape plate opens gently as you leave the hero: `clip-path: inset()` from about 6% to 0 over at most
     one screen, with no pin.
   - The existing About archive stage (`.fa`, `js/archives.js`), the page's one cinematic sequence. Keep its beats.
   - The existing traction funnel (`js/funnel.js`).

   The licences terrain keeps its current entrance.
4. **Counters:** the funnel numbers count up once, as now. No odometers.
5. **Hover and focus:** the underline turns copper and the arrow moves, pills invert, and team photos keep their
   existing black-and-white-to-colour change. 150–250ms.
6. **Lenis:** keep the current configuration. Do not add inertia.

Remove any other decorative motion currently on the page, such as the `.sweep` bands and the Platform pinned
stack, unless the section direction below keeps it. Reduced motion means no movement at all: content appears
immediately, and the About stage and funnel show their static or cross-fade fallbacks. Without JavaScript everything
is visible in flow, as now. Pinned sequences pin only under the existing `html.pin-mode`, which means wide screens
without reduced motion.

## 7. Section by section (order and ids unchanged)

1. **Intro.** The emblem centred inside a registration frame, LONDON · ASTANA below in mono, a quick fade, no
   longer than ~1.0s, once per session as now. No counter.
2. **Header.** The logo left. The nav items right, in small Geologica (14–15px) with an underline on hover, and
   "Contact us" as the filled pill at the end. Metal Explorer stays a normal item. The background is transparent over
   the hero, then a subtle solid or translucent ground once you scroll. The ink and logo switch by `data-theme` as now.
   On phones the existing menu button becomes the outline pill.
3. **Hero (light ground).**
   - The headline is huge, top-left, navy, in tight display type. `.hl-sub` "through a data-driven exploration" sits on
     its own line in `--ink-2`, smaller, still in the display face.
   - The two buttons sit under it as mono underline links.
   - The existing `hero-lines` contour SVG becomes Trionn's arcs: 1px navy hairlines at 20–30% opacity crossing the
     whole hero, drawn once on load.
   - The landscape (`hero-land`, layered over `hero-sky`) becomes a wide plate in a registration frame. Place it in the
     lower and right part of the first screen, so that screen shows the headline, the CTAs, part of the landscape and
     the info box. It opens gently on scroll.
   - Bottom-right is a small hairline info box with two cells holding the existing descriptor ("Four priority sites in
     Kazakhstan: rare earths, gold, copper and other metals") and LONDON · ASTANA in mono.
4. **About (light gradient).** The kicker, the h2, and the statement (`#fill`) large in the display face. Keep its
   gentle fill, starting at a readable opacity. Then the signature. Then the archive stage inside a registration
   frame: coordinates in the margins, the caption plate, the copper scan line, the outline, the zoom and the link, with
   the existing beats and logic. The placeholder tag and credits stay visible.
5. **Platform (light, column hairlines).** Trionn's work grid, without the horizontal scroll and without pinning.
   - On desktop (at least 1100px), the three steps sit **side by side as three columns**. Each has its image in a
     registration frame on top, then the mono index and label ("01 Read"), the h3 in the display face, and the
     paragraph.
   - On tablet, use two columns plus one, or a stack. On phones, stack them.
   - The columns reveal with a 90ms stagger, once.
   - Hide `.pf-progress` when nothing is pinned.
   - **Never upscale a raster beyond 1.5× its pixel width at DPR 1.** The archive detail is 540×360.
6. **Traction funnel (dark).** Keep `js/funnel.js`, its canvas and its logic (174 → 19 → 4, the dots, the four copper
   pins named). Restyle the figures as Trionn's stat cards without the tilt: each figure inside a hairline card, the
   numeral very large in light-weight display type, the label in mono uppercase. The dark ground carries straight on
   into Licences with no seam.
7. **Licences.** Preserved; see section 3.
8. **Services (light, column hairlines).** The ledger becomes a hairline table, each row being the index (mono), the
   title (display) and the text, with 1px rules between rows. The existing `.trace` line draws once on reveal, and
   nothing else moves.
9. **Management.** Preserved; see section 3.
10. **Contact (dark, Trionn's close).**
    - "Let's talk." huge, top-left.
    - On the right, the email as a large mono underline link and "Copy email" as an outline pill.
    - Below, the `dl` laid out as small uppercase label columns (Company, London, Astana, Email), like Trionn's
      contact columns.
    - The footer: the logo, the credit line and © in small type, with a hairline above.
    - No line-art wordmark and no hover toys.

## 8. Engineering constraints

- Assets: use only the real assets already in the repo. No AI-generated imagery, no procedural or hand-built 3D
  models, no Blender, no stock photos, and no new WebGL. three.js r128 is used only by the existing terrain.
- Performance: one `requestAnimationFrame` loop driven by scroll, rendering paused off screen, DPR capped (keep the
  existing caps), no video, GPU-composited properties only (`transform`, `opacity`, `clip-path`). CLS stays near 0,
  and the hero image keeps its preload.
- Files you may change: `index.html` (structure and classes only), `css/style.css`, `js/main.js`, `js/archives.js`,
  `js/funnel.js`, and `js/licences.js` (style hooks only), plus `assets/fonts/` and `studio/input/asset-register.json`
  (the font). In `tests/site.test.mjs`, update structural assertions only where the design intentionally changed (for
  example the Platform pin); never weaken a text or behaviour assertion to make it pass. You may also update
  `DESIGN.md` (a short note on tokens and type) and `studio/STATE.md` (five lines at most). Regenerate `aremca-public/`
  and `dist/` only through `node tools/build-dist.mjs`.
- If a design change leaves an asset unused, `build-dist` reports "shipped but not referenced". Either keep the asset
  in use, or mark it unused in the register the way earlier removals were recorded.
- Do not touch `metal-explorer/`, `studio/input/CONTENT.md`, `docs/`, `js/vendor/`, `js/terrain.js` internals, or the
  unused geology files.

## 9. Browser QA limits (the owner's laptop overheated on 2026-11-04)

This repo's Playwright build falls back to **SwiftShader** (software WebGL on the CPU) when a script calls a bare
`chromium.launch()`, and SwiftShader drove the GPU process past 1000% CPU. Every browser run must:

- Use the Mac GPU. Run every `tools/qa/*.mjs` script through this preload; it is tested and reports "ANGLE Metal
  Renderer: Apple M4 Pro". Never run `tools/qa/geology-check.mjs`, which forces SwiftShader.

  ```js
  // <scratchpad>/gpu-launch.mjs   usage: node --import <scratchpad>/gpu-launch.mjs tools/qa/<script>.mjs ...
  import { createRequire } from 'node:module';
  import { execSync } from 'node:child_process';
  const require = createRequire(process.cwd() + '/tooling/visual-qa/package.json');
  const { chromium } = require('playwright');
  const launch = chromium.launch.bind(chromium);
  chromium.launch = (o = {}) => launch({ ...o, args: [...(o.args || []).filter(a => !/swiftshader|--use-gl=|--use-angle=/.test(a)), '--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
  const cpu = () => { try { return execSync("ps -axo %cpu,command | grep -E 'ms-playwright|headless_shell' | grep -v grep | awk '{s+=$1} END {print s+0}'").toString() * 1; } catch { return 0; } };
  let hot = 0;
  setInterval(() => {
    const c = cpu(); hot = c > 250 ? hot + 1 : 0;
    if (hot >= 3) { console.error(`CPU watchdog: Playwright at ${c}% for 3 samples, stopping`); try { execSync("pkill -f 'ms-playwright/'"); } catch {} process.exit(3); }
  }, 2000).unref();
  ```

- Run one browser and one script at a time, never in parallel. Close pages straight away, and always close the
  browser in a `finally` block.
- If the watchdog fires (exit code 3), **stop all browser QA**. Don't retry. Report the visual checks as unverified.
- Write QA output to your scratchpad, not to `studio/evidence/`.
- At the end, run `ps -axo pid,command | grep -E 'ms-playwright|headless_shell' | grep -v grep` and confirm nothing
  is left. Kill leftover Playwright processes only, never the owner's Chrome.

## 10. One verification pass

Run these in order, and fix and re-run only what fails:

1. The copy-freeze diff from section 2 prints `COPY FROZEN`.
2. `node --test tests/site.test.mjs` passes.
3. `node tools/build-dist.mjs`, then `node tools/build-dist.mjs --check`, report the copies as current.
4. Start the server with `python3 -m http.server 4317` in the background, then run these through the GPU preload:
   - `tools/qa/scroll-states.mjs --url http://127.0.0.1:4317/ --sizes 1440x900,390x844 --out <scratchpad>/scroll`,
     then the same with `--reduced`.
   - `tools/qa/funnel-check.mjs` and `tools/qa/map-check.mjs`, with `--url` the same and `--out` in the scratchpad.
   - `tools/qa/dist-smoke.mjs --out <scratchpad>/dist-smoke`.

   **Open the contact sheets and look at them.** Check the hero composition and type, the registration frames, the
   Platform columns, the funnel cards, the licences map unchanged, the team board unchanged except for type and
   colour, contrast everywhere, the phone layout, and that nothing moves beyond the motion budget. Fix what is
   visibly wrong and re-capture once.
5. Stop the server and run the process check from section 9.

## 11. Final report (short)

Report what changed, section by section, in a few lines each, and the files touched. Report each check above as
passed or failed, with its output if it failed. Report the copy-freeze result and anything you could not verify.
Report any judgment calls you made under rule 0.1. Nothing else.
