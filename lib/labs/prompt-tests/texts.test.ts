import { describe, expect, it } from 'vitest'

import { LOCALES } from '@/lib/i18n/constants'
import type { Locale } from '@/lib/i18n/types'
import { OFF } from '@/lib/labs/constants'
import { listColumns } from '@/lib/labs/prompt-tests/drawing'
import {
  describeDrawing,
  describeGoal,
  describeState,
  describeVersion,
  fillSaid,
  viewCase,
  viewChange,
  viewPrompt,
} from '@/lib/labs/prompt-tests/texts'
import type { TestsState } from '@/lib/labs/prompt-tests/types'
import {
  changeDraft,
  goToVersion,
  publishDraft,
  runCases,
  startTests,
} from '@/lib/labs/prompt-tests/utils'
import type { Choices } from '@/lib/labs/rules'
import type { PromptTestsSpec } from '@/lib/labs/schema'
import { labSample } from '@/lib/testing/lab-sample'

const chairs = labSample('prompt-tests', 'prompt-techniques')
const hotel = labSample('prompt-tests', 'prompt-versions')

const edit = (state: TestsState, choices: Choices) =>
  Object.entries(choices).reduce(
    (current, [id, option]) => changeDraft(current, id, option),
    state,
  )

/** Runs one prompt after another from the start. */
const after = (spec: PromptTestsSpec, ...tries: Choices[]): TestsState =>
  tries.reduce(
    (state, choices) => runCases(spec, edit(state, choices)),
    startTests(spec),
  )

const read = (
  spec: PromptTestsSpec,
  state: TestsState,
  locale: Locale = 'en',
) =>
  describeState(spec, state, locale)
    .map(({ text }) => text)
    .join('')

describe('fillSaid', () => {
  it('keeps the language of what it puts in a slot', () => {
    expect(
      fillSaid('It broke {case}.', { case: [{ text: 'Sí', lang: 'es' }] }),
    ).toEqual([
      { text: 'It broke ' },
      { text: 'Sí', lang: 'es' },
      { text: '.' },
    ])
  })
})

