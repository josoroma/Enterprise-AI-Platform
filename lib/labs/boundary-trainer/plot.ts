import { formatNumber } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { axisTicks } from '@/lib/labs/axis'
import {
  HISTORY,
  LETTER_WIDTH,
  TRAIL_STEPS,
} from '@/lib/labs/boundary-trainer/constants'
import type {
  Axes,
  Axis,
  Bar,
  Box,
  ClassLabel,
  Corner,
  Example,
  GroupName,
  Layout,
  Mark,
  MarkKind,
  Plot,
  TrainerState,
  Training,
} from '@/lib/labs/boundary-trainer/types'
import { countRight, toRow } from '@/lib/labs/boundary-trainer/utils'
import { isYes, type Point, type Weights } from '@/lib/labs/learning'
import { clamp, round } from '@/lib/labs/numbers'
import type { BoundaryTrainerSpec } from '@/lib/labs/schema'

export const placePoint = ({ x, y }: Point, axes: Axes, box: Box): Point => {
  const share = (value: number, { min, max }: Axis) =>
    (value - min) / (max - min)
  return {
    x: round(box.x + share(x, axes.x) * box.width),
    y: round(box.y + (1 - share(y, axes.y)) * box.height),
  }
}

/** Above 0 on the `yes` side of the line, and larger farther from it. */
const depthOf = (weights: Weights, point: Point, axes: Axes): number => {
  const [x = 0, y = 0] = toRow(point, axes)
  const [base = 0, across = 0, up = 0] = weights
  return base + across * x + up * y
}

type BoxCorner = { corner: Corner; at: Point; depth: number }

const AROUND: Corner[] = [
  'top-left',
  'top-right',
  'bottom-right',
  'bottom-left',
]

const isOnRight = (corner: Corner): boolean => corner.endsWith('right')
const isOnTop = (corner: Corner): boolean => corner.startsWith('top')

/** The corners of the box in order around it, and how deep each one is. */
const cornersOf = (weights: Weights, axes: Axes, box: Box): BoxCorner[] =>
  AROUND.map((corner) => {
    const point = {
      x: isOnRight(corner) ? axes.x.max : axes.x.min,
      y: isOnTop(corner) ? axes.y.max : axes.y.min,
    }
    return {
      corner,
      at: placePoint(point, axes, box),
      depth: depthOf(weights, point, axes),
    }
  })

const pathOf = (points: readonly Point[], isClosed: boolean): string =>
  points.length < 2
    ? ''
    : `M${points.map(({ x, y }) => `${x} ${y}`).join('L')}${isClosed ? 'Z' : ''}`

/** The line across the box and the area on each side of it. */
export const cutBox = (
  weights: Weights,
  axes: Axes,
  box: Box,
): Pick<Plot, 'yesSide' | 'noSide' | 'line'> => {
  const corners = cornersOf(weights, axes, box)
  const around = corners.flatMap((corner, index) => {
    const next = corners[(index + 1) % corners.length] ?? corner
    const isYesSide = corner.depth > 0
    const here = { at: corner.at, isYesSide, isCrossing: false }
    if (next.depth > 0 === isYesSide) return [here]
    const share = corner.depth / (corner.depth - next.depth)
    const at = {
      x: round(corner.at.x + share * (next.at.x - corner.at.x)),
      y: round(corner.at.y + share * (next.at.y - corner.at.y)),
    }
    return [here, { at, isYesSide, isCrossing: true }]
  })
  const sideOf = (isYesSide: boolean) =>
    pathOf(
      around
        .filter((item) => item.isCrossing || item.isYesSide === isYesSide)
        .map(({ at }) => at),
      true,
    )
  return {
    yesSide: sideOf(true),
    noSide: sideOf(false),
    line: pathOf(
      around.filter(({ isCrossing }) => isCrossing).map(({ at }) => at),
      false,
    ),
  }
}

/** Each class name goes in the corner of its side farthest from the line. */
export const placeLabels = (
  weights: Weights,
  axes: Axes,
  { box, labelInset }: Layout,
): ClassLabel[] => {
  const corners = cornersOf(weights, axes, box)
  return [true, false].flatMap((yes) => {
    const depthIn = ({ depth }: BoxCorner) => (yes ? depth : -depth)
    const deepest = corners.reduce((best, corner) =>
      depthIn(corner) > depthIn(best) ? corner : best,
    )
    if (depthIn(deepest) <= 0) return []
    const { at, corner } = deepest
    return [
      {
        yes,
        corner,
        x: at.x + (isOnRight(corner) ? -labelInset : labelInset),
        y: at.y + (isOnTop(corner) ? labelInset : -labelInset),
      },
    ]
  })
}

/**
 * The shortest way from a place to the line, cut where it leaves the box. A
 * line that does not turn, with both slopes at 0, has no such way.
 */
export const threadTo = (
  from: Point,
  weights: Weights,
  axes: Axes,
  box: Box,
): Point | null => {
  // How much the depth changes with one unit of the drawing.
  const slope = {
    x: (4 * (weights[1] ?? 0)) / box.width,
    y: (-4 * (weights[2] ?? 0)) / box.height,
  }
  const steepness = slope.x ** 2 + slope.y ** 2
  if (steepness === 0) return null
  const middle = {
    x: from.x - box.x - box.width / 2,
    y: from.y - box.y - box.height / 2,
  }
  const depth = (weights[0] ?? 0) + slope.x * middle.x + slope.y * middle.y
  const way = {
    x: (-depth * slope.x) / steepness,
    y: (-depth * slope.y) / steepness,
  }
  const room = (start: number, length: number, low: number, size: number) =>
    length === 0 ? 1 : ((length > 0 ? low + size : low) - start) / length
  const share = Math.min(
    1,
    room(from.x, way.x, box.x, box.width),
    room(from.y, way.y, box.y, box.height),
  )
  return { x: round(from.x + share * way.x), y: round(from.y + share * way.y) }
}

