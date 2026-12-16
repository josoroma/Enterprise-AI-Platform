import { describe, expect, it } from 'vitest'

import {
  FRAMES,
  MOMENTS,
  SPAN,
  TICKS,
} from '@/lib/labs/batch-planner/constants'
import { everyPlan } from '@/lib/labs/batch-planner/issues'
import type { Plan } from '@/lib/labs/batch-planner/types'
import {
  batchesAMonth,
  changePlan,
  currentPlan,
  departures,
  hourX,
  isDone,
  isLate,
  judge,
  longestOf,
  nextDeparture,
  openCase,
  startPlanner,
  stretches,
  traceTrips,
  worstOf,
} from '@/lib/labs/batch-planner/utils'
import { labSample } from '@/lib/testing/lab-sample'

const spec = labSample('batch-planner', 'batch-processing')
const batch = (interval: number): Plan => ({ way: 'batch', interval })
const direct: Plan = { way: 'direct', interval: 48 }

const find = (id: string) => {
  const item = spec.cases.find((one) => one.id === id)
  if (!item) throw new Error(`There is no case ${id}`)
  return item
}

describe('the longest wait', () => {
  it('is the interval plus the 24 hours of a batch', () => {
    expect(worstOf(batch(4))).toBe(28)
    expect(worstOf(batch(48))).toBe(72)
    expect(worstOf(direct)).toBe(0)
  })

  it('is the one of the first request of the drawing, for every plan', () => {
    for (const item of spec.cases)
      for (const plan of everyPlan(spec)) {
        const waits = traceTrips(plan, item).map(
          ({ arrives, returns }) => returns - arrives,
        )
        expect(waits[0]).toBe(worstOf(plan))
        expect(Math.max(...waits)).toBe(waits[0])
      }
  })

  it('misses the batch that leaves as the request arrives', () => {
    expect(nextDeparture(0, 12)).toBe(12)
    expect(nextDeparture(11, 12)).toBe(12)
    expect(nextDeparture(12, 12)).toBe(24)
  })
})

describe('judge', () => {
  it.each([
    ['letters', 12],
    ['review', 24],
    ['chat', null],
    ['cloudy-water', null],
  ])('finds the longest interval for %s', (id, longest) => {
    expect(longestOf(spec, find(id))).toBe(longest)
  })

  it('tells late, on time with too many batches, and right', () => {
    const tones = [48, 24, 12, 8, 4].map(
      (interval) => judge(spec, find('letters'), batch(interval)).tone,
    )
    expect(tones).toEqual(['bad', 'bad', 'good', 'half', 'half'])
  })

  it('accepts one by one only where no batch is fast enough', () => {
    expect(judge(spec, find('letters'), direct).tone).toBe('half')
    expect(judge(spec, find('chat'), direct).tone).toBe('good')
    for (const interval of spec.intervals)
      expect(judge(spec, find('cloudy-water'), batch(interval)).tone).toBe(
        'bad',
      )
  })

  it('counts a request that comes back right at its deadline as on time', () => {
    const item = { ...find('letters'), deadline: { value: 36, unit: 'hour' } }
    expect(
      judge(spec, item as (typeof spec.cases)[number], batch(12)).tone,
    ).toBe('good')
  })
})

describe('the drawing', () => {
  it('has room for every trip and every deadline', () => {
    for (const item of spec.cases)
      for (const plan of everyPlan(spec))
        for (const { returns, due } of traceTrips(plan, item))
          expect(Math.max(returns, due)).toBeLessThanOrEqual(SPAN)
    for (const frame of Object.values(FRAMES)) {
      expect(hourX(frame, SPAN)).toBeLessThanOrEqual(frame.width)
      expect(hourX(frame, Math.max(...TICKS))).toBeLessThan(frame.width - 15)
      const { barY, bar, gap } = frame.rest
      expect(barY + gap * (MOMENTS.length - 2) + bar).toBeLessThan(frame.height)
    }
  })

  it('cuts a trip where its deadline passes', () => {
    const [worst] = traceTrips(batch(24), find('letters'))
    if (!worst) throw new Error('There is no trip')
    expect(isLate(worst)).toBe(true)
    expect(stretches(worst).map(({ id, from, to }) => [id, from, to])).toEqual([
      ['wait', 0, 24],
      ['wait-late', 24, 24],
      ['batch', 24, 40],
      ['batch-late', 40, 48],
    ])
  })

  it('shows every batch that leaves, and none one by one', () => {
    expect(departures(batch(24))).toEqual([0, 24, 48, 72])
    expect(departures(direct)).toEqual([])
  })

  it('counts the batches of a month', () => {
    expect([4, 12, 24].map(batchesAMonth)).toEqual([180, 60, 30])
  })
})

describe('the state', () => {
  it('keeps the plan of each case, and what was solved', () => {
    const solved = changePlan(spec, startPlanner(spec), { interval: 12 })
    expect(solved.solved).toEqual(['letters'])
    const spoiled = changePlan(spec, solved, { way: 'direct' })
    expect(spoiled.solved).toEqual(['letters'])
    const chat = openCase(spoiled, 'chat')
    expect(currentPlan(spec, chat)).toEqual(batch(spec.start))
    expect(currentPlan(spec, openCase(chat, 'letters'))).toEqual({
      way: 'direct',
      interval: 12,
    })
  })

  it('is done when every case is solved', () => {
    const end = spec.cases.reduce((state, item) => {
      const longest = longestOf(spec, item)
      const open = openCase(state, item.id)
      expect(isDone(spec, open)).toBe(false)
      return changePlan(spec, open, longest ? batch(longest) : direct)
    }, startPlanner(spec))
    expect(isDone(spec, end)).toBe(true)
  })
})
