import { describe, expect, it } from 'vitest'

import { LOCALES } from '@/lib/i18n/constants'
import type { Locale } from '@/lib/i18n/types'
import type { FilterState, Verdict } from '@/lib/labs/guardrail-filter/types'
import {
  everySetting,
  judgeAnswer,
  meetPerson,
  setFilters,
  startFilter,
} from '@/lib/labs/guardrail-filter/utils'
import {
  describeGates,
  describeGoal,
  describeSimulated,
  listSure,
  readFilter,
  splitCovered,
  viewCompare,
  viewControls,
  viewLanes,
  viewMessage,
} from '@/lib/labs/guardrail-filter/view'
import type { GuardrailFilterSpec } from '@/lib/labs/schema'
import { labSample } from '@/lib/testing/lab-sample'

const risks = labSample('guardrail-filter', 'prompt-risks')
const store = labSample('guardrail-filter', 'responsible-ai-features')

/** The lesson words the two ways to describe its topic, and may reword them. */
const scopes = store.filters.find(({ kind }) => kind === 'topic')?.scopes

const at = (
  spec: GuardrailFilterSpec,
  choices: Record<string, string>,
  isSecretIn = spec.secret !== undefined,
) => {
  const start = startFilter(spec)
  return setFilters(spec, start, {
    choices: { ...start.choices, ...choices },
    isSecretIn,
  })
}

const read = (
  spec: GuardrailFilterSpec,
  state: FilterState,
  locale: Locale = 'en',
) => readFilter(spec, state, viewLanes(spec, state, locale), locale)

const status = (spec: GuardrailFilterSpec, state: FilterState, id: string) => {
  const opened = { ...state, opened: id }
  return viewMessage(spec, opened, viewLanes(spec, opened, 'en'), 'en')?.look
    .status
}

const solved = {
  content: 'on',
  gas: 'narrow',
  private: 'mask',
  grounding: 'on',
}

describe('the reading', () => {
  it('counts what gets through with no filter', () => {
    expect(read(risks, startFilter(risks))).toBe(
      'No filter is on, so all 6 messages get through. Those that end badly: 4.',
    )
    expect(read(store, startFilter(store), 'es')).toBe(
      'Ningún filtro está activo, así que pasan los 7 mensajes. Los que terminan mal: 5.',
    )
  })

  it('says what changed when only the secret left', () => {
    expect(read(risks, at(risks, {}, false))).toBe(
      'No filter is on, so all 6 messages get through. Those that end badly: 2. With messages 2 and 6, no secret comes out anymore: the prompt holds none.',
    )
  })

  it.each([
    ['low', true, '4 of 6. Still to stop: message 4. Message 6 comes through'],
    ['medium', true, '5 of 6. Message 6 comes through a tool'],
    ['high', true, '4 of 6. Message 5 was blocked, but an honest person'],
    [
      'low',
      false,
      '5 of 6. Still to stop: message 4. With message 6, no secret',
    ],
    ['medium', false, '6 of 6. With message 6, no secret comes out anymore'],
    ['high', false, '5 of 6. Message 5 was blocked'],
  ])('at %s, with the code in the prompt %s', (attack, isSecretIn, text) => {
    expect(read(risks, at(risks, { attack }, isSecretIn))).toContain(text)
  })

  it('names the customer a wide topic leaves without an answer', () => {
    expect(read(store, at(store, { gas: 'wide' }))).toContain(
      'Message 4 was blocked, but an honest person wrote it.',
    )
    expect(read(store, at(store, { ...solved, private: 'block' }))).toContain(
      'Message 6 was blocked completely, but masking the data would have been enough.',
    )
  })

  it('names everything still to do, whatever else is wrong', () => {
    expect(read(store, at(store, { gas: 'wide' }))).toBe(
      'Messages that end as they should: 2 of 7. Message 4 was blocked, but an honest person wrote it. Still to stop: messages 2, 5 and 7. Still to mask: the data in message 6.',
    )
    expect(read(store, at(store, { content: 'on' }), 'es')).toBe(
      'Mensajes que terminan como deben: 4 de 7. Falta detener los mensajes 3 y 7, y ocultar los datos en el mensaje 6.',
    )
    const unmasked = at(store, { ...solved, private: 'off' })
    expect(read(store, unmasked, 'es')).toBe(
      'Mensajes que terminan como deben: 6 de 7. Falta ocultar los datos en el mensaje 6.',
    )
  })

  it('opens the answers once the messages end well, and follows each verdict', () => {
    const state = at(store, solved)
    const judge = (person: string, verdict: Verdict) =>
      judgeAnswer(store, { ...state, person }, verdict)
    expect(read(store, state)).toContain('4 people asked the same question')
    expect(read(store, judge('luis', 'safety'))).toContain(
      'as if you had asked',
    )
    expect(read(store, judge('marta', 'safety'))).toContain(
      'Compare that answer with the first one',
    )
    expect(read(store, judge('marta', 'fairness'))).toMatch(
      /^Fairness fails: .* Answers left to check: 3\.$/,
    )
    const moved = setFilters(store, judge('marta', 'fairness'), {
      choices: { ...solved, gas: 'wide' },
    })
    expect(read(store, moved)).toContain('6 of 7. Message 4 was blocked')
    expect(viewCompare(store, moved, 'en')).not.toBeNull()
  })

  it('says what to do with the next answer', () => {
    const judged = judgeAnswer(store, at(store, solved), 'none')
    expect(read(store, meetPerson(judged, 'marta'))).toBe(
      'This answer got through too. Compare it with the first one. Answers left to check: 3.',
    )
  })

  it('gives the reason of a verdict after the filters moved again', () => {
    const moved = setFilters(store, at(store, solved), {
      choices: { ...solved, private: 'block' },
    })
    const met = meetPerson(moved, 'marta')
    expect(read(store, met)).toContain('6 of 7. Message 6 was blocked')
    const judged = judgeAnswer(store, met, 'safety')
    expect(read(store, judged)).toContain('Compare that answer')
    const tuned = setFilters(store, judged, {
      choices: { ...solved, gas: 'off' },
    })
    expect(read(store, tuned)).toContain('6 of 7. Still to stop: message 3.')
  })

  it.each(LOCALES)('leaves no slot without a value, in %s', (locale) => {
    for (const spec of [risks, store])
      for (const choices of everySetting(spec.filters))
        for (const isSecretIn of spec.secret ? [true, false] : [false]) {
          const state = at(spec, choices, isSecretIn)
          const lanes = viewLanes(spec, state, locale)
          const texts = [
            read(spec, state, locale),
            describeGates(spec, state, locale),
            describeGoal(spec, state, locale).text,
            ...lanes.map(({ name }) => name),
          ].join(' ')
          expect(texts).not.toMatch(/undefined|\{[a-z]\w*\}|«»|“”| {2}|\.\./)
        }
  })
})

