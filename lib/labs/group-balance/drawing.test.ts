import { describe, expect, it } from 'vitest'

import { CROWD, PERSON_WIDTH, SHARES } from '@/lib/labs/group-balance/constants'
import {
  funnelPath,
  LINE_Y,
  MIX,
  placeCrowd,
  placeEveryone,
  placeExamples,
} from '@/lib/labs/group-balance/drawing'
import type { Figure } from '@/lib/labs/group-balance/types'
import { measureGroups } from '@/lib/labs/group-balance/utils'

/** Half of a person, with the outline. */
const HALF = { width: 5, height: 6.8 }

const states = SHARES.flatMap((share) =>
  [false, true].map((hasExtra) => ({ share, hasExtra })),
)

const crowd = (share: number, hasExtra: boolean, isOpen: boolean) => {
  const scores = measureGroups(share, hasExtra)
  return placeCrowd(scores, scores, isOpen)
}

const shown = (figures: Figure[], group = '') =>
  figures.filter(({ key, isShown }) => isShown && key.startsWith(group))

const right = (figures: Figure[]) =>
  figures.filter(({ isRight }) => isRight).length

describe('the crowd', () => {
  it.each(states)(
    'shows the rounded numbers with $share% and the extra fact: $hasExtra',
    ({ share, hasExtra }) => {
      const { many, few, all } = measureGroups(share, hasExtra)
      const mixed = shown(crowd(share, hasExtra, false))
      expect(mixed).toHaveLength(100)
      expect(right(mixed)).toBe(all)
      expect(shown(mixed, 'few')).toHaveLength(10)
      const open = crowd(share, hasExtra, true)
      expect(shown(open)).toHaveLength(200)
      expect(right(shown(open, 'many'))).toBe(many)
      expect(right(shown(open, 'few'))).toBe(few)
    },
  )

  it.each([false, true])('fits the picture, open: %s', (isOpen) => {
    const places = shown(crowd(10, false, isOpen))
    for (const { x, y, scale } of places) {
      expect(x - HALF.width * scale).toBeGreaterThanOrEqual(0)
      expect(x + HALF.width * scale).toBeLessThanOrEqual(CROWD.width)
      expect(y - HALF.height * scale).toBeGreaterThanOrEqual(0)
      expect(y + HALF.height * scale).toBeLessThanOrEqual(CROWD.height)
    }
    expect(new Set(places.map(({ x, y }) => `${x} ${y}`)).size).toBe(
      places.length,
    )
  })

  it('leaves room between people', () => {
    const { closed, open } = CROWD
    for (const { cell, row, scale } of [closed, open]) {
      expect(cell).toBeGreaterThan(2 * HALF.width * scale)
      expect(row).toBeGreaterThan(2 * HALF.height * scale)
    }
  })

  it('shows half of the mistakes of everyone in the ten of the small group', () => {
    const ten = shown(crowd(10, false, false), 'few')
    expect(ten.length - right(ten)).toBe(5)
  })

  it('puts those who can be wrong in places of their own', () => {
    const everRight = crowd(10, false, false).filter(({ key }) =>
      states.every(({ share, hasExtra }) =>
        crowd(share, hasExtra, false).some(
          (figure) => figure.key === key && figure.isShown && figure.isRight,
        ),
      ),
    )
    // The first 70 go in order, so nobody of those may ever be wrong.
    expect(shown(everRight, 'many').length).toBeGreaterThanOrEqual(70)
  })

  it('turns each of the ten into a row that starts where they stood', () => {
    const mixed = crowd(10, false, false)
    const open = crowd(10, false, true)
    for (const one of shown(mixed, 'few')) {
      const at = mixed.indexOf(one)
      const row = open.filter(
        ({ key, y }) => key.startsWith('few') && y === open[at]?.y,
      )
      expect(row).toHaveLength(10)
      for (const { key } of row)
        expect(mixed.find((figure) => figure.key === key)).toMatchObject({
          x: one.x,
          y: one.y,
        })
      // The one who stands for the row shows the same answer before and after.
      expect(open[at]?.isRight).toBe(one.isRight)
    }
  })

  it('has 90 of 100 under the line', () => {
    const under = crowd(10, false, true).filter(
      ({ y }) => y - HALF.height > LINE_Y - 1,
    )
    const over = crowd(10, false, true).filter(
      ({ y }) => y + HALF.height < LINE_Y + 1,
    )
    expect(under).toHaveLength(180)
    expect(over).toHaveLength(20)
  })

  it('turns people one after another from the level there was', () => {
    const waits = (from: number, to: number) =>
      placeCrowd(
        { many: 93, few: to, all: 89 },
        { many: 93, few: from, all: 89 },
        true,
      )
        .slice(100)
        .map(({ wait }) => wait)
    const up = waits(53, 86)
    expect(up.slice(53, 56)).toEqual([0, 13, 25])
    expect(Math.max(...up)).toBeLessThan(430)
    expect(up.slice(0, 53).every((wait) => wait === 0)).toBe(true)
    expect(waits(55, 53).slice(52, 56)).toEqual([0, 30, 0, 0])
  })
})

describe('the mix of everyone', () => {
  it('has nine people of one group and one of the other', () => {
    expect(MIX.map(({ group }) => group).filter((g) => g === 'few')).toEqual([
      'few',
    ])
    expect(MIX).toHaveLength(10)
    expect(MIX.at(-1)?.x).toBeLessThan(CROWD.width - HALF.width)
  })

  it('opens each part to the width of its crowd', () => {
    expect(funnelPath('many')).toBe('M0 50H279L138 67H0Z')
    expect(funnelPath('few')).toBe('M279 50H310L310 67H172Z')
  })

  it('puts the number after the name in both editions', () => {
    for (const name of ['Todos', 'Everyone']) {
      expect(placeEveryone(name, false).score.x).toBe(0)
      const { score } = placeEveryone(name, true)
      expect(score.x).toBeGreaterThan(name.length * 7.5)
      expect(score.x + 60).toBeLessThan(CROWD.width)
    }
  })
})

describe('the training examples', () => {
  it.each(['narrow', 'wide'] as const)('fit their drawing: %s', (size) => {
    const { width, height, people } = placeExamples(10, size)
    expect(people).toHaveLength(20)
    const across = people.map(({ x }) => x)
    // The first and the last one touch the edges, in line with the text.
    expect(Math.min(...across)).toBeCloseTo(PERSON_WIDTH / 2)
    expect(Math.max(...across)).toBeCloseTo(width - PERSON_WIDTH / 2)
    for (const { y } of people) {
      expect(y - HALF.height).toBeGreaterThanOrEqual(0)
      expect(y + HALF.height).toBeLessThanOrEqual(height)
    }
  })

  it('leave room between people', () => {
    for (const size of ['narrow', 'wide'] as const) {
      const [first, second] = placeExamples(10, size).people
      expect((second?.x ?? 0) - (first?.x ?? 0)).toBeGreaterThan(PERSON_WIDTH)
    }
  })

  it('fill a row of their own at 50%, beside the crowd', () => {
    const rows = Map.groupBy(placeExamples(50, 'wide').people, ({ y }) => y)
    expect(
      [...rows.values()].map((row) => [
        ...new Set(row.map(({ group }) => group)),
      ]),
    ).toEqual([['many'], ['few']])
  })

  it('change one figure at each step, from the end', () => {
    const counts = SHARES.map(
      (share) =>
        placeExamples(share, 'narrow').people.filter(
          ({ group }) => group === 'few',
        ).length,
    )
    expect(counts).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10])
    expect(placeExamples(5, 'narrow').people.at(-1)?.group).toBe('few')
  })
})
