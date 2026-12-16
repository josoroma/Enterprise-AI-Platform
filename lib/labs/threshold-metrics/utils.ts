import { formatMoney, formatNumber, formatPercent } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { fillText } from '@/lib/i18n/utils'
import { clamp, round } from '@/lib/labs/numbers'
import { onlyLowest } from '@/lib/labs/rules'
import type { ThresholdMetricsSpec } from '@/lib/labs/schema'
import { wrapLines } from '@/lib/labs/text'
import {
  BOXES,
  KEY_SIZE,
  LIMITS,
  LINE_TRANSITION,
  THRESHOLD_METRICS_TEXT as TEXT,
  THRESHOLDS,
} from '@/lib/labs/threshold-metrics/constants'
import type {
  BoxId,
  BoxView,
  Cases,
  Costs,
  CostView,
  Counts,
  Frame,
  LineDrawing,
  MarkGroup,
  MetricView,
  Plan,
  Point,
  SeasonState,
  SeasonView,
} from '@/lib/labs/threshold-metrics/types'

const sum = (values: readonly number[]) =>
  values.reduce((total, value) => total + value, 0)

/** The four boxes when everything from `tenths` / 10 up raises an alert. */
export const sortCases = ({ hits, others }: Cases, tenths: number): Counts => {
  const found = hits.filter((score) => score >= tenths * 10).length
  const falseAlarms = sum(others.slice(tenths))
  return {
    found,
    missed: hits.length - found,
    falseAlarms,
    calm: sum(others) - falseAlarms,
  }
}

export const measure = (cases: Cases, costs: Costs, tenths: number) => {
  const { found, missed, falseAlarms, calm } = sortCases(cases, tenths)
  const alerts = found + falseAlarms
  const precision = alerts ? found / alerts : 0
  const recall = found / (found + missed)
  return {
    accuracy: (found + calm) / (found + missed + falseAlarms + calm),
    precision,
    recall,
    f1: found ? (2 * precision * recall) / (precision + recall) : 0,
    cost: alerts * costs.perAlert + missed * costs.perMiss,
  }
}

/** The paper that always says no: never an alert, so every hit is missed. */
export const measurePaper = ({ hits, others }: Cases, costs: Costs) => ({
  accuracy: sum(others) / (sum(others) + hits.length),
  recall: 0,
  cost: hits.length * costs.perMiss,
})

/** The threshold with the lowest cost. The proof checks that there is one. */
export const cheapestThreshold = (
  cases: Cases,
  costs: Costs,
): number | undefined => {
  const at = onlyLowest(
    THRESHOLDS.map((tenths) => measure(cases, costs, tenths).cost),
  )
  return at === undefined ? undefined : THRESHOLDS[at]
}

export const startSeason = ({ start }: { start: number }): SeasonState => ({
  tenths: start,
  from: null,
  isPaper: false,
  isWrong: false,
  isSolved: false,
})

const limitTenths = (tenths: number): number =>
  clamp(Math.round(tenths), LIMITS.min, LIMITS.max)

/** Moving the line clears the answer given, but not a challenge already met. */
export const moveLine = (state: SeasonState, tenths: number): SeasonState => {
  const next = limitTenths(tenths)
  return next === state.tenths
    ? state
    : { ...state, tenths: next, from: state.tenths, isWrong: false }
}

/** The line where it is now, given as the answer. */
export const answerLine = (
  state: SeasonState,
  spec: ThresholdMetricsSpec,
): SeasonState => {
  const isRight = state.tenths === cheapestThreshold(spec, spec.costs)
  return {
    ...state,
    isWrong: !isRight,
    isSolved: state.isSolved || isRight,
  }
}

/** Where a key takes the line, or null for the keys it leaves to the page. */
export const lineByKey = (tenths: number, key: string): number | null => {
  switch (key) {
    case 'ArrowLeft':
    case 'ArrowDown':
      return limitTenths(tenths - 1)
    case 'ArrowRight':
    case 'ArrowUp':
      return limitTenths(tenths + 1)
    case 'Home':
      return LIMITS.min
    case 'End':
      return LIMITS.max
    default:
      return null
  }
}

/** The threshold nearest to a place on the plot, which goes from 0 to 1. */
export const lineAt = (
  clientX: number,
  { left, width }: Pick<DOMRect, 'left' | 'width'>,
): number => limitTenths(width === 0 ? 0 : ((clientX - left) / width) * 10)

/** How many of the cases that matter fall in each tenth. */
const countByTenth = (hits: readonly number[]): number[] =>
  Array.from(
    { length: 10 },
    (_, tenth) =>
      hits.filter((score) => Math.min(Math.floor(score / 10), 9) === tenth)
        .length,
  )

