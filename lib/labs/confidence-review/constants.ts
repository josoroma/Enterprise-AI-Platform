import type { Localized } from '@/lib/i18n/types'
import type { Frame } from '@/lib/labs/confidence-review/types'

/** Where a threshold can be, in percent. At the end nothing passes alone. */
export const CONFIDENCE = { min: 60, max: 100, step: 5 } as const
export const BANDS = 8

/** How many a person checks of each group, so one is two percent. */
export const PER_GROUP = 50
/** With fewer than this checked, nobody can tell how a group does. */
export const ENOUGH = 20
/** The most of each kind that fit in a band of the drawing. */
export const MOST = { right: 18, wrong: 4 } as const

/** The bar of hours shows up to this many times the hours there are. */
export const METER_SPAN = 2

/** The wide one leaves room beside it for what happens in each group. */
export const FRAMES = {
  narrow: {
    width: 310,
    margin: 12,
    top: 18,
    up: 43,
    down: 13,
    axis: 19,
    dot: { pitch: 5.2, size: 4.2, across: 6 },
    cross: { pitch: 8.6, size: 6, across: 4 },
    fontSize: 12,
  },
  wide: {
    width: 430,
    margin: 12,
    top: 20,
    up: 58,
    down: 16,
    axis: 20,
    dot: { pitch: 8, size: 6.4, across: 6 },
    cross: { pitch: 11.6, size: 7.6, across: 4 },
    fontSize: 13,
  },
} satisfies Record<string, Frame>

/** The confidences with a name under the drawing. */
export const AXIS = [60, 70, 80, 90, 100] as const

/** The least width of each side that has room for its name. */
export const SIDE_ROOM = { person: 102, alone: 88 } as const

/** A phone narrower than the small drawing shrinks it, so its text grows. */
export const SMALL_TEXT = '@max-[19rem]:text-[15px]'

