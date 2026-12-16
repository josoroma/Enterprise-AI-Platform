import type { Localized } from '@/lib/i18n/types'

export const TRAINED_WITH = 200

export const TESTED = 400

/** The share of the small group among the people the model will meet. */
export const REAL_SHARE = 0.1

/** The slider: the share of the small group in training, in percent. */
export const SHARES = [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50] as const

export const START_SHARE = 10

export const AIM = 90

export const STEPS = 400

export const RATE = 1.2

/**
 * Invented people. In the big group, whoever falls behind connects little. In
 * the small one everyone connects little, and only the work handed in tells.
 * Averages and spreads for each kind of person, of three things up to 12 or 10.
 */
export const KINDS = {
  many: {
    yes: [
      [3.3, 1.3],
      [5.2, 1.6],
      [1.4, 1.1],
    ],
    no: [
      [7.8, 1.5],
      [6.6, 1.6],
      [2, 1.2],
    ],
  },
  few: {
    yes: [
      [2.3, 0.9],
      [3.2, 1.3],
      [3, 1.6],
    ],
    no: [
      [2.9, 0.9],
      [6.9, 1.3],
      [6.4, 1.6],
    ],
  },
} as const

export const CENTERS = [6, 5, 3]

/** One figure of the training strip is this many people. */
export const PER_FIGURE = 10

/** The width of a person, from one shoulder to the other. */
export const PERSON_WIDTH = 8.8

/**
 * The training examples: one row on a phone, two beside the crowd. The first
 * and the last figure of a row touch the edges, in line with the text.
 */
export const STRIPS = {
  narrow: { columns: 20, step: 15.8, rowHeight: 16 },
  wide: { columns: 10, step: 13.6, rowHeight: 17 },
} as const

/**
 * The picture, in units. Closed, one crowd of 100 stands beside its number.
 * Open, each group has a crowd of 100 under the ten people of the real mix.
 */
export const CROWD = {
  width: 310,
  height: 276,
  /** The figures of a crowd: ten in a row, the first row at the bottom. */
  side: 10,
  closed: { left: 112, bottom: 274, cell: 19.8, row: 26.4, scale: 1.6 },
  open: { bottom: 276, cell: 13.8, row: 14.6, scale: 1 },
  /** Where the crowd of each group starts. */
  left: { many: 0, few: 172 },
  blockWidth: 138,
  /** The line of the challenge passes here, between two rows. */
  lineGap: 4,
  /** The ten people that stand for everyone. */
  mix: { nameY: 24, cell: 31, y: 40 },
  funnel: { top: 50, bottom: 67 },
  nameY: 85,
  scoreY: 111,
} as const

/** Everyone's name and number: one over the other, then in one line. */
export const EVERYONE = {
  nameSize: 14,
  scoreSize: 44,
  closed: { nameY: 15, scoreY: 58, scale: 1 },
  open: { nameY: 24, scoreY: 24, scale: 0.59 },
} as const

export const PERSON_PATH =
  'M0-6.2a2.5 2.5 0 1 1 0 5a2.5 2.5 0 1 1 0-5ZM-4.4 5.2V4a4.4 4.4 0 0 1 8.8 0v1.2a.8.8 0 0 1-.8.8h-7.2a.8.8 0 0 1-.8-.8Z'

/** Someone the model gets wrong: an empty head over a cross. */
export const MISSED_PATH =
  'M0-6.2a2.5 2.5 0 1 1 0 5a2.5 2.5 0 1 1 0-5ZM-3.2.4 3.2 5.8M3.2.4-3.2 5.8'

/** Beside the number of a group that reaches the line. */
export const CHECK_PATH = 'm64 102.5 5 5 9-10'