describe('the reading', () => {
  it('starts with what passes', () => {
    expect(read(chairs, startTests(chairs))).toBe(
      'Cases that pass: 2 of 5. Open each failing case to see why.',
    )
    expect(read(hotel, startTests(hotel), 'es')).toBe(
      'El borrador es una copia de la versión 3. Casos que pasan: 4 de 6. Abra cada caso que falla para ver por qué.',
    )
  })

  it('sends nobody to a failing case when there is none', () => {
    const published = publishDraft(after(hotel, { length: 'brief' }))
    const back = edit(edit(published, { length: OFF }), { length: 'brief' })
    expect(read(hotel, back, 'es')).toBe(
      'El borrador es una copia de la versión 4. Casos que pasan: 6 de 6.',
    )
  })

  it('says that a change has not been tried', () => {
    expect(read(chairs, edit(startTests(chairs), { role: 'on' }), 'es')).toBe(
      'El prompt pasó de 38 a 52 tokens. Todavía no se sabe qué arregla ni qué rompe.',
    )
    expect(read(hotel, edit(startTests(hotel), { length: 'brief' }))).toBe(
      'The draft went from 75 to 79 tokens. Nobody knows yet what it fixes or breaks. The application is still on version 3.',
    )
  })

  it('does not call a version unknown', () => {
    const edited = edit(startTests(hotel), { length: OFF })
    expect(read(hotel, edited, 'es')).toBe(
      'El borrador pasó de 75 a 66 tokens y quedó igual que la versión 2. La aplicación sigue con la versión 3.',
    )
  })

  it('names what a change fixed', () => {
    expect(read(chairs, after(chairs, { examples: 'one' }))).toBe(
      'This change fixed “The table wobbles. And how much is one for eight?” without breaking any other case. The prompt went from 38 to 63 tokens.',
    )
  })

  it('leaves out the period of a case in the middle of a sentence', () => {
    const readable = after(chairs, { steps: 'free' }, { steps: OFF })
    expect(read(chairs, readable, 'es')).toBe(
      'Este cambio arregló «¿Abren los sábados?» y «La mesa que llegó ayer cojea» sin romper ningún otro caso. El prompt pasó de 47 a 38 tokens.',
    )
  })

  it('counts them when there are more than two', () => {
    const good = { examples: 'three', steps: 'label-last' }
    expect(read(chairs, after(chairs, good), 'es')).toContain(
      'Este cambio arregló 3 casos sin romper ningún otro caso.',
    )
  })

  it('names what it broke', () => {
    const spanish = { length: OFF, language: 'spanish' }
    expect(read(hotel, after(hotel, spanish))).toBe(
      'This change fixed “What time is breakfast?” and “Can I bring my dog?”, but it broke “Is there parking?”. A single test case would not show both.',
    )
    expect(
      read(chairs, after(chairs, { examples: 'one' }, { examples: OFF })),
    ).toContain('This change fixed no cases and broke “The table wobbles.')
  })

  it('says when nobody can use the answers', () => {
    const free = { examples: 'three', steps: 'free' }
    expect(read(chairs, after(chairs, free))).toBe(
      `The model got 5 of 5 cases right, but none of the answers can be used. ${chairs.readable?.problem.en}`,
    )
  })

  it('says what a change cost when it did nothing', () => {
    expect(read(chairs, after(chairs, { role: 'on' }), 'es')).toBe(
      '«Papel» sumó 14 tokens y no cambió ningún resultado.',
    )
    expect(read(chairs, after(chairs, { role: 'on' }, { role: OFF }))).toBe(
      'No result changed. The prompt went down from 52 to 38 tokens.',
    )
  })

  it('tells when the draft is a version again', () => {
    expect(read(hotel, after(hotel, { length: OFF }), 'es')).toBe(
      'El borrador quedó igual que la versión 2. Este cambio arregló «¿A qué hora es el desayuno?» y «¿Puedo llevar a mi perro?» sin romper ningún otro caso. El borrador pasó de 75 a 66 tokens.',
    )
  })

  it('tells a published version from the one in use', () => {
    const published = publishDraft(after(hotel, { length: 'brief' }))
    expect(read(hotel, published)).toBe(
      'Version 4 is a copy of the draft and no longer changes. The application is still on version 3.',
    )
    expect(read(hotel, goToVersion(hotel, published, 4))).toBe(
      'The application now uses version 4, which passes 6 of 6 cases.',
    )
    // With the arrow keys, the way to version 2 can go through version 1.
    const start = startTests(hotel)
    for (const from of [start, goToVersion(hotel, start, 1)])
      expect(read(hotel, goToVersion(hotel, from, 2), 'es')).toBe(
        'La aplicación volvió a la versión 2, que pasa 6 de 6 casos. El borrador sigue aquí.',
      )
    // Nobody goes back to a version the application never used.
    const five = publishDraft(
      runCases(hotel, edit(published, { language: 'spanish' })),
    )
    expect(read(hotel, goToVersion(hotel, five, 4), 'es')).toBe(
      'La aplicación usa ahora la versión 4, que pasa 6 de 6 casos.',
    )
  })
})

describe('the note of the version in use', () => {
  it('comes from the team, or says that the reader published it', () => {
    const start = startTests(hotel)
    const published = publishDraft(after(hotel, { length: 'brief' }))
    expect(
      [
        start,
        goToVersion(hotel, start, 1),
        goToVersion(hotel, published, 4),
      ].map((state) => describeVersion(hotel, state, 'es')),
    ).toEqual([
      'Viernes: 20 palabras, sin probar',
      'La primera',
      'Publicada por usted',
    ])
  })
})

describe('the challenge', () => {
  it('asks for what the lesson wants, in its own words', () => {
    const goal = (locale: Locale) =>
      describeGoal(hotel, startTests(hotel), locale).text
    expect(goal('es')).toBe(
      `Deje la aplicación en una versión que cumpla esto: «${hotel.versions?.wanted.label.es}».`,
    )
    expect(goal('en')).toBe(
      `Leave the application on a version that achieves this: “${hotel.versions?.wanted.label.en}”.`,
    )
    expect(describeGoal(chairs, startTests(chairs), 'en').text).toBe(
      'Make all 5 cases pass.',
    )
  })

  it('says what is left to do', () => {
    const ran = after(hotel, { length: 'brief' })
    const published = publishDraft(ran)
    const goal = (state: TestsState) => describeGoal(hotel, state, 'en')
    expect(goal(startTests(hotel)).hint).toBeUndefined()
    expect(goal(ran).hint).toBe(
      'The draft already does it. It still has to be published.',
    )
    expect(goal(published).hint).toBe(
      'Version 4 already does it. The application still has to use it.',
    )
    expect(goal(goToVersion(hotel, published, 4))).toEqual({
      reached: true,
      text: hotel.finding.en,
    })
  })

  it('says when there is no room for another version', () => {
    const wrong: Choices[] = [
      { late: OFF },
      { codes: OFF },
      { language: 'spanish' },
    ]
    const full = wrong.reduce(
      (state, choices) => publishDraft(runCases(hotel, edit(state, choices))),
      startTests(hotel),
    )
    expect(describeGoal(hotel, full, 'es').hint).toBe(
      'Aquí caben 6 versiones. Para publicar otra, empiece de nuevo.',
    )
  })
})

