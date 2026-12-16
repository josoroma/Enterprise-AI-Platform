import { describe, expect, it } from 'vitest'

import { LOCALES } from '@/lib/i18n/constants'
import type { Locale } from '@/lib/i18n/types'
import type { Kind, OverlapScoreState } from '@/lib/labs/overlap-score/types'
import {
  answersOf,
  giveAnswer,
  openSummary,
  showJudge,
  startLab,
} from '@/lib/labs/overlap-score/utils'
import { viewOverlapScore } from '@/lib/labs/overlap-score/view'
import { labSample } from '@/lib/testing/lab-sample'

const spec = labSample('overlap-score', 'evaluating-models')
const start = startLab(spec)

const view = (
  state: OverlapScoreState,
  locale: Locale = 'es',
  drawn: number | null = null,
) => viewOverlapScore(state, spec, locale, drawn)

/** Without the mark that keeps "ROUGE-1" on one line. */
const readingOf = (state: OverlapScoreState, locale: Locale = 'es') =>
  view(state, locale).reading.replaceAll('\u2060', '')

const answer = (
  id: string,
  kind: Kind,
  locale: Locale = 'es',
  from: OverlapScoreState = start,
) => giveAnswer(openSummary(from, id), kind, answersOf(spec, locale))

const solved = (locale: Locale) =>
  answer('rephrased', 'punished', locale, answer('wrong-word', 'trap', locale))

describe('what the lab says', () => {
  it('counts the words of each summary', () => {
    const read = (locale: Locale) =>
      spec.candidates.map(({ id }) => readingOf(openSummary(start, id), locale))
    expect(read('es')).toEqual([
      'El resumen 1 tiene 10 de las 11 palabras de la referencia: ROUGE-1 da 0.91.',
      'El resumen 2 tiene 4 de las 11 palabras de la referencia: ROUGE-1 da 0.36.',
      'El resumen 3 tiene 10 de las 11 palabras de la referencia: ROUGE-1 da 0.91.',
      'El resumen 4 tiene 5 de las 11 palabras de la referencia: ROUGE-1 da 0.45.',
      'El resumen 5 tiene 4 de las 11 palabras de la referencia: ROUGE-1 da 0.36.',
    ])
    expect(read('en')).toEqual([
      'Summary 1 has 9 of the reference’s 10 words: ROUGE-1 gives 0.90.',
      'Summary 2 has 5 of the reference’s 10 words: ROUGE-1 gives 0.50.',
      'Summary 3 has 8 of the reference’s 10 words: ROUGE-1 gives 0.80.',
      'Summary 4 has 5 of the reference’s 10 words: ROUGE-1 gives 0.50.',
      'Summary 5 has 3 of the reference’s 10 words: ROUGE-1 gives 0.30.',
    ])
  })

  it('adds the judge once it is shown', () => {
    expect(readingOf(showJudge(start, true), 'en')).toBe(
      `Summary 1 has 9 of the reference’s 10 words: ROUGE-1 gives 0.90. The judge gives it 1 out of 5. ${spec.candidates[0]?.judge.reason.en}`,
    )
  })

  it.each([
    ['close-copy', 'trap', 'El resumen 3 es correcto.'],
    [
      'too-short',
      'trap',
      'ROUGE también lo pone por debajo de otros: le da 0.45',
    ],
    ['other-news', 'punished', 'El resumen 5 no está para publicarse'],
    ['wrong-word', 'punished', 'El resumen 1 no está para publicarse'],
    ['close-copy', 'punished', 'ROUGE le da 0.91, más que a otro'],
  ] as const)('explains a wrong answer: %s as %s', (id, kind, text) => {
    const { reading, marks, goal } = view(answer(id, kind))
    expect(reading).toContain(text)
    expect(marks.find((mark) => mark.kind === kind)?.status).toBe('missed')
    expect(goal.reached).toBe(false)
  })

  it.each(LOCALES)('says why each right answer is right: %s', (locale) => {
    const trap = answer('wrong-word', 'trap', locale)
    expect(view(trap, locale).reading).toBe(spec.trapWhy[locale])
    expect(view(solved(locale), locale).reading).toBe(spec.punishedWhy[locale])
    // Coming back to a summary already found still says why.
    const back = openSummary(openSummary(trap, 'too-short'), 'wrong-word')
    expect(view(back, locale).reading).toContain(spec.trapWhy[locale])
  })

  it.each(LOCALES)('ends with what to notice: %s', (locale) => {
    expect(view(start, locale).goal.reached).toBe(false)
    expect(
      view(answer('wrong-word', 'trap', locale), locale).goal.text,
    ).toMatch(/1 (de|of) 2\.$/)
    const { goal, ask, marks } = view(solved(locale), locale)
    expect(goal).toEqual({ reached: true, text: spec.finding[locale] })
    expect(ask).not.toBe(view(start, locale).ask)
    expect(marks.map(({ label }) => label.match(/\d/)?.[0])).toEqual(['1', '2'])
  })

  it('leaves no gap unfilled', () => {
    for (const locale of LOCALES)
      for (const { id } of spec.candidates)
        for (const shows of [true, false])
          for (const kind of ['trap', 'punished'] as const) {
            const state = showJudge(answer(id, kind, locale), shows)
            for (const one of [state, answer(id, kind, locale, state)])
              expect(JSON.stringify(view(one, locale))).not.toMatch(
                /\{\w+\}|undefined|NaN|null/,
              )
          }
  })
})

