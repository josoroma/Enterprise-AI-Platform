import type { PARTS, STATIONS } from '@/lib/labs/command-run/constants'
import type { CommandRunSpec } from '@/lib/labs/command-run/schema'
import type { Choices } from '@/lib/labs/rules'

/** The parts of the command, each one the answer to a problem. */
export type Part = (typeof PARTS)[number]

/** Where a run is when it ends, or when it gets stuck. */
export type Station = (typeof STATIONS)[number]

export type Problem = CommandRunSpec['problems'][number]

export type Option = Problem['options'][number]

export type Run = CommandRunSpec['runs'][number]

/** What the command says, read from its own flags. */
export type Rules = {
  /** `-p`: it answers and exits, with no session to wait in. */
  prints: boolean
  /** Minutes until `timeout` ends it, if it has one. */
  cutoff: number | null
  /** What the next step gets. `asked` is JSON only because the prompt says so. */
  output: 'text' | 'asked' | 'envelope' | 'fields'
  /** It was given what already exists, so it can tell what is new. */
  knows: boolean
  maxTurns: number | null
  maxBudget: number | null
}

export type Outcome = {
  at: Station
  how:
    | 'waits'
    | 'cutoff'
    | 'endless'
    | 'cut'
    | 'stopped'
    | 'text'
    | 'asked'
    | 'envelope'
    | 'repeats'
    | 'posts'
  isGood: boolean
  /** Turns it took, and what they cost. */
  turns: number
  cost: number
  /** The limit that stopped it. */
  by: 'turns' | 'budget' | null
  /** The turn a cap would stop it at, reached or not. */
  cap: number | null
  /** Comments it left: new ones, and ones that were already there. */
  fresh: number
  repeated: number
}

export type CommandState = {
  problem: Part
  choices: Choices
  /** The command before the last change, so the drawing moves from there. */
  before: Choices
  /** Changes so far. Every one runs the three again. */
  tries: number
  /** The challenge was met. It stays met until the reader starts over. */
  isMet: boolean
}

/** A bit of the command, and the part it belongs to. */
export type Token = { text: string; part: Part | null }

/** One line of the command, as the shell would read it. */
export type CommandLine = readonly Token[]

/** How a station looks: not reached, gone by, or where the run ended. */
export type Status = 'ahead' | 'passed' | 'good' | 'bad'

export type Strip = { width: number; height: number }

/** One of the marks of the dial. */
export type DialMark = { angle: number; kind: 'done' | 'missing' | 'empty' }

export type BubbleKind = 'fresh' | 'known' | 'repeated'

export type LaneView = {
  id: string
  name: string
  caption: string
  /** The drawing in words. */
  way: string
  run: Run
  outcome: Outcome
  /** The places of the stations it comes from and goes to. */
  from: number
  to: number
}

export type OptionView = {
  id: string
  label: string
  /** What it puts in the command, one line each. */
  code: readonly string[]
  isChosen: boolean
  isRight: boolean
}

export type VerdictView = { isRight: boolean; text: string }
