import { describe, expect, it } from 'vitest'

import { LOCALES } from '@/lib/i18n/constants'
import {
  decideExample,
  openExample,
  startCurator,
  trainModel,
} from '@/lib/labs/dataset-curator/state'
import type { Action, CuratorState } from '@/lib/labs/dataset-curator/types'
import { bestActions } from '@/lib/labs/dataset-curator/utils'
import {
  describeGoal,
  describeLessons,
  describePiles,
  readCurator,
  viewColumns,
  viewExample,
  viewLessons,
  viewTests,
  viewTiles,
} from '@/lib/labs/dataset-curator/view'
import { labSample } from '@/lib/testing/lab-sample'

const spec = labSample('dataset-curator', 'training-and-fine-tuning')
const start = startCurator(spec)
const decide = (actions: Record<string, Action>, from: CuratorState = start) =>
  Object.entries(actions).reduce(
    (state, [id, action]) => decideExample(openExample(state, id), action),
    from,
  )
const train = (actions: Record<string, Action>, from: CuratorState = start) =>
  trainModel(spec, decide(actions, from))
const tile = (state: CuratorState, id: string) =>
  viewTiles(spec, state, 'en').find((item) => item.id === id)

describe('the shapes', () => {
  it('are the same for what teaches the same, in each column', () => {
    const shapes = Object.fromEntries(
      viewTiles(spec, start, 'en').map(({ id, shape }) => [id, shape]),
    )
    expect(shapes).toEqual({
      needle: 'circle',
      skips: 'circle',
      'oil-right': 'circle',
      'oil-wrong': 'square',
      'oil-again': 'square',
      smell: 'circle',
      'smell-phone': 'circle',
      book: 'square',
      hoop: 'circle',
      // No test compares the two of this topic, and their answers differ.
      thread: 'square',
    })
  })

  it('do not give away which answer is right', () => {
    const { now: stitches } = viewTests(spec, start, 'en')[0] ?? {}
    const { now: embroidery } = viewTests(spec, start, 'en')[2] ?? {}
    expect(stitches).toMatchObject({ shape: 'circle', verdict: 'wrong' })
    expect(embroidery).toMatchObject({ shape: 'circle', verdict: 'right' })
  })

  it('change when a fix changes what is taught, and only then', () => {
    expect(tile(decide({ skips: 'fix' }), 'skips')?.shape).toBe('square')
    expect(tile(decide({ 'smell-phone': 'fix' }), 'smell-phone')?.shape).toBe(
      'circle',
    )
  })
})

describe('an example', () => {
  it('says why only after the decision', () => {
    const open = openExample(start, 'skips')
    expect(viewExample(spec, open, 'en')).toMatchObject({
      place: 'Example 2 of 10',
      action: '',
      status: 'new',
      why: null,
    })
    expect(readCurator(spec, open, 'en')).toBe(
      'Example 2. No other example for “Stitches” teaches this.',
    )
    const kept = decideExample(open, 'keep')
    expect(viewExample(spec, kept, 'en')).toMatchObject({
      status: 'flagged',
      why: spec.examples[1]?.why.en,
    })
  })

  it('can be fixed only when it has a corrected version', () => {
    const options = (id: string) =>
      viewExample(spec, openExample(start, id), 'es')?.options.map(
        ({ label }) => label,
      )
    expect(options('skips')).toEqual(['Dejar', 'Corregir', 'Quitar'])
    expect(options('smell-phone')).toEqual(['Dejar', 'Corregir', 'Quitar'])
    for (const { id, fixed } of spec.examples)
      if (!fixed) expect(options(id)).toEqual(['Dejar', 'Quitar'])
  })

  it('shows the corrected answer once it is fixed', () => {
    expect(
      viewExample(spec, decide({ 'smell-phone': 'fix' }), 'en')?.answer,
    ).toBe('Unplug it. We will call you today.')
  })

  it('names what else teaches the same, without what was removed', () => {
    expect(tile(start, 'oil-wrong')?.name).toBe(
      'Example 4, Oil. Not decided. It teaches the same thing as example 5.',
    )
    const three = {
      ...spec,
      examples: spec.examples.map((example) =>
        example.id === 'oil-right' ? { ...example, teaches: 'any' } : example,
      ),
    }
    expect(readCurator(three, openExample(start, 'oil-wrong'), 'es')).toBe(
      'Ejemplo 4. Enseña lo mismo que los ejemplos 3 y 5.',
    )
    const state = decide({ 'oil-again': 'remove' })
    expect(tile(state, 'oil-again')?.name).toBe('Example 5, Oil. Removed.')
    expect(tile(state, 'oil-wrong')?.name).toBe(
      'Example 4, Oil. Not decided. No other example for “Oil” teaches this.',
    )
  })
})