export const CONFIDENCE_REVIEW_TEXT = {
  title: { es: 'Lo que esconde el promedio', en: 'What the average hides' },
  right: { es: 'Bien leído', en: 'Read right' },
  wrong: { es: 'Mal leído', en: 'Read wrong' },
  person: { es: 'a una persona', en: 'to a person' },
  alone: { es: 'pasan solos', en: 'no review' },
  random: { es: 'Al azar, de todo', en: 'Any, at random' },
  reach: { es: 'Umbral de confianza', en: 'Confidence threshold' },
  all: { es: 'Uno para todos', en: 'One for all' },
  from: { es: 'pasan desde {from}', en: 'pass from {from}' },
  none: { es: 'ninguno pasa', en: 'none pass' },

  // What happens in one group.
  checked: {
    es: 'Bien {right} de {checked} comprobados.',
    en: '{right} of {checked} checked were right.',
  },
  late: {
    es: 'Al final de la semana se comprobaron {checked}: {right} bien.',
    en: 'At the end of the week {checked} were checked: {right} right.',
  },
  unknown: {
    es: 'Pasan solos {passed}, y con {checked} no se sabe cuántos van mal.',
    en: '{passed} pass with no review, and {checked} cannot tell how many are wrong.',
  },
  passing: {
    es: 'Pasan solos {passed}, y van mal {wrong}: {share}.',
    en: '{passed} pass with no review, and {wrong} of them are wrong: {share}.',
  },
  clean: {
    es: 'Pasan solos {passed}. De los comprobados de ese lado, ninguno va mal.',
    en: '{passed} pass with no review. Of those checked on that side, none is wrong.',
  },
  allReviewed: {
    es: 'Los {reviewed} van a una persona.',
    en: 'All {reviewed} go to a person.',
  },
  used: {
    es: 'Pasaron solos {passed}, y {wrong} iban mal: {share}.',
    en: '{passed} passed with no review, and {wrong} of them were wrong: {share}.',
  },
  drawing: {
    es: '{name}, {display}. Comprobados: {checked}. A una persona van {right} bien leídos y {wrong} mal leídos. Pasan solos {passedRight} bien y {passedWrong} mal.',
    en: '{name}, {display}. Checked: {checked}. {right} read right and {wrong} read wrong go to a person. {passedRight} right and {passedWrong} wrong pass with no review.',
  },

  hours: {
    es: 'Revisión: {hours} de {budget} horas por semana',
    en: 'Review: {hours} of {budget} hours a week',
  },
  budget: { es: 'hay {budget} h', en: '{budget} h to use' },

  use: {
    es: 'Usar estos umbrales una semana',
    en: 'Use these thresholds for a week',
  },

  // Readings.
  same: {
    es: 'Con la misma confianza, de {from} a {to}, hubo {a} de {b} bien en {best} y {c} de {d} en {worst}.',
    en: 'At the same confidence, {from} to {to}, {a} of {b} were right in {best} and {c} of {d} in {worst}.',
  },
  hidden: {
    es: 'El promedio no cambió, pero en {worst} pasan solos {passed} {units} y unos {wrong} van mal.',
    en: 'The average has not changed, but in {worst} {passed} {units} pass with no review and about {wrong} are wrong.',
  },
  raise: {
    es: 'En {worst} pasan solos {passed} {units} y unos {wrong} van mal. Quedan cruces del lado que nadie revisa: suba ese umbral.',
    en: 'In {worst}, {passed} {units} pass with no review and about {wrong} are wrong. There are crosses on the side nobody checks: raise that threshold.',
  },
  tooFewHours: {
    es: 'Además, hacen falta {hours} horas y hay {budget}.',
    en: 'It also takes {hours} hours, and there are {budget}.',
  },
  overAll: {
    es: 'Ya no pasan tantos errores, pero hacen falta {hours} horas y hay {budget}. Un umbral tan alto para todos gasta {most} en {big}, donde casi todo estaba bien.',
    en: 'Few mistakes pass now, but it takes {hours} hours and there are {budget}. A threshold that high for all spends {most} on {big}, where almost everything was right.',
  },
  overOwn: {
    es: 'Pasan pocos errores en cada {one}, pero hacen falta {hours} horas y hay {budget}. Donde más se gasta es en {big}: {most}. Vea si su umbral puede bajar sin dejar pasar cruces.',
    en: 'Few mistakes pass in any {one}, but it takes {hours} hours and there are {budget}. Most go to {big}: {most}. See if its threshold can come down without letting crosses pass.',
  },
  ready: {
    es: 'Cada {one} cumple el límite y la revisión cabe: {hours} de {budget} horas. Use estos umbrales una semana para comprobarlo.',
    en: 'Every {one} is within the limit and the review fits: {hours} of {budget} hours. Use these thresholds for a week to find out.',
  },

  // Readings after a week.
  usedWell: {
    es: 'En la semana pasaron solos {passed} de {total} {units}, con unos {wrong} errores. Una persona revisó el resto en {hours} horas.',
    en: 'In the week, {passed} of {total} {units} passed with no review, with about {wrong} mistakes. A person checked the rest in {hours} hours.',
  },
  usedClean: {
    es: 'En la semana pasaron solos {passed} de {total} {units}. Una persona revisó el resto en {hours} horas. De los comprobados que pasaban solos, ninguno iba mal.',
    en: 'In the week, {passed} of {total} {units} passed with no review. A person checked the rest in {hours} hours. Of the checked ones that passed with no review, none was wrong.',
  },
  usedBadly: {
    es: 'En {worst} pasaron solos {passed} {units} y unos {wrong} iban mal.',
    en: 'In {worst}, {passed} {units} passed with no review and about {wrong} were wrong.',
  },
  unwarned: {
    es: 'La muestra no lo avisó, porque solo tenía {checked} de ese {one}.',
    en: 'The sample gave no warning, because it had only {checked} of that {one}.',
  },
  lucky: {
    es: 'Esta vez salió bien, pero fue suerte: en {name} decidió con solo {checked} comprobados.',
    en: 'It went well this time, but that was luck: in {name} you decided with only {checked} checked.',
  },
  usedOver: {
    es: 'Hacían falta {hours} horas y había {budget}. El viernes quedaron unos {left} {units} sin revisar.',
    en: 'It took {hours} hours and there were {budget}. On Friday about {left} {units} were still not checked.',
  },
  hint: {
    es: 'Primero averigüe cómo va cada {one}. Después lleve las horas adonde hacen falta.',
    en: 'First find out how each {one} does. Then move the hours to where they are needed.',
  },
} satisfies Record<string, Localized>

