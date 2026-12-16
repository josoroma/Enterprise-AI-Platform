import { describe, expect, it } from 'vitest'

import { LOCALES } from '@/lib/i18n/constants'
import { FRAMES } from '@/lib/labs/dataset-curator/constants'
import {
  bubblePath,
  estimateWidth,
  layPiles,
  layStrip,
  placeColumns,
} from '@/lib/labs/dataset-curator/geometry'
import type { Actions, Frame, Place } from '@/lib/labs/dataset-curator/types'
import { bestActions } from '@/lib/labs/dataset-curator/utils'
import { viewColumns, viewLessons } from '@/lib/labs/dataset-curator/view'
import { labSample } from '@/lib/testing/lab-sample'

const spec = labSample('dataset-curator', 'training-and-fine-tuning')
const frames: Frame[] = [FRAMES.narrow, FRAMES.wide]
const stages: [name: string, actions: Actions][] = [
  ['as they came', {}],
  ['with one fixed', { skips: 'fix' }],
  ['with a tie', { 'oil-again': 'remove' }],
  ['curated', bestActions(spec.examples)],
  [
    'all removed',
    Object.fromEntries(spec.examples.map(({ id }) => [id, 'remove'])),
  ],
]
const cases = frames.flatMap((frame) =>
  LOCALES.flatMap((locale) =>
    stages.map(([stage, actions]) => ({
      size: frame.size,
      locale,
      stage,
      frame,
      actions,
    })),
  ),
)

/** How small each drawing gets: a window of 320px, and the first wide one. */
const LEAST_PX = { narrow: 270, wide: 576 }

const pairs = (places: Place[]) =>
  places.flatMap((a, at) => places.slice(at + 1).map((b) => [a, b] as const))

describe.each(cases)(
  'the $size drawing, $locale, $stage',
  ({ frame, locale, actions }) => {
    const columns = viewColumns(spec, actions, locale)
    const piles = layPiles(columns, frame)
    const places = Object.values(piles.places)

    it('keeps every example inside and 8px or more from the rest', () => {
      expect(places).toHaveLength(spec.examples.length)
      for (const { x, y } of places) {
        expect(x - frame.hit / 2).toBeGreaterThanOrEqual(0)
        expect(x + frame.hit / 2).toBeLessThanOrEqual(frame.width)
        expect(y - frame.hit / 2).toBeGreaterThanOrEqual(piles.top)
        expect(y + frame.hit / 2).toBeLessThanOrEqual(piles.height)
      }
      const px = LEAST_PX[frame.size] / frame.width
      expect(frame.hit * px).toBeGreaterThanOrEqual(44)
      for (const [a, b] of pairs(places)) {
        const apart = Math.max(Math.abs(a.x - b.x), Math.abs(a.y - b.y))
        expect((apart - frame.hit) * px).toBeGreaterThanOrEqual(8)
      }
    })

    it('stands each example in the column of its topic', () => {
      for (const { id, topic } of spec.examples) {
        const lane = piles.lanes.find((item) => item.id === topic)
        const x = piles.places[id]?.x ?? -1
        expect(Math.abs(x - (lane?.x ?? 0))).toBeLessThan(
          (lane?.width ?? 0) / 2,
        )
      }
    })

    it('gives each name room of its own', () => {
      const names = piles.lanes.map(({ x, label }) => {
        const half =
          Math.max(
            ...label.map(({ text }) => estimateWidth(text, frame.label.size)),
          ) / 2
        return { left: x - half, right: x + half }
      })
      // In the wide drawing a name does not leave its column either.
      if (frame.size === 'wide')
        names.forEach(({ left, right }, at) =>
          expect(right - left).toBeLessThanOrEqual(piles.lanes[at]?.width ?? 0),
        )
      names.forEach(({ left, right }, at) => {
        expect(left).toBeGreaterThanOrEqual(0)
        expect(right).toBeLessThanOrEqual(frame.width)
        const next = names[at + 1]
        if (next) expect(next.left - right).toBeGreaterThanOrEqual(3)
      })
    })

    it('keeps what the model saw under its column', () => {
      const strip = layStrip(viewLessons(spec, actions), piles)
      for (const { key, x, scale } of strip.marks) {
        const lane = piles.lanes.find(({ id }) => key.startsWith(`${id}-`))
        expect(Math.abs(x - (lane?.x ?? 0))).toBeLessThanOrEqual(
          (lane?.width ?? 0) / 2 - frame.strip.radius * scale + 0.01,
        )
      }
      const xs = strip.marks.map(({ x }) => x).sort((a, b) => a - b)
      xs.slice(1).forEach((x, at) =>
        expect(x - (xs[at] ?? 0)).toBeGreaterThan(2 * frame.strip.radius * 0.9),
      )
    })
  },
)

