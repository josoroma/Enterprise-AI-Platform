import type { Localized } from '@/lib/i18n/types'
import type { BoxId } from '@/lib/labs/threshold-metrics/types'

/** The slider moves in tenths, so a case is never on the line by rounding. */
export const THRESHOLDS = [1, 2, 3, 4, 5, 6, 7, 8, 9] as const

export const LIMITS = { min: THRESHOLDS[0], max: THRESHOLDS[8] } as const

/** In seconds, as Motion takes it. The marks turn while the line passes them. */
export const LINE_TRANSITION = { duration: 0.3, ease: 'easeInOut' } as const

/**
 * The line and the axis make four boxes: the cases that matter above the axis,
 * the others below it, and the alerts on the right of the line.
 */
export const BOXES: readonly {
  id: BoxId
  isHit: boolean
  isAlert: boolean
  isRight: boolean
}[] = [
  { id: 'missed', isHit: true, isAlert: false, isRight: false },
  { id: 'found', isHit: true, isAlert: true, isRight: true },
  { id: 'calm', isHit: false, isAlert: false, isRight: true },
  { id: 'falseAlarms', isHit: false, isAlert: true, isRight: false },
]

/**
 * A 320px screen shrinks the narrow drawing to 254px, and its text is still
 * 12px there. It names the boxes above and below the marks. The wide one, from
 * 672px (`@2xl`), names them at the sides.
 */
export const FRAMES = {
  narrow: {
    width: 310,
    margin: 20,
    tenth: 27,
    header: 25,
    /** Height of the part of a box that holds its name, or 0 when at a side. */
    label: 75,
    labelInset: 10,
    minRow: 0,
    padding: 8,
    axis: 30,
    /** From the axis to its 0 and its 1. The label hides them at each end. */
    axisGap: 6,
    gap: 2.5,
    radius: 10,
    fontSize: 14.65,
    countSize: 23,
    lineHeight: 18,
    wordLength: 16,
    handle: { width: 106, height: 26 },
    hit: { half: 5.5, columns: 2, x: 13, y: 14 },
    other: { half: 2, columns: 5, x: 5, y: 5 },
  },
  wide: {
    width: 640,
    margin: 135,
    tenth: 37,
    header: 22,
    label: 0,
    labelInset: 14,
    minRow: 72,
    padding: 12,
    axis: 30,
    /** The label and its focus ring stop before the 0 and the 1. */
    axisGap: 18,
    gap: 2.5,
    radius: 10,
    fontSize: 12.5,
    countSize: 23,
    lineHeight: 17,
    wordLength: 15,
    handle: { width: 94, height: 24 },
    hit: { half: 7, columns: 2, x: 17, y: 18 },
    other: { half: 2.4, columns: 6, x: 5.9, y: 5.9 },
  },
} as const

/** Half the size of the mark beside the name of a box. */
export const KEY_SIZE = { hit: 5.5, other: 3 } as const

