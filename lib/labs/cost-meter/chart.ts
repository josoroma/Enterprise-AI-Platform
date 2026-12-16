import type { Locale } from '@/lib/i18n/types'
import { ROUND_STEPS, ROUND_TOPS } from '@/lib/labs/cost-meter/constants'
import type {
  ChartPicture,
  CostLine,
  Frame,
  LineView,
  PartView,
  Plan,
  Point,
  Pose,
  Reign,
  ReignView,
  RequestFrame,
  RequestPicture,
  RequestPrice,
} from '@/lib/labs/cost-meter/types'
import {
  firstWin,
  planCost,
  poseOf,
  priceAt,
  startMeter,
  volumeStops,
  waysOf,
} from '@/lib/labs/cost-meter/utils'
import { clamp, round } from '@/lib/labs/numbers'
import type { CostMeterSpec } from '@/lib/labs/schema'

/**
 * How far along its line a plan that answers too late carries its clock: near
 * its letter, and away from the volumes where the jobs and the crossings are.
 */
const CLOCK_AT = 0.88

const roundUp = (value: number, choices: readonly number[]): number => {
  const scale = 10 ** Math.floor(Math.log10(value))
  const share = value / scale
  // A hair of room, so 12,000 / 4 is 3,000 and not the next one.
  return (choices.find((item) => item >= share - 1e-9) ?? 10) * scale
}

/** Four marks or fewer after the zero, at round numbers. */
export const marksUpTo = (top: number): number[] => {
  const step = roundUp(top / 4, ROUND_STEPS)
  return Array.from(
    { length: Math.floor(top / step + 1e-9) + 1 },
    (_, at) => at * step,
  )
}

export const lineOf = (
  plan: Plan,
  months: number,
  request: RequestPrice,
): CostLine => {
  const start = planCost(plan, 0, months, request)
  const slope = planCost(plan, 1, months, request) - start
  return { id: plan.id, start, slope }
}

const costAt = ({ start, slope }: CostLine, requests: number): number =>
  start + slope * requests

/**
 * The top of the cost axis. It stays where it is while the reader works, so a
 * line that turns is a price that changed and never a new scale. The crossing
 * of the challenge opens near the middle, the cheapest line always fits, and a
 * line that costs much more leaves through the top.
 */
export const topOf = (spec: CostMeterSpec): number => {
  const { volume, months, tokens, jobs, goal } = spec
  const pose = poseOf(spec, startMeter(spec))
  const request = priceAt(spec, pose)
  const longest = priceAt(spec, {
    ...pose,
    repeated: Math.max(...jobs.map(({ repeated = 0 }) => repeated)),
    fresh: tokens?.fresh.max ?? 0,
    answer: tokens?.answer.max ?? 0,
  })
  const [first] = jobs
  const strictest = jobs.find(({ isLive }) => isLive) ?? first
  if (!first || !strictest) throw new Error('The lab has no job')
  const running = (job: typeof first) =>
    waysOf(spec, job).filter(({ isLate }) => !isLate)
  const highest = Math.min(
    ...running(strictest).map((way) =>
      planCost(way, volume.max, months?.max ?? 1, longest),
    ),
  )
  const atStart = running(first)
  const at = atStart.findIndex(({ id }) => id === goal)
  const win = firstWin(volumeStops(volume), atStart, at, pose.months, request)
  const wanted = atStart[at]
  const crossing =
    win === undefined || !wanted
      ? 0
      : planCost(wanted, win, pose.months, request)
  return roundUp(Math.max(1.05 * highest, 2.2 * crossing), ROUND_TOPS)
}

/** Which line is the lowest, from no requests to the most. */
export const reignsOf = (lines: readonly CostLine[], max: number): Reign[] => {
  const [first] = [...lines].sort(
    (a, b) => a.start - b.start || a.slope - b.slope,
  )
  const reigns: Reign[] = []
  let current = first
  let from = 0
  while (current) {
    const { id, start, slope } = current
    const [next] = lines
      .filter((line) => line.slope < slope)
      .map((line) => ({
        line,
        at: (line.start - start) / (slope - line.slope),
      }))
      .filter(({ at }) => at < max)
      .sort((a, b) => a.at - b.at || a.line.slope - b.line.slope)
    if (!next) {
      reigns.push({ id, from, to: max })
      return reigns
    }
    if (next.at > from) reigns.push({ id, from, to: next.at })
    from = next.at
    current = next.line
  }
  return reigns
}

/** Keeps places, in order, at least a gap apart and inside their limits. */
export const spread = (
  places: readonly number[],
  gap: number,
  min: number,
  max: number,
): number[] => {
  const apart = places.reduce<number[]>(
    (all, place) => [...all, Math.max(place, (all.at(-1) ?? min - gap) + gap)],
    [],
  )
  return apart.reduceRight<number[]>(
    (all, place) => [Math.min(place, (all[0] ?? max + gap) - gap), ...all],
    [],
  )
}