export const placeMarks = (
  spec: BoundaryTrainerSpec,
  { isTesting, changed, withBoth }: TrainerState,
  weights: Weights,
  box: Box,
): Mark[] => {
  const { axes, examples, missing, fresh } = spec
  const groups: {
    kind: MarkKind
    items: readonly Example[]
    isTraining: boolean
  }[] = [
    { kind: 'example', items: examples, isTraining: true },
    { kind: 'missing', items: missing?.examples ?? [], isTraining: withBoth },
    { kind: 'fresh', items: isTesting ? fresh : [], isTraining: false },
  ]
  return groups.flatMap(({ kind, items, isTraining }) =>
    items.map((item, index) => {
      const place = placePoint(item, axes, box)
      const isWrong = isYes(weights, toRow(item, axes)) !== item.yes
      const isRelabeled = kind === 'example' && changed.includes(index)
      return {
        id: `${kind}-${index}`,
        kind,
        index,
        ...place,
        yes: item.yes,
        isWrong,
        isRelabeled,
        thread:
          isTraining && isWrong !== isRelabeled
            ? threadTo(place, weights, axes, box)
            : null,
      }
    }),
  )
}

/** A measure with the decimals it was written with. */
export const formatMeasure = (value: number, locale: Locale): string =>
  formatNumber(value, locale, String(value).split('.')[1]?.length ?? 0)

const placeTicks = (axes: Axes, box: Box, locale: Locale): Plot['ticks'] => ({
  x: axisTicks(axes.x).values.map((value) => ({
    ...placePoint({ x: value, y: axes.y.min }, axes, box),
    text: formatMeasure(value, locale),
  })),
  y: axisTicks(axes.y).values.map((value) => ({
    ...placePoint({ x: axes.x.min, y: value }, axes, box),
    text: formatMeasure(value, locale),
  })),
})

/**
 * The name of the missing group goes on the row of the vertical axis's name, as
 * near its examples as the two names and the edge of the plot allow.
 */
export const placeGroupName = (
  { axes, missing }: BoundaryTrainerSpec,
  marks: readonly Mark[],
  { box, radius }: Layout,
  locale: Locale,
): GroupName | null => {
  const group = marks.filter(({ kind }) => kind === 'missing')
  const middle = group.reduce((sum, { x }) => sum + x / group.length, 0)
  const [center] = group.toSorted(
    (a, b) => Math.abs(a.x - middle) - Math.abs(b.x - middle),
  )
  if (!missing || !center) return null
  const widthOf = (text: string) => text.length * LETTER_WIDTH
  const half = widthOf(missing.label[locale]) / 2
  const first = box.x + widthOf(axes.y.label[locale]) + radius + half
  return {
    text: missing.label[locale],
    x: round(clamp(center.x, first, box.x + box.width - half)),
    y: box.y - 9,
    tie: {
      x: center.x,
      from: box.y - 4,
      to: round(Math.max(center.y - 2.5 * radius, box.y)),
    },
  }
}

export const drawPlot = (
  spec: BoundaryTrainerSpec,
  state: TrainerState,
  { log }: Pick<Training, 'log'>,
  /** Where the line is drawn, which may be on its way to its place. */
  weights: Weights,
  layout: Layout,
  locale: Locale,
): Plot => {
  const marks = placeMarks(spec, state, weights, layout.box)
  return {
    layout,
    ...cutBox(weights, spec.axes, layout.box),
    trail: log
      .slice(Math.max(0, state.step - TRAIL_STEPS), state.step)
      .reverse()
      .map((past) => cutBox(past, spec.axes, layout.box).line),
    labels: placeLabels(weights, spec.axes, layout),
    marks,
    groupName: placeGroupName(spec, marks, layout, locale),
    ticks: placeTicks(spec.axes, layout.box, locale),
  }
}

/** The example nearest to a place, or null when none is within reach. */
export const nearestExample = (
  place: Point,
  marks: readonly Mark[],
  reach: number,
): number | null =>
  marks
    .filter(({ kind }) => kind === 'example')
    .map(({ index, x, y }) => ({
      index,
      distance: Math.hypot(x - place.x, y - place.y),
    }))
    .filter(({ distance }) => distance <= reach)
    .sort((a, b) => a.distance - b.distance)[0]?.index ?? null

/** From left to right, as the arrow keys go through the examples. */
export const readingOrder = (examples: readonly Example[]): number[] =>
  examples
    .map(({ x, y }, index) => ({ x, y, index }))
    .sort((a, b) => a.x - b.x || a.y - b.y)
    .map(({ index }) => index)

/** How many were right after each step. A step still to come is only a mark. */
export const drawBars = (
  log: readonly Weights[],
  examples: readonly Example[],
  axes: Axes,
  step: number,
): Bar[] =>
  log.map((weights, index) => {
    const share =
      index > step ? 0 : countRight(weights, examples, axes) / examples.length
    const height = round(Math.max(share * HISTORY.height, HISTORY.minBar))
    return {
      step: index,
      x: index * HISTORY.pitch,
      y: round(HISTORY.height - height),
      height,
      when: index === step ? 'now' : index < step ? 'before' : 'ahead',
    }
  })
