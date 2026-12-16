import { describe, expect, it } from 'vitest'

import { LOCALES } from '@/lib/i18n/constants'
import {
  NARROW_JOURNEY,
  TOKEN_JOURNEY_EXAMPLES,
  TOKEN_JOURNEY_TEXT,
  WIDE_JOURNEY,
} from '@/lib/labs/token-journey/constants'
import type { Box, JourneyView, TextMark } from '@/lib/labs/token-journey/types'
import { journeyView, tokenVector } from '@/lib/labs/token-journey/utils'

/**
 * Character widths as a share of the font size. JetBrains Mono is exactly 0.6.
 * Figtree varies, and 0.6 is more than any label here needs.
 */
const ADVANCE = 0.6

/** On-screen width of each drawing where it has the least room. */
const LEAST_WIDTH = {
  // A 375px phone, less the page margins and the padding of the frame.
  narrow: 309,
  // The container width at which the figure switches: Tailwind's @xl, 36rem.
  wide: 576,
}

const textBox = ({ text, x, y, size, anchor }: TextMark): Box => {
  const width = text.length * size * ADVANCE
  return {
    x: anchor === 'middle' ? x - width / 2 : x,
    y: y - size * 0.8,
    width,
    height: size,
  }
}

const overlap = (a: Box, b: Box): boolean =>
  a.x < b.x + b.width &&
  b.x < a.x + a.width &&
  a.y < b.y + b.height &&
  b.y < a.y + a.height

const contains = (outer: Box, inner: Box): boolean =>
  inner.x >= outer.x &&
  inner.y >= outer.y &&
  inner.x + inner.width <= outer.x + outer.width &&
  inner.y + inner.height <= outer.y + outer.height

const labelsOf = (view: JourneyView) =>
  view.labels.flatMap(({ lines }) => lines)

const sentencesOf = ({ sentence, longer }: JourneyView) =>
  longer ? [sentence, longer] : [sentence]

const framedOf = (view: JourneyView) => [
  ...view.tracks.flatMap(({ tile, cells }) => [tile, ...cells]),
  view.next,
  view.joined,
]

const textsOf = (view: JourneyView): TextMark[] => [
  ...labelsOf(view),
  ...sentencesOf(view),
  ...view.tracks.map(({ id }) => id),
  ...framedOf(view).map(({ mark }) => mark),
]

const pathsOf = (view: JourneyView) => [
  ...view.arrows,
  ...view.tracks.flatMap(({ links }) => Object.values(links)),
]

/** The corners of a path, which uses absolute commands only. */
const pathPoints = (path: string) =>
  [...path.matchAll(/(-?[\d.]+) (-?[\d.]+)/g)].map(([, x, y]) => ({
    x: Number(x),
    y: Number(y),
  }))

const middleOf = ({ x, y, width, height }: Box) => ({
  x: x + width / 2,
  y: y + height / 2,
})

const layouts = { wide: WIDE_JOURNEY, narrow: NARROW_JOURNEY }

