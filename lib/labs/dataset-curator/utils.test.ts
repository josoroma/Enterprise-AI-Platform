import { describe, expect, it } from 'vitest'

import type { Actions } from '@/lib/labs/dataset-curator/types'
import {
  bestActions,
  learnedAnswer,
  problemsLeft,
} from '@/lib/labs/dataset-curator/utils'
import { labSample } from '@/lib/testing/lab-sample'

const { examples, tests } = labSample(
  'dataset-curator',
  'training-and-fine-tuning',
)
const best = bestActions(examples)
const learned = (actions: Actions) =>
  Object.fromEntries(
    tests.map(({ topic }) => [topic, learnedAnswer(examples, actions, topic)]),
  )

describe('the sewing machine examples', () => {
  it('teach two wrong answers as they come', () => {
    expect(learned({})).toEqual({
      stitches: 'motor',
      oil: 'any',
      embroidery: 'calibrate',
      burning: 'technician',
    })
    expect(problemsLeft(examples, {})).toHaveLength(5)
  })

  it('teach the right ones once each problem is solved', () => {
    expect(learned(best)).toEqual({
      stitches: 'needle',
      oil: 'white',
      embroidery: 'calibrate',
      burning: 'technician',
    })
    expect(problemsLeft(examples, best)).toEqual([])
  })

  it('leave a guess where the only example is gone', () => {
    expect(learned({ ...best, hoop: 'remove' }).embroidery).toBeUndefined()
    expect(learned({ ...best, skips: 'remove' }).stitches).toBeUndefined()
  })

  it('leave a guess in a tie, until the wrong one goes too', () => {
    expect(learned({ 'oil-again': 'remove' }).oil).toBeUndefined()
    expect(learned({ 'oil-again': 'remove', 'oil-wrong': 'remove' }).oil).toBe(
      'white',
    )
  })
})
