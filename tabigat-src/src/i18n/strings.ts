import type { Locale } from './locales.ts';

/**
 * Interface strings.
 *
 * Provenance markers:
 *   live — verbatim from the product's own i18n bundle on tabigat.gov.kz
 *          (2026-10-06), so existing users see familiar labels.
 *   new  — new copy written for the redesign. DRAFT: every `new` string must be
 *          reviewed by a native-speaking editor before launch
 *          (DESIGN_DIRECTION.md §12).
 */
type Pair = { kk: string; ru: string };

const t = {
  // ── Navigation ────────────────────────────────────────────────────────
  navMap: { kk: 'Карта', ru: 'Карта' }, // new (route introduced by the redesign)
  navServices: { kk: 'Сервистер', ru: 'Сервисы' }, // live
  navGovServices: { kk: 'Қызметтер', ru: 'Услуги' }, // live («Қызметтер / Услуги»; rename is decision D2)
  navAbout: { kk: 'Платформа туралы', ru: 'О платформе' }, // live
  navHelp: { kk: 'Анықтама', ru: 'Справка' }, // new (groups the three items below; decision D2)
  navInstructions: { kk: 'Нұсқаулар', ru: 'Инструкции' }, // live
  navContacts: { kk: 'Байланыс', ru: 'Контакты' }, // live
  navFeedback: { kk: 'Кері байланыс', ru: 'Обратная связь' }, // live
  navLogin: { kk: 'Кіру', ru: 'Войти' }, // live label «КІРУ», set in sentence case
  navMenu: { kk: 'Мәзір', ru: 'Меню' }, // new
  navClose: { kk: 'Жабу', ru: 'Закрыть' }, // new
  navHome: { kk: 'Басты бет', ru: 'Главная' }, // new
  langLabel: { kk: 'Тіл', ru: 'Язык' }, // new
  skipToContent: { kk: 'Негізгі мазмұнға өту', ru: 'Перейти к основному содержанию' }, // new
  skipToMapControls: { kk: 'Карта басқаруына өту', ru: 'Перейти к управлению картой' }, // new
  opensNewTab: { kk: '(жаңа бетте ашылады)', ru: '(откроется в новой вкладке)' }, // new
  signInRequired: { kk: 'ЭЦҚ арқылы кіру', ru: 'Войти с помощью ЭЦП' }, // live

  serviceFishing: { kk: 'Балық аулауға рұқсат қағазын беру', ru: 'Выдача путёвки на рыболовство' }, // live
  serviceTrees: {
    kk: '2 миллиард ағаш отырғызу бойынша интерактивті карта',
    ru: 'Интерактивная карта по посадке 2 млрд деревьев',
  }, // live (ru: «2 млрд.деревьев» spacing fixed)
  servicePoymay: { kk: 'Poymay.kz цифрлық платформасы', ru: 'Цифровая платформа Poymay.kz' }, // live

  // ── Home: hero ────────────────────────────────────────────────────────
  // A dash never starts a line (Russian and Kazakh typography): bound with U+00A0.
  heroTitle: { kk: 'Қазақстан табиғаты\u00A0— картада', ru: 'Природа Казахстана\u00A0— на карте' }, // new
  heroLead: {
    kk: 'Экология, орман ресурстары, жануарлар әлемі, су ресурстары және табиғи өрттер туралы мемлекеттік деректер — бір интерактивті картада.',
    ru: 'Государственные данные об экологии, лесных ресурсах, животном мире, водных ресурсах и природных пожарах — на одной интерактивной карте.',
  }, // new (restates the About page's five directions)
  openMap: { kk: 'Картаны ашу', ru: 'Открыть карту' }, // new
  onlineServices: { kk: 'Онлайн сервистер', ru: 'Онлайн-сервисы' }, // new
  showOnMap: { kk: 'Картадан көрсету', ru: 'Показать на карте' }, // live
  photoCredit: { kk: 'Фото', ru: 'Фото' }, // new

  // ── Home: domains ─────────────────────────────────────────────────────
  domainsEyebrow: { kk: 'Бес бағыт', ru: 'Пять направлений' }, // new
  domainsTitle: { kk: 'Картадағы деректер бес бағытқа бөлінген', ru: 'Данные на карте разделены на пять направлений' }, // new
  domainsLead: {
    kk: 'Бағытты таңдаңыз — карта сол бағыттың қабаттарымен ашылады.',
    ru: 'Выберите направление — карта откроется с его слоями.',
  }, // new
  openDomainOnMap: { kk: 'картадан ашу', ru: 'открыть на карте' }, // new (visually hidden suffix)

  // ── Home: regions ─────────────────────────────────────────────────────
  regionsEyebrow: { kk: 'Өңірлер', ru: 'Регионы' }, // new
  regionsTitle: { kk: 'Өңіріңізді картадан табыңыз', ru: 'Найдите свой регион на карте' }, // new
  regionsLead: {
    kk: 'Облысты таңдаңыз — карта сол өңірге жақындайды.',
    ru: 'Выберите область — карта приблизится к этому региону.',
  }, // new
  regionsMapNote: {
    kk: 'Схема. Деректер картасын ашу үшін тізімнен өңірді таңдаңыз.',
    ru: 'Схема. Чтобы открыть карту данных, выберите регион в списке.',
  }, // new
  citiesLabel: { kk: 'Республикалық маңызы бар қалалар', ru: 'Города республиканского значения' }, // new
  oblastsLabel: { kk: 'Облыстар', ru: 'Области' }, // new

  // ── Home: services ────────────────────────────────────────────────────
  servicesEyebrow: { kk: 'Сервистер', ru: 'Сервисы' }, // live label as eyebrow
  servicesTitle: { kk: 'Онлайн сервистер', ru: 'Онлайн-сервисы' }, // new
  servicesLead: {
    kk: 'Балық аулауға рұқсат алу, ағаш отырғызуды бақылау және ЭЦҚ арқылы қолжетімді мемлекеттік қызметтер.',
    ru: 'Путёвки на рыболовство, мониторинг посадки деревьев и государственные услуги с входом по ЭЦП.',
  }, // new
  fishingSteps: {
    kk: ['Балық аулау учаскесін таңдау', 'Жеке деректерді толтыру', 'Растау және төлем', 'Жолдаманы алу'],
    ru: ['Выбор рыболовного участка', 'Заполнение персональных данных', 'Подтверждение и оплата', 'Получение путевки'],
  }, // ru live (stepper); kk new
  fishingStepsLabel: { kk: 'Рұқсат алу кезеңдері', ru: 'Этапы получения путёвки' }, // new
  govServicesDescription: {
    kk: 'Орман және ағаш кесу билеттерін беру сияқты мемлекеттік қызметтер.',
    ru: 'Государственные услуги, например выдача лесного и лесорубочного билетов.',
  }, // new (service names from the live bundle: uslugs_les, uslugs_lesorubka)

  // ── Home: about & help ────────────────────────────────────────────────
  aboutEyebrow: { kk: 'Платформа туралы', ru: 'О платформе' }, // live label as eyebrow
  aboutTitle: {
    kk: 'Табиғи ресурстардың интерактивті картасы',
    ru: 'Интерактивная карта природных ресурсов',
  }, // live (product name used in pages.about.description_2)
  aboutMore: { kk: 'Платформа туралы толығырақ', ru: 'Подробнее о платформе' }, // new
  helpTitle: { kk: 'Картаны пайдалану', ru: 'Как пользоваться картой' }, // new
  helpRegistrationPdf: { kk: 'Тіркелу нұсқаулығы', ru: 'Инструкция по регистрации' }, // new
  helpManualPdf: { kk: 'Пайдаланушы нұсқаулығы', ru: 'Руководство пользователя' }, // new
  helpAllInstructions: { kk: 'Барлық нұсқаулар', ru: 'Все инструкции' }, // new
  pdfPages: { kk: 'бет', ru: 'стр.' }, // new

  // ── Footer ────────────────────────────────────────────────────────────
  footerPrivacy: { kk: 'Құпиялық саясаты', ru: 'Политика конфиденциальности' }, // new
  footerResponsibility: { kk: 'Пайдаланушының жауапкершілігі', ru: 'Ответственность пользователя' }, // new
  footerDomains: { kk: 'Бағыттар', ru: 'Направления' }, // new
  footerPlatform: { kk: 'Платформа', ru: 'Платформа' }, // new

  // ── Map (Instrument register) — labels from the live map ─────────────
  mapTitle: { kk: 'Табиғи ресурстардың интерактивті картасы', ru: 'Интерактивная карта природных ресурсов' }, // live
  layers: { kk: 'Қабаттар', ru: 'Слои' }, // live
  search: { kk: 'Іздеу', ru: 'Поиск' }, // live
  searchByMap: { kk: 'Карта бойынша іздеу', ru: 'Поиск по карте' }, // live
  searchByAttrs: { kk: 'Атрибута бойынша іздеу', ru: 'Поиск по атрибутам' }, // live
  oblast: { kk: 'Облыс', ru: 'Область' }, // live
  raion: { kk: 'Аудан', ru: 'Район' }, // live
  rootLayers: { kk: 'Негізгі қабаттар', ru: 'Корневые слои' }, // live (map-search domain selector)
  baseLayers: { kk: 'Негізгі қабаттар', ru: 'Базовые слои' }, // live (basemap selector)
  baseOsm: { kk: 'OSM', ru: 'OSM' }, // live
  baseQazaqstan: { kk: 'Қазақстан', ru: 'Казахстан' }, // live
  chooseLayer: { kk: 'Қабатты таңдау', ru: 'Выбрать слой' }, // live
  attribute: { kk: 'Атрибут', ru: 'Атрибут' }, // live
  equalType: { kk: 'Салыстыру түрі', ru: 'Тип сравнения' }, // live
  value: { kk: 'Мән', ru: 'Значение' }, // new (the live form reuses «Негізгі қабаттар» here by mistake)
  searchQuery: { kk: 'Іздеу сөзі', ru: 'Текст поиска' }, // new
  searchReset: { kk: 'Іздеуді тазарту', ru: 'Сбросить поиск' }, // live
  searchCancel: { kk: 'Тоқтату', ru: 'Остановить' }, // new
  searching: { kk: 'Іздеу жүргізілуде… Бұл біраз уақыт алуы мүмкін.', ru: 'Идёт поиск… Это может занять некоторое время.' }, // new
  notFound: { kk: 'Табылмады', ru: 'Не найдено' }, // live
  searchError: {
    kk: 'Іздеу кезінде қате болды. Қайталап көріңіз.',
    ru: 'Ошибка поиска. Попробуйте ещё раз.',
  }, // new (live: «Қате» / «Ошибка поиска»)
  requiredField: { kk: 'Міндетті өріс', ru: 'Обязательное поле' }, // ru live, kk new
  chooseAtLeastOneDomain: { kk: 'Кемінде бір бағытты таңдаңыз', ru: 'Выберите хотя бы одно направление' }, // new
  allRegions: { kk: 'Барлық облыстар', ru: 'Все области' }, // new
  allDistricts: { kk: 'Барлық аудандар', ru: 'Все районы' }, // new
  chooseOblastFirst: { kk: 'Алдымен облысты таңдаңыз', ru: 'Сначала выберите область' }, // new
  results: { kk: 'Нәтижелер', ru: 'Результаты' }, // new
  equalsEQUALS: { kk: 'Тең', ru: 'Равно' }, // live
  equalsNOT_EQUALS: { kk: 'Тең емес', ru: 'Не равно' }, // live
  equalsCONTAINS: { kk: 'Қамтиды', ru: 'Содержит' }, // live («Қамтыйды», spelling corrected)
  equalsGREATER_THAN: { kk: 'Көп', ru: 'Больше' }, // live
  equalsLESS_THAN: { kk: 'Аз', ru: 'Меньше' }, // live
  zoomIn: { kk: 'Жақындату', ru: 'Приблизить' }, // live
  zoomOut: { kk: 'Алыстату', ru: 'Отдалить' }, // live
  mainExtent: { kk: 'Негізгі ауқым', ru: 'Главный экстент' }, // live
  myLocation: { kk: 'Менің орным', ru: 'Мое местоположение' }, // live
  myLocationTimeout: { kk: 'Орын іздеу уақыты өтті. Қайта көріңіз.', ru: 'Истекло время поиска местоположения. Попробуйте заново.' }, // live
  myLocationError: { kk: 'Орын іздеу кезінде қате болды. Қайта көріңіз.', ru: 'Произошла ошибка в поиске местоположения. Попробуйте заново.' }, // live
  layerOpacity: { kk: 'Қабат мөлдірлігі', ru: 'Прозрачность' }, // live
  zoomToLayer: { kk: 'Қабатқа жақындату', ru: 'Приближение к слою' }, // live
  errorLoading: { kk: 'Жүктеу кезіндегі қате', ru: 'Ошибка при загрузке' }, // live
  retry: { kk: 'Қайталау', ru: 'Повторить' }, // new
  loading: { kk: 'Жүктелуде…', ru: 'Загрузка…' }, // new
  activeLayers: { kk: 'Қосылған қабаттар', ru: 'Включённые слои' }, // new
  noActiveLayers: {
    kk: 'Қабат қосылмаған. Төмендегі тізімнен қабатты белгілеңіз.',
    ru: 'Слои не включены. Отметьте слой в списке ниже.',
  }, // new
  clearLayers: { kk: 'Барлығын өшіру', ru: 'Выключить все' }, // new
  legend: { kk: 'Шартты белгілер', ru: 'Условные обозначения' }, // new
  fullInfo: { kk: 'Толық мәлімет', ru: 'Полная информация' }, // live
  featureInfo: { kk: 'Нысан туралы', ru: 'Об объекте' }, // new
  noFeatureHere: { kk: 'Бұл нүктеде қосылған қабаттардың нысаны жоқ.', ru: 'В этой точке нет объектов включённых слоёв.' }, // new
  coordinates: { kk: 'Координаттар', ru: 'Координаты' }, // new
  layerPanel: { kk: 'Карта панелі', ru: 'Панель карты' }, // new
  togglePanel: { kk: 'Панельді ашу/жабу', ru: 'Открыть/закрыть панель' }, // new
  mapRegion: { kk: 'Интерактивті карта', ru: 'Интерактивная карта' }, // new
  expand: { kk: 'Ашу', ru: 'Развернуть' }, // new
  collapse: { kk: 'Жию', ru: 'Свернуть' }, // new
  layerCountForms: { kk: 'қабат', ru: { one: 'слой', few: 'слоя', many: 'слоёв' } }, // new
} as const;

export type StringKey = keyof typeof t;

/** Look up a string; returns the locale's value (string or array). */
export function s<K extends StringKey>(key: K, locale: Locale): (typeof t)[K]['kk'] | (typeof t)[K]['ru'] {
  const entry = t[key] as { kk: (typeof t)[K]['kk']; ru: (typeof t)[K]['ru'] };
  return entry[locale];
}

export function pair(key: StringKey): Pair {
  return t[key] as unknown as Pair;
}

export const strings = t;
