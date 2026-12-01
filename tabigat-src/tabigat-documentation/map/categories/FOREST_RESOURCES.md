# Forest Resources / Орман ресурстары

## Purpose

One of the five resource domains named by the About page and represented by a grouped set of controls on the root map.

## How To Access

1. Open `https://tabigat.gov.kz/`.
2. Use the relevant resource-group/layer area on the root map.
3. Select one of the layer/service inputs listed below.

The exact visual category heading/control container was not captured in a root-map screenshot; grouping is based on the live layer ordering plus the verified five-domain About list.

## Default State

UNKNOWN. The crawler did not expose reliable checked/unchecked defaults.

## Available Services / Layers

- `Ормандарды кесу 2026`
- `Орман шекаралары`
- `ЕҚТА`
- `2 миллиард ағаш отырғызу`
- `Туристік инфрақұрылым`

For every item above:

- **Control type:** generic input in extracted live content; exact checkbox/radio/custom control is UNKNOWN.
- **Default state:** UNKNOWN.
- **What happens when enabled:** exact visualization not captured.
- **Legend:** UNKNOWN unless later manually verified.
- **Filters:** root-level region/district and attribute-search controls exist; layer-specific filters not verified.
- **Information panel:** UNKNOWN.
- **Dependencies:** UNKNOWN.
- **Observed loading behavior:** only thermal-point loading failure is explicitly observed and is documented under Natural Fires.

## Controls

Shared root-map controls are documented in `../MAP_CONTROLS.md`.

## Filters

Shared filters are documented in `../MAP_FILTERS.md`.

## Map Changes

The site purpose establishes that selected data is visualized geographically, but this audit does not claim exact symbology or per-layer results without a captured interaction.

## Side Panels

UNKNOWN.

## Legends

UNKNOWN.

## User Flow

1. Open root map.
2. Locate the category/layer list.
3. Select a layer.
4. Optionally narrow by region/district or use attribute search.
5. Inspect map result.

Steps 3–5 were not exhaustively executed for each layer.

## Unknown / Unverified

- default enabled layers
- multi-layer combination rules
- legends
- feature click behavior
- loading skeletons/spinners
- empty states
- per-layer data freshness

## Dynamic inventory note

`Ормандарды кесу 2026` is present in the newest root crawl but absent from an older recent crawl. `2 миллиард ағаш отырғызу` also has a separate first-class external service link to `orman.gharysh.kz`; the relationship between that external dashboard and the root map layer is not fully verified.
