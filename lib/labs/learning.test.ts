import { describe, expect, it } from 'vitest'

import { averageMiss, fitCurve, isYes, trainLog } from '@/lib/labs/learning'

describe('trainLog', () => {
  const examples = [
    { row: [-1], yes: true },
    { row: [-0.5], yes: true },
    { row: [0.5], yes: false },
    { row: [1], yes: false },
  ]

  it('starts with the weights it gets and adds one set for each step', () => {
    const log = trainLog([0, 1], examples, 0.5, 20)
    expect(log).toHaveLength(21)
    expect(log[0]).toEqual([0, 1])
  })

  it('moves the boundary until every example is on its side', () => {
    const right = (weights: readonly number[] = []) =>
      examples.filter(({ row, yes }) => isYes(weights, row) === yes).length
    const log = trainLog([0, 1], examples, 0.5, 60)
    expect(right(log[0])).toBe(0)
    expect(right(log.at(-1))).toBe(4)
  })
})

describe('fitCurve', () => {
  it('finds the line or the bend the points came from', () => {
    const at = [-1, -0.5, 0, 0.5, 1]
    const line = at.map((x) => ({ x, y: 2 * x + 3 }))
    const bend = at.map((x) => ({ x, y: 4 * x * x - x }))
    expect(fitCurve(line, 1)(0.25)).toBeCloseTo(3.5, 5)
    expect(fitCurve(bend, 2)(0.25)).toBeCloseTo(0, 5)
  })

  it('goes through all the points with one power less than there are', () => {
    const points = [2, 9, 4, 7, 1].map((y, index) => ({ x: index / 2 - 1, y }))
    expect(averageMiss(fitCurve(points, 4), points)).toBeCloseTo(0, 4)
    expect(averageMiss(fitCurve(points, 1), points)).toBeGreaterThan(1)
  })
})

describe('averageMiss', () => {
  it('counts what is above and below alike', () => {
    const points = [
      { x: 0, y: 1 },
      { x: 1, y: -3 },
    ]
    expect(averageMiss(() => 0, points)).toBe(2)
  })
})
