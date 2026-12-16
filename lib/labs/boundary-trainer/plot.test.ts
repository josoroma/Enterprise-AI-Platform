import { describe, expect, it } from 'vitest'

import { LOCALES } from '@/lib/i18n/constants'
import {
  HISTORY,
  LAYOUTS,
  LETTER_WIDTH,
  START,
} from '@/lib/labs/boundary-trainer/constants'
import {
  cutBox,
  drawBars,
  drawPlot,
  formatMeasure,
  nearestExample,
  placeLabels,
  placeMarks,
  placePoint,
  readingOrder,
  threadTo,
} from '@/lib/labs/boundary-trainer/plot'
import type { Plot, TrainerState } from '@/lib/labs/boundary-trainer/types'
import {
  chooseGroups,
  startTrainer,
  toggleLabel,
  trainFor,
} from '@/lib/labs/boundary-trainer/utils'
import type { Point } from '@/lib/labs/learning'
import type { BoundaryTrainerSpec } from '@/lib/labs/schema'
import { labSample } from '@/lib/testing/lab-sample'

const one = labSample(
  'boundary-trainer',
  'learning-from-data',
  'rule-from-examples',
)
const two = labSample(
  'boundary-trainer',
  'learning-from-data',
  'missing-examples',
)
const { narrow } = LAYOUTS

const draw = (
  spec: BoundaryTrainerSpec,
  state: TrainerState,
  size: keyof typeof LAYOUTS = 'narrow',
): Plot => {
  const training = trainFor(spec, state)
  return drawPlot(spec, state, training, training.line, LAYOUTS[size], 'es')
}

/** The points of a path made of straight lines. */
const pointsOf = (path: string): Point[] =>
  [...path.matchAll(/(-?[\d.]+) (-?[\d.]+)/g)].map(([, x, y]) => ({
    x: Number(x),
    y: Number(y),
  }))

const isInside = ({ x, y }: Point, { box }: Plot['layout']): boolean =>
  x >= box.x && x <= box.x + box.width && y >= box.y && y <= box.y + box.height

describe.each(['narrow', 'wide'] as const)('the %s plot', (size) => {
  const layout = LAYOUTS[size]
  const changed = [3, 4, 6].reduce(toggleLabel, startTrainer(one))
  const trainings: [string, BoundaryTrainerSpec, TrainerState][] = [
    ['the examples', one, { ...startTrainer(one), isTesting: true }],
    ['changed labels', one, { ...changed, isTesting: true }],
    ['the first group', two, startTrainer(two)],
    ['both groups', two, chooseGroups(two, startTrainer(two), true)],
  ]

  it.each(trainings)(
    'stays inside its box at every step of training on %s',
    (_, spec, state) => {
      trainFor(spec, state).log.forEach((_weights, step) => {
        const plot = draw(spec, { ...state, step }, size)
        const line = pointsOf(plot.line)
        expect(line).toHaveLength(2)
        expect(plot.trail).toHaveLength(Math.min(step, 2))
        const places = [
          ...line,
          ...plot.trail.flatMap(pointsOf),
          ...pointsOf(plot.yesSide),
          ...pointsOf(plot.noSide),
          ...plot.labels,
          ...plot.marks,
          ...plot.marks.flatMap(({ thread }) => thread ?? []),
        ]
        expect(places.filter((place) => !isInside(place, layout))).toEqual([])
        expect(JSON.stringify(plot)).not.toMatch(/null,"y"|NaN|Infinity/)
        expect(plot.labels.map(({ yes }) => yes)).toEqual([true, false])
      })
    },
  )

  it('keeps every number and name inside the drawing', () => {
    const { ticks } = draw(one, startTrainer(one), size)
    expect(ticks.x.map(({ text }) => text)).toEqual([
      '2',
      '4',
      '6',
      '8',
      '10',
      '12',
    ])
    expect(ticks.y.map(({ text }) => text)).toEqual([
      '8',
      '10',
      '12',
      '14',
      '16',
    ])
    expect(layout.box.x + layout.box.width + 7).toBeLessThanOrEqual(
      layout.width,
    )
    expect(layout.box.y + layout.box.height + layout.nameOffset).toBeLessThan(
      layout.height,
    )
  })

  it('keeps the name of the missing group off the line and the other names', () => {
    const both = chooseGroups(two, startTrainer(two), true)
    trainFor(two, both).log.forEach((_weights, step) => {
      const { groupName, marks } = draw(two, { ...both, step }, size)
      if (!groupName) throw new Error('The missing group has no name')
      const { text, x, y, tie } = groupName
      const widthOf = (name: string) => name.length * LETTER_WIDTH
      const { box } = layout
      expect(y).toBeLessThan(box.y)
      expect(x - widthOf(text) / 2).toBeGreaterThan(
        box.x + widthOf(two.axes.y.label.es),
      )
      expect(x + widthOf(text) / 2).toBeLessThanOrEqual(box.x + box.width)
      // It points at one of its own examples, and stops above its ring.
      const tied = marks.find(
        ({ kind, x }) => kind === 'missing' && x === tie.x,
      )
      expect((tied?.y ?? 0) - tie.to).toBeGreaterThan(layout.radius + 5)
      expect(tie.to).toBeGreaterThan(tie.from)
    })
    expect(draw(one, startTrainer(one), size).groupName).toBeNull()
  })

  it('tells any two examples apart', () => {
    const { marks } = draw(two, startTrainer(two), size)
    marks.forEach((mark, index) =>
      marks.slice(index + 1).forEach((other) => {
        const distance = Math.hypot(mark.x - other.x, mark.y - other.y)
        expect(distance).toBeGreaterThan(2 * layout.radius)
      }),
    )
  })
})

