import { SHARES } from '@/lib/labs/agent-loop/constants'
import type { Leg, Outcome, Point, Track } from '@/lib/labs/agent-loop/types'

/** Points on each quarter turn. Enough for the line through them to look round. */
const TURN_POINTS = 10

const turn = (
  [x, y]: Point,
  radius: number,
  from: number,
  to: number,
): Point[] =>
  Array.from({ length: TURN_POINTS + 1 }, (_, index) => {
    const angle = ((from + ((to - from) * index) / TURN_POINTS) * Math.PI) / 180
    return [x + radius * Math.cos(angle), y + radius * Math.sin(angle)]
  })

/** The center of each tool. They hang from the straight stretch, evenly. */
export const placeTools = (track: Track, tools: number): number[] => {
  const { left, right, corner, tool } = track
  const gap = Math.min(
    tool.gap,
    (right - left - 2 * corner) / Math.max(1, tools - 1),
  )
  return Array.from(
    { length: tools },
    (_, index) => (left + right) / 2 + (index - (tools - 1) / 2) * gap,
  )
}

/** How many letters of a tool's name fit on a line before the next tool. */
export const fitName = (track: Track, tools: number): number => {
  const [first = 0, second = first + track.tool.gap] = placeTools(track, tools)
  return Math.floor((second - first) / (track.fontSize / 2))
}

/**
 * The way of one call, clockwise: from the door of the model, through it, to
 * the application, past the gate, to a tool and back. A call that waits ends at
 * the gate, and a rejected one goes back the way it came.
 */
export const traceCall = (
  track: Track,
  /** The center of the tool it goes to. */
  tool: number,
  outcome: Outcome,
): Leg[] => {
  const { left, right, top, bottom, corner, model, app, stop, gate } = track
  // Right next to the model, on the side each call comes back to.
  const door: Point = [model - stop.width / 2 - 14, top]
  const turned: Point = [model + stop.width / 2 + 14, top]
  const touch: Point = [tool, track.tool.y - track.tool.radius]
  const enter: Leg = { points: [door, [model, top]], until: SHARES.model }
  const ask: Leg = {
    points: [
      [model, top],
      [app, top],
    ],
    until: SHARES.app,
  }
  const check: Leg = {
    points: [
      [app, top],
      ...turn([right - corner, top + corner], corner, -90, 0),
      [right, gate.wait],
    ],
    until: SHARES.gate,
  }
  if (outcome === 'asks') return [enter, ask, check]
  if (outcome === 'rejected')
    return [
      enter,
      ask,
      check,
      {
        points: [...check.points.toReversed(), turned],
        until: SHARES.turned,
      },
    ]
  return [
    enter,
    ask,
    check,
    {
      points: [
        [right, gate.wait],
        ...turn([right - corner, bottom - corner], corner, 0, 90),
        [tool, bottom],
        touch,
      ],
      until: SHARES.tool,
    },
    {
      points: [
        touch,
        [tool, bottom],
        ...turn([left + corner, bottom - corner], corner, 90, 180),
        ...turn([left + corner, top + corner], corner, 180, 270),
        door,
      ],
      until: 1,
    },
  ]
}

/** The share of its lap at which a call stops. */
export const endOfCall = (outcome: Outcome): number =>
  outcome === 'asks' ? SHARES.gate : outcome === 'rejected' ? SHARES.turned : 1

const distance = ([x, y]: Point, [toX, toY]: Point): number =>
  Math.hypot(toX - x, toY - y)

/** The first part of a line, up to a share of its length. */
const cutLine = (points: readonly Point[], share: number): Point[] => {
  const lengths = points.map((point, index) =>
    distance(points[index - 1] ?? point, point),
  )
  let left = share * lengths.reduce((sum, length) => sum + length, 0)
  const kept: Point[] = points.slice(0, 1)
  for (const [index, point] of points.entries()) {
    const before = points[index - 1]
    const length = lengths[index] ?? 0
    if (!before || length === 0) continue
    if (left >= length) {
      kept.push(point)
      left -= length
      continue
    }
    if (left > 0)
      kept.push([
        before[0] + ((point[0] - before[0]) * left) / length,
        before[1] + ((point[1] - before[1]) * left) / length,
      ])
    break
  }
  return kept
}

/**
 * Where a call is, and the way it has come since it left the model. The stretch
 * into the model belongs to the lap before, so it is not part of the way.
 */
export const followCall = (
  legs: readonly Leg[],
  at: number,
): { way: Point[]; place: Point } => {
  const lines = legs.map(({ points, until }, index) => {
    const from = legs[index - 1]?.until ?? 0
    return at > from || index === 0
      ? cutLine(points, Math.min(1, (at - from) / (until - from)))
      : []
  })
  return {
    way: lines.slice(1).flat(),
    place: lines.flat().at(-1) ?? [0, 0],
  }
}

/** Which of the two arrows along the road the call has gone past. */
export const passArrows = (
  { left, top, bottom, model, app }: Track,
  way: readonly Point[],
): { top: boolean; left: boolean } => ({
  top: way.some(([x]) => x > (model + app) / 2),
  left: way.some(([x, y]) => x < left + 1 && y < (top + bottom) / 2),
})

/** The bead of each lap it may take, in a centered row. */
export const placeBeads = ({ count }: Track, laps: number): number[] =>
  Array.from(
    { length: laps },
    (_, index) => count.x + (index - (laps - 1) / 2) * count.gap,
  )
