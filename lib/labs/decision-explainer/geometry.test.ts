import { describe, expect, it } from 'vitest'

import { LOCALES } from '@/lib/i18n/constants'
import { DRAWING, FRAMES } from '@/lib/labs/decision-explainer/constants'
import {
  guessSpan,
  nameLines,
  scaleIn,
  stairSpan,
  tornPaper,
} from '@/lib/labs/decision-explainer/geometry'
import type {
  Drawing,
  FrameSize,
  Reasons,
  Values,
} from '@/lib/labs/decision-explainer/types'
import {
  guessRange,
  pointsOf,
  scoreOf,
  startExplainer,
} from '@/lib/labs/decision-explainer/utils'
import { viewExplainer } from '@/lib/labs/decision-explainer/view'
import { labSample } from '@/lib/testing/lab-sample'

const spec = labSample('decision-explainer', 'transparency-and-explainability')
const { inputs, threshold } = spec

const SIZES = Object.keys(FRAMES) as FrameSize[]

/** Every setting a reader can leave the claim in. */
const CLAIMS: Values[] = [0, 1, 2, 3, 4].flatMap((photos) =>
  [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].flatMap((plot) =>
    [false, true].flatMap((certificate) =>
      [false, true].map((season) => ({ photos, plot, certificate, season })),
    ),
  ),
)

/** The first test of a state draws every claim, which takes a busy computer long. */
const SLOW = { timeout: 30_000 }

/** The case, the correction, and everything that can change changed. */
const CHANGES: Values[] = [
  {},
  { season: true },
  { photos: 4, certificate: true, season: true, plot: 10 },
]

type Drawings = Record<FrameSize, Drawing>

const drawn = new Map<string, Drawings>()

const draw = (
  reasons: Reasons,
  values: Values = {},
  size: FrameSize = 'narrow',
  locale: (typeof LOCALES)[number] = 'es',
): Drawing => {
  const key = JSON.stringify([reasons, values, locale])
  const drawings =
    drawn.get(key) ??
    viewExplainer(spec, { ...startExplainer(), reasons, values }, locale)
      .drawing.drawings
  drawn.set(key, drawings)
  return drawings[size]
}

const stairs = (values: Values = {}, size: FrameSize = 'narrow') => {
  const { staircase } = draw('exact', values, size)
  if (!staircase) throw new Error('The box is closed')
  return staircase
}

const scan = (values: Values = {}, size: FrameSize = 'narrow') => {
  const { scan: seen } = draw('approximate', values, size)
  if (!seen) throw new Error('Nothing was scanned')
  return seen
}

describe('the closed box', () => {
  it.each(SIZES)('has nothing inside it to find: %s', (size) => {
    const { staircase, scan: seen } = draw('none', {}, size)
    expect(staircase).toBeNull()
    expect(seen).toBeNull()
  })

  it.each(SIZES)('keeps its size whatever the reader does: %s', (size) => {
    const { height, box } = draw('none', {}, size)
    for (const reasons of ['exact', 'approximate'] as const)
      for (const values of CHANGES)
        expect(draw(reasons, values, size)).toMatchObject({ height, box })
  })
})

