import { describe, expect, it } from 'vitest'

import { MAX_STEPS, START } from '@/lib/labs/boundary-trainer/constants'
import { boundaryTrainerIssues } from '@/lib/labs/boundary-trainer/issues'
import type { TrainerState } from '@/lib/labs/boundary-trainer/types'
import {
  allExamples,
  chooseGroups,
  countRight,
  judge,
  lineAlong,
  relabel,
  restsAt,
  settledAt,
  startTrainer,
  swingPath,
  toggleLabel,
  train,
  trainFor,
} from '@/lib/labs/boundary-trainer/utils'
import { labSample } from '@/lib/testing/lab-sample'

const one = labSample(
  'boundary-trainer',
  'learning-from-data',
  'rule-from-examples',
)
const two = labSample(
  'boundary-trainer',
  'learning-from-data',
  'missing-examples',
)
const { axes, examples, fresh } = one

/** The examples with these firmness values, by their position. */
const at = (...values: number[]): number[] =>
  examples.flatMap(({ x }, index) => (values.includes(x) ? [index] : []))

/** The three firmest ready mangoes, which the lesson asks to change. */
const firmest = at(5.2, 5.9, 6.1)

describe('training on the mangoes', () => {
  const log = train(examples, axes)

  it('gets more of the 14 right with each step, up to all of them', () => {
    const right = log.map((weights) => countRight(weights, examples, axes))
    expect(right.slice(0, 7)).toEqual([3, 6, 10, 11, 13, 13, 14])
    expect(settledAt(log, examples, axes)).toBe(6)
    expect(restsAt(log, examples, axes)).toBe(6)
  })

  it('has finite weights at every step', () => {
    expect(log).toHaveLength(MAX_STEPS + 1)
    expect(log.flat().every(Number.isFinite)).toBe(true)
  })

  it('learns what the labels say, also when they are wrong', () => {
    const last = train(relabel(examples, firmest), axes).at(-1) ?? START
    expect(countRight(last, examples, axes)).toBe(11)
    expect(countRight(last, fresh, axes)).toBe(3)
  })

  it('does not learn a wrong label that is alone', () => {
    examples.forEach((_, index) => {
      const last = train(relabel(examples, [index]), axes).at(-1) ?? START
      expect(countRight(last, examples, axes)).toBe(14)
    })
  })

  it('gives the same lines once a label is put back', () => {
    expect(relabel(examples, [])).toEqual(examples)
    expect(train(relabel(relabel(examples, [2]), [2]), axes)).toEqual(log)
    const start = startTrainer(one)
    const back = toggleLabel(toggleLabel(start, 2), 2)
    expect(back).toEqual(start)
    expect(trainFor(one, back).log).toEqual(log)
  })
})

describe('the farm that was missing', () => {
  const missing = two.missing?.examples ?? []
  const both = allExamples(two)

  it('is all wrong until its mangoes are in the training', () => {
    const first = train(two.examples, two.axes)
    const taught = first[settledAt(first, two.examples, two.axes)] ?? START
    expect(countRight(taught, missing, two.axes)).toBe(0)

    // The reader goes on from the line already learned, not from START.
    const { log } = trainFor(two, chooseGroups(two, startTrainer(two), true))
    expect(log[0]).toEqual(taught)
    const right = log.map((weights) => countRight(weights, both, two.axes))
    expect(right.slice(0, 7)).toEqual([14, 13, 13, 13, 14, 14, 15])
    expect(countRight(log.at(-1) ?? START, missing, two.axes)).toBe(4)
    expect(settledAt(log, both, two.axes)).toBe(12)
  })
})

describe('what the reader does', () => {
  it.each([
    ['rule-from-examples', one, 0],
    ['missing-examples', two, 6],
  ])('opens %s with no goal met', (_, spec, step) => {
    expect(boundaryTrainerIssues(spec)).toEqual([])
    const start = startTrainer(spec)
    expect(start.step).toBe(step)
    expect(judge(spec, start)).toEqual(start)
  })

  it('meets the first half only with the new cases on the drawing', () => {
    const trained = { ...startTrainer(one), step: 6 }
    expect(judge(one, trained).hasLearned).toBe(false)
    expect(judge(one, { ...trained, isTesting: true }).hasLearned).toBe(true)
    expect(
      judge(one, { ...trained, step: 5, isTesting: true }).hasLearned,
    ).toBe(false)
  })

  it('does not meet the first half with a wrong label in the training', () => {
    const resisted = { ...startTrainer(one), step: 30, changed: at(3.2) }
    const { line } = trainFor(one, resisted)
    expect(countRight(line, [...examples, ...fresh], axes)).toBe(18)
    expect(judge(one, { ...resisted, isTesting: true }).hasLearned).toBe(false)
  })

  it('meets the second half once the line has learned a wrong label', () => {
    const start = startTrainer(one)
    const taught = (changed: number[], step: number) =>
      judge(one, { ...start, changed, step }).hasMislearned
    expect(trainFor(one, { ...start, changed: firmest }).restsAt).toBe(5)
    expect(taught(firmest, 4)).toBe(false)
    expect(taught(firmest, 5)).toBe(true)
    expect(taught(firmest.slice(0, 2), MAX_STEPS)).toBe(false)
    // Far apart, and one of each kind: the others outweigh them.
    expect(taught(at(3.2, 9.6, 8.1), MAX_STEPS)).toBe(false)
  })

  it('keeps a goal once it is met', () => {
    const met = judge(one, {
      ...startTrainer(one),
      step: MAX_STEPS,
      isTesting: true,
    })
    const later = judge(one, toggleLabel({ ...met, isTesting: false }, 4))
    expect(later).toMatchObject({ step: 0, changed: [4], hasLearned: true })
  })

  it('meets the goal of the missing group at step 12 with both', () => {
    const both = chooseGroups(two, startTrainer(two), true)
    expect(both.step).toBe(0)
    const isMet = (step: number) => judge(two, { ...both, step }).hasLearned
    expect([0, 6, 11, 12, MAX_STEPS].map(isMet)).toEqual([
      false,
      false,
      false,
      true,
      true,
    ])
  })

  it('goes back to the line of the first group', () => {
    const start = startTrainer(two)
    const back = chooseGroups(two, chooseGroups(two, start, true), false)
    expect(back).toEqual(start)
  })
})

describe('the way to the next line', () => {
  const start = startTrainer(one)
  const { log } = trainFor(one, start)
  const path = (from: TrainerState, to: TrainerState) =>
    swingPath(one, from, to, trainFor(one, from).line)

  it('takes the steps in between, forward and back', () => {
    expect(path(start, { ...start, step: 1 })).toEqual(log.slice(0, 2))
    expect(path(start, { ...start, step: 30 })).toEqual(log)
    expect(path({ ...start, step: 8 }, { ...start, step: 4 })).toEqual(
      log.slice(4, 9).reverse(),
    )
    expect(path(start, start)).toEqual([START, START])
  })

  it('goes straight to the start of another training', () => {
    const trained = { ...start, step: 20 }
    expect(path(trained, toggleLabel(trained, 3))).toEqual([log[20], START])
  })

  it('leaves from one line and arrives at the other', () => {
    const line = log.slice(0, 4)
    const sides = (weights: readonly number[]) =>
      examples.map((item) => countRight(weights, [item], axes))
    line.forEach((weights, index) => {
      expect(sides(lineAlong(line, index / 3))).toEqual(sides(weights))
    })
    expect(lineAlong([START], 0.5).every(Number.isFinite)).toBe(true)
  })
})
