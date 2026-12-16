import type { Localized } from '@/lib/i18n/types'
import type { Frame, FrameSize } from '@/lib/labs/decision-path/types'

/** What both phone drawings share. Only their width and their steps differ. */
const PHONE = {
  edge: 4,
  left: 15,
  radius: 10,
  endsAt: null,
  textGap: 10,
  corner: 7,
  fontSize: 12.5,
  leading: 15,
  minRow: 38,
  rowGap: 12,
  minBox: 24,
  labelGap: { exit: 8, step: 20 },
  sharesRows: false,
  mark: 7,
  stream: { base: 1, perCase: 2.5, taper: 20 },
} as const

/**
 * Sizes in viewBox units, with text that is never under 12px on screen. The
 * small drawing is for a 320px page, which leaves it 254px. The narrow
 * one starts at 304px, where a unit is 0.98px. The wide one takes over at 640px.
 */
export const FRAMES = {
  small: { ...PHONE, width: 264, step: 15, span: 60, tail: 30 },
  narrow: { ...PHONE, width: 310, step: 18, span: 72, tail: 32 },
  wide: {
    width: 640,
    edge: 8,
    left: 22,
    radius: 13,
    step: 92,
    span: 0,
    tail: 0,
    endsAt: 440,
    textGap: 15,
    corner: 12,
    fontSize: 12.5,
    leading: 15,
    minRow: 46,
    rowGap: 16,
    minBox: 40,
    labelGap: { exit: 10, step: 12 },
    sharesRows: true,
    mark: 8,
    stream: { base: 1, perCase: 3.4, taper: 24 },
  },
} satisfies Record<FrameSize, Frame>

/** From a name up to the answer written over it, when it has no line to be on. */
export const OVER = { height: 19, gap: 9 } as const

/**
 * How wide the characters of Figtree are in medium weight, as a share of the
 * font size. Rounded up, so a line that fits by this count fits on the page.
 */
export const CHARACTER_WIDTHS: readonly (readonly [string, number])[] = [
  [' .,:;’ijlí', 0.26],
  ['rft1-()“”I', 0.4],
  ['sakxzáJL¿?', 0.51],
  ['cehnñuvyéúüFT23679«»', 0.57],
  ['KRXZ0ACDUVÁ', 0.7],
  ['GHNÑOQw', 0.8],
  ['mMW', 0.92],
]

/** Of the characters not listed above. */
export const COMMON_WIDTH = 0.61

/** In seconds, as Motion takes it. */
export const BRANCH_TRANSITION = { duration: 0.3, ease: 'easeInOut' } as const

export const DECISION_PATH_TEXT = {
  title: { es: 'Una pregunta a la vez', en: 'One question at a time' },
  task: {
    es: 'Elija un caso y responda cada pregunta. Si al caso le falta un dato, responda lo más probable.',
    en: 'Choose a case and answer each question. If the case leaves something out, answer what seems most likely.',
  },
  cases: { es: 'Casos', en: 'Cases' },
  question: { es: 'Pregunta {number}:', en: 'Question {number}:' },
  ruledOut: { es: 'descartada', en: 'ruled out' },
  whyNot: { es: '¿Por qué no?', en: 'Why not?' },
  back: { es: 'Volver una pregunta', en: 'Back one question' },
  backShort: { es: 'Volver', en: 'Back' },
  another: { es: 'Resolver otro caso', en: 'Solve another case' },
  answered: {
    es: 'Preguntas respondidas: {count} de {total}.',
    en: 'Questions answered: {count} of {total}.',
  },
  legend: {
    es: 'La línea gris es más ancha por donde pasaron más casos.',
    en: 'The gray line is wider where more cases went through.',
  },
  duties: {
    es: 'Tareas acumuladas: {count}',
    en: 'Duties so far: {count}',
  },
  start: {
    es: 'El caso está en la pregunta {number} y todavía puede llegar a cualquiera de los {ends} finales.',
    en: 'The case is at question {number} and can still reach any of the {ends} ends.',
  },
  right: {
    es: '{why} Ahora el caso está en la pregunta {number}, con {ends} finales posibles.',
    en: '{why} The case is now at question {number}, with {ends} possible ends.',
  },
  wrong: {
    es: 'La respuesta «{answer}» no va con este caso. {why}',
    en: 'The answer “{answer}” doesn’t fit this case. {why}',
  },
  end: {
    es: '{why} El caso termina en «{end}». {note}',
    en: '{why} The case ends at “{end}”. {note}',
  },
  endWithMore: {
    es: '{why} El caso termina en «{end}», donde se agrega una tarea y ya se acumulan {count}. {note}',
    en: '{why} The case ends at “{end}”, where one more duty makes {count} so far. {note}',
  },
  goal: {
    es: 'Lleve los {count} casos hasta su final.',
    en: 'Take each of the {count} cases to its end.',
  },
  simulated: {
    es: 'Los casos son inventados y cada pregunta tiene respuestas claras. En la vida real, varias se responden con «depende» y a veces sirve más de un final.',
    en: 'The cases are invented and each question has clear answers. In real life, the answer to several questions is “it depends”, and sometimes more than one end would do.',
  },
  simulatedDuties: {
    es: 'Aquí cada final agrega una sola tarea, y en la vida real son más.',
    en: 'Here each end adds a single duty, and in real life there are more.',
  },
  picture: {
    es: 'Árbol de {questions} preguntas que lleva a {ends} finales.',
    en: 'A tree of {questions} questions that leads to {ends} ends.',
  },
  pictureStep: {
    es: 'pregunta {number}, {answer}',
    en: 'question {number}, {answer}',
  },
  picturePath: {
    es: 'Camino del caso: {steps}.',
    en: 'The case’s path: {steps}.',
  },
  pictureOpen: {
    es: 'Está abierta la pregunta {number}, con estas respuestas: {answers}.',
    en: 'Question {number} is open, with these answers: {answers}.',
  },
  pictureMissed: {
    es: 'Respuestas descartadas: {answers}.',
    en: 'Answers ruled out: {answers}.',
  },
  pictureEnd: {
    es: 'El caso llegó a {end}.',
    en: 'The case reached {end}.',
  },
  pictureSolved: {
    es: 'Casos resueltos en cada final: {ends}.',
    en: 'Cases solved at each end: {ends}.',
  },
} satisfies Record<string, Localized>
