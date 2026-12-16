import { describe, expect, it } from 'vitest'

import { LOCALES } from '@/lib/i18n/constants'
import type { TrainerState } from '@/lib/labs/boundary-trainer/types'
import {
  chooseGroups,
  judge,
  startTrainer,
  trainFor,
} from '@/lib/labs/boundary-trainer/utils'
import {
  describeExample,
  describeGoal,
  describeHistory,
  describePicture,
  describeReading,
  nameBoth,
  nameTarget,
  scoreGroups,
} from '@/lib/labs/boundary-trainer/view'
import { labSample } from '@/lib/testing/lab-sample'

const one = labSample(
  'boundary-trainer',
  'learning-from-data',
  'rule-from-examples',
)
const two = labSample(
  'boundary-trainer',
  'learning-from-data',
  'missing-examples',
)
const start = startTrainer(one)
const read = (change: Partial<TrainerState>, spec = one) => {
  const state = judge(spec, { ...startTrainer(spec), ...change })
  return describeReading(spec, state, trainFor(spec, state), 'en')
}
const both = (step: number) =>
  read({ ...chooseGroups(two, startTrainer(two), true), step }, two)

describe('the reading', () => {
  it('says how many are right on the way', () => {
    expect(read({})).toBe(
      'The line starts in a bad position and gets 3 of 14 mangoes right.',
    )
    expect(read({ step: 3 })).toContain(
      'At step 3, the line gets 11 of 14 right.',
    )
    expect(read({ step: 3, isTesting: true })).toContain(
      'Of 4 new cases, it gets 3 right.',
    )
    expect(read({ step: 6 })).toContain('The line gets all 14 examples right.')
    expect(read({ step: 6, isTesting: true })).toContain(
      'and 4 of 4 new cases.',
    )
  })

  it('tells a label the line learned from one it did not', () => {
    const changed = [3, 4, 6]
    expect(read({ changed })).toBe(
      'Labels changed: 3. With different labels, the line starts over from step 0.',
    )
    expect(read({ changed, step: 2 })).toContain(
      'At step 2, the line gets 8 of 14',
    )
    expect(read({ changed, step: 30, isTesting: true })).toBe(
      'Labels changed: 3. The line learned what you taught it: 11 of 14 right by the original labels. Of 4 new cases, it gets 3 right.',
    )
    expect(read({ changed: [0, 1, 2], step: 30 })).toContain(
      'learned part of the change: 10 of 14 right',
    )
    expect(read({ changed: [3], step: 30 })).toBe(
      'Labels changed: 1. The other examples outweighed the change, and the line did not learn it: 14 of 14 right by the original labels.',
    )
  })

  it('does not call it unlearned and unharmed when the line was pulled away', () => {
    // 3.2, 8.9 and 10.4: no wrong label is learned, and one example is lost.
    const scattered = { changed: [0, 7, 11], step: 30 }
    expect(read(scattered)).toBe(
      'Labels changed: 3. The line did not learn the change, but it was pulled off course: 13 of 14 right by the original labels. Put the labels back and try three examples that are close together and have the same label.',
    )
  })

  it('says where to look when three labels were not enough', () => {
    const scattered = { changed: [0, 8, 12], step: 30 }
    const advice =
      'Put the labels back and try three examples that are close together and have the same label.'
    expect(read(scattered)).toContain(advice)
    expect(read({ ...scattered, isTesting: true })).toContain(
      `Of 4 new cases, it gets 4 right. ${advice}`,
    )
    const met = { ...scattered, hasMislearned: true }
    expect(read(met)).not.toContain(advice)
  })

  it('tells the missing group apart from the total', () => {
    expect(read({}, two)).toBe(
      'Second farm: 0 of 4 right. Nobody showed the model those examples, so they don’t move the line. Add up both farms and the result looks better: 14 of 18.',
    )
    // The second farm is on the wrong side too, and it moves nothing.
    expect(read({ step: 2 }, two)).toBe(
      'First farm: 10 of 14 right at step 2. Only its examples move the line.',
    )
  })

  it('says that training with both gets worse before it gets better', () => {
    expect(both(0)).toContain('It still gets 14 right.')
    for (const step of [1, 2, 3])
      expect(both(step)).toContain(
        `At step ${step}, the model gets 13 of 18 right, fewer than at the start.`,
      )
    for (const step of [4, 5])
      expect(both(step)).toBe(
        `At step ${step}, the model gets 14 of 18 right. The examples that were missing are now in the training, and the line turns toward them.`,
      )
    expect(both(8)).toContain('At step 8, the model gets 16 of 18 right.')
    expect(both(12)).toContain('Now the model gets both farms right.')
  })

  it.each([
    ['es', 'Las dos fincas', 'las dos fincas', 'Los dos grupos'],
    ['en', 'Both farms', 'both farms', 'Both groups'],
  ] as const)(
    'calls the two groups in %s what the lesson calls them',
    (locale, name, inside, usual) => {
      const texts = (spec: typeof two) => {
        const opened = startTrainer(spec)
        const trained = judge(spec, {
          ...chooseGroups(spec, opened, true),
          step: 12,
        })
        return [
          describeReading(spec, opened, trainFor(spec, opened), locale),
          describeReading(spec, trained, trainFor(spec, trained), locale),
          describeGoal(spec, opened, locale).text,
        ]
      }
      expect(nameBoth(two, locale)).toBe(name)
      for (const text of texts(two)) expect(text).toContain(inside)

      const missing = two.missing && { ...two.missing, both: undefined }
      const unnamed = { ...two, missing }
      expect(nameBoth(unnamed, locale)).toBe(usual)
      for (const text of texts(unnamed))
        expect(text).toContain(usual.toLowerCase())
    },
  )

  it.each(LOCALES)('fills every slot in %s', (locale) => {
    const states: [typeof one, TrainerState][] = [
      ...[[], [3], [3, 4, 6], [0, 8, 12]].flatMap((changed) =>
        [true, false].map((isTesting): [typeof one, TrainerState] => [
          one,
          { ...start, changed, isTesting },
        ]),
      ),
      [two, startTrainer(two)],
      [two, chooseGroups(two, startTrainer(two), true)],
    ]
    const texts = states.flatMap(([spec, state]) =>
      Array.from({ length: 31 }, (_, step) => {
        const now = judge(spec, { ...state, step })
        const training = trainFor(spec, now)
        return [
          describeReading(spec, now, training, locale),
          describePicture(spec, now, training, locale),
          describeHistory(spec, now, training, locale).description,
          describeGoal(spec, now, locale).text,
          ...spec.examples.map((_example, index) =>
            nameTarget(spec, now, training, index, locale),
          ),
        ]
      }).flat(),
    )
    expect(texts.filter((text) => /[{}]|undefined|NaN/.test(text))).toEqual([])
  })
})

