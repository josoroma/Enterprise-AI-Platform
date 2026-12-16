import { describe, expect, it } from 'vitest'

import {
  errorReportIssues,
  everySheet,
  honestSheet,
} from '@/lib/labs/error-report/issues'
import { readSheet } from '@/lib/labs/error-report/utils'
import { ErrorReportSpecSchema } from '@/lib/labs/error-report/schema'
import { labSample } from '@/lib/testing/lab-sample'

const USES = ['tool-errors', 'error-propagation']

describe('errorReportIssues', () => {
  it.each(USES)('finds nothing wrong in %s', (lesson) => {
    const spec = labSample('error-report', lesson)
    expect(errorReportIssues(spec)).toEqual([])
    for (const item of spec.cases)
      expect(readSheet(spec, item, honestSheet(spec, item)).tone).toBe('good')
  })

  it('tries every result a reader can write', () => {
    // Five categories, three answers to the retry and two messages, and one
    // result that is not an error.
    expect(everySheet(labSample('error-report', 'tool-errors'))).toHaveLength(
      5 * 3 * 2 + 1,
    )
    expect(
      everySheet(labSample('error-report', 'error-propagation')),
    ).toHaveLength(3 * 2 * 2 * 2 + 1)
  })

  it('reports fields that leave no road, or more than one', () => {
    const spec = labSample('error-report', 'tool-errors')
    const with_ = (closes: string[]) => ({
      ...spec,
      fields: spec.fields.map((field) =>
        field.kind === 'text' ? { ...field, closes } : field,
      ),
    })
    expect(
      errorReportIssues(with_(['retry', 'fix', 'explain', 'hand-over'])),
    ).toContain('Whatever the result says, a road stays open')
    const loose = {
      ...spec,
      fields: spec.fields.filter(({ id }) => id !== 'retryable'),
    }
    expect(errorReportIssues(loose)).toContain(
      'date: a result that says it all leaves one road',
    )
  })

  it('reports a lab where everything failed', () => {
    const spec = labSample('error-report', 'tool-errors')
    const cases = spec.cases.filter(({ right }) => right !== spec.flag.move)
    expect(errorReportIssues({ ...spec, cases })).toEqual([
      'Something failed in some cases and nothing in others',
    ])
  })
})

describe('ErrorReportSpecSchema', () => {
  const spec = labSample('error-report', 'tool-errors')
  const messages = (change: object) =>
    ErrorReportSpecSchema.safeParse({ ...spec, ...change }).error?.issues.map(
      ({ message }) => message,
    )

  it('rejects a detail that is not a text and a road that does not exist', () => {
    expect(messages({ detail: 'category' })).toEqual([
      'The field that says what to do is a text',
    ])
    expect(messages({ flag: { ...spec.flag, move: 'fly' } })).toContain(
      'The road without the flag exists',
    )
  })

  it('rejects a case that leaves something out', () => {
    const [first, ...rest] = spec.cases
    const name = first?.id
    expect(messages({ cases: [{ ...first, truth: {} }, ...rest] })).toEqual([
      `${name}: a failure says what is true of each field, and nothing else does`,
    ])
    expect(
      messages({ cases: [{ ...first, vague: undefined }, ...rest] }),
    ).toEqual([
      `${name}: only a failure has a right road taken without the details`,
    ])
    expect(messages({ cases: [{ ...first, ends: {} }, ...rest] })).toEqual([
      `${name}: every road has an end`,
    ])
  })
})
