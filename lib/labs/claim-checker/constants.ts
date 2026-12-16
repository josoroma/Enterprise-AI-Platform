import type { Transition } from 'motion/react'

import type { Localized } from '@/lib/i18n/types'
import type { BarFrame } from '@/lib/labs/claim-checker/types'
import { LAB_TEXT } from '@/lib/labs/constants'

/** The line both scores have to reach for the goal. */
export const PASS = 0.9

/** In hundredths. The settings do not change it. */
export const THRESHOLD = { min: 50, max: 99, start: 70 } as const

/** No id in the settings can have a space, so this one is always free. */
export const OLD_ANSWER = 'old answer'

/** The thread that finds no note: how far it goes and how deep it falls. */
export const LOOSE = { reach: 0.5, longest: 36, drop: 16 } as const

/** What is left on each side of a thread that did not hold. */
export const SNAP = { claim: 0.4, note: 0.26 } as const

/** The bar of one score, for a phone and for a wide lab. */
export const BAR_FRAMES = {
  narrow: { width: 310, barHeight: 34, fontSize: '1.0625rem', inset: 21 },
  wide: { width: 464, barHeight: 38, fontSize: '0.875rem', inset: 26 },
} satisfies Record<string, BarFrame>

/** How far the lines of the threshold and the goal stick out of a bar. */
export const OVERHANG = 5

/** From a line to the middle of a number it does not touch. */
export const NUMBER_ROOM = 9.5

export const THREAD_SECONDS = 0.3

export const THREAD_TRANSITION: Transition = {
  duration: THREAD_SECONDS,
  ease: 'easeOut',
}

/** A thread that is no longer there. */
export const LEAVE_TRANSITION: Transition = { duration: 0.2 }

/** Out to the note, and back. */
export const SNAP_TRANSITION: Transition = {
  duration: 0.7,
  times: [0, 0.45, 1],
  ease: 'easeInOut',
}

export const BAR_TRANSITION: Transition = { duration: 0.35, ease: 'easeOut' }

/** How the number of a claim looks. All look the same until they are checked. */
export const DOT_LOOKS = {
  unchecked: 'border-foreground/60 bg-card text-foreground',
  supported: 'border-signal bg-signal text-background',
  contradicted: 'border-2 border-destructive bg-card text-destructive',
  'not-found': 'border-dashed border-foreground/80 bg-card text-foreground',
  removed: 'border-foreground/30 bg-card text-muted-foreground line-through',
} as const

export const THREAD_COLORS = {
  supported: 'stroke-signal',
  contradicted: 'stroke-destructive',
  loose: 'stroke-foreground/80',
  /** Dotted, and not the color of a note that supports. */
  waiting: 'stroke-foreground/70 [stroke-dasharray:0.1_6]',
  snapped: 'stroke-foreground/60',
} as const

/**
 * How a note looks, by what the claim on screen has to do with it. The outline
 * tells the chosen one in a contrast theme, which drops its fill.
 */
export const NOTE_LOOKS = {
  plain: 'border-foreground/50',
  /** Any of them can be the answer now. */
  open: 'border-signal',
  picked:
    'border-signal bg-signal/10 outline-signal not-focus-visible:outline-1',
  hinted: 'border-dashed border-signal',
  supported: 'border-signal bg-signal/8',
  contradicted: 'border-destructive bg-destructive/5',
} as const

/** The answers to a claim, in the order of their buttons. */
export const VERDICTS = ['supported', 'contradicted', 'not-found'] as const

