# Project brief

Supplied by the AREMCA site owner on 2026-10-25. The structured summary comes first; the original wording follows so nothing is lost.

## Summary

- **Project/company and what it offers:** AREMCA, a critical-minerals exploration company (London, UK / Astana, KZ). It pairs a proprietary AI platform built on Soviet-era geological archives and modern remote sensing with in-country expertise, and holds four priority licences in Kazakhstan.
- **Audience and their main need:** investors, partners, government and institutional contacts evaluating what AREMCA does, where its licences are and who runs it. Secondary: visitors to the Metal Explorer.
- **Primary visitor action:** understand the proposition and contact AREMCA (email `hq@aremca.net`). No conversion metrics are defined.
- **Pages and required sections:** the company page (`index.html`: hero, About, Services, Platform, Active licences with the Kazakhstan globe, Traction, Management and Advisory Board, Contact) and the Metal Explorer (`metal-explorer/index.html`). Keep URLs, anchors and navigation structure.
- **Required journeys:** navigate by menu (desktop and mobile) to each section; explore the licences on the globe; reach the Metal Explorer and back; copy or open the contact email.
- **Functional requirements and integrations:** static site, no backend. Existing working functions: smooth-scroll navigation, mobile menu, interactive globe, copy-email button, Metal Explorer. There is no contact form; do not add one without a real destination.
- **Brand voice and constraints:** plain, confident, concrete, no hype. Do not invent facts, statistics, licences, projects or achievements. Flag contradictions for review.
- **Desired motion:** cinematic, scroll-driven storytelling at the level of zetta-joule.com, with reduced-motion fallbacks and good performance.
- **Stack and hosting:** keep the existing plain HTML/CSS/JS (no build step) unless a change is genuinely necessary. No deployment, pushes or uploads.
- **Constraint update (2026-10-25):** do not create or procedurally generate 3D models; do not install or run Blender, heavyweight 3D tools or local AI generation. Use existing optimized assets only; otherwise polished 2D imagery and CSS/SVG effects. Keep RAM/GPU use modest.
- **Facts the agent must not assume:** licence marker names, licence boundaries/centroids, office addresses, any figure not in `CONTENT.md`.
- **Local preview / submission behaviour:** served locally over HTTP; the email button copies the address (no messages are sent).

## Original brief (verbatim)

> I want to completely redesign the AREMCA website in this repository into a premium, cinematic, highly interactive experience inspired by ZettaJoule.
>
> **Primary reference:** https://zetta-joule.com/
>
> **What I like:** Cinematic, immersive website experience. Exceptional visual quality and art direction. Large, sophisticated editorial typography. High-quality 3D objects, materials, and lighting. Smooth, precisely choreographed scroll animations. Scroll-driven storytelling and camera movements. Seamless transitions between sections. Sophisticated image reveals and masking effects. Interactive elements and micro-interactions. Layered compositions, parallax, and depth. Beautiful loading and entrance animations. Strong visual hierarchy and intentional spacing. Polished desktop and mobile experiences. The feeling of a custom-built, award-quality website rather than a generic template.
>
> **What to keep from my website:** All existing AREMCA company information and verified facts. Approved text, services, and platform descriptions. Geological exploration and mining licence information. Kazakhstan maps and geographic data. Management profiles and real photographs. Existing contact information. URLs and navigation structure. Working forms and integrations. Existing framework and functional components where practical. Useful existing assets and visualizations. Do not invent company facts, statistics, licences, projects, or achievements. Flag contradictory information for review.
>
> **What to change:** Completely rethink the visual direction and page composition. Redesign the hero into a cinematic geological experience. Improve typography, color palette, layouts, and spacing. Replace generic cards with more sophisticated compositions where appropriate. Remove or redesign the oversized decorative gold ribbon. Improve geological imagery, diagrams, and maps. Introduce immersive scroll-driven storytelling. Add meaningful 3D experiences where appropriate. Improve section transitions and interaction design. Make the visual system consistent across the entire website. Dramatically improve mobile responsiveness. Improve animation quality, timing, and performance.
>
> **Creative direction:** ZettaJoule communicates complex technology through cinematic visuals and carefully coordinated interactions. Apply the same design philosophy to AREMCA's geological exploration and AI-driven mineral intelligence. Instead of nuclear reactors, explore original geological visual concepts: detailed mineral specimens and geological formations; cinematic terrain and mountains; Earth's subsurface and geological layers; Kazakhstan exploration landscapes; animated geological maps and mineral deposits; historical Soviet geological documents transforming into digital intelligence; satellite imagery, geophysical data, and exploration targeting. Use these only when they serve the narrative. Do not add effects merely for decoration. The result should feel as polished and immersive as ZettaJoule, but with an original AREMCA identity.
>
> **Reference analysis:** Open https://zetta-joule.com/ in an actual browser and explore it (scroll states, animations, interactions, navigation, mobile). Document findings in `studio/design/REFERENCE_ANALYSIS.md`. Do not merely imitate colors or screenshots; do not copy proprietary assets, code, or distinctive brand artwork. If browser inspection is unavailable, report the limitation.
>
> **Assets:** Use existing assets wherever appropriate. If better photos, textures, HDRIs, or 3D resources are necessary, research commercially usable sources (Unsplash, Pexels, Poly Haven). Verify and document every external asset's licence. Prefer high-resolution, authentic geological and industrial imagery. No watermarked assets, unclear licences, low-quality placeholders, or unrelated decorative images. Do not install Blender or heavyweight system software without authorization.
>
> **Implementation:** Establish the design direction and visual system before substantial implementation. Use the strongest appropriate frontend techniques (GSAP, ScrollTrigger, Three.js, React Three Fiber, SVG animation, image sequences, optimized video) where they provide real value. Preserve the existing framework unless a change is genuinely necessary. Build the entire website, not just the hero, as one continuous choreographed experience. Prioritize visual quality, functionality, smooth motion, accessibility, and performance equally.
>
> **Quality and verification:** Follow Website Studio end to end (ANALYZE → DESIGN → BUILD → TEST → SCREENSHOT → CRITIQUE → REFINE → VERIFY). Use Impeccable and frontend-design where relevant. Run the site in a real browser; inspect desktop, tablet and mobile screenshots; test scroll animations and interactions; critique against the reference and the brief; fix weak compositions, typography, inconsistency, imagery, timing, whitespace, generic components, mobile problems, broken interactions, performance and accessibility issues. Use an independent reviewer where supported. Implement reduced-motion fallbacks. Do not claim visual or animation quality without browser evidence.
>
> **Final deliverable:** redesigned functional site; ZettaJoule-inspired cinematic animation; cohesive original identity; high-quality geological imagery and visualizations; responsive layouts; reference analysis; updated design system; asset licence register; before-and-after screenshots; browser testing results; independent visual critique; final verification report. Do not push, deploy, modify unrelated repositories, upload private data, or make unauthorized system changes.
>
> **Success criterion:** the same level of sophistication, cinematic storytelling, smoothness and visual craftsmanship as ZettaJoule, applied to AREMCA's brand, geological exploration and real company information; a cohesive custom-designed experience rather than components with animations added afterwards.
