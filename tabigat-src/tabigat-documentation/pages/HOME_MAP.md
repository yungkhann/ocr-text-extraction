# Root Interactive Map / Home

## Basic Information

URL: `https://tabigat.gov.kz/`  
Page type: interactive map application + global home route  
Languages observed: Kazakh, Russian  
Parent/navigation source: logo/home

## Purpose

Provides the public interactive map for environmental and natural-resource data.

## Overall Layout

**VERIFIED structurally from live content; visual placement is partially unknown because no root-map screenshot was supplied.**

1. Global header.
2. Resource/category layer-selection area.
3. Search controls with map-search and attribute-search modes.
4. Geographic map canvas.
5. Map controls including zoom.
6. Dynamic map overlays/data/errors.

## Header

See `../COMPONENTS.md` and `../NAVIGATION.md`.

## Main Content

### Resource domains

The About page names five domains that correspond to the root layer groups:

1. Ecology
2. Forest resources
3. Animal world
4. Water resources
5. Natural fires

The root currently exposes 21 explicit layer/service labels, plus a recently observed `Термальные точки` item that appears unstable/changed.

### Search controls

Two search modes are present:

- `Карта бойынша іздеу`
- `Атрибута бойынша іздеу`

Controls exposed in current indexed UI include:

- `Облыс` (region)
- `Аудан` (district)
- `Негізгі қабаттар`
- `Қабатты таңдау`
- `Атрибут`
- comparison type (`Тип сравнения` / `Салыстыру түрі`)
- default visible value `Тең`

### Map

A live geographic map is the central application surface. Exact map provider/renderer and visual basemap were not verified from source code.

Current root representation also contains:

- `+` zoom button
- `–` zoom button
- upward-arrow control
- `QazTRF-23`
- a current error message: `не удалось загрузить термальные точки`

## Components

- Global header
- Resource layer inputs
- Search-mode tabs
- Region select
- District select
- Layer select
- Attribute select
- Comparison-type select
- Map canvas
- Zoom controls
- Dynamic data overlays/messages

## Interactions

See `../map/MAP_INTERACTIONS.md`.

## Navigation

Header allows movement to About, Instructions, Contacts, login/auth services, services dropdown and external links.

## Responsive Behavior

UNKNOWN beyond desktop shell evidence. See `../RESPONSIVE.md`.

## Visual Characteristics

The global shell uses dark slate header, green brand accents and light page surfaces. Map-specific visual colors are not fully documented without a direct map screenshot.

## States

Observed/verified state families:

- category/layer enabled/disabled inputs (exact input type unknown)
- map-search mode
- attribute-search mode
- region/district selections
- zoom state
- dynamic thermal-point loading failure

## Notes / Uncertainties

Deep per-layer interactions, legends, feature popups, and exact sidebar geometry remain unverified.
