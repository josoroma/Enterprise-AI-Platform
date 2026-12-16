import {
  BATCH,
  PLAIN_TEMPERATURE,
  ROUNDS,
  SPARE_TOKENS,
  START_TEMPERATURE,
  VARIED,
} from '@/lib/labs/next-token/constants'
import type {
  Asked,
  DialId,
  Dials,
  NextTokenState,
  NextTokenText,
} from '@/lib/labs/next-token/types'
import type { Locale } from '@/lib/i18n/types'
import type { NextTokenSpec } from '@/lib/labs/schema'
import { seeded } from '@/lib/random/utils'

/**
 * The chance of each word, 0 for the ones a dial removes. Temperature first,
 * then Top K, then Top P, and what stays is shared out again to make 1.
 */
export const chancesOf = (
  scores: readonly number[],
  { temperature, topP, topK }: Dials,
): number[] => {
  const top = Math.max(...scores)
  const first = scores.indexOf(top)
  // Dividing by a tiny temperature only lets the top word through.
  const weights = scores.map((score, index) =>
    temperature < 0.01
      ? Number(index === first)
      : Math.exp((score - top) / temperature),
  )
  const sum = weights.reduce((total, weight) => total + weight, 0)
  const ranked = weights
    .map((weight, index) => ({ index, chance: weight / sum }))
    .sort((a, b) => b.chance - a.chance || a.index - b.index)
  // The word that crosses the Top P line stays, and at 1 every word does: the
  // likeliest can round to 1 and leave the others past the line.
  const kept = ranked.filter(
    (_, rank) =>
      rank < topK &&
      (topP >= 1 ||
        ranked.slice(0, rank).reduce((part, { chance }) => part + chance, 0) <
          topP - 1e-9),
  )
  const left = kept.reduce((part, { chance }) => part + chance, 0)
  return scores.map((_, index) => {
    const word = kept.find((item) => item.index === index)
    return word ? word.chance / left : 0
  })
}

/** Draw number `turn` always uses the same random number, whatever the dials. */
export const drawNumbers = (from: number, count: number): number[] => {
  const next = seeded('next-token')
  return Array.from({ length: from + count }, () => next()).slice(from)
}

/** The word whose part of the line from 0 to 1 holds the number. */
export const wordAt = (chances: readonly number[], number: number): number => {
  let passed = 0
  const at = chances.findIndex((chance) => {
    passed += chance
    return number < passed
  })
  // Rounding can leave the sum a hair under 1.
  return at === -1 ? chances.findLastIndex((chance) => chance > 0) : at
}

export const drawWords = (
  chances: readonly number[],
  from: number,
  count: number,
): number[] => drawNumbers(from, count).map((number) => wordAt(chances, number))

export const countDifferent = (draws: readonly number[]): number =>
  new Set(draws).size

export const scoresOf = ({ words }: Pick<NextTokenText, 'words'>): number[] =>
  words.map(({ score }) => score)

/** Whether twenty answers do what the text needs. */
export const meetsAim = (
  text: Pick<NextTokenText, 'words' | 'aim'>,
  dials: Dials,
  round: number,
): boolean => {
  const draws = drawWords(
    chancesOf(scoresOf(text), dials),
    round * BATCH,
    BATCH,
  )
  const different = countDifferent(draws)
  return text.aim === 'varied' ? different >= VARIED : different === 1
}

/** The one place where the whole numbers of the sliders become tenths. */
export const dialsAt = ({ temperature, topP, topK }: Dials): Dials => ({
  temperature: temperature / 10,
  topP: topP / 10,
  topK,
})

/** Every token of an answer, with the space that comes before it. */
export const piecesOf = (
  { words, rest }: NextTokenText,
  locale: Locale,
): string[] => [words[0]?.text[locale] ?? '', ...(rest?.[locale] ?? [])]

const lengthsOf = ({ texts }: NextTokenSpec, locale: Locale): number[] =>
  texts.map((text) => piecesOf(text, locale).length)

/** The limit that lets the first answer finish with nothing left over. */
export const rightLimit = (spec: NextTokenSpec, locale: Locale): number =>
  lengthsOf(spec, locale)[0] ?? 1

export const highestLimit = (spec: NextTokenSpec, locale: Locale): number =>
  Math.max(...lengthsOf(spec, locale)) + SPARE_TOKENS

const NOTHING_ASKED: Asked = { round: 0, count: 0, from: 0 }

export const askedOf = ({ asked, textId }: NextTokenState): Asked =>
  asked[textId] ?? NOTHING_ASKED

export const startLab = (
  spec: NextTokenSpec,
  locale: Locale,
): NextTokenState => {
  const limit = Math.ceil(rightLimit(spec, locale) / 2)
  return {
    textId: spec.texts[0]?.id ?? '',
    places: {
      temperature:
        10 * (spec.mode === 'odds' ? START_TEMPERATURE : PLAIN_TEMPERATURE),
      topP: 10,
      topK: Math.max(...spec.texts.map(({ words }) => words.length)),
    },
    asked: {},
    isFalling: false,
    limit,
    lastLimit: limit,
    isWrong: false,
    met: [],
  }
}

/** One more answer, or twenty new ones. A full round gives way to the next. */
export const ask = (
  state: NextTokenState,
  count: 1 | typeof BATCH,
): NextTokenState => {
  const { round, count: before } = askedOf(state)
  const isNext = before > 0 && before + count > BATCH
  const from = isNext ? 0 : before
  return {
    ...state,
    isFalling: true,
    asked: {
      ...state.asked,
      [state.textId]: {
        round: isNext ? (round + 1) % ROUNDS : round,
        count: from + count,
        from,
      },
    },
  }
}

export const moveDial = (
  state: NextTokenState,
  dial: DialId,
  place: number,
): NextTokenState => ({
  ...state,
  isFalling: false,
  places: { ...state.places, [dial]: place },
})

export const chooseText = (
  state: NextTokenState,
  textId: string,
): NextTokenState => ({ ...state, textId, isFalling: false })

/** Counts the aim of the text on screen, once the dials have been at rest. */
export const settleAim = (
  state: NextTokenState,
  { texts }: NextTokenSpec,
): NextTokenState => {
  const { textId, places, met } = state
  const { round, count } = askedOf(state)
  const text = texts.find(({ id }) => id === textId)
  const isMet =
    text?.aim !== undefined &&
    !met.includes(textId) &&
    count === BATCH &&
    meetsAim(text, dialsAt(places), round)
  return isMet ? { ...state, met: [...met, textId] } : state
}

export const moveLimit = (
  state: NextTokenState,
  limit: number,
): NextTokenState => ({
  ...state,
  limit,
  lastLimit: state.limit,
  isWrong: false,
})

export const answerLimit = (
  state: NextTokenState,
  spec: NextTokenSpec,
  locale: Locale,
): NextTokenState => {
  const isRight = state.limit === rightLimit(spec, locale)
  return {
    ...state,
    isWrong: !isRight,
    met: isRight ? spec.texts.slice(0, 1).map(({ id }) => id) : state.met,
  }
}

/** A challenge has an end: every aim, or the one limit that was asked for. */
export const isSolved = (
  { met }: NextTokenState,
  { mode, texts }: NextTokenSpec,
): boolean =>
  mode === 'length'
    ? met.length > 0
    : texts.every(({ id, aim }) => aim === undefined || met.includes(id))
