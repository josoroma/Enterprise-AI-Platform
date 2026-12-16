import { describe, expect, it } from 'vitest'

import { everySheet, honestSheet } from '@/lib/labs/error-report/issues'
import type { ErrorReportSpec } from '@/lib/labs/error-report/schema'
import type { ReportState } from '@/lib/labs/error-report/types'
import {
  currentRun,
  currentSheet,
  isFinished,
  ON,
  openCase,
  readSheet,
  setField,
  setFlag,
  startReport,
  TODAY,
} from '@/lib/labs/error-report/utils'
import { labSample } from '@/lib/testing/lab-sample'

const hotels = labSample('error-report', 'tool-errors')
const drought = labSample('error-report', 'error-propagation')

const caseOf = (spec: ErrorReportSpec, id: string) => {
  const found = spec.cases.find((item) => item.id === id)
  if (!found) throw new Error(`There is no case ${id}`)
  return found
}

/** What the agent does in a case with these fields in an error. */
const react = (
  spec: ErrorReportSpec,
  id: string,
  values: Record<string, string>,
) =>
  readSheet(spec, caseOf(spec, id), {
    isFlagged: true,
    isTouched: true,
    values,
  })

/** Writes the honest result of every case, one field at a time. */
const solveAll = (spec: ErrorReportSpec): ReportState =>
  spec.cases.reduce((state, item) => {
    const { isFlagged, values } = honestSheet(spec, item)
    const opened = openCase(state, item.id)
    return isFlagged
      ? Object.entries(values).reduce(
          (next, [field, value]) => setField(spec, next, field, value),
          opened,
        )
      : setFlag(spec, opened, false)
  }, startReport(spec))

describe('readSheet', () => {
  it('repeats the same call after a bare error, whatever happened', () => {
    for (const item of hotels.cases) {
      const run = readSheet(hotels, item, TODAY)
      expect(run.move).toBe('retry')
      expect(run.way).toBe('habit')
      expect(run.open).toHaveLength(4)
    }
  })

  it('cannot tell a hidden failure from an empty answer', () => {
    const hidden = { ...TODAY, isFlagged: false }
    for (const item of hotels.cases) {
      const run = readSheet(hotels, item, hidden)
      expect(run.move).toBe('go-on')
      expect(run.tone).toBe(item.id === 'full' ? 'good' : 'bad')
    }
    expect(new Set(hotels.cases.map(({ plain }) => plain)).size).toBe(1)
  })

  it('still repeats when only the category is there', () => {
    for (const [id, category] of [
      ['date', 'validation'],
      ['two-nights', 'business'],
      ['island', 'permission'],
    ] as const) {
      expect(react(hotels, id, { category }).move).toBe('retry')
      expect(react(hotels, id, { category, retryable: 'no' })).toMatchObject({
        move: caseOf(hotels, id).right,
        way: 'only',
        tone: 'half',
        missing: ['message'],
      })
    }
  })

  it('follows the message, with the other roads still open', () => {
    const run = react(hotels, 'two-nights', { message: ON })
    expect(run).toMatchObject({ move: 'explain', way: 'told', tone: 'half' })
    expect(run.open).toHaveLength(4)
  })

  it('does what a false field says, and names it', () => {
    const run = react(hotels, 'timeout', { category: 'business' })
    expect(run.lies).toEqual(['category'])
    const blocked = react(hotels, 'date', { retryable: 'yes', message: ON })
    expect(blocked).toMatchObject({
      move: 'retry',
      blocker: 'isRetryable',
      tone: 'bad',
    })
    // The right road, for a reason that is not the real one.
    expect(
      react(hotels, 'island', {
        category: 'transient',
        retryable: 'no',
        message: ON,
      }),
    ).toMatchObject({ move: 'hand-over', tone: 'half', lies: ['category'] })
  })

  it('blames the flag alone when nothing had failed', () => {
    const run = react(hotels, 'full', { category: 'transient' })
    expect(run).toMatchObject({
      isFlagWrong: true,
      blocker: 'isError',
      lies: [],
      tone: 'bad',
    })
  })

  it('closes one bad road with each field of a subagent', () => {
    const steps: [Record<string, string>, string][] = [
      [{}, 'repeat'],
      [{ attempted: ON }, 'stop'],
      [{ attempted: ON, partial: ON }, 'rewrite'],
      [{ attempted: ON, partial: ON, failure: 'timeout' }, 'other'],
    ]
    for (const [values, move] of steps)
      expect(react(drought, 'rain', values).move).toBe(move)
  })

  it('tells each ending as it is written', () => {
    for (const spec of [hotels, drought])
      for (const item of spec.cases)
        for (const sheet of everySheet(spec)) {
          const { move, tone, end } = readSheet(spec, item, sheet)
          expect([item.ends[move], item.vague]).toContain(end)
          expect(tone === 'bad').toBe(move !== item.right)
        }
  })
})

describe('the state', () => {
  it.each([
    ['tool-errors', hotels],
    ['error-propagation', drought],
  ] as const)('reaches the goal of %s and not before', (_, spec) => {
    expect(isFinished(spec, startReport(spec))).toBe(false)
    const end = solveAll(spec)
    expect(isFinished(spec, end)).toBe(true)
    expect(end.solved).toHaveLength(spec.cases.length)
  })

  it('keeps a case solved, and what each one says, after other changes', () => {
    const end = solveAll(hotels)
    const back = setField(hotels, openCase(end, 'date'), 'category', null)
    expect(currentRun(hotels, back).tone).not.toBe('good')
    expect(isFinished(hotels, back)).toBe(true)
    expect(currentSheet(openCase(back, 'timeout')).values.category).toBe(
      'transient',
    )
  })

  it('takes a field out and keeps the rest', () => {
    const start = startReport(hotels)
    const two = setField(
      hotels,
      setField(hotels, start, 'category', 'business'),
      'retryable',
      'no',
    )
    expect(currentSheet(setField(hotels, two, 'category', null))).toEqual({
      isFlagged: true,
      isTouched: true,
      values: { retryable: 'no' },
    })
    // What was written is still there when the flag comes back.
    expect(
      currentSheet(setFlag(hotels, setFlag(hotels, two, false), true)).values,
    ).toEqual({ category: 'business', retryable: 'no' })
  })
})
