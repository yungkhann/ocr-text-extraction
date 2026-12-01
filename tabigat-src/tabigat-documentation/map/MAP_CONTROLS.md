# Map Controls

| Control | Type | Verified label | Default/state | Verified result |
|---|---|---|---|---|
| Search mode | tabs | Карта бойынша іздеу / Атрибута бойынша іздеу | one mode active | alternate control sets visible |
| Region | select | Облыс | placeholder/value unknown | result not triggered |
| District | select | Аудан | placeholder/value unknown | result not triggered |
| Main layer | select/input | Негізгі қабаттар | unknown | result not triggered |
| Layer | select | Қабатты таңдау | unknown | used by attribute search; result not triggered |
| Attribute | select | Атрибут | unknown | result not triggered |
| Comparison type | select | Тип сравнения / Салыстыру түрі | `Тең` visible | result not triggered |
| Zoom in | button | `+` | map current zoom | exact result not directly observed |
| Zoom out | button | `–` | map current zoom | exact result not directly observed |
| Up-arrow | icon button | `⇧` in extracted representation | unknown | unknown |

## Layer row controls

Each map service/layer is represented as an `[Input]` in extracted live content. The exact HTML/control style could not be reliably determined.