/** The words that change with what the groups are. */
export const KINDS = {
  type: {
    task: {
      es: 'Elija qué campos comprueba una persona y desde qué confianza pasa un campo sin que nadie lo revise.',
      en: 'Choose which fields a person checks, and from which confidence a field passes with no review.',
    },
    sample: {
      es: '{checked} campos para comprobar a mano',
      en: '{checked} fields to check by hand',
    },
    each: { es: '{some} de cada tipo', en: '{some} of each type' },
    own: { es: 'Uno por tipo', en: 'One per type' },
    average: {
      es: 'de los {total} campos de la semana se leyó bien, en promedio',
      en: 'of the week’s {total} fields were read right, on average',
    },
    one: { es: 'tipo', en: 'type' },
    units: { es: 'campos', en: 'fields' },
    few: {
      es: 'El promedio se ve bien y la revisión cabe en las horas. Pero de los {sample} campos comprobados, solo {checked} son de {name}. Con tan pocos no se sabe cómo va ese tipo.',
      en: 'The average looks fine and the review fits the hours. But of the {sample} fields checked, only {checked} are from {name}. That is too few to judge that type.',
    },
    fewOver: {
      es: 'Hacen falta {hours} horas y hay {budget}. Y de los {sample} campos comprobados, solo {checked} son de {name}: no se sabe cómo va ese tipo.',
      en: 'It takes {hours} hours and there are {budget}. And of the {sample} fields checked, only {checked} are from {name}: nobody can judge that type.',
    },
    goal: {
      es: 'Logre que, en cada tipo, de cada 100 campos que pasan solos no haya más de {limit} mal leídos, con {budget} horas de revisión por semana.',
      en: 'In every type, of each 100 fields that pass with no review, let no more than {limit} be wrong, with {budget} hours of review a week.',
    },
    simulated: {
      es: 'Los campos y sus cifras son inventados. Cada muestra sale pareja a propósito. Una real varía, y con {some} por tipo solo da una idea: en la práctica se comprueban más.',
      en: 'The fields and their numbers are invented. Each sample comes out even on purpose. A real one varies, and {some} of each type give only an idea: in practice you check more.',
    },
  },
  field: {
    task: {
      es: 'Elija qué datos comprueba una persona y desde qué confianza pasa un dato sin que nadie lo revise.',
      en: 'Choose which values a person checks, and from which confidence a value passes with no review.',
    },
    sample: {
      es: '{checked} datos para comprobar a mano',
      en: '{checked} values to check by hand',
    },
    each: { es: '{some} de cada campo', en: '{some} of each field' },
    own: { es: 'Uno por campo', en: 'One per field' },
    average: {
      es: 'de los {total} datos de la semana se leyó bien, en promedio',
      en: 'of the week’s {total} values were read right, on average',
    },
    one: { es: 'campo', en: 'field' },
    units: { es: 'datos', en: 'values' },
    few: {
      es: 'El promedio se ve bien y la revisión cabe en las horas. Pero de los {sample} datos comprobados, solo {checked} son de {name}. Con tan pocos no se sabe cómo va ese campo.',
      en: 'The average looks fine and the review fits the hours. But of the {sample} values checked, only {checked} are from {name}. That is too few to judge that field.',
    },
    fewOver: {
      es: 'Hacen falta {hours} horas y hay {budget}. Y de los {sample} datos comprobados, solo {checked} son de {name}: no se sabe cómo va ese campo.',
      en: 'It takes {hours} hours and there are {budget}. And of the {sample} values checked, only {checked} are from {name}: nobody can judge that field.',
    },
    goal: {
      es: 'Logre que, en cada campo, de cada 100 datos que pasan solos no haya más de {limit} mal leídos, con {budget} horas de revisión por semana.',
      en: 'In every field, of each 100 values that pass with no review, let no more than {limit} be wrong, with {budget} hours of review a week.',
    },
    simulated: {
      es: 'Los datos y sus cifras son inventados. Cada muestra sale pareja a propósito. Una real varía, y con {some} por campo solo da una idea: en la práctica se comprueban más.',
      en: 'The values and their numbers are invented. Each sample comes out even on purpose. A real one varies, and {some} of each field give only an idea: in practice you check more.',
    },
  },
} satisfies Record<string, Record<string, Localized>>
