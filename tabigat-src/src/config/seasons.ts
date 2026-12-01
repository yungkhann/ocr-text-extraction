import type { DomainKey } from './domains.ts';
import type { Season } from '../lib/season.ts';

/**
 * Seasonal spotlight (HOMEPAGE_PLAN.md §6): one place, one domain, one existing
 * layer group per season. Copy explains what the layer shows and why it matters
 * now — no statistics or claims (decision D6: content owner to review).
 * `{layer}` is replaced with the group's live name from the domains snapshot.
 * All copy is `new` (draft).
 */
export interface Spotlight {
  domain: DomainKey;
  /** Group name in Kazakh, matched against the live layer tree (stable across locales). */
  groupKk: string;
  photoSlot: string;
  title: { kk: string; ru: string };
  body: { kk: string; ru: string };
  cta: { kk: string; ru: string };
}

export const SPOTLIGHTS: Record<Season, Spotlight> = {
  spring: {
    domain: 'water',
    groupKk: 'Су объектілері',
    photoSlot: 'spotlight-spring',
    title: { kk: 'Қар суы өзендерге құйылады', ru: 'Талая вода наполняет реки' },
    body: {
      kk: 'Көктемде таудағы қар еріп, өзендер мен көлдердегі су деңгейі көтеріледі. «{layer}» қабаты өзендер мен басқа да су объектілерін картада көрсетеді.',
      ru: 'Весной в горах тает снег, и уровень воды в реках и озёрах поднимается. Слой «{layer}» показывает на карте реки и другие водные объекты.',
    },
    cta: { kk: 'Су объектілерін картадан ашу', ru: 'Открыть водные объекты на карте' },
  },
  summer: {
    domain: 'fire',
    groupKk: 'Өрт қауіптілігі картасы',
    photoSlot: 'spotlight-summer',
    title: { kk: 'Құрғақ дала — өрт маусымы', ru: 'Сухая степь — сезон пожаров' },
    body: {
      kk: 'Жазда дала шөбі кеуіп, табиғи өрт қаупі артады. «{layer}» қабаты өрт қаупі жоғары аумақтарды картада көрсетеді.',
      ru: 'Летом степная трава высыхает, и риск природных пожаров растёт. Слой «{layer}» показывает на карте территории с высокой пожарной опасностью.',
    },
    cta: { kk: 'Өрт қауіптілігі картасын ашу', ru: 'Открыть карту пожарной опасности' },
  },
  autumn: {
    domain: 'animal',
    groupKk: 'Тіршілік ету ортасы, жануарлардың, құстардың және балықтардың қоныс аудару жолдары',
    photoSlot: 'spotlight-autumn',
    title: { kk: 'Күз — қоныс аудару уақыты', ru: 'Осень — время миграций' },
    body: {
      kk: 'Күзде ақбөкендер мен құстар қыстайтын мекендеріне қарай қоныс аударады. «{layer}» қабаты олардың тіршілік ету ортасы мен жолдарын картада көрсетеді.',
      ru: 'Осенью сайгаки и птицы перемещаются к местам зимовки. Слой «{layer}» показывает на карте места их обитания и пути миграции.',
    },
    cta: { kk: 'Қоныс аудару жолдарын картадан ашу', ru: 'Открыть пути миграции на карте' },
  },
  winter: {
    domain: 'ecology',
    groupKk: 'Атмосфералық ауаның жағдайы',
    photoSlot: 'spotlight-winter',
    title: { kk: 'Қыс — ауа сапасына назар', ru: 'Зима — время следить за воздухом' },
    body: {
      kk: 'Жылыту маусымында ірі қалалардағы ауа сапасы ерекше маңызды. «{layer}» қабаты атмосфералық ауа туралы деректерді картада көрсетеді.',
      ru: 'В отопительный сезон качество воздуха в крупных городах особенно важно. Слой «{layer}» показывает на карте данные о состоянии атмосферного воздуха.',
    },
    cta: { kk: 'Ауа жағдайын картадан ашу', ru: 'Открыть состояние воздуха на карте' },
  },
};
