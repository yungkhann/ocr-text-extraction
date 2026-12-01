# Homepage design improvement workflow

Use this workflow when improving Tabigat's existing homepage. Implement the
improvements in the repository and complete visual refinement; an audit or
design proposal alone does not complete an implementation request.

## 1. Load Impeccable and project context

**Impeccable is mandatory for this workflow.** Load the installed skill and
follow its actual instructions. Use its critique, audit and polish workflows.
Current Claude command syntax is `/impeccable critique`, `/impeccable audit`
and `/impeccable polish`; use the equivalent interface if the installed version
differs. If Impeccable is unavailable, report that prerequisite before
implementation. Never claim to have used an unavailable skill.

Read:

- [`CLAUDE.md`](../../CLAUDE.md)
- [`DESIGN_DIRECTION.md`](DESIGN_DIRECTION.md)
- [`DESIGN_SYSTEM.md`](DESIGN_SYSTEM.md)
- [`MOTION_SYSTEM.md`](MOTION_SYSTEM.md)
- [`HOMEPAGE_PLAN.md`](HOMEPAGE_PLAN.md)
- [`research/REFERENCE_STUDY.md`](research/REFERENCE_STUDY.md)

Read only the product documentation relevant to the homepage. Inspect the
current implementation, shared components, tokens, assets and project scripts.

The redesign documentation governs visual design; the AS-IS product
documentation governs verified functionality. Follow the conflict priority in
`CLAUDE.md`. Treat proposals in `HOMEPAGE_PLAN.md` as proposals rather than
proof of approval; use current instructions and implementation to establish
what has already been decided. Preserve existing routes, working behavior and
unrelated user changes.

Use the existing reference study instead of repeating broad research. Consult
an external reference only to resolve a specific unanswered question:

- Future Forest Company / Giant Peach: art direction and photography.
- Conservation Northwest: information hierarchy.
- Conservation International: restrained motion.

Complete this step when the homepage's current behavior, applicable design
rules, assets and Impeccable invocation are understood.

## 2. Establish the visual target

The experience should feel like Kazakhstan's digital nature atlas: editorial,
geographically grounded, photographic, spacious and precise.

Approximately 60% of the visual atmosphere should come from nature,
landscapes, forests, imagery and composition. This is an art-direction
principle, not a quota for forest content or green backgrounds.

Use the approved forest, moss, sage, stone and natural-paper tokens. Let strong
photography, typography and composition establish identity. The homepage must
make it easy to open the interactive map, discover environmental domains,
explore regions, and find services and help.

Give every card, control, icon and decorative treatment a content or interaction
purpose. Use editorial hierarchy and varied composition instead of repetitive
card grids. Make whitespace support grouping and reading rather than merely
lengthening the page. Preserve useful controls and the strongest existing
design elements.

## 3. Critique before editing

Run the application and inspect the current rendered homepage. Capture baseline
screenshots at viewport widths of 360, 768, 1024 and 1440px. Include the whole
page and focused views where full-page screenshots obscure details.

Use Impeccable critique to identify the five highest-impact weaknesses, or fewer
if fewer material issues exist. For each finding, record where it appears, why
it weakens the experience, and the specific change that would improve it.

Briefly consider three composition approaches within the approved visual
system. Select the strongest yourself, explain the choice, and proceed with
one implementation. Use the critique to decide how much restructuring is
justified; preserve successful existing composition where appropriate.

Complete this step with baseline screenshots, prioritized findings and a short
design rationale that connects the selected approach to the homepage's tasks.

## 4. Implement the homepage improvements

Work on the homepage only unless the user explicitly expands the scope.
Change shared components when necessary and inspect affected uses for
regressions. Use the existing Astro and Tailwind architecture, semantic tokens
and established primitives. Extend the shared system deliberately when a
reusable pattern needs a new token.

Prioritize:

- Clear hierarchy and a useful primary map action.
- Confident typography with correct Kazakh and Russian glyph coverage.
- Intentional section rhythm and varied content composition.
- Strong image selection, cropping and readable text placement.
- Useful density in navigation, domain lists, regions and services.
- Mobile-first layouts designed for their screen size.

Use authentic, appropriately licensed imagery where available. Keep statistics,
geographic captions, data and functionality grounded in verified sources.
Identify missing assets honestly and label placeholders as unfinished.

Follow the existing motion system. Motion must support reading and navigation,
respect reduced-motion preferences and preserve performance.

Complete this step when the selected improvements render in the running
application and the homepage's existing actions remain usable.

## 5. Inspect, fix and repeat

Use Playwright or available browser tools to capture and actually inspect the
rendered result at the baseline widths. Use Impeccable critique again to assess
hierarchy, typography, alignment, whitespace, section rhythm, image crops,
contrast, content density, CTA clarity, visual repetition and mobile behavior.

List the remaining highest-impact problems, fix them and capture new
screenshots. Repeat until structural problems are resolved and remaining
changes are minor. Successful compilation alone is not evidence of visual
quality. If progress stalls because of a missing asset, product decision or
browser capability, report the specific limitation instead of claiming success
or repeating inconclusive edits.

Run Impeccable audit for accessibility, responsiveness, performance and
implementation defects. Fix material findings within scope and recheck affected
behavior. Then use Impeccable polish for final spacing, typography, states,
interaction feedback and consistency. Inspect the rendered result again after
polish and rerun checks affected by its changes.

If browser inspection is unavailable, explicitly report that visual verification
is incomplete. Source inspection does not substitute for viewing screenshots
or checking real interactions.

## 6. Verify and hand off

Before reporting completion, verify:

- The homepage expresses the approved Tabigat identity.
- Main actions, navigation and locale switching still work.
- Kazakh and Russian layouts handle real copy lengths.
- Layouts have no unintended horizontal overflow or overlapping content.
- Keyboard focus, mobile navigation and reduced motion work.
- Photography loads correctly and avoids layout shifts.
- Relevant typecheck, build and tests from the project scripts pass.
- Any shared components changed by the work remain usable in affected routes.

Finish with a concise report of the main design improvements and their purpose,
before-and-after screenshot locations, checks performed and results, and any
remaining asset or verification limitations. Distinguish verified outcomes
from incomplete checks.

Complete the implementation and refinement loop without pausing for routine
design decisions. Ask only when a genuinely blocking product decision cannot
be resolved from the repository or current user instructions.

## Impeccable references

These links explain the distinct workflows. The installed skill governs actual
invocation and execution:

- [Critique: design judgment](https://impeccable.style/docs/critique/)
- [Audit: technical quality](https://impeccable.style/docs/audit/)
- [Polish: final refinement](https://impeccable.style/docs/polish/)
