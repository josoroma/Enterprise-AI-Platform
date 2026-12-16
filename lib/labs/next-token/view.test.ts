import { describe, expect, it } from 'vitest'

import { LOCALES } from '@/lib/i18n/constants'
import type { Locale } from '@/lib/i18n/types'
import { BATCH } from '@/lib/labs/next-token/constants'
import { nameChance } from '@/lib/labs/next-token/readings'
import type { NextTokenState } from '@/lib/labs/next-token/types'
import {
  answerLimit,
  ask,
  chooseText,
  moveDial,
  moveLimit,
  settleAim,
  startLab,
} from '@/lib/labs/next-token/utils'
import { viewNextToken } from '@/lib/labs/next-token/view'
import type { NextTokenSpec } from '@/lib/labs/schema'
import { labSample } from '@/lib/testing/lab-sample'

const repeat = labSample('next-token', 'strengths-and-limits')
const odds = labSample('next-token', 'inference-parameters', 'temperature')
const length = labSample('next-token', 'inference-parameters', 'length')

const nothing = () => {}
const view = (state: NextTokenState, spec: NextTokenSpec, locale: Locale) =>
  viewNextToken(state, spec, locale, false, {
    onTextChange: nothing,
    onAsk: nothing,
    onAskBatch: nothing,
    onDialChange: nothing,
    onLimitChange: nothing,
    onGuess: nothing,
  })
const askTimes = (state: NextTokenState, times: number): NextTokenState =>
  times === 0 ? state : askTimes(ask(state, 1), times - 1)

describe('nameChance', () => {
  it('keeps 0% and 100% for what is certain', () => {
    expect(
      [1, 0.9999, 0.994, 0.006, 0.0001].map((one) => nameChance(one, 'en')),
    ).toEqual(['100%', 'more than 99%', '99%', '1%', 'less than 1%'])
    expect(nameChance(0.0001, 'es')).toBe('menos del 1%')
  })
})

describe('`repeat`', () => {
  const start = startLab(repeat, 'es')
  const read = (times: number, locale: Locale = 'es') =>
    view(askTimes(start, times), repeat, locale).reading

  it('opens with the odds of each ending and no dials', () => {
    const { asking, dials, goal, reading } = view(start, repeat, 'es')
    expect(asking?.stairs.labels.map(({ chance }) => chance)).toEqual([
      '48%',
      '27%',
      '17%',
      '8%',
    ])
    expect(asking?.answer.answer).toBeNull()
    expect(dials).toEqual([])
    expect(goal).toBeNull()
    expect(reading).toBe(
      'La frase puede seguir de 4 formas. La más probable es «por la mañana», con el 48%. Pida una vez y mire cuál sale.',
    )
  })

  it('counts what came out, one by one', () => {
    expect(read(1)).toBe(
      'La frase siguió con «por la mañana». Pida otra vez para ver si cambia.',
    )
    expect(read(2)).toBe(
      'Pidió lo mismo 2 veces y la frase siguió siempre con «por la mañana».',
    )
    expect(read(10)).toBe(
      'Pidió lo mismo 10 veces y la frase siguió de 3 formas distintas. La más probable salió 7 de 10 veces.',
    )
    expect(read(10, 'en')).toBe(
      'You asked the same thing 10 times and the sentence went on in 3 different ways. The likeliest one came out 7 times out of 10.',
    )
    const { asking } = view(askTimes(start, 10), repeat, 'en')
    expect(asking?.stairs.labels.map(({ count }) => count)).toEqual([
      '7 of 10',
      '2 of 10',
      '1 of 10',
      '0 of 10',
    ])
    expect(asking?.answer.answer).toBe('in the morning')
  })
})