const toText = (points: readonly Point[]): string =>
  points.map(({ x, y }) => `${round(x)},${round(y)}`).join(' ')

/** Places a volume and a cost on a frame. */
export const placeOn = ({ plot }: Frame, max: number, top: number) => ({
  x: (requests: number) =>
    plot.left + (requests / max) * (plot.right - plot.left),
  y: (cost: number) => plot.bottom - (cost / top) * (plot.bottom - plot.top),
})

/** The middle of something this wide, moved as little as needed to fit. */
const keepInside = (middle: number, size: number, from: number, to: number) =>
  clamp(middle, from + size / 2, to - size / 2)

type ChartInput = {
  spec: CostMeterSpec
  jobId: string
  pose: Pose
  /** Where the cost axis ends, from `topOf`. */
  top: number
  locale: Locale
}

export const drawChart = (
  { spec, jobId, pose, top, locale }: ChartInput,
  frame: Frame,
): ChartPicture => {
  const { plot, badge, volume, cost, width } = frame
  const { max } = spec.volume
  const { x, y } = placeOn(frame, max, top)
  const job = spec.jobs.find(({ id }) => id === jobId) ?? spec.jobs[0]
  if (!job) throw new Error('The lab has no job')
  const request = priceAt(spec, pose)
  const all = waysOf(spec, job).map((way) => ({
    way,
    line: lineOf(way, pose.months, request),
  }))
  const running = all.filter(({ way }) => !way.isLate)
  const reigns = reignsOf(
    running.map(({ line }) => line),
    max,
  )
  const floorAt = (requests: number) =>
    Math.min(...running.map(({ line }) => costAt(line, requests)))
  const here = { x: x(pose.requests), y: y(floorAt(pose.requests)) }

  // A line that leaves through the top goes on as it was, up to its letter.
  const beyond = (top * (plot.bottom - badge.top)) / (plot.bottom - plot.top)
  const ends = all.map(({ way, line }) => {
    const leaves = costAt(line, max) > top
    const at = leaves ? clamp((beyond - line.start) / line.slope, 0, max) : max
    return { way, line, leaves, end: { x: x(at), y: y(costAt(line, at)) } }
  })
  const above = ends
    .filter(({ leaves }) => leaves)
    .sort((a, b) => a.end.x - b.end.x)
  const beside = ends
    .filter(({ leaves }) => !leaves)
    .sort((a, b) => a.end.y - b.end.y)
  const badges = new Map<string, Point>([
    ...spread(
      above.map(({ end }) => end.x),
      badge.gap,
      plot.left + badge.radius,
      plot.right - 2,
    ).map((place, at): [string, Point] => [
      above[at]?.way.id ?? '',
      { x: place, y: badge.top },
    ]),
    ...spread(
      beside.map(({ end }) => end.y),
      badge.gap,
      plot.top + badge.radius,
      plot.bottom - badge.radius,
    ).map((place, at): [string, Point] => [
      beside[at]?.way.id ?? '',
      { x: badge.right, y: place },
    ]),
  ])

  const lines = ends.map(({ way, line, end }): LineView => {
    const spot = badges.get(way.id) ?? end
    const start = { x: plot.left, y: y(Math.min(line.start, top)) }
    const now = costAt(line, pose.requests)
    return {
      id: way.id,
      letter: way.letter,
      dash: way.dash,
      isLate: way.isLate,
      isCheapest:
        !way.isLate && Math.abs(now - floorAt(pose.requests)) <= 0.005,
      points: toText([start, end, spot]),
      badge: spot,
      clock: way.isLate
        ? {
            x: start.x + CLOCK_AT * (end.x - start.x),
            y: start.y + CLOCK_AT * (end.y - start.y),
          }
        : null,
      dot: now > top ? null : { x: here.x, y: y(now) },
    }
  })

  const bends = reigns.map(({ from }) => ({ x: x(from), y: y(floorAt(from)) }))
  const floor = [...bends, { x: plot.right, y: y(floorAt(max)) }]
  const marks = marksUpTo(max)
  const apart = (plot.right - plot.left) / (marks.length - 1)
  const every = apart < volume.width + 8 ? 2 : 1
  const xTicks = marks
    .filter((_, at) => at % every === 0)
    .map((value) => ({ value, x: x(value) }))
  // The zero stands on the axis, away from the word beside the strip.
  const yTicks = marksUpTo(top).map((value) => ({
    value,
    y: y(value) - (value === 0 ? 3 : 0),
  }))
  const volumeX = keepInside(here.x, volume.width, 0, width)

  return {
    frame,
    lines,
    floor: toText(floor),
    ground: toText([
      ...floor,
      { x: plot.right, y: plot.bottom },
      { x: plot.left, y: plot.bottom },
    ]),
    crossings: bends.slice(1),
    reigns: reigns.map(({ id, from, to }): ReignView => {
      const way = all.find((item) => item.line.id === id)?.way
      const size = x(to) - x(from)
      const name = way?.name[locale] ?? ''
      const fits = (character: number) =>
        (name.length + 3) * character <= size - 4
      return {
        id,
        x: x(from),
        width: size,
        letter: size >= 18 ? (way?.letter ?? null) : null,
        name: fits(frame.characterFrom19) ? name : null,
        isTight: !fits(frame.character),
        isHere: pose.requests >= from - 0.5 && pose.requests <= to + 0.5,
      }
    }),
    cursor: {
      ...here,
      volumeX,
      costY: keepInside(
        here.y,
        cost.height,
        plot.top - cost.height / 2,
        plot.bottom + 1,
      ),
    },
    // The numbers of the reader's own place cover the ones of the axis.
    xTicks: xTicks.filter((tick) => Math.abs(tick.x - volumeX) >= volume.clear),
    yTicks: yTicks.filter(
      (tick) => Math.abs(tick.y - here.y) >= cost.height / 2 + 6,
    ),
  }
}