describe.each(SIZES)('the staircase, %s', SLOW, (size) => {
  it('starts each bar where the one before it ended', () => {
    for (const values of CLAIMS) {
      const { steps, zero, total } = stairs(values, size)
      let at = zero
      for (const { x, end, width, side } of steps) {
        expect(x).toBeCloseTo(at)
        expect(x + side * width).toBeCloseTo(end)
        at = end
      }
      expect(total.x + total.width).toBeCloseTo(at)
    }
  })

  it('gives every point the same width, in every bar and in the total', () => {
    const { steps, zero, total, threshold: line } = stairs({}, size)
    const unit = (line.x - zero) / threshold
    steps.forEach(({ width, missing, id }, at) => {
      const input = inputs[at]
      if (!input) throw new Error(`No input for ${id}`)
      expect(width).toBeCloseTo(Math.abs(pointsOf(input, {})) * unit)
      if (id === 'season') expect(missing).toBeCloseTo(20 * unit)
    })
    expect(total.width).toBeCloseTo(32 * unit)
  })

  it('crosses the line exactly when the claim is paid', () => {
    for (const values of CLAIMS) {
      const { total, threshold: line } = stairs(values, size)
      const isPaid = scoreOf(inputs, values) >= threshold
      expect(total.x + total.width >= line.x - 1e-9).toBe(isPaid)
      expect(total.short === null).toBe(isPaid)
    }
  })

  it('stays inside the box, with its points beside each bar', () => {
    const { frame } = draw('exact', {}, size)
    const left = frame.box + DRAWING.wall
    const right = frame.width - DRAWING.wall
    for (const values of CLAIMS) {
      const { steps, total } = stairs(values, size)
      for (const { x, end, missing, label } of steps) {
        expect(Math.min(x, end)).toBeGreaterThanOrEqual(left)
        expect(Math.max(x, end, x + missing)).toBeLessThanOrEqual(right)
        const [from, to] = label.isBefore
          ? [label.x - label.width, label.x]
          : [label.x, label.x + label.width]
        expect(from).toBeGreaterThanOrEqual(left)
        expect(to).toBeLessThanOrEqual(right)
        if (label.isBefore) expect(to).toBeLessThan(Math.min(x, end))
        else expect(from).toBeGreaterThan(Math.max(x, end, x + missing))
      }
      expect(total.isInside).toBe(true)
    }
  })

  it('moves only what changed and what comes after it', () => {
    const before = stairs({}, size)
    const after = stairs({ season: true }, size)
    expect(after.steps.slice(0, 4)).toEqual(before.steps.slice(0, 4))
    expect(after.threshold).toEqual(before.threshold)
    const shift = (after.steps[5]?.x ?? 0) - (before.steps[5]?.x ?? 0)
    expect(shift).toBeGreaterThan(0)
    expect((after.steps[6]?.x ?? 0) - (before.steps[6]?.x ?? 0)).toBeCloseTo(
      shift,
    )
  })

  it('points left only where points are taken away', () => {
    expect(
      stairs({}, size).steps.flatMap(({ id, side }) => (side < 0 ? [id] : [])),
    ).toEqual(['delay', 'town'])
  })
})

describe.each(SIZES)('what is seen from outside, %s', SLOW, (size) => {
  it('is drawn from one axis, as long as each range', () => {
    const { axis, guesses } = scan({ season: true }, size)
    const { frame } = draw('approximate', {}, size)
    const first = guesses[0]
    if (!first) throw new Error('No guesses')
    const unit = first.sure / 20
    guesses.forEach(({ sure, soft, side, isMissing, id }, at) => {
      const input = inputs[at]
      if (!input) throw new Error(`No input for ${id}`)
      const points = pointsOf(input, { season: true })
      const { from, to } = guessRange(points || 6)
      const ends = [Math.abs(from), Math.abs(to)]
      expect(sure).toBeCloseTo(Math.min(...ends) * unit)
      expect(sure + soft).toBeCloseTo(Math.max(...ends) * unit)
      expect(side).toBe(points < 0 ? -1 : 1)
      // Only the certificate is still a no.
      expect(isMissing).toBe(id === 'certificate')
      expect(axis + side * (sure + soft)).toBeGreaterThan(frame.box)
      expect(axis + side * (sure + soft)).toBeLessThanOrEqual(
        frame.width - frame.guessRoom - DRAWING.inset + 1e-9,
      )
    })
  })

  it('keeps the order of the exact points', () => {
    const { guesses } = scan({}, size)
    const reach = ({ sure, soft }: { sure: number; soft: number }) =>
      sure + soft
    const ids = guesses
      .filter(({ isMissing }) => !isMissing)
      .sort((a, b) => reach(b) - reach(a))
      .map(({ id }) => id)
    expect(ids).toEqual(['dry-days', 'photos', 'delay', 'town', 'plot'])
  })

  it('never says the sum', () => {
    expect(draw('approximate', {}, size).staircase).toBeNull()
  })

  it('has room for its words', () => {
    const { frame } = draw('approximate', {}, size)
    for (const values of CLAIMS)
      for (const { label } of scan(values, size).guesses) {
        const from = label.isBefore ? label.x - label.width : label.x
        expect(from).toBeGreaterThanOrEqual(frame.box + DRAWING.wall)
        expect(from + label.width).toBeLessThanOrEqual(
          frame.width - DRAWING.wall,
        )
      }
  })
})

