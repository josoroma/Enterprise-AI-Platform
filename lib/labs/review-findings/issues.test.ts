import { describe, expect, it } from 'vitest'

import {
  everyToday,
  reviewFindingsIssues,
} from '@/lib/labs/review-findings/issues'
import { ReviewFindingsSpecSchema } from '@/lib/labs/review-findings/schema'
import { labSample } from '@/lib/testing/lab-sample'

const spec = labSample('review-findings', 'explicit-criteria')

describe('reviewFindingsIssues', () => {
  it('finds nothing wrong in the lesson', () => {
    expect(reviewFindingsIssues(spec)).toEqual([])
    // Three general sentences, counting none, and four switches.
    expect(everyToday(spec)).toHaveLength(3 * 2 ** 4)
  })

  it('reports a team that stops even without the noisy category', () => {
    expect(reviewFindingsIssues({ ...spec, patience: 4 })).toContain(
      'Today, only turning off the noisy category works',
    )
  })

  it('reports a general sentence that costs nothing', () => {
    const lines = spec.lines.map((line) => ({ ...line, hides: [1] }))
    expect(reviewFindingsIssues({ ...spec, lines })).toContain(
      'Each general sentence silences one serious bug',
    )
  })

  it('reports two right wordings, or one that loses a real finding', () => {
    const keep = (keeps: number[]) => ({
      ...spec,
      wordings: spec.wordings.map((one) =>
        one.id === 'accurate' ? one : { ...one, keeps },
      ),
    })
    expect(reviewFindingsIssues(keep([12, 17]))).toEqual([
      'Later, one wording works',
    ])
    expect(reviewFindingsIssues(keep([12]))).toContain(
      'The right wording keeps every real finding',
    )
  })
})

describe('ReviewFindingsSpecSchema', () => {
  const fails = (change: object) =>
    ReviewFindingsSpecSchema.safeParse({
      ...spec,
      ...change,
    }).error?.issues.map(({ message }) => message)

  it('accepts the lesson', () => {
    expect(fails({})).toBeUndefined()
  })

  it('rejects what does not exist', () => {
    expect(fails({ noisy: 'speed' })).toContain('The noisy category exists')
    expect(
      fails({ wordings: spec.wordings.map((one) => ({ ...one, keeps: [2] })) }),
    ).toEqual(['A wording keeps findings of the noisy category'])
    expect(
      fails({ lines: spec.lines.map((one) => ({ ...one, hides: [26] })) }),
    ).toEqual(['A general sentence hides findings that exist'])
  })

  it('rejects a week with a gap', () => {
    const categories = spec.categories.map((one) => ({
      ...one,
      findings: one.findings.filter(({ at }) => at !== 2),
    }))
    expect(fails({ categories })).toContain(
      'The findings fill the places of the week, one in each',
    )
  })
})
