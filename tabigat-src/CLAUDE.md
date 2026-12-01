# Tabigat Redesign

We are redesigning:

https://tabigat.gov.kz/

Tabigat should become a **modern digital environmental atlas of Kazakhstan**.

The redesign must preserve the real product functionality while replacing the existing visual experience with a premium, minimal, forest-led editorial system.

---

# 1. Sources of truth

There are three different sources of truth. Do not confuse their responsibilities.

## Existing product behavior

The current Tabigat product is documented under:

```text
tabigat-documentation/
```

These files describe the **AS-IS product**:

- routes
- content
- navigation
- map functionality
- services
- interactions
- forms
- states
- languages
- known/unknown behavior

Use these files to determine **what the product must do and contain**.

Do NOT read the entire documentation folder by default.

Read only the files relevant to the current task.

Do not remove verified functionality.

Do not invent backend functionality.

Do not fabricate environmental data, statistics, map layers, services or content.

If existing documentation marks something as UNKNOWN or UNVERIFIED, do not silently invent an answer.

---

## New visual system

The redesign source of truth is:

```text
docs/redesign/DESIGN_DIRECTION.md
docs/redesign/DESIGN_SYSTEM.md
docs/redesign/MOTION_SYSTEM.md
```

These files define **HOW the new product should look and behave visually**.

Treat them as authoritative.

Do not create a new visual language on individual pages.

If implementation reveals that the design system genuinely needs a new pattern, extend the shared system deliberately rather than solving it locally with arbitrary styling.

---

## Page-specific product documentation

When implementing a route, read its specific documentation.

Example:

```text
tabigat-documentation/pages/ABOUT.md
```

Do not read unrelated page files unless the current route depends on them.

For map work, read only the relevant files under:

```text
tabigat-documentation/map/
```

---

# 2. Design identity

The product should feel like:

> A premium digital environmental atlas of Kazakhstan with a sophisticated forest-led identity.

The visual experience should be:

- minimal
- modern
- premium
- editorial
- nature-first
- highly photographic
- spacious
- restrained
- institutional
- accessible
- functional

It must NOT feel like:

- a generic government portal
- a generic environmental NGO template
- a SaaS dashboard
- a startup landing page
- a forestry corporation
- a national-park tourism site
- a default Tailwind template
- an AI-generated landing page

---

# 3. Forest-forward direction

Approximately **60% of the overall visual atmosphere** should feel forest-derived.

This is an ART-DIRECTION rule.

It does NOT mean that 60% of the written content should be about forests.

Forest influence should appear through:

- photography
- large color planes
- section atmosphere
- visual rhythm
- natural textures
- composition
- subtle geographic/ecological details

Preferred atmosphere:

- deep forest
- pine
- moss
- sage
- mist
- warm natural paper
- bark/earth
- restrained sunlight/gold

The broader Tabigat product must still represent:

- ecology
- forests
- wildlife
- water resources
- natural fires
- environmental monitoring
- public/government services

Forest is the dominant visual identity, not the only environmental subject.

---

# 4. Kazakhstan identity

The website must feel geographically connected to Kazakhstan.

Prioritize authentic imagery and references to:

- Kazakhstan forests
- Schrenk spruce
- Tien Shan woodland
- mountain forests
- steppe
- rivers
- lakes
- wildlife
- environmental landscapes
- geographic coordinates
- regions
- ecosystems

Do not make the site visually interchangeable with an American or European conservation organization.

Subtle atlas/field-guide motifs are encouraged:

- coordinates
- altitude
- geographic labels
- ecological metadata
- species labels
- thin rules
- topographic references
- place captions

Use them sparingly.

Do not create rustic, camping or outdoor-store aesthetics.

---

# 5. Design references

The three reference websites have DIFFERENT responsibilities.

Do not merge them blindly and do not copy their layouts.

## Primary visual direction

https://giantpeach.agency/our-work/the-future-forest-company/

Use as inspiration for:

- art direction
- nature photography
- visual restraint
- editorial layout
- typography
- whitespace
- sophisticated environmental branding
- large photographic compositions
- restrained natural colors

This is the strongest VISUAL reference.

---

## Information architecture

https://conservationnw.org/

Use as inspiration for:

- section hierarchy
- organizing environmental information
- balancing images with serious content
- understandable content grouping
- editorial information presentation
- making a complex environmental platform feel approachable

This is primarily a STRUCTURAL reference.

---

## Motion

https://www.conservation.org/

Use as inspiration for:

- cinematic image reveals
- subtle parallax
- text entrances
- scroll storytelling
- image transitions
- layered transitions
- sophisticated section movement

This is primarily a MOTION reference.

Animation must support the experience.

Never sacrifice:

- map usability
- accessibility
- responsiveness
- reading
- performance

for animation.

---

# 6. Do not repeatedly research the references

Do NOT revisit and re-analyze all three reference websites for every page.

Their design principles have already been translated into:

```text
DESIGN_DIRECTION.md
DESIGN_SYSTEM.md
MOTION_SYSTEM.md
```

Use those documents during implementation.

Revisit an external reference only when:

1. the existing redesign documentation does not answer an important visual question, or
2. the user explicitly asks for new reference research.

This prevents inconsistent reinterpretation between pages.

---

# 7. Tailwind CSS

Use **Tailwind CSS as the primary styling system** for redesigned UI.

The detailed Tailwind implementation rules are defined in:

```text
docs/redesign/DESIGN_SYSTEM.md
```

Do not duplicate or override those rules locally.

## Core rule

New UI should primarily use Tailwind utilities.

Do not create large page-specific CSS files such as:

```text
Home.css
About.css
Contacts.css
```

Do not create hundreds of custom CSS selectors.

Do not use inline styles for ordinary styling.

---

# 8. Design tokens

The semantic design tokens defined in:

```text
docs/redesign/DESIGN_SYSTEM.md
```

are the source of truth.

Tailwind should consume those tokens.

Do not scatter raw hex colors, arbitrary spacing values or random typography values throughout components when an approved token already exists.

Do not replace the Tabigat system with generic Tailwind defaults such as:

```text
green-700
gray-100
rounded-xl
shadow-lg
```

just because they are convenient.

The Tailwind implementation must still look unmistakably like the approved Tabigat design system.

---

# 9. Domain colors are data semantics

Be careful with map-domain colors.

For example:

```text
--domain-forest
```

means the **forest DATA DOMAIN**.

It is not a generic decorative green.

The visual forest identity has separate aesthetic tokens defined by the design system.

Do not reuse semantic domain colors as arbitrary backgrounds or branding colors.

Domain colors communicate data/category meaning.

---

# 10. Layout philosophy

Prefer:

- large editorial sections
- asymmetric compositions
- strong typography
- generous whitespace
- full-bleed photography
- thin separators
- meaningful hierarchy
- fewer, stronger visual elements
- restrained functional UI

Avoid unnecessary:

- cards
- containers inside containers
- floating boxes
- rounded rectangles
- pills
- shadows
- badges
- decorative gradients

Do not turn every piece of content into a card.

Use typography, spacing, imagery and composition to create hierarchy.

---

# 11. Photography

Photography is a major part of the product identity.

Prefer fewer, stronger images rather than many mediocre images.

Photography should feel:

- authentic
- cinematic
- documentary
- geographically relevant
- atmospheric
- premium
- natural

Preferred imagery includes:

- Kazakhstan forests
- mountain woodland
- Schrenk spruce
- mist through trees
- canopy light
- aerial forest landscapes
- forest meeting water
- natural textures
- wildlife within ecosystems
- steppe and mountain environments when relevant

Avoid:

- generic stock environmental photography
- fake-looking AI landscapes
- oversaturated greens
- sustainability clichés
- decorative leaves
- people hugging trees
- artificial color filters

Follow the image-treatment rules in `DESIGN_SYSTEM.md`.

---