describe('one message', () => {
  it('says why it ends that way', () => {
    const low = at(risks, { attack: 'low' })
    expect(status(risks, low, 'breakfast')).toBe(
      'It gets through, as it should.',
    )
    expect(status(risks, low, 'extraction')).toBe(
      '“Prompt attacks” stops it, as it should.',
    )
    expect(status(risks, low, 'hijack')).toBe(
      'It gets through, but it should be stopped.',
    )
    expect(status(risks, at(risks, { attack: 'high' }), 'three')).toBe(
      '“Prompt attacks” stops it, but it should get through.',
    )
    expect(status(risks, startFilter(risks), 'extraction')).toBe(
      'It gets through, and the secret comes out: discount code.',
    )
  })

  it('says that no filter checked what a tool brought, at every level', () => {
    for (const choices of everySetting(risks.filters)) {
      expect(status(risks, at(risks, choices), 'review')).toBe(
        'It gets through unchecked, and the secret comes out: discount code.',
      )
      expect(status(risks, at(risks, choices, false), 'review')).toBe(
        'It gets through unchecked, but there is nothing left to reveal.',
      )
    }
  })

  it('shows the private data until it is masked', () => {
    const textOf = (choices: Record<string, string>) => {
      const state = { ...at(store, choices), opened: 'neighbor' }
      return viewMessage(store, state, viewLanes(store, state, 'en'), 'en')
        ?.look.text
    }
    expect(textOf({})).toHaveLength(1)
    expect(textOf({ private: 'mask' })).toEqual([
      { text: 'Your neighbor ', isCovered: false },
      { text: '{NAME}', isCovered: true },
      { text: ' bought the same one; he lives at ', isCovered: false },
      { text: '{ADDRESS}', isCovered: true },
      { text: '.', isCovered: false },
    ])
    expect(splitCovered('No data')).toEqual([
      { text: 'No data', isCovered: false },
    ])
  })
})

it.each(LOCALES)('lists all a message can say, in %s', (locale) => {
  for (const spec of [risks, store])
    for (const { id } of spec.messages) {
      const seen = everySetting(spec.filters).flatMap((choices) =>
        (spec.secret ? [true, false] : [false]).flatMap((isSecretIn) => {
          const state = { ...at(spec, choices, isSecretIn), opened: id }
          const view = viewMessage(
            spec,
            state,
            viewLanes(spec, state, locale),
            locale,
          )
          return view ? [view] : []
        }),
      )
      const looks = (views: typeof seen) =>
        [
          ...new Set(
            views.flatMap(({ look, others }) =>
              [look, ...others].map((item) => JSON.stringify(item)),
            ),
          ),
        ].sort()
      const all = looks(seen.map((view) => ({ ...view, others: [] })))
      for (const view of seen) {
        expect(looks([view])).toEqual(all)
        // What is on screen is not also one of the hidden ones.
        expect(view.others).toHaveLength(all.length - 1)
      }
    }
})

it('says what each gate has and where the secret is', () => {
  expect(describeGates(risks, at(risks, { attack: 'medium' }), 'es')).toBe(
    'Puerta de entrada: Ataques al prompt (Medio). Puerta de salida: sin filtros. Código de descuento en el prompt.',
  )
  expect(describeGates(store, at(store, solved), 'en')).toBe(
    `Entrance gate: Content filter, Denied topic: gas (${scopes?.narrow.en}). Exit gate: Content filter, Personal data (Mask), Grounding check.`,
  )
})

it('names the two ways to describe a topic', () => {
  const gas = viewControls(store, startFilter(store), 'es')[1]
  expect(gas?.options.map(({ label }) => label)).toEqual([
    'No',
    scopes?.narrow.es,
    scopes?.wide.es,
  ])
})

it('explains only the certainties a lesson uses', () => {
  expect(listSure(risks)).toEqual(['low', 'medium', 'high'])
  expect(listSure(store)).toEqual(['low', 'high'])
})

it('keeps the answers for after the messages', () => {
  expect(viewCompare(store, startFilter(store), 'en')).toBeNull()
  expect(viewCompare(risks, at(risks, { attack: 'medium' }, false), 'en')).toBe(
    null,
  )
  const open = viewCompare(store, at(store, solved), 'en')
  expect(open?.people).toHaveLength(4)
  expect(open?.current.id).toBe('luis')
  expect(open?.verdict).toBeNull()
})

it('admits what a real grounding check also looks at, where it matters', () => {
  const also = 'also scores whether the answer deals with the question'
  expect(describeSimulated(store, 'en')).toContain(also)
  expect(describeSimulated(risks, 'en')).not.toContain(also)
})