describe.each(LOCALES)('the journey in %s', (locale) => {
  const { tokens, next } = TOKEN_JOURNEY_EXAMPLES[locale]
  const text = tokens.map((token) => token.text).join('')

  describe.each(['wide', 'narrow'] as const)('%s', (name) => {
    const view = journeyView(locale, layouts[name])
    const canvas = { x: 0, y: 0, width: view.width, height: view.height }

    it('keeps every shape and every word inside the drawing', () => {
      const boxes = [
        ...textsOf(view).map(textBox),
        ...framedOf(view).map(({ box }) => box),
        ...view.tracks.flatMap(({ rest }) =>
          rest.map(({ x, y }) => ({ x, y, width: 0, height: 0 })),
        ),
        ...pathsOf(view)
          .flatMap(pathPoints)
          .map(({ x, y }) => ({ x, y, width: 0, height: 0 })),
        view.model.box,
        view.slot,
      ]
      expect(boxes.filter((box) => !contains(canvas, box))).toEqual([])
    })

    it('never puts one text over another', () => {
      const texts = textsOf(view)
      const clashes = texts.flatMap((a, index) =>
        texts
          .slice(index + 1)
          .filter((b) => overlap(textBox(a), textBox(b)))
          .map((b) => `${a.text} / ${b.text}`),
      )
      expect(clashes).toEqual([])
    })

    it('keeps labels, sentences and ids clear of shapes and arrows', () => {
      const loose = [
        ...labelsOf(view),
        ...sentencesOf(view),
        ...view.tracks.map(({ id }) => id),
      ]
      const shapes = [
        ...framedOf(view).map(({ box }) => box),
        view.model.box,
        ...pathsOf(view).map((path) => {
          const points = pathPoints(path).slice(0, 2)
          const xs = points.map(({ x }) => x)
          const ys = points.map(({ y }) => y)
          return {
            x: Math.min(...xs),
            y: Math.min(...ys),
            width: Math.max(...xs) - Math.min(...xs),
            height: Math.max(...ys) - Math.min(...ys),
          }
        }),
      ]
      const clashes = loose.filter((mark) =>
        shapes.some((shape) => overlap(textBox(mark), shape)),
      )
      expect(clashes.map((mark) => mark.text)).toEqual([])
    })

    it('fits every framed text in its box, and no two boxes touch', () => {
      const framed = framedOf(view)
      expect(
        framed.filter(({ box, mark }) => !contains(box, textBox(mark))),
      ).toEqual([])
      const boxes = [...framed.map(({ box }) => box), view.model.box]
      boxes.forEach((box, index) =>
        boxes
          .slice(index + 1)
          .forEach((other) => expect(overlap(box, other)).toBe(false)),
      )
    })

    it('keeps the layers inside the model', () => {
      for (const layer of view.model.layers)
        expect(contains(view.model.box, layer)).toBe(true)
    })

    it('shows no text under 12px', () => {
      const smallest = Math.min(...textsOf(view).map(({ size }) => size))
      const scale = LEAST_WIDTH[name] / view.width
      expect(smallest * scale).toBeGreaterThanOrEqual(12)
    })

    it('starts every token on its own letters in the text', () => {
      const { sentence } = view
      let offset = 0
      view.tracks.forEach(({ tile }, index) => {
        const token = tokens[index]?.text ?? ''
        const letters = textBox({ ...sentence, text: token.trim() })
        const spaces = token.length - token.trim().length
        const startX = letters.x + (offset + spaces) * sentence.size * ADVANCE
        const tileX = tile.box.x + tile.box.width / 2
        expect(tileX + tile.from.x).toBeCloseTo(startX + letters.width / 2)
        expect(tile.mark.size * tile.from.scale).toBeCloseTo(sentence.size)
        offset += token.length
      })
    })

    it('brings the predicted token out of the far edge of the model', () => {
      const { box } = view.model
      const out = middleOf(box)
      if (name === 'wide') out.x = box.x + box.width
      else out.y = box.y + box.height
      const at = middleOf(view.next.box)
      expect(at.x + view.next.from.x).toBeCloseTo(out.x)
      expect(at.y + view.next.from.y).toBeCloseTo(out.y)
    })

    it('takes the predicted token to the text along the last arrow', () => {
      const { next, joined, arrows } = view
      const at = middleOf(joined.box)
      const start = middleOf(next.box)
      expect(at.x + joined.from.x).toBeCloseTo(start.x)
      expect(at.y + joined.from.y).toBeCloseTo(start.y)
      expect(joined.mark.size * joined.from.scale).toBeCloseTo(next.mark.size)

      // The control point of the curve is the corner that the arrow rounds.
      const [, corner] = (arrows.at(-1) ?? '').split('Q')
      const [turn] = pathPoints(corner ?? '')
      if (!turn || !joined.via) throw new Error('The last arrow has no corner')
      expect(at.x + joined.via.x).toBeCloseTo(turn.x)
      expect(at.y + joined.via.y).toBeCloseTo(turn.y)
    })

    it('ends with the predicted token one space after the text', () => {
      const sentence = view.longer ?? view.sentence
      const written = textBox(sentence)
      const predicted = textBox(view.joined.mark)
      expect(view.joined.mark.text).toBe(next.trim())
      expect(view.joined.mark.y).toBeCloseTo(sentence.y)
      expect(predicted.x - (written.x + written.width)).toBeCloseTo(
        sentence.size * ADVANCE,
      )
    })
  })

  it('describes the same text, tokens, ids and prediction it draws', () => {
    const description = TOKEN_JOURNEY_TEXT.description[locale]
    const [open, close] = locale === 'es' ? ['«', '»'] : ['“', '”']
    const quoted = (words: string) => `${open}${words}${close}`
    expect(description).toContain(quoted(text))
    expect(description).toContain(quoted(text + next))
    expect(description).toContain(quoted(next.trim()))
    for (const token of tokens) {
      expect(description).toContain(quoted(token.text.trim()))
      expect(description).toContain(String(token.id))
    }
  })

  it('gives each token a different id', () => {
    expect(new Set(tokens.map(({ id }) => id)).size).toBe(tokens.length)
  })
})

describe('tokenVector', () => {
  it('gives a token the same numbers every time', () => {
    expect(tokenVector(' libr', 4)).toEqual(tokenVector(' libr', 4))
    expect(tokenVector(' libr', 4)).not.toEqual(tokenVector('ería', 4))
  })

  it('starts the same at any length, so both drawings agree', () => {
    expect(tokenVector('La', 4).slice(0, 3)).toEqual(tokenVector('La', 3))
  })

  it('stays between -0.9 and 0.9 and never shows a zero', () => {
    for (const value of tokenVector('a long vector', 200)) {
      expect(Math.abs(value)).toBeGreaterThanOrEqual(0.1)
      expect(Math.abs(value)).toBeLessThanOrEqual(0.9)
    }
  })
})
