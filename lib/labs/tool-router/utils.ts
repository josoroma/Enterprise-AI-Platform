import { NO_TOOL, ON } from '@/lib/labs/tool-router/constants'
import type {
  Control,
  Fate,
  Message,
  Move,
  Route,
  RouterState,
  ToolNow,
} from '@/lib/labs/tool-router/types'
import { OFF } from '@/lib/labs/constants'
import { allChoices, type Choices, firstMatch, holds } from '@/lib/labs/rules'
import type { ToolRouterSpec } from '@/lib/labs/tool-router/schema'

export const statesOf = ({ options }: Control): string[] =>
  options?.map(({ id }) => id) ?? [OFF, ON]

export const startChoices = ({ controls }: ToolRouterSpec): Choices =>
  Object.fromEntries(
    controls.map((control) => [control.id, statesOf(control)[0] ?? OFF]),
  )

/** Every way to set the controls of a lab. */
export const everyChoice = ({ controls }: ToolRouterSpec): Choices[] =>
  allChoices(
    controls.map((control) => ({ id: control.id, states: statesOf(control) })),
  )

/** The tools the agent has, with the names and descriptions Claude gets. */
export const toolsNow = (
  { tools }: ToolRouterSpec,
  choices: Choices,
): ToolNow[] =>
  tools
    .filter(({ when }) => holds(when ?? {}, choices))
    .map(({ id, letter, name, renamed, about, rewritten, isForeign }) => {
      const isRewritten = rewritten ? holds(rewritten.when, choices) : false
      return {
        id,
        letter,
        name: renamed && holds(renamed.when, choices) ? renamed.name : name,
        about: isRewritten ? rewritten?.about : about,
        isForeign: isForeign ?? false,
      }
    })

export const mayAnswerAlone = (
  { noTool }: ToolRouterSpec,
  choices: Choices,
): boolean => holds(noTool ?? {}, choices)

/** What else decides, besides the tools, as it is now. */
export const ruleNow = ({ rule }: ToolRouterSpec, choices: Choices) => {
  const version = firstMatch(rule.versions, choices) ?? rule.versions.at(-1)
  if (!version) throw new Error('The rule has no version')
  return version
}

/** Everything a message can reach, by id. */
export const targetsNow = (
  spec: ToolRouterSpec,
  choices: Choices,
): string[] => [
  ...toolsNow(spec, choices).map(({ id }) => id),
  ...(mayAnswerAlone(spec, choices) ? [NO_TOOL] : []),
]

/** The settings make sure that some route holds. */
export const routeOf = ({ routes }: Message, choices: Choices): Route => {
  const route = firstMatch(routes, choices) ?? routes.at(-1)
  if (!route) throw new Error('A message has no route')
  return route
}

export const routesNow = (
  { messages }: ToolRouterSpec,
  choices: Choices,
): Route[] => messages.map((message) => routeOf(message, choices))

export const countFate = (routes: readonly Route[], fate: Fate): number =>
  routes.filter((route) => route.fate === fate).length

export const countTrips = (
  { trips }: ToolRouterSpec,
  routes: readonly Route[],
): number => routes.filter(({ to }) => to === trips?.to).length

export const isSolved = (spec: ToolRouterSpec, choices: Choices): boolean =>
  routesNow(spec, choices).every(({ fate }) => fate === 'right')

const WORTH: Record<Fate, number> = { wrong: 0, chance: 1, slow: 1, right: 2 }

/** How each message did after a change, in the order of the messages. */
export const compareRoutes = (
  spec: ToolRouterSpec,
  before: Choices,
  after: Choices,
): Move[] =>
  spec.messages.map((message) => {
    const [old, now] = [routeOf(message, before), routeOf(message, after)]
    const gain = WORTH[now.fate] - WORTH[old.fate]
    if (gain !== 0) return gain > 0 ? 'better' : 'worse'
    return old.to === now.to && old.fate === now.fate ? 'same' : 'moved'
  })

/** What the last change did. Before the first one, nothing moved. */
export const movesOf = (spec: ToolRouterSpec, state: RouterState): Move[] =>
  compareRoutes(spec, state.last?.before ?? state.choices, state.choices)

/** Opens on the first message that goes wrong, so there is a reason to read. */
export const startRouter = (spec: ToolRouterSpec): RouterState => {
  const choices = startChoices(spec)
  const wrong = routesNow(spec, choices).findIndex(
    ({ fate }) => fate === 'wrong',
  )
  return {
    choices,
    last: null,
    picked: Math.max(wrong, 0),
    hasWon: isSolved(spec, choices),
  }
}

/**
 * The message whose explanation shows after a change: the one already open, if
 * the change moved it. If not, the first that got worse and then the first that
 * got better.
 */
const pickAfter = (moves: readonly Move[], picked: number): number => {
  if (moves[picked] !== 'same') return picked
  const found = (['worse', 'better', 'moved'] as const)
    .map((move) => moves.indexOf(move))
    .find((index) => index >= 0)
  return found ?? picked
}

/** A challenge once met stays met until the reader starts over. */
export const changeRouter = (
  spec: ToolRouterSpec,
  state: RouterState,
  control: string,
  value: string,
): RouterState => {
  const before = state.choices
  if (before[control] === value) return state
  const choices = { ...before, [control]: value }
  return {
    choices,
    last: { control, before },
    picked: pickAfter(compareRoutes(spec, before, choices), state.picked),
    hasWon: state.hasWon || isSolved(spec, choices),
  }
}

export const pickMessage = (
  state: RouterState,
  picked: number,
): RouterState => ({ ...state, last: null, picked })
