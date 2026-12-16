import { describe, expect, it } from 'vitest'

import type { Choice } from '@/lib/labs/review-passes/types'
import {
  attentionAt,
  choose,
  isAtStart,
  review,
  startReview,
} from '@/lib/labs/review-passes/utils'
import { labSample } from '@/lib/testing/lab-sample'

const payroll = labSample('review-passes', 'breaking-down-work')
const tax = labSample('review-passes', 'independent-review')

const reasons = (spec: typeof payroll, choice: Choice) =>
  review(spec, choice).outcomes.map(({ reason }) => reason)

describe('attentionAt', () => {
  it('is best at both ends and worst in the middle', () => {
    for (const total of [8, 11, 14]) {
      expect(attentionAt(0, total)).toBe('close')
      expect(attentionAt(total - 1, total)).toBe('close')
      expect(attentionAt(Math.floor(total / 2), total)).toBe('skimmed')
    }
  })
})

describe('review', () => {
  it('contradicts itself and misses the middle in a single pass', () => {
    expect(reasons(payroll, { way: 'all', reviewer: 'author' })).toEqual([
      'read',
      'split',
      'skimmed',
      'skimmed',
    ])
  })

  it('finds the same with a larger window', () => {
    expect(review(payroll, { way: 'bigger', reviewer: 'author' })).toEqual(
      review(payroll, { way: 'all', reviewer: 'author' }),
    )
  })

  it('misses what is between files with one pass per file', () => {
    const result = review(payroll, { way: 'files', reviewer: 'author' })
    expect(result).toMatchObject({
      passes: payroll.files.length,
      found: 3,
      isComplete: false,
    })
    expect(result.attention.every((level) => level === 'close')).toBe(true)
    expect(result.outcomes[1]?.reason).toBe('agrees')
    expect(result.outcomes[3]?.reason).toBe('apart')
  })

  it('finds everything with a last pass across files', () => {
    expect(review(payroll, { way: 'both', reviewer: 'author' })).toMatchObject({
      passes: payroll.files.length + 1,
      found: 4,
      isComplete: true,
    })
  })

  it('repeats the idea of whoever wrote the code, even thinking longer', () => {
    for (const reviewer of ['author', 'thinking'] as const) {
      const result = review(tax, { way: 'both', reviewer })
      expect(result.found).toBe(3)
      expect(result.outcomes[1]).toMatchObject({
        reason: 'assumed',
        file: 'rounding.py',
      })
    }
    const fresh = review(tax, { way: 'both', reviewer: 'new' })
    expect(fresh.isComplete).toBe(true)
    expect(fresh.outcomes[1]?.reason).toBe('questioned')
  })
})

describe('choose', () => {
  it('keeps the goal once it is met', () => {
    const best = choose(payroll, startReview(), { way: 'both' })
    expect(best).toMatchObject({ isMet: true, runs: 1 })
    const back = choose(payroll, best, { way: 'all' })
    expect(back).toMatchObject({ isMet: true, runs: 2 })
    expect(isAtStart(back)).toBe(false)
    expect(isAtStart(startReview())).toBe(true)
  })
})
