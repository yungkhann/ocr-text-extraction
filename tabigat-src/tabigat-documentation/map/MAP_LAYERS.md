# Map Layer / Service Inventory

Status labels:

- **CURRENT** — present in newest root crawl used for this audit.
- **RECENT/AMBIGUOUS** — present in a recent crawl or current error state but not in newest explicit list.

| Category | Layer / Service | Control | Default | Result | Filters | Documentation |
|---|---|---|---|---|---|---|
| Ecology | ҚТҚ ғарыштық мониторингі | generic input | unknown | unknown | unknown | `categories/ECOLOGY.md` |
| Ecology | Қайталама шикізатты қабылдау пункттері | generic input | unknown | unknown | unknown | `categories/ECOLOGY.md` |
| Ecology | МАЖ | generic input | unknown | unknown | unknown | `categories/ECOLOGY.md` |
| Ecology | Экологиялық шиеленіс картасы | generic input | unknown | map/image content indicated | unknown | `categories/ECOLOGY.md` |
| Ecology | Қоғамдық тыңдаулар | generic input | unknown | map/image content indicated | unknown | `categories/ECOLOGY.md` |
| Ecology | Атмосфералық ауаның жағдайы | generic input | unknown | map/image content indicated in recent crawl | unknown | `categories/ECOLOGY.md` |
| Forest | Ормандарды кесу 2026 | generic input | unknown | unknown | unknown | `categories/FOREST_RESOURCES.md` |
| Forest | Орман шекаралары | generic input | unknown | unknown | unknown | `categories/FOREST_RESOURCES.md` |
| Forest | ЕҚТА | generic input | unknown | unknown | unknown | `categories/FOREST_RESOURCES.md` |
| Forest | 2 миллиард ағаш отырғызу | generic input | unknown | unknown on root; linked external map also exists | unknown | `categories/FOREST_RESOURCES.md` |
| Forest | Туристік инфрақұрылым | generic input | unknown | map/image content indicated in recent crawl | unknown | `categories/FOREST_RESOURCES.md` |
| Animal world | Аңшылық шаруашылықтары | generic input | unknown | map/image content indicated | unknown | `categories/ANIMAL_WORLD.md` |
| Animal world | Тіршілік ету ортасы, жануарлардың, құстардың және балықтардың қоныс аудару жолдары | generic input | unknown | unknown | unknown | `categories/ANIMAL_WORLD.md` |
| Animal world | Балық шаруашылығы объектілері | generic input | unknown | unknown | unknown | `categories/ANIMAL_WORLD.md` |
| Water | Су объектілері | generic input | unknown | unknown | unknown | `categories/WATER_RESOURCES.md` |
| Water | Су шаруашылығы аудандастыру объектілері | generic input | unknown | map/image content indicated | unknown | `categories/WATER_RESOURCES.md` |
| Natural fires | Негізгі қабаттар | generic input | unknown | unknown | unknown | `categories/NATURAL_FIRES.md` |
| Natural fires | Өрт қауіптілігі картасы | generic input | unknown | unknown | unknown | `categories/NATURAL_FIRES.md` |
| Natural fires | Қауіпті аймақтар | generic input | unknown | unknown | unknown | `categories/NATURAL_FIRES.md` |
| Natural fires | Болжам және ауа райы жағдайы | generic input | unknown | unknown | unknown | `categories/NATURAL_FIRES.md` |
| Natural fires | Өртке қарсы шаралар | generic input | unknown | unknown | unknown | `categories/NATURAL_FIRES.md` |
| Natural fires | Термальные точки | generic input | unknown | current thermal-point load error exists | unknown | `categories/NATURAL_FIRES.md` |

## Inventory caveat

`Ормандарды кесу 2026` is present in the newest crawl but missing from an older recent one. `Термальные точки` shows the opposite pattern: explicit in an older recent crawl, not in the newest explicit layer list, while the newest page still reports a thermal-point loading error. The layer set is therefore dynamic or undergoing changes.
