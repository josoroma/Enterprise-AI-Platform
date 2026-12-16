import type { Transition } from 'motion/react'

import type { Localized } from '@/lib/i18n/types'
import type { BoardFrame, LadderFrame } from '@/lib/labs/overlap-score/types'

/** The first two count words. The last two are invented, and start hidden. */
export const MEASURES = ['rouge', 'bleu', 'meaning', 'judge'] as const

export const HIDDEN_MEASURES = ['meaning', 'judge'] as const

/** A bad text with the top score, and a good one with a low score. */
export const KINDS = ['trap', 'punished'] as const

/** The judge goes from 1 to this. */
export const TOP_GRADE = 5

/** 12px or close to it on the narrowest phones. */
export const FONT_SIZE = 14.5

/**
 * Two columns of words, one for each row. The wide lab puts the board beside
 * it, so it is as wide there as on a phone.
 */
export const LADDER: LadderFrame = {
  width: 310,
  inset: 1,
  fontSize: FONT_SIZE,
  /** Of the monospaced font, at that size. */
  column: 0.6 * FONT_SIZE,
  padding: 7,
  pitch: 21,
  tileHeight: 18,
  top: 27,
  headBaseline: 15,
  maxGutter: 112,
  minGutter: 36,
  /** The count goes under the reference, like a sum. */
  sumRows: 3,
  sumWidth: 106,
}

export const BOARDS = {
  narrow: {
    width: 310,
    height: 236,
    centers: [38, 112, 196, 276],
    axisTop: 58,
    axisBottom: 172,
    radius: 10.5,
    headBaseline: 15,
    valueBaseline: 36,
    bracket: 194,
    groupBaseline: 213,
    sourceBaseline: 230,
  },
  wide: {
    width: 310,
    height: 320,
    centers: [38, 112, 196, 276],
    axisTop: 58,
    axisBottom: 256,
    radius: 10.5,
    headBaseline: 15,
    valueBaseline: 36,
    bracket: 278,
    groupBaseline: 297,
    sourceBaseline: 314,
  },
} satisfies Record<string, BoardFrame>

/** From one thread to the next, so the eye can follow the count. */
export const THREAD_STEP_SECONDS = 0.08

export const THREAD_TRANSITION: Transition = { duration: 0.2, ease: 'easeOut' }

/** A line runs to the next score, its dot lands there, and the next one goes. */
export const REACH_SECONDS = 0.45

export const LAND_SECONDS = 0.15

export const LEAVE_TRANSITION: Transition = { duration: 0.15 }

/** The summary on screen is the thick line and the solid dot, whatever it is. */
export const TONES = {
  plain: {
    line: 'stroke-foreground/25',
    solid: 'fill-foreground stroke-foreground',
    hollow: 'fill-card stroke-foreground/60',
    number: 'fill-foreground',
  },
  open: {
    line: 'stroke-signal',
    solid: 'fill-signal stroke-signal',
    hollow: 'fill-card stroke-signal',
    number: 'fill-signal',
  },
  trap: {
    line: 'stroke-destructive',
    solid: 'fill-destructive stroke-destructive',
    hollow: 'fill-card stroke-destructive',
    number: 'fill-destructive',
  },
  punished: {
    line: 'stroke-success',
    solid: 'fill-success stroke-success',
    hollow: 'fill-card stroke-success',
    number: 'fill-success',
  },
} as const

export const TILE_LOOKS = {
  shared: 'fill-signal/12 stroke-signal',
  alone: 'fill-card stroke-foreground/50 [stroke-dasharray:3_3]',
  wrong: 'fill-destructive/10 stroke-destructive',
} as const