describe('the wide drawing', () => {
  const draw = (actions: Actions) =>
    layPiles(viewColumns(spec, actions, 'es'), FRAMES.wide)

  it('puts side by side what contradicts itself', () => {
    const { places } = draw({})
    expect(places['oil-wrong']?.x).toBe(places['oil-again']?.x)
    expect(places['oil-right']?.x).toBeLessThan(places['oil-wrong']?.x ?? 0)
    expect(places['oil-right']?.y).toBe(places['oil-wrong']?.y)
  })

  it('puts a name that does not fit on two lines', () => {
    const { lanes } = layPiles(viewColumns(spec, {}, 'en'), FRAMES.wide)
    expect(lanes.map(({ label }) => label.map(({ text }) => text))).toEqual([
      ['Stitches'],
      ['Oil'],
      ['Embroidery', 'machine'],
      ['Burning smell'],
      ['Care'],
    ])
  })

  it('never changes its height, so nothing below it moves', () => {
    const { height } = draw({})
    for (const [, actions] of stages) expect(draw(actions).height).toBe(height)
  })
})

describe('the narrow drawing', () => {
  it('piles a whole topic in one column', () => {
    const { places } = layPiles(viewColumns(spec, {}, 'es'), FRAMES.narrow)
    const oil = ['oil-right', 'oil-wrong', 'oil-again'].map((id) => places[id])
    expect(new Set(oil.map((place) => place?.x)).size).toBe(1)
    expect(new Set(oil.map((place) => place?.y)).size).toBe(3)
  })

  it('fits its columns even when the names do not', () => {
    const xs = placeColumns(
      Array.from({ length: 5 }, () => ['Electroencefalograma']),
      FRAMES.narrow,
    )
    expect(xs).toEqual([...xs].sort((a, b) => a - b))
    expect(xs[0]).toBeGreaterThan(0)
    expect(xs.at(-1)).toBeLessThan(310)
  })

  it('has lanes of one width, with some room between them', () => {
    for (const locale of LOCALES) {
      const { lanes } = layPiles(viewColumns(spec, {}, locale), FRAMES.narrow)
      expect(new Set(lanes.map(({ width }) => width)).size).toBe(1)
      lanes.slice(1).forEach(({ x, width }, at) => {
        const before = lanes[at]
        const right = (before?.x ?? 0) + (before?.width ?? 0) / 2
        expect(x - width / 2 - right).toBeGreaterThanOrEqual(4.99)
      })
    }
  })
})

describe('a tie', () => {
  it('puts the arrows in the middle of the two answers', () => {
    const actions: Actions = { 'oil-again': 'remove' }
    for (const frame of frames) {
      const strip = layStrip(
        viewLessons(spec, actions),
        layPiles(viewColumns(spec, actions, 'en'), frame),
      )
      const oil = strip.marks.filter(({ key }) => key.startsWith('oil-'))
      expect(oil).toHaveLength(2)
      expect(strip.clashes).toHaveLength(1)
      expect(strip.clashes[0]?.x).toBeCloseTo(
        ((oil[0]?.x ?? 0) + (oil[1]?.x ?? 0)) / 2,
      )
    }
  })

  it('has no arrows where one answer wins', () => {
    const piles = layPiles(viewColumns(spec, {}, 'en'), FRAMES.wide)
    expect(layStrip(viewLessons(spec, {}), piles).clashes).toEqual([])
  })
})

it('draws a bubble that closes', () => {
  for (const frame of frames) expect(bubblePath(frame)).toMatch(/^M.*Z$/)
})
