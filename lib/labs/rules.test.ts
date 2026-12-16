import { describe, expect, it } from 'vitest'

import {
  allChoices,
  firstMatch,
  holds,
  onlyLowest,
  unmet,
} from '@/lib/labs/rules'
import type { When } from '@/lib/labs/settings'

describe('holds', () => {
  it('needs every control it names in one of its states', () => {
    const when = { road: ['on'], laps: ['few', 'enough'] }
    expect(holds(when, { road: 'on', laps: 'few', other: 'x' })).toBe(true)
    expect(holds(when, { road: 'off', laps: 'few' })).toBe(false)
    expect(holds(when, { road: 'on' })).toBe(false)
  })

  it('always holds when it names none', () => {
    expect(holds({}, {})).toBe(true)
  })
})

describe('firstMatch', () => {
  it('takes the first rule that holds, also when a later one does', () => {
    const rules: { when: When; id: number }[] = [
      { when: { a: ['on'] }, id: 1 },
      { when: {}, id: 2 },
    ]
    expect(firstMatch(rules, { a: 'on' })?.id).toBe(1)
    expect(firstMatch(rules, { a: 'off' })?.id).toBe(2)
    expect(firstMatch(rules.slice(0, 1), { a: 'off' })).toBeUndefined()
  })
})

describe('allChoices', () => {
  it('lists every way to set the controls once', () => {
    const all = allChoices([
      { id: 'a', states: ['off', 'on'] },
      { id: 'b', states: ['none', 'low', 'high'] },
    ])
    expect(all).toHaveLength(6)
    expect(new Set(all.map((row) => `${row.a} ${row.b}`)).size).toBe(6)
  })
})

describe('unmet', () => {
  it('keeps the messages of what does not hold', () => {
    expect(
      unmet([
        [true, 'fine'],
        [false, 'broken'],
      ]),
    ).toEqual(['broken'])
  })
})

describe('onlyLowest', () => {
  it('gives the place of the lowest value, and nobody in a tie', () => {
    expect(onlyLowest([3, 1, 2])).toBe(1)
    expect(onlyLowest([1, 3, 1])).toBeUndefined()
    expect(onlyLowest([Infinity, Infinity])).toBeUndefined()
  })
})