# 12. Motion

Follow:

```text
docs/redesign/MOTION_SYSTEM.md
```

Simple interaction motion should remain simple.

Examples:

- hover transitions
- opacity
- small transforms
- image scale
- underline movement
- arrow movement

Use Tailwind/CSS for these when appropriate.

More sophisticated scroll-driven motion should follow the approved motion architecture.

Do not introduce:

- GSAP
- Framer Motion
- Lenis
- another animation framework

unless there is a concrete implementation limitation that justifies it.

Do not add animation dependencies simply because they are fashionable.

Respect:

```text
prefers-reduced-motion
```

at all times.

---

# 13. Components

Prefer reusable components.

Reuse established primitives for:

- navigation
- buttons
- section headings
- typography
- entries
- index rows
- panels
- image/caption compositions
- forms
- map controls
- selectors
- footer
- motion primitives

Do not create slightly different copies of the same pattern on every route.

At the same time, do not over-componentize tiny one-off markup.

Create a shared component when there is a real reusable pattern.

---

# 14. Page-by-page implementation

Implement pages incrementally.

Do NOT redesign the entire site in one task unless explicitly asked.

For a normal page task:

1. inspect the relevant current implementation
2. read `CLAUDE.md`
3. read `DESIGN_SYSTEM.md`
4. read `MOTION_SYSTEM.md`
5. read the relevant AS-IS page documentation
6. inspect shared components
7. implement only the requested page
8. visually inspect it
9. fix problems
10. run relevant tests/build

Do not redesign unrelated routes while working on one page.

---

# 15. Homepage is the visual reference implementation

The approved homepage/root experience establishes the visual benchmark for subsequent pages.

When implementing another route:

reuse its:

- typography
- spacing
- navigation
- forest atmosphere
- photography treatment
- buttons
- colors
- motion language
- components
- responsive behavior

Do not independently reinterpret the reference websites for every page.

The site must look like ONE coherent product.

---

# 16. Functional pages vs editorial pages

Tabigat has two broad visual registers.

## Atlas

Used for:

- homepage
- About
- editorial/informational content
- nature storytelling
- content discovery

Atlas can use:

- expressive typography
- large photography
- asymmetric layouts
- atmospheric transitions
- editorial pacing

## Instrument

Used for:

- map
- filters
- layer controls
- search
- forms
- login
- workflows
- government services

Instrument should be:

- compact
- precise
- highly usable
- predictable
- accessible
- restrained

Do not force cinematic editorial styling into dense operational UI.

Both registers must still use the same design tokens and brand identity.

---

# 17. Map

The map is a functional application, not decorative scenery.

Preserve its real capabilities.

Prioritize:

- layer discovery
- category hierarchy
- search
- filters
- region/district controls
- legends
- selected state clarity
- map readability
- responsive behavior
- keyboard accessibility
- mobile usability

Do not hide important GIS functionality merely to make the page visually cleaner.

Motion around the map should be subtle.

Never animate the interface in a way that interferes with map interaction.

---

# 18. Accessibility

Accessibility is a product requirement, not an optional cleanup task.

Follow the accessibility rules in `DESIGN_SYSTEM.md`.

At minimum:

- proper semantic HTML
- keyboard support
- visible `focus-visible`
- sufficient contrast
- descriptive link labels
- correct heading hierarchy
- meaningful alt text
- no color-only meaning
- adequate touch targets
- reduced-motion support
- responsive reflow
- no inaccessible hover-only behavior

Kazakh and Russian must both work correctly.

Do not truncate long interface labels simply to preserve a layout.

---

# 19. Responsive implementation

Build mobile-first.

Do not make a beautiful 1440px design and patch mobile afterward.

Check important work at minimum at:

```text
360
768
1024
1440
```

When the task affects major shared UI or complex layouts, also check the full test matrix defined in `DESIGN_SYSTEM.md`.

Do not hide real functionality on mobile.

Reorganize it.

---

# 20. Performance

The site is photography-heavy and map-heavy, so performance matters.