type Marks = Frame['hit'] | Frame['other']

const rowsOf = (count: number, { columns }: Marks): number =>
  Math.ceil(count / columns)

/**
 * The centers of a stack of marks on one tenth of the axis. It grows away from
 * the axis, up or down, and the last row is centered.
 */
export const stackMarks = (
  count: number,
  marks: Marks,
  base: Point,
  direction: 1 | -1,
): Point[] =>
  Array.from({ length: count }, (_, index) => {
    const row = Math.floor(index / marks.columns)
    const inRow = Math.min(count - row * marks.columns, marks.columns)
    return {
      x: base.x + ((index % marks.columns) - (inRow - 1) / 2) * marks.x,
      y: base.y + direction * (marks.half + row * marks.y),
    }
  })

const diamonds = (points: Point[], half: number): string =>
  points
    .map(
      ({ x, y }) =>
        `M${round(x)} ${round(y - half)}l${half} ${half}l${-half} ${half}l${-half} ${-half}z`,
    )
    .join('')

/** Each dot is a line with no length and round ends, drawn by its stroke. */
const dots = (points: Point[]): string =>
  points.map(({ x, y }) => `M${round(x)} ${round(y)}h.01`).join('')

const distance = (a: Point, b: Point): number =>
  Math.hypot(a.x - b.x, a.y - b.y)

/** The place `length` away from one point in the direction of another. */
const toward = (from: Point, to: Point, length: number): Point => {
  const share = length === 0 ? 0 : length / distance(from, to)
  return {
    x: from.x + (to.x - from.x) * share,
    y: from.y + (to.y - from.y) * share,
  }
}

const write = ({ x, y }: Point): string => `${round(x)} ${round(y)}`

/**
 * A path through some corners, rounded where there is room for it. It always
 * has the same commands, so Motion can turn one shape into another.
 */
export const roundedPath = (
  corners: readonly Point[],
  radius: number,
  isClosed: boolean,
): string =>
  corners
    .map((corner, index) => {
      const before = corners.at(index - 1) ?? corner
      const after = corners[(index + 1) % corners.length] ?? corner
      const isEnd = !isClosed && (index === 0 || index === corners.length - 1)
      const turn = isEnd
        ? 0
        : Math.min(
            radius,
            distance(corner, before) / 2,
            distance(corner, after) / 2,
          )
      const start = toward(corner, before, turn)
      const end = toward(corner, after, turn)
      return `${index === 0 ? 'M' : 'L'}${write(start)}Q${write(corner)} ${write(end)}`
    })
    .join('') + (isClosed ? 'Z' : '')

/** Where a tenth of the scores starts on the axis. */
const placeTenth = ({ margin, tenth }: Frame, tenths: number): number =>
  margin + tenths * tenth

const drawRuler = (frame: Frame, axis: number): string => {
  const ticks = Array.from(
    { length: 11 },
    (_, tenths) => `M${round(placeTenth(frame, tenths))} ${round(axis - 3)}v6`,
  )
  return `M${round(placeTenth(frame, 0))} ${round(axis)}H${round(placeTenth(frame, 10))}${ticks.join('')}`
}

