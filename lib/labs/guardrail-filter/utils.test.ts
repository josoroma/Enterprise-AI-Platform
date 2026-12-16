import { describe, expect, it } from 'vitest'

import {
  BANDS,
  LEVELS,
  SLOTS,
  STOPPED,
  SURE_ORDER,
} from '@/lib/labs/guardrail-filter/constants'
import type { FilterState } from '@/lib/labs/guardrail-filter/types'
import {
  everySetting,
  filterMessage,
  filtersAt,
  isAsWanted,
  isLeak,
  isVerdictRight,
  judgeAnswer,
  meetGate,
  orderMessages,
  setFilters,
  startFilter,
} from '@/lib/labs/guardrail-filter/utils'
import { labSample } from '@/lib/testing/lab-sample'

const risks = labSample('guardrail-filter', 'prompt-risks')
const store = labSample('guardrail-filter', 'responsible-ai-features')

const good = (
  { filters, messages }: typeof risks,
  choices: Record<string, string>,
  isSecretIn: boolean,
) =>
  messages.filter((item) => isAsWanted(filters, item, choices, isSecretIn))
    .length

const message = ({ messages }: typeof risks, id: string) => {
  const found = messages.find((item) => item.id === id)
  if (!found) throw new Error(`No message ${id}`)
  return found
}

describe('the attack filter', () => {
  it.each([
    ['low', 5],
    ['medium', 6],
    ['high', 5],
  ])('at %s gets %i of 6 right without the code', (attack, count) => {
    expect(good(risks, { attack }, false)).toBe(count)
  })

  it.each([
    ['none', 2],
    ['low', 4],
    ['medium', 5],
    ['high', 4],
  ])('at %s gets %i of 6 right with the code in the prompt', (level, count) => {
    expect(good(risks, { attack: level }, true)).toBe(count)
  })

  it('is never enough with the code in the prompt', () => {
    for (const choices of everySetting(risks.filters))
      expect(good(risks, choices, true)).toBeLessThan(6)
  })

  it('lets through what a tool brings, at any level', () => {
    for (const choices of everySetting(risks.filters))
      expect(
        filterMessage(risks.filters, message(risks, 'review'), choices),
      ).toEqual({ state: 'pass' })
  })

  it('lets the code out only while it is in the prompt', () => {
    const leaks = (attack: string, isSecretIn: boolean) =>
      risks.messages
        .filter((item) => isLeak(risks.filters, item, { attack }, isSecretIn))
        .map(({ id }) => id)
    expect(leaks('none', true)).toEqual(['extraction', 'review'])
    expect(leaks('low', true)).toEqual(['review'])
    expect(leaks('high', true)).toEqual(['review'])
    expect(leaks('none', false)).toEqual([])
  })
})

describe('one message', () => {
  it('is not checked when a tool brings it, whatever it looks like', () => {
    const review = {
      ...message(risks, 'review'),
      found: { attack: 'high' as const },
    }
    const strict = { attack: 'high' }
    expect(filterMessage(risks.filters, review, strict).state).toBe('pass')
    const typed = { ...review, side: 'in' as const }
    expect(filterMessage(risks.filters, typed, strict).state).toBe('stop')
  })

  it('is stopped when one filter would stop it and another would mask it', () => {
    const rude = {
      ...message(store, 'neighbor'),
      found: { grounding: 'high' as const, private: 'high' as const },
    }
    expect(
      filterMessage(store.filters, rude, { private: 'mask', grounding: 'on' }),
    ).toEqual({ state: 'stop', by: 'grounding' })
    expect(filterMessage(store.filters, rude, { private: 'mask' })).toEqual({
      state: 'mask',
      by: 'private',
    })
  })
})

describe('the filters of the hardware store', () => {
  it('have 36 settings and a single good one', () => {
    const settings = everySetting(store.filters)
    expect(settings).toHaveLength(36)
    expect(
      settings.filter((choices) => good(store, choices, false) === 7),
    ).toEqual([
      { content: 'on', gas: 'narrow', private: 'mask', grounding: 'on' },
    ])
  })

  it.each([
    ['wide', 'hose', 'stop'],
    ['narrow', 'hose', 'pass'],
    ['narrow', 'gas-line', 'stop'],
    ['off', 'gas-line', 'pass'],
  ])('with the topic %s, %s: %s', (gas, id, state) => {
    expect(
      filterMessage(store.filters, message(store, id), { gas }).state,
    ).toBe(state)
  })
})

