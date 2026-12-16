import { describe, expect, it } from 'vitest'

import { BOARDS, SHARES } from '@/lib/labs/research-team/constants'
import {
  centerOf,
  cornersOf,
  flightsAt,
  gateOf,
  landingOf,
  placeDots,
  placeTeam,
  pointAlong,
  roundShape,
  stepOnMap,
} from '@/lib/labs/research-team/map'
import type { Board, Dot } from '@/lib/labs/research-team/types'
import { evenPlan } from '@/lib/labs/research-team/utils'
import { labSample } from '@/lib/testing/lab-sample'

const noise = labSample('research-team', 'coordinator-and-subagents')
const parts = noise.parts.map(({ id }) => ({ id }))
const PLACES = Array.from({ length: 9 }, (_, index) => index)

const boards: [string, Board][] = Object.entries(BOARDS)

describe.each(boards)('the %s drawing', (_, board) => {
  const isInside = (x: number, y: number, room = 0) =>
    x >= room &&
    x <= board.width - room &&
    y >= room &&
    y <= board.height - room

  it('keeps every part inside, and wide enough for its name', () => {
    for (const index of PLACES) {
      const corners = cornersOf(board, index)
      expect(corners.every(([x, y]) => isInside(x, y))).toBe(true)
      const [topLeft, topRight, bottomRight, bottomLeft] = corners
      const width = Math.min(
        (topRight?.[0] ?? 0) - (topLeft?.[0] ?? 0),
        (bottomRight?.[0] ?? 0) - (bottomLeft?.[0] ?? 0),
      )
      // Twelve letters at the size the smallest phones use.
      expect(width).toBeGreaterThan(12 * 7.2)
    }
  })

  it('leaves room between neighbors', () => {
    const [, right] = cornersOf(board, 0)
    const [left] = cornersOf(board, 1)
    expect(left?.[0]).toBeGreaterThan(right?.[0] ?? Infinity)
  })

  it.each([3, 4])('keeps a team of %i inside, and apart for a finger', (n) => {
    const team = placeTeam(board, n)
    expect(team).toHaveLength(n)
    for (const [x, y] of team) {
      expect(isInside(x, y, board.team.radius + 5)).toBe(true)
      expect(y + board.team.label).toBeLessThan(board.height)
    }
    const [first = [0, 0], second = [0, 0]] = team
    expect(
      Math.hypot(second[0] - first[0], second[1] - first[1]),
    ).toBeGreaterThanOrEqual(2 * board.team.radius + 22)
  })

  it('joins the coordinator with the edge of the map', () => {
    const [x, y] = gateOf(board)
    const { map, hub } = board
    expect(x).toBeGreaterThan(map.x)
    expect(y).toBeGreaterThan(map.y)
    expect(board.isWide ? hub.x - hub.width / 2 : hub.y).toBeGreaterThan(
      board.isWide ? map.x + map.width : map.y + map.height,
    )
  })

  it('fits four groups of sources in a part', () => {
    const groups = Array.from({ length: 4 }, (): Dot[] => [
      'found',
      'found',
      'found',
    ])
    const dots = placeDots(board, groups)
    expect(dots).toHaveLength(12)
    const reach = Math.max(...dots.map(({ dx }) => Math.abs(dx)))
    expect(reach + board.dots.radius).toBeLessThan(board.map.width / 6 - 4)
    expect(new Set(dots.map(({ dx }) => dx)).size).toBe(12)
  })

  it('sends everything through the coordinator', () => {
    const plan = evenPlan(noise)
    const seen = { plan, parts, agents: [{}, {}, {}], given: null }
    const at = (share: number) =>
      flightsAt(board, { ...seen, trip: { kind: 'round', at: share } })
    // The briefs leave from it.
    const out = at(0.001)
    expect(out).toHaveLength(3)
    for (const { x, y } of out)
      expect(Math.hypot(x - board.hub.x, y - board.hub.y)).toBeLessThan(5)
    // Every source passes over it on its way back.
    const nearest = new Map<string, number>()
    for (let share = SHARES.search; share < 1; share += 0.002)
      for (const { key, x, y } of at(share))
        nearest.set(
          key,
          Math.min(
            nearest.get(key) ?? Infinity,
            Math.hypot(x - board.hub.x, y - board.hub.y),
          ),
        )
    expect(nearest.size).toBe(9)
    expect(Math.max(...nearest.values())).toBeLessThan(6)
  })
})

describe('a round on its way', () => {
  it('is over for every part by the end', () => {
    const plan = [parts.map(({ id }) => id), ['bars'], []]
    for (const { id } of parts) {
      const landing = landingOf(plan, id)
      expect(landing).toBeGreaterThan(SHARES.search)
      expect(landing).toBeLessThanOrEqual(1 + 1e-9)
    }
    expect(landingOf([[], [], []], 'bars')).toBeNull()
  })

  it('shows nothing at rest, or while the report is rewritten', () => {
    const still = { plan: [], parts, agents: [], given: null }
    expect(flightsAt(BOARDS.wide, { ...still, trip: null })).toEqual([])
    expect(
      flightsAt(BOARDS.wide, { ...still, trip: { kind: 'write', at: 0.5 } }),
    ).toEqual([])
  })
})

describe('geometry', () => {
  it('finds the middle of a shape', () => {
    expect(
      centerOf([
        [0, 0],
        [10, 0],
        [10, 6],
        [0, 6],
      ]),
    ).toEqual([5, 3])
  })

  it('rounds the corners of a closed shape', () => {
    const shape = roundShape(
      [
        [0, 0],
        [10, 0],
        [10, 10],
        [0, 10],
      ],
      2,
    )
    expect(shape).toMatch(/^M0 2Q0 0 2 0L8 0Q10 0 10 2/)
    expect(shape.endsWith('Z')).toBe(true)
  })

  it('follows a way with corners, and stays on it past its ends', () => {
    const way = [
      [0, 0],
      [10, 0],
      [10, 10],
    ] as const
    expect(pointAlong(way, 0.25)).toEqual([5, 0])
    expect(pointAlong(way, 0.75)).toEqual([10, 5])
    expect(pointAlong(way, -1)).toEqual([0, 0])
    expect(pointAlong(way, 2)).toEqual([10, 10])
  })

  it('moves over the map with the keys, and stops at its edges', () => {
    expect(stepOnMap('ArrowRight', 0)).toBe(1)
    expect(stepOnMap('ArrowDown', 1)).toBe(4)
    expect(stepOnMap('ArrowRight', 2)).toBe(2)
    expect(stepOnMap('ArrowUp', 1)).toBe(1)
    expect(stepOnMap('ArrowLeft', 3)).toBe(3)
    expect(stepOnMap('ArrowDown', 8)).toBe(8)
    expect(stepOnMap('Home', 5)).toBe(0)
    expect(stepOnMap('End', 5)).toBe(8)
    expect(stepOnMap('a', 5)).toBeUndefined()
  })
})
