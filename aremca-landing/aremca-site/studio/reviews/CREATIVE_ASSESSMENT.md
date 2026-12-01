# Creative and motion assessment (cycle 4)

- **Assessor:** a fresh, independent Claude agent with no build context. It was briefed to judge excellence rather
  than correctness, and to separate genuine creative problems from taste.
- **Date:** 2026-10-25.
- **Method:** headless Chromium (Playwright 1.61.1), real wheel input, about 1,200 frames of the live
  https://zetta-joule.com/ and of the local site, at 1440×900 and 390×844.
- **Frames:** the frames and contact sheets it cites are copied to `studio/evidence/cycle-5/creative/`. Only the
  directory prefix of the paths below was changed to point there; the text is the assessor's own. Reference-site
  frames are kept for internal comparison only.

## Builder's triage (not part of the assessment)

None of these points were actioned in cycle 4. The assessment arrived after the source was frozen for the
independent defect review, and every point needs either a new design cycle or an owner decision. Nothing below is
marked resolved.

| Point | Kind | Owner decision needed? |
| --- | --- | --- |
| 1. Kazakhstan and the four sites are told three times (About map, globe, funnel); reorder so the funnel hands off to the globe | Genuine (narrative) | Yes: section order and the About map are part of the approved structure (decision register D14) |
| 2. Imagery patchwork; the sci-fi licence map gets the biggest moment | Genuine | Partly: the map is AREMCA's (see D2); a re-export or a different hero asset needs AREMCA (D14) |
| 3. The header bar crosses the hero headline while it sinks (64–400 px); subline cut by the ridge | Genuine (craft) | No: a design fix for the next cycle |
| 4 and 6 (the funnel). Legible and honest but "a dashboard with a moving map": one composition throughout, no count-up, an evenly spaced stipple, the colour turn reads as "image loaded", no climax at stage 4 | Genuine (excellence) | Partly: seeding marks on the REE belts implies a pattern AREMCA must approve (D12, D14) |
| 5. About 9.7 screens of navy in a row, with visible seams | Genuine (rhythm) | No |
| 6. Six survey-line gestures rather than one | Genuine (identity) | No |
| 7. Platform "Output: Drill-ready targets" shows a "Data Ingestion & JSON Conversion" screen; the archive crop is soft | Genuine (content). Verified: the image is the old site's platform-output picture | Yes: decision register D13 |
| 8. Mobile: the hero loses its occlusion; the funnel plate is about 32% of the screen | Genuine | No |
| Taste: display weight, centred hero, mono money figure, loader kinship with the reference's wipe, Metal Explorer crystals | Taste | — |

Two factual notes from the builder's checks:

- On `survey-plate-2100.webp`, the "navy notch" at Ustyurt is the real straight-line Kazakhstan–Uzbekistan border, with Uzbekistan dimmed by the plate's country mask. The "bright green artefact" is the Blue Marble colour of the southern Aral Sea, cut by that same border. Neither is an imaging or encoding error, but the assessor's point stands that both read as artefacts at plate scale. A softer mask edge or a cooler grade would address it in a design cycle.
- The `data-count` attributes the assessment calls unused are indeed not used by any page script (there is no count-up), but the contract tests and `manual-checks.mjs` read them to confirm the approved figures.

The funnel's own verdict is in section 6 of the assessment. The builder accepts it: the section passes every gate,
but it is not yet the cinematic scene the brief asked for.

---

# Creative review: AREMCA company page vs ZettaJoule (frames captured in a real browser)

## 1. Method

**Tooling.** Headless Chromium through the repo's Playwright 1.61.1. One browser per command, never two at once. Scrolling used real `page.mouse.wheel` input, with a screenshot after each step. Contact sheets were built from HTML grids and screenshotted. Nothing in the repo was touched.