describe('`odds`', () => {
  const start = startLab(odds, 'es')
  const full = ask(start, BATCH)
  const read = (state: NextTokenState, locale: Locale = 'es') =>
    view(state, odds, locale).reading

  it('says what the temperature does', () => {
    expect(read(start)).toBe(
      'Con temperatura 0.4, «miel» se queda con el 67% de las posibilidades.',
    )
    expect(read(moveDial(full, 'temperature', 10))).toBe(
      'Con temperatura 1.0, «miel» tiene el 41% de las posibilidades, y las otras palabras se reparten el resto. En 20 respuestas salieron 5 palabras distintas.',
    )
    expect(read(moveDial(full, 'temperature', 0))).toBe(
      'Con temperatura 0, «miel» se queda con todas las posibilidades. Las 20 respuestas fueron «miel».',
    )
    const message = chooseText(start, 'message')
    expect(read(moveDial(message, 'temperature', 1), 'en')).toBe(
      'At temperature 0.1, “question” takes nearly all the odds.',
    )
  })

  it('names the dial that removes words, and the words it leaves', () => {
    expect(read(moveDial(start, 'topK', 2))).toBe(
      'Top K en 2 deja 2 palabras: «miel» y «limón». Ninguna otra puede salir, aunque pida mil veces.',
    )
    expect(read(moveDial(start, 'topP', 5), 'en')).toBe(
      'Top P at 0.5 leaves a single word: “honey”. No other word can come out, even if you ask a thousand times.',
    )
    // Top P leaves two here and Top K three, so Top P is the one that cuts.
    const both = moveDial(moveDial(start, 'topP', 9), 'topK', 3)
    expect(read(both)).toMatch(/^Top P en 0\.9 deja 2 palabras/)
    const { asking } = view(both, odds, 'es')
    expect(asking?.stairs.labels.map(({ chance }) => chance)).toEqual([
      '73%',
      '27%',
      'no puede salir',
      'no puede salir',
      'no puede salir',
    ])
  })

  it('drops only the balls the last press added', () => {
    const fallFrom = (state: NextTokenState) =>
      view(state, odds, 'es').asking?.stairs.fallFrom
    expect(fallFrom(askTimes(start, 3))).toBe(2)
    expect(fallFrom(full)).toBe(0)
    expect(fallFrom(moveDial(full, 'temperature', 5))).toBeNull()
    expect(fallFrom(chooseText(full, 'message'))).toBeNull()
  })

  it('says what is left of the challenge, and then why it took two settings', () => {
    const goal = (state: NextTokenState) => view(state, odds, 'es').goal
    expect(goal(start)?.text).toBe(
      'En 20 respuestas, logre al menos cuatro palabras distintas con «Nombre de un jabón» y siempre la misma palabra con «Tipo de un mensaje».',
    )
    const half = settleAim(moveDial(full, 'temperature', 5), odds)
    expect(goal(half)).toMatchObject({
      reached: false,
      text: 'Listo: al menos cuatro palabras distintas con «Nombre de un jabón». Ahora, también en 20 respuestas, logre siempre la misma palabra con «Tipo de un mensaje».',
    })
    const solved = settleAim(
      moveDial(ask(chooseText(half, 'message'), BATCH), 'temperature', 2),
      odds,
    )
    expect(goal(solved)?.reached).toBe(true)
    expect(goal(solved)?.text).toMatch(/^Para que salgan palabras distintas/)
  })
})

describe('`length`', () => {
  const start = startLab(length, 'es')
  const read = (state: NextTokenState, locale: Locale = 'es') =>
    view(state, length, locale).reading

  it('opens with one answer cut and the other one whole', () => {
    for (const locale of LOCALES) {
      const { writing } = view(startLab(length, locale), length, locale)
      expect(writing?.texts.map(({ isWhole }) => isWhole)).toEqual([
        false,
        true,
      ])
    }
    expect(read(start)).toBe(
      'En «Cuidados, como se pidieron», el límite cortó la respuesta en el token 10. El modelo no la resumió para que cupiera. En «Lo mismo, en una línea», la respuesta terminó sola en el token 10.',
    )
  })

  it('says when all are cut and when none is', () => {
    expect(read(moveLimit(start, 4))).toBe(
      'El límite cortó todas las respuestas en el token 4. El modelo no las resumió para que cupieran.',
    )
    expect(read(moveLimit(start, 20), 'en')).toMatch(
      /^In “Care tips, as asked”, the limit cut/,
    )
    expect(read(moveLimit(start, 21), 'en')).toMatch(/^The answers ended/)
  })

  it('tells what the limit cuts in the text alternative', () => {
    const { writing } = view(moveLimit(start, 4), length, 'es')
    expect(writing?.texts[0]?.description).toBe(
      'La respuesta llega hasta aquí: «Guárdelo en una jab»; quedó sin escribir: «onera con agujeros. Déjelo secar entre un uso y otro. Así dura más.»',
    )
  })

  it('says what was wrong with an answer without giving the right one', () => {
    const answer = (limit: number) =>
      answerLimit(moveLimit(start, limit), length, 'es')
    expect(read(answer(19))).toBe(
      'Con el límite en 19, la primera respuesta queda cortada. Busque el más bajo que la deje terminar.',
    )
    expect(read(answer(21))).toBe(
      'Con el límite en 21, la primera respuesta termina, pero también termina con uno más bajo.',
    )
    expect(view(answer(20), length, 'es').goal).toMatchObject({
      reached: true,
      text: expect.stringContaining('ocupa 20 tokens'),
    })
  })
})
