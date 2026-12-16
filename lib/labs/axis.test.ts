import { describe, expect, it } from 'vitest'

import { axisTicks, roundStep } from '@/lib/labs/axis'

describe('roundStep', () => {
  it.each([
    [0.03, 0.05],
    [0.2, 0.2],
    [0.3 / 3, 0.1],
    [1, 1],
    [6.4, 10],
    [76, 100],
    [200, 200],
  ])('goes from %d up to %d', (least, step) => {
    expect(roundStep(least)).toBeCloseTo(step, 12)
  })
})

describe('axisTicks', () => {
  it.each([
    [{ min: 6, max: 38 }, [10, 20, 30], 0],
    [{ min: 0, max: 380 }, [0, 100, 200, 300], 0],
    [{ min: 15, max: 340 }, [100, 200, 300], 0],
    [{ min: 0, max: 5 }, [0, 1, 2, 3, 4, 5], 0],
    [{ min: -3, max: 12 }, [0, 5, 10], 0],
    [{ min: -30, max: 45 }, [-20, 0, 20, 40], 0],
  ])('goes over %j in round numbers', (axis, values, decimals) => {
    expect(axisTicks(axis)).toEqual({ values, decimals })
  })

  it.each([
    [{ min: 0, max: 1 }, [0, 0.2, 0.4, 0.6, 0.8, 1], 1],
    [{ min: 0, max: 0.3 }, [0, 0.1, 0.2, 0.3], 1],
    [{ min: 0, max: 0.2 }, [0, 0.05, 0.1, 0.15, 0.2], 2],
  ])('keeps both ends of the short axis %j', (axis, values, decimals) => {
    expect(axisTicks(axis)).toEqual({ values, decimals })
  })
})
