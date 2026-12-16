import { describe, expect, it } from 'vitest'

import { EXAM_HISTORY_LENGTH, PROGRESS_VERSION } from '@/lib/progress/constants'
import type {
  ExamAttempt,
  ExamProgress,
  ExamRecord,
  LessonProgress,
} from '@/lib/progress/schema'
import {
  bestAttempt,
  changeAttempt,
  examStage,
  filterAttempt,
  finishAttempt,
  isLessonDone,
  parseProgress,
  share,
  startAttempt,
} from '@/lib/progress/utils'

const scored = (best: number): LessonProgress => ({
  practice: {},
  cards: {},
  quiz: { best, attempts: 1 },
})

describe('isLessonDone', () => {
  it('takes the bar itself and nothing below it', () => {
    expect(isLessonDone(scored(0.8))).toBe(true)
    expect(isLessonDone(scored(0.79))).toBe(false)
  })

  it('needs a quiz', () => {
    expect(isLessonDone({ practice: { one: 'right' }, cards: {} })).toBe(false)
  })
})

describe('share', () => {
  it('goes from none right to all right', () => {
    expect(share({ right: 0, total: 5 })).toBe(0)
    expect(share({ right: 4, total: 5 })).toBe(0.8)
    expect(share({ right: 5, total: 5 })).toBe(1)
  })
})

describe('parseProgress', () => {
  it('reads what was saved, the last lesson included', () => {
    const courses = {
      garden: { lastPath: '/garden/soil/', lessons: { soil: scored(1) } },
    }
    const text = JSON.stringify({
      state: { courses },
      version: PROGRESS_VERSION,
    })
    expect(parseProgress(text)).toEqual({ courses })
  })

  it('keeps the lessons of a course whose own fields are damaged', () => {
    const courses = { garden: { lastPath: 7, lessons: { soil: scored(1) } } }
    const text = JSON.stringify({ state: { courses }, version: 1 })
    expect(parseProgress(text)).toEqual({
      courses: { garden: { lessons: { soil: scored(1) } } },
    })
  })

  it('reads an exam part by part, so damage stays where it is', () => {
    const record = {
      number: 1,
      day: '2026-12-15',
      right: 3,
      total: 5,
      areas: { ground: { right: 1, total: 3 } },
    }
    const read = (exam: unknown) =>
      parseProgress(
        JSON.stringify({
          state: { courses: { garden: { lastPath: 7, exam } } },
          version: PROGRESS_VERSION,
        }),
      ).courses.garden?.exam
    const attempt = { number: 2, started: 500 }
    expect(read({ attempt, history: [record, { number: 'x' }] })).toEqual({
      attempt: {
        number: 2,
        started: 500,
        finished: false,
        clock: 'shown',
        feedback: 'instant',
        answers: {},
        flagged: [],
        seconds: 0,
      },
      history: [record],
    })
    expect(read({ attempt: { number: 0 }, history: [record] })).toEqual({
      history: [record],
    })
    expect(read({ attempt, history: 'x' })?.attempt?.number).toBe(2)
    expect(read('x')).toBeUndefined()
  })

  it.each([null, '', '{oops', 'null', '[]', '7', '{}'])(
    'takes %j as no progress',
    (text) => {
      expect(parseProgress(text)).toEqual({ courses: {} })
    },
  )
})

