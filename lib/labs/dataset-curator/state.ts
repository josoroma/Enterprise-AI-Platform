import type {
  Action,
  Actions,
  CuratorState,
  Example,
} from '@/lib/labs/dataset-curator/types'
import { learnedAnswer, problemsLeft } from '@/lib/labs/dataset-curator/utils'
import type { DatasetCuratorSpec } from '@/lib/labs/schema'

type Tests = Pick<DatasetCuratorSpec, 'examples' | 'tests'>

/** What happens to an example in the end. One with no decision is kept. */
export const actionFor = (
  { id, fixed }: Pick<Example, 'id' | 'fixed'>,
  actions: Actions,
): Action => {
  const action = actions[id] ?? 'keep'
  return action === 'fix' && !fixed ? 'keep' : action
}

export const countRight = (
  { examples, tests }: Tests,
  actions: Actions,
): number =>
  tests.filter(({ topic, answers }) => {
    const learned = learnedAnswer(examples, actions, topic)
    return answers.some(({ id, isRight }) => isRight && id === learned)
  }).length

/** Every test right, and no example with a problem in what was trained. */
export const isCurated = (spec: Tests, actions: Actions): boolean =>
  countRight(spec, actions) === spec.tests.length &&
  problemsLeft(spec.examples, actions).length === 0

/** The examples whose decision the model has not been trained with. */
export const listPending = (
  examples: readonly Example[],
  { actions, trained }: Pick<CuratorState, 'actions' | 'trained'>,
): string[] =>
  examples
    .filter((item) => actionFor(item, actions) !== actionFor(item, trained))
    .map(({ id }) => id)

/** The model opens trained with the examples as they came. */
export const startCurator = ({ examples }: Tests): CuratorState => ({
  actions: {},
  open: examples[0]?.id ?? '',
  trained: {},
  before: {},
  runs: 0,
  seen: 'start',
  isMet: false,
})

export const openExample = (state: CuratorState, id: string): CuratorState =>
  id === state.open ? state : { ...state, open: id, seen: 'example' }

/** Nothing the model says changes here: it has to be trained again. */
export const decideExample = (
  state: CuratorState,
  action: Action,
): CuratorState => ({
  ...state,
  actions: { ...state.actions, [state.open]: action },
  seen: 'example',
})

export const trainModel = (spec: Tests, state: CuratorState): CuratorState => ({
  ...state,
  trained: state.actions,
  before: state.trained,
  runs: state.runs + 1,
  seen: 'training',
  isMet: state.isMet || isCurated(spec, state.actions),
})
