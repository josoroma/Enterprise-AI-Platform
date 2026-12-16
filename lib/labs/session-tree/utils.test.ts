import { describe, expect, it } from 'vitest'

import type { Answer } from '@/lib/labs/session-tree/types'
import {
  answerCase,
  costOf,
  currentAnswer,
  endOf,
  everyAnswer,
  isFinished,
  openCase,
  startTree,
} from '@/lib/labs/session-tree/utils'
import { labSample } from '@/lib/testing/lab-sample'

const spec = labSample('session-tree', 'resuming-and-forking')

const caseOf = (id: string) => {
  const found = spec.cases.find((item) => item.id === id)
  if (!found) throw new Error(`There is no situation ${id}`)
  return found
}

const RESUME: Answer = { way: 'resume', isTold: false }
const TOLD: Answer = { way: 'resume', isTold: true }
const FORK: Answer = { way: 'fork', isTold: false }
const FRESH: Answer = { way: 'fresh', isTold: false }

describe('costOf', () => {
  it.each([
    ['next-day', [null, 'extra', 'twice']],
    ['teammate', ['stale', null, 'stale', 'twice']],
    ['two-fixes', ['mixed', null, 'twice']],
    ['after-fork', ['stale', null, 'stale', 'twice']],
    ['rewrite', ['stale', 'clutter', 'stale', null]],
  ])('judges every way to go on in %s', (id, costs) => {
    const item = caseOf(id)
    expect(
      everyAnswer(item).map((answer) => costOf(spec, item, answer)),
    ).toEqual(costs)
  })

  it('keeps a session while half of what it read is still true', () => {
    const item = caseOf('teammate')
    const half = { ...item, changed: spec.files.slice(0, 6) }
    const most = { ...item, changed: spec.files.slice(0, 7) }
    expect(costOf(spec, half, TOLD)).toBeNull()
    expect(costOf(spec, half, FRESH)).toBe('twice')
    expect(costOf(spec, most, TOLD)).toBe('clutter')
    expect(costOf(spec, most, FRESH)).toBeNull()
  })
})

it('tells a resumed session apart from one that was told', () => {
  const item = caseOf('teammate')
  expect(endOf(item, RESUME)).toBe(item.ends.resume)
  expect(endOf(item, TOLD)).toBe(item.ends.told)
  expect(endOf(caseOf('next-day'), TOLD)).toBe(caseOf('next-day').ends.resume)
})

describe('answerCase', () => {
  it('solves a situation once, and a later mistake does not undo it', () => {
    const start = startTree(spec)
    expect(currentAnswer(start)).toBeNull()
    const wrong = answerCase(spec, start, FORK)
    expect(wrong.solved).toEqual([])
    const right = answerCase(spec, wrong, RESUME)
    expect(right.solved).toEqual(['next-day'])
    const again = answerCase(spec, answerCase(spec, right, FRESH), RESUME)
    expect(again.solved).toEqual(['next-day'])
  })

  it('finishes when every situation is solved', () => {
    const end = spec.cases.reduce((state, item) => {
      expect(isFinished(spec, state)).toBe(false)
      const right = everyAnswer(item).find(
        (answer) => costOf(spec, item, answer) === null,
      )
      return answerCase(spec, openCase(state, item.id), right ?? RESUME)
    }, startTree(spec))
    expect(isFinished(spec, end)).toBe(true)
  })
})
