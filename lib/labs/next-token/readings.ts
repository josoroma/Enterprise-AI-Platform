import {
  formatList,
  formatNumber,
  formatPercent,
  quote,
} from '@/lib/format/utils'
import type { Locale, Localized } from '@/lib/i18n/types'
import { fillText } from '@/lib/i18n/utils'
import {
  NEXT_TOKEN_TEXT,
  START_TEMPERATURE,
} from '@/lib/labs/next-token/constants'
import type {
  Dials,
  NextTokenState,
  NextTokenText,
  NextTokenView,
  StepLabel,
} from '@/lib/labs/next-token/types'
import {
  chancesOf,
  countDifferent,
  dialsAt,
  isSolved,
  piecesOf,
  scoresOf,
} from '@/lib/labs/next-token/utils'
import type { NextTokenSpec } from '@/lib/labs/schema'

const say = NEXT_TOKEN_TEXT

/** A chance in whole percent. 0% and 100% are only for what is certain. */
export const nameChance = (chance: number, locale: Locale): string => {
  if (chance > 0 && chance < 0.005) return say.under[locale]
  if (chance < 1 && chance >= 0.995) return say.over[locale]
  return formatPercent(chance)
}

const nameWord = (
  { words }: NextTokenText,
  index: number,
  locale: Locale,
): string => quote(words[index]?.text[locale] ?? '', locale)

const countOf = (draws: readonly number[], word: number): number =>
  draws.filter((draw) => draw === word).length

export const labelSteps = (
  { words }: NextTokenText,
  chances: readonly number[],
  draws: readonly number[],
  locale: Locale,
): StepLabel[] =>
  words.map(({ text }, index) => {
    const chance = chances[index] ?? 0
    return {
      word: text[locale],
      chance: chance === 0 ? say.removed[locale] : nameChance(chance, locale),
      isRemoved: chance === 0,
      count:
        draws.length === 0
          ? null
          : fillText(say.countOf[locale], {
              count: formatNumber(countOf(draws, index), locale),
              total: formatNumber(draws.length, locale),
            }),
    }
  })

export const describeStairs = (
  labels: readonly StepLabel[],
  locale: Locale,
): string =>
  fillText(say.stairs[locale], {
    rows: labels
      .map(({ word, chance, count, isRemoved }) =>
        fillText(
          (count === null || isRemoved ? say.stairsRow : say.stairsRowDrawn)[
            locale
          ],
          {
            word: quote(word, locale),
            chance,
            count: count ?? '',
          },
        ),
      )
      .join('; '),
  })

/** `repeat`: how many ways the same sentence went on. */
export const readRepeat = (
  text: NextTokenText,
  chances: readonly number[],
  draws: readonly number[],
  locale: Locale,
): string => {
  const count = draws.length
  const last = draws.at(-1)
  if (last === undefined)
    return fillText(say.repeatStart[locale], {
      ways: formatNumber(text.words.length, locale),
      word: nameWord(text, 0, locale),
      chance: nameChance(chances[0] ?? 0, locale),
    })
  const different = countDifferent(draws)
  const reading =
    count === 1
      ? say.repeatOne
      : different === 1
        ? say.repeatSame
        : say.repeatMany
  return fillText(reading[locale], {
    word: nameWord(text, last, locale),
    count: formatNumber(count, locale),
    different: formatNumber(different, locale),
    first: formatNumber(countOf(draws, 0), locale),
  })
}

const readDraws = (
  text: NextTokenText,
  draws: readonly number[],
  locale: Locale,
): string => {
  const last = draws.at(-1)
  if (last === undefined) return ''
  const different = countDifferent(draws)
  const reading =
    draws.length === 1
      ? say.drawnOne
      : different === 1
        ? say.drawnSame
        : say.drawnMany
  return fillText(reading[locale], {
    word: nameWord(text, last, locale),
    count: formatNumber(draws.length, locale),
    different: formatNumber(different, locale),
  })
}

const keptBy = (text: NextTokenText, dials: Dials): number =>
  chancesOf(scoresOf(text), dials).filter((chance) => chance > 0).length