/** In running text, U+2060 keeps "ROUGE-1" on one line. */
export const OVERLAP_SCORE_TEXT = {
  title: { es: 'Las mismas palabras', en: 'The same words' },
  task: {
    es: 'Compare los puntajes y encuentre el resumen que engaña a ROUGE y el que ROUGE castiga sin razón.',
    en: 'Compare the scores and find the summary that fools ROUGE and the one ROUGE punishes for no reason.',
  },
  reference: { es: 'Referencia', en: 'Reference' },
  summaries: { es: 'Resúmenes', en: 'Summaries' },
  summary: { es: 'Resumen {number}', en: 'Summary {number}' },
  ladderNote: {
    es: 'ROUGE-\u20601 solo cuenta palabras iguales.',
    en: 'ROUGE-\u20601 only counts matching words.',
  },
  boardNote: {
    es: 'Cada número es un resumen. Cuanto más arriba está, mejor es su puntaje.',
    en: 'Each number is a summary. The higher it is, the better its score.',
  },
  sum: { es: '{shared} de {of}', en: '{shared} of {of}' },
  rouge: { es: 'ROUGE-1', en: 'ROUGE-1' },
  bleu: { es: 'BLEU', en: 'BLEU' },
  meaning: { es: 'Significado', en: 'Meaning' },
  judge: { es: 'Juez', en: 'Judge' },
  /** What each pair of scores looks at, and where they come from. */
  words: { es: 'Cuentan palabras', en: 'Count words' },
  calculated: { es: 'puntajes calculados', en: 'calculated scores' },
  sense: { es: 'Miran el significado', en: 'Look at meaning' },
  invented: { es: 'puntajes inventados', en: 'invented scores' },
  showJudge: {
    es: 'Mostrar significado y juez',
    en: 'Show meaning and judge',
  },
  ladder: {
    es: 'Palabras en la referencia y en el resumen {number} ({shared}): {both}. Solo en la referencia: {onlyReference}. Solo en el resumen {number}: {onlySummary}.',
    en: 'Words in the reference and in summary {number} ({shared}): {both}. Only in the reference: {onlyReference}. Only in summary {number}: {onlySummary}.',
  },
  none: { es: 'ninguna', en: 'none' },
  board: {
    es: 'Abierto: resumen {number}. Resúmenes ordenados del puntaje más alto al más bajo. {measures}.',
    en: 'Open: summary {number}. Summaries ordered from the highest score to the lowest. {measures}.',
  },
  boardItem: { es: 'el {number} con {value}', en: '{number} with {value}' },
  boardInvented: { es: '{measure} (inventado)', en: '{measure} (invented)' },
  boardHidden: { es: 'oculto', en: 'hidden' },
  ask: {
    es: 'Si ROUGE se equivoca con el resumen\u00a0{number}, diga cómo:',
    en: 'If ROUGE gets summary {number} wrong, say\u00a0how:',
  },
  askDone: {
    es: 'ROUGE se equivoca con estos dos:',
    en: 'ROUGE gets these two wrong:',
  },
  trap: { es: 'Premia uno malo', en: 'It rewards a bad one' },
  punished: { es: 'Castiga uno bueno', en: 'It punishes a good one' },
  /** The same answer with its number, which never goes alone on a line. */
  trapFound: {
    es: 'Premia uno malo:\u00a0el\u00a0{number}',
    en: 'It rewards a bad\u00a0one:\u00a0{number}',
  },
  punishedFound: {
    es: 'Castiga uno bueno:\u00a0el\u00a0{number}',
    en: 'It punishes a good\u00a0one:\u00a0{number}',
  },
  count: {
    es: 'El resumen {number} tiene {shared} de las {of} palabras de la referencia: ROUGE-\u20601 da {rouge}.',
    en: 'Summary {number} has {shared} of the reference’s {of} words: ROUGE-\u20601 gives {rouge}.',
  },
  verdict: {
    es: 'El juez le pone {grade} de {top}. {reason}',
    en: 'The judge gives it {grade} out of {top}. {reason}',
  },
  /** For "it rewards a bad one", on a good one and on one with a low score. */
  trapIsGood: {
    es: 'El resumen {number} es correcto. Busque uno que usted no publicaría y que ROUGE ponga arriba.',
    en: 'Summary {number} is correct. Look for one you wouldn’t publish that ROUGE puts at the top.',
  },
  trapIsLow: {
    es: 'El resumen {number} no está para publicarse, y ROUGE también lo pone por debajo de otros: le da {rouge}. Busque uno malo que ROUGE ponga arriba.',
    en: 'Summary {number} isn’t fit to publish, and ROUGE also scores it below others: {rouge}. Look for a bad one that ROUGE puts at the top.',
  },
  /** For "it punishes a good one", on a bad one and on one with a high score. */
  punishedIsBad: {
    es: 'El resumen {number} no está para publicarse, así que no merece un puntaje alto. Busque uno correcto que ROUGE ponga abajo.',
    en: 'Summary {number} isn’t fit to publish, so it doesn’t deserve a high score. Look for a correct one that ROUGE puts near the bottom.',
  },
  punishedIsHigh: {
    es: 'El resumen {number} es correcto, y ROUGE le da {rouge}, más que a otro resumen correcto. Busque ese otro.',
    en: 'Summary {number} is correct, and ROUGE gives it {rouge}, more than another correct one. Look for that one.',
  },
  goal: {
    es: 'Encuentre los dos resúmenes en los que ROUGE se equivoca. Encontrados: {done} de {total}.',
    en: 'Find the two summaries ROUGE gets wrong. Found: {done} of {total}.',
  },
  simulated: {
    es: 'ROUGE-\u20601 se calcula de verdad. Aquí, BLEU es una versión simplificada que cuenta palabras y pares de palabras. Los resúmenes, el puntaje de significado y el del juez son inventados.',
    en: 'ROUGE-\u20601 is really calculated. BLEU here is a simplified version that counts words and pairs of words. The summaries and the meaning and judge scores are invented.',
  },
} satisfies Record<string, Localized>
