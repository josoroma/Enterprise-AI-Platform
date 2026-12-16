import { formatNumber } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import {
  BATCH,
  NEXT_TOKEN_TEXT,
  STAIR_FRAMES,
  TILE_FRAMES,
} from '@/lib/labs/next-token/constants'
import {
  describeAims,
  describeLimitGoal,
  describeStairs,
  describeTiles,
  labelSteps,
  nameEnding,
  readLimit,
  readOdds,
  readRepeat,
} from '@/lib/labs/next-token/readings'
import { drawStairs } from '@/lib/labs/next-token/stairs'
import { drawTiles } from '@/lib/labs/next-token/tiles'
import type {
  DialView,
  NextTokenHandlers,
  NextTokenState,
  NextTokenText,
  NextTokenView,
} from '@/lib/labs/next-token/types'
import {
  askedOf,
  chancesOf,
  dialsAt,
  drawNumbers,
  highestLimit,
  piecesOf,
  rightLimit,
  scoresOf,
  wordAt,
} from '@/lib/labs/next-token/utils'
import type { NextTokenSpec } from '@/lib/labs/schema'

const viewDials = (
  { places }: NextTokenState,
  words: number,
  locale: Locale,
  onDialChange: NextTokenHandlers['onDialChange'],
): DialView[] => {
  const { temperature, topP } = dialsAt(places)
  const topK = Math.min(places.topK, words)
  return [
    {
      id: 'temperature',
      label: NEXT_TOKEN_TEXT.temperature[locale],
      display: formatNumber(temperature, locale, 1),
      value: places.temperature,
      min: 0,
      max: 10,
      onValueChange: (place) => onDialChange('temperature', place),
    },
    {
      id: 'topP',
      label: NEXT_TOKEN_TEXT.topP[locale],
      display: formatNumber(topP, locale, 1),
      value: places.topP,
      min: 1,
      max: 10,
      onValueChange: (place) => onDialChange('topP', place),
    },
    {
      id: 'topK',
      label: NEXT_TOKEN_TEXT.topK[locale],
      display: formatNumber(topK, locale),
      value: topK,
      min: 1,
      max: words,
      onValueChange: (place) => onDialChange('topK', place),
    },
  ]
}

const viewAsking = (
  state: NextTokenState,
  spec: NextTokenSpec,
  text: NextTokenText,
  locale: Locale,
  isStill: boolean,
  handlers: NextTokenHandlers,
): NextTokenView => {
  const { mode, texts } = spec
  const isRepeat = mode === 'repeat'
  const { round, count, from } = askedOf(state)
  const dials = dialsAt(state.places)
  const scores = scoresOf(text)
  const chances = chancesOf(scores, dials)
  const whole = chancesOf(scores, { ...dials, topP: 1, topK: scores.length })
  const numbers = drawNumbers(round * BATCH, count)
  const draws = numbers.map((number) => wordAt(chances, number))
  const last = draws.at(-1)
  const labels = labelSteps(text, chances, draws, locale)
  return {
    asking: {
      answer: {
        label: isRepeat ? text.label[locale] : null,
        prompt: text.prompt[locale],
        words: text.words.map((word) => word.text[locale]),
        answer:
          last === undefined ? null : (text.words[last]?.text[locale] ?? null),
      },
      stairs: {
        textId: text.id,
        round,
        narrow: drawStairs(chances, whole, numbers, STAIR_FRAMES.narrow),
        wide: drawStairs(chances, whole, numbers, STAIR_FRAMES.wide),
        labels,
        whole: NEXT_TOKEN_TEXT.whole[locale],
        description: describeStairs(labels, locale),
        fallFrom: state.isFalling ? from : null,
        isStill,
      },
      legend:
        NEXT_TOKEN_TEXT.stairsLegend[isRepeat ? 'repeat' : 'odds'][locale],
      texts: texts.map(({ id, label }) => ({
        value: id,
        label: label[locale],
      })),
      textId: text.id,
      onTextChange: handlers.onTextChange,
      onAsk: handlers.onAsk,
      onAskBatch: handlers.onAskBatch,
    },
    writing: null,
    dials: isRepeat
      ? []
      : viewDials(state, scores.length, locale, handlers.onDialChange),
    goal: isRepeat ? null : describeAims(state, spec, locale),
    reading: isRepeat
      ? readRepeat(text, chances, draws, locale)
      : readOdds(text, state.places, draws, locale),
  }
}

const viewWriting = (
  state: NextTokenState,
  spec: NextTokenSpec,
  locale: Locale,
  isStill: boolean,
  { onLimitChange, onGuess }: NextTokenHandlers,
): NextTokenView => {
  const { limit, lastLimit } = state
  const most = highestLimit(spec, locale)
  return {
    asking: null,
    writing: {
      texts: spec.texts.map((text) => {
        const pieces = piecesOf(text, locale)
        return {
          id: text.id,
          label: text.label[locale],
          prompt: text.prompt[locale],
          status: nameEnding(pieces.length, limit, locale),
          isWhole: limit >= pieces.length,
          narrow: drawTiles(pieces, limit, most, TILE_FRAMES.narrow),
          wide: drawTiles(pieces, limit, most, TILE_FRAMES.wide),
          description: describeTiles(pieces, limit, locale),
        }
      }),
      lastLimit,
      isStill,
    },
    dials: [
      {
        id: 'limit',
        label: NEXT_TOKEN_TEXT.limit[locale],
        display: formatNumber(limit, locale),
        value: limit,
        min: 1,
        max: most,
        onValueChange: onLimitChange,
      },
    ],
    goal: {
      ...describeLimitGoal(state, spec, rightLimit(spec, locale), locale),
      onGuess,
    },
    reading: readLimit(state, spec, locale),
  }
}

/** Everything the lab shows for a state, in one language. */
export const viewNextToken = (
  state: NextTokenState,
  spec: NextTokenSpec,
  locale: Locale,
  isStill: boolean,
  handlers: NextTokenHandlers,
): NextTokenView => {
  const text = spec.texts.find(({ id }) => id === state.textId)
  return spec.mode === 'length' || !text
    ? viewWriting(state, spec, locale, isStill, handlers)
    : viewAsking(state, spec, text, locale, isStill, handlers)
}
