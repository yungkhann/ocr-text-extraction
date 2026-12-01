# Unknown and Unverified

## Inaccessible

- `robots.txt` and `sitemap.xml` could not be retrieved through the exploration tooling.
- English `/en` pages were not accessible/verified.
- Several guessed Poymay footer routes were not confirmed; do not assume their URL patterns.

## Could Not Trigger

- Password-auth tab contents on login.
- EDS/ЭЦП native signing/file-picker workflow.
- Fishing `Далее` transition to stage 2.
- Feedback form submission and validation/error states.
- `responsibility` modal contents; route shows a button to open a modal, but modal content was not captured.
- Exact map behavior for every individual layer.
- Map feature-click popups/info panels.
- Search results after region/district selection.
- Attribute-search result behavior.

## Requires Authentication

- `/portal/services` redirects unauthenticated users to `/login?back=/portal/services`.
- Official instruction PDFs describe authenticated forestry workflows, but those UI states were not logged in or validated during this public exploration.

## Dynamic Data

- Root map data/feature contents are dynamic and were not exhaustively enumerated.
- Current root crawl emitted `не удалось загрузить термальные точки`.
- `Термальные точки` appears as a layer in a recent indexed version but is absent from the newest explicit layer-input list.
- `Ормандарды кесу 2026` appears in the newest root crawl but was absent from an older crawl, indicating layer inventory can change.

## Responsive Behavior Not Verified

- Mobile navigation.
- Tablet layout.
- Mobile map control behavior.
- Mobile contact tabs.
- Mobile fishing stepper/cards.
- Mobile dialog/modal layouts.

## Ambiguous Behavior

- Exact control type for root layer items: indexed content marks them as generic `[Input]`; whether they are checkboxes, radios, custom switches, or another input type is not reliably established.
- Root map category headings are logically mapped to the five About-page domains by order/content, but the extracted root representation did not expose each category heading directly.
- Fishing list rows show dark outlines in captures; this is clearly a visual state, but whether it represents selection, keyboard focus, or both was not independently verified.
- `Далее` appears disabled in the captured fishing state even with outlined rows; enabling conditions remain unknown.
- `/statistics`: older indexed content shows a public dashboard, while a recent locale-prefixed request redirects to login. Treat current availability as auth-gated/changed until checked in a full browser.

## Possible Missing Pages

- Additional public service routes reachable only after interacting with menus or external app links.
- Direct routes behind Poymay footer items (`Договор оферты`, `Онлайн-платежи`, `Карта Poymay`).
- Any analytics route currently omitted from the captured header but present in older indexed navigation.

## Possible Missing Map States

- Legends for selected layers.
- Feature details/popup panels.
- Measurement/drawing controls, if any.
- Basemap switching, if any.
- Layer opacity/order controls, if any.
- Loading/empty/error states other than the thermal-point error.
- Map selection persistence across locale or route changes.

## What was tried

- Reopened all primary public routes for a second pass.
- Checked `/ru` and `/kk` variants.
- Followed instruction assets.
- Followed login privacy/responsibility links.
- Probed public fishing flow and privacy route.
- Compared current root indexing against a recent older crawl for layer changes.
- Reviewed all 15 supplied screenshots for additional UI states and external-service screens.
