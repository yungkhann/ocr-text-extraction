# Animated website references for AREMCA

Research date: 2026-11-04. Scope: cinematic scroll, WebGL and 3D, GSAP ScrollTrigger, parallax and scroll storytelling,
across energy, mining and exploration, Earth observation and space, AI, industry, architecture, automotive, science and
award-winning studio work. This file is research only. It changes nothing on the site, and nothing in it is approved copy.

## 1. Method, legend and limits

**Discovery.** Awwwards was the main source: the Sites of the Year and Sites of the Month listings, individual site pages,
the three.js and automotive listings, element pages, and case studies the studios wrote for Awwwards. I also used CSS
Design Awards Website of the Day pages and the studios' own project pages (Lusion, Immersive Garden), plus primary pages
such as the Loom article and the nullschool about page. The GSAP showcase lists mostly personal portfolios and was not
useful. godly.website now redirects to recent.design. The FWA home page loads its winners with script, so a fetch saw
nothing. I followed no listicle claims. Where a third-party summary was the only lead, I went to the site or the award
page and cite that.

**Browser tooling.** Playwright 1.61.1 with Chromium build 1228, headless, from `tooling/visual-qa`. Scripts and
screenshots stayed in the session scratchpad. Work ran in three passes:

1. **Software-WebGL pass** (`--use-gl=angle --use-angle=swiftshader`) at 1440×900, DPR 1. One browser, a fresh context
   per site. Each site waited 8 s, then scrolled by mouse wheel in five steps (12/30/50/72/96 % of the scroll height, or
   fixed wheel bursts on sites with virtual scroll), with a JPEG at each step. A `getContext` hook recorded which canvas
   contexts the page actually created. The pass also read window globals (`__THREE__`/`THREE.REVISION`, Lenis classes),
   checked loaded JS bundles for library signatures (ScrollTrigger, SplitText, `WebGLRenderer` and REVISION, GLTF, DRACO
   and KTX2 loaders, Rive, Lottie, Theatre.js, react-three-fiber) and counted `<video>` elements. It covered 16 sites,
   then **was stopped because SwiftShader drove the GPU process to about 1000 % CPU and the laptop overheated.**
2. **Low-load pass** at 1280×800, DPR 1, GPU and software rasteriser disabled, so WebGL is refused and not rendered. One
   browser for the whole run, one page at a time, about 15 s per site, no more than 3 JPEGs, media and fonts blocked, the
   CPU throttled ×4 through CDP, videos paused before each shot. A **CPU watchdog** summed the %CPU of Playwright
   processes. **It fired twice: 182 % at Fleet Space after load, then 161 % at Earth AI mid-scroll. As designed, it closed
   the browser and stopped all browser automation for the rest of the task.** `ps` afterwards showed no Playwright
   processes left.
3. **No-browser evidence**: Node `fetch` of each live page's HTML, following redirects, plus up to eight of its JS files,
   checked for the same signatures; `curl` for status codes. Award pages and case studies supplied the rest.

**Verification legend.**

- **Verified (browser):** I scrolled the site and saw the described states in screenshots. Motion between screenshots
  is inferred from the order of the states and is marked as inference.
- **Partly verified (browser):** the site loaded headless, but a loader, a click gate, a blank canvas or the CPU stop
  cut the sequence short. The entry says what was seen.
- **Partly verified (HTML):** the live page answered with HTTP 200. Technology comes from its HTML and JS, with nothing
  rendered. Any motion described comes from a source and is labelled **Not directly verified: described from …**. Where
  no source describes the motion, the entry says *motion not observed*.
- **Not directly verified:** described only from a case study or award page, which is cited.

**Evidence wording.** "Context created: webgl2" means the page asked for and got a WebGL 2 context (pass 1). "webgl2
refused" means it asked with the GPU off (pass 2). "Bundle contains X" means a string that identifies X appeared in a JS
file the page loaded. That shows the code ships with the page, not that it drives a particular effect.

**Limits.** Headless SwiftShader renders slowly, so loaders stall and the 48 s cap sometimes cut a sequence before its
end. The wheel scrolling did no touch, cursor, sound or click-gated input. Reduced-motion behaviour could not be tested
once automation stopped. Screenshots are stills, so camera motion between two states is inference. Mobile was not tested.

## 2. Catalogue (33 live sites)

Counts: **8 Verified (browser)**, **8 Partly verified (browser)**, **17 Partly verified (HTML)**. Sites screened but
not catalogued, and dead or changed links, are listed at the end of this section. Each entry gives the sector, the studio
and its source, awards, status, what scrolling does, the tech evidence, and an adaptation for AREMCA within the owner's
constraints: real geodata and photography only, no modelled 3D, no AI imagery, render on demand.

### Energy, commodities, mining and exploration

