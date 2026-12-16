import { describe, expect, it } from 'vitest'

import {
  confidenceReviewIssues,
  solutions,
} from '@/lib/labs/confidence-review/issues'
import { ConfidenceReviewSpecSchema } from '@/lib/labs/confidence-review/schema'
import { labSample } from '@/lib/testing/lab-sample'

const USES = ['human-review', 'data-extraction-case']
const census = labSample('confidence-review', 'human-review')

const withGroup = (id: string, change: object) => ({
  ...census,
  groups: census.groups.map((group) =>
    group.id === id ? { ...group, ...change } : group,
  ),
})

describe('confidenceReviewIssues', () => {
  it.each(USES)('finds nothing wrong in %s', (lesson) => {
    const spec = labSample('confidence-review', lesson)
    expect(confidenceReviewIssues(spec)).toEqual([])
    expect(solutions(spec).length).toBeGreaterThan(0)
  })

  it('reports hours that make the goal too hard or too easy', () => {
    expect(confidenceReviewIssues({ ...census, hours: 1 })).toEqual([
      'Everything looks fine at the start',
      'A threshold for each group meets the goal',
    ])
    expect(confidenceReviewIssues({ ...census, hours: 100 })).toEqual([
      'No single threshold meets the goal',
    ])
  })

  it('reports a group that hides nothing, or that everybody can see', () => {
    const typed = census.groups[0]
    expect(
      confidenceReviewIssues(withGroup('cursive', { bands: typed?.bands })),
    ).toContain('The sample of each group finds that the hidden one fails')
    expect(
      confidenceReviewIssues(withGroup('cursive', { volume: 4000 })),
    ).toContain(
      'The sample of everything barely reaches one group, and only one',
    )
  })

  it('reports a group that fails and does not say what happens', () => {
    expect(
      confidenceReviewIssues(withGroup('cursive', { harm: undefined })),
    ).toEqual(['Every group that can fail says what happens then'])
  })
})

describe('ConfidenceReviewSpecSchema', () => {
  const reject = (spec: object) =>
    ConfidenceReviewSpecSchema.safeParse(spec).error?.issues.map(
      ({ message }) => message,
    )

  it('rejects settings that are wrong on sight', () => {
    expect(reject(census)).toBeUndefined()
    expect(reject(withGroup('block', { id: 'typed' }))).toContain(
      'Each group has its own id',
    )
    expect(
      reject(withGroup('block', { bands: Array(8).fill([6, 0]) })),
    ).toContain('block: the bands add up to 50')
    expect(reject({ ...census, start: 82 })).toBeDefined()
    expect(reject(withGroup('block', { volume: 1801 }))).toBeDefined()
  })
})