describe('the drawings in words', () => {
  it('list the words of each text', () => {
    expect(view(start).ladderPicture).toBe(
      'Palabras en la referencia y en el resumen 1 (10): El, concejo, aprobó, doce, millones, para, el, puente, del, mercado. Solo en la referencia: reparar. Solo en el resumen 1: cerrar.',
    )
    expect(view(openSummary(start, 'too-short'), 'en').ladderPicture).toBe(
      'Words in the reference and in summary 4 (5): The, council, approved, twelve, million. Only in the reference: to, repair, the, market, bridge. Only in summary 4: none.',
    )
  })

  it('give the order of the summaries in each score shown', () => {
    expect(view(start, 'en').boardPicture).toBe(
      'Open: summary 1. Summaries ordered from the highest score to the lowest. ROUGE-1: 1 with 0.90, 3 with 0.80, 2 with 0.50, 4 with 0.50, 5 with 0.30. BLEU: 1 with 0.84, 3 with 0.73, 4 with 0.37, 5 with 0.23, 2 with 0.18. Meaning (invented): hidden. Judge (invented): hidden.',
    )
    expect(view(showJudge(start, true)).boardPicture).toContain(
      'Significado (inventado): el 2 con 95/100, el 3 con 80/100, el 4 con 55/100, el 1 con 10/100, el 5 con 5/100. Juez (inventado): el 2 con 5/5, el 3 con 4/5, el 4 con 2/5, el 1 con 1/5, el 5 con 1/5.',
    )
  })
})

describe('the drawings', () => {
  it('count the threads drawn so far and describe all of them', () => {
    const half = view(start, 'es', 5)
    expect(half.ladder.sum).toMatchObject({
      count: '5 de 11',
      score: 'ROUGE-1 0.45',
    })
    expect(half.ladder.threads.filter(({ isDrawn }) => isDrawn)).toHaveLength(5)
    expect(half.reading).toBe(view(start).reading)
    expect(half.ladderPicture).toBe(view(start).ladderPicture)
    expect(view(start).ladder.sum.count).toBe('10 de 11')
  })

  it('show the scores of the summary on screen and hide the invented', () => {
    const values = (state: OverlapScoreState, locale: Locale) =>
      view(state, locale).boards.wide.columns.map(({ value }) => value)
    expect(values(start, 'es')).toEqual(['0.91', '0.85', '?', '?'])
    expect(values(showJudge(start, true), 'en')).toEqual([
      '0.90',
      '0.84',
      '10/100',
      '1/5',
    ])
  })

  it('keep the two found in view, with the one on screen over all', () => {
    const tones = (state: OverlapScoreState) =>
      view(state).boards.narrow.tracks.map(({ number, tone }) => [number, tone])
    expect(tones(start).at(-1)).toEqual([1, 'open'])
    expect(tones(openSummary(solved('es'), 'other-news'))).toEqual([
      [3, 'plain'],
      [4, 'plain'],
      [1, 'trap'],
      [2, 'punished'],
      [5, 'open'],
    ])
  })
})