**1. Montfort**: [mont-fort.com](https://mont-fort.com/)
- Energy and commodity trading group. Studio: Immersive Garden ([Awwwards](https://www.awwwards.com/sites/montfort)).
  Awards: SOTD 23 Jun 2025, Dev Award, Site of the Month June 2025 ([SOTM list](https://www.awwwards.com/websites/sites_of_the_month/)).
- **Verified (browser).**
- While scrolling (6 states over 16,886 px of native scroll): the MONTFORT logotype over snow peaks in cloud; the camera
  inside white cloud with large light caps text ("We provide energy solutions…"); a dark cloud deck with a tanker at sea
  for "Montfort Maritime"; a 3D globe with satellite texture and clouds, framed on the Mediterranean, Black Sea and Caspian,
  with an office marker and label; a forest canopy with light shafts for "Delivering sustainable energy solutions"; then
  the footer with offices. The award page lists the elements "3D transition" and "3D - Pages".
- Tech: context created: webgl2; three.js r169 (`window.__THREE__`); Lenis; the bundle contains GSAP, ScrollTrigger and
  GLTF, DRACO and KTX2 loaders. The case study for the studio's own site describes its general stack: three.js, GSAP,
  Lenis, Nuxt and KTX texture compression ([Awwwards case study](https://www.awwwards.com/case-study-immersive-gardens-new-website.html)).
- For AREMCA: the closest match in subject and tone. Weather and terrain stand for the business, scene changes hide
  inside cloud white-outs, and the globe sits over the Caspian. Rebuild it from real rasters only: cloud photography or a
  cloudy Sentinel-2 scene as the white-out layer, the existing ETOPO/Blue Marble terrain in place of the globe.

**2. Orano: Innovation experience**: [orano.group/experience/innovation/en](https://www.orano.group/experience/innovation/en)
- Nuclear fuel cycle and mining. Studio: Immersive Garden with Grenade & Sparks ([Awwwards](https://www.awwwards.com/sites/orano)).
  Awards: SOTD 26 Nov 2018, listed in [Sites of the Year 2018](https://www.awwwards.com/websites/sites_of_the_year/).
- **Partly verified (browser):** only the landing loaded (a photo of two technicians, "Innovation is part of our DNA",
  an ENTER button). The experience behind ENTER was not opened. Not directly verified: described from
  [Immersive Garden's project page](https://immersive-g.com/projects/orano/), which describes wireframe versions of the
  tools in place of photoreal visuals, a "long press" interaction and a gamified drone control.
- Tech: context created: webgl; the bundle contains three.js, GSAP and a react-three-fiber signature.
- For AREMCA: a precedent for drawing technical equipment as line work rather than photoreal 3D, which suits the no-model
  rule. Trace real outlines (licence footprints, geological contacts, archive contours) as SVG hairlines.

**3. Terminal Industries**: [terminal-industries.com](https://terminal-industries.com/)
- AI for freight yards and logistics. Studio: REJOUICE with PROPAGANDE ([Awwwards](https://www.awwwards.com/sites/terminal-industries)).
  Awards: SOTD 3 Sep 2025, Site of the Month September 2025 ([SOTM list](https://www.awwwards.com/websites/sites_of_the_month/)).
- **Verified (browser).**
- While scrolling (15,766 px): a full-bleed dusk photo of a truck; a white panel with rounded corners rises over the
  truck as the next statement arrives ("Powering the yards behind the brands you know"); an ROI calculator; an aerial
  photo of a yard under a dotted grid with numbered bays, beside text whose words fade in one at a time; a logo grid in
  hairline cells; a dark footer.
- Tech: no WebGL context; Lenis; the bundle contains GSAP, ScrollTrigger and SplitText; Nuxt (`__NUXT__`; the award page
  lists Vue.js and Vercel); 4 `<video>` elements.
- For AREMCA: the most directly transferable reference. It reaches "AI plus heavy industry" with photography, grids and
  type alone. Aerial imagery with a survey grid is already in AREMCA's language (the Sentinel-2 Sayak frame).

**4. Earth AI**: [earth-ai.com](https://earth-ai.com/)
- AI mineral exploration, a sector peer. Studio not identified.
- **Partly verified (browser):** the hero was seen, a dusk mountain landscape behind "We find the atoms that power the
  hardware economy". The watchdog closed the page at mid-scroll (161 % CPU).
- Tech: the bundle contains GSAP, ScrollTrigger and Lenis; Nuxt per the HTML; 3 `<video>` in the HTML; scroll height
  20,835 px.
- For AREMCA: a benchmark for how a direct peer pitches terrain plus AI. Its hero is a rendered landscape; AREMCA's real
  photography and real DEM can set it apart.

**5. Fleet Space**: [fleetspace.com](https://www.fleetspace.com/)
- Space technology for mineral exploration ("Seismic Intelligence for Mineral Systems"), a sector peer. Studio not identified.
- **Partly verified (HTML):** the watchdog closed the page after load (182 % CPU), so there is no visual. Motion not observed.
- Tech (HTML/JS): GSAP, ScrollTrigger, Lenis, Webflow, Lottie.
- For AREMCA: watch it as the competitor closest in story (space data for mineral systems). Its heavy load is a reminder
  to keep AREMCA's own scenes on-demand.

**6. KoBold Metals**: [koboldmetals.com](https://koboldmetals.com/)
- AI mineral exploration, a sector peer ("Predict Everything"). Studio not identified.
- **Partly verified (HTML):** the browser attempt failed after a cap reset; the HTML answered 200. Motion not observed.
- Tech (HTML/JS): 4 `<video>`, Lottie.
- For AREMCA: the peer site leans on video and copy, not scroll scenes. AREMCA's real-data scroll scenes are a way to
  stand apart.

**7. Hydro-Québec: Mission 2035**: [mission2035.hydroquebec.com/en](https://mission2035.hydroquebec.com/en/)
- Energy utility, an energy-mix simulation game. Studio: REF Digital ([Awwwards](https://www.awwwards.com/sites/hydro-quebec-mission-2035)).
  Award: Honorable Mention 21 Nov 2024.
- **Partly verified (HTML).** Not directly verified: described from the award page, which calls it a "simulation game
  where players experiment with different energy sources", tagged 3D, animation, fullscreen.
- Tech (HTML/JS): ScrollTrigger, Lenis, Nuxt.
- For AREMCA: low priority. Interactivity of this kind would mean new content.

### Earth observation, space, science and data

**8. Glaciers I Have Known (Loom)**: [loomcollective.github.io/glaciers-field-sites](https://loomcollective.github.io/glaciers-field-sites/)
- Science and geography, a scroll-driven terrain tour. Author: Paul Hobson on Loom (per the page).
- **Partly verified (browser):** with the GPU off, the article, the chapter navigation and the text loaded; every map
  showed "Map failed to initialise". Not directly verified: described from the page itself, which says the maps "use
  Mapbox GL terrain" (`mapbox-terrain-dem-v1`, 1.5× exaggeration, Maxar imagery). A continuous tour runs through nine
  chapters, and `data-update` attributes set pitch and bearing for each step (Findelen: pitch 55, bearing 155).
- Tech: the bundle contains Mapbox GL; webgl2 refused (GPU off).
- For AREMCA: the closest technical match to what AREMCA can lawfully build. A real DEM with real imagery, chaptered
  camera states, text driving the map. AREMCA already has this in `js/terrain.js`; the pattern to borrow is one camera
  state per chapter (pitch, bearing, zoom) written in the markup.

**9. NASA Eyes on the Earth**: [eyes.nasa.gov/apps/earth](https://eyes.nasa.gov/apps/earth/)
- Earth observation, a real-time 3D Earth with satellites. Built by NASA (the page is on a NASA domain; no credit was
  readable in the fetched HTML).
- **Partly verified (HTML):** the page answered 200 with the title "Eyes on the Earth"; it is a single WebGL app. Motion not observed.
- Tech (HTML/JS): three.js.
- For AREMCA: proof that public-agency real data can carry a 3D scene. A source of ideas for satellite-track overlays,
  if AREMCA ever names the satellites behind its imagery (that would be new copy).

**10. earth.nullschool.net**: [earth.nullschool.net](https://earth.nullschool.net/)
- Science data: global wind, weather and ocean conditions. Author: Cameron Beccario ([about page](https://earth.nullschool.net/about.html)).
- **Partly verified (HTML):** the page answered 200 with 4 `<canvas>` elements. Not directly verified: the about page
  lists its data (GFS, OSCAR, WAVEWATCH III, GEOS-5, CAMS…), names D3 as its projection library and has an
  animation toggle.
- For AREMCA: real data animated as streamlines on a dark globe, no 3D model. A model for a real-data overlay
  (magnetics, drainage) on the licences terrain.

**11. Planet Labs**: [planet.com](https://www.planet.com/)
- Earth observation, a sector neighbour. Studio not identified.
- **Partly verified (HTML):** Next.js, 1 `<video>`. Motion not observed.
- For AREMCA: a tone benchmark for satellite-imagery companies.

**12. Persepolis Reimagined (Getty)**: [persepolis.getty.edu](https://persepolis.getty.edu/) (the old getty.edu/persepolis address redirects)
- Science and heritage: an architectural reconstruction. Studio: Monks ([Awwwards](https://www.awwwards.com/sites/persepolis-reimagined)).
  Awards: SOTD 1 Jun 2022, listed in [Sites of the Year 2022](https://www.awwwards.com/websites/sites_of_the_year/).
- **Partly verified (browser):** the intro beats were seen. A dusk landscape with a tree under a serif line ("Twenty-five
  hundred years ago, in what is now southern Iran, stood an ancient city…"); then the reconstructed city appears in mist
  on the plain behind, under "Today, we know it as Persepolis", with a ring counter. The run ended there, when the
  browser was shut down for the CPU incident.
- Tech: the bundle contains GSAP, ScrollTrigger and SplitText; the award page lists WebGL, GSAP and Vue.js. The
  [Awwwards case study](https://awwwards.com/case-study-getty-persepolis-reimagined.html) covers the rest (see the top-5 breakdown).
- For AREMCA: built from real terrain (the case study says the environment "started from satellite data") and told as a
  reveal through fog along a fixed camera path. That is AREMCA's archive-to-target story in another key.

**13. Tracing Art (Getty)**: [getty.edu/tracingart](https://www.getty.edu/tracingart/)
- Science and data storytelling from an archive (the Getty Provenance Index). Studio: Resn ([Awwwards](https://www.awwwards.com/sites/tracing-art)).
  Awards: SOTD 22 Jul 2025, Site of the Month July 2025 ([SOTM list](https://www.awwwards.com/websites/sites_of_the_month/)).
- **Partly verified (browser):** with the GPU off, the page stayed on its "Getty" loader for all three shots. Scroll
  height 72,400 px. The award page describes "real stories of art provenance through dynamic visuals and rich data".
- Tech: three.js r167; GSAP, ScrollTrigger, SplitText, Lenis; GLTF, DRACO and KTX2 loaders; Nuxt; webgl2 refused.
- For AREMCA: a precedent for turning an archive into scroll narrative, the same job as "Forgotten Archives".

### AI and technology

**14. Oryzo AI**: [oryzo.ai](https://oryzo.ai/)
- An AI product parody (a cork coaster launched as an AI product). Studio: Lusion, self-initiated ([project page](https://lusion.co/projects/oryzo_ai)).
  Awards: SOTD 13 Apr 2026, Site of the Month April 2026 ([Awwwards](https://www.awwwards.com/sites/oryzo-ai)).
- **Verified (browser)** for the first third (4 states; the time cap stopped the run at about 17,300 of 56,691 px).
- While scrolling: the photoreal coaster seen from above on a cutting mat with the ORYZO wordmark; "Powered by AI*" with
  the coaster held in a hand inside a glowing rainbow frame; a magazine-cover layout ("RISE … We Are So Cooked!") with
  the coaster on a coffee cup. The last two shots, 400 px apart, are identical, so this chapter is pinned (inference). The
  award page lists the elements "3D → 2D → 3D Transition", "Reveal Transition", "Gallery Transition", "Intro Transition",
  "WebGL Sketches Interaction" and "Footer Interactive Particles".
- Tech: context created: webgl2; `window.__THREE__` reads "178 - modified by Lusion" (a custom three.js build); the bundle
  contains GSAP, SplitText and Rive; 2 `<video>`.
- For AREMCA: the mechanics are what transfer: chapters that pin, and the hand-offs between flat layouts and 3D. The 2D
  map ↔ 3D terrain hand-off (concept 2) uses the same idea with a real DEM in place of a modelled product.

**15. Kriss.ai**: [kriss.ai](https://kriss.ai/)
- AI chatbot for healthcare. Studio: Studio 28K ([Awwwards](https://www.awwwards.com/sites/kriss-ai)). Awards: SOTD
  24 Oct 2024, Site of the Month October 2024 ([SOTM list](https://www.awwwards.com/websites/sites_of_the_month/)).
- **Verified (browser).**
- While scrolling (virtual scroll; the page height equals the viewport): "Hi, I'm Kriss."; a "Post-Operative Care"
  card; the camera then moves through an isometric cutaway of a clinic, from room to room ("Patient Consultation",
  "Doctors Office"), with a glass card for each room and arrow controls. The award page lists a "Zoom Transition".
- Tech: contexts created: webgl2 and webgl; no three.js found (the renderer library was not identified).
- For AREMCA: one cutaway with the camera stopping at each part is the pattern of AREMCA's own geology cross-section.
  The repo keeps it in `js/geology.js`, though `index.html` does not load it today. Real-data equivalent: the camera moves
  across a real DEM section or a real geological map, not modelled rooms.

**16. Zentry**: [zentry.com](https://zentry.com/)
- AI and web3 platform. Studio of the awarded build: Resn ([Awwwards](https://www.awwwards.com/sites/zentry)). Awards:
  SOTD 28 Aug 2024, Site of the Month August 2024.
- **Verified (browser)** for the current build. The copy now reads "Human-Agentic OS", so the site has changed since the
  2024 award, and who built the current version is not confirmed.
- While scrolling: an iridescent particle-like form between "REDEFINE" and "REALITY"; a tilted card with an orb and a 3D
  hand; product cards; huge condensed headlines; footer cards tilted in perspective.
- Tech: contexts created: webgl2 ×2; three.js r163; Lenis; the bundle contains GSAP, ScrollTrigger, SplitText, Rive and
  Spline; 15 `<video>`.
- For AREMCA: little to borrow beyond tilted-card perspective on real imagery.

**17. Shopify Editions: The Renaissance Edition (Winter '26)**: [shopify.com/editions/winter2026](https://www.shopify.com/editions/winter2026)
- Technology and commerce. Credits: Shopify Design with Danetag, Anton Kolisnyk, Nikki Stephens, Damien Mortini and Andy
  Thelander ([Awwwards](https://www.awwwards.com/sites/the-renaissance-edition)). Awards: SOTD 9 Feb 2026, Site of the
  Month February 2026.
- **Verified (browser)** for the first states only (3 shots before the time cap).
- While scrolling: a Renaissance-style painted hero with "The Re(n)ssance Edition" framed; product screenshots on a paper
  background with circular hotspots; an index of chapters pinned at left.
- Tech: contexts created: webgl ×2; three.js r181; Lenis; the bundle contains react-three-fiber, Theatre.js, Rive and
  GLTF, DRACO and KTX2 loaders; 12 `<video>`. The award page lists WebGL and Blender.
- For AREMCA: the chapter index pinned at the side is a cheap, legible device for a long single page.

**18. TRIONN**: [trionn.com](https://trionn.com/)
- AI-powered creative studio. Studio: TRIONN ([CSSDA](https://www.cssdesignawards.com/sites/trionn/49548/)). Award: CSSDA
  Website of the Day 29 Jun 2026.
- **Partly verified (HTML).** Not directly verified: the CSSDA page names Next.js, GSAP, Lenis and Three.js and tags it
  animated, scroll, WebGL.
- Tech (HTML/JS): 4 `<video>`, GSAP, ScrollTrigger, SplitText, Lenis, Next.js.

**19. Devin AI (Lusion's archive of the launch site)**: [archive-devin-ai.lusion.co](https://archive-devin-ai.lusion.co/)
- AI software engineer (Cognition). Studio: Lusion ([project page](https://lusion.co/projects/devin_ai)).
- **Partly verified (HTML).** Not directly verified: the project page speaks of "subtle storytelling, animation, and
  interactive design" and lists 3D design and WebGL. This is Lusion's archive copy, not the client's current site.
- Tech (HTML/JS): 2 `<canvas>`; three.js r148.
- For AREMCA: restraint as a model. An AI product told with light motion, which suits AREMCA's audience of investors and
  partners.

### Industrial engineering and automotive

**20. Lando Norris**: [landonorris.com](https://landonorris.com/)
- Motorsport (F1 driver). Studio: OFF+BRAND ([Awwwards](https://www.awwwards.com/sites/lando-norris)). Awards: SOTD
  17 Nov 2025; Site of the Year and Site of the Year Users' Choice on the
  [annual winners page](https://www.awwwards.com/annual-awards/winners); listed in Sites of the Year 2025.
- **Partly verified (HTML):** the software-WebGL attempt hung and timed out. The HTML answered 200 with 21 `<canvas>`
  elements, Lenis and Webflow. Not directly verified: the award page lists WebGL, GSAP and Webflow and describes "dynamic
  interactions, bold visuals". Motion not observed.
- For AREMCA: proof that Webflow-class tooling can carry SOTY-level WebGL. Craft benchmark only; the subject is far away.

**21. Scout Motors**: [scoutmotors.com](https://www.scoutmotors.com/)
- Automotive (EV). Studio: Locomotive ([Awwwards](https://www.awwwards.com/sites/scout-motors)). Awards: SOTD
  16 Jan 2025; E-Commerce of the Year on the [annual winners page](https://www.awwwards.com/annual-awards/winners).
- **Partly verified (HTML):** 2 `<video>`, 2 `<canvas>`, Lenis, GSAP. Not directly verified: the award page tags it
  Experimental, Animation, Storytelling, Photo & Video.
- For AREMCA: an example of outdoor and landscape photography carried by scroll, with no 3D asset needed.

**22. Forge Automotive**: [forgeautomotive.co.uk](https://forgeautomotive.co.uk/)
- Bespoke vehicle builds. Credits: 12 Studio, Joe Ben Taylor, Adam Roberts ([Awwwards](https://www.awwwards.com/sites/forge-automotive)).
  Award: SOTD 25 Oct 2026.
- **Partly verified (HTML):** 2 `<canvas>`, Next.js, Lenis. Not directly verified: the award page tags Infinite Scroll,
  Parallax, Transitions, Storytelling, WebGL, GSAP, Next.js.

### Architecture, real estate and outdoor

**23. ERA Residence**: [era-residence.com](https://www.era-residence.com/)
- Architecture and real estate. Credits: The First The Last, Maksym Stepenko, Ivan Chopei ([Awwwards](https://www.awwwards.com/sites/era-residence)).
  Awards: SOTD 31 Aug 2026, Site of the Month August 2026 ([SOTM list](https://www.awwwards.com/websites/sites_of_the_month/)).
- **Partly verified (HTML):** 8 `<video>`; GSAP, ScrollTrigger, SplitText, Lenis, Lottie, Barba, Webflow. Not directly
  verified: the award page tags Parallax, Storytelling, Photo & Video.
- For AREMCA: architectural photography with parallax and page transitions, and no 3D. Suits the services and
  management sections.

**24. Mammut: Expedition Baikal**: [eiger-extreme.mammut.com/en](https://eiger-extreme.mammut.com/en)
- Outdoor and expedition storytelling. Studio: Build in Amsterdam ([Awwwards](https://www.awwwards.com/sites/mammut-expedition-baikal)).
  Awards: SOTD 7 Dec 2020, listed in [Sites of the Year 2020](https://www.awwwards.com/websites/sites_of_the_year/).
- **Partly verified (HTML):** the root URL returns HTTP 500 and the headless shot showed "Internal Server Error"; `/en`
  answers 200 ("Experience | Mammut") with Next.js, Lottie and 5 `<video>`. Not directly verified: the award page lists
  Contentful, Next.js and React and tags Unusual Navigation, Gallery, Sound-Audio, Storytelling, Photo & Video. It
  describes following "Mammut Pro Team athlete Dani Arnold" to Siberia.
- For AREMCA: photo and video of a real place moving along an expedition route. Comparable to a field-season narrative,
  if AREMCA ever supplies real field footage.

### Award-winning creative and studio work

**25. Lusion v3**: [lusion.co](https://lusion.co/)
- Studio. Studio: Lusion ([Awwwards](https://www.awwwards.com/sites/lusion-v3)). Awards: SOTD 2 Oct 2023 (Dev Award
  Animations/Transitions 10.00), listed in [Sites of the Year 2023](https://www.awwwards.com/websites/sites_of_the_year/).
- **Verified (browser).**
- While scrolling (virtual scroll): a loader that counts to 100 with a 3D "L"; a "Brought to Life" hero with soft blue 3D
  shapes framing phone screens; then a project grid (Everswap, Porsche: Dream Machine, Synthetic Human, Meta: Spatial
  Fusion…). One screenshot timed out under SwiftShader, a sign of how heavy the scene is.
- Tech: context created: webgl2; three.js r158 (global and bundle), in an Astro bundle.

**26. Igloo Inc**: [igloo.inc](https://www.igloo.inc/)
- Web3 holding company (parent of Pudgy Penguins). Studio: abeto with Bureaux ([Awwwards](https://www.awwwards.com/sites/igloo-inc)).
  Awards: SOTD 23 Jul 2024, listed in [Sites of the Year 2024](https://www.awwwards.com/websites/sites_of_the_year/).
- **Verified (browser).** Full breakdown in section 4.
- While scrolling (virtual scroll): fog; an igloo of dark blocks on a snowy ridge; a single faceted ice block with a
  project label; chromatic fringes as a block formation passes; top-down views of an ice ring with a glowing core,
  widening to concentric rings.
- Tech: contexts created: webgl2 ×2; three.js r165 (`__THREE__`); the bundle contains GSAP, ScrollTrigger and GLTF,
  DRACO and KTX2 loaders. The [case study](https://awwwards.com/igloo-inc-case-study.html) names Three.js,
  three-mesh-bvh, Svelte, GSAP and Vite.
- For AREMCA: one continuous camera through a cold, mineral world. Section 4 explains how to get there without models.

**27. Messenger**: [messenger.abeto.co](https://messenger.abeto.co/)
- A browser game. Studio: abeto ([Awwwards](https://www.awwwards.com/sites/messenger)). Awards: SOTD 10 Nov 2025;
  Developer Site of the Year on the [annual winners page](https://www.awwwards.com/annual-awards/winners).
- **Partly verified (browser):** a slowly rotating miniature planet with the title and a BEGIN button. Scroll changes
  nothing; it is a game, not a scroll story. The [case study](https://www.awwwards.com/messenger.html) names Three.js,
  three-mesh-bvh, vanilla JavaScript and C++, a four-level LOD system and careful memory release for Safari on iPhone.
- Tech: contexts created: webgl2 ×2; three.js r180; GLTF, DRACO and KTX2 loaders.
- For AREMCA: only its asset-release discipline transfers; AREMCA's terrain already frees GPU memory beyond 3 screens.

**28. Bruno Simon portfolio**: [bruno-simon.com](https://bruno-simon.com/)
- Creative developer portfolio. Site of the Month January 2026 ([SOTM list](https://www.awwwards.com/websites/sites_of_the_month/));
  the 2019 version is in [Sites of the Year 2019](https://www.awwwards.com/websites/sites_of_the_year/).
- **Partly verified (browser):** the canvas stayed dark in all six shots.
- Tech: context created: webgl2; three.js r183; the bundle contains GLTF, DRACO and KTX2 loaders.

**29. Immersive Garden (studio site)**: [immersive-g.com](https://immersive-g.com/)
- Studio. Site of the Month January 2025 ([SOTM list](https://www.awwwards.com/websites/sites_of_the_month/)); Agency
  of the Year on the [annual winners page](https://www.awwwards.com/annual-awards/winners).
- **Partly verified (browser):** the loader stayed on "Innovative digital experiences studio" and counted to 84.
- Tech: contexts created: webgl and webgl2; three.js r151; the bundle contains GSAP, ScrollTrigger, SplitText, Lenis,
  Lottie and GLTF, DRACO and KTX2 loaders; Nuxt. Not directly verified: the [case study](https://www.awwwards.com/case-study-immersive-gardens-new-website.html)
  gives the stack (three.js, Nuxt, GSAP, Lenis, Strapi) and the aim of "achieving a high level of realism while
  minimizing GPU load and memory usage", through KTX compression and channel packing.

**30. La Revoltosa**: [larevoltosa.es](https://larevoltosa.es/)
- Brand revival (a Spanish soda from 1953). Studio: WAKA ([CSSDA](https://www.cssdesignawards.com/sites/la-revoltosa/50143/)).
  Award: CSSDA Website of the Day 3 Oct 2026.
- **Partly verified (HTML):** `<canvas>`; three.js, GSAP, ScrollTrigger, SplitText, Barba, Lenis. Not directly verified:
  CSSDA describes "an interactive, scroll-driven site" with Three.js 3D renders, tagged illustrated, parallax, WebGL.

**31. Unseen Studio**: [unseen.co](https://unseen.co/)
- Studio. **Partly verified (HTML):** `<canvas>`, GSAP, ScrollTrigger, three.js. Motion not observed.

**32. 14islands**: [14islands.com](https://www.14islands.com/)
- Studio. **Partly verified (HTML):** `<video>`, `<canvas>`, Next.js, three.js, Lenis. Motion not observed. Craft benchmark only.

**33. Exo Ape**: [exoape.com](https://www.exoape.com/)
- Studio. **Partly verified (HTML):** 8 `<video>`, Nuxt, GSAP, ScrollTrigger, SplitText. Motion not observed. Craft benchmark only.

### Screened, live, not catalogued (no source describes their motion)

Aerospace is covered here and by NASA Eyes and Fleet Space above: none of the aerospace sites below has an award page or a studio write-up that describes its motion, and browser checks were stopped before they could be rendered.

[Helion](https://www.helionenergy.com/) (fusion; Webflow, 2 `<video>`, 1 `<canvas>`) ·
[Varda Space](https://www.varda.com/) (GSAP, ScrollTrigger, Webflow) ·
[Boom Supersonic](https://boomsupersonic.com/) (11 `<video>`, GSAP, ScrollTrigger, Next.js) ·
[Stoke Space](https://www.stokespace.com/) (Next.js) ·
[Active Theory](https://activetheory.net/) (live; no library signatures in its HTML). All answered HTTP 200 on 2026-11-04.

### Dead, changed or unreachable on 2026-11-04 (not counted)

- **Prometheus Fuels** (Active Theory; [Awwwards SOTD 4 May 2021](https://www.awwwards.com/sites/prometheus-fuels), listed
  in Sites of the Year 2021): prometheusfuels.com now redirects to prometheusfuels.ai, a rebuilt site of cards over a
  hero video. The awarded WebGL story is gone. The studio's write-up, [Medium](https://medium.com/active-theory/prometheus-2d3c05b88ec0),
  returned 403.
- **Omega × ClearSpace** (Immersive Garden, [project page](https://immersive-g.com/projects/omega-clearspace/)): the
  launch link now leads to a 404.
- **Vallourec** (Immersive Garden, [project page](https://immersive-g.com/projects/vallourec/)): vallourec.imm-g-prod.com
  serves a certificate issued for another name (ERR_CERT_COMMON_NAME_INVALID); browsers warn, so it cannot be used publicly.
- **Hanwha Ocean 3D submarine and FPSO showroom** (FAVE; Awwwards elements [submarine](https://www.awwwards.com/inspiration/scroll-animation-submarine-hanwha-ocean)
  and [FPSO](https://www.awwwards.com/inspiration/3d-showroom-fpso-floating-production-storage-and-offloading-hanwha-ocean)):
  connection refused from two networks. Not directly verified: the element pages tag a "3D Scroll Animation - Submarine"
  with WebGL, scroll animation and storytelling, and give no detail of the sequence.
- **Navigate** (Resn, nvg8.io; [Awwwards SOTD 16 Apr 2025](https://www.awwwards.com/sites/navigate)): HTTP 525, SSL
  handshake failed.
- **Novo Holdings, Bioindustrials** ([Awwwards element](https://www.awwwards.com/inspiration/3d-scroll-novo-holdings-2)):
  the explore URL now 404s on novoholdings.com.
- **Opal Tadpole** ([Awwwards SOTD 11 Jan 2024](https://www.awwwards.com/sites/opal-tadpole), listed in Sites of the Year
  2024): the product URL redirects to the op.al home page.
- **Star Atlas** (Hello Monday; [Awwwards SOTD 3 Nov 2021](https://www.awwwards.com/sites/star-atlas)): the browser timed
  out at 25 s and fetch failed; liveness unconfirmed.
- **Apple iPhone 17 Pro**: the product URL redirects to apple.com/iphone; not inspected further.

## 3. Top 15 for AREMCA

Ranked by fit with AREMCA's story (real ground, archives, satellites, four sites in Kazakhstan) and with its constraints,
then by craft.

1. **Montfort**: an energy company told through mountains, cloud, sea and a globe over the Caspian, with clean
   match-cuts. The nearest tone and subject. *Verified.*
2. **Persepolis Reimagined**: a reveal through fog along a fixed camera path over terrain built from satellite data, with
   pre-rendered video handed to real-time WebGL. *Partly verified + case study.*
3. **Igloo Inc**: one continuous scroll-driven camera through a cold mineral world, with frost and chromatic
   transitions. *Verified + case study.*
4. **Terminal Industries**: "AI plus industry" carried by photography, survey grids and type alone; fully buildable
   within the constraints. *Verified.*
5. **Oryzo AI**: pinned chapters and documented 3D → 2D → 3D transitions; the template for map ↔ terrain hand-offs.
   *Verified (first third).*
6. **Glaciers I Have Known**: real DEM plus satellite, one camera state per chapter. AREMCA's existing terrain stack, as
   narrative. *Partly verified.*
7. **Kriss.ai**: one cutaway, the camera stopping at each part; maps onto AREMCA's cross-section idea. *Verified.*
8. **Earth AI**: the direct peer's hero and scroll stack (GSAP, ScrollTrigger, Lenis); a benchmark to beat. *Partly verified.*
9. **Fleet Space**: the peer closest in story (space data for mineral systems). *Partly verified (HTML).*
10. **Orano**: mining and nuclear, with equipment drawn as wireframe line work in place of photoreal models. *Partly
    verified + project page.*
11. **NASA Eyes on the Earth**: real satellite data as a 3D scene. *Partly verified (HTML).*
12. **earth.nullschool.net**: real data animated on a globe with no model; a template for data overlays. *Partly verified (HTML).*
13. **Mammut Expedition Baikal**: a real expedition told in photo and video along a route. *Partly verified (HTML) + award page.*
14. **Tracing Art**: an archive turned into scroll narrative, the job of "Forgotten Archives". *Partly verified.*
15. **Lando Norris**: SOTY 2025 craft on Webflow-class tooling; a quality bar, not a subject match. *Partly verified (HTML).*

## 4. Top 5 in detail

Beats are what the screenshots showed. **Inference** marks how it is probably built, where no source says so.

### 4.1 Montfort (Immersive Garden): [mont-fort.com](https://mont-fort.com/)

**Beats (native scroll, 16,886 px at a 900 px viewport, about 19 screens).**
1. Hero: the logotype over snow peaks in cloud, "scroll down to discover".
2. About 2,000 px: the frame is inside white cloud; large light caps statement text.
3. About 5,000 px: below the cloud, a dark storm deck; a tanker at sea; "Montfort Maritime / Powering progress,
   delivering energy", with a section link.
4. About 8,300 px: a 3D globe with satellite texture and cloud cover, framed on the Mediterranean, Black Sea, Caspian and
   Red Sea, with an office marker labelled at the edge.
5. About 11,800 px: a forest canopy with light shafts; "Delivering sustainable energy solutions" with ESG tabs.
6. About 15,600 px: the canopy gives way to a white footer listing Geneva, Dubai and Singapore.

**Camera and transition technique.** Every scene change is hidden inside cloud: peaks → white-out → storm deck → orbit →
canopy. The cloud is a match-cut, so the camera never needs a continuous path between unrelated places (inference from
the order of states). The award page names "3D transition" and "3D - Pages" as its elements. The DOM text sits above one
fixed canvas.

**Likely implementation (inference).** One three.js r169 renderer (observed) behind the DOM; scroll progress from Lenis
(observed) mapped through ScrollTrigger (in the bundle) to a camera timeline; clouds as layered textured sprites or
volumes; the globe a textured sphere; GLTF and DRACO for the ship and terrain (loaders in the bundle); KTX2 textures (in
the bundle), as the studio's own case study describes for its site.

**Performance and accessibility observed.** Dev Award Animations/Transitions 9.00, Accessibility 7.20, WPO 8.00
([Awwwards](https://www.awwwards.com/sites/montfort)). Native document scroll is kept (Lenis smoothing), so the scrollbar,
keyboard scrolling and anchors keep working (inference from the scroll height). Reduced motion was not tested.

**Borrow.** Cloud or haze as the cut between AREMCA's scenes: hero photo → archive sheet → terrain. A globe-scale frame
on the Caspian that settles on Kazakhstan (the licences terrain already covers 38–96°E, 34–60°N). Quiet light caps text
over imagery.
**Avoid.** Photoreal hero objects (the ship, the trees) need modelled or bought 3D assets, which AREMCA rules out. Use
real photography or real rasters instead. Do not stack five full-screen WebGL scenes; AREMCA's one-renderer rule
(`js/terrain.js`) is right.

### 4.2 Persepolis Reimagined (Monks for Getty): [persepolis.getty.edu](https://persepolis.getty.edu/)

**Beats seen.**
1. A dusk landscape with a tree, under a serif line.
2. Without a cut, the reconstructed city appears in mist on the plain behind the tree, under the second line, while a
   ring counter shows progress. The run stopped here (CPU shutdown).

**Beats described by the studio ([Awwwards case study](https://awwwards.com/case-study-getty-persepolis-reimagined.html)), not directly verified.**
"We combine two renders of Persepolis in a shader": the preloader goes from night to day, and the fog recedes through a
depth map. A pre-rendered video is laid over the real-time scene with chroma key in a WebGL shader, its grade, camera and
timing matched so the hand-off shows no cut. "We're able to scroll down and reveal the rest of the city as we fly
towards the Gate of All Nations", on "a fixed camera path". The same post effects (vignette, bloom, grain) run on every
scene "to blend them together".

**Implementation (sourced).** The environment "started from satellite data in World Creator", then went to Clarisse as
"one master scene" that produced the WebGL images, the 360 dome, the map view and the film shots. Geometry is split into
reusable parts reassembled in WebGL, with frustum culling, LOD and instancing. The bundle contains GSAP, ScrollTrigger and
SplitText (observed); the award page lists WebGL, GSAP and Vue.js.

**Performance and accessibility.** Dev Award Animations 9.60 and Accessibility 7.40, its lowest score
([Awwwards](https://www.awwwards.com/sites/persepolis-reimagined)). The run crashed under software WebGL, which shows how
heavy it is.

**Borrow.** Fog that recedes through a depth map. AREMCA has real depth: the Copernicus DEM. A shader can lift haze from
low ground to high as the user scrolls over the Sayak DEM hillshade. A fixed camera path, which suits scroll far better
than free flight. One shared grade or grain across every scene, so the photos, Sentinel-2 imagery and terrain read as
one film.
**Avoid.** The modelled city and the pre-rendered film; both are off-limits. Do not chain several real-time scenes; keep
one renderer.

### 4.3 Igloo Inc (abeto with Bureaux): [igloo.inc](https://www.igloo.inc/)

**Beats seen (virtual scroll; the page is one viewport tall and the wheel drives the scene).**
1. Fog.
2. An igloo of dark blocks with lit faces on a rocky snow ridge, mountains behind, HUD text in the corners.
3. Fog again; a single faceted ice block with a project label, close to the camera.
4. Chromatic fringes as a block formation passes at the bottom of the frame.
5. The camera looks straight down at an ice ring with a glowing core.
6. Wider: concentric rings around the core.

**Technique (sourced from the [case study](https://awwwards.com/igloo-inc-case-study.html)).** Three sections. A
real-time intro "built with code and custom shaders" flows into the main experience. Each project is "a unique ice
block" from a procedural growth algorithm. A links section uses a particle simulation that forms shapes. The camera
travels to particles in the footer. Transitions combine "chromatic aberration, tech displacement, and a frost effect".
UI text is WebGL (SDF); a scramble effect shifts the SDF texture offset to avoid style recalculation. VDB volume data is
converted and compressed to "smaller than a typical website image". Textures and shaders load and compile in the
background.

**Likely implementation (inference).** Wheel and touch deltas drive a normalised progress value, eased, that scrubs
the camera and the transition uniforms; there is no native document scroll (observed: scroll height equals the viewport).

**Performance and accessibility.** Native scroll is replaced, so the scrollbar, Page Down, find-in-page and screen-reader
reading order all depend on the site's own handling (inference; not tested). The case study says performance was
"tracked during development" for low-end devices.

**Borrow.** One continuous camera with a vocabulary of transitions. AREMCA's version: frost becomes a survey-grid
dissolve; chromatic aberration becomes a band shift on Sentinel-2. The nadir "look down" ending suits a target reveal:
the camera tilts to nadir over the Sayak footprint and the copper outline closes.
**Avoid.** Procedural ice blocks and custom VDB volumes; procedural 3D is ruled out. Do not replace native scroll; AREMCA
keeps document scroll and Lenis, which is better for accessibility.

### 4.4 Terminal Industries (REJOUICE and PROPAGANDE): [terminal-industries.com](https://terminal-industries.com/)

**Beats seen (native scroll, 15,766 px).**
1. A full-bleed dusk photo of a truck.
2. A white panel with large corner radii rises over the photo and carries the next statement. The photo stays put, so
   the panel slides over it like a stacked card (inference from two states).
3. An interactive ROI calculator.
4. An aerial yard photo under a dotted grid with numbered bays; the adjacent copy appears word by word (part-faded words
   in the shot).
5. A logo grid in hairline cells.
6. A dark footer statement.

**Implementation (inference, partly observed).** Lenis plus GSAP ScrollTrigger and SplitText (observed in the bundle) for
the word reveals and pinned panels; Nuxt (observed; the award page lists Vue.js and Vercel); 4 `<video>` elements for
loops; no WebGL.

**Performance and accessibility.** Dev Award Animations 8.80, Accessibility 7.00, WPO 8.20
([Awwwards](https://www.awwwards.com/sites/terminal-industries)). No WebGL, so no GPU risk.

**Borrow.** A panel that rises over a pinned full-bleed photograph, for the hero → About hand-off. A survey grid and
numbered cells laid over aerial imagery (AREMCA's Sentinel-2 frame of Sayak, its licence footprints). Hairline grid
cells for the services and management layouts. Word-by-word reveals with the vendored SplitText.
**Avoid.** The interactive calculator, which would be new content.

### 4.5 Oryzo AI (Lusion): [oryzo.ai](https://oryzo.ai/)

**Beats seen (native scroll, 56,691 px, about 63 screens).**
1. The photoreal coaster from above on a cutting mat, with the wordmark and product copy.
2. About 6,800 px: "Powered by AI*", the coaster held in a hand inside a glowing rainbow frame.
3. About 16,900 to 17,300 px: a magazine-cover layout with the coaster on a coffee cup. The two shots are identical,
   so the chapter is pinned (inference). The time cap stopped the run there.

**Technique (from the [Awwwards element list](https://www.awwwards.com/sites/oryzo-ai)).** "3D → 2D → 3D Transition",
"Reveal Transition", "Gallery Transition", "Intro Transition", "WebGL Sketches Interaction", "Footer Interactive
Particles". Observed: `window.__THREE__` reads "178 - modified by Lusion"; the bundle contains GSAP, SplitText and Rive.

**Likely implementation (inference).** One three.js canvas behind DOM layouts. The 3D product moves to sit in a
place the 2D layout reserves for it (the cup lid, the magazine cover), then lifts out again: the 3D → 2D → 3D hand-off.

**Performance and accessibility.** Dev Award Animations 8.60, Accessibility 7.00, WPO 8.60
([Awwwards](https://www.awwwards.com/sites/oryzo-ai)). Sixty-three screens of scroll is very long for a reader.

**Borrow.** The hand-off between the flat layout and 3D. For AREMCA: a flat SVG of Kazakhstan's outline or a contour
map in the page layout, then the live DEM terrain lifts out of it, then settles back into a flat still for the next
section. Pinned chapters at a fixed length.
**Avoid.** The photoreal product model and the length; AREMCA's sections should resolve in 2–4 screens each.

## 5. Ten original scroll concepts for AREMCA

Ground rules for all ten, from the owner's constraints:
- No modelled or procedural 3D, no Blender, no AI imagery. Geometry comes only from real geodata (DEM, footprints,
  geological map polygons) in the vendored three.js r128. Everything else is real photography or real rasters with
  CSS, SVG or canvas.
- Every scene renders on demand (only when scroll changes, never in a loop), stops off-screen, caps DPR at 1.5, and has
  a reduced-motion tier of settled stills and a no-JS tier in flow, as `js/terrain.js`, `js/archives.js` and
  `js/funnel.js` already do.
- Captions use only copy approved in `studio/input/CONTENT.md`. Any new caption, date or data credit is marked
  **needs approval**.
- What exists today: hero photo layers with ridge traces (`.hero-lines`); About "Forgotten Archives" (archive sheet →
  Sentinel-2 wipe → copper anomaly → zoom); a pinned platform stack (Read · Combine · Choose); the 174 → 19 → 4 dot
  funnel; the WebGL licences terrain with camera flights. The concepts extend these. They do not replace them.

**1. Cloud-break cut** (hero → About). *Inspired by Montfort's cloud white-outs and Persepolis's depth-map fog.*
- Beats: the hero photo as now → on scroll, a layer of real cloud imagery drifts up over the land layer → a full white-out
  → the white resolves into the paper of the archive sheet, the first frame of Forgotten Archives. A match-cut from cloud
  to paper.
- Implementation: one extra `<img>` (a real cloud photograph, or a cloudy Sentinel-2 acquisition of the same footprint,
  under the Copernicus licence already documented) with a scroll-driven `mask-image` threshold, prebaked from the
  photo's luminance. CSS only, no WebGL.
- Cost and risk: low. A licensed cloud image is needed. No new copy.

**2. Contours that rise** (licences entrance). *Inspired by Oryzo's 3D → 2D → 3D transition and Glaciers' camera states.*
- Beats: Kazakhstan first appears as flat contour lines on paper → the lines lift into relief as the terrain's height
  exaggeration ramps from 0 → the camera pitches from nadir to the current oblique → the copper border lights and the four
  sites appear (existing entrance).
- Implementation: in `js/terrain.js`, draw contour lines in the fragment shader from the DEM height
  (`fract(h / interval)`), with no new asset. Scrub `uExag` and a contour-to-shading mix by section progress. Render only
  on scroll change.
- Cost and risk: medium (shader work in r128). Keep the static still as the reduced-motion tier.

**3. Spectral peel** (Platform 02 "Combine", whose approved copy names "satellite spectral imagery"). *Inspired by
Terminal's grids over aerial photos and the existing archives wipe.*
- Beats: the Sayak Sentinel-2 true-colour frame → a horizontal wipe swaps in a SWIR false-colour composite of the same
  scene → a second wipe shows a band ratio in a copper ramp → the copper outline from Forgotten Archives redraws on top.
- Implementation: build two more registered rasters with the existing `tools/make-sayak.py` pipeline (Sentinel-2 L2A
  bands 12/8A/2 and a ratio). Use three `<img>` layers with `clip-path`, reusing the pattern in `js/archives.js`.
- Cost and risk: low to medium. Band-name labels would be **new captions (needs approval)**. The ratio map must not read
  as an AREMCA result.

**4. Exploded survey stack** (Platform pinned stack). *Inspired by Kriss.ai's cutaway, the Hanwha submarine element
(tags only) and Montfort's layering.*
- Beats: the three platform figures (archive detail, magnetics over satellite, interface) start stacked flat → in
  perspective they separate like plates (CSS `rotateX` and `translateZ`), each with its approved step label → they
  realign and collapse into the interface image.
- Implementation: CSS 3D transforms on the existing images, scrubbed with the vendored ScrollTrigger. Reduced motion:
  the current stack.
- Cost and risk: low. The plates should be co-registered crops of one area, or the stack looks decorative. This is an
  evolution of the existing stack.

**5. Return to Sayak** (licences, once Sayak is selected). *Inspired by Montfort's globe frame on the Caspian and Igloo's
nadir ending.*
- Beats: the terrain flies to Sayak (exists) → below a scale threshold, the WebGL frame cross-fades to the 10 m Sentinel-2
  frame of the same footprint (76.80–77.05°E, 47.10–47.20°N) → the archive ghost and copper target from Forgotten
  Archives return. It bookends the page's opening.
- Implementation: a hand-off in `js/licences.js` from the canvas to the existing `assets/sayak` images, matched by scale
  and centre. The 2D layer takes over and the renderer stops.
- Cost and risk: medium (matching scale and centre). No new copy. The other three sites keep the current behaviour
  until they have imagery.

**6. Two reliefs** (Platform "Combine", which names geophysics). *Inspired by nullschool's real-data layers on one globe.*
- Beats: Kazakhstan's terrain in elevation → scroll morphs the height field to a regional magnetic-anomaly grid with a
  diverging colour ramp → back to elevation.
- Implementation: a second height texture and a `mix` uniform in `js/terrain.js`; the grid prebuilt by a tools script
  from NOAA's [EMAG2v3](https://www.ncei.noaa.gov/products/earth-magnetic-model-anomaly-grid-2) (2-arc-minute). Its use
  terms and its coverage over Kazakhstan must be confirmed first.
- Cost and risk: medium. **Needs approval** for the data credit. It must be shown as public regional data, not AREMCA
  survey data.

**7. One survey line** (the whole page, as a connective motif). *Inspired by Persepolis's fixed path and Mammut's route
storytelling.*
- Beats: the first hero ridge trace continues as one hairline → it becomes the archives scan line → the funnel's
  baseline → the Kazakhstan border on the licences map → the underline of "Let's talk."
- Implementation: one SVG path per section with `pathLength=1` and `stroke-dashoffset` scrubbed by each section's
  progress, endpoints pinned at shared x positions. `aria-hidden`; no canvas.
- Cost and risk: low. The endpoints must align across breakpoints; on phones, let it restart per section.

**8. Terminator: London · Astana** (Contact). *Inspired by Montfort's office-marker globe.*
- Beats: a flat equirectangular strip from London to Astana in day imagery (Blue Marble) → as you scroll, a soft
  day/night terminator sweeps east and reveals night lights (NASA [Black Marble](https://www.earthdata.nasa.gov/data/projects/black-marble))
  → "LONDON · ASTANA" (approved) resolves as each city lights.
- Implementation: two images with a scroll-scrubbed CSS `mask-image` gradient; no WebGL.
- Cost and risk: low. The Black Marble licence must be confirmed. The terminator is decorative, so it must not imply a
  live time.

**9. Field-photo parallax** (Services or Management). *Inspired by ERA Residence's and Scout's photography with parallax.*
- Beats: a real field photograph cut into 2–3 depth planes by hand masking (foreground rock, mid valley, sky) → gentle
  parallax as the four service cards pass → the image flattens and fades into a contour texture under the next section.
- Implementation: CSS transforms on 3 PNG or WebP layers; reduced motion: one still.
- Cost and risk: low, but it needs real AREMCA field photography with confirmed rights (R11 in CONTENT.md). No AI
  infill to repair the masks.

**10. Pages to points** (Platform "Read" → Traction). *Inspired by Igloo's particles forming shapes and Tracing Art's
archive-to-visual narrative.*
- Beats: a short riffle of scanned archive sheets (real scans, once AREMCA supplies them; the placeholder until then) →
  the sheets shrink to points → the points settle into the funnel's 174-dot field, and the existing funnel beats continue.
- Implementation: a few DOM sheets with CSS 3D flips, handed to the `js/funnel.js` canvas, where each sheet's centre
  becomes a starting dot. Draws only while scrolling.
- Cost and risk: medium. It must not suggest the dots are pages (each dot is one target, per approved copy). No caption,
  or "Each dot is one target" (approved).

## 6. Sources

Award listings and pages:
[Awwwards Sites of the Year](https://www.awwwards.com/websites/sites_of_the_year/) ·
[Awwwards Sites of the Month](https://www.awwwards.com/websites/sites_of_the_month/) ·
[Awwwards annual winners](https://www.awwwards.com/annual-awards/winners) ·
[Awwwards three.js listing](https://www.awwwards.com/websites/three-js/) ·
[Awwwards automotive listing](https://www.awwwards.com/websites/automotive/) ·
[Montfort](https://www.awwwards.com/sites/montfort) ·
[Orano](https://www.awwwards.com/sites/orano) ·
[Terminal Industries](https://www.awwwards.com/sites/terminal-industries) ·
[Hydro-Québec Mission 2035](https://www.awwwards.com/sites/hydro-quebec-mission-2035) ·
[Persepolis Reimagined](https://www.awwwards.com/sites/persepolis-reimagined) ·
[Tracing Art](https://www.awwwards.com/sites/tracing-art) ·
[Oryzo AI](https://www.awwwards.com/sites/oryzo-ai) ·
[Kriss.ai](https://www.awwwards.com/sites/kriss-ai) ·
[Zentry](https://www.awwwards.com/sites/zentry) ·
[The Renaissance Edition](https://www.awwwards.com/sites/the-renaissance-edition) ·
[Lando Norris](https://www.awwwards.com/sites/lando-norris) ·
[Scout Motors](https://www.awwwards.com/sites/scout-motors) ·
[Forge Automotive](https://www.awwwards.com/sites/forge-automotive) ·
[ERA Residence](https://www.awwwards.com/sites/era-residence) ·
[Mammut Expedition Baikal](https://www.awwwards.com/sites/mammut-expedition-baikal) ·
[Lusion v3](https://www.awwwards.com/sites/lusion-v3) ·
[Igloo Inc](https://www.awwwards.com/sites/igloo-inc) ·
[Messenger](https://www.awwwards.com/sites/messenger) ·
[Prometheus Fuels](https://www.awwwards.com/sites/prometheus-fuels) ·
[Navigate](https://www.awwwards.com/sites/navigate) ·
[Opal Tadpole](https://www.awwwards.com/sites/opal-tadpole) ·
[Star Atlas](https://www.awwwards.com/sites/star-atlas) ·
[Hanwha submarine element](https://www.awwwards.com/inspiration/scroll-animation-submarine-hanwha-ocean) ·
[Hanwha FPSO element](https://www.awwwards.com/inspiration/3d-showroom-fpso-floating-production-storage-and-offloading-hanwha-ocean) ·
[Hydro-Québec element](https://www.awwwards.com/inspiration/scroll-hydro-quebec-mission-2035) ·
[Novo Holdings element](https://www.awwwards.com/inspiration/3d-scroll-novo-holdings-2) ·
[CSSDA La Revoltosa](https://www.cssdesignawards.com/sites/la-revoltosa/50143/) ·
[CSSDA TRIONN](https://www.cssdesignawards.com/sites/trionn/49548/)

Case studies and studio pages:
[Igloo Inc case study (Awwwards)](https://awwwards.com/igloo-inc-case-study.html) ·
[Messenger case study (Awwwards)](https://www.awwwards.com/messenger.html) ·
[Immersive Garden website case study (Awwwards)](https://www.awwwards.com/case-study-immersive-gardens-new-website.html) ·
[Persepolis Reimagined case study (Awwwards)](https://awwwards.com/case-study-getty-persepolis-reimagined.html) ·
[Active Theory: Prometheus (Medium, 403 to this fetcher)](https://medium.com/active-theory/prometheus-2d3c05b88ec0) ·
[Lusion projects](https://lusion.co/projects) ·
[Lusion: Oryzo AI](https://lusion.co/projects/oryzo_ai) ·
[Lusion: Devin AI](https://lusion.co/projects/devin_ai) ·
[Immersive Garden projects](https://immersive-g.com/projects) ·
[Immersive Garden: Orano](https://immersive-g.com/projects/orano/) ·
[Immersive Garden: Omega ClearSpace](https://immersive-g.com/projects/omega-clearspace/) ·
[Immersive Garden: Vallourec](https://immersive-g.com/projects/vallourec/) ·
[nullschool about](https://earth.nullschool.net/about.html) ·
[GSAP showcase](https://gsap.com/showcase/) ·
[FWA](https://thefwa.com/) ·
[Godly (redirects to recent.design)](https://godly.website/)

Live sites inspected:
[mont-fort.com](https://mont-fort.com/) · [orano.group/experience/innovation/en](https://www.orano.group/experience/innovation/en) ·
[terminal-industries.com](https://terminal-industries.com/) · [earth-ai.com](https://earth-ai.com/) ·
[fleetspace.com](https://www.fleetspace.com/) · [koboldmetals.com](https://koboldmetals.com/) ·
[mission2035.hydroquebec.com/en](https://mission2035.hydroquebec.com/en/) ·
[loomcollective.github.io/glaciers-field-sites](https://loomcollective.github.io/glaciers-field-sites/) ·
[eyes.nasa.gov/apps/earth](https://eyes.nasa.gov/apps/earth/) · [earth.nullschool.net](https://earth.nullschool.net/) ·
[planet.com](https://www.planet.com/) · [persepolis.getty.edu](https://persepolis.getty.edu/) ·
[getty.edu/tracingart](https://www.getty.edu/tracingart/) · [oryzo.ai](https://oryzo.ai/) · [kriss.ai](https://kriss.ai/) ·
[zentry.com](https://zentry.com/) · [shopify.com/editions/winter2026](https://www.shopify.com/editions/winter2026) ·
[trionn.com](https://trionn.com/) · [archive-devin-ai.lusion.co](https://archive-devin-ai.lusion.co/) ·
[landonorris.com](https://landonorris.com/) · [scoutmotors.com](https://www.scoutmotors.com/) ·
[forgeautomotive.co.uk](https://forgeautomotive.co.uk/) · [era-residence.com](https://www.era-residence.com/) ·
[eiger-extreme.mammut.com/en](https://eiger-extreme.mammut.com/en) · [lusion.co](https://lusion.co/) ·
[igloo.inc](https://www.igloo.inc/) · [messenger.abeto.co](https://messenger.abeto.co/) ·
[bruno-simon.com](https://bruno-simon.com/) · [immersive-g.com](https://immersive-g.com/) ·
[larevoltosa.es](https://larevoltosa.es/) · [unseen.co](https://unseen.co/) · [14islands.com](https://www.14islands.com/) ·
[exoape.com](https://www.exoape.com/) · [helionenergy.com](https://www.helionenergy.com/) · [varda.com](https://www.varda.com/) ·
[boomsupersonic.com](https://boomsupersonic.com/) · [stokespace.com](https://www.stokespace.com/) ·
[activetheory.net](https://activetheory.net/)

Data sources named in the concepts:
[NOAA EMAG2](https://www.ncei.noaa.gov/products/earth-magnetic-model-anomaly-grid-2) (the page states no licence; confirm) ·
[NASA Black Marble](https://www.earthdata.nasa.gov/data/projects/black-marble) (confirm use terms)
