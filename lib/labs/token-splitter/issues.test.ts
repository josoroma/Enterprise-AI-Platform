import { describe, expect, it } from 'vitest'

import { tokenSplitterIssues } from '@/lib/labs/token-splitter/issues'
import { labSample } from '@/lib/testing/lab-sample'

const spec = labSample('token-splitter', 'tokens-and-embeddings')

describe('tokenSplitterIssues', () => {
  it('reports a sample that gives the word away, in either edition', () => {
    const [first, ...others] = spec.samples
    if (!first) throw new Error('The lesson has no samples')
    const samples = [
      { ...first, text: { ...first.text, en: 'A ripe kiwi' } },
      ...others,
    ]
    expect(tokenSplitterIssues({ ...spec, samples })).toEqual([
      `The sample "${first.id}" already meets the challenge in en: kiwi`,
    ])
  })
})