describe('a practice exam', () => {
  const record = (number: number, right: number): ExamRecord => ({
    number,
    right,
    total: 10,
    day: '2026-12-15',
    areas: {},
  })
  const result = (right: number) => () => ({
    right,
    total: 10,
    day: '2026-12-15',
    areas: {},
  })
  /** When the attempt of `started` did, and when a later one does. */
  const first = 1000
  const second = 2000
  const started = (history: ExamRecord[] = []): ExamProgress =>
    startAttempt({ history }, first, { clock: 'shown', feedback: 'end' })
  const at = (seconds: number) => (attempt: ExamAttempt) => ({
    ...attempt,
    seconds,
  })

  it('starts clean, whatever the attempt before had', () => {
    const before = changeAttempt(started(), first, (attempt) => ({
      ...attempt,
      answers: { e1: ['a'] },
      flagged: ['e1'],
      questionId: 'e1',
      seconds: 90,
    }))
    const closed = finishAttempt(before, first, result(5))
    const { attempt } = startAttempt(closed, second, {
      clock: 'off',
      feedback: 'instant',
    })
    expect(attempt).toEqual({
      number: 2,
      started: second,
      finished: false,
      clock: 'off',
      feedback: 'instant',
      answers: {},
      flagged: [],
      seconds: 0,
    })
  })

  it('is before, in or after an attempt', () => {
    const open = started()
    expect(examStage(undefined)).toBe('start')
    expect(examStage(open.attempt)).toBe('run')
    expect(examStage(finishAttempt(open, first, result(5)).attempt)).toBe(
      'result',
    )
  })

  it('numbers a new attempt after every one it knows of', () => {
    expect(started().attempt?.number).toBe(1)
    expect(started([record(3, 5), record(7, 5)]).attempt?.number).toBe(8)
    const closed = finishAttempt(started(), first, result(5))
    expect(
      startAttempt({ ...closed, history: [] }, second, {
        clock: 'off',
        feedback: 'end',
      }).attempt?.number,
    ).toBe(2)
  })

  it('does not start over an attempt that is open', () => {
    const open = changeAttempt(started(), first, at(80))
    expect(startAttempt(open, second, { clock: 'off', feedback: 'end' })).toBe(
      open,
    )
  })

  it('never takes back time that was used', () => {
    const later = changeAttempt(started(), first, at(80))
    expect(changeAttempt(later, first, at(30)).attempt?.seconds).toBe(80)
    expect(changeAttempt(later, first, at(81)).attempt?.seconds).toBe(81)
  })

  it('changes only the open attempt that started when it is told', () => {
    const open = started()
    expect(changeAttempt(open, second, at(5))).toBe(open)
    expect(changeAttempt({ history: [] }, first, at(5))).toEqual({
      history: [],
    })
    const closed = finishAttempt(open, first, result(5))
    expect(changeAttempt(closed, first, at(5))).toBe(closed)
    expect(finishAttempt(closed, first, result(9))).toBe(closed)
  })

  it('tells a new attempt from an erased one with the same number', () => {
    const erased = started()
    const open = startAttempt({ history: [] }, second, {
      clock: 'shown',
      feedback: 'end',
    })
    expect(open.attempt?.number).toBe(erased.attempt?.number)
    expect(changeAttempt(open, first, at(1800))).toBe(open)
    expect(finishAttempt(open, first, result(0))).toBe(open)
    const closed = finishAttempt(open, second, result(5))
    expect(filterAttempt(closed, first, 'all')).toBe(closed)
  })

  it('keeps the answers of the last attempt, and its result in the history', () => {
    const open = changeAttempt(started(), first, (attempt) => ({
      ...attempt,
      answers: { e1: ['a'] },
    }))
    const grade = ({ answers }: ExamAttempt) =>
      result(Object.keys(answers).length)()
    expect(finishAttempt(open, first, grade)).toMatchObject({
      attempt: { number: 1, finished: true, answers: { e1: ['a'] } },
      history: [{ number: 1, right: 1, total: 10 }],
    })
  })

  it('remembers what the result shows, for the attempt it belongs to', () => {
    const open = started()
    expect(filterAttempt(open, first, 'all')).toBe(open)
    const closed = finishAttempt(open, first, result(5))
    expect(filterAttempt(closed, second, 'all')).toBe(closed)
    const { attempt, history } = filterAttempt(closed, first, 'flagged')
    expect(attempt).toEqual({ ...closed.attempt, filter: 'flagged' })
    expect(history).toBe(closed.history)
    expect(
      startAttempt({ attempt, history }, second, {
        clock: 'off',
        feedback: 'end',
      }).attempt?.filter,
    ).toBeUndefined()
  })

  it('finds the best attempt, the first one of equals', () => {
    expect(bestAttempt([])).toBeNull()
    expect(
      bestAttempt([record(1, 4), record(2, 8), record(3, 8)])?.number,
    ).toBe(2)
    // A longer exam with more right answers can still be a lower share.
    expect(
      bestAttempt([record(1, 8), { ...record(2, 9), total: 20 }])?.number,
    ).toBe(1)
  })

  it('keeps a short history that never loses the best attempt', () => {
    let exam: ExamProgress = { history: [] }
    for (const [index, right] of [3, 9, 1, 2, 3, 4, 5, 6, 7].entries()) {
      exam = startAttempt(exam, index, { clock: 'shown', feedback: 'end' })
      exam = finishAttempt(exam, index, result(right))
    }
    expect(exam.history).toHaveLength(EXAM_HISTORY_LENGTH)
    expect(exam.history.map(({ number }) => number)).toEqual([2, 5, 6, 7, 8, 9])
  })
})
