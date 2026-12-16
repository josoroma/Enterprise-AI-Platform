import type { Frame, Point, Trip } from '@/lib/labs/error-report/types'
import { round } from '@/lib/labs/numbers'

/** Points on each curve. Enough for the line through them to look round. */
const CURVE_POINTS = 14

export const heightOf = ({ top, gap }: Frame, roads: number): number =>
  2 * top + (roads - 1) * gap

export const roadY = ({ top, gap }: Frame, index: number): number =>
  top + index * gap

/** The way the result comes in, to the edge of the receiver. */
export const traceEntry = (frame: Frame, roads: number): Point[] => {
  const { agent, entry } = frame
  const height = heightOf(frame, roads)
  const y = height / 2
  return entry === 'bottom'
    ? [
        [agent.x, height],
        [agent.x, y + agent.size / 2],
      ]
    : [
        [0, y],
        [agent.x - agent.size / 2, y],
      ]
}

/** One road, from the receiver to the edge of the node at its end. */
export const traceRoad = (
  frame: Frame,
  roads: number,
  index: number,
): Point[] => {
  const { agent, lead, bend, node } = frame
  const doorX = agent.x + agent.size / 2
  const startX = doorX + lead
  const startY = heightOf(frame, roads) / 2
  const y = roadY(frame, index)
  const middle = (startX + bend) / 2
  const curve = Array.from({ length: CURVE_POINTS + 1 }, (_, step): Point => {
    const t = step / CURVE_POINTS
    const u = 1 - t
    return [
      round(
        u ** 3 * startX +
          3 * u * u * t * middle +
          3 * u * t * t * middle +
          t ** 3 * bend,
      ),
      round((u ** 3 + 3 * u * u * t) * startY + (3 * u * t * t + t ** 3) * y),
    ]
  })
  return [[doorX, startY], ...curve, [node.x - node.radius, y]]
}

export const toPath = (points: readonly Point[]): string =>
  points.map(([x, y], index) => `${index ? 'L' : 'M'}${x} ${y}`).join('')

const lengthOf = (points: readonly Point[]): number =>
  points.reduce((sum, [x, y], index) => {
    const before = points[index - 1]
    return before ? sum + Math.hypot(x - before[0], y - before[1]) : sum
  }, 0)

/** The first part of a line, up to a length. */
const cutLine = (points: readonly Point[], length: number): Point[] => {
  const kept: Point[] = points.slice(0, 1)
  let left = length
  for (const [index, point] of points.entries()) {
    const before = points[index - 1]
    if (!before || left <= 0) continue
    const step = Math.hypot(point[0] - before[0], point[1] - before[1])
    const share = step === 0 ? 1 : Math.min(1, left / step)
    kept.push([
      round(before[0] + (point[0] - before[0]) * share),
      round(before[1] + (point[1] - before[1]) * share),
    ])
    left -= step
  }
  return kept
}

/**
 * Follows the result from where it comes in to the end of a road. With more
 * than one lap it comes back to the receiver and goes again. Once it has been
 * at the end, the whole road stays marked behind it.
 */
export const followResult = (
  frame: Frame,
  roads: number,
  index: number,
  laps: number,
  at: number,
): Trip => {
  const entry = traceEntry(frame, roads)
  const { x, size } = frame.agent
  const door: Point = [x + size / 2, heightOf(frame, roads) / 2]
  const inside: Point = [x, door[1]]
  const road = traceRoad(frame, roads, index)
  const out = [inside, ...road]
  const first = [...entry, ...out]
  const legs = [
    first,
    ...Array.from({ length: laps - 1 }, () => [out.toReversed(), out]).flat(),
  ]
  const lengths = legs.map(lengthOf)
  let left = at * lengths.reduce((sum, length) => sum + length, 0)
  let leg = 0
  while (leg < legs.length - 1 && left >= (lengths[leg] ?? 0)) {
    left -= lengths[leg] ?? 0
    leg += 1
  }
  const isOver = at >= 1
  const way = isOver ? (legs[leg] ?? []) : cutLine(legs[leg] ?? [], left)
  return {
    place: way.at(-1) ?? door,
    trail: leg === 0 && !isOver ? way : first,
    arrivals: isOver ? laps : Math.ceil(leg / 2),
  }
}
