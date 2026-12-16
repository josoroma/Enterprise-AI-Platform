import { describe, expect, it } from 'vitest'

import { LOCALES } from '@/lib/i18n/constants'
import {
  drawChart,
  drawRequest,
  marksUpTo,
  placeAt,
  placeByKey,
  placeOn,
  placePlot,
  reignsOf,
  spread,
  topOf,
} from '@/lib/labs/cost-meter/chart'
import { FRAMES, REQUEST_FRAMES } from '@/lib/labs/cost-meter/constants'
import type { Pose } from '@/lib/labs/cost-meter/types'
import { poseOf, startMeter } from '@/lib/labs/cost-meter/utils'
import type { CostMeterSpec } from '@/lib/labs/schema'
import { labSample } from '@/lib/testing/lab-sample'

const bill = labSample('cost-meter', 'genai-costs')
const custom = labSample('cost-meter', 'customization-tradeoffs')
const specs: [string, CostMeterSpec][] = [
  ['genai-costs', bill],
  ['customization-tradeoffs', custom],
]
const frames = Object.entries(FRAMES)

const toPoints = (text: string) =>
  text.split(' ').map((pair) => {
    const [x = NaN, y = NaN] = pair.split(',').map(Number)
    return { x, y }
  })

/** The corners of everything the reader can set, with every job. */
const posesOf = (spec: CostMeterSpec): { jobId: string; pose: Pose }[] => {
  const start = poseOf(spec, startMeter(spec))
  const { tokens, months, volume } = spec
  const pairs = (least: number, most: number) => [...new Set([least, most])]
  return spec.jobs.flatMap((job) =>
    [0, volume.step, job.requests, volume.max / 2, volume.max].flatMap(
      (requests) =>
        pairs(tokens?.fresh.min ?? 0, tokens?.fresh.max ?? 0).flatMap((fresh) =>
          pairs(tokens?.answer.min ?? 0, tokens?.answer.max ?? 0).flatMap(
            (answer) =>
              pairs(0, tokens ? 1 : 0).flatMap((cache) =>
                pairs(1, months?.max ?? 1).map((length) => ({
                  jobId: job.id,
                  pose: {
                    ...start,
                    requests,
                    months: length,
                    repeated: job.repeated ?? 0,
                    fresh,
                    answer,
                    cache,
                  },
                })),
              ),
          ),
        ),
    ),
  )
}

const chartOf = (
  spec: CostMeterSpec,
  pose: Partial<Pose> = {},
  frame: (typeof FRAMES)[keyof typeof FRAMES] = FRAMES.wide,
  jobId = spec.jobs[0]?.id ?? '',
) =>
  drawChart(
    {
      spec,
      jobId,
      pose: { ...poseOf(spec, startMeter(spec)), ...pose },
      top: topOf(spec),
      locale: 'es',
    },
    frame,
  )

describe('the axis', () => {
  it('ends where the lesson can see its crossings', () => {
    expect(specs.map(([, spec]) => topOf(spec))).toEqual([2000, 12_000])
  })

  it.each([
    [2000, [0, 500, 1000, 1500, 2000]],
    [12_000, [0, 3000, 6000, 9000, 12_000]],
    [800_000, [0, 200_000, 400_000, 600_000, 800_000]],
    [300_000, [0, 100_000, 200_000, 300_000]],
  ])('has round marks up to %d', (top, marks) => {
    expect(marksUpTo(top)).toEqual(marks)
  })
})

describe('reignsOf', () => {
  const line = (id: string, start: number, slope: number) => ({
    id,
    start,
    slope,
  })

  it('says where the lowest line changes', () => {
    expect(
      reignsOf([line('a', 0, 3), line('b', 10, 1), line('c', 30, 0)], 100),
    ).toEqual([
      { id: 'a', from: 0, to: 5 },
      { id: 'b', from: 5, to: 20 },
      { id: 'c', from: 20, to: 100 },
    ])
  })

  it('skips a line that is never the lowest', () => {
    expect(
      reignsOf([line('a', 0, 3), line('b', 40, 2), line('c', 30, 0)], 100).map(
        ({ id }) => id,
      ),
    ).toEqual(['a', 'c'])
  })

  it('has one reign when the lines cross outside the chart', () => {
    expect(reignsOf([line('a', 0, 1), line('b', 500, 0)], 100)).toEqual([
      { id: 'a', from: 0, to: 100 },
    ])
  })

  it('counts no reign of no length when lines start together', () => {
    expect(
      reignsOf([line('a', 0, 2), line('b', 0, 1)], 100).map(({ id }) => id),
    ).toEqual(['b'])
  })
})

describe('spread', () => {
  it('moves apart what is too close and stays inside', () => {
    expect(spread([10, 12, 13], 10, 0, 100)).toEqual([10, 20, 30])
    expect(spread([95, 97], 10, 0, 100)).toEqual([90, 100])
    expect(spread([10, 50], 10, 0, 100)).toEqual([10, 50])
  })
})

