# Working contract

The one instruction is: **Use site-studio to build this website end to end.** Inputs live in `studio/input/`. The agent owns routine technical and design decisions and carries the task through verification within the current session's permissions.

Sequence: intake and plan → reference analysis → design system → incremental implementation → engineering checks → browser captures → visual critique → fixes → fresh verification → delivery. Read the matching file in `studio/workflows/` at each phase. The top-level skill holds the routing; procedures live here, not in persistent instructions.

Persist a compact plan in `studio/plans/IMPLEMENTATION.md`: routes and content sources, journeys, architecture, chosen stack, checkpoints, risks, tests, performance budgets and applicability decisions. Persist completed work, outstanding issues, current evidence paths, iteration count and the exact next action in `studio/STATE.md`. Resume by reading these artifacts and checking current source/evidence fingerprints.

Three refinement cycles is the default. Each cycle must target concrete findings and produce fresh evidence after fixes. If two cycles make no progress on the same blocker, document it and seek the missing fact/tool/authorization. Do not replace working architecture or endlessly revise taste to consume the cycle budget.

Evidence is project-local. No bootstrap, QA, review or finalization command deploys, pushes, sends messages, starts a paid service, changes agent security settings, or invokes a model API. Skills are instructions, not executable enforcement. `verify.mjs` enforces the recorded evidence gate but cannot prove a reviewer actually looked at an image; reviewer honesty remains essential.
