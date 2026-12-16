import { describe, expect, it } from 'vitest'

import { LOCALES } from '@/lib/i18n/constants'
import {
  describeWindow,
  readWindow,
  viewFacts,
  viewKey,
} from '@/lib/labs/context-window/reading'
import {
  choose,
  everyChoice,
  goToTurn,
  startWindow,
} from '@/lib/labs/context-window/utils'
import { labSample } from '@/lib/testing/lab-sample'

const store = labSample('context-window', 'long-conversations')
const release = labSample('context-window', 'commands-and-skills')
const insurer = labSample('context-window', 'large-codebases')

describe('readWindow', () => {
  it('fills every slot in every state', () => {
    for (const spec of [store, release, insurer])
      for (const choices of everyChoice(spec))
        for (const [turn] of spec.turns.entries())
          for (const locale of LOCALES) {
            const state = { ...startWindow(), choices, turn }
            for (const text of [
              readWindow(spec, state, locale),
              describeWindow(spec, state, locale),
            ])
              expect(text).not.toMatch(/[{}]|undefined|NaN|\.\.|\s\s/)
            for (const fact of viewFacts(spec, state, locale))
              expect(fact.text).not.toBe('')
          }
  })

  it('says why a request was rejected', () => {
    const state = goToTurn(store, startWindow(), 2)
    expect(readWindow(store, state, 'es')).toBe(
      'Turno 3. La API rechaza la solicitud, porque mide 6,740 tokens y caben 6,000. En este turno no hay respuesta. Lo que más ocupa: los resultados de herramientas, el 59%.',
    )
  })

  it('says what a change did, at once', () => {
    const third = goToTurn(store, startWindow(), 2)
    expect(readWindow(store, choose(store, third, 'trim', true), 'en')).toMatch(
      /^With this change, turn 3 goes from 6,740 to 3,120 tokens\./,
    )
    const first = startWindow()
    expect(
      readWindow(release, choose(release, first, 'apart', true), 'en'),
    ).toMatch(/^This change shows from turn 4 on\./)
    expect(
      readWindow(release, choose(release, first, 'brief', true), 'en'),
    ).toMatch(/^That is only needed in a separate window\./)
    expect(
      readWindow(insurer, choose(insurer, first, 'keep', true), 'en'),
    ).toMatch(/^This change leaves turn 1 the same size\./)
  })

  it('names what the summary left vague and what nobody told the skill', () => {
    const sixth = goToTurn(release, startWindow(), 5)
    expect(readWindow(release, sixth, 'en')).toContain(
      'left this vague: the cause of the bug and the old format.',
    )
    expect(
      readWindow(release, choose(release, sixth, 'apart', true), 'en'),
    ).toContain('nobody told it about this: installments.')
  })
})

describe('viewKey', () => {
  it('adds up to the request', () => {
    const state = goToTurn(store, startWindow(), 2)
    const tokens = viewKey(store, state, 'en').map((item) =>
      Number(item.tokens.replace(',', '')),
    )
    expect(tokens.reduce((sum, value) => sum + value, 0)).toBe(6740)
  })

  it('has a name for what is kept only where something can be', () => {
    const names = (spec: typeof store) =>
      viewKey(spec, startWindow(), 'en').map(({ name }) => name)
    expect(names(store)).toContain('Case facts')
    expect(names(insurer)).toContain('Notes')
    expect(names(release)).toHaveLength(5)
  })
})

describe('viewFacts', () => {
  it('does not call lost what only the skill was not told', () => {
    const state = goToTurn(
      release,
      choose(release, startWindow(), 'apart', true),
      3,
    )
    expect(viewFacts(release, state, 'en').map((fact) => fact.state)).toEqual([
      'Not told',
      'Exact',
      'Exact',
    ])
  })

  it('accepts in short what only needs the idea', () => {
    const summary = choose(store, startWindow(), 'history', 'summary')
    const trimmed = choose(store, summary, 'trim', true)
    const facts = viewFacts(store, goToTurn(store, trimmed, 7), 'en')
    expect(facts.map(({ isGood }) => isGood)).toEqual([
      false,
      false,
      true,
      false,
    ])
    expect(facts[0]).toMatchObject({
      state: 'Vague',
      text: 'A refund from March',
    })
  })
})