describe.each(frames)('the %s chart', (_, frame) => {
  const { plot, badge, volume, cost, width, height } = frame

  it.each(specs)('stays inside its drawing in %s', (__, spec) => {
    for (const locale of LOCALES)
      for (const { jobId, pose } of posesOf(spec)) {
        const picture = drawChart(
          { spec, jobId, pose, top: topOf(spec), locale },
          frame,
        )
        const inside = (x: number, y: number, reach: number) => {
          expect(x).toBeGreaterThanOrEqual(reach)
          expect(x).toBeLessThanOrEqual(width - reach)
          expect(y).toBeGreaterThanOrEqual(reach)
          expect(y).toBeLessThanOrEqual(height - reach)
        }
        for (const { points, badge: spot, clock, dot } of picture.lines) {
          for (const { x, y } of toPoints(points)) inside(x, y, 0)
          inside(spot.x, spot.y, badge.radius + 0.75)
          if (clock) inside(clock.x, clock.y, badge.radius)
          if (dot) expect(dot.y).toBeGreaterThanOrEqual(plot.top - 0.01)
        }
        // The cheapest line never leaves the axis, whatever the reader does.
        for (const { x, y } of toPoints(picture.floor)) {
          expect(x).toBeGreaterThanOrEqual(plot.left)
          expect(x).toBeLessThanOrEqual(plot.right)
          expect(y).toBeGreaterThanOrEqual(plot.top)
          expect(y).toBeLessThanOrEqual(plot.bottom)
        }
        const { cursor } = picture
        expect(cursor.x).toBeGreaterThanOrEqual(plot.left)
        expect(cursor.x).toBeLessThanOrEqual(plot.right)
        inside(cursor.volumeX, volume.y, volume.height / 2)
        expect(cursor.volumeX + volume.width / 2).toBeLessThanOrEqual(width)
        expect(cursor.volumeX - volume.width / 2).toBeGreaterThanOrEqual(0)
        inside(cost.width / 2, cursor.costY, cost.height / 2)
      }
  })

  it.each(specs)('keeps the letters apart in %s', (__, spec) => {
    for (const { jobId, pose } of posesOf(spec)) {
      const spots = chartOf(spec, pose, frame, jobId).lines.map(
        (line) => line.badge,
      )
      for (const [at, a] of spots.entries())
        for (const b of spots.slice(at + 1))
          expect(Math.hypot(a.x - b.x, a.y - b.y)).toBeGreaterThanOrEqual(
            2 * badge.radius,
          )
    }
  })

  it.each(specs)(
    'leaves room around the number of the reader in %s',
    (__, spec) => {
      for (let place = 0; place <= spec.volume.max; place += spec.volume.step) {
        const { xTicks, yTicks, cursor } = chartOf(
          spec,
          { requests: place },
          frame,
        )
        for (const { x } of xTicks)
          expect(Math.abs(x - cursor.volumeX)).toBeGreaterThanOrEqual(
            volume.clear,
          )
        for (const { y } of yTicks)
          expect(Math.abs(y - cursor.y)).toBeGreaterThan(cost.height / 2)
        // At least one number of each axis is left, so it can still be read.
        expect(xTicks.length).toBeGreaterThan(0)
        expect(yTicks.length).toBeGreaterThan(1)
      }
    },
  )

  it('marks every place where the cheapest plan changes', () => {
    const place = placeOn(frame, bill.volume.max, topOf(bill))
    const [crossing, ...rest] = chartOf(bill, {}, frame).crossings
    expect(rest).toEqual([])
    expect(crossing?.x).toBeCloseTo(place.x(300_000), 6)
    expect(crossing?.y).toBeCloseTo(place.y(900), 6)
    expect(chartOf(custom, {}, frame).crossings).toHaveLength(2)
    const [cached] = chartOf(bill, { cache: 1 }, frame).crossings
    expect(cached?.x).toBeCloseTo(place.x(900 / 0.00165), 6)
  })

  it('puts the part the reader drags over the plot', () => {
    const styles = placePlot(frame, '--wide')
    const percent = (name: string) => parseFloat(styles[`--wide-${name}`] ?? '')
    expect((percent('left') * width) / 100).toBeCloseTo(plot.left, 6)
    expect((percent('width') * width) / 100).toBeCloseTo(
      plot.right - plot.left,
      6,
    )
    const foot = ((percent('top') + percent('height')) * height) / 100
    expect(foot).toBeGreaterThan(plot.bottom)
    expect(foot).toBeLessThanOrEqual(height)
  })
})

