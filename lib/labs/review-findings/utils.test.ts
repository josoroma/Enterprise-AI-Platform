import { describe, expect, it } from 'vitest'

import { OFF } from '@/lib/labs/constants'
import type { ReviewState } from '@/lib/labs/review-findings/types'
import {
  isSolved,
  openStep,
  readWeek,
  setCategory,
  setLine,
  setWording,
  spareOff,
  startReview,
} from '@/lib/labs/review-findings/utils'
import { labSample } from '@/lib/testing/lab-sample'

const spec = labSample('review-findings', 'explicit-criteria')
const start = startReview()

const turnOff = (...ids: string[]): ReviewState =>
  ids.reduce((state, id) => setCategory(spec, state, id, false), start)

/** Reported, real among them, and serious bugs the team reads. */
const summary = (state: ReviewState) => {
  const { marks, stopAt } = readWeek(spec, state)
  const reported = marks.filter(({ status }) => status !== 'hidden')
  return {
    stopAt,
    reported: reported.length,
    real: reported.filter(({ kind }) => kind !== 'false').length,
    seen: marks.filter(
      ({ kind, status }) => kind === 'serious' && status === 'read',
    ).length,
  }
}

describe('readWeek', () => {
  it('stops at the fifth false alarm, and nobody reads what is behind', () => {
    expect(summary(start)).toEqual({
      stopAt: 8,
      reported: 25,
      real: 12,
      seen: 1,
    })
    const { marks } = readWeek(spec, start)
    expect(marks.filter(({ isLast }) => isLast)).toHaveLength(1)
    expect(marks.map(({ at }) => at)).toEqual(marks.map((_, at) => at + 1))
  })

  it('barely gets better with a general sentence, which hides a serious bug', () => {
    expect(summary(setLine(spec, start, 'conservative'))).toEqual({
      stopAt: 13,
      reported: 19,
      real: 10,
      seen: 2,
    })
    expect(summary(setLine(spec, start, 'confident'))).toEqual({
      stopAt: 14,
      reported: 17,
      real: 9,
      seen: 1,
    })
  })

  it('reads the whole week without the noisy category', () => {
    expect(summary(turnOff('comments'))).toEqual({
      stopAt: null,
      reported: 14,
      real: 10,
      seen: 4,
    })
    expect(summary(turnOff('style')).stopAt).toBe(8)
  })

  it('depends on the wording once the category comes back', () => {
    const later = openStep(start, 'later')
    expect(summary(later).reported).toBe(14)
    expect(summary(setWording(spec, later, 'accurate'))).toEqual(summary(start))
    expect(summary(setWording(spec, later, 'sure')).stopAt).toBe(14)
    expect(summary(setWording(spec, later, 'contradicts'))).toEqual({
      stopAt: null,
      reported: 16,
      real: 12,
      seen: 4,
    })
  })
})

describe('isSolved', () => {
  it('wants only the noisy category off, and no general sentence', () => {
    expect(isSolved(spec, start)).toBe(false)
    expect(isSolved(spec, turnOff('comments'))).toBe(true)
    expect(isSolved(spec, turnOff('comments', 'security'))).toBe(false)
    expect(
      isSolved(spec, setLine(spec, turnOff('comments'), 'confident')),
    ).toBe(false)
  })

  it('does not count a category turned off for nothing', () => {
    const state = turnOff('comments', 'style')
    expect(spareOff(spec, state)).toEqual(['style'])
    expect(isSolved(spec, state)).toBe(false)
  })

  it('remembers what was solved, whatever comes next', () => {
    const solved = turnOff('comments')
    expect(solved.solved).toEqual(['today'])
    const undone = setCategory(spec, solved, 'comments', true)
    expect(undone).toMatchObject({ off: [], line: OFF, solved: ['today'] })
    const later = openStep(undone, 'later')
    expect(isSolved(spec, later)).toBe(false)
    expect(setWording(spec, later, 'contradicts').solved).toEqual([
      'today',
      'later',
    ])
  })
})
