import { describe, expect, it } from 'vitest'

import {
  actionFor,
  countRight,
  decideExample,
  isCurated,
  listPending,
  openExample,
  startCurator,
  trainModel,
} from '@/lib/labs/dataset-curator/state'
import type { Action, CuratorState } from '@/lib/labs/dataset-curator/types'
import { bestActions } from '@/lib/labs/dataset-curator/utils'
import type { DatasetCuratorSpec } from '@/lib/labs/schema'
import { LAB_USES, labSample } from '@/lib/testing/lab-sample'

const spec = labSample('dataset-curator', 'training-and-fine-tuning')
const specs = LAB_USES.flatMap(({ lesson, spec: use }) =>
  use.id === 'dataset-curator' ? [{ lesson, use }] : [],
)

const decideAll = (
  state: CuratorState,
  actions: Record<string, Action>,
): CuratorState =>
  Object.entries(actions).reduce(
    (current, [id, action]) => decideExample(openExample(current, id), action),
    state,
  )
const train = (actions: Record<string, Action>, from = startCurator(spec)) =>
  trainModel(spec, decideAll(from, actions))

describe.each(specs)('the goal in $lesson', ({ use }) => {
  const trainUse = (
    sample: DatasetCuratorSpec,
    actions: Record<string, Action>,
  ) => trainModel(sample, decideAll(startCurator(sample), actions))

  it('is not met at the start, nor by training everything as it came', () => {
    expect(startCurator(use).isMet).toBe(false)
    expect(isCurated(use, {})).toBe(false)
    expect(trainUse(use, {}).isMet).toBe(false)
  })

  it('is met by what the problems ask, and only with the button', () => {
    const decided = decideAll(startCurator(use), bestActions(use.examples))
    expect(decided.isMet).toBe(false)
    expect(countRight(use, decided.trained)).toBeLessThan(use.tests.length)
    expect(trainModel(use, decided).isMet).toBe(true)
  })
})

describe('the sewing machine workshop', () => {
  it('opens with 2 of 4 tests right and 5 examples with a problem', () => {
    expect(countRight(spec, startCurator(spec).trained)).toBe(2)
    expect(spec.tests).toHaveLength(4)
    expect(spec.examples).toHaveLength(10)
    expect(spec.examples.filter(({ problem }) => problem)).toHaveLength(5)
  })

  it('gets 3 of 4 when the only embroidery example goes', () => {
    const { trained, isMet } = train({
      ...bestActions(spec.examples),
      hoop: 'remove',
    })
    expect(countRight(spec, trained)).toBe(3)
    expect(isMet).toBe(false)
  })

  it('needs every problem solved, even with every test right', () => {
    const actions: Record<string, Action> = {
      skips: 'fix',
      'oil-wrong': 'remove',
      'oil-again': 'remove',
    }
    const state = train(actions)
    expect(countRight(spec, state.trained)).toBe(4)
    expect(state.isMet).toBe(false)
    const clean = train({ 'smell-phone': 'fix', book: 'remove' }, state)
    expect(clean.isMet).toBe(true)
  })

  it('keeps the goal once it is met', () => {
    const met = train(bestActions(spec.examples))
    expect(train({ hoop: 'remove' }, met).isMet).toBe(true)
    expect(startCurator(spec).isMet).toBe(false)
  })
})

describe('listPending', () => {
  it('counts what the model has not seen, and nothing else', () => {
    const kept = decideAll(startCurator(spec), { needle: 'keep' })
    expect(listPending(spec.examples, kept)).toEqual([])
    const changed = decideAll(kept, { skips: 'fix', book: 'remove' })
    expect(listPending(spec.examples, changed)).toEqual(['skips', 'book'])
    expect(listPending(spec.examples, trainModel(spec, changed))).toEqual([])
    expect(
      listPending(spec.examples, decideAll(changed, { skips: 'keep' })),
    ).toEqual(['book'])
  })
})

it('keeps an example that has no corrected version', () => {
  expect(actionFor({ id: 'a' }, { a: 'fix' })).toBe('keep')
  expect(actionFor({ id: 'a' }, {})).toBe('keep')
})
