# Login / Жүйеге кіру

## Basic Information

URL: `/login` (`/ru/login`, `/kk/login` verified)  
Page type: authentication entry  
Languages observed: Kazakh, Russian  
Parent/navigation source: header login button and auth-gated redirects

## Purpose

Allows users to authenticate using EDS/ЭЦП or a password method.

## Overall Layout

**OBSERVED desktop:**

1. Global header.
2. Large centered white login card with shadow.
3. Red circular lock icon.
4. Heading `Жүйеге кіру`.
5. Two auth-method tabs (`ЭЦҚ`, `ҚҰПИЯ СӨЗ`).
6. EDS section heading.
7. Two pale-blue information/consent notices.
8. Blue EDS selection button.

## EDS state

Kazakh:

- `ЭЦҚ арқылы кіру`
- instruction to use an EDS tied to the organization/enterprise BIN/IIN
- legal consent sentence linking privacy and user responsibility
- `ЭЦҚ ТАҢДАҢЫЗ`

Russian equivalent is verified at `/ru/login`.

## Components

- Header
- Auth card
- Lock icon
- Tab selector
- Info banners
- Legal inline links
- Primary blue button

## Interactions

- Switch EDS/password tab — password state not captured.
- Select EDS — workflow not executed.
- Privacy link → privacy route.
- Responsibility link → responsibility route.

## Responsive Behavior

Desktop centered-card state verified; mobile unknown.

## States

- EDS tab selected (observed)
- Password tab available (observed, not opened)
- Native EDS file/signing flow unknown
