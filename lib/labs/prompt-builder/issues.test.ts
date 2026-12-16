import { describe, expect, it } from 'vitest'

import { promptBuilderIssues } from '@/lib/labs/prompt-builder/issues'
import { labSample } from '@/lib/testing/lab-sample'

const spec = labSample('prompt-builder', 'your-first-prompt')

describe('promptBuilderIssues', () => {
  it('reports pieces that never help', () => {
    const lines = spec.lines.map(({ id, variants }) => ({
      id,
      variants: variants.map((variant) => ({ ...variant, meets: undefined })),
    }))
    expect(promptBuilderIssues({ ...spec, lines })).toEqual([
      'The request alone is not enough, and some combination is',
    ])
  })

  it('reports pieces that leave the answer empty', () => {
    // The filler only comes out without the format.
    const lines = spec.lines.filter(({ id }) => id === 'filler')
    expect(promptBuilderIssues({ ...spec, lines })).toContain(
      'Every combination of pieces gives an answer',
    )
  })

  it('reports a rule hidden by an earlier one', () => {
    const lines = spec.lines.map(({ id, variants }) => ({
      id,
      variants:
        id === 'filler'
          ? [
              ...variants,
              ...variants.map((variant) => ({
                ...variant,
                text: { es: 'Nunca sale', en: 'Never comes out' },
              })),
            ]
          : variants,
    }))
    expect(promptBuilderIssues({ ...spec, lines })).toEqual([
      'Every rule wins in some combination, so none is hidden by an earlier one',
    ])
  })
})
