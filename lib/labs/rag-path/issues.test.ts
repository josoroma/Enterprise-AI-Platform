import { describe, expect, it } from 'vitest'

import { ragPathIssues } from '@/lib/labs/rag-path/issues'
import { labSample } from '@/lib/testing/lab-sample'

const spec = labSample('rag-path', 'rag-and-vector-stores')

describe('ragPathIssues', () => {
  it('reports a late document nobody needs', () => {
    const documents = spec.documents.map((item) => ({ ...item, isLate: false }))
    expect(ragPathIssues({ ...spec, documents })).toEqual([
      'The first question is only answered right with the late document',
    ])
  })

  it('reports documents where every right answer costs the same', () => {
    // One document with one sentence arrives whole, however it is cut.
    const documents = spec.documents
      .filter(({ isLate }) => isLate)
      .map((item) => ({ ...item, sentences: item.sentences.slice(0, 1) }))
    expect(ragPathIssues({ ...spec, documents })).toEqual([
      'Some ways to get it right send more text to the model than others',
    ])
  })

  it('reports an answer that is right with nothing found', () => {
    const questions = spec.questions.map((question) => ({
      ...question,
      answers: question.answers.map((answer) => ({
        ...answer,
        result: 'right' as const,
      })),
    }))
    expect(ragPathIssues({ ...spec, questions })).toContain(
      'The first question cannot be answered with nothing found',
    )
  })
})
