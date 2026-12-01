# Motion and cinematic work

Choose CSS/SVG for simple motion, GSAP/ScrollTrigger for choreography, and Three.js or React Three Fiber only when the scene serves the brief. Verify uncertain API usage in official docs. Do not install heavyweight authoring tools automatically.

Document purpose, trigger, timing/easing, scroll phases, input behavior and responsive treatment. Keep content readable before JS loads; avoid scroll traps and interaction delays. Animate transform/opacity where practical, clean up timelines/listeners/renderers on unmount and route changes, pause offscreen/hidden scenes, limit DPR and texture/model sizes, and avoid a continuous render loop for a static scene.

For reduced motion, remove parallax, scroll scrubbing and nonessential loops; provide a readable static state without hidden content. Provide poster/image or simpler SVG fallbacks when WebGL fails or device capability is low. Reduced motion is not merely a shorter animation duration.

Capture normal and reduced-motion screenshots plus meaningful scroll states. Screenshots cannot prove timing or frame performance: observe live interactions and record a trace/video or frame-time measurements. For 3D-heavy work measure representative runtime under constrained CPU/device settings, compare p95 frame time with the project budget, verify WebGL/context-loss fallbacks, and document hardware and lab limits. Do not label DCL as a GPU benchmark.
