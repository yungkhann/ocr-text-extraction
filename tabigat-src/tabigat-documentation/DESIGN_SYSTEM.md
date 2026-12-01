# Observable Design System

This document describes only what was visible in the supplied desktop screenshots and live public content. Exact CSS tokens were not available; values below are marked **approximate** when sampled/estimated from screenshots.

## Colors

| Role | Observed / approximate value | Evidence |
|---|---|---|
| Header / dark navigation | `#303F46` approx | sampled from screenshots |
| Primary bright green text/accent | `#44C085` approx | About heading |
| Primary dark green action | `#17803D` approx | Instructions buttons |
| Default page background | `#F5F5F5` approx | About/login/contacts screenshots |
| Card/surface | `#FFFFFF` | visible white panels |
| Main text | near `#141C2B` / very dark gray | headings/body |
| Muted text | medium gray | inactive tabs, stepper labels |
| Border | light gray | cards, tabs, form controls |
| Focus/selected outline | dark blue-gray similar to header | fishing cards/list rows |
| Info banner | pale blue with blue icon/text | login page |
| Error/security icon accent | red | login lock icon |

The external tree-planting map uses a different visual system with a bright map green around `#4FB649` and a dark green footer.

## Typography

**OBSERVED:** sans-serif throughout. Exact font family is unverified.

Hierarchy seen in desktop screenshots:

- Brand/logo text: bold uppercase.
- Page H1/H2: bold, typically ~26–34 px estimate.
- Section headings: bold ~20–24 px estimate.
- Body: ~15–18 px estimate.
- Navigation: ~14–16 px estimate.
- Button labels: medium/bold ~15–18 px estimate.
- Contact labels: bold; values regular.

Line-height is comfortable and generally around 1.4–1.6 by appearance.

## Spacing

Recurring desktop patterns:

- Wide centered content container with generous side margins.
- Header height roughly 64–72 px estimate.
- Major content blocks separated by ~24–40 px estimate.
- Cards/panels use ~20–32 px internal padding estimate.
- Form labels sit ~8–12 px above controls estimate.
- Contacts use compact label/value rows but large vertical separation between organizations.

## Borders

- Thin light-gray boundaries on cards, tab bars, list rows and inputs.
- Selected fishing cards/list rows use a much darker, thicker outline.
- Header has no obvious outer border; it is a solid dark strip.

## Border radius

- Main cards/panels: small-to-medium radius, about 6–10 px estimate.
- Buttons: about 4–8 px on most pages.
- Header login button: clearly more rounded, roughly pill-like/12–16 px radius estimate.
- Fishing image cards: rounded outer corners.

## Shadows

- Contact content cards and fishing cards use subtle drop shadows.
- Login central panel uses a stronger shadow than standard cards.
- Services dropdown uses a floating shadow.

## Icons

Observed icon styles include:

- Green Tabigat logo mark.
- Chevron/down icon in language selector.
- Store icons in service dropdown.
- Arrow/chevron on fishing-area rows.
- Red lock icon on login.
- Blue information icons in login notices.
- Social-media icons and app-store icons in Poymay footer.
- Map plus/minus zoom controls.

## Buttons

Variants observed:

1. **Dark-green filled** — instruction downloads/actions.
2. **White/very-light rounded header action** — login (`КІРУ`).
3. **Blue filled** — EDS selection on login.
4. **Disabled-looking light gray** — `Далее` in captured fishing state.
5. **Dark slate filled** — contacts Excel-file button on Forest/Fauna tab.
6. **Outlined/filled green** — external tree-map `О карте` / `Подробнее`.

## Form controls

- Inputs: light gray/white surface, thin border, modest radius.
- Select controls: same visual family as inputs.
- Fishing flow uses selectable image cards plus list-row selection.
- Feedback form includes name, email, phone, description, clear and submit controls.
- Login uses a tabbed auth method selector (`ЭЦП` / password).

## Cards

Observed card families:

- White informational content card.
- Fishing water-body image card with image + bold title.
- Large login panel.
- Contact organization content panel.
- Services dropdown panel.

## Layout / grid

- Global public shell is centered and wide on desktop.
- About uses a clear two-column split: text left, image right.
- Instructions uses a three-column action-button row.
- Contacts uses a horizontal four-tab bar then a single wide content panel.
- Fishing uses a wide stepper at top, then a single main form panel; water bodies form a three-card row.
- Login uses one centered panel with constrained inner content.

## Breakpoints

**UNKNOWN.** No exact CSS breakpoints were inspectable. No mobile/tablet screenshots were supplied, so do not infer breakpoint values.