/** What the dials do to the odds. One that removes words goes first. */
const readDials = (
  text: NextTokenText,
  dials: Dials,
  locale: Locale,
): string => {
  const all = text.words.length
  const { temperature, topP, topK } = dials
  const word = nameWord(text, 0, locale)
  if (temperature === 0) return fillText(say.frozen[locale], { word })
  const byP = keptBy(text, { ...dials, topK: all })
  const byK = keptBy(text, { ...dials, topP: 1 })
  const kept = Math.min(byP, byK)
  if (kept < all) {
    const isTopP = byP < byK
    return fillText((kept === 1 ? say.cutToOne : say.cutToSome)[locale], {
      dial: say[isTopP ? 'topP' : 'topK'][locale],
      value: isTopP
        ? formatNumber(topP, locale, 1)
        : formatNumber(topK, locale),
      count: formatNumber(kept, locale),
      words: formatList(
        text.words
          .slice(0, kept)
          .map((_, index) => nameWord(text, index, locale)),
        locale,
      ),
    })
  }
  const chance = chancesOf(scoresOf(text), dials)[0] ?? 0
  const reading =
    chance >= 0.995
      ? say.sure
      : temperature > START_TEMPERATURE
        ? say.high
        : say.low
  return fillText(reading[locale], {
    temperature: formatNumber(temperature, locale, 1),
    word,
    chance: nameChance(chance, locale),
  })
}

export const readOdds = (
  text: NextTokenText,
  places: Dials,
  draws: readonly number[],
  locale: Locale,
): string =>
  [readDials(text, dialsAt(places), locale), readDraws(text, draws, locale)]
    .filter(Boolean)
    .join(' ')

const nameAims = (texts: readonly NextTokenText[], locale: Locale): string =>
  formatList(
    texts.map(({ aim, label }) =>
      fillText(say[aim ?? 'varied'][locale], {
        label: quote(label[locale], locale),
      }),
    ),
    locale,
  )

/** What each text still needs and, once all have it, why one dial was not it. */
export const describeAims = (
  state: NextTokenState,
  spec: NextTokenSpec,
  locale: Locale,
): NonNullable<NextTokenView['goal']> => {
  const aimed = spec.texts.filter(({ aim }) => aim !== undefined)
  const done = aimed.filter(({ id }) => state.met.includes(id))
  const left = aimed.filter(({ id }) => !state.met.includes(id))
  const reached = isSolved(state, spec)
  const text = done.length === 0 ? say.aim : say.aimLeft
  return {
    reached,
    text: reached
      ? say.aimWhy[locale]
      : fillText(text[locale], {
          done: nameAims(done, locale),
          aims: nameAims(left, locale),
        }),
    hint: say.aimHint[locale],
  }
}

/** An answer as a reader writes it, from some of its tokens. */
const join = (pieces: readonly string[], locale: Locale): string =>
  quote(pieces.join('').trim(), locale)

export const describeTiles = (
  pieces: readonly string[],
  limit: number,
  locale: Locale,
): string =>
  limit < pieces.length
    ? fillText(say.tilesCut[locale], {
        text: join(pieces.slice(0, limit), locale),
        missing: join(pieces.slice(limit), locale),
      })
    : fillText(say.tilesWhole[locale], {
        text: join(pieces, locale),
        spare: formatNumber(limit - pieces.length, locale),
      })

export const nameEnding = (
  length: number,
  limit: number,
  locale: Locale,
): string =>
  fillText((limit < length ? say.isCut : say.isWhole)[locale], {
    at: formatNumber(Math.min(limit, length), locale),
  })

/** `length`: which answers the limit cut and which ended before it. */
export const readLimit = (
  { limit, isWrong }: NextTokenState,
  { texts }: NextTokenSpec,
  locale: Locale,
): string => {
  const answers = texts.map((text) => ({
    label: quote(text.label[locale], locale),
    length: piecesOf(text, locale).length,
  }))
  const at = formatNumber(limit, locale)
  if (isWrong) {
    const isLow = limit < (answers[0]?.length ?? 0)
    return fillText((isLow ? say.tooLow : say.tooHigh)[locale], { limit: at })
  }
  const cut = answers.filter(({ length }) => length > limit)
  const ended = answers.filter(({ length }) => length <= limit)
  if (ended.length === 0) return fillText(say.cutAll[locale], { limit: at })
  if (cut.length === 0) return say.endedAll[locale]
  return [
    ...cut.map(({ label }) =>
      fillText(say.cutOne[locale], { label, limit: at }),
    ),
    ...ended.map(({ label, length }) =>
      fillText(say.endedOne[locale], {
        label,
        at: formatNumber(length, locale),
      }),
    ),
  ].join(' ')
}

export const describeLimitGoal = (
  state: NextTokenState,
  spec: NextTokenSpec,
  right: number,
  locale: Locale,
): NonNullable<NextTokenView['goal']> => {
  const reached = isSolved(state, spec)
  const text: Localized = reached ? say.limitWhy : say.limitGoal
  return {
    reached,
    text: fillText(text[locale], { limit: formatNumber(right, locale) }),
  }
}
