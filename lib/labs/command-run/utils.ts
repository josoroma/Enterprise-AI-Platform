import {
  ENDLESS_TURNS,
  PARTS,
  STATIONS,
} from '@/lib/labs/command-run/constants'
import type { CommandRunSpec } from '@/lib/labs/command-run/schema'
import type {
  CommandState,
  Option,
  Outcome,
  Part,
  Rules,
  Run,
  Station,
} from '@/lib/labs/command-run/types'
import { OFF } from '@/lib/labs/constants'
import { type Choices, allChoices } from '@/lib/labs/rules'

/** The command the lab opens with. */
export const startChoices = ({ problems }: CommandRunSpec): Choices =>
  Object.fromEntries(problems.map(({ id, start }) => [id, start ?? OFF]))

/** The option chosen for a part, if it has one. */
export const chosenOption = (
  { problems }: CommandRunSpec,
  choices: Choices,
  part: Part,
): Option | undefined =>
  problems
    .find(({ id }) => id === part)
    ?.options.find(({ id }) => id === choices[part])

const numberAfter = (flags: readonly string[], name: string): number | null => {
  const value = flags
    .find((flag) => flag.startsWith(`${name} `))
    ?.slice(name.length + 1)
  return value === undefined ? null : Number(value)
}

const minutesOf = (before: string | undefined): number | null => {
  const minutes = before?.match(/\d+/)?.[0]
  return minutes === undefined ? null : Number(minutes)
}

/** Reads the command the way Claude Code would: only what it says decides. */
export const readRules = (spec: CommandRunSpec, choices: Choices): Rules => {
  const adds = (part: Part) => chosenOption(spec, choices, part)?.adds
  const flags = PARTS.flatMap((part) => adds(part)?.flags ?? [])
  const isJson = flags.some((flag) => flag.startsWith('--output-format '))
  const hasSchema = flags.some((flag) => flag.startsWith('--json-schema '))
  const asksForJson = adds('output') !== undefined
  return {
    prints: flags.includes('-p'),
    cutoff: minutesOf(adds('start')?.before),
    output:
      isJson && hasSchema
        ? 'fields'
        : isJson
          ? 'envelope'
          : asksForJson
            ? 'asked'
            : 'text',
    knows: adds('context')?.file !== undefined,
    maxTurns: numberAfter(flags, '--max-turns'),
    maxBudget: numberAfter(flags, '--max-budget-usd'),
  }
}

/**
 * The turn a run would stop at, and which limit does it. The budget is compared
 * after each response, so the total can pass it by part of one turn.
 */
export const findCap = (
  { maxTurns, maxBudget }: Pick<Rules, 'maxTurns' | 'maxBudget'>,
  turnCost: number,
): { turn: number; by: 'turns' | 'budget' } | null => {
  const byBudget =
    maxBudget === null
      ? null
      : // 1 / 0.05 is exact, 2 / 0.1 may be a hair over.
        Math.ceil(Number((maxBudget / turnCost).toFixed(6)))
  if (maxTurns !== null && (byBudget === null || maxTurns <= byBudget))
    return { turn: maxTurns, by: 'turns' }
  return byBudget === null ? null : { turn: byBudget, by: 'budget' }
}

/** How far one run gets with this command, and how it ends. */
export const runCommand = (rules: Rules, run: Run): Outcome => {
  const { prints, cutoff, output, knows } = rules
  const needed = run.turns ?? Infinity
  const cap = findCap(rules, run.turnCost)
  const end = (
    at: Station,
    how: Outcome['how'],
    turns: number,
    more: Partial<Outcome> = {},
  ): Outcome => ({
    at,
    how,
    isGood: false,
    turns,
    cost: turns * run.turnCost,
    by: null,
    cap: cap?.turn ?? null,
    fresh: 0,
    repeated: 0,
    ...more,
  })

  if (!prints) return end('start', cutoff === null ? 'waits' : 'cutoff', 0)
  if (cap && needed > cap.turn) {
    // The one that never ends has to be stopped. The others do not.
    const isEndless = run.turns === undefined
    return end('claude', isEndless ? 'stopped' : 'cut', cap.turn, {
      by: cap.by,
      isGood: isEndless,
    })
  }
  if (run.turns === undefined) return end('claude', 'endless', ENDLESS_TURNS)
  if (output !== 'fields') return end('script', output, run.turns)
  const repeated = knows ? 0 : run.known
  return end('pull', repeated > 0 ? 'repeats' : 'posts', run.turns, {
    isGood: repeated === 0,
    fresh: run.fresh,
    repeated,
  })
}

/** How the three runs end with this command. */
export const runAll = (spec: CommandRunSpec, choices: Choices): Outcome[] => {
  const rules = readRules(spec, choices)
  return spec.runs.map((run) => runCommand(rules, run))
}

export const servesAll = (spec: CommandRunSpec, choices: Choices): boolean =>
  runAll(spec, choices).every(({ isGood }) => isGood)

/** Every command that makes the three runs end well. The proof wants one. */
export const findSolutions = (spec: CommandRunSpec): Choices[] =>
  allChoices(
    spec.problems.map(({ id, options }) => ({
      id,
      states: [OFF, ...options.map((option) => option.id)],
    })),
  ).filter((choices) => servesAll(spec, choices))

/** The place of a station on the way. */
export const placeOf = (station: Station): number => STATIONS.indexOf(station)

export const startLab = (spec: CommandRunSpec): CommandState => {
  const choices = startChoices(spec)
  return {
    problem: spec.problems[0]?.id ?? 'start',
    choices,
    before: choices,
    tries: 0,
    isMet: false,
  }
}

/** Puts an option in the command and runs the three again. */
export const chooseOption = (
  spec: CommandRunSpec,
  state: CommandState,
  option: string,
): CommandState => {
  const choices = { ...state.choices, [state.problem]: option }
  return {
    ...state,
    choices,
    before: state.choices,
    tries: state.tries + 1,
    isMet: state.isMet || servesAll(spec, choices),
  }
}

/** Another problem. The command stays as it is, and nothing runs again. */
export const openProblem = (
  state: CommandState,
  problem: Part,
): CommandState => ({ ...state, problem, before: state.choices })
