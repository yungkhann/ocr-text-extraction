# Skill routing and optional integrations

Inspect available skill metadata at intake; `node scripts/doctor.mjs` inventories common local paths without installing anything. Agent/runtime skill lists take precedence over filesystem presence. Read only selected skills. No absolute user-specific path is required by this template.

| Capability | Select when | Missing-tool behavior |
| --- | --- | --- |
| `frontend-design` | New UI or substantial visual redesign | Use `workflows/design.md`; do not claim Anthropic provenance from a name alone |
| Impeccable `critique`, `audit` | Every visual review when available | Mandatory studio critique and axe still run |
| Impeccable `adapt`, `normalize`, `typeset`, `layout`, `animate`, `polish`, `optimize`, `harden` | Findings call for that particular correction | Fix the finding directly using studio procedures |
| Matt Pocock `prototype`, `codebase-design`, `diagnosing-bugs` | Consequential uncertainty, module interface decision, difficult bug | Use a local plan or direct diagnosis |
| Matt Pocock `code-review` | A substantial implementation merits branch/spec review | Review against the plan and standards; use a focused reviewer when available |
| Matt Pocock `tdd`, `research`, `grilling` | Test-first explicitly requested, research needed, or user asks to stress-test a decision | Do not force these onto routine builds |
| ECC `verification-loop`, `frontend-patterns`, `security-review`, planner/reviewer/e2e roles | Already installed, reviewed and appropriate to stack/risk | Studio plan, checks, security review, continuity and Playwright are self-contained |

Read the selected skill's actual instructions before invocation. If a skill mandates unrelated approvals, global tools, external uploads or a different scope, omit that integration and record why. User authorization and project constraints remain controlling. Do not pretend ECC slash commands or named agents exist in Codex. Use actual tools exposed by the runtime. One independent reviewer is enough; avoid automatic teams for small websites.

ECC was evaluated as an engineering reference, not vendored or installed. Adopted ideas: explicit plan, build/type/lint/test verification, confidence-based defect review, frontend state/error discipline, scoped security checks, and compact handoff state. Not adopted: blanket coverage quotas, automatic hook execution, persistent global memory, global agent-browser installs, or mandatory confirmation for routine planning. See `ENVIRONMENT_AUDIT.md` in the studio source for the dated audit and links; that host-specific audit is not copied to client projects.

Optional installation is a separate deliberate task: review upstream files/licenses, install only needed skills project-locally, check naming collisions (especially `frontend-design`), and run the doctor again. No global ECC/Impeccable installation or hook activation is required for this workflow.
