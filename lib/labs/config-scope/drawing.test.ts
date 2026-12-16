import { describe, expect, it } from 'vitest'

import { FRAMES } from '@/lib/labs/config-scope/constants'
import { bendPath, layBoard } from '@/lib/labs/config-scope/drawing'
import type { ConfigScopeSpec } from '@/lib/labs/config-scope/schema'
import type { ScopeState } from '@/lib/labs/config-scope/types'
import { moveCard, pickCard, startScope } from '@/lib/labs/config-scope/utils'
import { labSample } from '@/lib/testing/lab-sample'

const USES = ['claude-md-and-permissions', 'mcp-servers', 'path-rules'].map(
  (lesson) => [lesson, labSample('config-scope', lesson)] as const,
)

/** The opening, and every card together in each place. */
const statesOf = (spec: ConfigScopeSpec): ScopeState[] => [
  startScope(spec),
  ...spec.places.map(({ id }) =>
    spec.cards.reduce(
      (state, card) => moveCard(spec, pickCard(state, card.id), id),
      startScope(spec),
    ),
  ),
]

/** How wide JetBrains Mono is, as a share of its size. */
const MONO = 0.6

describe.each(USES)('the drawing of %s', (_, spec) => {
  describe.each(Object.entries(FRAMES))('%s', (size, frame) => {
    const boards = statesOf(spec).map((state) => layBoard(spec, state, frame))

    it('stays inside its box', () => {
      for (const { height, regions, rows, seats, papers, wires } of boards) {
        for (const box of [...regions, ...rows, ...seats]) {
          expect(box.x).toBeGreaterThanOrEqual(1)
          expect(box.x + box.width).toBeLessThanOrEqual(frame.width - 1)
          expect(box.y).toBeGreaterThanOrEqual(1)
          expect(box.y + box.height).toBeLessThanOrEqual(height - 1)
        }
        for (const { x, y } of [
          ...papers,
          ...seats.flatMap(({ marks }) => marks),
        ]) {
          expect(x).toBeGreaterThan(0)
          expect(x + frame.sheet.width).toBeLessThan(frame.width)
          expect(y + frame.sheet.height).toBeLessThan(height)
        }
        for (const { path } of wires.flatMap(({ branches }) => branches))
          for (const x of path.matchAll(/[MLQ ]([\d.]+) [\d.]+/g))
            expect(Number(x[1])).toBeLessThan(frame.width - 2)
      }
    })

    it('keeps its size whatever the reader moves', () => {
      expect(new Set(boards.map(({ height }) => height)).size).toBe(1)
    })

    it('leaves room for a finger in every file', () => {
      for (const { rows } of boards)
        rows.forEach((row, index) => {
          expect(row.height).toBeGreaterThanOrEqual(45)
          const next = rows[index + 1]
          if (next)
            expect(next.y - row.y - row.height).toBeGreaterThanOrEqual(8)
        })
    })

    it('has room for the names beside every card', () => {
      for (const { rows, papers, seats } of boards) {
        for (const row of rows) {
          const path = spec.places.find(({ id }) => id === row.id)?.path ?? ''
          const here = papers.filter(
            ({ y }) => y >= row.y && y < row.y + row.height,
          )
          const textEnd =
            1 + frame.row.indent + path.length * MONO * frame.fontSize
          for (const { x } of here) expect(x).toBeGreaterThan(textEnd)
        }
        seats.forEach((seat, index) => {
          const file = spec.sessions[index]?.file ?? ''
          const textEnd =
            seat.x + frame.row.indent + file.length * MONO * frame.fontSize
          expect(seat.marks[0]?.x).toBeGreaterThan(textEnd)
          const last = seat.bar.at(-1)
          if (last)
            expect(last.x + last.width).toBeLessThan(seat.marks[0]?.x ?? 0)
        })
      }
    })

    it('draws one line for each session that loads a file', () => {
      const everybody = boards.at(
        1 + spec.places.findIndex(({ scope }) => scope === 'project'),
      )
      const here = spec.sessions.filter(({ isElsewhere }) => !isElsewhere)
      expect(everybody?.wires).toHaveLength(1)
      expect(everybody?.wires[0]?.branches.map(({ id }) => id).sort()).toEqual(
        here.map(({ id }) => id).sort(),
      )
      // Each line gets to its own session, on the side it comes from.
      for (const { wires, seats } of boards)
        for (const { id, end } of wires.flatMap(({ branches }) => branches)) {
          const seat = seats.find((item) => item.id === id)
          expect(end.y).toBeGreaterThan(seat?.y ?? Infinity)
          expect(end.y).toBeLessThan((seat?.y ?? 0) + (seat?.height ?? 0))
          expect(end.x).toBe(
            size === 'wide' ? seat?.x : (seat?.x ?? 0) + (seat?.width ?? 0),
          )
        }
    })
  })
})

describe('a move', () => {
  const spec = labSample('config-scope', 'claude-md-and-permissions')

  it('sends a copy of the card only to the sessions it reaches', () => {
    expect(layBoard(spec, startScope(spec), FRAMES.wide).pulses).toEqual([])
    const state = moveCard(
      spec,
      pickCard(startScope(spec), 'coordinates'),
      'map',
    )
    const { pulses } = layBoard(spec, state, FRAMES.wide)
    expect(pulses.map(({ id }) => id)).toEqual(['ismael', 'ci'])
    for (const { x, y, times } of pulses) {
      expect([x.length, y.length]).toEqual([times.length, times.length])
      expect(times[0]).toBe(0)
      expect(times.at(-1)).toBe(1)
      expect([...times].sort((a, b) => a - b)).toEqual(times)
    }
  })
})

describe('bendPath', () => {
  it('turns the corners and takes odd points', () => {
    const corner = [
      { x: 0, y: 0 },
      { x: 20, y: 0 },
      { x: 20, y: 20 },
    ]
    expect(bendPath(corner)).toBe('M0 0L14 0Q20 0 20 6L20 20')
    const point = { x: 5, y: 5 }
    expect(bendPath([point, point, point])).not.toContain('NaN')
    expect(bendPath([])).toBe('')
  })
})
