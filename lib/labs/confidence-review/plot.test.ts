import { describe, expect, it } from 'vitest'

import { FRAMES } from '@/lib/labs/confidence-review/constants'
import {
  floorOf,
  heightOf,
  placeOf,
  plotBands,
} from '@/lib/labs/confidence-review/plot'
import type { Mark } from '@/lib/labs/confidence-review/types'
import { drawRandom, marksOf } from '@/lib/labs/confidence-review/utils'
import { labSample } from '@/lib/testing/lab-sample'

const SPECS = ['human-review', 'data-extraction-case'].map((lesson) =>
  labSample('confidence-review', lesson),
)

/** Where each dot or cross starts. */
const startsOf = (d: string) =>
  [...d.matchAll(/M([\d.]+) ([\d.]+)/g)].map(([, x, y]) => ({
    x: Number(x),
    y: Number(y),
  }))

describe.each(Object.entries(FRAMES))('the %s drawing', (_, frame) => {
  it('keeps every mark in its band, on its side of the line', () => {
    const samples = SPECS.flatMap((spec) =>
      spec.groups.flatMap((group): Mark[][] => [
        marksOf(group),
        drawRandom(spec, group),
      ]),
    )
    for (const marks of samples) {
      const bands = plotBands(frame, marks, 80)
      let drawn = 0
      for (const { band, right, wrong } of bands) {
        const from = placeOf(frame, 60 + band * 5)
        const to = placeOf(frame, 65 + band * 5)
        const places = [
          ...startsOf(right).map((at) => ({ ...at, size: frame.dot.size })),
          ...startsOf(wrong).map(({ x, y }) => ({
            x: x + frame.cross.size / 2,
            y: y + frame.cross.size / 2,
            size: frame.cross.size,
          })),
        ]
        drawn += places.length
        for (const { x, y, size } of places) {
          expect(x - size / 2).toBeGreaterThan(from)
          expect(x + size / 2).toBeLessThan(to)
          expect(y - size / 2).toBeGreaterThan(frame.top - 1)
          expect(y + size / 2).toBeLessThan(heightOf(frame) - frame.axis + 1)
        }
        for (const { y } of startsOf(right))
          expect(y).toBeLessThan(floorOf(frame))
        for (const { y } of startsOf(wrong))
          expect(y).toBeGreaterThan(floorOf(frame))
      }
      expect(drawn).toBe(marks.length)
    }
  })

  it('splits the bands at the threshold', () => {
    const passing = (threshold: number) =>
      plotBands(frame, [], threshold).filter(({ isPassing }) => isPassing)
        .length
    expect([60, 80, 95, 100].map(passing)).toEqual([8, 4, 1, 0])
    expect(placeOf(frame, 60)).toBe(frame.margin)
    expect(placeOf(frame, 100)).toBe(frame.width - frame.margin)
  })
})