describe('the lines', () => {
  it('turn with the cache, and the one that answers later does not', () => {
    const before = chartOf(bill)
    const after = chartOf(bill, { cache: 1 })
    const dotOf = (picture: typeof before, id: string) =>
      picture.lines.find((line) => line.id === id)?.dot?.y ?? NaN
    expect(dotOf(after, 'standard')).toBeGreaterThan(dotOf(before, 'standard'))
    expect(dotOf(after, 'batch')).toBe(dotOf(before, 'batch'))
    expect(dotOf(after, 'reserved')).toBe(dotOf(before, 'reserved'))
  })

  it('carry a clock only when somebody waits for a later answer', () => {
    const clocks = (jobId: string) =>
      chartOf(bill, {}, FRAMES.wide, jobId).lines.filter(({ clock }) => clock)
    expect(clocks('chat').map(({ id }) => id)).toEqual(['batch'])
    expect(clocks('nightly')).toEqual([])
  })

  it('have no dot where they are above the chart', () => {
    const { lines } = chartOf(bill, { requests: bill.volume.max })
    const dots = lines.filter(({ dot }) => dot).map(({ id }) => id)
    expect(dots).toEqual(['batch', 'reserved'])
  })

  it('have their name under the chart only where it fits', () => {
    const reignsAt = (frame: (typeof FRAMES)[keyof typeof FRAMES]) =>
      chartOf(bill, {}, frame).reigns.map(({ name, isTight }) => [
        name,
        isTight,
      ])
    expect(reignsAt(FRAMES.wide)).toEqual([
      ['Estándar', false],
      ['Capacidad reservada', false],
    ])
    // On a phone the second one fits, but not with the text of the narrowest.
    expect(reignsAt(FRAMES.narrow)).toEqual([
      ['Estándar', false],
      ['Capacidad reservada', true],
    ])
    expect(
      chartOf(custom, {}, FRAMES.narrow).reigns.map(({ name }) => name),
    ).toEqual([null, null, null])
  })

  it('show both winners of a tie', () => {
    const { lines, reigns } = chartOf(bill, { requests: 300_000 })
    const cheapest = lines.filter(({ isCheapest }) => isCheapest)
    expect(cheapest.map(({ id }) => id)).toEqual(['standard', 'reserved'])
    expect(reigns.map(({ isHere }) => isHere)).toEqual([true, true])
  })
})

describe.each(Object.entries(REQUEST_FRAMES))('the %s request', (_, frame) => {
  const poses = posesOf(bill)

  it('fits with the longest lengths, and keeps its scale', () => {
    const widest = Math.max(
      ...poses.flatMap(({ pose }) =>
        drawRequest(bill, pose, frame).parts.map(({ x, width }) => x + width),
      ),
    )
    expect(widest).toBeLessThanOrEqual(frame.width + 1e-9)
    expect(widest).toBeGreaterThan(0.95 * frame.width)
    for (const { pose } of poses)
      for (const { height } of drawRequest(bill, pose, frame).parts)
        expect(height).toBeLessThanOrEqual(frame.block)
  })

  it('has as much area as money', () => {
    const { parts } = drawRequest(bill, poseOf(bill, startMeter(bill)), frame)
    const areas = parts.map(({ width, height }) => width * height)
    const [repeated = NaN, fresh = NaN, answer = NaN] = areas
    expect(repeated / fresh).toBeCloseTo(3, 6)
    expect(answer / fresh).toBeCloseTo(2, 6)
  })

  it('shows what the repeated part would cost without the cache', () => {
    const pose = poseOf(bill, startMeter(bill))
    const [before] = drawRequest(bill, pose, frame).parts
    const [after] = drawRequest(bill, { ...pose, cache: 1 }, frame).parts
    expect(before?.fullHeight).toBeNull()
    expect(after?.fullHeight).toBeCloseTo(before?.height ?? NaN, 6)
    expect(after?.height).toBeLessThan((before?.height ?? NaN) / 2)
  })

  it('draws nothing for a job that repeats nothing', () => {
    const pose = { ...poseOf(bill, startMeter(bill)), repeated: 0 }
    const [repeated, fresh] = drawRequest(bill, pose, frame).parts
    expect(repeated).toMatchObject({ width: 0, leader: null })
    expect(fresh?.x).toBe(0)
  })

  it('keeps each leader over its own words', () => {
    for (const { pose } of poses)
      for (const { leader, labelX } of drawRequest(bill, pose, frame).parts) {
        if (!leader) continue
        const foot = Number(/H([\d.]+)/.exec(leader)?.[1])
        expect(foot).toBeGreaterThan(labelX)
        expect(foot).toBeLessThan(labelX + frame.labelWidth)
      }
  })
})

describe('the place of the slider', () => {
  const plot = { left: 100, width: 800 }

  it('is the one nearest to a pointer, and never off the axis', () => {
    expect(placeAt(100, plot, 80)).toBe(0)
    expect(placeAt(404, plot, 80)).toBe(30)
    expect(placeAt(406, plot, 80)).toBe(31)
    expect(placeAt(-50, plot, 80)).toBe(0)
    expect(placeAt(2000, plot, 80)).toBe(80)
    expect(placeAt(50, { left: 0, width: 0 }, 80)).toBe(0)
  })

  it('follows the keys of a slider and leaves the others to the page', () => {
    const keys = [
      'ArrowLeft',
      'ArrowDown',
      'ArrowRight',
      'ArrowUp',
      'PageDown',
      'PageUp',
      'Home',
      'End',
    ]
    expect(keys.map((key) => placeByKey(20, key, 80))).toEqual([
      19, 19, 21, 21, 12, 28, 0, 80,
    ])
    expect(placeByKey(80, 'ArrowRight', 80)).toBe(80)
    expect(placeByKey(0, 'PageDown', 80)).toBe(0)
    expect(placeByKey(20, 'Tab', 80)).toBeNull()
  })
})
