import { expect, it } from 'vitest'

import { stepByKey } from '@/lib/labs/keys'

it('moves along a list with the arrow keys and stays inside', () => {
  expect(stepByKey('ArrowDown', 0, 5)).toBe(1)
  expect(stepByKey('ArrowRight', 5, 5)).toBe(5)
  expect(stepByKey('ArrowUp', 0, 5)).toBe(0)
  expect(stepByKey('ArrowLeft', 3, 5)).toBe(2)
  expect(stepByKey('Home', 3, 5)).toBe(0)
  expect(stepByKey('End', 3, 5)).toBe(5)
  expect(stepByKey('a', 3, 5)).toBeUndefined()
})
