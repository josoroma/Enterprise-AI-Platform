import { describe, expect, it } from 'vitest'

import { LOCALES } from '@/lib/i18n/constants'
import {
  describeChange,
  describeDrawing,
  describeState,
  splitCode,
  viewAnswer,
  viewMessages,
  viewSheet,
  viewTallies,
} from '@/lib/labs/tool-router/texts'
import {
  changeRouter,
  everyChoice,
  pickMessage,
  startRouter,
} from '@/lib/labs/tool-router/utils'
import { labSample } from '@/lib/testing/lab-sample'

const library = labSample('tool-router', 'describing-tools')
const newspaper = labSample('tool-router', 'sharing-out-tools')

const turnOn = (...controls: string[]) =>
  controls.reduce(
    (state, control) => changeRouter(library, state, control, 'on'),
    startRouter(library),
  )

describe('describeChange', () => {
  it('says which messages moved, in both directions', () => {
    const split = turnOn('split')
    expect(describeChange(library, split, 'es')).toBe(
      'Mejoraron los mensajes 5 y 6. Los mensajes 2 y 4 fueron a otro lugar, sin mejorar.',
    )
    expect(describeChange(library, split, 'en')).toBe(
      'Messages 5 and 6 got better. Messages 2 and 4 went somewhere else and are no better.',
    )
    expect(describeChange(library, turnOn('rule'), 'en')).toBe(
      'Message 1 got worse.',
    )
  })

  it('says why nothing moved', () => {
    const state = turnOn('describe-a', 'describe-b', 'rename')
    expect(describeChange(library, state, 'es')).toMatch(
      /^Ningún mensaje cambió\. Las descripciones de A y B/,
    )
  })

  it('is silent until something changes', () => {
    expect(describeChange(library, startRouter(library), 'es')).toBeNull()
  })
})

describe('describeState', () => {
  it('counts what arrives and lists the rest', () => {
    expect(describeState(library, startRouter(library), 'es')).toBe(
      'Llega bien 1 de los 6 mensajes. Mal: 2, 3, 4 y 5. Por suerte: 6.',
    )
    expect(describeState(library, turnOn('rule'), 'en')).toBe(
      'None of the 6 messages goes to the right place. Wrong: 2, 3, 4 and 5. By luck: 1 and 6.',
    )
    expect(
      describeState(
        library,
        turnOn('describe-a', 'describe-b', 'split', 'rule'),
        'es',
      ),
    ).toBe('Los 6 mensajes llegan bien.')
  })

  it('speaks of steps in the newspaper', () => {
    const state = changeRouter(
      newspaper,
      startRouter(newspaper),
      'tools',
      'role',
    )
    expect(describeState(newspaper, state, 'es')).toBe(
      'Llegan bien 2 de los 6 pasos. Mal: 6. Con rodeo: 1, 2 y 3.',
    )
  })
})

describe('the messages', () => {
  it('say where they go and how that ends', () => {
    const names = viewMessages(newspaper, startRouter(newspaper), 'en').map(
      ({ name }) => name,
    )
    expect(names[0]).toBe(
      'Step 1: What year did the bridge open? Goes to search_web: wrong.',
    )
    expect(names[5]).toBe('Step 6: The story is ready. Gets no tool: wrong.')
  })

  it('explain the one that is open', () => {
    const state = pickMessage(startRouter(library), 4)
    expect(viewAnswer(library, state, 'es')).toMatchObject({
      went: 'Mensaje 5, a library_desk',
      verdict: 'mal',
    })
    expect(viewAnswer(library, pickMessage(state, 99), 'es')).toBeNull()
  })
})

describe('viewTallies', () => {
  it('counts the ways this lab has, and the trips when it has them', () => {
    const { choices } = startRouter(library)
    const tallies = viewTallies(library, choices, 'es')
    expect(tallies.fates.map(({ text }) => text)).toEqual([
      '1 bien',
      '1 por suerte',
      '4 mal',
    ])
    expect(tallies.trips).toBeNull()
    expect(
      viewTallies(newspaper, { tools: 'role', choice: 'auto' }, 'es').trips,
    ).toBe('Viajes al coordinador: 4')
  })
})

describe('viewSheet', () => {
  it('marks only what the last change touched', () => {
    const news = viewSheet(library, turnOn('describe-a', 'split'), 'es')
      .rows.filter(({ isNew }) => isNew)
      .map(({ name }) => name)
    expect(news).toEqual(['book_room', 'get_hours'])
    expect(
      viewSheet(library, startRouter(library), 'es').rows.some(
        ({ isNew }) => isNew,
      ),
    ).toBe(false)
  })

  it('lists the tools without a description by name', () => {
    const { others } = viewSheet(newspaper, startRouter(newspaper), 'en')
    expect(others).toHaveLength(9)
  })
})

describe('splitCode', () => {
  it('finds names and the words of the lab, and leaves the rest', () => {
    expect(
      splitCode('Con any, Claude llama a submit_article.', ['any']),
    ).toEqual([
      { text: 'Con ', isCode: false },
      { text: 'any', isCode: true },
      { text: ', Claude llama a ', isCode: false },
      { text: 'submit_article', isCode: true },
      { text: '.', isCode: false },
    ])
    expect(splitCode('Nobody has many.', ['any'])).toEqual([
      { text: 'Nobody has many.', isCode: false },
    ])
  })
})

it('leaves no empty slot in any text', () => {
  for (const spec of [library, newspaper])
    for (const locale of LOCALES)
      for (const choices of everyChoice(spec)) {
        const state = { ...startRouter(spec), choices }
        const texts = [
          describeDrawing(spec, state, locale),
          describeState(spec, state, locale),
          ...viewMessages(spec, state, locale).map(({ name }) => name),
        ]
        for (const text of texts) expect(text).not.toMatch(/\{\w+\}/)
      }
})