describe('what the model says', () => {
  const verdicts = (state: CuratorState) =>
    viewTests(spec, state, 'en').map(({ now }) => now.verdict)

  it('is right in 2 of 4 tests at the start', () => {
    expect(verdicts(start)).toEqual(['wrong', 'wrong', 'right', 'right'])
    expect(
      viewTests(spec, start, 'en').map(({ now, was }) => [now.text, was]),
    ).toEqual([
      ['You need a new motor.', null],
      ['Any oil you have at home.', null],
      ['Lock the hoop and calibrate it from the menu.', null],
      ['Unplug it. A technician will call you.', null],
    ])
  })

  it('changes with a training, not with a decision', () => {
    const decided = decide(bestActions(spec.examples))
    expect(verdicts(decided)).toEqual(verdicts(start))
    const trained = trainModel(spec, decided)
    expect(verdicts(trained)).toEqual(['right', 'right', 'right', 'right'])
    expect(
      viewTests(spec, trained, 'en').map(({ was }) => was?.verdict),
    ).toEqual(['wrong', 'wrong', undefined, undefined])
  })

  it('is marked as changed against the last training, not the start', () => {
    const changed = (state: CuratorState) =>
      viewTests(spec, state, 'en').flatMap(({ id, was }) => (was ? [id] : []))
    const first = train({ skips: 'fix' })
    expect(changed(first)).toEqual(['stitches'])
    const second = train({ 'oil-wrong': 'remove' }, first)
    expect(changed(second)).toEqual(['oil'])
    expect(changed(train({ book: 'remove' }, second))).toEqual([])
  })

  it('is a guess with a tie and with no example', () => {
    const state = train({ 'oil-again': 'remove', skips: 'remove' })
    expect(verdicts(state)).toEqual(['guess', 'guess', 'right', 'right'])
    const lessons = viewLessons(spec, state.trained)
    expect(lessons.map(({ isTie }) => isTie)).toEqual([
      false,
      true,
      false,
      false,
      false,
    ])
    expect(lessons[0]?.votes).toEqual([])
  })
})

describe('the readings', () => {
  it('start with the score of the examples as they came', () => {
    expect(readCurator(spec, start, 'es')).toBe(
      'Con los 10 ejemplos tal como llegaron, el modelo acierta 2 de 4 pruebas.',
    )
    expect(readCurator(spec, start, 'en')).toBe(
      'With the 10 examples as they came, the model gets 2 of 4 tests right.',
    )
  })

  it('say what changed, what is missing and what contradicts itself', () => {
    expect(readCurator(spec, train({ skips: 'fix' }), 'es')).toBe(
      'Ahora acierta 3 de 4. Cambió la respuesta de «Puntadas», porque sus ejemplos ya no son los mismos.',
    )
    expect(readCurator(spec, train({ 'oil-again': 'remove' }), 'es')).toBe(
      'Sigue acertando 2 de 4. En «Aceite» los ejemplos se contradicen: ninguna respuesta gana y el modelo adivina.',
    )
    expect(readCurator(spec, train({ hoop: 'remove' }), 'en')).toBe(
      'Now it gets 1 of 4 right. There are no examples left for “Embroidery machine”, so the model guesses.',
    )
    expect(readCurator(spec, train({ book: 'remove' }), 'en')).toBe(
      'It still gets 2 of 4 right, and no answer changed.',
    )
  })

  it('warn about personal data once the reader has kept it', () => {
    const good: Record<string, Action> = {
      skips: 'fix',
      'oil-wrong': 'remove',
      'oil-again': 'remove',
    }
    // Not decided yet: how many, and not which.
    expect(readCurator(spec, train(good), 'en')).toBe(
      'Now it gets 4 of 4 right. The answers for “Stitches” and “Oil” changed because their examples are no longer the same. There are still problems that the tests do not show. Examples to fix or remove: 2.',
    )
    expect(
      readCurator(spec, train({ ...good, 'smell-phone': 'keep' }), 'es'),
    ).toContain(
      'El modelo vio datos personales y podría repetirlos. Vuelva al ejemplo 7, cambie su decisión y entrene otra vez.',
    )
  })

  it('have nothing left to fill in, whatever the reader does', () => {
    const states = [
      start,
      ...spec.examples.flatMap(({ id }) => {
        const open = openExample({ ...start, open: '' }, id)
        return [
          open,
          ...(['keep', 'fix', 'remove'] as const).flatMap((action) => [
            decideExample(open, action),
            trainModel(spec, decideExample(open, action)),
          ]),
        ]
      }),
      train(Object.fromEntries(spec.examples.map(({ id }) => [id, 'remove']))),
    ]
    for (const state of states)
      for (const locale of LOCALES) {
        const said = [
          readCurator(spec, state, locale),
          describePiles(spec, state.actions, locale),
          describeLessons(spec, state.trained, locale),
          ...viewTiles(spec, state, locale).map(({ name }) => name),
        ].join(' ')
        expect(said).not.toMatch(/\{\w+\}|undefined|NaN/)
      }
  })
})

it('counts the examples in the names of the drawings', () => {
  expect(describePiles(spec, { hoop: 'remove' }, 'en')).toBe(
    'Examples for each topic. Stitches: 1. Oil: 3. Embroidery machine: 0. Burning smell: 3. Care: 2.',
  )
  expect(describeLessons(spec, { hoop: 'remove' }, 'en')).toBe(
    'What the model saw for each topic. Stitches: 1. Oil: 1 against 2. Embroidery machine: 0. Burning smell: 2 against 1. Care: 2.',
  )
})

it('keeps the columns of an empty topic', () => {
  const columns = viewColumns(spec, { hoop: 'remove' }, 'es')
  expect(columns.map(({ label }) => label)).toEqual([
    'Puntadas',
    'Aceite',
    'Bordadora',
    'Olor a quemado',
    'Cuidado',
  ])
})

it('ends with the finding of the lesson', () => {
  expect(describeGoal(spec, false, 'es')).toBe(
    'Logre que el modelo acierte las 4 pruebas, sin datos personales ni ejemplos con problemas.',
  )
  expect(describeGoal(spec, true, 'en')).toBe(spec.finding.en)
})
