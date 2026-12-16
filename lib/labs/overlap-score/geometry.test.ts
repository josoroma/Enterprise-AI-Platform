import { describe, expect, it } from 'vitest'

import { LOCALES } from '@/lib/i18n/constants'
import {
  BOARDS,
  FONT_SIZE,
  LADDER,
  MEASURES,
} from '@/lib/labs/overlap-score/constants'
import {
  drawLadder,
  placeColumns,
  placeTracks,
  spreadDots,
} from '@/lib/labs/overlap-score/geometry'
import { matchWords, readWords, sharesOf } from '@/lib/labs/overlap-score/utils'
import { labSample } from '@/lib/testing/lab-sample'

const spec = labSample('overlap-score', 'evaluating-models')

/** On the narrowest phone and on the one the layout is designed for. */
const NARROW_SCREENS = { small: 254, usual: 309 }

const ladderOf = (
  reference: string,
  texts: readonly string[],
  at: number,
  { drawn = 99, isTrap = false } = {},
) => {
  const words = readWords(reference)
  const summaries = texts.map(readWords)
  const summary = summaries[at] ?? []
  return drawLadder(
    {
      reference: words,
      summaries,
      summary,
      links: matchWords(
        words.map(({ word }) => word),
        summary.map(({ word }) => word),
      ),
      drawn,
      isTrap,
    },
    LADDER,
  )
}

const ODD = [
  ['a', ['b', 'a']],
  ['Hoy', ['', 'Hoy']],
  [
    'Internacionalización responsable',
    ['Electroencefalografista internacionalización', 'responsable'],
  ],
  ['a b c d e f g h i j k l m n ñ o p q r s t', ['t s r q p o', 'a']],
] as const

const CASES = [
  ...LOCALES.map((locale) => ({
    name: locale as string,
    reference: spec.reference[locale],
    texts: spec.candidates.map(({ text }) => text[locale]),
  })),
  ...ODD.map(([reference, texts]) => ({
    name: `odd: ${reference.slice(0, 20)}`,
    reference: reference as string,
    texts: [...texts] as string[],
  })),
]

describe.each(CASES)('the columns of words, $name', ({ reference, texts }) => {
  it('stay inside the drawing and leave room for the threads', () => {
    texts.forEach((_, at) => {
      const { height, edges, ...tiles } = ladderOf(reference, texts, at)
      expect(edges.summary - edges.reference).toBeGreaterThanOrEqual(
        LADDER.minGutter - 0.01,
      )
      for (const { x, y, width } of [...tiles.reference, ...tiles.summary]) {
        expect(x).toBeGreaterThanOrEqual(LADDER.inset - 0.01)
        expect(x + width).toBeLessThanOrEqual(
          LADDER.width - LADDER.inset + 0.01,
        )
        expect(y + LADDER.tileHeight + 1).toBeLessThanOrEqual(height)
      }
    })
  })

  it('keep the reference and the height from one summary to the next', () => {
    const [first, ...others] = texts.map((_, at) =>
      ladderOf(reference, texts, at),
    )
    for (const other of others) {
      expect(other.height).toBe(first?.height)
      expect(other.edges).toEqual(first?.edges)
      expect(other.reference.map(({ x, y }) => [x, y])).toEqual(
        first?.reference.map(({ x, y }) => [x, y]),
      )
    }
  })

  it('leave the sum its place under the reference', () => {
    const {
      reference: words,
      sumY,
      height,
      edges,
    } = ladderOf(reference, texts, 0)
    const last = words.at(-1)
    expect(sumY).toBeGreaterThanOrEqual((last?.y ?? 0) + LADDER.tileHeight)
    expect(height - sumY).toBeGreaterThanOrEqual(54)
    expect(edges.reference - LADDER.sumWidth).toBeGreaterThanOrEqual(0)
  })

  it('join the same word with each thread', () => {
    texts.forEach((_, at) => {
      const ladder = ladderOf(reference, texts, at)
      const half = LADDER.tileHeight / 2
      const shared = (tiles: typeof ladder.summary) =>
        tiles.filter(({ look }) => look === 'shared')
      expect(shared(ladder.reference)).toHaveLength(ladder.threads.length)
      expect(shared(ladder.summary)).toHaveLength(ladder.threads.length)
      for (const { path } of ladder.threads) {
        const numbers = path.match(/-?[\d.]+/g)?.map(Number) ?? []
        const [fromX, fromY] = numbers
        const [toX, toY] = numbers.slice(-2)
        const from = ladder.reference.find(({ y }) => y + half === fromY)
        const to = ladder.summary.find(({ y }) => y + half === toY)
        expect(from?.text.toLowerCase()).toBe(to?.text.toLowerCase())
        expect((from?.x ?? 0) + (from?.width ?? 0)).toBeCloseTo(fromX ?? -1, 1)
        expect(to?.x).toBe(toX)
      }
    })
  })
})

