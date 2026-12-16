import { describe, expect, it } from 'vitest'

import { promptTestsIssues } from '@/lib/labs/prompt-tests/issues'
import { labSample } from '@/lib/testing/lab-sample'

describe('promptTestsIssues', () => {
  it('reports cases that pass from the start', () => {
    const spec = labSample('prompt-tests', 'prompt-techniques')
    const cases = spec.cases.map((item) => ({ ...item, passesWhen: [{}] }))
    expect(promptTestsIssues({ ...spec, cases })).toEqual([
      'The prompt the lab opens with does not pass everything',
    ])
  })

  it('reports a case no change fixes', () => {
    const spec = labSample('prompt-tests', 'prompt-techniques')
    const cases = spec.cases.map((item) => ({
      ...item,
      passesWhen: [{ role: ['on'], examples: ['none'] }],
    }))
    expect(promptTestsIssues({ ...spec, cases })).toEqual([
      'Some combination of changes passes everything',
    ])
  })

  it('reports versions with none to go back to', () => {
    const spec = labSample('prompt-tests', 'prompt-versions')
    const versions = spec.versions && {
      ...spec.versions,
      published: spec.versions.published.filter((_, index) => index !== 1),
    }
    expect(promptTestsIssues({ ...spec, versions })).toEqual([
      'An earlier version passes every case, so there is one to go back to',
    ])
  })
})