describe('the facts outside the box', () => {
  it.each(SIZES.flatMap((size) => LOCALES.map((locale) => ({ size, locale }))))(
    'fit in three lines: $size, $locale',
    ({ size, locale }) => {
      const { characters } = FRAMES[size]
      for (const values of CHANGES)
        for (const { lines } of draw('none', values, size, locale).rows) {
          expect(lines.length).toBeLessThanOrEqual(DRAWING.nameLines)
          expect(lines.at(-1)?.value).toBeTruthy()
          for (const { text, value } of lines) {
            expect(text).not.toContain('…')
            expect(
              [text, value].filter(Boolean).join(' ').length,
            ).toBeLessThanOrEqual(characters)
          }
        }
    },
  )

  it('says what a changed fact was, where there is room', () => {
    const last = (size: FrameSize) =>
      draw('none', { photos: 4 }, size).rows[1]?.lines.at(-1)?.value
    expect(last('wide')).toBe('2 → 4')
    expect(last('narrow')).toBe('2 → 4')
    expect(last('small')).toBe('4')
  })

  it('keeps the value with the last word of the name', () => {
    expect(nameLines('Hectáreas sembradas', '4', 20)).toEqual([
      { text: 'Hectáreas', value: null },
      { text: 'sembradas', value: '4' },
    ])
    expect(nameLines('Fotos enviadas', '2', 20)).toEqual([
      { text: 'Fotos enviadas', value: '2' },
    ])
  })

  it('cuts a long name and never its value', () => {
    const lines = nameLines(
      'Meses desde que abrió la cuenta en otra cooperativa',
      'San Cristóbal',
      14,
    )
    expect(lines).toHaveLength(3)
    expect(lines.at(-1)).toEqual({ text: '', value: 'San Cristóbal' })
    expect(lines[1]?.text).toContain('…')
  })
})

describe('the paper', () => {
  it.each(SIZES)('hangs from the box and inside the drawing: %s', (size) => {
    for (const locale of LOCALES)
      for (const values of CHANGES) {
        const { slip, box, frame } = draw('none', values, size, locale)
        expect(slip.x).toBeGreaterThanOrEqual(box.x)
        expect(slip.x + slip.width).toBeLessThanOrEqual(frame.width)
        expect(slip.y).toBe(box.y + box.height)
      }
  })

  it('has a torn edge that ends where it started', () => {
    const moves = [...tornPaper(100).matchAll(/l(-?[\d.]+) (-?[\d.]+)/g)]
    const sum = (at: 1 | 2) =>
      moves.reduce((total, move) => total + Number(move[at]), 0)
    expect(sum(1)).toBeCloseTo(-100)
    expect(sum(2)).toBeCloseTo(0)
  })
})

describe('the scales', () => {
  it('put the ends of a span at the ends of the box', () => {
    const place = scaleIn({ from: -10, to: 30 }, 100, 180)
    expect([-10, 0, 30].map(place)).toEqual([100, 120, 180])
  })

  it('hold everything the reader can reach', () => {
    expect(stairSpan(inputs, threshold)).toEqual({ from: 0, to: 80 })
    expect(guessSpan(inputs)).toEqual({ from: -13, to: 46 })
  })
})
