import { describe, expect, it } from 'vitest'

import { retryLoopIssues } from '@/lib/labs/retry-loop/issues'
import {
  type RetryLoopSpec,
  RetryLoopSpecSchema,
} from '@/lib/labs/retry-loop/schema'
import { labSample } from '@/lib/testing/lab-sample'

const spec = labSample('retry-loop', 'validation-and-retries')
type Case = RetryLoopSpec['cases'][number]

/** The settings with one case changed. */
const change = (id: string, edit: (item: Case) => Partial<Case>) => ({
  ...spec,
  cases: spec.cases.map((item) =>
    item.id === id ? { ...item, ...edit(item) } : item,
  ),
})

describe('retryLoopIssues', () => {
  it('finds nothing wrong in the settings of the lesson', () => {
    expect(retryLoopIssues(spec)).toEqual([])
  })

  it('wants a case of each cause', () => {
    const cases = spec.cases.filter(({ cause }) => cause !== 'conflict')
    expect(retryLoopIssues({ ...spec, cases })).toEqual([
      'Some cases need a retry, one lacks the data and one contradicts itself',
    ])
  })

  it('reports a vague request that works', () => {
    expect(
      retryLoopIssues(change('date', ({ exact }) => ({ again: exact }))),
    ).toEqual(['date: a request that does not say what failed fails again'])
  })

  it('reports an exact error that does not fix a slip', () => {
    expect(
      retryLoopIssues(change('date', ({ same }) => ({ exact: same }))),
    ).toEqual(['date: the exact error corrects the field that fails'])
  })

  it('reports a retry that finds what no document says', () => {
    const { exact } = spec.cases[0] ?? {}
    if (!exact) throw new Error('No first case')
    expect(retryLoopIssues(change('seal', () => ({ exact })))).toContain(
      'seal: no retry solves what the document cannot answer',
    )
  })

  it('reports a conflict that is a misreading', () => {
    const { fields } = spec.cases.find(({ id }) => id === 'total') ?? {}
    expect(
      retryLoopIssues(change('conflict', () => ({ fields: fields ?? [] }))),
    ).toContain(
      'conflict: the document contradicts itself, and the fields copy it well',
    )
  })
})

describe('RetryLoopSpecSchema', () => {
  const messages = (changed: object) =>
    RetryLoopSpecSchema.safeParse(changed).error?.issues.map(
      ({ message }) => message,
    )

  it('rejects fields and lines that do not exist', () => {
    expect(messages(change('date', () => ({ flag: 'weight' })))).toEqual([
      'date: the check complains about a field it has',
    ])
    expect(
      messages(
        change('date', ({ fields }) => ({
          fields: fields.map((field) => ({ ...field, from: 'nowhere' })),
        })),
      ),
    ).toEqual(['date: a field comes from a line that exists'])
  })

  it('wants another document only when the data is absent', () => {
    expect(messages(change('seal', () => ({ elsewhere: undefined })))).toEqual([
      'seal: only data that is absent is in another document',
    ])
    expect(messages(change('date', () => ({ cause: 'absent' })))).toEqual([
      'date: only data that is absent is in another document',
    ])
  })
})
