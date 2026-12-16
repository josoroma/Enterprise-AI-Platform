import { describe, expect, it } from 'vitest'

import { overlapScoreIssues } from '@/lib/labs/overlap-score/issues'
import { labSample } from '@/lib/testing/lab-sample'

const spec = labSample('overlap-score', 'evaluating-models')

describe('overlapScoreIssues', () => {
  it('reports a set where the top score is also the best text', () => {
    const candidates = spec.candidates.filter(({ id }) => id !== 'wrong-word')
    expect(overlapScoreIssues({ ...spec, candidates })).toContain(
      'In both editions, one bad text has the top ROUGE and one good text the lowest of the good ones',
    )
  })

  it('reports a good text that ROUGE hardly punishes', () => {
    // Without the rephrased text, the lowest of the good ones is a close copy.
    const candidates = spec.candidates.filter(({ id }) => id !== 'rephrased')
    expect(overlapScoreIssues({ ...spec, candidates })).toEqual([
      'ROUGE puts the bad one at least 0.3 above the good one',
    ])
  })

  it('reports editions that point to different texts', () => {
    const texts = spec.candidates.map(({ text }) => text)
    const candidates = spec.candidates.map((item, index) => ({
      ...item,
      text: {
        es: item.text.es,
        en: texts[(index + 1) % texts.length]?.en ?? '',
      },
    }))
    expect(overlapScoreIssues({ ...spec, candidates })).toContain(
      'Both editions point to the same two texts',
    )
  })
})
