import type { Localized } from '@/lib/i18n/types'
import type { Verdict } from '@/lib/labs/trace-inspector/types'

/**
 * The track is drawn in a unit of its own, `--u`, one pixel in sixteen of a
 * phone. It is `1rem`, or less where large text would leave no room for words.
 * The classes of the track repeat these numbers: change both together.
 */
export const TRACK = {
  /** From the start of a step to the middle of its number. */
  stop: 1.6875,
  /** Between two steps. */
  gap: 0.625,
  /** From the end of the track to the middle of its last mark. */
  endMark: 0.875,
  /** From the end of the track to the middle of a train that arrived. */
  arrived: 3.5,
} as const

/** How far each rail is from the edge of the track. */
export const RAILS = ['36%', '64%'] as const

/** The ties of the piece of track that breaks, from the middle of the train. */
export const BREAK_TIES = [20, 30, 40] as const

/** Each car off the track. The engine ends up pointing at its step. */
export const CARS = {
  onTrack: { x: 0, y: 0, rotate: 0 },
  coachOff: { x: 2, y: 2, rotate: 9 },
  engineOff: { x: 3, y: 9, rotate: 30 },
} as const

/**
 * The month as 100 marks, each one hundredth of its conversations. The width
 * of a mark is a share of the drawing's, and the rest is in pixels.
 */
export const CELLS = {
  columns: 50,
  rows: 2,
  width: 1.45,
  height: 14,
  gap: 4,
} as const

/**
 * Lessons list the parts in the order of the conversations they mend, which
 * would give the answers away. This seed breaks that order, and the buttons
 * still take three rows on a phone.
 */
export const PARTS_SEED = 'month'

/** The train runs, leaves the track or returns to it, and the month fills. */
export const RUN_SECONDS = 0.6
export const TILT_SECONDS = 0.25
export const FILL_SECONDS = 0.4

export const VERDICT_TEXT: Record<Verdict, Localized> = {
  well: { es: 'Salió bien', en: 'Went well' },
  failed: { es: 'Aquí falló', en: 'Failed here' },
  after: { es: 'Consecuencia', en: 'Consequence' },
  repaired: { es: 'Reparado', en: 'Repaired' },
  gone: { es: 'Ya no ocurre', en: 'Now avoided' },
}

export const TRACE_INSPECTOR_TEXT = {
  title: { es: '¿En qué paso se rompió?', en: 'Which step broke?' },
  task: {
    es: 'Abra cada conversación, marque el primer paso que falló y elija qué reparar.',
    en: 'Open each conversation, mark the first step that failed and choose what to repair.',
  },
  conversations: { es: 'Conversaciones', en: 'Conversations' },
  stepQuestion: {
    es: '¿Falló algún paso? Marque el primero.',
    en: 'Did any step fail? Mark the first one.',
  },
  steps: { es: 'Pasos', en: 'Steps' },
  allWell: { es: 'Todo salió bien', en: 'Everything went well' },
  partQuestion: { es: '¿Qué hay que reparar?', en: 'What needs repair?' },
  ruledOut: { es: 'no es la respuesta', en: 'not the answer' },
  right: { es: 'respuesta correcta', en: 'right answer' },
  another: { es: 'Abrir otra conversación', en: 'Open another conversation' },
  finish: { es: 'Terminan', en: 'Finish' },
  finishValue: {
    es: '{n} de {all} ({share})',
    en: '{n} of {all} ({share})',
  },
  rest: { es: 'El resto cuesta', en: 'The rest cost' },
  restValue: { es: '{cost} al mes', en: '{cost} a month' },
  likeThis: { es: '{count} como esta', en: '{count} like this one' },
  cells: {
    es: 'El mes en 100 marcas. Las {filled} llenas son las conversaciones que terminan.',
    en: 'The month as 100 marks. The {filled} filled ones are the conversations that finish.',
  },
  trainAt: {
    es: 'Una vía con {count} paradas, una por paso. El tren está en la parada {at}.',
    en: 'A track with {count} stops, one for each step. The train is at stop {at}.',
  },
  trainOff: {
    es: 'La vía está rota en la parada {at} y el tren se salió ahí.',
    en: 'The track is broken at stop {at}, and the train came off it there.',
  },
  trainMended: {
    es: 'La vía está reparada en la parada {at} y el tren llegó al final.',
    en: 'The track is repaired at stop {at}, and the train reached the end.',
  },
  trainArrived: {
    es: 'El tren llegó al final sin salirse de la vía.',
    en: 'The train reached the end without leaving the track.',
  },
  start: {
    es: 'Terminan {n} de {all} conversaciones. Las otras {left} las atiende una persona y cuestan {cost} al mes.',
    en: '{n} of {all} conversations finish. A person handles the other {left}, which cost {cost} a month.',
  },
  allFinish: {
    es: 'Terminan las {all} conversaciones. En una aplicación real siempre queda alguna sin terminar.',
    en: 'All {all} conversations finish. In a real application, some are always left unfinished.',
  },
  wentWell: {
    es: 'Ese paso salió bien con lo que recibió. Revise los demás.',
    en: 'That step went well with what it got. Check the others.',
  },
  cameLater: {
    es: 'Ese paso salió mal porque algo ya había fallado. Revise los pasos anteriores.',
    en: 'That step went wrong because something had already failed. Check the steps before it.',
  },
  notAllWell: {
    es: 'Algún paso falló. Compare lo que recibió cada uno con lo que entregó.',
    en: 'A step failed. Compare what each one got with what it passed on.',
  },
  found: {
    es: '{why} ¿Qué hay que reparar?',
    en: '{why} What needs repair?',
  },
  wrongPart: {
    es: 'Con ese cambio, esta conversación sigue igual. {why}',
    en: 'With that change, this conversation turns out the same. {why}',
  },
  repaired: {
    es: '{repair} Con ese cambio, ahora terminan {n} de {all}.',
    en: '{repair} With that change, {n} of {all} now finish.',
  },
  repairedAll: {
    es: '{repair} Con ese cambio, ahora terminan las {all}. En una aplicación real siempre queda alguna sin terminar.',
    en: '{repair} With that change, all {all} now finish. In a real application, some are always left unfinished.',
  },
  wasWell: {
    es: '{why} Así terminan {count} de las {all} conversaciones del mes.',
    en: '{why} {count} of the month’s {all} conversations finish like this one.',
  },
  goal: {
    es: 'En cada conversación, encuentre qué paso falló, si falló alguno, y qué hay que reparar.',
    en: 'In each conversation, find which step failed, if any, and what needs repair.',
  },
  simulated: {
    es: 'Las conversaciones son inventadas y cada arreglo funciona siempre. En la vida real un arreglo mejora algunos casos y a veces rompe otros.',
    en: 'The conversations are invented and each repair always works. In real life a repair improves some cases and sometimes breaks others.',
  },
} satisfies Record<string, Localized>
