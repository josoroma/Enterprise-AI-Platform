import { describe, expect, it } from 'vitest'

import { SHARES, TRACKS } from '@/lib/labs/agent-loop/constants'
import {
  endOfCall,
  fitName,
  followCall,
  passArrows,
  placeBeads,
  placeTools,
  traceCall,
} from '@/lib/labs/agent-loop/track'
import type { Outcome } from '@/lib/labs/agent-loop/types'
import { wrapLines } from '@/lib/labs/text'
import { labSample } from '@/lib/testing/lab-sample'

const COUNTS = [3, 4, 5, 6]

it('gives each name the line its tool has room for', () => {
  expect(fitName(TRACKS.wide, 4)).toBeGreaterThan('Estado de la vía'.length)
  expect(fitName(TRACKS.wide, 6)).toBeLessThan(fitName(TRACKS.wide, 4))
})

it.each(['agentic-ai', 'agents-in-practice'])(
  'writes every name of %s in full',
  (lesson) => {
    const { tools } = labSample('agent-loop', lesson)
    const letters = fitName(TRACKS.wide, tools.length)
    for (const { name } of tools)
      for (const text of Object.values(name))
        expect(wrapLines(text, letters, 2).join(' ')).toBe(text)
  },
)

describe.each(Object.entries(TRACKS))('the %s track', (_, track) => {
  it.each(COUNTS)('hangs %i tools apart from each other', (count) => {
    const places = placeTools(track, count)
    const { radius } = track.tool
    expect(places).toHaveLength(count)
    for (const [index, x] of places.entries()) {
      expect(x - radius).toBeGreaterThanOrEqual(0)
      expect(x + radius).toBeLessThanOrEqual(track.width)
      // The straight stretch, where a branch meets the road at a right angle.
      expect(x).toBeGreaterThanOrEqual(track.left + track.corner)
      expect(x).toBeLessThanOrEqual(track.right - track.corner)
      const before = places[index - 1]
      if (before !== undefined) expect(x - before).toBeGreaterThan(2 * radius)
    }
  })

  it('has room for ten laps between its two sides', () => {
    const beads = placeBeads(track, 10)
    const { bead, gap } = track.count
    expect(gap).toBeGreaterThan(2 * bead)
    expect(Math.min(...beads) - bead).toBeGreaterThan(track.left + track.road)
    expect(Math.max(...beads) + bead).toBeLessThan(track.right - track.road)
  })

  it.each(COUNTS)('takes a call to each of %i tools and back', (count) => {
    for (const tool of placeTools(track, count)) {
      const legs = traceCall(track, tool, 'done')
      const { way, place } = followCall(legs, 1)
      for (const [x, y] of way) {
        expect(x).toBeGreaterThanOrEqual(track.left - 0.01)
        expect(x).toBeLessThanOrEqual(track.right + 0.01)
        expect(y).toBeGreaterThanOrEqual(track.top - 0.01)
        expect(y).toBeLessThanOrEqual(track.tool.y)
      }
      // It ends where the next lap starts, so the number never jumps.
      const [x, y] = followCall(legs, 0).place
      expect(place[0]).toBeCloseTo(x)
      expect(place[1]).toBeCloseTo(y)
      expect(followCall(legs, SHARES.tool).place[0]).toBeCloseTo(tool)
    }
  })

  it('brings a call back right next to the model', () => {
    const [x, y] = followCall(traceCall(track, 100, 'done'), 1).place
    const edge = track.model - track.stop.width / 2
    expect(y).toBe(track.top)
    expect(edge - x).toBeGreaterThan(10)
    expect(edge - x).toBeLessThan(20)
    // The straight stretch starts before it.
    expect(x).toBeGreaterThanOrEqual(track.left + track.corner)
  })

  it('lights each arrow once the call has gone past it', () => {
    const arrows = (outcome: Outcome, at: number) =>
      passArrows(track, followCall(traceCall(track, 100, outcome), at).way)
    expect(arrows('done', SHARES.model)).toEqual({ top: false, left: false })
    expect(arrows('done', SHARES.app)).toEqual({ top: true, left: false })
    expect(arrows('done', SHARES.tool)).toEqual({ top: true, left: false })
    expect(arrows('done', 1)).toEqual({ top: true, left: true })
    expect(arrows('rejected', 1)).toEqual({ top: true, left: false })
    // On the way up, only once the call is higher than the arrow.
    const middle = (track.top + track.bottom) / 2
    for (let at = SHARES.tool; at <= 1; at += 0.01) {
      const { way, place } = followCall(traceCall(track, 100, 'done'), at)
      expect(passArrows(track, way).left).toBe(place[1] < middle)
    }
  })

  it('stops a call that waits before the bar', () => {
    const [x, y] = followCall(traceCall(track, 100, 'asks'), 1).place
    expect(x).toBe(track.right)
    expect(y).toBeLessThan(track.gate.y)
  })

  it('takes a rejected call back without passing the bar', () => {
    const { way, place } = followCall(traceCall(track, 100, 'rejected'), 1)
    expect(Math.max(...way.map(([, y]) => y))).toBeLessThan(track.gate.y)
    expect(place[1]).toBe(track.top)
    expect(place[0]).toBeGreaterThan(track.model)
    expect(place[0]).toBeLessThan(track.app)
  })

  it.each<Outcome>(['done', 'failed', 'asks', 'rejected'])(
    'moves a call that is %s without jumps',
    (outcome) => {
      const legs = traceCall(track, placeTools(track, 6)[2] ?? 0, outcome)
      const end = endOfCall(outcome)
      let before = followCall(legs, 0).place
      for (let step = 1; step <= 200; step += 1) {
        const { place } = followCall(legs, (end * step) / 200)
        expect(
          Math.hypot(place[0] - before[0], place[1] - before[1]),
        ).toBeLessThan(track.width / 20)
        before = place
      }
    },
  )
})