describe('the words of the council news', () => {
  it.each(LOCALES)('are all whole: %s', (locale) => {
    const texts = spec.candidates.map(({ text }) => text[locale])
    texts.forEach((text, at) =>
      expect(
        ladderOf(spec.reference[locale], texts, at)
          .summary.map((tile) => tile.text)
          .join(' '),
      ).toBe(text),
    )
  })

  it('light up one by one, as the threads reach them', () => {
    const texts = spec.candidates.map(({ text }) => text.es)
    const { reference, threads } = ladderOf(spec.reference.es, texts, 0, {
      drawn: 3,
    })
    const lit = reference.filter(({ look }) => look === 'shared')
    expect(lit.map(({ text }) => text)).toEqual(['El', 'concejo', 'aprobó'])
    expect(threads.filter(({ isDrawn }) => isDrawn)).toHaveLength(3)
  })

  it('point at the word that fooled ROUGE, and only in the summary', () => {
    const texts = spec.candidates.map(({ text }) => text.es)
    const { reference, summary } = ladderOf(spec.reference.es, texts, 0, {
      isTrap: true,
    })
    const wrong = [...reference, ...summary].filter(
      ({ look }) => look === 'wrong',
    )
    expect(wrong.map(({ text }) => text)).toEqual(['cerrar'])
  })
})

describe('placeColumns', () => {
  it('cuts only words that leave no room for the threads', () => {
    const long = readWords('a'.repeat(40))
    const { most, edges } = placeColumns(long, [long], LADDER)
    expect(most).toBeLessThan(40)
    expect(edges.summary - edges.reference).toBeGreaterThanOrEqual(
      LADDER.minGutter,
    )
    const { summary } = ladderOf('a'.repeat(40), ['a'.repeat(40)], 0)
    expect(summary[0]?.text).toBe(`${'a'.repeat(most - 1)}…`)
  })
})

describe('spreadDots', () => {
  it('moves apart the dots that would touch, and no others', () => {
    expect(spreadDots([100, 20, 100, 60], 10)).toEqual([-11, 0, 11, 0])
    expect(spreadDots([100, 95, 88], 10)).toEqual([-22, 0, 22])
    expect(spreadDots([], 10)).toEqual([])
  })
})

describe.each(Object.entries(BOARDS))('the board of scores, %s', (_, frame) => {
  const rowsOf = (locale: 'es' | 'en') =>
    sharesOf(spec, locale).map((row) => MEASURES.map((id) => row[id]))

  it.each(LOCALES)('keeps its dots apart and inside: %s', (locale) => {
    const tracks = placeTracks(rowsOf(locale), MEASURES.length, frame)
    const dots = tracks.flatMap(({ places }) => places)
    expect(dots).toHaveLength(20)
    dots.forEach((dot, index) => {
      expect(dot.x - frame.radius - 1).toBeGreaterThanOrEqual(0)
      expect(dot.x + frame.radius + 1).toBeLessThanOrEqual(frame.width)
      expect(dot.y - frame.radius).toBeGreaterThan(frame.valueBaseline + 4)
      expect(dot.y + frame.radius).toBeLessThan(frame.bracket - 5)
      for (const other of dots.slice(index + 1))
        expect(
          Math.hypot(dot.x - other.x, dot.y - other.y),
        ).toBeGreaterThanOrEqual(2 * frame.radius)
    })
  })

  it('puts each dot at the height of its score', () => {
    const rows = rowsOf('es')
    const span = frame.axisBottom - frame.axisTop
    placeTracks(rows, MEASURES.length, frame).forEach(({ places }, index) =>
      places.forEach(({ y }, at) =>
        expect((frame.axisBottom - y) / span).toBeCloseTo(
          rows[index]?.[at] ?? -1,
          2,
        ),
      ),
    )
  })

  it('has room for the names under the scores', () => {
    expect(frame.sourceBaseline - frame.groupBaseline).toBeGreaterThan(
      FONT_SIZE,
    )
    expect(frame.height - frame.sourceBaseline).toBeGreaterThan(FONT_SIZE / 3)
  })

  it('brings in the hidden scores one after the other', () => {
    const all = placeTracks(rowsOf('en'), 4, frame)
    placeTracks(rowsOf('en'), 2, frame).forEach(({ places, paths }, index) => {
      expect(places.map(({ isShown }) => isShown)).toEqual([
        true,
        true,
        false,
        false,
      ])
      expect(paths.map(({ isShown }) => isShown)).toEqual([true, false, false])
      expect(places.map(({ turn }) => turn)).toEqual([0, 0, 0, 1])
      expect(paths.map(({ turn }) => turn)).toEqual([0, 0, 1])
      // Showing them moves nothing that was there.
      expect(places.map(({ x, y }) => [x, y])).toEqual(
        all[index]?.places.map(({ x, y }) => [x, y]),
      )
    })
  })

  it('places everything in round numbers, the same in every engine', () => {
    for (const { places } of placeTracks(rowsOf('en'), 4, frame))
      for (const { x, y } of places)
        for (const value of [x, y])
          expect(value).toBe(Math.round(value * 100) / 100)
  })
})

describe('the size of the text', () => {
  it('is 12px or more on a phone, and close to it on the smallest', () => {
    const { usual, small } = NARROW_SCREENS
    expect((FONT_SIZE * usual) / LADDER.width).toBeGreaterThan(12)
    expect((FONT_SIZE * small) / LADDER.width).toBeGreaterThan(11.8)
  })

  it('fits the count and the score in their column', () => {
    const score = 'ROUGE-1 0.91'
    expect(score.length * LADDER.column).toBeLessThan(LADDER.sumWidth)
  })
})
