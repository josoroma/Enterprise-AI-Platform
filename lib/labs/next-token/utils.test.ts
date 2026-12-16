import { describe, expect, it } from 'vitest'

import { BATCH, ROUNDS } from '@/lib/labs/next-token/constants'
import type { Dials } from '@/lib/labs/next-token/types'
import {
  answerLimit,
  ask,
  askedOf,
  chancesOf,
  chooseText,
  countDifferent,
  dialsAt,
  drawWords,
  highestLimit,
  isSolved,
  meetsAim,
  moveDial,
  moveLimit,
  rightLimit,
  settleAim,
  startLab,
} from '@/lib/labs/next-token/utils'
import { labSample } from '@/lib/testing/lab-sample'

const odds = labSample('next-token', 'inference-parameters', 'temperature')
const repeat = labSample('next-token', 'strengths-and-limits')
const length = labSample('next-token', 'inference-parameters', 'length')

const scoresOf = ({ texts }: typeof odds, id: string) =>
  texts.find((text) => text.id === id)?.words.map(({ score }) => score) ?? []
const open: Dials = { temperature: 1, topP: 1, topK: 9 }
const percents = (id: string, dials: Partial<Dials>) =>
  chancesOf(scoresOf(odds, id), { ...open, ...dials }).map((chance) =>
    Math.round(chance * 100),
  )
const different = (id: string, temperature: number) =>
  countDifferent(
    drawWords(
      chancesOf(scoresOf(odds, id), { ...open, temperature }),
      0,
      BATCH,
    ),
  )

describe('chancesOf', () => {
  it.each([
    [0.2, [87, 12, 1, 0, 0]],
    [0.5, [60, 27, 10, 3, 1]],
    [1, [41, 28, 17, 9, 5]],
  ])('shares the name out at %f', (temperature, expected) => {
    expect(percents('name', { temperature })).toEqual(expected)
  })

  it('is nearly sure about the message', () => {
    expect(percents('message', { temperature: 0.4 })).toEqual([92, 8, 0, 0, 0])
    expect(percents('message', { temperature: 0.2 })).toEqual([99, 1, 0, 0, 0])
  })

  it('keeps the first word at 0, also in a tie', () => {
    expect(chancesOf([2, 2, 1], { ...open, temperature: 0 })).toEqual([1, 0, 0])
  })

  it('keeps the word that crosses the Top P line', () => {
    expect(percents('name', { topP: 0.5 })).toEqual([60, 40, 0, 0, 0])
  })

  it('removes no word with Top P at 1, however unlikely', () => {
    const message = chancesOf(scoresOf(odds, 'message'), {
      ...open,
      temperature: 0.1,
    })
    expect(Math.min(...message)).toBeGreaterThan(0)
  })

  it('keeps as many words as Top K says', () => {
    expect(percents('name', { topK: 1 })).toEqual([100, 0, 0, 0, 0])
  })

  it('always adds up to 1', () => {
    for (const temperature of [0, 0.1, 0.5, 1])
      for (const topP of [0.1, 0.5, 1])
        for (const topK of [1, 3, 5]) {
          const all = chancesOf(scoresOf(odds, 'name'), {
            temperature,
            topP,
            topK,
          })
          expect(all.reduce((sum, chance) => sum + chance, 0)).toBeCloseTo(1, 9)
        }
  })
})

describe('drawWords', () => {
  it('varies more with a higher temperature', () => {
    const at = [0.2, 0.4, 0.5, 1]
    expect(at.map((value) => different('name', value))).toEqual([2, 3, 4, 5])
    expect(at.map((value) => different('message', value))).toEqual([1, 2, 2, 3])
  })

  it('gives draw 12 the same word, alone or in a batch', () => {
    const chances = chancesOf(scoresOf(odds, 'name'), open)
    expect(drawWords(chances, 12, 1)).toEqual(
      drawWords(chances, 0, BATCH).slice(12, 13),
    )
  })

  it('never draws a word a dial removed', () => {
    const chances = chancesOf(scoresOf(odds, 'name'), { ...open, topK: 2 })
    expect(Math.max(...drawWords(chances, 0, 200))).toBe(1)
  })

  it('answers the question about whales in three ways', () => {
    const chances = chancesOf(scoresOf(repeat, 'whales'), open)
    const draws = drawWords(chances, 0, 10)
    expect(
      chances.map((_, word) => draws.filter((draw) => draw === word).length),
    ).toEqual([7, 2, 1, 0])
  })
})

describe('the texts with a limit', () => {
  it('have about as many tokens in both editions', () => {
    const tokens = length.texts.map(({ rest }) => [
      (rest?.es.length ?? 0) + 1,
      (rest?.en.length ?? 0) + 1,
    ])
    expect(tokens).toEqual([
      [20, 21],
      [10, 11],
    ])
  })
})

