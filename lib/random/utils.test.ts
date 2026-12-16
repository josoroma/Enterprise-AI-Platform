import { describe, expect, it } from 'vitest'

import { bell, seeded, seededShuffle } from '@/lib/random/utils'

describe('seeded', () => {
  it('gives the same numbers for the same seed, from 0 to 1', () => {
    const draw = (seed: string) => {
      const next = seeded(seed)
      return Array.from({ length: 50 }, () => next())
    }
    expect(draw('a')).toEqual(draw('a'))
    expect(draw('a')).not.toEqual(draw('b'))
    expect(draw('a').every((value) => value >= 0 && value < 1)).toBe(true)
  })
})

describe('seededShuffle', () => {
  it('keeps every item and leaves the list alone', () => {
    const items = [1, 2, 3, 4, 5, 6]
    const mixed = seededShuffle(items, 'a')
    expect(mixed).not.toEqual(items)
    expect(mixed.toSorted()).toEqual(items)
    expect(items).toEqual([1, 2, 3, 4, 5, 6])
  })
})

describe('bell', () => {
  it('has its middle at 0 and two thirds of its numbers within 1', () => {
    const next = seeded('bell')
    const values = Array.from({ length: 5000 }, () => bell(next))
    const average = values.reduce((sum, value) => sum + value, 0) / 5000
    const near = values.filter((value) => Math.abs(value) < 1).length / 5000
    expect(average).toBeCloseTo(0, 1)
    expect(near).toBeCloseTo(0.68, 1)
  })

  it('is a number even for the first draw of all', () => {
    expect(bell(() => 0)).toBeCloseTo(0)
  })
})