| Run | Size | Frames | Step and cadence |
|---|---|---|---|
| AREMCA, desktop | 1440×900 | 45 intro frames (0–4.5 s) and 181 scroll frames (whole page) | 100 px wheel steps, about 129 ms per frame |
| AREMCA funnel, dense | 1440×900 | 81 frames, y 8665 to 12451 | 60 px steps, about 112 ms per frame |
| AREMCA, mobile | 390×844, DPR 2, touch, iPhone UA | 40 intro and 332 scroll frames | 90 px steps, about 123 ms per frame |
| ZettaJoule, desktop | 1440×900 | 73 intro frames (0–8 s) and 152 scroll frames | 160 px steps (about 96 px after ZJ's 0.6 wheel multiplier), about 99 ms per frame |
| ZettaJoule, mobile | 390×844 | 56 intro and 223 scroll frames | about 129 ms per frame |
| Timing bursts | 1440×900 | one 400 px step on each site, frames at a 15–25 ms cadence for 2.6 s | — |
| Frame-interval sampling | 1440×900 | requestAnimationFrame intervals per section on both sites | — |
| Metal Explorer | 1440×900 | 12 intro and 19 scroll frames (a glance only) | — |

About 1,200 frames in total.

**Key sheets:**
- Side-by-side comparison: `../evidence/cycle-5/creative/compare.jpg`
- AREMCA desktop sheets: `../evidence/cycle-5/creative/ar-d/sheets/`
- Funnel sheets: `../evidence/cycle-5/creative/ar-d-funnel/sheets/`
- Mobile sheets: `../evidence/cycle-5/creative/ar-m/sheets/`
- ZJ sheets: `../evidence/cycle-5/creative/zj-d/sheets/` and `../evidence/cycle-5/creative/zj-m/sheets/`

**Limitations:**
- **Rendering.** Headless Chromium rasterises in software here, so smoothness is judged only relatively. Each screenshot takes about 100 ms, so frames are samples: Lenis keeps moving between them.
- **Mobile input.** The mobile runs used wheel input in a touch-emulated context, not real swipes. The funnel's own touch smoothing was therefore not exercised the way it would be on a phone.
- **Capture artefact.** A thin strip at the top of mid-scroll frames appears on both sites. It is gone once scrolling settles (`../evidence/cycle-5/creative/strip-check.jpg`), so it is not a defect.
- **ZJ variability.** ZJ's hero is video, so frames differ between runs.
- **ZJ mobile loader.** My mobile run showed no ZJ loader: about 2 s of white, then the hero. This contradicts REFERENCE_ANALYSIS.md, which says the same loader runs on mobile.
- **Not tested:** reduced-motion and stepped tiers, hover, globe interaction, ZJ's menu and chart tabs.

**Builder's reading, verified.** On desktop I confirmed ZJ's roughly 4.6 s loader (mark at 1.5 s, wordmark at 2.1–3.3 s, stripe wipe at 3.6–4.6 s), the text-behind-object hero, the reactor assembly sequence, the stripe transitions, and about 600 ms for Lenis to settle.

## 2. What the reference does well (observed)

- **One hero object, staged in depth.** The reactor stands in front of thin 200-weight type. The headline is split asymmetrically around the object ("Powering / the … World"), so the layout answers the object. See `../evidence/cycle-5/creative/zj-d/intro/i059.jpg`.
- **A loader made of brand geometry.** The striped mark becomes the wordmark, and stripes then wipe in the hero (`../evidence/cycle-5/creative/zj-d/intro/i034.jpg`). The same stripes return as section wipes (`../evidence/cycle-5/creative/zj-d/scroll/s0099.jpg`). One gesture is used everywhere.
- **An inset that grows to full-bleed on a moving image that earns it.** Graded aerial footage of a city at dusk grows into a full screen (`../evidence/cycle-5/creative/zj-d/scroll/s0016.jpg` and `../evidence/cycle-5/creative/zj-d/scroll/s0022.jpg`).
- **Motion that explains the product.** The rods descend and the reactor assembles while the four uses arrive around it (`../evidence/cycle-5/creative/zj-d/scroll/s0055.jpg` and `../evidence/cycle-5/creative/zj-d/scroll/s0060.jpg`).
- **Data with one idea and one highlight.** The temperature chart has one blue bar on a dark ground and nothing else (`../evidence/cycle-5/creative/zj-d/scroll/s0075.jpg`).
- **Typography in motion.**
  - Lines rise from masks about 300 ms after scroll stops.
  - Body text fills from grey to ink as you scroll.
  - Small labels type in character by character.
  - The burst is at `../evidence/cycle-5/creative/zj-burst/sheets/scroll-0-0.jpg`.
- **One image language.** Photoreal renders plus graded footage; the interface recedes.
- **Mobile.** It drops the choreography and keeps the art direction (`../evidence/cycle-5/creative/zj-m/scroll/s0000.jpg`). It is plain but coherent.
- **Weaknesses (fairly):**
  - The loader is long: about 4.6 s before content.
  - The ending is conventional: a CTA card and a footer.
  - Its mobile view is a text-heavy stack.

## 3. What the AREMCA page does well

- **The headline sinking behind the ridge is a genuine idea, and it works.** The sky and land layers occlude "mineral security" convincingly while the dusk layer deepens (`../evidence/cycle-5/creative/ar-d/scroll/s0004.jpg`). It is owned, not copied.
- **The intro is short and on-thesis.** Hairlines draw across navy, then the bands part, and the page is settled at about 2.5 s. That is half of ZJ's wait (`../evidence/cycle-5/creative/ar-d/intro/i008.jpg` and `../evidence/cycle-5/creative/ar-d/intro/i019.jpg`).
- **The isometric platform stack is the best translation of ZJ's reactor sequence.** It uses authentic 2D material in 3D space (`../evidence/cycle-5/creative/ar-d/scroll/s0062.jpg`).
- **The motion grammar is consistent.**
  - Scrubs are short, and line reveals are long expo curves.
  - A 400 px step settles in about 850 ms, against about 600 ms on ZJ.
  - The About lead fills word by word.
- **People and the close are calm and editorial:**
  - Hard-cropped duotone portraits.
  - The sticky "Let's talk." reveal over the dimmed REE belts map.
- **Mobile is more ambitious than ZJ's.** It keeps a working sticky funnel and does not just stack content.
- **The funnel is cheap to run.** Frame intervals stayed at a steady 8.3 ms through the whole funnel. The globe is where the cost sits (see the table).

**Against the reference, dimension by dimension:**

| Dimension | ZettaJoule | AREMCA |
|---|---|---|
| Opening | Long but iconic; brand geometry | Short and on-thesis; the slat reveal is close in mechanism to ZJ's stripe wipe |
| Pacing | About 15 screens, 3 strong set pieces, light-led with one dark run | About 17 screens; two long pins (platform 3.8 screens, funnel 4.6 screens) plus about 9.7 screens of navy in a row |
| Choreography | Few pins, each carrying one idea | Same discipline; the payoffs depend on weaker assets |
| Type in motion | Thin display; fill, flicker and masks | Heavier navy display; masks and fill; well executed |
| Imagery and colour | One language | Five languages (see problem 2) |
| Transitions | Brand stripes everywhere | Two hairline sweeps; everything else is hard cuts and seams |
| Storytelling | Assembly explains the product | The platform stack explains; the Kazakhstan map repeats three times |
| Mobile | Stacked, coherent | More ambitious; the hero and funnel lose force |
| Restraint | High | High in the interface; noisy in the imagery |
| Performance feel (headless, relative) | Steady throughout | Steady except the globe: a one-off 500 ms hitch as it initialises on approach, then about 50 ms frames while it is on screen |

## 4. Genuine creative problems, ranked

**1. Kazakhstan with four sites is told three times, so the funnel's payoff is used up before the funnel starts (desktop and mobile).**
- **Where:**
  - About expands a Kazakhstan map with the site markers (`../evidence/cycle-5/creative/ar-d/scroll/s0020.jpg`).
  - Licences says "Four priority sites in Kazakhstan" over a globe (`../evidence/cycle-5/creative/ar-d/scroll/s0086.jpg`).
  - One screen later, the funnel spends 4.6 screens arriving at the same four names (`../evidence/cycle-5/creative/ar-d/scroll/s0133.jpg`).
- **Copy repeats too.** The approved copy repeats "Unlocking critical mineral security" in the hero and the About heading. The traction heading names the device ("funnel"), and the concept "From data to discovery" never appears on the page. Those lines are approved in CONTENT.md, so raise them with the client.
- **Direction:**
  - Put the funnel before the licences, and let its final frame hand off to the globe.
  - Give About's full-bleed moment to something that is not a map.

**2. The imagery is a patchwork, and the weakest asset gets the biggest moment.**
- **About's full-bleed moment is the weakest asset.** The pinned expansion enlarges a soft, upscaled screenshot to full-bleed. It has neon game-style labels ("Urumqi", "Moscow"), glowing star markers, a hex grid and a mini-globe (`../evidence/cycle-5/creative/ar-d/scroll/s0016.jpg` and `../evidence/cycle-5/creative/ar-d/scroll/s0020.jpg`). That is the "neon AI grid" the direction says it refuses.
- **ZJ shows why it matters.** ZJ uses the same mechanic on cinematic footage. The mechanic is only as good as the asset it reveals.
- **The other assets don't share a language:**
  - a blue-glow "tech" globe with a starfield;
  - an untreated khaki Blue Marble plate;
  - a grey-teal photograph;
  - soft scans;
  - black-and-white portraits.
- **Direction:**
  - One grade across every asset: a cool sky and a navy shadow tint.
  - Retire the sci-fi map, or keep it small.
  - Expand a high-resolution archive sheet or the landscape instead.

**3. The hero's best moment is interrupted (desktop, scroll 64–400 px).**
- **The header covers the headline.** The header becomes an opaque pale bar by 64 px and only hides after 400 px. That is exactly the stretch where the headline sinks behind the ridge, so the headline is sliced from above while the ridge eats it from below (`../evidence/cycle-5/creative/ar-d/scroll/s0002.jpg` and `../evidence/cycle-5/creative/ar-d/scroll/s0004.jpg`). ZJ hides its nav at once, and nothing crosses its hero (`../evidence/cycle-5/creative/zj-d/scroll/s0004.jpg`).
- **The subline is cut mid-phrase.** Only "…exploration" remains visible above the ridge.
- **Composition.** The lower 45% of the frame is grey rocks.
- **Direction:**
  - Keep the header transparent over the hero and hide it on the first scroll down.
  - Fade the subline before the ridge reaches it.
  - Use a crop weighted towards the sky.

**4. The funnel is legible but not cinematic.** It holds one composition for 4.6 screens. The full verdict is in section 6.

**5. The middle of the page is one long navy run, joined by visible seams (desktop).**
- **The run.** Platform (Night), Licences (Deep Space) and Traction (Night) make about 9.7 screens of near-identical dark grounds.
- **The seams.** They meet at hard ruled edges, and the starfield stops on a line (`../evidence/cycle-5/creative/ar-d/scroll/s0080.jpg` and `../evidence/cycle-5/creative/ar-d/scroll/s0091.jpg`). They read as near-misses, not cuts.
- **The rhythm is lost.** The light/dark alternation of the first third disappears just where the story should accelerate.
- **Direction:**
  - Make the dark run one continuous descent: one ground, no seams, sweeps marking the chapters.
  - Or break it with a light chapter.

**6. The signature is six gestures, not one.** Survey lines appear as:
- lines drawing in the loader;
- wavy sky traces in the hero;
- five-line sweeps;
- single-peak bumps on the service rows, whose peak positions mean nothing (`../evidence/cycle-5/creative/ar-d/scroll/s0033.jpg`);
- a scan line in the platform;
- a graticule in the funnel.

ZJ uses one stripe vocabulary everywhere. **Direction:** pick one gesture, a single bright scan line with a trailing profile, and use it for the loader, the transitions, the Fuse layer and the funnel scan. Drop the decorative bumps.

**7. The platform's Output layer contradicts its caption (desktop).**
- **Wrong screenshot.** "Drill-ready targets" is illustrated by a screenshot titled "Data Ingestion & JSON Conversion" (`../evidence/cycle-5/creative/ar-d/scroll/s0071.jpg`).
- **Soft archive crop.** The archive crop is visibly soft at about 760 px (`../evidence/cycle-5/creative/ar-d/scroll/s0052.jpg`).
- **Nothing fuses.** The layers stack, but nothing passes between them.
- **Direction:** end on a target map. Register the red hatched anomaly from the archive to the magnetics grid and mark a drill collar.

**8. On mobile, the hero loses its depth trick and the funnel becomes a thumbnail above a list.**
- **Hero.** The headline sits above the ridge with no occlusion, the six traces read as wires, and rocks fill 55% of the frame (`../evidence/cycle-5/creative/ar-m/intro/i039.jpg`).
- **Funnel.** The plate is about 270 px tall against a list of about 430 px (`../evidence/cycle-5/creative/ar-m/scroll/s0188.jpg`).
- **Direction:**
  - Give the plate about 60svh.
  - Show only the current stage's row.
  - Drop the graticule labels under 600 px.

## 5. Matters of taste

- **Display weight.** Geologica at weight 330 in navy reads corporate. I would go lighter, around 260, for the hero and "Let's talk."
- **Hero composition.** The headline is centred. ZJ's asymmetric split around its object feels more staged, but centred is a valid choice.
- **Sky traces.** I would keep them out of the headline zone, or let them draw once and then fade.
- **The money figure.** "US$100M+" set in Martian Mono at display size reads like code. I would keep mono for the digits only.
- **The loader's slat reveal.** It is a rotated cousin of ZJ's signature wipe. It is justified by the survey lines, but a single scan pass would own it outright.
- **Metal Explorer.** The re-skin is coherent (`../evidence/cycle-5/creative/me-d/intro/i011.jpg`). Its floating crystals and its cards are the site's closest thing to "meaningless particles" and to the banned card pattern. It is a secondary app, so this is low priority.

## 6. The funnel (`#traction`, js/funnel.js)

**Is the narrative legible?** Yes, on desktop. The four held states are distinct:
- 174 white marks: `../evidence/cycle-5/creative/ar-d/scroll/s0104.jpg`
- 19 open squares: `../evidence/cycle-5/creative/ar-d/scroll/s0113.jpg`
- colour with 4 red sites and a pulse: `../evidence/cycle-5/creative/ar-d/scroll/s0123.jpg`
- the names: `../evidence/cycle-5/creative/ar-d/scroll/s0133.jpg`

The list does most of the explaining, though. At thumbnail size the four states look like one picture (the funnel row in compare.jpg).

**Is the motion purposeful?** Partly.
- **The scan is right in concept.** But its front is a soft wipe, not an instrument pass (`../evidence/cycle-5/creative/ar-d-funnel/scroll/s0009.jpg`).
- **The scan doesn't produce the number.** "174" is lit before the scan begins and never counts. The `data-count` attributes in the markup are unused.
- **The selection dimming is good.**
- **The colour turn reads as "the image loaded".** It is a crossfade with no clear meaning. It also brings in untreated khaki that leaves the palette, the Ustyurt border becomes a navy notch that reads like a missing tile, and there is a bright green artefact at the Aral Sea (`../evidence/cycle-5/creative/ar-d-funnel/scroll/s0064.jpg`).
- **The "descent" is small.** The scale bar goes from 500 km to 200 km, about 2.5×, because the licences span 59–77°E. It reads as a gentle zoom, not a descent.
- **The pulse is well judged.**

**Is it clutter-free?**
- **No meaningless particles.** Every mark is counted.
- **But the spacing reads as texture.** The marks are placed evenly by dart-throwing, and the 19 are picked to be far apart. So 174 reads as a stipple and 19 as a regular grid: "evenly sampled", the opposite of "discovered".
- **Typographic clutter is real.** About 20 text items share the stage: the heading, four rows with keys, a caption, 13 graticule labels, the scale bar and a two-line credit.

**Is the composition strong at each stage?**
- **One frame throughout.** The frame never changes: plate on the right, a persistent dashboard on the left, and the heading holding the top left for all 4.6 screens.
- **Stage by stage:**
  - Stage 1 is the strongest: white on Night, graphic.
  - Stage 3 is the weakest.
  - Stage 4 has no climax. US$100M+ is just a list row turning white.
- **Exit.** It hard-cuts into the chalk Management section.

**On mobile:**
- **Still legible.** The stages hold, and frame intervals stayed steady.
- **But the plate is a band of about 32% of the screen** (`../evidence/cycle-5/creative/ar-m/scroll/s0164.jpg` and `../evidence/cycle-5/creative/ar-m/scroll/s0220.jpg`).
- **Labels crowd the edges.** The site names sit close to the latitude labels.

**Verdict.** An honest, well-engineered and restrained data sequence that is not yet a scene. It is a dashboard with a moving map.

**Directions:**
1. **Let the plate own the stage.** Run it full-bleed. Let the heading leave after stage 1. Show one large figure at a time over the plate, as ZJ's chart does with one bar.
2. **Count the figures.** 174 ticks up as marks land, then runs down to 19.
3. **Seed the marks on real belts.** Use the REE belts map AREMCA already owns, so the distribution shows a pattern. Keep the "illustrative" note.
4. **Replace the colour crossfade.** Bloom the magnetic ramp only inside the 19 squares (that is data, so it fits the ramp rule), then turn 4 of them red. Grade the plate cool to match the page.
5. **Give stage 4 a climax.** Dim the plate, keep the names, bring up US$100M+ large, then hand off to the globe.

## 7. Correctness is not excellence

The page is careful:
- contrast measured over real pixels;
- 462 viewports checked for the ridge;
- fallback tiers and budgets;
- a written justification for every line.

ZJ is memorable for three images: the reactor in the sky, the city at dusk expanding, the reactor assembling. Everything else recedes. AREMCA has many correct moments of similar weight. Its two strongest are compromised:
- the ridge occlusion, by the header bar;
- the isometric stack, by soft and mislabelled layers.

The funnel shows the gap exactly. It passes every check, yet its four states read as one picture.

## 8. Top five changes, ordered by impact for the effort

1. **Fix the hero exit.** Keep the header transparent over the hero and hide it on the first scroll, and fade the subline before the ridge. Low effort, and it improves the first impression.
2. **De-duplicate and reorder the Kazakhstan story.** Funnel, then globe, with no map in About. Medium effort, the biggest narrative gain.
3. **Recompose the funnel:**
   - full-bleed plate;
   - one figure at a time, with count-up;
   - marks on real belts;
   - ramp inside the 19;
   - a US$100M+ climax and a handoff.
4. **Unify the imagery:**
   - one grade across everything;
   - retire the sci-fi map;
   - platform Output becomes a target map;
   - a sharper archive crop.
5. **Make the survey line one gesture.** A single scan line for the loader, the transitions (which also hide the navy seams), the Fuse layer and the funnel scan. Remove the decorative bumps.
