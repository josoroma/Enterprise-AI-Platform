import { describe, expect, it } from 'vitest'

import {
  connect,
  drawThreads,
  gapOf,
  hangLoose,
  middleOf,
} from '@/lib/labs/claim-checker/threads'
import type { Mark, Places } from '@/lib/labs/claim-checker/types'

/** As the page places them at 375 and at 1280 pixels. */
const PHONE: Places = {
  width: 293,
  height: 460,
  claims: {
    c1: { x: 28, y: 44 },
    c4: { x: 28, y: 281 },
    c6: { x: 28, y: 439 },
  },
  notes: { p1: { x: 65, y: 45 }, p4: { x: 65, y: 380 } },
}
const WIDE: Places = {
  width: 766,
  height: 443,
  claims: {
    c1: { x: 381, y: 71 },
    c4: { x: 381, y: 262 },
    c6: { x: 381, y: 404 },
  },
  notes: { p1: { x: 436, y: 44 }, p4: { x: 436, y: 353 } },
}

const mark = (claim: string, change: Partial<Mark> = {}): Mark => ({
  claim,
  passage: 'p1',
  kind: 'supported',
  isCurrent: false,
  ...change,
})

/** The pairs of numbers of a path, in order. */
const pointsOf = (path: string): number[][] =>
  [...path.matchAll(/(-?[\d.]+) (-?[\d.]+)/g)].map(([, x, y]) => [
    Number(x),
    Number(y),
  ])

describe('connect', () => {
  it('leaves level from one mark and arrives level at the other', () => {
    expect(connect({ x: 28, y: 44 }, { x: 68, y: 144 })).toBe(
      'M28 44C48 44 48 144 68 144',
    )
  })

  it('has its cross halfway', () => {
    expect(middleOf({ x: 28, y: 44 }, { x: 68, y: 144 })).toEqual({
      x: 48,
      y: 94,
    })
  })
})

describe.each([
  ['a phone', PHONE],
  ['a wide lab', WIDE],
])('drawThreads on %s', (_, places) => {
  it('ties a claim to its note', () => {
    const [thread] = drawThreads([mark('c4', { passage: 'p4' })], places)
    const points = pointsOf(thread?.path ?? '')
    const { c4 } = places.claims
    const { p4 } = places.notes
    expect(points.at(0)).toEqual([c4?.x, c4?.y])
    expect(points.at(-1)).toEqual([p4?.x, p4?.y])
    expect(thread?.back).toBeNull()
  })

  it('lets a loose thread fall short of the notes and inside the board', () => {
    const [thread] = drawThreads(
      [mark('c6', { passage: null, kind: 'loose' })],
      places,
    )
    const { c6 } = places.claims
    const reach = (c6?.x ?? 0) + gapOf(places) * 0.6
    for (const [x = 0, y = 0] of pointsOf(thread?.path ?? '')) {
      expect(x).toBeGreaterThanOrEqual(c6?.x ?? 0)
      expect(x).toBeLessThan(reach)
      expect(y).toBeLessThan(places.height)
    }
  })

  it('breaks a thread that does not hold from both sides', () => {
    const [thread] = drawThreads([mark('c4', { kind: 'snapped' })], places)
    expect(pointsOf(thread?.back ?? '')).toEqual(
      pointsOf(thread?.path ?? '').toReversed(),
    )
  })

  it('holds out a short thread while half the answer is missing', () => {
    const [thread] = drawThreads(
      [mark('c1', { passage: null, kind: 'waiting' })],
      places,
    )
    const end = Number(thread?.path.split('H')[1])
    expect(end).toBeGreaterThan((places.claims.c1?.x ?? 0) + 10)
    expect(end).toBeLessThan(places.notes.p1?.x ?? 0)
  })
})

describe('drawThreads', () => {
  it('waits until the page says where things are', () => {
    expect(drawThreads([mark('c1')], null)).toEqual([])
  })

  it('leaves out a claim or a note that is not on the page', () => {
    expect(
      drawThreads([mark('gone'), mark('c1', { passage: 'gone' })], PHONE),
    ).toEqual([])
  })

  it('draws the claim on screen over the others', () => {
    const threads = drawThreads(
      [mark('c1', { isCurrent: true }), mark('c4')],
      PHONE,
    )
    expect(threads.map(({ key }) => key)).toEqual([
      'c4 supported p1',
      'c1 supported p1',
    ])
  })

  it('gives an answer that changes a new thread, so it is drawn again', () => {
    const keyOf = (change: Partial<Mark>) =>
      drawThreads([mark('c1', change)], PHONE)[0]?.key
    expect(keyOf({ kind: 'snapped' })).not.toBe(keyOf({ kind: 'supported' }))
    expect(keyOf({ kind: 'snapped' })).not.toBe(
      keyOf({ kind: 'snapped', passage: 'p4' }),
    )
  })
})

describe('hangLoose', () => {
  it('stays short when the gap is wide', () => {
    const points = pointsOf(hangLoose({ x: 0, y: 0 }, 400))
    expect(Math.max(...points.map(([x = 0]) => x))).toBeLessThanOrEqual(36)
  })
})
