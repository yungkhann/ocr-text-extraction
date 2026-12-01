# Quality gates

| Gate | Required evidence | Failing condition |
| --- | --- | --- |
| Intake | Plan with content provenance, routes, journeys and assumptions | Missing blocking facts, fabricated claims, inaccessible references represented as analyzed |
| Design | Written concept, tokens and responsive/motion rules before UI build | No deliberate visual direction or missing content hierarchy |
| Engineering | `checks.json` from configured build, lint, type and meaningful test commands | Failed check, empty check list, stale source; explain non-applicable checks in the plan |
| Browser | Current Playwright report, all routes at 1440, 768 and 390px, normal and reduced motion | Runtime/console/network/HTTP errors, missing assets, overflow, selected axe violation, failed journey assertion or performance budget |
| Visual | Open every capture; record concrete observations and matching hashes | Unread screenshot, unresolved defect, illegible text, poor hierarchy, alignment or imagery, broken interaction state |
| Accessibility | axe plus manual keyboard, focus, zoom and reduced-motion review | Inaccessible core flow; automation alone does not establish WCAG conformance |
| Assets | Register and permission evidence, attribution where required | Unknown rights, missing file, undisclosed placeholder, unmet attribution |
| Delivery | `verify.mjs` succeeds and `FINAL.md` links evidence | Claiming complete while a required gate is failed, blocked or not run |

Visual review distinguishes defects (clipping, inconsistency, unreadable text, inaccessible interaction, disagreement with a brief requirement) from preferences (a different palette without evidence the chosen one fails). Preferences do not force endless revisions. Review hierarchy, type, alignment, spacing, composition, color, image quality, consistency, reference alignment and art direction in the written summary.

Chromium screenshots demonstrate tested viewports, not real-device compatibility. DCL and transfer budgets are lab diagnostics, not LCP/INP/CLS. For cross-browser support, motion-heavy performance, production data or authentication, add project-specific checks and evidence. Never silently waive a requirement to make the gate green. A limited delivery must name the failed/unverified gate and next action.
