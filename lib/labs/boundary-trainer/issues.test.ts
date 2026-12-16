import { describe, expect, it } from 'vitest'

import { START } from '@/lib/labs/boundary-trainer/constants'
import { boundaryTrainerIssues } from '@/lib/labs/boundary-trainer/issues'
import { countRight, relabel } from '@/lib/labs/boundary-trainer/utils'
import { labSample } from '@/lib/testing/lab-sample'

const spec = labSample(
  'boundary-trainer',
  'learning-from-data',
  'missing-examples',
)

const others = (examples: typeof spec.examples) =>
  relabel(
    examples,
    examples.map((_, index) => index),
  )

describe('boundaryTrainerIssues', () => {
  it.each([
    ['most examples', { examples: others(spec.examples) }],
    [
      'every fresh case',
      {
        fresh: spec.fresh.filter(
          (item) => countRight(START, [item], spec.axes) === 1,
        ),
      },
    ],
  ])('reports a first line that gets %s right', (_, change) => {
    expect(boundaryTrainerIssues({ ...spec, ...change })).toContain(
      'The first line gets at least half of the examples wrong, and a fresh one',
    )
  })

  it.each([
    ['no line can separate', relabel(spec.examples, [0])],
    ['the first step already separates', spec.examples.slice(0, 2)],
  ])('reports examples that %s', (_, examples) => {
    expect(boundaryTrainerIssues({ ...spec, examples })).toContain(
      'Training gets every example right, in three steps or more',
    )
  })

  it('reports a missing group no line can separate from the first', () => {
    const missing = spec.missing && {
      ...spec.missing,
      examples: others(spec.examples).slice(0, 4),
    }
    expect(boundaryTrainerIssues({ ...spec, missing })).toEqual([
      'Training with both groups gets every example right',
    ])
  })

  it('reports a fresh case the trained line gets wrong', () => {
    const fresh = spec.fresh.map((item, index) =>
      index === 0 ? { ...item, yes: !item.yes } : item,
    )
    expect(boundaryTrainerIssues({ ...spec, fresh })).toContain(
      'The trained line gets every fresh case right',
    )
  })

  it('reports examples whose neighbors outweigh any three wrong labels', () => {
    const crowd = (x: number, yes: boolean) =>
      Array.from({ length: 10 }, (_, index) => ({
        x,
        y: 11.5 + index / 100,
        yes,
      }))
    const message =
      'Changing three labels that are close together misleads the line'
    const { missing, ...alone } = spec
    expect(missing).toBeDefined()
    expect(boundaryTrainerIssues(alone)).toEqual([])
    expect(
      boundaryTrainerIssues({
        ...alone,
        examples: [...crowd(4, true), ...crowd(9, false)],
      }),
    ).toContain(message)
  })

  it('reports a missing group the model already gets right', () => {
    const missing = spec.missing && {
      ...spec.missing,
      examples: spec.examples.slice(0, 4),
    }
    expect(boundaryTrainerIssues({ ...spec, missing })).toContain(
      'Without the missing group, the model gets at least half of it wrong',
    )
  })
})
