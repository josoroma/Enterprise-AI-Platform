import { describe, expect, it } from 'vitest'

import type { MeterState } from '@/lib/labs/cost-meter/types'
import {
  answerMeter,
  compareWays,
  firstWin,
  isCheapest,
  loadJob,
  moveMeter,
  planCost,
  poseBetween,
  poseOf,
  priceAt,
  requestCost,
  startMeter,
  volumeStops,
  waysOf,
} from '@/lib/labs/cost-meter/utils'
import type { CostMeterSpec } from '@/lib/labs/schema'
import { labSample } from '@/lib/testing/lab-sample'

const bill = labSample('cost-meter', 'genai-costs')
const custom = labSample('cost-meter', 'customization-tradeoffs')

const requestOf = (id: string, isCached = false) => {
  const job = bill.jobs.find((item) => item.id === id)
  if (!job || !bill.tokens) throw new Error(`No job ${id}`)
  return requestCost(bill.tokens.price, { ...job, isCached }).total
}

const priceOf = (id: string, isCached = false) => ({
  now: requestOf(id, isCached),
  full: requestOf(id),
})

/** The state with the slider on a volume. */
const at = (state: MeterState, spec: CostMeterSpec, requests: number) =>
  moveMeter(state, 'volume', { place: requests / spec.volume.step })

/** What each plan costs at a state, in whole dollars. */
const costsOf = (spec: CostMeterSpec, state: MeterState) => {
  const { offers, late } = compareWays(spec, state)
  return Object.fromEntries(
    [...offers, ...late].map(({ way, cost }) => [way.id, Math.round(cost)]),
  )
}

describe('requestCost', () => {
  it('adds up what comes in and what goes out', () => {
    expect(requestOf('chat')).toBeCloseTo(0.003, 6)
  })

  it('costs less when the repeated part is cached', () => {
    expect(requestOf('chat', true)).toBeCloseTo(0.00165, 6)
  })
})

describe('the plans of a monthly bill', () => {
  const live = bill.plans.filter(({ isDelayed }) => !isDelayed)
  const reserved = live.findIndex(({ id }) => id === bill.goal)
  const costsAt = (requests: number) =>
    live.map((plan) => Math.round(planCost(plan, requests, 1, priceOf('chat'))))

  it('compares the plans at one volume', () => {
    expect(costsAt(200_000)).toEqual([600, 1050, 900])
    expect(costsAt(300_000)).toEqual([900, 1575, 900])
  })

  it('reserves capacity from 300,000 requests, and later with the cache', () => {
    const stops = volumeStops(bill.volume)
    expect(firstWin(stops, live, reserved, 1, priceOf('chat'))).toBe(300_000)
    expect(firstWin(stops, live, reserved, 1, priceOf('chat', true))).toBe(
      550_000,
    )
  })

  it('halves the night job in batch', () => {
    const night = bill.jobs.find(({ id }) => id === 'nightly')
    const costs = bill.plans.map((plan) =>
      planCost(plan, night?.requests ?? 0, 1, priceOf('nightly')),
    )
    expect(costs[0]).toBeCloseTo(42, 6)
    expect(costs[2]).toBeCloseTo(21, 6)
  })

  it('does not give the cache to the plan that answers later', () => {
    const [standard, , batch] = bill.plans
    if (!standard || !batch) throw new Error('The sample lost a plan')
    const cached = priceOf('chat', true)
    expect(planCost(standard, 200_000, 1, cached)).toBeCloseTo(330, 6)
    expect(planCost(batch, 200_000, 1, cached)).toBeCloseTo(300, 6)
    expect(planCost(batch, 200_000, 1, priceOf('chat'))).toBeCloseTo(300, 6)
  })
})

describe('the plans of a custom model', () => {
  const costsAt = (requests: number) =>
    custom.plans.map((plan) => planCost(plan, requests, 6))

  it('counts the setup and the months', () => {
    expect(costsAt(20_000)).toEqual([1440, 4440, 5520])
    expect(costsAt(200_000)).toEqual([14_400, 6600, 6600])
  })

  it('calls equal costs a tie, so both are the cheapest', () => {
    const tie = costsAt(70_000)
    expect(tie.slice(0, 2)).toEqual([5040, 5040])
    expect([isCheapest(tie, 0), isCheapest(tie, 1)]).toEqual([true, true])
    expect(isCheapest(tie, 2)).toBe(false)
  })
})

describe('isCheapest', () => {
  it.each([
    ['fifty cents apart', [10.5, 10], [false, true]],
    ['one cent apart', [10.01, 10], [false, true]],
    ['apart by less than what a price shows', [10.004, 10], [true, true]],
  ])('with two costs %s', (_, costs, expected) => {
    expect(costs.map((__, plan) => isCheapest(costs, plan))).toEqual(expected)
  })

  it('says no about a plan that is not there', () => {
    expect(isCheapest([10], 1)).toBe(false)
  })
})

describe('volumeStops', () => {
  it('goes from nothing to the last place of the slider', () => {
    const stops = volumeStops(bill.volume)
    expect([stops[0], stops.at(-1)]).toEqual([0, bill.volume.max])
  })
})

