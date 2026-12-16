import { describe, expect, it } from 'vitest'

import { LOCALES } from '@/lib/i18n/constants'
import {
  answersOf,
  findPunished,
  findTrap,
  giveAnswer,
  isAtStart,
  isSolved,
  itemsOf,
  matchWords,
  openSummary,
  readWords,
  rougeOne,
  sharesOf,
  showJudge,
  smallBleu,
  startLab,
  wordsOf,
} from '@/lib/labs/overlap-score/utils'
import { seeded } from '@/lib/random/utils'
import { labSample } from '@/lib/testing/lab-sample'

const spec = labSample('overlap-score', 'evaluating-models')
const { reference, candidates } = spec

describe('the summaries of the council news', () => {
  it.each([
    ['es', 11, [10, 4, 10, 5, 4], [0.85, 0.14, 0.85, 0.3, 0.3]],
    ['en', 10, [9, 5, 8, 5, 3], [0.84, 0.18, 0.73, 0.37, 0.23]],
  ] as const)('score by shared words: %s', (locale, of, shared, bleu) => {
    const texts = candidates.map(({ text }) => text[locale])
    expect(texts.map((text) => rougeOne(reference[locale], text))).toEqual(
      shared.map((count) => ({ shared: count, of, score: count / of })),
    )
    texts.forEach((text, index) => {
      expect(smallBleu(reference[locale], text)).toBeCloseTo(
        bleu[index] ?? -1,
        2,
      )
    })
  })

  it.each(['es', 'en'] as const)('hide the same trap: %s', (locale) => {
    const items = itemsOf(spec, locale)
    expect(findTrap(reference[locale], items)).toBe('wrong-word')
    expect(findPunished(reference[locale], items)).toBe('rephrased')
  })
})

describe('counting words', () => {
  it('ignores case and punctuation and keeps accents', () => {
    expect(wordsOf('«Aprobó», aprobo.')).toEqual(['aprobó', 'aprobo'])
  })

  it('matches a repeated word only once', () => {
    expect(rougeOne('la plaza abre', 'la la la').shared).toBe(1)
    expect(rougeOne('la plaza la', 'la la la').shared).toBe(2)
  })

  it('gives a one-word text 0 in BLEU, not a division by zero', () => {
    expect(smallBleu('la plaza abre', 'plaza')).toBe(0)
    expect(smallBleu('la plaza abre', '')).toBe(0)
  })
})

describe('words for the drawing', () => {
  it.each([
    ['«Aprobó», aprobo.', ['«Aprobó»,', 'aprobo.']],
    ['authorized the $12M that', ['authorized', 'the', '$12M', 'that']],
    ['un texto bien-hecho', ['un', 'texto', 'bien', '-hecho']],
    ['  ', []],
    ['— , —', []],
  ])('are written as in %j', (text, written) => {
    expect(readWords(text).map((word) => word.text)).toEqual(written)
  })

  it('are the words the scores count', () => {
    const texts = [reference, ...candidates.map(({ text }) => text)]
    for (const text of [
      ...texts.flatMap(({ es, en }) => [es, en]),
      '«Bien-hecho», dijo: ¿12,5 % o $12M?',
    ])
      expect(readWords(text).map(({ word }) => word)).toEqual(wordsOf(text))
  })
})

