import { describe, expect, it } from 'vitest'

import { nextTokenIssues } from '@/lib/labs/next-token/issues'
import { labSample } from '@/lib/testing/lab-sample'

const spec = labSample('next-token', 'inference-parameters', 'temperature')

describe('nextTokenIssues', () => {
  it('finds nothing wrong with what the lessons use', () => {
    expect(nextTokenIssues(spec)).toEqual([])
    expect(
      nextTokenIssues(labSample('next-token', 'strengths-and-limits')),
    ).toEqual([])
    expect(
      nextTokenIssues(
        labSample('next-token', 'inference-parameters', 'length'),
      ),
    ).toEqual([])
  })

  it('reports two texts that want the same dials', () => {
    const texts = spec.texts.map((text) => ({
      ...text,
      aim: 'steady' as const,
    }))
    expect(nextTokenIssues({ ...spec, texts })).toContain(
      'No setting is right for both texts, so each job needs its own',
    )
  })

  it('reports a text that reaches its aim as the lab opens', () => {
    // Five words with the same score come out about as often as each other.
    const texts = spec.texts.map((text) =>
      text.aim === 'varied'
        ? { ...text, words: text.words.map((word) => ({ ...word, score: 1 })) }
        : text,
    )
    expect(nextTokenIssues({ ...spec, texts })).toContain(
      'The dials the lab opens with reach neither aim',
    )
  })

  it('reports an aim the dials cannot reach', () => {
    const texts = spec.texts.map((text) =>
      text.aim === 'varied' ? { ...text, words: text.words.slice(0, 3) } : text,
    )
    expect(nextTokenIssues({ ...spec, texts })).toEqual([
      'Every text reaches its aim with some setting of the dials',
    ])
  })
})
