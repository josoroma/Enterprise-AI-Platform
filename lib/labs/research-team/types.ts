import type { BLAMES, CALLS, STAGES } from '@/lib/labs/research-team/constants'

export type Stage = (typeof STAGES)[number]

/** What the reader says left the first report with holes. */
export type Blame = (typeof BLAMES)[number]

/** How many subagents the reader calls for the short question. */
export type Call = (typeof CALLS)[number]

/** The parts each subagent searches, by its place in the team. */
export type Plan = readonly (readonly string[])[]

export type Round = { plan: Plan; isSent: boolean }

export type TeamState = {
  stage: Stage
  solved: readonly Stage[]
  blame: Blame | null
  /** The reader's own division, and the round that follows it. */
  division: Round
  second: Round
  call: Call | null
  /** The subagent that gets the next part the reader touches. */
  agent: number
  /** What the reader did last on the map. */
  last: { part: string; isGiven: boolean } | null
}

/** What the searches bring to one part, or will bring once they go out. */
export type PartWork = {
  id: string
  /** The subagents that have it in the latest round. */
  owners: readonly number[]
  /** Sources it has, out of the ones it needs. */
  found: number
  planned: number
  /** Sources that somebody had already brought. */
  repeated: number
  plannedRepeats: number
}

export type DivisionCheck = {
  /** Parts nobody has. */
  gaps: readonly string[]
  /** Parts with more than one subagent. */
  doubles: readonly { part: string; owners: readonly number[] }[]
  /** Subagents with more parts than they can search well. */
  overloaded: readonly number[]
  isGood: boolean
}

export type SecondCheck = {
  /** Weak parts nobody goes back to. */
  missing: readonly string[]
  /** Parts that were already complete. */
  needless: readonly string[]
  doubles: DivisionCheck['doubles']
  isGood: boolean
}

export type Point = readonly [x: number, y: number]

type Figure = {
  x: number
  y: number
  fontSize: number
  /** From the number to what it counts. */
  line: number
  anchor: 'start' | 'middle' | 'end'
}

/** The sizes of one drawing, in viewBox units. */
export type Board = {
  width: number
  height: number
  /** The team is beside the map, not below it. */
  isWide: boolean
  /** The smallest text, and the height of a line of it. */
  fontSize: number
  line: number
  title: { x: number; y: number; fontSize: number }
  map: { x: number; y: number; width: number; height: number }
  /** How round the corners of a part are. */
  corner: number
  /** The radius of a subagent's letter on the map. */
  badge: number
  /** The sources of a part, below its name, in groups of three. */
  dots: { y: number; pitch: number; radius: number; gap: number }
  hub: { x: number; y: number; width: number; height: number }
  done: Figure
  cost: Figure
  /** The line the subagents are on, and where its first and last ones are. */
  team: {
    from: number
    to: number
    across: number
    radius: number
    /** From the center of a subagent to its label. */
    label: number
  }
}

/** What moves now: one part on its way, a new text or a whole round. */
export type Trip = {
  kind: 'give' | 'write' | 'round'
  /** The share of it that is done. */
  at: number
}

/** Something on its way through the coordinator. */
export type Flight = { key: string; letter: string; x: number; y: number }

export type Dot = 'found' | 'planned' | 'missing' | 'repeated'

/**
 * `quiet`: nothing to do with the question. `open`: nobody has it yet.
 * `empty`: the round came back without it. `blamed`: it was in no brief.
 * `needless`: somebody searched it and the question did not need it.
 */
export type PartTone =
  | 'quiet'
  | 'open'
  | 'empty'
  | 'blamed'
  | 'asked'
  | 'planned'
  | 'searched'
  | 'needless'

export type PartView = {
  id: string
  name: string
  tone: PartTone
  /** How much of it the report has, from 0 to 1. */
  filled: number
  /** The letters of the subagents that have it in this round. */
  owners: readonly string[]
  /** The chosen subagent has it. */
  isOwn: boolean
  /** Some of the work on it adds nothing. */
  isWaste: boolean
  /** The answer to the short question is here. */
  isAsked: boolean
  /** In groups of three. */
  dots: readonly (readonly Dot[])[]
  label: string
}

export type AgentView = {
  letter: string
  /** How many parts it has, below its letter. */
  count: string
  label: string
  isChosen: boolean
  hasParts: boolean
  /** It has more parts than it can search well. */
  isOver: boolean
  isDone: boolean
  /** The share of its searches it has made, while it makes them. */
  searched: number | null
}

export type Tally = { value: string; label: string }

export type TeamDrawing = {
  topic: string
  parts: readonly PartView[]
  agents: readonly AgentView[]
  done: Tally
  cost: Tally
  /** The reader can divide the topic now. */
  canTouch: boolean
  plan: Plan
  trip: Trip | null
  /** The part and the subagent of the last touch. */
  given: { part: number; agent: number } | null
  description: string
}

export type Tone = 'plain' | 'right' | 'wrong'

export type Reading = { tone: Tone; text: string }

export type AnswerView = {
  id: Blame | Call
  label: string
  isRight: boolean
  isWrong: boolean
}

export type StageView = {
  id: Stage
  /** The stage and whether it is solved, for its button. */
  label: string
  number: number
  isSolved: boolean
}
