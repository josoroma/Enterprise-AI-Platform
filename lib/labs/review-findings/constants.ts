import type { Localized } from '@/lib/i18n/types'
import type { Kind, Status } from '@/lib/labs/review-findings/types'

/**
 * The strip of one category. A unit is a pixel on a 375px phone, and the strip
 * has no text, so a wide lab draws it larger as it is.
 */
export const STRIP = { width: 310, height: 26 } as const

/** Each mark around its center. They fit side by side in 25 places. */
export const SHAPES = {
  serious: 'M0-7.2 7.2 0 0 7.2-7.2 0z',
  alert: 'M0-3.4V.6M0 3.2v.1',
  cross: 'm-3.3-3.3 6.6 6.6m0-6.6-6.6 6.6',
  minor: 4.6,
  last: 6.2,
  dot: 1.4,
} as const

/** A mark changes color as the line that stops the reading passes over it. */
export const FADE = 'transition-colors duration-300'

/** Where the label of the line that stops the reading changes side. */
export const LABEL_TURN = 0.45

/** What the marks mean. A group of two shows both of its marks. */
export const LEGEND = [
  {
    id: 'serious',
    marks: [{ kind: 'serious', status: 'read' }],
    label: { es: 'Error grave', en: 'Serious bug' },
  },
  {
    id: 'minor',
    marks: [{ kind: 'minor', status: 'read' }],
    label: { es: 'Real, menor', en: 'Real, minor' },
  },
  {
    id: 'false',
    marks: [{ kind: 'false', status: 'read' }],
    label: { es: 'Falsa alarma', en: 'False alarm' },
  },
  {
    id: 'unread',
    marks: [
      { kind: 'serious', status: 'unread' },
      { kind: 'minor', status: 'unread' },
    ],
    label: { es: 'Nadie lo leyó', en: 'Nobody read it' },
  },
  {
    id: 'hidden',
    marks: [
      { kind: 'serious', status: 'hidden' },
      { kind: 'minor', status: 'hidden' },
    ],
    label: { es: 'No se informó', en: 'Not reported' },
  },
] as const satisfies readonly {
  id: string
  marks: readonly { kind: Kind; status: Status }[]
  label: Localized
}[]

/** Short over the drawing, and whole in a sentence. */
export const DAYS = [
  { short: { es: 'Lun', en: 'Mon' }, on: { es: 'El lunes', en: 'On Monday' } },
  {
    short: { es: 'Mar', en: 'Tue' },
    on: { es: 'El martes', en: 'On Tuesday' },
  },
  {
    short: { es: 'Mié', en: 'Wed' },
    on: { es: 'El miércoles', en: 'On Wednesday' },
  },
  {
    short: { es: 'Jue', en: 'Thu' },
    on: { es: 'El jueves', en: 'On Thursday' },
  },
  {
    short: { es: 'Vie', en: 'Fri' },
    on: { es: 'El viernes', en: 'On Friday' },
  },
] as const satisfies readonly { short: Localized; on: Localized }[]

