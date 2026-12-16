import { describe, expect, it } from 'vitest'

import { FRAMES, SIDES } from '@/lib/labs/error-report/constants'
import {
  followResult,
  heightOf,
  roadY,
  toPath,
  traceRoad,
} from '@/lib/labs/error-report/roads'
import type { Frame } from '@/lib/labs/error-report/types'
import { LOCALES } from '@/lib/i18n/constants'
import { labSample } from '@/lib/testing/lab-sample'

const SPECS = [
  labSample('error-report', 'tool-errors'),
  labSample('error-report', 'error-propagation'),
]

describe.each(Object.entries(FRAMES))('the %s drawing', (_, frame: Frame) => {
  it.each([4, 5])('keeps %i roads inside, in order and apart', (roads) => {
    const height = heightOf(frame, roads)
    for (let index = 0; index < roads; index += 1) {
      const y = roadY(frame, index)
      expect(y - frame.node.radius - 6).toBeGreaterThanOrEqual(0)
      expect(y + frame.node.radius).toBeLessThanOrEqual(height)
      const points = traceRoad(frame, roads, index)
      expect(points.at(-1)).toEqual([frame.node.x - frame.node.radius, y])
      for (const [at, [x, pointY]] of points.entries()) {
        expect(x).toBeGreaterThanOrEqual(points[at - 1]?.[0] ?? 0)
        expect(pointY).toBeGreaterThanOrEqual(0)
        expect(pointY).toBeLessThanOrEqual(height)
      }
    }
    // Two nodes never touch, and the two lines of a label fit in a road.
    expect(frame.gap).toBeGreaterThan(2 * frame.node.radius + 8)
    expect(frame.gap).toBeGreaterThan(frame.fontSize + frame.noteSize + 8)
    expect(frame.barrier).toBeGreaterThanOrEqual(frame.bend)
    expect(frame.barrier).toBeLessThan(frame.node.x - frame.node.radius)
  })

  it('has room for every label and every name', () => {
    // Figtree in semibold takes about 0.54 of its size for each letter.
    const letter = 0.54 * frame.fontSize
    for (const spec of SPECS)
      for (const locale of LOCALES) {
        for (const { label } of spec.moves)
          expect(
            frame.textX + label[locale].length * letter,
          ).toBeLessThanOrEqual(frame.width + 12)
        const name = SIDES[spec.from].name[locale]
        expect((name.length * letter) / 2).toBeLessThanOrEqual(
          frame.agent.x + 4,
        )
      }
  })

  it('takes the result in, to the agent and down its road', () => {
    const start = followResult(frame, 5, 1, 1, 0)
    expect(start.arrivals).toBe(0)
    expect(start.place).toEqual(
      frame.entry === 'bottom'
        ? [frame.agent.x, heightOf(frame, 5)]
        : [0, heightOf(frame, 5) / 2],
    )
    const end = followResult(frame, 5, 1, 1, 1)
    expect(end.arrivals).toBe(1)
    expect(end.place).toEqual([
      frame.node.x - frame.node.radius,
      roadY(frame, 1),
    ])
    expect(toPath(end.trail)).not.toContain('NaN')
  })

  it('goes back and tries again as often as it says', () => {
    const seen = Array.from({ length: 201 }, (_, step) =>
      followResult(frame, 5, 1, 3, step / 200),
    )
    const arrivals = seen.map((trip) => trip.arrivals)
    expect(new Set(arrivals)).toEqual(new Set([0, 1, 2, 3]))
    expect(arrivals).toEqual(arrivals.toSorted())
    for (const { place, arrivals: times, trail } of seen) {
      expect(place[0]).toBeGreaterThanOrEqual(0)
      expect(place[0]).toBeLessThanOrEqual(frame.node.x)
      if (times > 0) expect(trail.at(-1)?.[1]).toBe(roadY(frame, 1))
    }
  })
})