describe('the goal', () => {
  it('says what is left', () => {
    const goal = (hasLearned: boolean, hasMislearned: boolean) =>
      describeGoal(one, { ...start, hasLearned, hasMislearned }, 'en')
    expect(goal(false, false)).toMatchObject({ reached: false })
    expect(goal(true, false).text).toContain('Now change three labels')
    expect(goal(false, true).text).toContain('Now put the original ones back')
    expect(goal(true, true)).toEqual({
      reached: true,
      text: 'The line learned from everything it was taught, wrong labels included.',
    })
  })

  it('needs both groups when one was missing', () => {
    const open = startTrainer(two)
    expect(describeGoal(two, open, 'es').reached).toBe(false)
    expect(describeGoal(two, { ...open, hasLearned: true }, 'es').reached).toBe(
      true,
    )
  })
})

describe('the drawing in words', () => {
  it('says which side is which and how many are on it', () => {
    const state = { ...start, step: 6, isTesting: true }
    expect(describePicture(one, state, trainFor(one, state), 'es')).toBe(
      'Gráfico de mangos. En horizontal, Firmeza (kg); en vertical, Dulzor (°Brix). «Lista para vender» queda abajo a la izquierda. «Aún no» queda arriba a la derecha. Ejemplos: 14 de 14 del lado correcto. Casos nuevos: 4 de 4 del lado correcto.',
    )
  })

  it('leaves out the new cases until the reader tries them', () => {
    const { line } = trainFor(one, start)
    expect(
      scoreGroups(one, start, line, 'en').map(({ right }) => right),
    ).toEqual([3, null])
    expect(
      describePicture(one, start, trainFor(one, start), 'en'),
    ).not.toContain('New cases')
  })

  it('names an example by its measures, its label and its side', () => {
    expect(describeExample(one, start, 4, 'es')).toEqual([
      'Firmeza (kg): 5.9. Dulzor (°Brix): 12.9.',
      'Etiqueta: Lista para vender.',
    ])
    const changed = { ...start, changed: [4] }
    expect(nameTarget(one, changed, trainFor(one, changed), 4, 'en')).toBe(
      'Firmness (kg): 5.9. Sweetness (°Brix): 12.9. Changed label: Not yet. On the wrong side. Change label.',
    )
  })

  it('lists the steps so far', () => {
    const state = { ...start, step: 6 }
    const { description, total } = describeHistory(
      one,
      state,
      trainFor(one, state),
      'en',
    )
    expect(description).toContain('from 0 to 6: 3, 6, 10, 11, 13, 13, 14.')
    expect(total).toBe(14)
  })
})
