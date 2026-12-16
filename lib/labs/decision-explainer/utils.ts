import { GUESS } from '@/lib/labs/decision-explainer/constants'
import type {
  ExplainerState,
  Input,
  Reasons,
  Values,
} from '@/lib/labs/decision-explainer/types'
import type { DecisionExplainerSpec } from '@/lib/labs/schema'

export const pointsOf = (input: Input, values: Values): number => {
  if (input.kind === 'fixed') return input.points
  const value = values[input.id] ?? input.value
  return input.kind === 'number'
    ? Number(value) * input.weight
    : value
      ? input.points
      : 0
}

export const scoreOf = (inputs: readonly Input[], values: Values): number =>
  inputs.reduce((sum, input) => sum + pointsOf(input, values), 0)

/** The least and the most points an input can bring. */
export const pointsRange = (input: Input): { low: number; high: number } => {
  if (!input.canChange || input.kind === 'fixed') {
    const points = pointsOf(input, {})
    return { low: points, high: points }
  }
  const ends =
    input.kind === 'number'
      ? [input.min * input.weight, input.max * input.weight]
      : [0, input.points]
  return { low: Math.min(...ends), high: Math.max(...ends) }
}

/** The most the score can get to by changing what can be changed. */
export const highestScore = (inputs: readonly Input[]): number =>
  inputs.reduce((sum, input) => sum + pointsRange(input).high, 0)

/** What an outside tool says about a closed model: a range, never the number. */
export const guessRange = (points: number): { from: number; to: number } => {
  const slack = points && Math.max(GUESS.least, Math.abs(points) * GUESS.share)
  return { from: Math.round(points - slack), to: Math.round(points + slack) }
}

/** What a yes would bring to an answer that is a no, when it would add. */
export const missingPoints = (input: Input, values: Values): number =>
  input.kind === 'yes-no' && !(values[input.id] ?? input.value)
    ? Math.max(0, input.points)
    : 0

/** Points taken away or, where the person can change something, not reached. */
const lostPoints = (input: Input, values: Values): number => {
  const points = pointsOf(input, values)
  return input.canChange
    ? pointsRange(input).high - points
    : Math.max(0, -points)
}

/** The fact that loses the most points. */
export const biggestLoss = (
  inputs: readonly Input[],
  values: Values,
): Input | undefined =>
  inputs.reduce<Input | undefined>(
    (worst, input) =>
      worst && lostPoints(worst, values) >= lostPoints(input, values)
        ? worst
        : input,
    undefined,
  )

/** The facts that are no longer as they were sent. */
export const changedInputs = (
  inputs: readonly Input[],
  values: Values,
): Input[] =>
  inputs.filter(
    (input) =>
      input.kind !== 'fixed' &&
      (values[input.id] ?? input.value) !== input.value,
  )

export const isYes = (
  { inputs, threshold }: DecisionExplainerSpec,
  values: Values,
): boolean => scoreOf(inputs, values) >= threshold

export const startExplainer = (): ExplainerState => ({
  values: {},
  reasons: 'none',
  tries: 0,
  moved: null,
  answers: 0,
  isMet: false,
})

/**
 * Judges the challenge: the reasons are open, the answer is a yes and one fact
 * is different.
 */
export const settle = (
  spec: DecisionExplainerSpec,
  state: ExplainerState,
): ExplainerState =>
  !state.isMet &&
  state.reasons !== 'none' &&
  isYes(spec, state.values) &&
  changedInputs(spec.inputs, state.values).length === 1
    ? { ...state, isMet: true }
    : state

/**
 * A slider that keeps moving is one try, however many places it passes. With
 * the reasons closed every change gets an answer, and with them open the bars
 * show the change, so only another answer comes out. The challenge is judged by
 * `settle`, because a slider on its way passes places nobody chose.
 */
export const changeFact = (
  spec: DecisionExplainerSpec,
  state: ExplainerState,
  id: string,
  value: number | boolean,
): ExplainerState => {
  const input = spec.inputs.find((one) => one.id === id)
  if (!input?.canChange || input.kind === 'fixed') return state
  if ((state.values[id] ?? input.value) === value) return state
  const values = { ...state.values, [id]: value }
  const isBlind = state.reasons === 'none'
  const isNewTry = state.moved !== id || input.kind === 'yes-no'
  const isOther = isYes(spec, values) !== isYes(spec, state.values)
  return {
    ...state,
    values,
    moved: id,
    tries: state.tries + (isBlind && isNewTry ? 1 : 0),
    answers: state.answers + (isBlind || isOther ? 1 : 0),
  }
}

export const openReasons = (
  spec: DecisionExplainerSpec,
  state: ExplainerState,
  reasons: Reasons,
): ExplainerState => settle(spec, { ...state, reasons })

/** The facts go back to how they were sent. The reasons stay as they are. */
export const backToCase = (
  spec: DecisionExplainerSpec,
  state: ExplainerState,
): ExplainerState => ({
  ...startExplainer(),
  reasons: state.reasons,
  isMet: state.isMet,
  answers: state.answers + (isYes(spec, state.values) ? 1 : 0),
})
