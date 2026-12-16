import { describe, expect, it } from 'vitest'

import { ENOUGH, PER_GROUP } from '@/lib/labs/confidence-review/constants'
import type { ConfidenceReviewSpec } from '@/lib/labs/confidence-review/schema'
import type { ReviewState } from '@/lib/labs/confidence-review/types'
import {
  applyThresholds,
  chooseReach,
  chooseSample,
  drawRandom,
  isAtStart,
  marksOf,
  runReview,
  sampleSize,
  setThreshold,
  startReview,
  weeklyTotal,
} from '@/lib/labs/confidence-review/utils'
import { labSample } from '@/lib/testing/lab-sample'

const census = labSample('confidence-review', 'human-review')
const customs = labSample('confidence-review', 'data-extraction-case')

const groupIn = (
  spec: ConfidenceReviewSpec,
  state: ReviewState,
  id: string,
) => {
  const found = runReview(spec, state).groups.find(
    ({ group }) => group.id === id,
  )
  if (!found) throw new Error(`There is no group ${id}`)
  return found
}

const looked = (spec: ConfidenceReviewSpec) =>
  chooseSample(startReview(spec), 'each')

/** Thresholds of their own, after checking 50 of each. */
const withOwn = (
  spec: ConfidenceReviewSpec,
  thresholds: Record<string, number>,
) =>
  Object.entries(thresholds).reduce(
    (state, [id, threshold]) => setThreshold(state, id, threshold),
    chooseReach(spec, looked(spec), 'own'),
  )

describe('the two samples', () => {
  it('cost the same, and one of them hardly reaches the small group', () => {
    const sizes = census.groups.map((group) => drawRandom(census, group).length)
    expect(sizes).toEqual([120, 27, 3])
    expect(sizes.reduce((sum, size) => sum + size, 0)).toBe(sampleSize(census))
    expect(
      customs.groups.map((group) => drawRandom(customs, group).length),
    ).toEqual([114, 30, 6])
    for (const group of census.groups)
      expect(marksOf(group)).toHaveLength(PER_GROUP)
  })

  it('give the same average, and only one shows what it hides', () => {
    const before = runReview(census, startReview(census))
    const after = runReview(census, looked(census))
    expect(Math.round(before.average * 100)).toBe(97)
    expect(Math.round(after.average * 100)).toBe(97)
    expect(before.groups.map(({ tone }) => tone)).toEqual([
      'good',
      'good',
      'unknown',
    ])
    expect(after.groups.map(({ tone }) => tone)).toEqual([
      'good',
      'good',
      'bad',
    ])
    expect(after.groups.map(({ right }) => right)).toEqual([49, 48, 30])
  })
})

describe('thresholds', () => {
  it('count what passes, what is wrong in it and the hours', () => {
    const cursive = groupIn(census, looked(census), 'cursive')
    expect(cursive).toMatchObject({ passed: 124, wrong: 32, reviewed: 76 })
    expect(cursive.hours).toBeCloseTo(0.76)
    expect(runReview(census, startReview(census)).hours).toBeCloseTo(16.64)
  })

  it('send everything to a person at the end of the scale', () => {
    const state = setThreshold(looked(customs), 'origin', 100)
    const run = runReview(customs, state)
    for (const { passed, tone } of run.groups)
      expect([passed, tone]).toEqual([0, 'good'])
    expect(run.hours).toBeCloseTo(weeklyTotal(customs) / customs.perHour)
    expect(run.isOver).toBe(true)
  })

  it('move together until the reader separates them, and come back', () => {
    const shared = setThreshold(looked(census), 'cursive', 90)
    expect(groupIn(census, shared, 'typed').threshold).toBe(90)
    const own = setThreshold(chooseReach(census, shared, 'own'), 'cursive', 95)
    expect(groupIn(census, own, 'typed').threshold).toBe(90)
    expect(groupIn(census, own, 'cursive').threshold).toBe(95)
    const back = chooseReach(census, own, 'all')
    expect(groupIn(census, back, 'cursive').threshold).toBe(90)
    const again = chooseReach(census, back, 'own')
    expect(groupIn(census, again, 'cursive').threshold).toBe(95)
  })
})

describe('the goal', () => {
  const solved = { typed: 75, cursive: 95 }

  it('needs each group checked, few mistakes and the hours there are', () => {
    expect(runReview(census, withOwn(census, solved)).isMet).toBe(true)
    expect(
      runReview(census, chooseSample(withOwn(census, solved), 'random')).isMet,
    ).toBe(false)
    // Raising one threshold takes more hours than there are.
    expect(runReview(census, withOwn(census, { cursive: 95 }))).toMatchObject({
      isOver: true,
      isMet: false,
    })
  })

  it('has no threshold that helps where the model is sure and wrong', () => {
    for (const origin of [60, 70, 80, 90, 95])
      expect(
        groupIn(customs, withOwn(customs, { origin }), 'origin').tone,
      ).toBe('bad')
    expect(
      runReview(customs, withOwn(customs, { value: 80, origin: 100 })).isMet,
    ).toBe(true)
  })

  it('is met by using the thresholds, and stays met', () => {
    const ready = withOwn(census, solved)
    expect(ready.isDone).toBe(false)
    const used = applyThresholds(census, ready)
    expect(used).toMatchObject({ isUsed: true, isDone: true })
    expect(setThreshold(used, 'cursive', 60)).toMatchObject({
      isUsed: false,
      isDone: true,
    })
  })

  it('brings to light after a week what the sample did not warn of', () => {
    const used = applyThresholds(census, startReview(census))
    expect(used.isDone).toBe(false)
    const cursive = groupIn(census, used, 'cursive')
    expect(cursive).toMatchObject({ tone: 'bad', isLate: true, wrong: 32 })
    expect(cursive.checked.length).toBeGreaterThanOrEqual(ENOUGH)
    expect(groupIn(census, used, 'typed').isLate).toBe(false)
  })
})

it('knows when there is nothing to start over', () => {
  const start = startReview(census)
  expect(isAtStart(census, start)).toBe(true)
  for (const state of [
    looked(census),
    setThreshold(start, 'typed', 60),
    chooseReach(census, start, 'own'),
    applyThresholds(census, start),
  ])
    expect(isAtStart(census, state)).toBe(false)
})
