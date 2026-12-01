# Prompt: redesign the AREMCA company page in the spirit of Earth AI

To run it, paste this into a new Claude Code session opened in this folder:
`Read studio/research/EARTH_AI_REDESIGN_PROMPT.md and carry it out end to end.`

Prepared 2026-11-04. The Earth AI facts below come from earth-ai.com's live HTML and images, fetched that day.

---

You are redesigning the AREMCA company page (`index.html`, `css/style.css`, `js/`) so it has the cinematic,
restrained, editorial feel of [earth-ai.com](https://earth-ai.com/). AREMCA's own content, imagery and data stay
exactly as they are. The owner has made every decision in this document already.

## 0. How to work

1. **Do not ask questions.** Every decision you need is below. If something is still open, choose the more
   conservative option, note it in one line in your final report and keep going. Do not stop to present options,
   plans or concepts.
2. This prompt **replaces the site-studio cycle** for this task. The owner asked for direct execution, so do not
   run its multi-round critique or independent-review loop, do not write `studio/reviews/FINAL.md`, do not run
   `scripts/verify.mjs`, and do not create new evidence folders under `studio/evidence/`. Do the work, run the
   single verification pass in section 7, and report briefly.
3. Do not commit, push or deploy. Leave everything uncommitted on `main`, which already has the owner's uncommitted
   work. Preserve that work.
4. Before you edit anything, read `studio/input/CONTENT.md`, `index.html`, `css/style.css`, all of `js/*.js` except
   `js/geology.js`, which is unused, and `tests/site.test.mjs`. Then save the current page as the text baseline
   (section 2).

## 1. The audience and the bar

The visitors are **investors and ordinary members of the public**, not geologists. Everyone has to understand the page
on a first scroll. Because no text may change, every gain in clarity has to come from hierarchy, pacing, imagery and
motion:

- One idea per screen: a heading, one supporting line, and the action or image that goes with it.
- Motion explains. It is never the only way to read something. Every caption, number and name is fully legible while
  the scroll holds still, and each beat of a pinned sequence stays readable for at least ~60vh of scroll.
- Pinned sequences show where you are. Use the existing step indicators (`.fa-ticks`, `.pf-progress`, the funnel
  steps) and make the active step obvious (copper), so a visitor can see there is more to come.
- Contrast meets WCAG 2.2 AA: 4.5:1 for body text, 3:1 for large text and UI. Text over imagery sits on a scrim or
  plate, measured at its worst frame.
- Type floors: body text at least 18px on desktop and 17px on phones, line length 60–75 characters, captions and
  labels at least 15px.
- The keyboard works throughout: the skip link, a visible focus ring, no focus trapped inside pinned stages, and nav
  anchors (`#licences`, `#platform` and the rest) land at the start of their section under the pins. Touch targets
  are at least 44px.
- No flashing and no fast loops. Easing is slow and confident; reuse `--ease` (`cubic-bezier(.16,1,.3,1)`).

## 2. Copy freeze (hard rule)

**Do not change, add or remove any text.** Text means visible text, `<title>`, the meta description, `alt`,
`aria-label`, `title` (including `<abbr title>`), button and link labels, nav items, captions, credits, coordinates,
numbers, and any string that JavaScript or CSS `content:` writes onto the page.

- Allowed: re-typesetting. You may move line breaks, change the font, weight or italic, wrap existing words in new
  `<span>`s for styling, and change classes, structure and attributes that aren't text.
- Not allowed: new kickers, labels, step names, counters, "scroll" hints, taglines, image captions, or images with
  words baked into them. New user-visible string literals in JS or CSS are also not allowed. Earth AI patterns that
  need text AREMCA doesn't have (press quotes, "0.0x faster" counters, use-case cards) are dropped, not invented.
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

Also read `git diff -- js/ css/` and check that no added line introduces a new user-visible string.

## 3. Preserved sections: Licences map and Management board

The owner wants these two sections kept as they are now. Change them only as far as the new design system requires.

**Licences (`#licences`).** Today: a dark navy section. The heading "Four priority sites in Kazakhstan." sits above the
note "A licence is government permission to explore an area." The site list (Sayak, Kyzylsay, Tleumbet, Ishimski,
each with its metals and deposit type) is on the left. The satellite relief map of Kazakhstan with its copper
outline, the four copper pins, and labels for neighbouring countries, cities, the Caspian Sea and Lake Balkhash is on
the right. Underneath are "Approximate locations" and the Metal Explorer links.

- Keep: the layout, the map imagery, the terrain (`js/terrain.js`, `js/licences.js`), the stills fallback, the pins,
  the place labels, the copper outline, the site buttons and their selection behaviour, the night ground, and all copy.
- You may change: the heading and site-name typefaces (to the new display serif), the kicker and label typefaces (to
  mono), the colour tokens where they map one to one, spacing, and the entrance from the section before it.
- Do not touch the terrain shaders, camera, data or textures.

**Management (`#management`).** Today: a light section. Under "Operators with deep ties to Central Asia." is a
three-across board of black-and-white portraits: Afzal Amin, Brooks Newmark, and Mark Parker, MIMMM. A hairline runs
above each name, then the name, a navy role line and a short bio. Below, the "Advisory board" has one wide card for
Field Marshal Lord Richards. The photos turn to colour through `data-colour`.

- Keep: the grid, the portraits and their black-and-white-to-colour behaviour, the order, the hairlines, the
  name/role/bio order and the advisory card. The section stays light.
- You may change: the name typeface (to the display serif), the light ground (to the new warm paper token), ink
  colours to the matching tokens, and spacing.
- Add no new effects on the photos.

## 4. What to take from Earth AI (checked on the live site, 2026-11-04)

- **Structure:** tall scroll tracks, each holding a sticky full-viewport stage (`position:sticky; top:0; height:100dvh`).
  The hero track is 300dvh, and the five-step process track is 650dvh with a 100dvh tail. The media inside each stage
  is scrubbed by scroll. The stack is Nuxt with GSAP, ScrollTrigger and Lenis. AREMCA already vendors GSAP,
  ScrollTrigger, SplitText and Lenis, so use those. Add no new libraries.
- **Typography:** a refined, high-contrast serif for display (TWK Ghost), often with **one to three words in italic**
  in a headline ("We find the atoms that power the *hardware economy*"). A sans for body text (Beausite Classic) and
  a mono for small labels (ABC Diatype Mono). Display type is large and set lower-left over imagery.
- **Palette:** deep blue-black `#0d111b`, dark blue `#152238`, warm cream `#FAF3E4` for text. Imagery fades into
  the ground through gradients (`#0d111b` to transparent), so sections never meet at a hard edge.
- **Header:** the wordmark top-left, a single dotted hairline across the top of the viewport, minimal chrome.
- **Hero:** a full-bleed dusk landscape, the headline in three lines lower-left in cream serif, and the scene moving
  slowly as you scroll.
- **Stats:** very large numerals with tiny mono labels inside a hairline grid.
- **Process:** numbered steps with one full-bleed image per step. The images cross-fade as you scroll, and the step
  indicator advances. Its step-1 image is terrain under a survey grid with a few cells lit, which is AREMCA's
  language already.
- **Close:** one large serif line and a single contact button.
- **Restraint:** few elements per screen, generous negative space, slow motion.

Do not copy Earth AI's text, logo, commercial fonts, images or exact layouts. Its visuals are CGI renders. AREMCA
gets the same mood from **real** imagery: the hero photographs, the Soviet archive sheet, Sentinel-2 satellite
imagery, the magnetic survey grid, the platform interface, the terrain built from real elevation data, and the team
portraits.

## 5. AREMCA design system (decided)

**Palette mode: light-led (default).** On 2026-11-03 the owner said the site was "too dark". So take Earth AI's
structure, typography and motion, but **not** its all-dark page. Depth comes from full-bleed imagery stages. Reading
sections sit on warm paper. Night stays where it is now: the funnel and the licences map. Contact closes on brand navy.
*(Owner's switch: to make the page dark-led like Earth AI, replace "light-led (default)" with "dark-led". In that mode
About, Platform, Services and Contact move to night/navy grounds with cream text, and Management stays light.)*

Tokens. Extend the existing `:root` rather than replacing it, and keep the names the JS reads.

- `--paper-warm` around `#F6F1E7`, the reading ground, close to Earth AI's cream and tuned for navy ink.
- Ink stays AREMCA navy (`--ink #0a1633`, `--navy #002060`); navy is the brand colour.
- Night stages: the existing `--night #061433` and `--space #030a1d`. Use them for the scrim gradients in place of
  Earth AI's `#0d111b`.
- Cream text on dark: around `#FAF3E4`, or the existing `--paper`.
- Copper (`--copper #c87945`, `--copper-hi #e5a16d`) is for data and the active state only: pins, funnel and the
  current step.
- Lines: the existing hairlines, plus one dotted rule (a CSS `radial-gradient` dot pattern) under the header and as
  section dividers.

Type:

- **Display serif: Newsreader** (SIL OFL 1.1, Production Type), self-hosted woff2 in roman and italic, latin subset.
  Add latin-ext only if a heading needs it. Get the woff2 files through the Google Fonts CSS2 API with a modern user
  agent, and the licence from the Newsreader repository. Save them as `assets/fonts/newsreader-*.woff2` and
  `assets/fonts/OFL-Newsreader.txt`. Add `@font-face` with `font-display:swap` and a preload for the roman file only.
  Add register entries in `studio/input/asset-register.json`, modelled on the Geologica entries and `status: approved`,
  so `tools/build-dist.mjs` ships them. Keep the total under ~120 KB.
- Use it for h1, h2, the About statement, the h3 step and service titles, the funnel numerals, the site and team
  names, and "Let's talk."
- Keep **Geologica** for body text and UI, and **Martian Mono** for kickers, indices, coordinates and labels (it plays
  the part of Earth AI's mono).
- Italic emphasis (styling only, at most one phrase per heading): the hero's `.hl-sub` "through a data-driven
  exploration"; "drill target." in the Platform heading; "data-driven" in the funnel heading; "Kazakhstan." in
  Licences; "one platform." in Services; "Central Asia." in Management. Wrap the existing words in a span. Do not
  retype them.

## 6. Section by section (order and ids unchanged)

Pinning and scrubbing apply only under the existing `html.pin-mode`, which means wide screens without reduced motion.
On phones and tablets, use stacked stills in normal flow with the same hierarchy. With reduced motion there is no
scrub and no parallax, only cross-fades or static states. Without JavaScript everything is visible in flow, as now.

1. **Intro and header.** Keep the once-per-session intro (emblem, LONDON · ASTANA), restyled in serif and cream, and no
   longer than ~1.2 s. The header has the wordmark left, the dotted hairline across the top, the nav items unchanged
   in a quieter style, and the navy or paper logo switching by `data-theme` as now.
2. **Hero (Earth AI's hero).** A full-bleed composition of the existing `hero-sky`, `hero-lines` and `hero-land`
   layers, pinned for ~200vh. Scrolling performs a slow camera push: the land scales to about 1.12, the sky moves less
   (parallax depth) and the ridge lines draw. The light warms towards golden hour through the existing `hero-dusk`
   overlay, never towards night. The headline sits lower-left in large serif, its three lines revealed with a
   SplitText mask that rises; `.hl-sub` is italic. The descriptor and both buttons sit beneath it, and LONDON · ASTANA
   in mono bottom-right. A bottom scrim appears only behind the text. The track ends by fading into the About ground
   through a gradient, not a hard cut.
3. **About.** The statement (`#fill`) in large serif with its scroll fill, and the signature under it. Then the
   archive → Sentinel-2 sequence (`.fa`, `js/archives.js`) becomes a **full-bleed sticky stage** in Earth AI's
   manner. Keep its beats and logic: the archive sheet, the copper scan-line wipe to the satellite image, the
   outline drawing, the 1.35 zoom with the target label, then the link. Captions sit lower-left in serif on a paper
   plate, the ticks advance in copper, and the coordinates stay in the margin. The placeholder tag and credits stay
   visible.
4. **Platform (Earth AI's process timeline).** A pinned stage with one image per step: `platform-archive-detail`,
   `platform-magnetics`, `platform-interface`. Each image cross-fades to the next with a slow push-in. The text sits
   on a paper card lower-left (mono "01 Read", serif h3, body), and `.pf-progress` shows 01–03 with a copper progress
   line. **Never upscale a raster beyond 1.5× its pixel width at DPR 1.** The archive detail is 540×360, so show it as
   a framed plate on the stage ground, not full-bleed.
5. **Traction funnel (Earth AI's stats).** Keep `js/funnel.js` and its canvas logic (174 → 19 → 4, the dots, the four
   copper pins named) and the night ground. Restyle: very large serif numerals with the existing count-up, mono
   labels, and a hairline grid frame. The night continues straight into Licences with no visible seam.
6. **Licences.** Preserved; see section 3.
7. **Services.** Keep the ledger: 01–04, the h3s, the paragraphs and the `.trace` lines drawing on scroll. Restyle it
   as an editorial index on warm paper, with serif titles, mono indices and hairline rules. Add no images.
8. **Management.** Preserved; see section 3.
9. **Contact (Earth AI's close).** "Let's talk." very large in serif on brand navy, the email as a large link with the
   Copy email button, the `dl` labels in mono, and the footer (logo, credit line, ©) quiet and in cream.

## 7. Engineering constraints

- Assets: use only the real assets already in the repo. No AI-generated imagery, no procedural or hand-built 3D
  models, no Blender, no stock photos (they would need new credit text). three.js r128 is used only by the existing
  terrain.
- Performance: one `requestAnimationFrame` loop driven by scroll, rendering paused off screen, DPR capped (keep the
  existing caps), no autoplaying video, GPU-composited properties only (`transform`, `opacity`, `clip-path`). CLS
  stays near 0, and the hero image keeps its preload.
- Files you may change: `index.html` (structure and classes only), `css/style.css`, `js/main.js`, `js/archives.js`,
  `js/funnel.js`, and `js/licences.js` (style hooks only), plus `assets/fonts/` and `studio/input/asset-register.json`
  (the font). In `tests/site.test.mjs`, update structural assertions only where the design intentionally changed;
  never weaken a text or behaviour assertion to make it pass. You may also update `DESIGN.md` (a short note on tokens
  and type) and `studio/STATE.md` (five lines at most). Regenerate `aremca-public/` and `dist/` only through
  `node tools/build-dist.mjs`.
- Do not touch `metal-explorer/`, `studio/input/CONTENT.md`, `docs/`, `js/vendor/`, `js/terrain.js` internals, or the
  unused geology files.

## 8. Browser QA limits (the owner's laptop overheated on 2026-11-04)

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

## 9. One verification pass

Run these in order, and fix and re-run only what fails:

1. The copy-freeze diff from section 2 prints `COPY FROZEN`.
2. `node --test tests/site.test.mjs` passes.
3. `node tools/build-dist.mjs`, then `node tools/build-dist.mjs --check`, report the copies as current.
4. Start the server with `python3 -m http.server 4317` in the background, then run these through the GPU preload:
   - `tools/qa/scroll-states.mjs --url http://127.0.0.1:4317/ --sizes 1440x900,390x844 --out <scratchpad>/scroll`,
     then the same with `--reduced`.
   - `tools/qa/funnel-check.mjs` and `tools/qa/map-check.mjs`, with `--url` the same and `--out` in the scratchpad.
   - `tools/qa/dist-smoke.mjs --out <scratchpad>/dist-smoke`.

   **Open the contact sheets and look at them.** Check the hero push, the About stage beats, the Platform steps,
   the funnel numerals, the licences map unchanged, the team board unchanged except for type and colour, contrast
   over imagery, and the phone layout. Fix what is visibly wrong and re-capture once.
5. Stop the server and run the process check from section 8.

## 10. Final report (short)

Report what changed, section by section, in a few lines each, and the files touched. Report each check above as
passed or failed, with its output if it failed. Report the copy-freeze result and anything you could not verify.
Report any judgment calls you made under rule 0.1. Nothing else.
