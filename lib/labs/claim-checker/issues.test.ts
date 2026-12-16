import { describe, expect, it } from 'vitest'

import { claimCheckerIssues } from '@/lib/labs/claim-checker/issues'
import { labSample } from '@/lib/testing/lab-sample'

const spec = labSample('claim-checker', 'ai-threats-and-grounding')

describe('claimCheckerIssues', () => {
  it('reports an answer that is already good', () => {
    const claims = spec.claims.filter(({ verdict }) => verdict === 'supported')
    expect(claimCheckerIssues({ ...spec, claims })).toEqual([
      'Both scores start below the line',
    ])
  })

  it('reports an answer that cannot become good', () => {
    const claims = spec.claims.filter(
      ({ verdict, isOffTopic }) => verdict !== 'supported' || isOffTopic,
    )
    expect(claimCheckerIssues({ ...spec, claims })).toEqual([
      'Some claim is supported and answers the question, so both can reach 1',
    ])
  })
})