describe('matchWords', () => {
  const match = (expected: string, given: string) =>
    matchWords(wordsOf(expected), wordsOf(given)).map(
      ({ from, to }) => `${from}-${to}`,
    )

  it('keeps together what both texts say in a row', () => {
    // The only "el" of the summary goes with "puente", not with "concejo".
    expect(match('el concejo y el puente', 'ayer el puente')).toEqual([
      '3-1',
      '4-2',
    ])
  })

  it('follows words that changed places', () => {
    expect(match('the market bridge', 'bridge by the market')).toEqual([
      '0-2',
      '1-3',
      '2-0',
    ])
  })

  it('uses each word once, as many times as ROUGE-1 counts', () => {
    const next = seeded('overlap-score')
    const text = () =>
      Array.from(
        { length: Math.floor(next() * 14) },
        () =>
          ['el', 'puente', 'del', 'mercado', 'abre', 'hoy'][
            Math.floor(next() * 6)
          ],
      ).join(' ')
    for (let turn = 0; turn < 60; turn += 1) {
      const [expected, given] = [`la ${text()}`, text()]
      const links = matchWords(wordsOf(expected), wordsOf(given))
      expect(links).toHaveLength(rougeOne(expected, given).shared)
      expect(new Set(links.map(({ from }) => from)).size).toBe(links.length)
      expect(new Set(links.map(({ to }) => to)).size).toBe(links.length)
      for (const { from, to } of links)
        expect(wordsOf(expected)[from]).toBe(wordsOf(given)[to])
    }
  })

  it('finds nothing in texts with no word in common', () => {
    expect(match('la plaza', 'un parque')).toEqual([])
    expect(match('la plaza', '')).toEqual([])
  })
})

describe('sharesOf', () => {
  it('puts every score on a scale from 0 to 1', () => {
    expect(sharesOf(spec, 'es').map(({ meaning }) => meaning)).toEqual([
      0.1, 0.95, 0.8, 0.55, 0.05,
    ])
    expect(sharesOf(spec, 'es').map(({ judge }) => judge)).toEqual([
      0, 1, 0.75, 0.25, 0,
    ])
  })
})

describe.each(LOCALES)('finding where ROUGE is wrong: %s', (locale) => {
  const answers = answersOf(spec, locale)
  const start = startLab(spec)

  it('starts on the first summary with nothing found', () => {
    expect(start).toEqual({
      candidate: 'wrong-word',
      showsJudge: false,
      found: [],
      answer: null,
    })
    expect(isSolved(start)).toBe(false)
  })

  it('can start over once anything has changed', () => {
    expect(isAtStart(start, spec)).toBe(true)
    for (const state of [
      openSummary(start, 'too-short'),
      showJudge(start, true),
      giveAnswer(start, 'trap', answers),
      giveAnswer(start, 'punished', answers),
    ])
      expect(isAtStart(state, spec)).toBe(false)
  })

  it('counts only the right summary for each mistake', () => {
    const right = candidates.flatMap(({ id }) =>
      (['trap', 'punished'] as const).flatMap((kind) =>
        giveAnswer(openSummary(start, id), kind, answers).found.map(
          (found) => `${found}: ${id}`,
        ),
      ),
    )
    expect(right).toEqual(['trap: wrong-word', 'punished: rephrased'])
  })

  it('is solved with both, in any order, and stays solved', () => {
    const open = (state: typeof start, id: string) => openSummary(state, id)
    const trap = giveAnswer(open(start, 'wrong-word'), 'trap', answers)
    expect(isSolved(trap)).toBe(false)
    const both = giveAnswer(open(trap, 'rephrased'), 'punished', answers)
    expect(isSolved(both)).toBe(true)
    const other = giveAnswer(open(start, 'rephrased'), 'punished', answers)
    expect(
      isSolved(giveAnswer(open(other, 'wrong-word'), 'trap', answers)),
    ).toBe(true)

    const later = open(both, 'other-news')
    expect(giveAnswer(later, 'trap', answers)).toBe(later)
    expect(isSolved(later)).toBe(true)
  })

  it('forgets the answer, and not what was found, with the next action', () => {
    const missed = giveAnswer(start, 'punished', answers)
    expect(missed.answer).toEqual({ kind: 'punished', isRight: false })
    expect(openSummary(missed, 'wrong-word')).toBe(missed)
    expect(openSummary(missed, 'rephrased').answer).toBeNull()
    expect(showJudge(missed, true).answer).toBeNull()
    const found = giveAnswer(start, 'trap', answers)
    expect(showJudge(found, true).found).toEqual(['trap'])
  })
})
