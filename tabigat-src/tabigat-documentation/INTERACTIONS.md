# Interaction Inventory

| Interaction | Trigger / initial state | User action | Observed / verified result | Persistence / URL impact |
|---|---|---|---|---|
| Open Services menu | Header `Сервистер` closed | Click/activate | Floating dropdown appears below trigger | No route change observed |
| Open About | Header link | Click | About page | Route changes to `/about` |
| Open authenticated Services | Header `Қызметтер` | Click | Unauthenticated user is taken to login | `/login?back=/portal/services` |
| Open Instructions | Header link | Click | Instructions page with 3 resources | `/instructions` |
| Open Contacts | Header link | Click | Contacts page | `/contacts` |
| Switch contact tab | First tab selected by default | Click another tab | Content panel changes for department/committee | URL change not observed |
| Switch language | `ҚАЗ` or `РУС` selector | Select language | Header/page labels localize | Locale-prefixed routes are verified; exact client transition not captured |
| Open login | `КІРУ` | Click | Login card shown | `/login` |
| Switch auth method | EDS tab selected | Click password tab | UNKNOWN; password-tab contents were not captured | likely state only, not verified |
| Choose EDS | EDS login state | Click `ЭЦҚ таңдаңыз` / `Выбрать ЭЦП` | Native/EDS workflow not executed | no verified result |
| Open privacy | Login legal link | Click | Privacy page | `/privacy` or locale-prefixed equivalent |
| Open responsibility | Login legal link | Click | Route contains an `Open modal` button | route verified; modal contents not captured |
| Root map search-mode switch | Map search tab visible | switch between map/attribute search | Different form controls are exposed in current indexed content | URL change not observed |
| Region selection | Root map select | choose region | Expected map/filter update is UNKNOWN; only control presence verified | unknown |
| District selection | Root map select | choose district | UNKNOWN | unknown |
| Layer selection | Layer list/input | toggle/select | Map visualization is intended to change; exact per-layer effect not captured | state only expected, not claimed |
| Zoom | `+` / `–` | Click | standard zoom change is strongly implied but not browser-observed | state only |
| Fishing region | `Облыс` select | choose | `Алматинская область` observed selected | same route |
| Water-body selection | cards | select card | `Капшагай` observed with dark selected border | same route |
| Fishing-area selection | list rows | click row | dark outline observed on different rows in separate captures | same route |
| Continue fishing flow | `Далее` | click | NOT TRIGGERED; button remained disabled-looking in captured states | unknown |
| Download/open instruction asset | instruction buttons | click | linked video/PDF assets verified | asset navigation/download |
| Open tree-planting map | Services dropdown | click 2-billion-trees item | external `orman.gharysh.kz` app shown | external navigation |
| Feedback form reset | `/feedback` | `Тазалау` | reset effect not executed | same route |
| Feedback submit | `/feedback` | `Жіберу` | submit effect not executed | unknown |