export const REVIEW_FINDINGS_TEXT = {
  title: {
    es: 'Hasta dónde lee el equipo',
    en: 'How far the team reads',
  },
  task: {
    es: 'El equipo lee los hallazgos en orden y deja de leer en la falsa alarma número {patience}. Haga que llegue hasta el viernes.',
    en: 'The team reads the findings in order and stops at false alarm number {patience}. Get it to read until Friday.',
  },
  cases: { es: 'La situación', en: 'The situation' },
  week: { es: 'Los hallazgos de la semana', en: 'The findings of the week' },
  off: { es: 'apagada', en: 'off' },

  precision: { es: 'Hallazgos reales', en: 'Real findings' },
  serious: { es: 'Errores graves leídos', en: 'Serious bugs read' },
  read: { es: 'Hallazgos leídos', en: 'Findings read' },
  outOf: { es: '{part} de {total}', en: '{part} of {total}' },

  stopsHere: { es: 'Aquí dejan de leer', en: 'They stop reading here' },
  readsOn: { es: 'Leen hasta el viernes', en: 'They read until Friday' },
  lane: {
    es: '{name}. Hallazgos informados: {reported} de {total}. Falsas alarmas entre ellos: {wrong}. Errores graves leídos: {seen} de {serious}.',
    en: '{name}. Findings reported: {reported} of {total}. False alarms among them: {wrong}. Serious bugs read: {seen} of {serious}.',
  },

  line: { es: 'Frase general en el prompt', en: 'General line in the prompt' },
  noLine: { es: 'Ninguna', en: 'None' },
  wording: {
    es: 'Nueva instrucción de {noisy}',
    en: 'New instruction for {noisy}',
  },

  // Readings.
  stops: {
    es: '{day}, en la falsa alarma número {patience}, el equipo deja de leer.',
    en: '{day}, at false alarm number {patience}, the team stops reading.',
  },
  unread: {
    es: 'Errores graves que nadie lee: {bugs}.',
    en: 'Serious bugs nobody reads: {bugs}.',
  },
  lineHides: {
    es: '{line} no dice qué informar ni qué omitir. Quita {count} de las {total} falsas alarmas, y también calla un error grave: {bugs}.',
    en: '{line} does not say what to report or what to skip. It removes {count} of the {total} false alarms, and it also silences a serious bug: {bugs}.',
  },
  offHides: {
    es: 'Apagar {categories} calla errores graves: {bugs}.',
    en: 'Turning off {categories} silences serious bugs: {bugs}.',
  },
  notThere: {
    es: 'Apagar {categories} no basta: casi todas las cruces están en otra fila.',
    en: 'Turning off {categories} is not enough: most of the crosses are in another row.',
  },
  spare: {
    es: 'No hacía falta apagar {categories}. Hallazgos reales que eso calla: {count}.',
    en: 'There was no need to turn off {categories}. Real findings that silences: {count}.',
  },
  readsAll: {
    es: 'El equipo lee los {count} hallazgos que recibe, hasta el viernes.',
    en: 'The team reads all {count} findings it gets, until Friday.',
  },
  solvedToday: {
    es: 'Sin la categoría {noisy}, quedan {wrong} falsas alarmas en toda la semana. El equipo no se cansa y llega a los {serious} errores graves.',
    en: 'Without the {noisy} category, {wrong} false alarms are left in the whole week. The team does not give up, and it gets to all {serious} serious bugs.',
  },
  waiting: {
    es: 'El equipo volvió a leer, pero la categoría {noisy} sigue apagada. Hallazgos reales que eso calla: {count}. Elija una instrucción para encenderla.',
    en: 'The team is reading again, but the {noisy} category is still off. Real findings that silences: {count}. Choose an instruction to turn it back on.',
  },

  // The challenge.
  goalToday: {
    es: 'Que el equipo lea hasta el viernes sin callar ningún error grave. Apague solo lo necesario.',
    en: 'Get the team to read until Friday without silencing any serious bug. Turn off only what you need to.',
  },
  goalLater: {
    es: 'Encienda otra vez {noisy} sin que el equipo deje de leer.',
    en: 'Turn {noisy} back on and keep the team reading.',
  },
  goalNext: {
    es: 'Este caso está resuelto. Falta el otro.',
    en: 'This case is solved. The other one is left.',
  },
  hintToday: {
    es: 'Mire en qué fila están casi todas las cruces.',
    en: 'Look for the row with most of the crosses.',
  },
  hintLater: {
    es: 'Busque la frase que se puede comprobar leyendo el código.',
    en: 'Look for the one that reading the code can settle.',
  },
  another: { es: 'Ir al otro caso', en: 'Go to the other case' },

  note: {
    es: 'Los hallazgos y la regla de la falsa alarma número {patience} son inventados. Un equipo real pierde la confianza poco a poco, y tarda en recuperarla. Lo que cambia una frase general depende del modelo.',
    en: 'The findings and the rule about false alarm number {patience} are made up. A real team loses trust little by little, and takes time to get it back. What a general line changes depends on the model.',
  },
} satisfies Record<string, Localized>
