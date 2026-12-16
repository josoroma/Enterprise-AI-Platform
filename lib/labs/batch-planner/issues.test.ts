import { describe, expect, it } from 'vitest'

import { batchPlannerIssues } from '@/lib/labs/batch-planner/issues'
import { BatchPlannerSpecSchema } from '@/lib/labs/batch-planner/schema'
import { labSample } from '@/lib/testing/lab-sample'

const spec = labSample('batch-planner', 'batch-processing')

describe('batchPlannerIssues', () => {
  it('finds nothing wrong in the lesson', () => {
    expect(batchPlannerIssues(spec)).toEqual([])
  })

  it('reports a job that is on time before anybody acts', () => {
    expect(batchPlannerIssues({ ...spec, start: 12 })).toContain(
      'letters: it is late at the start',
    )
  })

  it('reports jobs that all go the same way', () => {
    const only = (ids: string[]) =>
      batchPlannerIssues({
        ...spec,
        cases: spec.cases.filter(({ id }) => ids.includes(id)),
      })
    expect(only(['letters', 'review'])).toEqual([
      'No interval is short enough for some job',
    ])
    expect(only(['letters', 'chat'])).toEqual([
      'Two jobs go in batches, at different intervals',
    ])
  })
})

describe('BatchPlannerSpecSchema', () => {
  it.each([
    ['a start that is not an interval', { start: 10 }],
    ['intervals out of order', { intervals: [8, 4, 48] }],
    ['a repeated case', { cases: [...spec.cases.slice(1), spec.cases[1]] }],
    [
      'a deadline past the end of the drawing',
      {
        cases: spec.cases.map((item) => ({
          ...item,
          deadline: { value: 70, unit: 'hour' },
        })),
      },
    ],
  ])('rejects %s', (_, change) => {
    expect(
      BatchPlannerSpecSchema.safeParse({ ...spec, ...change }).success,
    ).toBe(false)
  })
})