export const GROUP_BALANCE_TEXT = {
  title: {
    es: 'Un promedio que esconde una diferencia',
    en: 'An average that hides a gap',
  },
  task: {
    es: 'Mire el resultado por grupo y busque cómo hacer que el modelo funcione bien para los dos.',
    en: 'Look at the result by group and find a way to make the model work well for both.',
  },
  learns: {
    es: 'El modelo aprende de {total} {people}.',
    en: 'The model learns from {total} {people}.',
  },
  perFigure: {
    es: 'Cada figura son {size} personas.',
    en: 'Each figure is {size} people.',
  },
  knows: {
    es: 'Lo que sabe de cada persona',
    en: 'What it knows about each person',
  },
  notRecorded: { es: 'sin registrar', en: 'not recorded' },
  answers: {
    es: 'Con eso responde «{yes}» o «{no}».',
    en: 'With that, it answers “{yes}” or “{no}”.',
  },
  tested: {
    es: 'De cada 100 {people} que no conocía:',
    en: 'Of every 100 {people} it had not seen:',
  },
  right: { es: 'acierta', en: 'right' },
  wrong: { es: 'se equivoca', en: 'wrong' },
  everyone: { es: 'Todos', en: 'Everyone' },
  /** Over the ten figures of the real mix: nine of one group, one of the other. */
  mix: { es: 'De cada 10 personas:', en: 'Of every 10 people:' },
  open: { es: 'Ver por grupo', en: 'See by group' },
  close: { es: 'Ver todos juntos', en: 'See everyone together' },
  share: {
    es: 'Ejemplos de entrenamiento: {few}',
    en: 'Training examples: {few}',
  },
  record: {
    es: 'Registrar también: {extra}',
    en: 'Also record: {extra}',
  },
  goal: {
    es: 'Lleve a los dos grupos al 90% o más.',
    en: 'Get both groups to 90% or more.',
  },
  hintOpen: {
    es: 'Abra primero el resultado por grupo.',
    en: 'Open the result by group first.',
  },
  hintExamples: {
    es: 'Vea primero hasta dónde llega si cambia solo los ejemplos.',
    en: 'First see how far you get by changing only the examples.',
  },
  hintExtra: {
    es: 'Los ejemplos solos no alcanzan. Registre un dato más.',
    en: 'The examples alone are not enough. Record one more fact.',
  },
  hintMore: {
    es: 'Ese dato ayuda. Ahora agregue ejemplos del grupo {few}.',
    en: 'That fact helps. Now add examples from the {few} group.',
  },
  readStart: {
    es: 'El modelo acierta el {all} de las veces. Parece un buen resultado.',
    en: 'The model is right {all} of the time. It looks like a good result.',
  },
  readClosed: {
    es: 'El modelo acierta el {all} de las veces. Ese número no dice cómo le va a cada grupo.',
    en: 'The model is right {all} of the time. That number does not say how each group is doing.',
  },
  readOpen: {
    es: '{many}: {manyScore}. {few}: {fewScore}. El promedio escondía esa diferencia, porque solo 1 de cada 10 {people} es del grupo {few}.',
    en: '{many}: {manyScore}. {few}: {fewScore}. The average hid that gap, because only 1 in 10 {people} is in the {few} group.',
  },
  readFewer: {
    es: 'Con menos ejemplos, el grupo {few} baja a {fewScore}. El promedio casi no se mueve: {all}.',
    en: 'With fewer examples, the {few} group goes down to {fewScore}. The average hardly moves: {all}.',
  },
  readMore: {
    es: 'Con más ejemplos, el grupo {few} sube a {fewScore}. El grupo {many} queda en {manyScore}.',
    en: 'With more examples, the {few} group goes up to {fewScore}. The {many} group is at {manyScore}.',
  },
  readTrade: {
    es: 'Con más ejemplos, el grupo {few} sube a {fewScore}, pero el grupo {many} baja a {manyScore}. Cada ejemplo que entra reemplaza a uno del otro grupo.',
    en: 'With more examples, the {few} group goes up to {fewScore}, but the {many} group goes down to {manyScore}. Each example that comes in replaces one from the other group.',
  },
  readExtra: {
    es: 'Con el dato «{extra}», el grupo {few} pasa de {before} a {fewScore} y el grupo {many} queda en {manyScore}. Ese dato le dice al modelo algo que los otros dos no le decían.',
    en: 'With “{extra}” recorded, the {few} group goes from {before} to {fewScore} and the {many} group is at {manyScore}. That fact tells the model something the other two did not.',
  },
  readNoExamples: {
    es: 'El grupo {few} apenas llega a {fewScore}. Sin ejemplos de ese grupo, el modelo no aprende qué significa ahí el dato nuevo.',
    en: 'The {few} group only gets to {fewScore}. Without examples from that group, the model cannot learn what the new fact means there.',
  },
  pictureTraining: {
    es: 'Ejemplos de entrenamiento. {many}: {manyCount}. {few}: {fewCount}.',
    en: 'Training examples. {many}: {manyCount}. {few}: {fewCount}.',
  },
  pictureClosed: {
    es: 'Todos juntos: el modelo acierta con {all} de cada 100 {people}.',
    en: 'Everyone together: the model gets {all} of every 100 {people} right.',
  },
  pictureOpen: {
    es: 'Todos: {all}. {many}, 9 de cada 10 {people}: el modelo acierta con {manyCount} de cada 100 y {manyMark}. {few}, 1 de cada 10: acierta con {fewCount} de cada 100 y {fewMark}.',
    en: 'Everyone: {all}. {many}, 9 in 10 {people}: the model gets {manyCount} of every 100 right and {manyMark}. {few}, 1 in 10: it gets {fewCount} of every 100 right and {fewMark}.',
  },
  reaches: {
    es: 'llega a la meta del 90%',
    en: 'reaches the 90% goal',
  },
  misses: {
    es: 'no llega a la meta del 90%',
    en: 'does not reach the 90% goal',
  },
  simulated: {
    es: 'Las personas son inventadas. El modelo es pequeño, se entrena en esta página y recibe dos o tres datos de cada persona. Con personas reales habría que pedir permiso, cuidar esos datos y mirar más de dos grupos.',
    en: 'The people are invented. The model is small, is trained inside this page, and gets two or three facts about each person. With real people, you would have to ask permission, protect their data, and look at more than two groups.',
  },
} satisfies Record<string, Localized>