export const THRESHOLD_METRICS_TEXT = {
  title: {
    es: '¿Desde qué puntaje debe avisar el modelo?',
    en: 'At what score should the model warn?',
  },
  task: {
    es: 'Mueva el umbral y mire qué casos cambian de casilla y cuánto cuesta la temporada.',
    en: 'Move the threshold and see which cases change boxes and what the season costs.',
  },
  hint: {
    es: 'Hay una marca por caso, ubicada según su puntaje de 0 a 1. Arrastre la línea o toque el gráfico.',
    en: 'There is one mark per case, placed by its score from 0 to 1. Drag the line or tap the chart.',
  },
  threshold: { es: 'Umbral', en: 'Threshold' },
  compare: { es: 'Comparar con', en: 'Compare with' },
  line: { es: 'Línea del umbral', en: 'Threshold line' },
  noAlert: { es: 'Sin aviso', en: 'No alert' },
  alert: { es: 'Con aviso', en: 'Alert' },
  missed: { es: 'Se escapan', en: 'Missed' },
  found: { es: 'Avisos ciertos', en: 'Right alerts' },
  calm: { es: 'En calma', en: 'Calm' },
  falseAlarms: { es: 'Falsas alarmas', en: 'False alarms' },
  paperCount: { es: 'papel: {count}', en: 'paper: {count}' },
  cost: { es: 'Costo de la temporada', en: 'Cost of the season' },
  paperCost: { es: 'Con el papel', en: 'With the paper' },
  noAlertFor: { es: '{hit} sin aviso', en: '{hit} with no alert' },
  /** The total above these says that they are dollars. */
  sum: {
    es: '{count} × {number} = {result}',
    en: '{count} × {money} = {total}',
  },
  paperSum: {
    es: '{count} × {number} = {total}',
    en: '{count} × {money} = {total}',
  },
  accuracy: { es: 'Exactitud', en: 'Accuracy' },
  precision: { es: 'Precisión', en: 'Precision' },
  recall: { es: 'Exhaustividad', en: 'Recall' },
  f1: { es: 'Puntuación F1', en: 'F1 score' },
  accuracyOf: {
    es: '{right} de {total} {things}',
    en: '{right} of {total} {things}',
  },
  precisionOf: {
    es: '{found} de {alerts} avisos',
    en: '{found} of {alerts} alerts',
  },
  precisionOfOne: { es: '{found} de 1 aviso', en: '{found} of 1 alert' },
  recallOf: {
    es: '{found} de {hits} que importan',
    en: '{found} of {hits} that matter',
  },
  f1Of: {
    es: 'junta la precisión y la exhaustividad',
    en: 'combines precision and recall',
  },
  noValue: { es: '—', en: '—' },
  paperValue: { es: 'Papel: {value}', en: 'Paper: {value}' },
  neverWarns: { es: 'nunca avisa', en: 'never warns' },
  read: {
    es: 'Con el umbral en {t}, el modelo {warns}. {misses} La temporada cuesta {cost}.',
    en: 'With the threshold at {t}, the model {warns}. {misses} The season costs {cost}.',
  },
  warns: {
    es: 'avisa {times}: {found} con razón y {falseAlarms} sin ella',
    en: 'gives {times}: {found} right and {falseAlarms} false',
  },
  warnsRight: {
    es: 'avisa {times}, sin falsas alarmas',
    en: 'gives {times}, with no false alarms',
  },
  warnsNever: { es: 'no avisa nunca', en: 'gives no alerts' },
  once: { es: 'una vez', en: '1 alert' },
  times: { es: '{count} veces', en: '{count} alerts' },
  missesNone: {
    es: 'No se le escapa ninguno de los {hits} {things} que importan.',
    en: 'It misses none of the {hits} {things} that matter.',
  },
  missesOne: {
    es: 'Se le escapa 1 de los {hits} {things} que importan.',
    en: 'It misses 1 of the {hits} {things} that matter.',
  },
  misses: {
    es: 'Se le escapan {count} de los {hits} {things} que importan.',
    en: 'It misses {count} of the {hits} {things} that matter.',
  },
  readSame: {
    es: 'Con el umbral en {t}, el modelo acierta el {accuracy} de los {things}, igual que un papel que siempre dice que no. Al papel se le escapan los {hits} que importan, y al modelo, {missed}.',
    en: 'With the threshold at {t}, the model is right on {accuracy} of the {things}, the same as a piece of paper that always says no. The paper misses all {hits} that matter, and the model misses {missed}.',
  },
  readPaper: {
    es: 'Con el umbral en {t}, el modelo acierta el {accuracy} de los {things}, y el papel, el {paper}. Con el modelo la temporada cuesta {cost}, y con el papel, {paperCost}.',
    en: 'With the threshold at {t}, the model is right on {accuracy} of the {things}, and the paper on {paper}. The season costs {cost} with the model and {paperCost} with the paper.',
  },
  readWrong: {
    es: 'Hay un umbral más barato que {t}. Mire qué parte del costo pesa más aquí: los avisos, con {alertsCost}, o los casos que se escapan, con {missedCost}.',
    en: 'There is a cheaper threshold than {t}. See which part of the cost is larger here: the alerts, at {alertsCost}, or the missed cases, at {missedCost}.',
  },
  goal: {
    es: 'Encuentre el umbral con el que la temporada cuesta menos.',
    en: 'Find the threshold where the season costs least.',
  },
  goalHint: {
    es: 'Pista: fíjese en qué parte del costo crece al bajar el umbral y cuál crece al subirlo.',
    en: 'Hint: notice which part of the cost grows when you lower the threshold and which grows when you raise it.',
  },
  goalMet: {
    es: 'Con {t}, la temporada cuesta menos que con cualquier otro umbral: {cost}. Ahí la exactitud es del {accuracy}. El papel acierta más, el {paper} de las veces, y cuesta {paperCost}.',
    en: 'At {t}, the season costs less than at any other threshold: {cost}. Accuracy there is {accuracy}. The paper is right more often, {paper} of the time, and costs {paperCost}.',
  },
  simulated: {
    es: 'Los puntajes y los costos son inventados. Un modelo real da el puntaje a partir de muchas mediciones, y el costo de un error rara vez es tan fácil de calcular.',
    en: 'The scores and costs are invented. A real model works out its score from many measurements, and the cost of a mistake is rarely this easy to calculate.',
  },
  picture: {
    es: 'Gráfico de {total} {things} según su puntaje, de 0 a 1, con una línea en {t}. A la izquierda, sin aviso: {hit}, {missed}; {other}, {calm}. A la derecha, con aviso: {hit}, {found}; {other}, {falseAlarms}.',
    en: 'Chart of {total} {things} by their score, from 0 to 1, with a line at {t}. On the left, no alert: {hit}, {missed}; {other}, {calm}. On the right, alert: {hit}, {found}; {other}, {falseAlarms}.',
  },
  picturePaper: {
    es: 'El papel deja los {total} {things} sin aviso: {hit}, {hits}; {other}, {others}.',
    en: 'The paper gives no alert on any of the {total} {things}: {hit}, {hits}; {other}, {others}.',
  },
} satisfies Record<string, Localized>
