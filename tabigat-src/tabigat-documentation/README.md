# Tabigat.gov.kz — AS-IS Product Documentation

**Exploration date:** 2026-10-06  
**Scope:** public Tabigat web experience, public routes, visible navigation, the root interactive map, linked public services, and explicitly identified authentication gates.  
**Goal:** describe what exists now so another developer/AI can understand and reproduce the current product before any redesign.

## Evidence labels

- **VERIFIED** — confirmed from the live site during this exploration.
- **OBSERVED** — directly visible in a supplied screenshot captured on 2026-10-06.
- **INFERRED** — a relationship is strongly suggested by navigation/context but was not directly executed with a full browser interaction trace.
- **UNKNOWN** — not verified; do not treat as implemented behavior.

## What Tabigat is

**VERIFIED.** Tabigat describes itself as an interactive natural-resources map associated with the National Data Bank on the state of the environment and natural resources. The About page says the map visualizes environmental and natural-resource data geographically and names five broad directions: ecology, forest resources, animal world, water resources, and natural fires.

From a user/UX perspective, the product has three major public surfaces:

1. **Interactive map at the root route** — layer/category selection, map search, attribute search, region/district selection, zoom, and map visualizations.
2. **Public informational/navigation pages** — About, Instructions, Contacts, login-related legal pages, and a public feedback form route.
3. **Service flows and linked applications** — online fishing permit selection, an external tree-planting monitoring map, Poymay references, and authenticated government services.

## Major user flows

1. Explore environmental/natural-resource layers on the root map.
2. Use region/district and attribute-search controls to narrow map data.
3. Open the **Сервистер** dropdown and enter a public/linked service.
4. Start the online fishing permit flow by choosing a region, water body, and fishing area.
5. Read instructions or contact information.
6. Sign in with EDS/ЭЦП to access authenticated services.
7. Switch the public interface between Kazakh and Russian.

## Exploration statistics

| Item | Count / status |
|---|---:|
| Internal route patterns documented | 12 |
| Significant page/state files | 13 |
| Map categories documented | 5 |
| Map layers/services observed across current + recent crawls | 22 |
| Current layer/service labels in the newest root crawl | 21 |
| Ambiguous/recently varying map items | 1 (`Термальные точки`) plus one recent forest-layer variation |
| Reusable/structural component types documented | 26 |
| Languages verified | 2 (Kazakh, Russian) |
| Desktop screenshot evidence | 15 images |
| Mobile/tablet behavior | Mostly unverified |

## High-level UX architecture

```text
Tabigat public shell
├── Header
│   ├── Logo / home
│   ├── About
│   ├── Services dropdown
│   ├── Authenticated Services link
│   ├── Telegram feedback link
│   ├── Instructions
│   ├── Contacts
│   ├── Language selector
│   └── Login
├── Root interactive map
│   ├── Ecology
│   ├── Forest resources
│   ├── Animal world
│   ├── Water resources
│   └── Natural fires
├── Public information pages
│   ├── About
│   ├── Instructions
│   ├── Contacts
│   ├── Feedback form route
│   ├── Privacy policy
│   └── Responsibility route/modal trigger
├── Public/linked service experiences
│   ├── Online fishing purchase/permit flow
│   └── External 2-billion-trees monitoring map
└── Authenticated area
    └── /portal/services → login when unauthenticated
```

## Documentation structure

- `SITE_MAP.md` — route hierarchy, route/state distinction, and external targets.
- `DESIGN_SYSTEM.md` — observed colors, typography, spacing, borders, cards and controls.
- `COMPONENTS.md` — reusable UI/component inventory.
- `NAVIGATION.md` — header, dropdowns, language behavior, tabs and external links.
- `INTERACTIONS.md` — interaction inventory with state impact.
- `RESPONSIVE.md` — verified desktop behavior and explicit responsive gaps.
- `CONTENT_INVENTORY.md` — labels, headings and content families.
- `UNKNOWN_AND_UNVERIFIED.md` — all material gaps and ambiguous areas.
- `FINAL_AUDIT.md` — second-pass coverage audit.
- `pages/` — one file per significant page/flow.
- `map/` — map structure, controls, filters, interactions and layer inventory.
- `evidence/` — screenshot index and supplied screenshots.

## First file to give another AI agent

Give it **this `README.md` first**, then `SITE_MAP.md`, then `map/MAP_OVERVIEW.md`. Those three establish the product boundary, route model, and the most important application surface without mixing in redesign proposals.
