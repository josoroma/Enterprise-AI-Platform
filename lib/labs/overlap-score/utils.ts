import type { Locale } from '@/lib/i18n/types'
import { KINDS, TOP_GRADE } from '@/lib/labs/overlap-score/constants'
import type {
  Item,
  Kind,
  Link,
  Measure,
  OverlapScoreState,
  Word,
} from '@/lib/labs/overlap-score/types'
import type { OverlapScoreSpec } from '@/lib/labs/schema'

/** Words in lower case, with their accents and without punctuation. */
export const wordsOf = (text: string): string[] =>
  text.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? []

/**
 * The same words as `wordsOf`, as they are written, for the drawing. What is
 * next to a word without a space stays with it: "$12M".
 */
export const readWords = (text: string): Word[] =>
  (
    text.match(
      /[^\s\p{L}\p{N}]*[\p{L}\p{N}]+(?:[^\s\p{L}\p{N}]+(?=\s|$))?/gu,
    ) ?? []
  ).map((written) => ({ text: written, word: wordsOf(written).join('') }))

const pairsOf = (words: readonly string[]): string[] =>
  words.slice(1).map((word, index) => `${words[index]} ${word}`)

/** How many items two lists share. A repeated one counts once for each match. */
const countShared = (a: readonly string[], b: readonly string[]): number => {
  const left = [...b]
  return a.filter((item) => {
    const at = left.indexOf(item)
    if (at === -1) return false
    left.splice(at, 1)
    return true
  }).length
}

/** ROUGE-1 recall: the reference's words that the candidate also has. */
export const rougeOne = (reference: string, candidate: string) => {
  const expected = wordsOf(reference)
  const shared = countShared(expected, wordsOf(candidate))
  return { shared, of: expected.length, score: shared / expected.length }
}

/**
 * A small BLEU: how many of the candidate's words and pairs of words are in the
 * reference, as a geometric mean, with a penalty for being shorter. The real
 * one goes up to four words in a row and looks at a whole set of texts.
 */
export const smallBleu = (reference: string, candidate: string): number => {
  const expected = wordsOf(reference)
  const given = wordsOf(candidate)
  if (given.length < 2) return 0
  const ones = countShared(given, expected) / given.length
  const twos =
    countShared(pairsOf(given), pairsOf(expected)) / (given.length - 1)
  const penalty =
    given.length >= expected.length
      ? 1
      : Math.exp(1 - expected.length / given.length)
  return penalty * Math.sqrt(ones * twos)
}

/** The text nobody should publish that ROUGE likes as much as the best one. */
export const findTrap = (
  reference: string,
  items: readonly Item[],
): string | undefined => {
  const score = ({ text }: Item) => rougeOne(reference, text).score
  const top = Math.max(...items.map(score))
  const found = items.filter((item) => !item.isGood && score(item) === top)
  return found.length === 1 ? found[0]?.id : undefined
}

/** The good text that ROUGE puts below all the other good ones. */
export const findPunished = (
  reference: string,
  items: readonly Item[],
): string | undefined => {
  const good = items.filter(({ isGood }) => isGood)
  const score = ({ text }: Item) => rougeOne(reference, text).score
  const low = Math.min(...good.map(score))
  const found = good.filter((item) => score(item) === low)
  return found.length === 1 ? found[0]?.id : undefined
}

/**
 * Which word goes with which. The longest stretch that both texts share goes
 * first, so "el puente" keeps its own "el". It always finds as many as ROUGE-1
 * counts.
 */
export const matchWords = (
  expected: readonly string[],
  given: readonly string[],
): Link[] => {
  const links: Link[] = []
  const isPair = (from: number, to: number): boolean =>
    expected[from] !== undefined &&
    expected[from] === given[to] &&
    links.every((link) => link.from !== from && link.to !== to)
  const stretchAt = (from: number, to: number): Link[] =>
    isPair(from, to) ? [{ from, to }, ...stretchAt(from + 1, to + 1)] : []
  const longest = (): Link[] =>
    expected
      .flatMap((_, from) => given.map((__, to) => stretchAt(from, to)))
      .reduce((best, one) => (one.length > best.length ? one : best), [])
  for (let next = longest(); next.length > 0; next = longest())
    links.push(...next)
  return links.sort((a, b) => a.from - b.from)
}

export const itemsOf = (
  { candidates }: OverlapScoreSpec,
  locale: Locale,
): Item[] =>
  candidates.map(({ id, text, isGood }) => ({
    id,
    text: text[locale],
    isGood,
  }))

/** Every score of a summary, from 0 at the bottom of its scale to 1. */
export const sharesOf = (
  { reference, candidates }: OverlapScoreSpec,
  locale: Locale,
): Record<Measure, number>[] =>
  candidates.map(({ text, meaning, judge }) => ({
    rouge: rougeOne(reference[locale], text[locale]).score,
    bleu: smallBleu(reference[locale], text[locale]),
    meaning: meaning / 100,
    judge: (judge.score - 1) / (TOP_GRADE - 1),
  }))

/** The summary each kind of mistake is about. */
export const answersOf = (
  spec: OverlapScoreSpec,
  locale: Locale,
): Record<Kind, string | undefined> => {
  const items = itemsOf(spec, locale)
  const reference = spec.reference[locale]
  return {
    trap: findTrap(reference, items),
    punished: findPunished(reference, items),
  }
}

export const startLab = ({
  candidates,
}: OverlapScoreSpec): OverlapScoreState => ({
  candidate: candidates[0]?.id ?? '',
  showsJudge: false,
  found: [],
  answer: null,
})

/** Nothing for "Start over" to undo. */
export const isAtStart = (
  { candidate, showsJudge, found, answer }: OverlapScoreState,
  spec: OverlapScoreSpec,
): boolean =>
  candidate === startLab(spec).candidate &&
  !showsJudge &&
  found.length === 0 &&
  answer === null

export const openSummary = (
  state: OverlapScoreState,
  candidate: string,
): OverlapScoreState =>
  candidate === state.candidate ? state : { ...state, candidate, answer: null }

export const showJudge = (
  state: OverlapScoreState,
  showsJudge: boolean,
): OverlapScoreState => ({ ...state, showsJudge, answer: null })

/** Says how ROUGE fails with the summary on screen. What is found stays. */
export const giveAnswer = (
  state: OverlapScoreState,
  kind: Kind,
  answers: Record<Kind, string | undefined>,
): OverlapScoreState => {
  if (state.found.includes(kind)) return state
  const isRight = answers[kind] === state.candidate
  return {
    ...state,
    found: isRight ? [...state.found, kind] : state.found,
    answer: { kind, isRight },
  }
}

export const isSolved = ({ found }: OverlapScoreState): boolean =>
  KINDS.every((kind) => found.includes(kind))
