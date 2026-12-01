# Site Map

## Route hierarchy

```text
https://tabigat.gov.kz/
├── /about
├── /instructions
│   ├── /videos/...registration...mp4        [asset, video]
│   ├── /docs/регистрация.pdf               [asset, 8-page PDF]
│   └── /docs/инструкция.pdf                [asset, 36-page PDF]
├── /contacts
├── /login
│   ├── /privacy                            [linked from login]
│   └── /responsibility                     [linked from login]
├── /feedback                               [public route; current header uses Telegram instead]
├── /online-buy-fishing
│   └── /online-buy-fishing/privacy-policy
├── /portal/services                        [auth-gated; redirects to /login?back=/portal/services]
└── /statistics                             [ambiguous/legacy-current mismatch; see page doc]
```

Verified locale-prefixed equivalents exist for multiple pages, especially `/ru/...` and `/kk/...`. The root itself also responds at `/ru` and `/kk`. No English locale was verified.

## Public shell navigation

**VERIFIED:**

- Logo `TABIGAT.GOV.KZ` → root/home.
- `Платформа туралы` / `О платформе` → About.
- `Сервистер` / `Сервисы` → dropdown state, not a route by itself.
- `Қызметтер` / `Услуги` → `/portal/services`, which redirects unauthenticated users to login.
- `Кері байланыс` / `Обратная связь` → current header link points to Telegram (`t.me`), not the internal `/feedback` route.
- `Нұсқаулар` / `Инструкции` → Instructions.
- `Байланыс` / `Контакты` → Contacts.
- `ҚАЗ` / `РУС` → language-selector state.
- `КІРУ` / login action → Login page.

## Services dropdown (UI state, not route)

**OBSERVED in screenshot:**

```text
Сервистер
├── Балық аулауға рұқсат қағазын беру
├── 2 миллиард ағаш отырғызу бойынша интерактивті карта
└── Poymay.kz цифрлық платформасы
    ├── Google Play icon/link
    └── Apple/App Store icon/link
```

Connections:

- Fishing item → **INFERRED/strongly supported** to `/online-buy-fishing`; the captured sequence shows that public flow immediately after using the service menu.
- 2-billion-trees item → **OBSERVED** linked external application at `orman.gharysh.kz`.
- Poymay item → **OBSERVED** app-store icons; exact store URLs were not captured.

## Root map: route vs UI state

The root route contains multiple application states without URL changes. Treat these as states, not child pages:

```text
/
├── Ecology category state
├── Forest resources category state
├── Animal world category state
├── Water resources category state
├── Natural fires category state
├── Map-search tab state
├── Attribute-search tab state
├── Region selection state
├── District selection state
├── Layer enabled/disabled states
└── Map zoom / overlay / data-panel states
```

See `map/` for details.

## Page index

| Page / state | URL | Parent/source | Purpose | Languages | Doc |
|---|---|---|---|---|---|
| Root interactive map | `/` | Logo/home | Explore mapped environmental and natural-resource data | KZ/RU verified | `pages/HOME_MAP.md` |
| About | `/about` | Header | Explain platform and resource domains | KZ/RU verified | `pages/ABOUT.md` |
| Instructions | `/instructions` | Header | Access registration/full-use guides | KZ/RU verified | `pages/INSTRUCTIONS.md` |
| Contacts | `/contacts` | Header | Department/committee contact directory | KZ/RU verified | `pages/CONTACTS.md` |
| Login | `/login` | Header / auth redirects | EDS/password sign-in entry | KZ/RU verified | `pages/LOGIN.md` |
| Feedback form | `/feedback` | Not current header target | Internal contact form | KZ verified; old locale evidence exists | `pages/FEEDBACK.md` |
| Fishing permit flow | `/online-buy-fishing` | Services dropdown | Select fishing area and continue through 4-step purchase flow | Mixed KZ/RU observed | `pages/ONLINE_FISHING.md` |
| Tabigat privacy | `/privacy` or locale-prefixed equivalent | Login legal link | Platform privacy policy | RU verified | `pages/PRIVACY.md` |
| Responsibility | `/responsibility` or locale-prefixed equivalent | Login legal link | User-responsibility content/modal trigger | RU route verified, content not | `pages/RESPONSIBILITY.md` |
| Auth services gate | `/portal/services` | Header `Қызметтер/Услуги` | Authenticated service catalog | KZ/RU shell | `pages/SERVICES_AUTH_GATE.md` |
| Statistics | `/statistics` | Historical/currently inconsistent nav evidence | Dashboard/auth-gated area | Ambiguous | `pages/STATISTICS.md` |
| Poymay privacy | `/online-buy-fishing/privacy-policy` | Fishing footer | Poymay-related privacy policy | RU content verified | `pages/ONLINE_FISHING_PRIVACY.md` |
| Tree-planting map | external `orman.gharysh.kz` | Services dropdown | Monitor 2-billion-tree planting program | RU observed | `pages/EXTERNAL_FOREST_MAP.md` |