describe('asking', () => {
  const start = startLab(odds, 'en')
  const many = (times: number, count: 1 | typeof BATCH) =>
    Array.from({ length: times }).reduce<typeof start>(
      (state) => ask(state, count),
      start,
    )

  it('opens with nothing asked and reaches no aim', () => {
    expect(askedOf(start).count).toBe(0)
    expect(dialsAt(start.places)).toEqual({
      temperature: 0.4,
      topP: 1,
      topK: 5,
    })
    expect(isSolved(settleAim(start, odds), odds)).toBe(false)
  })

  it('adds one answer at a time and begins again after twenty', () => {
    expect(askedOf(many(3, 1))).toEqual({ round: 0, count: 3, from: 2 })
    expect(askedOf(many(20, 1))).toEqual({ round: 0, count: 20, from: 19 })
    expect(askedOf(many(21, 1))).toEqual({ round: 1, count: 1, from: 0 })
  })

  it('gives twenty new answers, also after some single ones', () => {
    expect(askedOf(many(1, 20))).toEqual({ round: 0, count: 20, from: 0 })
    expect(askedOf(many(2, 20))).toEqual({ round: 1, count: 20, from: 0 })
    expect(askedOf(ask(many(3, 1), 20))).toEqual({
      round: 1,
      count: 20,
      from: 0,
    })
  })

  it('keeps the answers of each text', () => {
    const other = ask(chooseText(many(1, 20), 'message'), 1)
    expect(askedOf(other).count).toBe(1)
    expect(askedOf(chooseText(other, 'name')).count).toBe(20)
  })

  it('gives the same number of different words in every round', () => {
    for (let round = 0; round < ROUNDS; round += 1) {
      const at = (id: string) =>
        [0.2, 0.4, 0.5, 1].map((temperature) =>
          countDifferent(
            drawWords(
              chancesOf(scoresOf(odds, id), { ...open, temperature }),
              round * BATCH,
              BATCH,
            ),
          ),
        )
      expect(at('name')).toEqual([2, 3, 4, 5])
      expect(at('message')).toEqual([1, 2, 2, 3])
    }
  })
})

describe('the challenge of the dials', () => {
  const start = startLab(odds, 'en')

  it('is not met by asking again and again', () => {
    let state = start
    for (let turn = 0; turn < 12; turn += 1) {
      state = settleAim(ask(state, 20), odds)
      state = settleAim(chooseText(state, 'message'), odds)
      state = settleAim(chooseText(ask(state, 20), 'name'), odds)
    }
    expect(state.met).toEqual([])
  })

  it('needs twenty answers', () => {
    const warm = moveDial(start, 'temperature', 10)
    let state = warm
    for (let turn = 0; turn < 19; turn += 1) state = ask(state, 1)
    expect(settleAim(state, odds).met).toEqual([])
    expect(settleAim(ask(state, 1), odds).met).toEqual(['name'])
  })

  it('is met with one setting for each text, and stays met', () => {
    const warm = settleAim(moveDial(ask(start, 20), 'temperature', 5), odds)
    expect(warm.met).toEqual(['name'])
    const other = settleAim(ask(chooseText(warm, 'message'), 20), odds)
    expect(isSolved(other, odds)).toBe(false)
    const cold = settleAim(moveDial(other, 'temperature', 2), odds)
    expect(isSolved(cold, odds)).toBe(true)
    expect(isSolved(moveDial(cold, 'temperature', 10), odds)).toBe(true)
  })

  it.each([
    ['temperature 0.2', { temperature: 0.2 }],
    ['Top K 1', { temperature: 1, topK: 1 }],
    ['Top P 0.5', { temperature: 1, topP: 0.5 }],
  ])('repeats the type of the message with %s', (_, dials) => {
    const message = odds.texts.find(({ id }) => id === 'message')
    if (!message) throw new Error('The sample changed')
    expect(meetsAim(message, { ...open, ...dials }, 0)).toBe(true)
  })
})

describe('the challenge of the limit', () => {
  it.each([
    ['es', 20, 10, 28],
    ['en', 21, 11, 29],
  ] as const)('in %s is %i tokens', (locale, right, opening, most) => {
    const start = startLab(length, locale)
    expect(rightLimit(length, locale)).toBe(right)
    expect(start.limit).toBe(opening)
    expect(highestLimit(length, locale)).toBe(most)

    const early = answerLimit(start, length, locale)
    expect([early.isWrong, isSolved(early, length)]).toEqual([true, false])
    const passing = moveLimit(early, right)
    expect([passing.isWrong, isSolved(passing, length)]).toEqual([false, false])
    const solved = answerLimit(passing, length, locale)
    expect(isSolved(solved, length)).toBe(true)
    const over = answerLimit(moveLimit(solved, most), length, locale)
    expect(isSolved(over, length)).toBe(true)
  })
})
