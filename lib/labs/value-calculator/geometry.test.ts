import { describe, expect, it } from 'vitest'

import { LOCALES } from '@/lib/i18n/constants'
import {
  CHARACTER,
  FRAMES,
  PARTS,
  STRIP_MONTHS,
} from '@/lib/labs/value-calculator/constants'
import {
  ceilingOf,
  drawPlot,
  drawStrip,
  rungStep,
} from '@/lib/labs/value-calculator/geometry'
import type { MonthState } from '@/lib/labs/value-calculator/types'
import { monthsOf, startMonth } from '@/lib/labs/value-calculator/utils'
import { labSample } from '@/lib/testing/lab-sample'

const spec = labSample('value-calculator', 'genai-for-business')
const start = startMonth(spec)
const { volume, personCents, attemptCents } = spec

const frames = Object.entries(FRAMES).map(([name, frame]) => ({ name, frame }))

/** Every slider at its ends and where it opens, in every combination. */
const states: MonthState[] = [0, 1, 35, 50, 62, 80, 99, 100].flatMap((solved) =>
  [attemptCents.min, attemptCents.start, attemptCents.max].flatMap((attempt) =>
    [personCents.min, personCents.start, personCents.max].flatMap((person) =>
      [volume.min, volume.start, volume.max].map((cases) => ({
        ...start,
        solved,
        attemptCents: attempt,
        personCents: person,
        cases,
      })),
    ),
  ),
)

describe.each(frames)('the $name drawing', ({ frame }) => {
  it('has the area of each part stand for its dollars', () => {
    for (const state of states) {
      const unit = frame.plot / ceilingOf(spec, state)
      const { buildings } = drawPlot(spec, state, frame, 'es')
      monthsOf(spec, state).forEach((month, index) => {
        const parts = buildings[index]?.parts
        for (const id of PARTS) {
          const { width = 0, height = 0 } = parts?.[id] ?? {}
          const dollars =
            (width / frame.building) * state.cases * (height / unit)
          // The table rounds to whole dollars.
          expect(Math.abs(dollars - month[id])).toBeLessThanOrEqual(0.5001)
        }
      })
    }
  })

  it.each(LOCALES)('keeps everything inside and readable: %s', (locale) => {
    const { fontSize, width, labels } = frame
    const left = width * labels
    const pitch = (width - left) / spec.options.length
    for (const state of states) {
      const plot = drawPlot(spec, state, frame, locale)
      for (const rung of plot.rungs) {
        expect(rung.y).toBeGreaterThanOrEqual(frame.top - 0.001)
        expect(rung.label.length * fontSize * CHARACTER).toBeLessThan(left - 8)
      }
      plot.buildings.forEach((building, index) => {
        const { parts, saved, average, share } = building
        const column = left + pitch * index
        for (const box of [...Object.values(parts), saved]) {
          expect(box.x).toBeGreaterThanOrEqual(column)
          expect(box.x + box.width).toBeLessThanOrEqual(column + pitch + 0.001)
          expect(box.y).toBeGreaterThanOrEqual(frame.top - 0.001)
          expect(box.y + box.height).toBeLessThanOrEqual(plot.ground + 0.001)
          expect(Math.min(box.width, box.height)).toBeGreaterThanOrEqual(0)
        }
        // The mark of the cheapest takes the first 20 units or so.
        if (building.left) {
          const { x, y, text } = building.left
          const half = (text.length * fontSize * CHARACTER) / 2
          expect(y - fontSize).toBeGreaterThan(20)
          expect(x - half).toBeGreaterThan(column)
          expect(x + half).toBeLessThan(column + pitch)
        }
        if (share.label) {
          const { y, text } = share.label
          expect(y).toBeLessThan(average.y)
          expect(y - fontSize).toBeGreaterThanOrEqual(saved.y - 2)
          expect(text.length * fontSize * CHARACTER).toBeLessThan(
            saved.width + 2,
          )
        }
      })
    }
  })

  it('moves one edge for each slider near where it opens', () => {
    const at = (change: Partial<MonthState>) =>
      drawPlot(spec, { ...start, ...change }, frame, 'en').buildings[2]?.parts
    const before = at({})
    const solved = at({ solved: 70 })
    expect(solved?.people.width).toBeCloseTo((before?.people.width ?? 0) * 1.5)
    expect(solved?.people.height).toBe(before?.people.height)
    expect(at({ attemptCents: 10 })?.attempts.height).toBeCloseTo(
      (before?.attempts.height ?? 0) * 2,
    )
    const dearer = at({ personCents: 350 })
    expect(dearer?.people.height).toBeCloseTo(
      ((before?.people.height ?? 0) * 350) / 300,
    )
    expect(dearer?.people.width).toBe(before?.people.width)
    expect(at({ cases: 600 })?.fixed.height).toBeCloseTo(
      (before?.fixed.height ?? 0) * 2,
    )
  })

  it('leaves out the solved part of an option that solves nothing', () => {
    const [today] = drawPlot(spec, start, frame, 'es').buildings
    expect(today?.saved.width).toBe(0)
    expect(today?.share).toEqual({ label: null, check: null })
    expect(today?.parts.people.width).toBe(frame.building)
    const all = drawPlot(spec, { ...start, solved: 100 }, frame, 'es')
    expect(all.buildings[2]?.left).toBeNull()
  })
})

describe('the space of the solved cases', () => {
  it('keeps its check when the percentage does not fit', () => {
    const at = (solved: number) =>
      drawPlot(spec, { ...start, solved }, FRAMES.narrow, 'es').buildings[2]
        ?.share
    expect(at(62)?.label?.text).toBe('62%')
    expect(at(62)?.check).not.toBeNull()
    expect(at(50)?.label).toBeNull()
    expect(at(50)?.check).not.toBeNull()
    expect(at(5)).toEqual({ label: null, check: null })
  })
})

describe('rungStep', () => {
  it('gives round prices that leave room between the lines', () => {
    expect(rungStep(4.4, 5)).toBe(1)
    expect(rungStep(6.4, 5)).toBe(2)
    expect(rungStep(25, 5)).toBe(5)
    expect(rungStep(0.4, 5)).toBeCloseTo(0.1)
    for (const state of states) {
      const { rungs } = drawPlot(spec, state, FRAMES.narrow, 'es')
      expect(rungs.length).toBeGreaterThanOrEqual(2)
      const [low, next] = rungs
      expect((low?.y ?? 0) - (next?.y ?? 0)).toBeGreaterThanOrEqual(
        FRAMES.narrow.minRung - 0.001,
      )
    }
  })
})

describe('drawStrip', () => {
  it('stands the flag where the dark months end', () => {
    for (const month of [0, 1, 5, STRIP_MONTHS]) {
      const { flag, months } = drawStrip(month)
      expect(months).toHaveLength(STRIP_MONTHS)
      expect(months.lastIndexOf(true) + 1).toBe(month)
      expect(months.filter(Boolean)).toHaveLength(month)
      expect((flag ?? -1) * STRIP_MONTHS).toBeCloseTo(month)
    }
  })

  it('leaves every month dark with no flag', () => {
    const { flag, months } = drawStrip(null)
    expect(flag).toBeNull()
    expect(months).toEqual(Array(STRIP_MONTHS).fill(true))
  })
})