/** The drawing of some cases, except what moves with the line. */
export const planSeason = (
  frame: Frame,
  {
    hits,
    others,
    words,
  }: Pick<ThresholdMetricsSpec, 'hits' | 'others' | 'words'>,
  locale: Locale,
): Plan => {
  const hit = wrapLines(words.hit[locale], frame.wordLength, 2)
  const other = wrapLines(words.other[locale], frame.wordLength, 2)
  const byTenth = countByTenth(hits)
  const rowHeight = (counts: readonly number[], marks: Marks): number => {
    const rows = rowsOf(Math.max(...counts), marks)
    return (
      2 * frame.padding +
      (rows === 0 ? 0 : (rows - 1) * marks.y + 2 * marks.half)
    )
  }
  const isSide = frame.label === 0
  const moreLines = (Math.max(hit.length, other.length) - 1) * frame.lineHeight
  const label = isSide ? 0 : frame.label + moreLines
  const minRow = isSide ? frame.minRow + moreLines : 0
  const top = frame.header
  const upperStep = top + label
  const upperEnd = upperStep + Math.max(minRow, rowHeight(byTenth, frame.hit))
  const lowerStart = upperEnd + frame.axis
  const lowerStep =
    lowerStart + Math.max(minRow, rowHeight(others, frame.other))
  const bottom = lowerStep + label
  const axis = upperEnd + frame.axis / 2
  const middle = (tenth: number): number =>
    frame.margin + (tenth + 0.5) * frame.tenth
  const left = frame.labelInset
  const right = isSide
    ? frame.width - frame.margin + frame.labelInset
    : frame.width / 2 + frame.gap + frame.labelInset
  const lower = isSide ? lowerStart : lowerStep
  const marks = [
    ...byTenth.map((count, tenth): MarkGroup => {
      const base = { x: middle(tenth), y: upperEnd - frame.padding }
      const points = stackMarks(count, frame.hit, base, -1)
      return { isHit: true, tenth, path: diamonds(points, frame.hit.half) }
    }),
    ...others.map((count, tenth): MarkGroup => {
      const base = { x: middle(tenth), y: lowerStart + frame.padding }
      const points = stackMarks(count, frame.other, base, 1)
      return { isHit: false, tenth, path: dots(points) }
    }),
  ].filter(({ path }) => path !== '')
  return {
    frame,
    height: bottom + 1,
    top,
    upperStep,
    upperEnd,
    axis,
    ruler: drawRuler(frame, axis),
    ends: {
      zero: frame.margin - frame.axisGap,
      one: frame.margin + 10 * frame.tenth + frame.axisGap,
    },
    lowerStart,
    lowerStep,
    bottom,
    marks,
    labels: {
      missed: { x: left, y: top },
      found: { x: right, y: top },
      calm: { x: left, y: lower },
      falseAlarms: { x: right, y: lower },
    },
    words: { hit, other },
  }
}

/** Where the line and the four boxes are. */
export const drawLine = (
  { frame, top, upperStep, upperEnd, lowerStart, lowerStep, bottom }: Plan,
  tenths: number,
): LineDrawing => {
  const { width, gap, radius, handle } = frame
  const x = placeTenth(frame, tenths)
  // Names above and below the marks keep their place, and the line bends to
  // reach them. Names at the sides leave it straight.
  const signpost = frame.label === 0 ? x : width / 2
  const bend = Math.sign(x - signpost) * gap
  const box = (
    side: 1 | -1,
    outer: number,
    step: number,
    inner: number,
  ): string => {
    const edge = side === 1 ? width : 0
    const turn = step - side * bend * Math.sign(inner - outer)
    return roundedPath(
      [
        { x: edge, y: outer },
        { x: signpost + side * gap, y: outer },
        { x: signpost + side * gap, y: turn },
        { x: x + side * gap, y: turn },
        { x: x + side * gap, y: inner },
        { x: edge, y: inner },
      ],
      radius,
      true,
    )
  }
  return {
    x,
    signpost,
    handle: clamp(x, handle.width / 2, width - handle.width / 2),
    path: roundedPath(
      [
        { x: signpost, y: 0 },
        { x: signpost, y: upperStep },
        { x, y: upperStep },
        { x, y: lowerStep },
        { x: signpost, y: lowerStep },
        { x: signpost, y: bottom },
      ],
      radius,
      false,
    ),
    boxes: {
      missed: box(-1, top, upperStep, upperEnd),
      found: box(1, top, upperStep, upperEnd),
      calm: box(-1, bottom, lowerStep, lowerStart),
      falseAlarms: box(1, bottom, lowerStep, lowerStart),
    },
  }
}

/** Where each piece of a box's name goes. */
export const placeName = (
  { frame, labels }: Plan,
  id: BoxId,
  count: string,
) => {
  const corner = labels[id]
  const { fontSize, countSize, lineHeight } = frame
  const countY = corner.y + countSize + 2
  const nameY = countY + lineHeight + 2
  const wordsY = nameY + lineHeight
  // The icon and the mark of the cases share a column before the words.
  const icon = corner.x + 5
  const isHit = id === 'missed' || id === 'found'
  const markY = wordsY - fontSize * 0.34
  return {
    corner,
    countY,
    // JetBrains Mono is 0.6 as wide as it is tall.
    noteX: corner.x + count.length * countSize * 0.6 + 8,
    nameY,
    wordsY,
    textX: corner.x + 16,
    iconY: nameY - fontSize * 0.34,
    mark: isHit
      ? diamonds([{ x: icon, y: markY }], KEY_SIZE.hit)
      : dots([{ x: icon, y: markY }]),
  }
}

/**
 * The plot as a share of the drawing, and what holds the line as a share of the
 * plot, in CSS variables with a prefix. The handle stops at the edge of the
 * drawing, off the center of the line, so its reach is a little wider.
 */
