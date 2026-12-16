import {
  BENDS,
  LETTERS,
  NEED,
  SHARES,
} from '@/lib/labs/research-team/constants'
import type {
  Board,
  Dot,
  Flight,
  PartView,
  Plan,
  Point,
  TeamDrawing,
} from '@/lib/labs/research-team/types'
import { clamp, round } from '@/lib/labs/numbers'

/** Parts in a row of the map, and rows in it. */
const SIDE = 3

/** Half the space between two parts. */
const MARGIN = 1.75

const cornerAt = ({ map }: Board, row: number, column: number): Point => {
  const [x = 0, y = 0] = BENDS[row]?.[column] ?? []
  return [
    map.x + ((column + x) * map.width) / SIDE,
    map.y + ((row + y) * map.height) / SIDE,
  ]
}

/** The four corners of a part, clockwise from the top left. */
export const cornersOf = (board: Board, index: number): readonly Point[] => {
  const row = Math.floor(index / SIDE)
  const column = index % SIDE
  return [
    { down: 0, right: 0, x: MARGIN, y: MARGIN },
    { down: 0, right: 1, x: -MARGIN, y: MARGIN },
    { down: 1, right: 1, x: -MARGIN, y: -MARGIN },
    { down: 1, right: 0, x: MARGIN, y: -MARGIN },
  ].map(({ down, right, x, y }) => {
    const corner = cornerAt(board, row + down, column + right)
    return [round(corner[0] + x), round(corner[1] + y)]
  })
}

export const centerOf = (points: readonly Point[]): Point => [
  round(points.reduce((sum, [x]) => sum + x, 0) / points.length),
  round(points.reduce((sum, [, y]) => sum + y, 0) / points.length),
]

/** A closed shape with round corners. */
export const roundShape = (points: readonly Point[], radius: number): string =>
  points
    .map((corner, index) => {
      const before = points.at(index - 1) ?? corner
      const after = points[(index + 1) % points.length] ?? corner
      const toward = ([x, y]: Point) => {
        const length = Math.hypot(x - corner[0], y - corner[1])
        const share = Math.min(radius / length, 0.5)
        return [
          round(corner[0] + (x - corner[0]) * share),
          round(corner[1] + (y - corner[1]) * share),
        ].join(' ')
      }
      return `${index === 0 ? 'M' : 'L'}${toward(before)}Q${corner.join(' ')} ${toward(after)}`
    })
    .join('')
    .concat('Z')

/** The sources of a part side by side, from the middle of the part. */
export const placeDots = (
  { dots: { pitch, gap } }: Board,
  groups: readonly (readonly Dot[])[],
): readonly { dot: Dot; dx: number }[] => {
  // Four groups are as wide as a part, so they move closer together.
  const step = groups.length > 3 ? pitch * 0.78 : pitch
  const placed = groups.flatMap((group, at) =>
    group.map((dot, index) => ({
      dot,
      dx: (at * NEED + index) * step + at * (gap - 1),
    })),
  )
  const width = placed.at(-1)?.dx ?? 0
  return placed.map(({ dot, dx }) => ({ dot, dx: round(dx - width / 2) }))
}

/** Where the subagents are: in a row below the map, or in a column beside it. */
export const placeTeam = (
  { team, isWide }: Board,
  count: number,
): readonly Point[] =>
  Array.from({ length: count }, (_, index) => {
    const along = round(
      team.from + ((team.to - team.from) * index) / Math.max(count - 1, 1),
    )
    return isWide ? [team.across, along] : [along, team.across]
  })

/** Where the line from the coordinator enters the map. */
export const gateOf = ({ map, hub, isWide }: Board): Point =>
  isWide ? [map.x + map.width - 6, hub.y] : [hub.x, map.y + map.height - 4]

export const pointAlong = (points: readonly Point[], share: number): Point => {
  const legs = points.slice(1).map((to, index) => {
    const from = points[index] ?? to
    return { from, to, length: Math.hypot(to[0] - from[0], to[1] - from[1]) }
  })
  const total = legs.reduce((sum, { length }) => sum + length, 0)
  let left = clamp(share, 0, 1) * total
  for (const { from, to, length } of legs) {
    if (left <= length && length > 0)
      return [
        round(from[0] + ((to[0] - from[0]) * left) / length),
        round(from[1] + ((to[1] - from[1]) * left) / length),
      ]
    left -= length
  }
  return points.at(-1) ?? [0, 0]
}

/** When each source a subagent found leaves for the coordinator. */
const departure = (place: number, count: number): number =>
  SHARES.search +
  (count > 1 ? (place * (1 - SHARES.search - SHARES.trip)) / (count - 1) : 0)

/** The share of the round at which a part gets its first sources, if it does. */
export const landingOf = (plan: Plan, part: string): number | null => {
  const times = plan.flatMap((own) => {
    const place = own.indexOf(part)
    return place < 0 ? [] : [departure(place, own.length) + SHARES.trip]
  })
  return times.length > 0 ? Math.min(...times) : null
}

const isOnItsWay = (share: number): boolean => share > 0 && share < 1

/**
 * What is moving at this moment. All of it goes through the coordinator: no
 * line joins a subagent with the map or with another subagent.
 */
export const flightsAt = (
  board: Board,
  {
    trip,
    given,
    plan,
    parts,
    agents,
  }: Pick<TeamDrawing, 'trip' | 'given' | 'plan'> & {
    parts: readonly Pick<PartView, 'id'>[]
    agents: readonly unknown[]
  },
): readonly Flight[] => {
  if (!trip || trip.kind === 'write') return []
  const team = placeTeam(board, agents.length)
  const hub: Point = [board.hub.x, board.hub.y]
  const fly = (
    key: string,
    agent: number,
    points: readonly Point[],
    share: number,
  ): Flight[] => {
    if (!isOnItsWay(share)) return []
    const [x, y] = pointAlong(points, share)
    return [{ key, letter: LETTERS[agent] ?? '', x, y }]
  }
  const centerAt = (index: number) => centerOf(cornersOf(board, index))
  if (trip.kind === 'give') {
    const to = given ? team[given.agent] : undefined
    return given && to
      ? fly(
          'given',
          given.agent,
          [centerAt(given.part), gateOf(board), hub, to],
          trip.at,
        )
      : []
  }
  return plan.flatMap((own, agent) => {
    const place = team[agent]
    if (!place || own.length === 0) return []
    return [
      ...fly(`out-${agent}`, agent, [hub, place], trip.at / SHARES.out),
      ...own.flatMap((part, order) =>
        fly(
          `${part}-${agent}`,
          agent,
          [
            place,
            hub,
            gateOf(board),
            centerAt(parts.findIndex(({ id }) => id === part)),
          ],
          (trip.at - departure(order, own.length)) / SHARES.trip,
        ),
      ),
    ]
  })
}

/** Where a key goes on the map, from one part to the next. */
export const stepOnMap = (key: string, at: number): number | undefined => {
  const row = Math.floor(at / SIDE)
  const column = at % SIDE
  switch (key) {
    case 'ArrowLeft':
      return column > 0 ? at - 1 : at
    case 'ArrowRight':
      return column < SIDE - 1 ? at + 1 : at
    case 'ArrowUp':
      return row > 0 ? at - SIDE : at
    case 'ArrowDown':
      return row < SIDE - 1 ? at + SIDE : at
    case 'Home':
      return 0
    case 'End':
      return SIDE * SIDE - 1
    default:
      return undefined
  }
}