/** The widest a request can be, so every block keeps the same scale. */
const mostTokens = ({ tokens, jobs }: CostMeterSpec): number =>
  Math.max(...jobs.map(({ repeated = 0 }) => repeated)) +
  (tokens?.fresh.max ?? 0) +
  (tokens?.answer.max ?? 0)

/**
 * One request as three blocks: the width is the tokens, the height is what each
 * token costs, so the area is the money.
 */
export const drawRequest = (
  spec: CostMeterSpec,
  pose: Pose,
  frame: RequestFrame,
): RequestPicture => {
  const { input, cached, output } = spec.tokens?.price ?? {
    input: 1,
    cached: 1,
    output: 1,
  }
  const wide = (frame.width - 2 * frame.space) / mostTokens(spec)
  const tall = frame.block / Math.max(input, output)
  const repeatedPrice = input + (cached - input) * pose.cache
  const blocks = [
    { id: 'repeated', tokens: pose.repeated, price: repeatedPrice },
    { id: 'fresh', tokens: pose.fresh, price: input },
    { id: 'answer', tokens: pose.answer, price: output },
  ] as const
  let x = 0
  const parts = blocks.map(({ id, tokens, price }, at): PartView => {
    const width = tokens * wide
    const labelX = frame.labels[at] ?? 0
    const middle = x + width / 2
    const foot = Math.min(
      Math.max(middle, labelX + 5),
      labelX + frame.labelWidth - 5,
    )
    // The words of a part start to its right, so the part that is farther
    // right turns first and the two leaders never cross.
    const turn = frame.block + (at === 2 ? 0.4 : 0.7) * frame.leader
    const part = {
      id,
      x,
      width,
      height: Math.max(tokens > 0 ? 1.5 : 0, price * tall),
      fullHeight: pose.cache > 0 && id === 'repeated' ? input * tall : null,
      leader:
        width > 0
          ? `M${middle} ${frame.block + 2}V${turn}H${foot}V${frame.block + frame.leader}`
          : null,
      labelX,
    }
    if (width > 0) x += width + frame.space
    return part
  })
  return { frame, parts }
}

/** The place of the slider under a point of the plot. */
export const placeAt = (
  clientX: number,
  { left, width }: { left: number; width: number },
  places: number,
): number => {
  const share = width > 0 ? (clientX - left) / width : 0
  return Math.round(clamp(share, 0, 1) * places)
}

/** The keys of a slider. Null when a key does not move it. */
export const placeByKey = (
  place: number,
  key: string,
  places: number,
): number | null => {
  const far = Math.max(1, Math.round(places / 10))
  const next: Record<string, number> = {
    ArrowLeft: place - 1,
    ArrowDown: place - 1,
    ArrowRight: place + 1,
    ArrowUp: place + 1,
    PageDown: place - far,
    PageUp: place + far,
    Home: 0,
    End: places,
  }
  const to = next[key]
  return to === undefined ? null : clamp(to, 0, places)
}

/** Where the plot is inside its drawing, for the part the reader drags. */
export const placePlot = (
  { plot, volume, width, height }: Frame,
  name: '--narrow' | '--wide',
): Record<string, string> => {
  const foot = volume.y + volume.height / 2
  return {
    [`${name}-left`]: `${(100 * plot.left) / width}%`,
    [`${name}-width`]: `${(100 * (plot.right - plot.left)) / width}%`,
    [`${name}-top`]: `${(100 * plot.top) / height}%`,
    [`${name}-height`]: `${(100 * (foot - plot.top)) / height}%`,
  }
}