export const placePlot = (
  plan: Plan,
  prefix: string,
): Record<string, string> => {
  const { frame, height, axis, upperStep, lowerStep } = plan
  const { x, handle } = drawLine(plan, LIMITS.max)
  const reach = frame.handle.width + 2 * Math.abs(x - handle)
  const percent = (part: number, all: number) => `${round((part / all) * 100)}%`
  return {
    [`${prefix}-left`]: percent(frame.margin, frame.width),
    [`${prefix}-width`]: percent(10 * frame.tenth, frame.width),
    [`${prefix}-top`]: percent(upperStep, height),
    [`${prefix}-height`]: percent(lowerStep - upperStep, height),
    [`${prefix}-reach`]: percent(reach, 10 * frame.tenth),
    [`${prefix}-axis`]: percent(axis - upperStep, lowerStep - upperStep),
  }
}

/**
 * How long a tenth waits for the line to reach it, in seconds, when the line
 * goes past several of them.
 */
export const waitForLine = (
  tenth: number,
  { tenths, from }: Pick<SeasonState, 'tenths' | 'from'>,
): number => {
  if (from === null) return 0
  const passed = tenths > from ? tenth - from : from - 1 - tenth
  const all = Math.abs(tenths - from)
  return passed < 0 || passed >= all
    ? 0
    : (passed / all) * LINE_TRANSITION.duration
}

const formatTenths = (tenths: number, locale: Locale): string =>
  formatNumber(tenths / 10, locale, 1)

const dollars = (value: number, locale: Locale): string =>
  formatMoney(value, locale, 0)

/** What one move changed in a box: "+14", or nothing. */
const describeChange = (change: number): string | null =>
  change === 0 ? null : `${change > 0 ? '+' : '−'}${Math.abs(change)}`

const viewBoxes = (
  spec: ThresholdMetricsSpec,
  { tenths, from, isPaper }: SeasonState,
  locale: Locale,
): BoxView[] => {
  const counts = sortCases(spec, tenths)
  const before = from === null ? counts : sortCases(spec, from)
  const paper: Counts = {
    missed: spec.hits.length,
    found: 0,
    calm: sum(spec.others),
    falseAlarms: 0,
  }
  return BOXES.map((box) => ({
    ...box,
    count: formatNumber(counts[box.id], locale),
    note: isPaper
      ? fillText(TEXT.paperCount[locale], { count: paper[box.id] })
      : describeChange(counts[box.id] - before[box.id]),
    name: TEXT[box.id][locale],
  }))
}

const viewCost = (
  { costs, words, ...spec }: ThresholdMetricsSpec,
  { tenths, isPaper }: SeasonState,
  locale: Locale,
): CostView => {
  const totals = THRESHOLDS.map((place) => measure(spec, costs, place).cost)
  const paper = measurePaper(spec, costs)
  const longest = Math.max(paper.cost, ...totals)
  const { found, falseAlarms, missed } = sortCases(spec, tenths)
  const alerts = found + falseAlarms
  const multiply = (
    text: 'sum' | 'paperSum',
    count: number,
    each: number,
  ): string =>
    fillText(TEXT[text][locale], {
      count: formatNumber(count, locale),
      number: formatNumber(each, locale),
      money: dollars(each, locale),
      result: formatNumber(count * each, locale),
      total: dollars(count * each, locale),
    })
  return {
    total: dollars(measure(spec, costs, tenths).cost, locale),
    alerts: (alerts * costs.perAlert) / longest,
    perMiss: costs.perMiss / longest,
    missed,
    parts: [
      {
        id: 'alerts',
        name: words.alert[locale],
        sum: multiply('sum', alerts, costs.perAlert),
      },
      {
        id: 'missed',
        name: fillText(TEXT.noAlertFor[locale], { hit: words.hit[locale] }),
        sum: multiply('sum', missed, costs.perMiss),
      },
    ],
    paper: isPaper
      ? {
          sum: multiply('paperSum', spec.hits.length, costs.perMiss),
          missed: spec.hits.length,
        }
      : null,
  }
}

