import { describe, expect, it } from 'vitest'

import { START } from '@/lib/labs/rag-path/constants'
import type { Setup } from '@/lib/labs/rag-path/types'
import {
  bestTry,
  changeSetup,
  chooseQuestion,
  countSentences,
  cutDocuments,
  everySetup,
  findPassages,
  goToStep,
  isAtStart,
  leanest,
  measureTopics,
  namePassage,
  pickAnswer,
  searchPath,
  settle,
  similarity,
  startPath,
} from '@/lib/labs/rag-path/utils'
import { labSample } from '@/lib/testing/lab-sample'

const spec = labSample('rag-path', 'rag-and-vector-stores')
const { documents, questions } = spec

const questionOf = (id: string) => {
  const question = questions.find((item) => item.id === id)
  if (!question) throw new Error(`No question ${id}`)
  return question
}
const ask = (id: string, setup: Setup) => {
  const { about, answers } = questionOf(id)
  const found = findPassages(documents, about, setup)
  return {
    result: pickAnswer(answers, found)?.result,
    sentences: countSentences(found),
  }
}

describe('swimming on a Sunday', () => {
  it('is out of date in every setup without the minutes', () => {
    const results = everySetup(documents, questionOf('sunday'))
      .filter(({ isSynced }) => !isSynced)
      .map(({ result }) => result)
    expect(new Set(results)).toEqual(new Set(['outdated']))
    expect(ask('sunday', START).result).toBe('outdated')
  })

  it('needs two sentences, or one whole document', () => {
    expect(ask('sunday', { cut: 1, count: 1, isSynced: true }).result).toBe(
      'outdated',
    )
    expect(ask('sunday', { cut: 1, count: 2, isSynced: true })).toEqual({
      result: 'right',
      sentences: 2,
    })
    expect(ask('sunday', { cut: 0, count: 1, isSynced: true })).toEqual({
      result: 'right',
      sentences: 3,
    })
    expect(leanest(documents, questionOf('sunday'))).toBe(2)
  })

  it('finds the old hours a little closer than the new ones', () => {
    const found = findPassages(documents, questionOf('sunday').about, {
      cut: 1,
      count: 2,
      isSynced: true,
    })
    expect(
      found.map((passage) => [
        passage.document,
        Number(passage.similarity.toFixed(2)),
      ]),
    ).toEqual([
      ['rules', 0.97],
      ['minutes', 0.93],
    ])
  })
})

describe('rankPassages', () => {
  it('keeps the order of the documents when two are as similar', () => {
    const { ranked } = searchPath(
      spec,
      changeSetup(startPath(spec), { cut: 1, isSynced: true }),
    )
    const unrelated = ranked.filter((passage) => passage.similarity === 0)
    expect(unrelated.map(({ code }) => code)).toEqual([
      'A2',
      'A3',
      'B2',
      'B3',
      'C2',
    ])
  })
})

describe('the other questions', () => {
  it('needs two passages for the daughter', () => {
    for (const cut of [0, 1] as const) {
      const setup = { cut, isSynced: true }
      expect(ask('daughter', { ...setup, count: 1 }).result).toBe('incomplete')
      expect(ask('daughter', { ...setup, count: 2 }).result).toBe('right')
    }
  })

  it('has no answer about the bicycle in any setup', () => {
    const results = everySetup(documents, questionOf('bike'))
    expect(results).toHaveLength(24)
    expect(results.every(({ result }) => result === 'unknown')).toBe(true)
  })
})

describe('cutDocuments', () => {
  it('leaves the last passage shorter when the sentences do not divide', () => {
    const sizes = cutDocuments(documents.slice(0, 1), 3, true).map(
      ({ from, to }) => to - from + 1,
    )
    expect(sizes).toEqual([3, 1])
  })

  it('leaves out a document that has not been loaded', () => {
    const names = (isSynced: boolean) =>
      cutDocuments(documents, 0, isSynced).map((passage) => passage.document)
    expect(names(false)).not.toContain('minutes')
    expect(names(true)).toContain('minutes')
  })
})

