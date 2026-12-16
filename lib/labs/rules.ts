import type { When } from '@/lib/labs/schema'

/** The state each control is in, by the id of the control. */
export type Choices = Record<string, string>

type Control = { id: string; states: readonly string[] }

export const holds = (when: When, choices: Choices): boolean =>
  Object.entries(when).every(([id, states]) => {
    const state = choices[id]
    return state !== undefined && states.includes(state)
  })

/** Rules are read in order, and the first one that holds wins. */
export const firstMatch = <Rule extends { when: When }>(
  rules: readonly Rule[],
  choices: Choices,
): Rule | undefined => rules.find(({ when }) => holds(when, choices))

/** Every way to set a list of controls. */
export const allChoices = (controls: readonly Control[]): Choices[] =>
  controls.reduce<Choices[]>(
    (rows, { id, states }) =>
      rows.flatMap((row) => states.map((state) => ({ ...row, [id]: state }))),
    [{}],
  )

/** The messages of the rules that do not hold. */
export const unmet = (
  rules: readonly (readonly [holds: boolean, message: string])[],
): string[] => rules.flatMap(([isMet, message]) => (isMet ? [] : [message]))

/** Where a list is lowest, when only one place is: a goal with one answer. */
export const onlyLowest = (values: readonly number[]): number | undefined => {
  const low = Math.min(...values)
  const at = values.flatMap((value, index) => (value === low ? [index] : []))
  return at.length === 1 ? at[0] : undefined
}