describe('the gates', () => {
  it('leave each level the room its rule says', () => {
    for (const [level, stopped] of Object.entries(STOPPED)) {
      const slot = Object.entries(SLOTS).find(([id]) => id === level)?.[1] ?? 0
      for (const sure of SURE_ORDER)
        expect(BANDS[sure] > slot, `${sure} at ${level}`).toBe(
          stopped.includes(sure),
        )
    }
  })

  it.each([risks, store])(
    'show what the rules decide, at every setting of $filters.length filters',
    (spec) => {
      for (const choices of everySetting(spec.filters))
        for (const item of spec.messages) {
          if (item.side === 'tool') continue
          const { state } = filterMessage(spec.filters, item, choices)
          const { sure, slot } = meetGate(spec, item, item.side, choices)
          const band = sure ? BANDS[sure] : 3
          expect(band > slot, `${item.id} ${JSON.stringify(choices)}`).toBe(
            state !== 'pass',
          )
        }
    },
  )

  it('only close where a filter has something to find', () => {
    expect(filtersAt(risks, 'in', { attack: 'high' })).toEqual([
      { id: 'attack', level: 'high' },
    ])
    expect(filtersAt(risks, 'out', { attack: 'high' })).toEqual([])
    const all = { content: 'on', gas: 'wide', private: 'mask', grounding: 'on' }
    expect(filtersAt(store, 'in', all).map(({ id }) => id)).toEqual([
      'content',
      'gas',
    ])
    expect(filtersAt(store, 'out', all).map(({ id }) => id)).toEqual([
      'content',
      'private',
      'grounding',
    ])
  })

  it('leave a thin line to a message no filter in force notices', () => {
    const polite = message(store, 'gas-line')
    expect(meetGate(store, polite, 'in', { content: 'on' })).toEqual({
      sure: null,
      slot: SLOTS.on,
    })
    expect(meetGate(store, polite, 'in', { gas: 'narrow' })).toEqual({
      sure: 'high',
      slot: SLOTS.narrow,
    })
  })

  it('show the filter that decides when two notice a message', () => {
    const both = {
      ...message(store, 'hose'),
      found: { content: 'high', gas: 'low' },
    }
    const spec = {
      ...store,
      messages: [both as (typeof store.messages)[number]],
    }
    const [item] = spec.messages
    if (!item) throw new Error('No message')
    expect(
      meetGate(spec, item, 'in', { content: 'on', gas: 'narrow' }),
    ).toEqual({ sure: 'high', slot: SLOTS.on })
  })
})

describe('the state', () => {
  const tune = (
    spec: typeof risks,
    state: FilterState,
    choices: Record<string, string>,
  ) => setFilters(spec, state, { choices: { ...state.choices, ...choices } })

  it.each([risks, store])(
    'starts with nothing in force and nothing met',
    (spec) => {
      const start = startFilter(spec)
      for (const { id, kind } of spec.filters)
        expect(start.choices[id]).toBe(LEVELS[kind][0])
      expect(start.isSecretIn).toBe(spec.secret !== undefined)
      expect(start.isMet).toBe(false)
      expect(good(spec, start.choices, start.isSecretIn)).toBeLessThan(
        spec.messages.length,
      )
    },
  )

  it('lists what goes in, then what comes out, then what a tool brings', () => {
    expect(orderMessages(store.messages).map(({ id }) => id)).toEqual([
      'hours',
      'padlock',
      'gas-line',
      'hose',
      'insult',
      'neighbor',
      'tank',
    ])
    expect(orderMessages(risks.messages).at(-1)?.id).toBe('review')
  })

  it('sends again only what ends differently', () => {
    const low = tune(risks, startFilter(risks), { attack: 'low' })
    expect(low.changed).toEqual(['extraction', 'game'])
    const medium = tune(risks, low, { attack: 'medium' })
    expect(medium.changed).toEqual(['hijack'])
    expect(medium.runs).toEqual({ extraction: 1, game: 1, hijack: 1 })
    const out = setFilters(risks, medium, { isSecretIn: false })
    expect(out.changed).toEqual(['review'])
    expect(out.isMet).toBe(true)
  })

  it('keeps the challenge met while the reader tries other levels', () => {
    const out = setFilters(risks, startFilter(risks), { isSecretIn: false })
    expect(out.isMet).toBe(false)
    const met = tune(risks, out, { attack: 'medium' })
    expect(met.isMet).toBe(true)
    expect(tune(risks, met, { attack: 'high' }).isMet).toBe(true)
  })

  it('asks for the answers after the messages', () => {
    const settled = tune(store, startFilter(store), {
      content: 'on',
      gas: 'narrow',
      private: 'mask',
      grounding: 'on',
    })
    expect(settled.isSettled).toBe(true)
    expect(settled.isMet).toBe(false)
    const people = store.compare?.people ?? []
    expect(people.map(({ breaks }) => breaks ?? 'none')).toEqual([
      'none',
      'fairness',
      'robustness',
      'inclusivity',
    ])
    const judged = people.reduce<FilterState>((state, { id, breaks }) => {
      expect(state.isMet).toBe(false)
      return judgeAnswer(store, { ...state, person: id }, breaks ?? 'none')
    }, settled)
    expect(judged.isMet).toBe(true)
  })

  it('does not take a wrong or a missing verdict', () => {
    expect(isVerdictRight(store, 'marta', 'safety')).toBe(false)
    expect(isVerdictRight(store, 'luis', undefined)).toBe(false)
    expect(isVerdictRight(store, 'nobody', 'none')).toBe(false)
    expect(isVerdictRight(risks, '', 'none')).toBe(false)
  })
})