const viewMetrics = (
  spec: ThresholdMetricsSpec,
  { tenths, isPaper }: SeasonState,
  locale: Locale,
): MetricView[] => {
  const { found, falseAlarms, calm } = sortCases(spec, tenths)
  const { accuracy, precision, recall, f1 } = measure(spec, spec.costs, tenths)
  const paper = measurePaper(spec, spec.costs)
  const alerts = found + falseAlarms
  const hits = spec.hits.length
  const metrics: MetricView[] = [
    {
      id: 'accuracy',
      value: formatPercent(accuracy, 1),
      detail: fillText(TEXT.accuracyOf[locale], {
        right: found + calm,
        total: hits + sum(spec.others),
        things: spec.words.things[locale],
      }),
      paper: formatPercent(paper.accuracy, 1),
    },
    {
      id: 'precision',
      value: alerts ? formatPercent(precision, 1) : TEXT.noValue[locale],
      detail: fillText(
        TEXT[alerts === 1 ? 'precisionOfOne' : 'precisionOf'][locale],
        { found, alerts },
      ),
      // With no alerts there is nothing to divide by.
      paper: TEXT.neverWarns[locale],
    },
    {
      id: 'recall',
      value: formatPercent(recall, 1),
      detail: fillText(TEXT.recallOf[locale], { found, hits }),
      paper: formatPercent(paper.recall, 1),
    },
    {
      id: 'f1',
      value: formatNumber(f1, locale, 2),
      detail: TEXT.f1Of[locale],
      paper: formatNumber(0, locale, 2),
    },
  ]
  return isPaper
    ? metrics
    : metrics.map((metric) => ({ ...metric, paper: null }))
}

const describeReading = (
  spec: ThresholdMetricsSpec,
  { tenths, isPaper, isWrong }: SeasonState,
  locale: Locale,
): string => {
  const { found, falseAlarms, missed } = sortCases(spec, tenths)
  const { accuracy, cost } = measure(spec, spec.costs, tenths)
  const paper = measurePaper(spec, spec.costs)
  const alerts = found + falseAlarms
  const hits = spec.hits.length
  const values = {
    t: formatTenths(tenths, locale),
    accuracy: formatPercent(accuracy, 1),
    cost: dollars(cost, locale),
    things: spec.words.things[locale],
    paper: formatPercent(paper.accuracy, 1),
    paperCost: dollars(paper.cost, locale),
    hits,
  }
  if (isWrong)
    return fillText(TEXT.readWrong[locale], {
      ...values,
      alertsCost: dollars(alerts * spec.costs.perAlert, locale),
      missedCost: dollars(missed * spec.costs.perMiss, locale),
    })
  if (isPaper)
    return fillText(
      TEXT[accuracy === paper.accuracy ? 'readSame' : 'readPaper'][locale],
      { ...values, missed },
    )
  const warns =
    alerts === 0 ? 'warnsNever' : falseAlarms === 0 ? 'warnsRight' : 'warns'
  const misses =
    missed === 0 ? 'missesNone' : missed === 1 ? 'missesOne' : 'misses'
  return fillText(TEXT.read[locale], {
    ...values,
    warns: fillText(TEXT[warns][locale], {
      times: fillText(TEXT[alerts === 1 ? 'once' : 'times'][locale], {
        count: alerts,
      }),
      found,
      falseAlarms,
    }),
    misses: fillText(TEXT[misses][locale], { ...values, count: missed }),
  })
}

const describeGoal = (
  spec: ThresholdMetricsSpec,
  { isSolved }: SeasonState,
  locale: Locale,
): string => {
  const best = cheapestThreshold(spec, spec.costs)
  if (!isSolved || best === undefined) return TEXT.goal[locale]
  const { cost, accuracy } = measure(spec, spec.costs, best)
  const paper = measurePaper(spec, spec.costs)
  return fillText(TEXT.goalMet[locale], {
    t: formatTenths(best, locale),
    cost: dollars(cost, locale),
    accuracy: formatPercent(accuracy, 1),
    paper: formatPercent(paper.accuracy, 1),
    paperCost: dollars(paper.cost, locale),
  })
}

const describePicture = (
  spec: ThresholdMetricsSpec,
  { tenths, isPaper }: SeasonState,
  locale: Locale,
): string => {
  const others = sum(spec.others)
  const values = {
    ...sortCases(spec, tenths),
    t: formatTenths(tenths, locale),
    hits: spec.hits.length,
    others,
    total: spec.hits.length + others,
    things: spec.words.things[locale],
    hit: spec.words.hit[locale],
    other: spec.words.other[locale],
  }
  return [TEXT.picture[locale], ...(isPaper ? [TEXT.picturePaper[locale]] : [])]
    .map((text) => fillText(text, values))
    .join(' ')
}

export const viewSeason = (
  spec: ThresholdMetricsSpec,
  state: SeasonState,
  locale: Locale,
): SeasonView => ({
  threshold: formatTenths(state.tenths, locale),
  boxes: viewBoxes(spec, state, locale),
  picture: describePicture(spec, state, locale),
  cost: viewCost(spec, state, locale),
  metrics: viewMetrics(spec, state, locale),
  reading: describeReading(spec, state, locale),
  goal: describeGoal(spec, state, locale),
})
