import { describe, expect, it } from 'vitest'

import { SHARES, START_SHARE } from '@/lib/labs/group-balance/constants'
import type { BalanceState } from '@/lib/labs/group-balance/types'
import {
  changeBalance,
  countFew,
  examine,
  isFair,
  measureGroups,
  startBalance,
} from '@/lib/labs/group-balance/utils'

describe('measureGroups', () => {
  it.each([
    [0, 94, 39, 89],
    [5, 95, 45, 90],
    [10, 93, 53, 89],
    [15, 93, 55, 89],
    [20, 92, 61, 89],
    [25, 91, 66, 89],
    [30, 89, 75, 88],
    [35, 87, 80, 86],
    [40, 85, 84, 85],
    [45, 83, 86, 83],
    [50, 83, 88, 84],
  ])('with two inputs and %i%% of the small group', (share, many, few, all) => {
    expect(measureGroups(share, false)).toEqual({ many, few, all })
  })

  it.each([
    [0, 95, 45, 90],
    [5, 95, 76, 93],
    [10, 94, 86, 93],
    [15, 94, 87, 93],
    [20, 94, 88, 93],
    [25, 94, 91, 94],
    [30, 94, 92, 94],
    [35, 94, 92, 94],
    [40, 94, 92, 94],
    [45, 94, 93, 94],
    [50, 94, 93, 94],
  ])('with one input more and %i%%', (share, many, few, all) => {
    expect(measureGroups(share, true)).toEqual({ many, few, all })
  })

  it('hides the small group in the overall number', () => {
    const rows = SHARES.filter((share) => share <= 30).map((share) =>
      measureGroups(share, false),
    )
    expect(rows.every(({ all }) => all >= 88 && all <= 90)).toBe(true)
    expect(rows.at(0)?.few).toBe(39)
    expect(rows.at(-1)?.few).toBe(75)
  })

  it('is fair only with the extra input, from 25%', () => {
    expect(
      SHARES.filter((share) => isFair(measureGroups(share, false))),
    ).toEqual([])
    expect(
      SHARES.filter((share) => isFair(measureGroups(share, true))),
    ).toEqual(SHARES.filter((share) => share >= 25))
  })

  it('makes one kind of mistake with the small group at the start', () => {
    const wrong = examine(START_SHARE, false).few.filter(
      ({ answer, truth }) => answer !== truth,
    )
    expect(wrong).toHaveLength(189)
    // The lesson says it: the model points at people who are doing fine.
    expect(wrong.every(({ answer }) => answer)).toBe(true)
  })

  it('trains each model once', () => {
    expect(measureGroups(35, true)).toBe(measureGroups(35, true))
  })
})

describe('the training examples', () => {
  it('change ten people at each step', () => {
    expect(SHARES.map(countFew)).toEqual(SHARES.map((_, step) => step * 10))
  })
})

describe('changeBalance', () => {
  const opened = changeBalance(startBalance(), { isOpen: true })

  it('starts closed, with the mix of the real world and unsolved', () => {
    expect(startBalance()).toMatchObject({
      isOpen: false,
      share: START_SHARE,
      hasExtra: false,
      isSolved: false,
    })
    expect(opened.isSolved).toBe(false)
  })

  it.each(SHARES)('is not met by the examples alone, at %i%%', (share) => {
    expect(changeBalance(opened, { share }).isSolved).toBe(false)
  })

  it('is met with the extra fact and more examples, in either order', () => {
    const extraFirst = changeBalance(opened, { hasExtra: true })
    expect(extraFirst.isSolved).toBe(false)
    expect(changeBalance(extraFirst, { share: 20 }).isSolved).toBe(false)
    expect(changeBalance(extraFirst, { share: 25 }).isSolved).toBe(true)
    const examplesFirst = changeBalance(opened, { share: 25 })
    expect(changeBalance(examplesFirst, { hasExtra: true }).isSolved).toBe(true)
  })

  it('is met only by someone who sees both groups', () => {
    const closed: BalanceState = changeBalance(
      changeBalance(opened, { hasExtra: true }),
      { isOpen: false },
    )
    const unseen = changeBalance(closed, { share: 50 })
    expect(unseen.isSolved).toBe(false)
    expect(changeBalance(unseen, { isOpen: true }).isSolved).toBe(true)
  })

  it('stays met', () => {
    const met = changeBalance(opened, { hasExtra: true, share: 30 })
    expect(changeBalance(met, { share: 0, hasExtra: false }).isSolved).toBe(
      true,
    )
  })

  it('remembers the numbers before the change', () => {
    expect(changeBalance(opened, { hasExtra: true }).before).toEqual(
      measureGroups(START_SHARE, false),
    )
  })
})