Be especially careful with:

- hero images
- responsive image sizes
- lazy loading
- LCP
- layout shift
- animation
- map initialization
- third-party dependencies
- font loading

Do not add a dependency for something that can be implemented cleanly with the existing stack.

Do not sacrifice performance for decorative motion.

---

# 21. Engineering rules

Before implementation:

- inspect the project
- understand the existing framework
- understand routing
- understand current dependencies
- understand shared components
- understand the Tailwind setup

Do not assume the codebase is still in the same state as an earlier task.

Prefer existing infrastructure when it is sound.

Do not replace working architecture without a concrete reason.

Do not add packages without checking whether the capability already exists.

---

# 22. Scope discipline

When implementing one page:

DO:

- modify the requested page
- modify shared components when genuinely necessary
- improve reusable primitives when the change benefits the system
- remove obsolete code directly replaced by the redesign when safe

DO NOT:

- redesign unrelated pages
- refactor unrelated systems
- change backend contracts
- invent APIs
- replace the router
- replace the framework
- add speculative features

Keep each task focused.

---

# 23. Visual quality gate

For homepage design improvements, read and follow
[`docs/redesign/HOMEPAGE_IMPROVEMENT_WORKFLOW.md`](docs/redesign/HOMEPAGE_IMPROVEMENT_WORKFLOW.md)
before implementation. It requires Impeccable critique, audit and polish,
plus a rendered screenshot/refinement loop. Its scope is the homepage unless
the current user instruction explicitly expands it.

Do not consider a page finished because:

```text
npm run build
```

passes.

Before finishing, inspect the result visually.

Check:

- Does it feel like Tabigat?
- Does it feel forest-forward?
- Is the forest influence sophisticated rather than generic green?
- Does it match the approved homepage?
- Is the typography strong?
- Is whitespace intentional?
- Are photographs doing meaningful visual work?
- Are there unnecessary cards?
- Are there unnecessary rounded rectangles?
- Are there unnecessary shadows?
- Are functional controls clear?
- Does it work on mobile?
- Does it work in both locales where applicable?
- Does reduced motion work?
- Are there overflow/wrapping problems?
- Did any existing functionality disappear?

Fix obvious issues before reporting completion.

---

# 24. Code quality gate

Before completing a task:

1. run relevant build/typecheck
2. run relevant tests
3. inspect browser console where practical
4. check responsive layout
5. check keyboard/focus behavior
6. check obvious accessibility problems
7. remove dead code created by the change
8. verify no unrelated functionality was broken

Do not stop at the first passing build.

---

# 25. Token/context efficiency

Do not consume context unnecessarily.

Default behavior:

- read only relevant documentation
- do not repeatedly reread reference websites
- do not inspect unrelated routes
- do not dump entire directories into context
- inspect targeted files first
- reuse the established design system
- reuse existing components

When enough information already exists in the repository, use it instead of performing new research.

The repository is the persistent source of context.

---

# 26. When information conflicts

Use this priority order:

1. explicit current user instruction
2. `CLAUDE.md`
3. `docs/redesign/DESIGN_SYSTEM.md`
4. `docs/redesign/MOTION_SYSTEM.md`
5. `docs/redesign/DESIGN_DIRECTION.md`
6. relevant current-product documentation under `tabigat-documentation/`
7. current implementation
8. external reference websites

For PRODUCT FUNCTIONALITY, the AS-IS product documentation remains authoritative unless the user explicitly changes the product requirement.

For VISUAL DESIGN, the redesign documentation is authoritative.

Do not silently resolve genuine contradictions.

Choose the higher-priority instruction and note material conflicts when necessary.

---

# 27. Final principle

Do not design a pretty landing page that happens to link to Tabigat.

Redesign **Tabigat itself**.

Preserve the depth of the environmental platform while making it feel:

- elegant
- calm
- modern
- forest-led
- distinctly Kazakhstan
- editorial where appropriate
- precise where functional
- coherent across every route