describe('the controls', () => {
  const chat = startMeter(bill)

  it('open on the first job, with the cache off and nothing answered', () => {
    expect(chat).toMatchObject({
      jobId: 'chat',
      place: 20,
      fresh: 500,
      answer: 250,
      isCached: false,
      isFound: false,
      isWrong: false,
    })
    expect(startMeter(custom)).toMatchObject({ jobId: 'now', months: 6 })
  })

  it('keep the cache as it was when another job loads', () => {
    const election = loadJob(bill, 'election', chat)
    expect(costsOf(bill, election)).toEqual({
      standard: 1200,
      priority: 2100,
      batch: 600,
      reserved: 900,
    })
    const cached = loadJob(bill, 'election', { ...chat, isCached: true })
    expect(cached.isCached).toBe(true)
    expect(costsOf(bill, cached)).toEqual({
      standard: 660,
      priority: 1155,
      batch: 600,
      reserved: 900,
    })
  })

  it('load the lengths of a job, even after the reader moved them', () => {
    const moved = moveMeter(chat, 'length', { fresh: 4000, answer: 1000 })
    expect(loadJob(bill, 'chat', moved)).toMatchObject({
      fresh: 500,
      answer: 250,
    })
  })
})

describe('compareWays', () => {
  const chat = startMeter(bill)

  it('leaves a plan out only while somebody waits', () => {
    const ids = (state: MeterState) => {
      const { offers, late } = compareWays(bill, state)
      return [offers, late].map((all) => all.map(({ way }) => way.id))
    }
    expect(ids(chat)).toEqual([['standard', 'reserved', 'priority'], ['batch']])
    expect(ids(loadJob(bill, 'election', chat))[1]).toEqual(['batch'])
    expect(ids(loadJob(bill, 'nightly', chat))).toEqual([
      ['batch', 'standard', 'priority', 'reserved'],
      [],
    ])
  })

  it('puts first, in a tie, the plan that wins from there on', () => {
    const tie = compareWays(bill, at(chat, bill, 300_000))
    expect(tie.cheapest.map(({ id }) => id)).toEqual(['standard', 'reserved'])
    expect(tie.offers[0]?.way.id).toBe('reserved')
    expect(tie.offers.slice(0, 2).map(({ cost }) => Math.round(cost))).toEqual([
      900, 900,
    ])
  })

  it('finds no winning volume when the plan never wins', () => {
    const short = moveMeter(chat, 'length', { fresh: 100, answer: 50 })
    const cached = moveMeter(short, 'cache', { isCached: true })
    expect(compareWays(bill, cached).win).toBeUndefined()
  })

  it('looks for another volume when the months change', () => {
    const start = startMeter(custom)
    const winIn = (months: number) =>
      compareWays(custom, moveMeter(start, 'months', { months })).win
    expect([winIn(6), winIn(12), winIn(1)]).toEqual([70_000, 50_000, 270_000])
  })

  it('gives each plan a letter and dashes of its own', () => {
    const [job] = bill.jobs
    if (!job) throw new Error('The sample lost its job')
    const ways = waysOf(bill, job)
    expect(ways.map(({ letter }) => letter)).toEqual(['A', 'B', 'C', 'D'])
    expect(new Set(ways.map(({ dash }) => dash)).size).toBe(4)
  })
})

describe.each([
  ['genai-costs', bill, 300_000],
  ['customization-tradeoffs', custom, 70_000],
])('the challenge of %s', (_, spec, win) => {
  const start = startMeter(spec)

  it('is met with one place of the slider, and not where it opens', () => {
    expect(answerMeter(spec, start)).toMatchObject({
      isFound: false,
      isWrong: true,
    })
    const right = volumeStops(spec.volume).filter(
      (requests) => answerMeter(spec, at(start, spec, requests)).isFound,
    )
    expect(right).toEqual([win])
  })

  it('forgets a wrong answer when something moves, and keeps a right one', () => {
    const wrong = answerMeter(spec, start)
    expect(at(wrong, spec, win).isWrong).toBe(false)
    const found = answerMeter(spec, at(wrong, spec, win))
    expect(at(found, spec, 0).isFound).toBe(true)
    const [, other] = spec.jobs
    expect(loadJob(spec, other?.id ?? '', found).isFound).toBe(true)
  })
})

it('asks for 550,000 requests once the cache is on', () => {
  const cached = moveMeter(startMeter(bill), 'cache', { isCached: true })
  const answer = (requests: number) =>
    answerMeter(bill, at(cached, bill, requests)).isFound
  expect([answer(300_000), answer(540_000), answer(550_000)]).toEqual([
    false,
    false,
    true,
  ])
})

describe('the way between two states', () => {
  const from = poseOf(bill, startMeter(bill))
  const to = poseOf(
    bill,
    loadJob(bill, 'nightly', { isCached: true, isFound: false }),
  )

  it('starts at one and ends at the other', () => {
    expect(poseBetween(from, to, 0)).toEqual(from)
    expect(poseBetween(from, to, 1)).toEqual(to)
  })

  it('costs halfway when the cache is halfway', () => {
    const cached = { ...from, cache: 1 }
    const { now, full } = priceAt(bill, poseBetween(from, cached, 0.5))
    expect(now).toBeCloseTo((0.003 + 0.00165) / 2, 9)
    expect(full).toBeCloseTo(0.003, 9)
  })
})
