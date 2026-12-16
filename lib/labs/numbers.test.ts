import { expect, it } from 'vitest'

import { clamp, round } from '@/lib/labs/numbers'

it('rounds to two decimals, or to as many as asked', () => {
  expect(round(1.23456)).toBe(1.23)
  expect(round(-1.236)).toBe(-1.24)
  expect(round(1.26, 1)).toBe(1.3)
  expect(round(1.5, 0)).toBe(2)
})

it('holds a value between two limits', () => {
  expect(clamp(5, 0, 10)).toBe(5)
  expect(clamp(-1, 0, 10)).toBe(0)
  expect(clamp(11, 0, 10)).toBe(10)
  expect(clamp(5, 8, 2)).toBe(2)
})
