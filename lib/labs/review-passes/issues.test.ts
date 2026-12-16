import { describe, expect, it } from 'vitest'

import {
  everyChoice,
  reviewPassesIssues,
} from '@/lib/labs/review-passes/issues'
import { ReviewPassesSpecSchema } from '@/lib/labs/review-passes/schema'
import { labSample } from '@/lib/testing/lab-sample'

const payroll = labSample('review-passes', 'breaking-down-work')
const tax = labSample('review-passes', 'independent-review')

describe('reviewPassesIssues', () => {
  it.each([payroll, tax])('finds nothing wrong in a lesson', (spec) => {
    expect(reviewPassesIssues(spec)).toEqual([])
  })

  it('tries every review a reader can ask for', () => {
    expect(everyChoice(payroll)).toHaveLength(4)
    expect(everyChoice(tax)).toHaveLength(9)
  })

  it('reports problems in files that a single pass reads well', () => {
    const swap: Record<string, string> = {
      'contracts.py': 'bonuses.py',
      'bonuses.py': 'contracts.py',
    }
    const files = payroll.files.map((file) => swap[file] ?? file)
    expect(reviewPassesIssues({ ...payroll, files })).toContain(
      'A twin has one file read closely and one that is not',
    )
    const problems = payroll.problems.filter(
      ({ id }) => id !== 'last-day-twice',
    )
    expect(reviewPassesIssues({ ...payroll, problems })).toEqual([
      'A single pass misses a problem in one file and one between two',
    ])
  })
})

describe('ReviewPassesSpecSchema', () => {
  const messages = (spec: object, change: object) =>
    ReviewPassesSpecSchema.safeParse({ ...spec, ...change }).error?.issues.map(
      ({ message }) => message,
    )

  it('rejects a way that is missing and a file that does not exist', () => {
    expect(messages(payroll, { ways: ['all', 'bigger', 'files'] })).toEqual([
      'The ways are all, files and both, each once, and maybe bigger',
    ])
    expect(messages(payroll, { files: payroll.files.slice(0, 5) })).toContain(
      'A problem is in files that exist',
    )
  })

  it('rejects an assumption without its problem, and the reverse', () => {
    const message = 'An assumption comes with the one problem it hides'
    expect(messages(payroll, { assumption: tax.assumption })).toEqual([message])
    expect(messages(tax, { assumption: undefined })).toEqual([message])
  })

  it('rejects two lines in the same room', () => {
    const problems = payroll.problems.map((problem) =>
      problem.kind === 'twin'
        ? { ...problem, files: ['salary.py', 'deductions.py'] }
        : problem,
    )
    expect(messages(payroll, { problems })).toEqual([
      'What joins two files does not cross another problem that needs its room',
    ])
  })
})