describe('similarity', () => {
  it('is 1 for the same subjects and 0 for none in common', () => {
    expect(
      similarity({ pool: 1, hours: 2 }, { pool: 2, hours: 4 }),
    ).toBeCloseTo(1)
    expect(similarity({ pool: 1 }, { gym: 1 })).toBe(0)
    expect(similarity({}, { gym: 1 })).toBe(0)
  })
})

describe('measureTopics', () => {
  it('gives the numbers that multiply into the similarity', () => {
    const { about } = questionOf('sunday')
    const passage = { pool: 3, hours: 3, sunday: 3 }
    const [a, b] = [measureTopics(about), measureTopics(passage)]
    const sum = Object.keys(a).reduce(
      (total, topic) => total + (a[topic] ?? 0) * (b[topic] ?? 0),
      0,
    )
    expect(sum).toBeCloseTo(similarity(about, passage))
    expect(a.pool).toBeCloseTo(0.69)
  })
})

describe('namePassage', () => {
  it('says the document and which of its sentences', () => {
    expect(namePassage(0, { from: 0, to: 3 }, 0)).toBe('A')
    expect(namePassage(1, { from: 1, to: 1 }, 1)).toBe('B2')
    expect(namePassage(2, { from: 0, to: 1 }, 3)).toBe('C1–2')
    expect(namePassage(0, { from: 3, to: 3 }, 3)).toBe('A4')
  })
})

describe('what the reader does', () => {
  const start = startPath(spec)

  it('opens on the first question with nothing sent', () => {
    expect(start).toEqual({
      questionId: 'sunday',
      setup: START,
      step: 0,
      tried: [],
    })
    expect(isAtStart(spec, start)).toBe(true)
    expect(isAtStart(spec, goToStep(start, 1))).toBe(false)
  })

  it('stays between the first step and the answer', () => {
    expect(goToStep(start, -1).step).toBe(0)
    expect(goToStep(start, 9).step).toBe(5)
  })

  it('shows the answer at once after changing the search', () => {
    const next = changeSetup(goToStep(start, 2), { count: 3 })
    expect(next.step).toBe(5)
    expect(next.setup).toEqual({ ...START, count: 3 })
  })

  it('takes another question as far as the one before', () => {
    const next = chooseQuestion(goToStep(start, 3), 'hall')
    expect(next).toMatchObject({ questionId: 'hall', step: 3 })
  })

  it('searches for whatever the state says', () => {
    const { ranked, found, answer } = searchPath(
      spec,
      changeSetup(start, { cut: 1, count: 2, isSynced: true }),
    )
    expect(ranked).toHaveLength(10)
    expect(found.map(({ code }) => code)).toEqual(['A1', 'B1'])
    expect(answer?.result).toBe('right')
  })
})

describe('what counts as a try', () => {
  const start = startPath(spec)

  it('counts each answer to the first question once', () => {
    const asked = settle(spec, goToStep(start, 5))
    expect(asked.tried).toEqual([START])
    expect(settle(spec, asked)).toBe(asked)
  })

  it('does not count a question on its way, or another question', () => {
    for (const state of [
      goToStep(start, 4),
      goToStep(chooseQuestion(start, 'hall'), 5),
    ])
      expect(settle(spec, state)).toBe(state)
  })

  it('keeps the best right answer, whatever comes after it', () => {
    const loaded = settle(spec, changeSetup(start, { isSynced: true }))
    expect(bestTry(spec, settle(spec, goToStep(start, 5)))).toBeNull()
    expect(bestTry(spec, loaded)).toBe(3)
    const fewest = settle(spec, changeSetup(loaded, { cut: 1, count: 2 }))
    expect(bestTry(spec, fewest)).toBe(2)
    const worse = settle(spec, changeSetup(fewest, { cut: 0, count: 4 }))
    expect(bestTry(spec, worse)).toBe(2)
  })
})