describe('a case', () => {
  it('shows the wrong answer next to the expected one', () => {
    expect(viewCase(chairs, startTests(chairs), 3, 'es')).toMatchObject({
      mark: 'fail',
      answer: { text: 'otro' },
      expected: { text: 'presupuesto' },
      intro: 'Respondió:',
    })
  })

  it('keeps the last answer while the draft waits', () => {
    const edited = edit(startTests(chairs), { examples: 'three' })
    expect(viewCase(chairs, edited, 3, 'es')).toMatchObject({
      mark: 'waiting',
      answerMark: 'fail',
      intro: 'En la última corrida respondió:',
    })
  })

  it('gives the language of a question and its answer', () => {
    const spanish = after(hotel, { language: 'spanish' })
    expect(viewCase(hotel, spanish, 4, 'en')).toMatchObject({
      text: { text: 'Is there parking?', lang: 'en' },
      answer: { lang: 'es' },
      expected: { lang: 'en' },
    })
  })

  it('gives the problem as the reason when the answer cannot be read', () => {
    const free = after(chairs, { steps: 'free' })
    expect(viewCase(chairs, free, 0, 'en')).toMatchObject({
      intro: 'Somewhere in what it wrote:',
      answer: { text: 'other' },
      expected: null,
      reason: chairs.readable?.problem.en,
    })
    expect(
      viewCase(chairs, edit(free, { steps: OFF }), 0, 'es')?.intro,
    ).toMatch(/^En la última corrida, entre/)
  })
})

describe('the controls', () => {
  const labelOf = (spec: PromptTestsSpec, id: string, locale: Locale) => {
    const change = spec.changes.find((item) => item.id === id)
    return change && viewChange(change, OFF, locale).label
  }

  it('say what a switch adds, unless it only says it is on', () => {
    expect(labelOf(chairs, 'role', 'es')).toBe('Papel')
    expect(labelOf(hotel, 'late', 'en')).toBe('Rule for late arrivals')
    expect(labelOf(hotel, 'codes', 'es')).toBe(
      'Códigos internos: No mencionarlos',
    )
    expect(labelOf(chairs, 'steps', 'es')).toBe('Pasos')
  })
})

describe('the prompt', () => {
  it('lists what was added, and what it comes to in a day', () => {
    const state = after(chairs, { examples: 'three', steps: 'label-last' })
    const { lines, size, perDay } = viewPrompt(chairs, state, 'en')
    expect(lines.map(({ id }) => id)).toEqual(['base', 'examples', 'steps'])
    expect(size).toBe('122 tokens')
    expect(perDay).toBe('With 80 messages a day: 9,760 tokens.')
    expect(viewPrompt(chairs, startTests(chairs), 'es').perDay).toBe(
      'Con 80 mensajes al día: 3,040 tokens.',
    )
    expect(viewPrompt(hotel, startTests(hotel), 'es').perDay).toBeNull()
  })
})

describe('the drawing in words', () => {
  it('says how each run went and which version is in use', () => {
    expect(
      describeDrawing(listColumns(hotel, startTests(hotel), 'en'), 'en'),
    ).toBe(
      'Runs, from first to last. v1: 40 tokens, passes 4 of 6 cases, does not pass: 2, 4. v2: 66 tokens, passes 6 of 6 cases. v3: 75 tokens, passes 4 of 6 cases, does not pass: 1, 3. Draft: 75 tokens, passes 4 of 6 cases, does not pass: 1, 3. The application uses version 3.',
    )
  })

  it.each(LOCALES)('has no slot left to fill: %s', (locale) => {
    for (const spec of [chairs, hotel])
      for (const state of [
        startTests(spec),
        edit(startTests(spec), { steps: 'free', length: OFF }),
        after(spec, { steps: 'free', length: OFF }, { steps: OFF }),
      ])
        expect(
          [
            describeDrawing(listColumns(spec, state, locale), locale),
            read(spec, state, locale),
            describeGoal(spec, state, locale).text,
          ].join(' '),
        ).not.toMatch(/\{\w+\}|undefined|NaN/)
  })
})
