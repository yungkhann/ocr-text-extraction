# Online Fishing Permit Flow

## Basic Information

URL: `/online-buy-fishing`  
Page type: public multi-step service flow  
Languages observed: mixed Kazakh/Russian in captured stage 1  
Parent/navigation source: Services dropdown (strongly supported by captured navigation sequence)

## Purpose

Allows a user to select a fishing area and proceed toward personal-data entry, payment and permit receipt.

## Overall Layout

**OBSERVED desktop:**

1. Global header.
2. Four-step horizontal progress/stepper card.
3. Large white main form panel.
4. Stage heading + helper text.
5. Region select.
6. Water-body image cards.
7. Fishing-area list.
8. Bottom action area with `Далее`.
9. Large Poymay footer.

## Stepper

1. `01 Выбор рыболовного участка`
2. `02 Заполнение персональных данных`
3. `03 Подтверждение и оплата`
4. `04 Получение путевки`

Stage 1 is active in screenshots.

## Stage 1

Heading: `Балық аулау учаскесін таңдау`  
Helper: `Выберите область, водоём и участок`

### Region

Label: `Облыс`  
Observed value: `Алматинская область`

### Water bodies

Label: `Су қоймалары`

Three cards observed:

- `Капшагай` — selected state in captured screenshots
- `Дельта Или (Балхаш)`
- `Река Или`

Each card has a large landscape image and title below.

### Fishing areas

Label: `Балық аулау учаскесі`

Scrollable/long vertical list of white rows. Observed examples include:

- Капчагайское водохранилище, участок №11
- участок №10 (...санатория Металлург...)
- участок №9 (...1-ой насосной станции...)
- участок №16 (...устье реки Иссык...)
- участок №17
- участок №18
- участок №21
- участок №8
- участок 12

Rows include right chevrons. Dark outlined states were captured on #8 and #10 at different times.

### Continue

`Далее` appears light gray/disabled-looking in captures. The enabling condition was not established.

## Footer

Left: Poymay fish logo + `poymay.kz`.

Middle `Документы`:

- Договор оферты
- Политика конфиденциальности
- Онлайн-платежи
- Карта Poymay

Right `Контакты`:

- social icons: Instagram, WhatsApp, Telegram, Facebook
- `info@poymay.kz`
- `+7 777 595 96 06`
- App Store + Google Play icons

## Interactions

Observed:

- selected water-body card border
- outlined fishing-area rows in different captured states
- page scrolling through long fishing-area list

Not triggered:

- successful `Далее`
- stages 2–4
- payment
- permit generation

## Responsive Behavior

Only desktop state verified. Mobile stepper/card behavior unknown.

## Visual Characteristics

White form surface, light gray background, image cards with shadows, dark blue-gray selection outline, wide spacious layout.
