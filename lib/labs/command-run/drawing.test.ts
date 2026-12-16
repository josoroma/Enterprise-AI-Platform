import { describe, expect, it } from 'vitest'

import { DIAL, PAGE_LINES, STRIPS } from '@/lib/labs/command-run/constants'
import {
  markDial,
  placeBubbles,
  placeStations,
  turnAngle,
} from '@/lib/labs/command-run/drawing'

describe.each(Object.entries(STRIPS))('the %s strip', (_, strip) => {
  it('keeps the four stations inside, with room between them', () => {
    const places = placeStations(strip)
    expect(places).toHaveLength(4)
    // The widest station is 50 and its mark reaches 29 to the right.
    expect(places[0]).toBeGreaterThan(19)
    expect((places[3] ?? 0) + 29).toBeLessThanOrEqual(strip.width)
    // Somebody is drawn next to the first one, before the dial.
    expect((places[0] ?? 0) + 50).toBeLessThan((places[1] ?? 0) - 18)
    // A station is 40 high, and its mark starts 23 above the middle.
    expect(strip.height).toBeGreaterThanOrEqual(46)
  })
})

describe('the dial', () => {
  const count = (marks: ReturnType<typeof markDial>, kind: string) =>
    marks.filter((mark) => mark.kind === kind).length

  it('lights one mark for each turn', () => {
    const marks = markDial({ turns: 7, how: 'posts' }, 7)
    expect(count(marks, 'done')).toBe(7)
    expect(count(marks, 'missing')).toBe(0)
  })

  it('shows what a cap took away', () => {
    const marks = markDial({ turns: 3, how: 'cut' }, 7)
    expect(count(marks, 'done')).toBe(3)
    expect(count(marks, 'missing')).toBe(4)
  })

  it('is full when the run has no end', () => {
    const marks = markDial({ turns: 200, how: 'endless' }, undefined)
    expect(count(marks, 'done')).toBe(DIAL.marks)
  })

  it('puts the cap where its last turn ends, never past one round', () => {
    expect(turnAngle(0)).toBe(0)
    expect(turnAngle(15)).toBe(180)
    expect(turnAngle(500)).toBe(360)
  })
})

describe('the comments', () => {
  it('are new, already there or repeated', () => {
    expect(placeBubbles({ fresh: 3, repeated: 0 }, 0)).toEqual([
      'fresh',
      'fresh',
      'fresh',
    ])
    expect(placeBubbles({ fresh: 1, repeated: 2 }, 2)).toEqual([
      'fresh',
      'repeated',
      'repeated',
    ])
    expect(placeBubbles({ fresh: 1, repeated: 0 }, 2)).toEqual([
      'fresh',
      'known',
      'known',
    ])
  })

  it('have a line each', () => {
    expect(placeBubbles({ fresh: 1, repeated: 2 }, 2)).toHaveLength(
      PAGE_LINES.length,
    )
  })
})
