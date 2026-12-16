import { describe, expect, it } from 'vitest'

import { LOCALES } from '@/lib/i18n/constants'
import type { Locale } from '@/lib/i18n/types'
import { CUTS, LAST_STEP, MAX_PASSAGES } from '@/lib/labs/rag-path/constants'
import type { RagPathState, Setup } from '@/lib/labs/rag-path/types'
import {
  changeSetup,
  chooseQuestion,
  goToStep,
  settle,
  startPath,
} from '@/lib/labs/rag-path/utils'
import { viewPath } from '@/lib/labs/rag-path/view'
import { labSample } from '@/lib/testing/lab-sample'

const spec = labSample('rag-path', 'rag-and-vector-stores')
const start = startPath(spec)

const ask = (id: string, change: Partial<Setup> = {}, locale: Locale = 'en') =>
  viewPath(spec, changeSetup(chooseQuestion(start, id), change), locale)

const at = (step: number, locale: Locale = 'en') =>
  viewPath(spec, goToStep(start, step), locale)

describe('every state of the lab', () => {
  const statesOf = (questionId: string): RagPathState[] =>
    CUTS.flatMap((cut) =>
      [false, true].flatMap((isSynced) =>
        Array.from({ length: MAX_PASSAGES }, (_, index) => index + 1).flatMap(
          (count) =>
            Array.from({ length: LAST_STEP + 1 }, (_, step) => ({
              questionId,
              setup: { cut, count, isSynced },
              step,
              tried: [],
            })),
        ),
      ),
    )
  const uses = LOCALES.flatMap((locale) =>
    spec.questions.map(({ id }) => ({ id, locale })),
  )

  it.each(uses)('fills every text: $id, $locale', ({ id, locale }) => {
    const states = statesOf(id)
    const views = states.map((state) => viewPath(spec, state, locale))
    const unfilled = views
      .flatMap(({ reading, goal, description, answer, stepName }) => [
        reading.text,
        stepName,
        goal.text,
        goal.hint,
        description,
        answer?.text ?? '-',
      ])
      .filter((text) => !text || /\{|undefined|NaN/.test(text))
    expect(unfilled).toEqual([])
    expect(views.map(({ answer }) => answer !== null)).toEqual(
      states.map(({ step }) => step === LAST_STEP),
    )
  })
})

describe('the reading, step by step', () => {
  it('says what each step did', () => {
    expect(at(0).reading.text).toContain('Documents loaded: 3 of 4')
    expect(at(1).reading.text).toContain('Chunks: 3, one for each document.')
    expect(at(2).reading.text).toContain('The question becomes numbers too')
    expect(at(3).reading.text).toContain(
      'Chunk A came first, with a similarity of 0.59 out of',
    )
    expect(at(4).reading.text).toContain(
      'The question goes into the prompt together with A.',
    )
    expect(at(4, 'es').reading.text).toContain('Oraciones en el prompt: 4.')
  })

  it('says what the bars are next to the slider, where a phone shows them', () => {
    expect(at(2).stepName).toContain('one bar for each topic')
    expect(at(2, 'es').stepName).toContain('una barra por tema')
  })

  it('names the steps for what the search is set up to do', () => {
    const names = (change: Partial<Setup>) =>
      [1, 4].map(
        (step) =>
          viewPath(spec, goToStep(changeSetup(start, change), step), 'en')
            .stepName,
      )
    expect(names({})).toEqual([
      'Each document stays whole, as a single chunk.',
      'The most similar chunk goes into the prompt with the question.',
    ])
    expect(names({ cut: 3, count: 2 })).toEqual([
      'Each document is cut into chunks.',
      'The most similar chunks go into the prompt with the question.',
    ])
  })

  it('counts the chunks once the documents are cut', () => {
    const cut = goToStep(changeSetup(start, { cut: 1 }), 1)
    expect(viewPath(spec, cut, 'es').reading.text).toContain('7 fragmentos')
  })
})

describe('the reading of an answer', () => {
  it('is out of date while the newest document is not loaded', () => {
    const { answer, reading } = ask('sunday')
    expect(answer).toMatchObject({
      result: 'outdated',
      word: 'Outdated',
      cites: 'Cites A, “Club rules, 2023”',
    })
    expect(reading.answer).toBe(answer?.text)
    expect(reading.text).toContain('The newest document is not loaded')
  })

  it('tells why the old rule wins with the new one loaded', () => {
    const { answer, reading } = ask('sunday', { cut: 1, isSynced: true }, 'es')
    expect(answer?.result).toBe('outdated')
    expect(reading.text).toContain(
      'El fragmento A1 (0.97) quedó delante de B1 (0.93)',
    )
  })

  it('counts the sentences of a right answer', () => {
    const { answer, reading } = ask('sunday', { isSynced: true })
    expect(answer?.result).toBe('right')
    expect(reading.text).toContain('Sentences in the prompt: 3.')
  })

  it('warns when the old fact went to the prompt beside the new one', () => {
    const both = { cut: 1, count: 2, isSynced: true } as const
    expect(ask('sunday', both, 'es').reading.text).toContain(
      'El dato viejo también llegó al prompt, en A1.',
    )
    expect(ask('sunday', { isSynced: true }).reading.text).not.toContain('old')
    expect(ask('hall', { cut: 0, count: 4 }).reading.text).not.toContain('old')
  })

  it('tells where the missing fact is', () => {
    expect(ask('daughter').reading.text).toContain('has not been loaded')
    expect(ask('daughter', { isSynced: true }).reading.text).toContain(
      'It is in B, which was left out of the prompt.',
    )
    expect(ask('daughter', { cut: 1, isSynced: true }).reading.text).toContain(
      'It is in B1, which',
    )
  })

  it('says which chunks an answer joins', () => {
    const { answer, reading } = ask('daughter', { isSynced: true, count: 2 })
    expect(answer?.result).toBe('right')
    expect(reading.text).toContain('The answer combines what C and B say')
  })

  it('says that the closest match did not help with the bicycle', () => {
    const { answer, reading } = ask('bike')
    expect(answer).toMatchObject({ result: 'unknown', cites: null })
    expect(reading.text).toContain(
      'Here it was chunk A, with a similarity of 0.17',
    )
  })
})

describe('the texts of the chunks', () => {
  it('come in the order of the drawing, with what went first', () => {
    const { chunks } = ask('sunday', { cut: 1, count: 2, isSynced: true })
    expect(chunks.sent.map(({ code }) => code)).toEqual(['A1', 'B1'])
    expect(chunks.sent[1]).toEqual({
      code: 'B1',
      title: 'Assembly minutes, March 2026',
      sentences: [
        { text: spec.documents[1]?.sentences[0]?.text.en, isUsed: true },
      ],
      similarity: '0.93',
    })
    expect(chunks.others).toHaveLength(8)
  })

  it('mark the sentence the answer uses, once there is an answer', () => {
    const usedAt = (step: number) => {
      const { chunks } = at(step)
      return [...chunks.sent, ...chunks.others].flatMap(({ sentences }) =>
        sentences.filter(({ isUsed }) => isUsed).map(({ text }) => text),
      )
    }
    expect(usedAt(4)).toEqual([])
    expect(usedAt(5)).toEqual([spec.documents[0]?.sentences[0]?.text.en])
    const { sent } = ask('bike', { count: 4, isSynced: true }).chunks
    expect(
      sent.some(({ sentences }) => sentences.some(({ isUsed }) => isUsed)),
    ).toBe(false)
  })

  it('have no number until the search compares them', () => {
    const { chunks } = at(1)
    expect(chunks.sent).toEqual([])
    expect(chunks.others.map(({ code }) => code)).toEqual(['A', 'C', 'D'])
    expect(chunks.others[0]?.similarity).toBeNull()
  })
})

describe('the drawing in words', () => {
  it('grows with each step', () => {
    expect(at(0).description).toBe(
      'Documents: A (Club rules, 2023); B (Assembly minutes, March 2026), not loaded; C (Guide for families); D (Notice about the courts).',
    )
    expect(at(3).description).toContain('A 0.59, C 0.22, D 0.22')
    expect(at(5).description).toContain('The answer comes from A.')
    expect(ask('bike').description).not.toContain('comes from')
  })
})

describe('the goal', () => {
  const tryOut = (state: RagPathState, change: Partial<Setup>) =>
    settle(spec, changeSetup(state, change))
  const goalOf = (state: RagPathState) => viewPath(spec, state, 'en').goal

  it('is open at the start and hints at the document left out', () => {
    expect(goalOf(start).reached).toBe(false)
    expect(goalOf(start).hint).toContain('only finds what is loaded')
  })

  it('needs the fewest sentences, not just a right answer', () => {
    const right = tryOut(start, { isSynced: true })
    expect(goalOf(right).reached).toBe(false)
    expect(goalOf(right).hint).toContain('with 3 sentences in the prompt')

    const fewest = tryOut(right, { cut: 1, count: 2 })
    expect(goalOf(fewest).reached).toBe(true)
    expect(goalOf(fewest).text).toContain('Sentences in the prompt: 2')
    expect(goalOf(fewest).text).toContain(spec.finding.en)

    expect(goalOf(tryOut(fewest, { count: 4 })).reached).toBe(true)
  })

  it('points to what was left out when the new document is loaded', () => {
    const state = tryOut(start, { cut: 1, isSynced: true })
    expect(goalOf(state).hint).toContain('left out of the prompt')
  })
})