export const CLAIM_CHECKER_TEXT = {
  title: { es: '¿Quién lo dijo?', en: 'Who said so?' },
  task: {
    es: 'Para cada afirmación, busque la nota que la respalda o la contradice.',
    en: 'For each claim, find the note that supports it or contradicts it.',
  },
  taskScores: {
    es: 'Decida qué queda en la respuesta y mire cómo cambian los dos puntajes.',
    en: 'Decide what stays in the answer and watch both scores change.',
  },

  taskOutdated: {
    es: 'Una edición vieja tomó el lugar de la nota {letter}, y la respuesta la repite. Mire los puntajes.',
    en: 'An old edition took the place of note {letter}, and the answer repeats it. Look at the scores.',
  },

  request: { es: 'Solicitud al modelo:', en: 'Request to the model:' },
  claims: {
    es: 'Las afirmaciones de la respuesta',
    en: 'The claims in the answer',
  },
  answer: { es: 'La respuesta', en: 'The answer' },
  notes: { es: 'Las notas', en: 'The notes' },
  claim: { es: 'Afirmación {n}', en: 'Claim {n}' },
  note: { es: 'Nota {letter}', en: 'Note {letter}' },

  countChecked: {
    es: 'Afirmación {n} de {total}, revisadas: {done}',
    en: 'Claim {n} of {total}, checked: {done}',
  },
  countOnly: { es: 'Afirmación {n} de {total}', en: 'Claim {n} of {total}' },
  back: { es: 'Ver la afirmación anterior', en: 'See the previous claim' },
  forward: { es: 'Ver la afirmación siguiente', en: 'See the next claim' },

  ask: { es: '¿Qué dicen las notas?', en: 'What do the notes say?' },
  askSupported: {
    es: '¿Qué nota la respalda?',
    en: 'Which note supports it?',
  },
  askContradicted: {
    es: '¿Qué nota la contradice?',
    en: 'Which note contradicts it?',
  },
  askNote: {
    es: '¿Qué dice la nota {letter}?',
    en: 'What does note {letter} say?',
  },
  /**
   * After a wrong answer. On a phone the reading is below the notes, so this
   * line has the hint in a few words, short enough for one line at 375px.
   */
  missNote: {
    es: 'No coincide. Relea la nota {letter}.',
    en: 'Not a match. Reread note {letter}.',
  },
  missFact: {
    es: 'No coincide. Compare el dato.',
    en: 'Not a match. Check the details.',
  },
  missSentence: {
    es: 'No coincide. Busque la frase.',
    en: 'Not a match. Find the sentence.',
  },
  missNothing: {
    es: 'No coincide. ¿Será que falta?',
    en: 'Not a match. Is it missing?',
  },
  supported: { es: 'La respaldan', en: 'They support it' },
  contradicted: { es: 'La contradicen', en: 'They contradict it' },
  'not-found': { es: 'No dicen nada', en: 'They say nothing' },

  isSupported: {
    es: 'La respalda la nota {letter}.',
    en: 'Note {letter} supports it.',
  },
  isContradicted: {
    es: 'La contradice la nota {letter}.',
    en: 'Note {letter} contradicts it.',
  },
  isNotFound: { es: 'Ninguna nota lo dice.', en: 'No note says so.' },
  isOffTopic: {
    es: 'Cierta, y nadie preguntó por eso.',
    en: 'True, and nobody asked about it.',
  },
  isCorrected: {
    es: 'Corregida con la nota {letter}.',
    en: 'Corrected with note {letter}.',
  },
  isRemoved: {
    es: 'Ya no está en la respuesta.',
    en: 'No longer in the answer.',
  },
  isOutdated: {
    es: 'La respalda la nota {letter}, que ya no rige.',
    en: 'Supported by note {letter}, which is out of date.',
  },
  outOfDate: { es: 'Ya no rige', en: 'Out of date' },

  /** One or two words beside each claim. */
  stateUnchecked: { es: 'Sin revisar', en: 'Not checked' },
  stateSupported: { es: 'Con respaldo', en: 'Supported' },
  stateContradicted: { es: 'Contradicha', en: 'Contradicted' },
  stateNotFound: { es: 'Sin nota', en: 'No note' },
  stateOffTopic: {
    es: 'Con respaldo, fuera de tema',
    en: 'Supported, off topic',
  },
  stateCorrected: { es: 'Corregida', en: 'Corrected' },
  stateRemoved: { es: 'Quitada', en: 'Removed' },

  next: { es: 'Revisar otra afirmación', en: 'Check another claim' },
  openScores: { es: 'Ver los puntajes', en: 'See the scores' },
  restart: LAB_TEXT.restart,
  changeSource: { es: 'Cambiar la fuente', en: 'Change the source' },
  restoreSource: {
    es: 'Volver a la fuente vigente',
    en: 'Back to the current source',
  },

  edit: {
    es: 'Qué hacer con la afirmación {n}',
    en: 'What to do with claim {n}',
  },
  keep: { es: 'Dejar', en: 'Keep' },
  correct: { es: 'Corregir', en: 'Correct' },
  remove: { es: 'Quitar', en: 'Remove' },

  grounding: { es: 'Fundamento', en: 'Grounding' },
  relevance: { es: 'Relevancia', en: 'Relevance' },
  passes: { es: 'pasa', en: 'passes' },
  below: { es: 'bajo el umbral', en: 'below the threshold' },
  noScore: { es: 'sin puntaje', en: 'no score' },
  threshold: { es: 'Umbral', en: 'Threshold' },
  goalMark: { es: 'Reto: {n}', en: 'Challenge: {n}' },
  sent: { es: 'La respuesta se envía', en: 'The answer is sent' },
  notSent: { es: 'La respuesta no se envía', en: 'The answer is not sent' },

  goal: { es: 'Revise las {n} afirmaciones.', en: 'Check the {n} claims.' },
  goalScores: {
    es: 'Consiga {n} o más en los dos puntajes.',
    en: 'Get {n} or more on both scores.',
  },
  hintScores: {
    es: 'Los puntajes aparecen después de revisar las {n} afirmaciones.',
    en: 'The scores appear after you check the {n} claims.',
  },
  metScores: {
    es: 'Los dos puntajes suben cuando solo queda lo que tiene respaldo y contesta la pregunta. Falta una prueba: cambie la fuente.',
    en: 'Both scores go up when you keep only what has support and answers the question. One more test: change the source.',
  },

  before: {
    es: 'Las {n} afirmaciones suenan igual de seguras. Elija una y busque su nota.',
    en: 'All {n} claims sound equally confident. Choose one and look for its note.',
  },
  progress: {
    es: 'Revisadas: {done} de {total}. Busque en las notas lo que dice la afirmación {n}.',
    en: 'Checked: {done} of {total}. Look in the notes for what claim {n} says.',
  },
  needsSupport: {
    es: 'Falta decir qué nota la respalda.',
    en: 'Now say which note supports it.',
  },
  needsContradiction: {
    es: 'Falta decir qué nota la contradice.',
    en: 'Now say which note contradicts it.',
  },
  needsVerdict: {
    es: 'Falta decir si la nota {letter} la respalda o la contradice.',
    en: 'Now say whether note {letter} supports it or contradicts it.',
  },
  readAgain: {
    es: 'Lea otra vez la nota {letter} y compare el dato exacto.',
    en: 'Read note {letter} again and check the exact details.',
  },
  sameNote: {
    es: 'La nota {letter} sí habla de eso. Compare el dato exacto.',
    en: 'Note {letter} does talk about that. Check the exact details.',
  },
  search: {
    es: 'Busque en las notas la frase que lo dice.',
    en: 'Look in the notes for the sentence that says so.',
  },
  missing: {
    es: 'Ninguna nota dice eso. ¿Alguna lo contradice, o simplemente falta?',
    en: 'No note says that. Does one contradict it, or is it just missing?',
  },

  scores: {
    es: 'Fundamento {g} y relevancia {r}. Con un umbral de {t}, la respuesta {sent}.',
    en: 'Grounding {g} and relevance {r}. With a threshold of {t}, the answer {sent}.',
  },
  isSent: { es: 'se envía', en: 'is sent' },
  isNotSent: { es: 'no se envía', en: 'is not sent' },
  nothingLeft: {
    es: 'No queda ninguna afirmación, así que no hay nada que medir ni que enviar.',
    en: 'No claim is left, so there is nothing to measure or send.',
  },
  countsInBoth: {
    es: 'La afirmación {n} suma en los dos puntajes.',
    en: 'Claim {n} counts toward both scores.',
  },
  lowersContradicted: {
    es: 'La afirmación {n} baja el fundamento: la nota {letter} la contradice.',
    en: 'Claim {n} lowers grounding: note {letter} contradicts it.',
  },
  lowersNotFound: {
    es: 'La afirmación {n} baja el fundamento: ninguna nota la respalda.',
    en: 'Claim {n} lowers grounding: no note supports it.',
  },
  lowersOffTopic: {
    es: 'La afirmación {n} es cierta y baja la relevancia: nadie preguntó por eso.',
    en: 'Claim {n} is true and lowers relevance: nobody asked about that.',
  },
  corrected: {
    es: 'La afirmación {n}, corregida, ya suma en el fundamento.',
    en: 'Claim {n}, corrected, now counts toward grounding.',
  },

  picture: {
    es: 'Hilos entre las afirmaciones de la respuesta y las notas. {parts}',
    en: 'Threads between the claims in the answer and the notes. {parts}',
  },
  pictureSupported: {
    es: 'Afirmación {n}: un hilo entero hasta la nota {letter}, que la respalda.',
    en: 'Claim {n}: a whole thread to note {letter}, which supports it.',
  },
  pictureContradicted: {
    es: 'Afirmación {n}: un hilo con una cruz hasta la nota {letter}, que la contradice.',
    en: 'Claim {n}: a thread with a cross to note {letter}, which contradicts it.',
  },
  pictureLoose: {
    es: 'Afirmación {n}: un hilo suelto, porque ninguna nota lo dice.',
    en: 'Claim {n}: a loose thread, because no note says so.',
  },
  pictureSnapped: {
    es: 'Afirmación {n}: el hilo hasta la nota {letter} se rompió.',
    en: 'Claim {n}: the thread to note {letter} broke.',
  },
  pictureWaiting: {
    es: 'Afirmación {n}: un hilo punteado, porque usted no ha terminado de revisarla.',
    en: 'Claim {n}: a dotted thread, because you have not finished checking it.',
  },
  pictureNone: {
    es: 'Afirmaciones sin hilo: {list}.',
    en: 'Claims with no thread: {list}.',
  },
  pictureScore: {
    es: '{score}: {value}. Afirmaciones que cuentan: {on}. Afirmaciones que no cuentan: {off}.',
    en: '{score}: {value}. Claims counted: {on}. Claims not counted: {off}.',
  },
  pictureMarks: {
    es: 'Líneas del umbral en {t} y del reto en {goal}.',
    en: 'Lines for the threshold at {t} and the challenge at {goal}.',
  },
  none: { es: 'ninguna', en: 'none' },

  simulated: {
    es: 'Las notas y la respuesta son\u00a0inventadas.',
    en: 'The notes and the answer are\u00a0invented.',
  },
  simulatedScores: {
    es: 'En este laboratorio, los puntajes cuentan afirmaciones y comparten un umbral. La verificación de fundamento contextual de Amazon Bedrock los calcula con un modelo y tiene un umbral para cada uno. Además, puede dar por relevante una respuesta con una frase de más.',
    en: 'In this lab, the scores count claims and share one threshold. The contextual grounding check in Amazon Bedrock works them out with a model and has a threshold for each one. It may also treat an answer with an extra sentence as relevant.',
  },
} satisfies Record<string, Localized>
