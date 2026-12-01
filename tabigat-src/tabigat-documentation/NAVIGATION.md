# Navigation Model

## Desktop header

Observed order in Kazakh desktop screenshots:

`TABIGAT.GOV.KZ` → `Платформа туралы` → `Сервистер` → `Қызметтер` → `Кері байланыс` → `Нұсқаулар` → `Байланыс` → `ҚАЗ` → `КІРУ`

Russian equivalents are verified on `/ru` pages.

## Primary navigation destinations

| Label | Behavior |
|---|---|
| Logo | root map/home |
| About | `/about` |
| Services | opens dropdown, no route change verified |
| Services/Услуги (`Қызметтер`) | `/portal/services`, unauthenticated redirect to login |
| Feedback | current header target is Telegram (`t.me`) |
| Instructions | `/instructions` |
| Contacts | `/contacts` |
| Language | changes locale between KZ/RU |
| Login | `/login` |

## Services dropdown

Observed items:

1. `Балық аулауға рұқсат қағазын беру`
2. `2 миллиард ағаш отырғызу бойынша интерактивті карта`
3. `Poymay.kz цифрлық платформасы` with Google Play and Apple icons

The second opens an external application at `orman.gharysh.kz` in the captured session.

## Secondary navigation

### Contacts tabs

One route (`/contacts`) contains four tab states without a demonstrated URL change:

- ҚР ЭТРМ цифрлық трансформация департаменті
- Экология
- Орман және фауна
- Балық шаруашылығы

### Fishing stepper

The fishing flow shows four stages:

1. Выбор рыболовного участка
2. Заполнение персональных данных
3. Подтверждение и оплата
4. Получение путевки

Only stage 1 was publicly explored.

### Login legal navigation

EDS login copy links to:

- Privacy policy
- User responsibility

## Footer navigation

The Poymay footer within the fishing flow contains:

- Договор оферты
- Политика конфиденциальности
- Онлайн-платежи
- Карта Poymay
- Instagram, WhatsApp, Telegram, Facebook icons
- App Store and Google Play icons

Only `/online-buy-fishing/privacy-policy` was independently verified as a Tabigat-hosted route. Other footer target URLs are UNKNOWN.

## Language switching

Verified locales:

- Kazakh: root `/kk` and localized pages such as `/kk/about`, `/kk/login`, `/kk/contacts`, `/kk/instructions`.
- Russian: `/ru` and corresponding localized pages.

The unprefixed route commonly serves Kazakh in current captures/crawl. English was not verified.

## Breadcrumbs

No breadcrumb component was observed on the supplied pages/screenshots.

## Mobile navigation

UNKNOWN. No mobile navigation state was captured.
