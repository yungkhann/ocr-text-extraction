---
name: site-studio
description: Build or redesign a website end to end from studio inputs, including design direction, implementation, browser QA, screenshot critique, and refinement. Use for site-studio or website-studio workflow requests. Excludes changes to studio tooling itself.
---

# Site Studio

Work from the repository root. Read `AGENTS.md`, `studio/WORKFLOW.md`, `studio/QUALITY_GATES.md`, `studio.config.json`, and `studio/STATE.md`. Maintain state after each meaningful phase so another session can resume without repeating work.

1. **Understand.** Read all files in `studio/input/`, inspect supplied assets and project conventions, and inventory available skills/tools. Use [planning](../../../studio/workflows/planning.md). Make reversible choices autonomously. Ask only for genuinely blocking facts or authorization; continue independent work while waiting. Never invent company facts or rights.
2. **Design.** Before substantial UI code, use [reference and design](../../../studio/workflows/design.md). Save `studio/design/REFERENCE_ANALYSIS.md` and `DESIGN.md`. For ambitious work compare distinct directions and document the selection. Use available frontend-design and relevant Impeccable skills through [integrations](../../../studio/INTEGRATIONS.md).
3. **Build.** Use [implementation](../../../studio/workflows/implementation.md) and [assets](../../../studio/workflows/assets.md). For scroll, video, SVG, GSAP, or 3D work also read [motion](../../../studio/workflows/motion.md). Build complete journeys incrementally; configure real checks and browser smoke steps for the stack.
4. **Review and refine.** Run BUILD → RUN → SCREENSHOT → CRITIQUE → FIX → VERIFY with [verification](../../../studio/workflows/verification.md) and [critique](../../../studio/workflows/critique.md). Open every screenshot, including interaction states and reduced-motion captures. Use an independent reviewer when available and proportionate; give the reviewer the brief, design, evidence and rubric without your proposed verdict. Otherwise record a separate self-review and disclose that limitation. Do not invoke an unrelated skill merely because it is installed.
5. **Deliver.** Stop after the configured maximum (default three) meaningful refinement cycles, or sooner when gates pass. A blocker or exhausted loop produces a partial/unverified report. Run `node scripts/verify.mjs --report <report.json> --review <visual-review.json> --checks <checks.json>`. Draft `studio/reviews/FINAL.md` before running the final gate, with scope, commands/results, evidence links, findings/fixes, limitations and local run instructions. Summarize the outcome to the user.

Honor `AGENTS.md` permission boundaries throughout. This is an agent workflow, not an unattended daemon: it uses the tools and permissions of the current session and cannot guarantee subjective excellence or authorize publishing.