describe('the parts of the plot', () => {
  it('puts the smallest values at the bottom left', () => {
    const { axes } = one
    const { box } = narrow
    expect(placePoint({ x: 2, y: 7 }, axes, box)).toEqual({
      x: box.x,
      y: box.y + box.height,
    })
    expect(placePoint({ x: 12, y: 17 }, axes, box)).toEqual({
      x: box.x + box.width,
      y: box.y,
    })
  })

  it('has one side only when the line is outside the box', () => {
    const { line, yesSide, noSide } = cutBox([9, 1, 1], one.axes, narrow.box)
    expect(line).toBe('')
    expect(noSide).toBe('')
    expect(pointsOf(yesSide)).toHaveLength(4)
    expect(
      placeLabels([9, 1, 1], one.axes, narrow).map(({ yes }) => yes),
    ).toEqual([true])
  })

  it('names each side in its deepest corner', () => {
    const cornersAt = (state: TrainerState, spec = one) =>
      draw(spec, state).labels.map(({ corner }) => corner)
    const start = startTrainer(one)
    expect(cornersAt(start)).toEqual(['bottom-right', 'top-left'])
    expect(cornersAt({ ...start, step: 6 })).toEqual([
      'bottom-left',
      'top-right',
    ])
    const both = chooseGroups(two, startTrainer(two), true)
    expect(cornersAt({ ...both, step: 30 }, two)).toEqual([
      'top-left',
      'bottom-right',
    ])
  })

  it('ties to the line only what trains it and is on the wrong side', () => {
    const tied = (spec: BoundaryTrainerSpec, state: TrainerState) =>
      draw(spec, state)
        .marks.filter(({ thread }) => thread)
        .map(({ id }) => id)
    const start = startTrainer(one)
    expect(tied(one, start)).toHaveLength(11)
    expect(tied(one, { ...start, isTesting: true })).toHaveLength(11)
    expect(tied(one, { ...start, step: 6 })).toEqual([])
    // The second farm is all wrong, and nothing in it trains the line.
    const open = startTrainer(two)
    expect(draw(two, open).marks.filter(({ isWrong }) => isWrong)).toHaveLength(
      4,
    )
    expect(tied(two, open)).toEqual([])
    expect(tied(two, chooseGroups(two, open, true))).toHaveLength(4)
  })

  it('follows the label it was given, right or wrong', () => {
    const state = { ...toggleLabel(startTrainer(one), 0), step: 30 }
    const mark = draw(one, state).marks[0]
    expect(mark).toMatchObject({ isRelabeled: true, isWrong: false })
    expect(mark?.thread).not.toBeNull()
  })

  it('draws a thread straight to the line and no farther than the box', () => {
    const { axes } = one
    const { box } = narrow
    // x = 7, the middle of the axis.
    expect(threadTo({ x: 60, y: 90 }, [0, 1, 0], axes, box)).toEqual({
      x: box.x + box.width / 2,
      y: 90,
    })
    expect(threadTo({ x: 60, y: 90 }, [9, 1, 0], axes, box)).toEqual({
      x: box.x,
      y: 90,
    })
    expect(threadTo({ x: 60, y: 90 }, [1, 0, 0], axes, box)).toBeNull()
  })

  it('shows the new cases only while testing', () => {
    const kinds = (isTesting: boolean) =>
      placeMarks(
        one,
        { ...startTrainer(one), isTesting },
        START,
        narrow.box,
      ).filter(({ kind }) => kind === 'fresh')
    expect(kinds(false)).toHaveLength(0)
    expect(kinds(true)).toHaveLength(4)
  })

  it('gives a tap to the nearest example within reach', () => {
    const { marks } = draw(one, startTrainer(one))
    const target = marks[4]
    if (!target) throw new Error('There is no fifth example')
    const tap = (dx: number, dy: number) =>
      nearestExample(
        { x: target.x + dx, y: target.y + dy },
        marks,
        narrow.reach,
      )
    expect(tap(0, 0)).toBe(4)
    expect(tap(4, -20)).toBe(4)
    expect(tap(0, -60)).toBeNull()
  })

  it('goes through the examples from left to right', () => {
    const order = readingOrder(one.examples).map(
      (index) => one.examples[index]?.x ?? 0,
    )
    expect(order).toEqual([...order].sort((a, b) => a - b))
    expect(order).toHaveLength(14)
  })

  it('writes a measure with the decimals it came with', () => {
    for (const locale of LOCALES) {
      expect(formatMeasure(5.9, locale)).toBe('5.9')
      expect(formatMeasure(8, locale)).toBe('8')
    }
  })

  it('draws a bar for each step so far', () => {
    const { log } = trainFor(one, startTrainer(one))
    const bars = drawBars(log, one.examples, one.axes, 6)
    expect(bars).toHaveLength(31)
    expect(bars.slice(0, 7).map(({ height }) => height)).toEqual(
      [3, 6, 10, 11, 13, 13, 14].map((right) =>
        Number(((right / 14) * HISTORY.height).toFixed(2)),
      ),
    )
    expect(bars.map(({ when }) => when).indexOf('now')).toBe(6)
    for (const { height } of bars.slice(7)) expect(height).toBe(HISTORY.minBar)
    for (const { y, height } of bars)
      expect(y + height).toBeCloseTo(HISTORY.height)
  })
})
