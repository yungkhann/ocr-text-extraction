# Website project

This repository includes Website Studio. Add your brief, content, references and assets to `studio/input/`, then open Codex in this directory and say:

> Use site-studio to build this website end to end.

For explicit selection in Codex, use `$site-studio`. In Claude Code use `/site-studio`. If a running session predates initialization, start a fresh session; the direct fallback is “Read .agents/skills/site-studio/SKILL.md and follow it.”

The agent chooses a suitable stack, writes the design/plan, builds complete journeys and performs the browser/critique loop. No framework has been installed yet. Decisions and resume information live in `studio/STATE.md`.

Install the optional browser tooling locally when needed:

```sh
npm ci --prefix tooling/visual-qa --ignore-scripts
node scripts/doctor.mjs
```

Use compatible cached Chromium, or install it within the project:

```sh
PLAYWRIGHT_BROWSERS_PATH="$PWD/tooling/visual-qa/browsers" ./tooling/visual-qa/node_modules/.bin/playwright install chromium
```

Use that same `PLAYWRIGHT_BROWSERS_PATH` when running QA. The full commands and limits are in `studio/workflows/verification.md`. Review results in `studio/reviews/FINAL.md` and linked screenshots. A successful build alone cannot pass delivery.

Customize `studio.config.json` for source roots, engineering checks, routes/journeys, local preview port and performance budgets. Keep 1440/768/390 coverage and reduced-motion captures. `studio/INTEGRATIONS.md` explains optional skills; none is required for the base workflow. Publishing, pushes, external writes/uploads, global/system changes and executable hooks require authorization under `AGENTS.md`.
