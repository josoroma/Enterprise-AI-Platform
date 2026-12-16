import type { ToolCheckpointSpec } from '@/lib/labs/tool-checkpoint/schema'

export type Rule = ToolCheckpointSpec['rules'][number]
export type GuardRule = Extract<Rule, { kind: 'guard' }>

/** Where the reader puts a rule. */
export type Place = 'none' | 'prompt' | 'before' | 'after'

/** What a blocked call gets back: only a no, or also what to do. */
export type Message = 'bare' | 'clear'

export type Setup = { place: Place; message: Message }

/** A batch that went through one setup. */
export type Try = { place: Place; run: number }

export type RuleState = Setup & {
  /** The batch of conversations on screen. */
  run: number
  tries: readonly Try[]
  /** It held at least once, so the challenge counts it. */
  isSolved: boolean
}

export type CheckpointState = {
  /** The rule on screen. */
  rule: string
  rules: Readonly<Record<string, RuleState>>
}

/** What is decided about a conversation before any rule is placed. */
export type Draw = {
  /** The rule is about this one. */
  isConcerned: boolean
  /** Which system answers it, for a rule that cleans results. */
  format: number
  /** How hard it is for Claude to get it right. It does below its share. */
  luck: number
  /** It finds the way after a block that does not say it. */
  guesses: boolean
}

export type End = 'done' | 'harm' | 'stuck'

/** What becomes of one conversation with a setup. */
export type Fate = Draw & {
  /** Claude met the rule by itself. */
  follows: boolean
  /** The check sent its call back. */
  isBlocked: boolean
  end: End
}

export type Tally = Record<End, number> & { blocked: number }

export type Point = readonly [x: number, y: number]

export type Shape = 'disc' | 'triangle' | 'square' | 'diamond'

export type Look = { shape: Shape; tone: 'open' | End }

/**
 * What the drawing counts while the dots move. The rule is missed at the tool
 * when a call breaks it, and at Claude when it misreads a result.
 */
export type Happening = 'blocked' | 'missed' | 'warned' | 'changed'

/** A place a dot gets to, when, and how it looks from then on. */
export type Step = {
  at: number
  point: Point
  look: Look
  happens?: Happening
}

export type Dot = { x: number; y: number; look: Look; isResting: boolean }

type Box = { x: number; y: number; width: number; height: number }

export type Label = {
  x: number
  y: number
  anchor: 'start' | 'middle' | 'end'
}

/** A point of the road where a rule can stand. */
export type Gate = {
  /** Where it crosses the road. */
  at: number
  badge: Point
  wall: Box
  title: Label
  event: Label
  note: Label
  /** Where it goes when no call turns back here, if it is another place. */
  idleNote?: Label
  /** How far down the title goes when no event is named under it. */
  alone: number
  target: Box
}

/**
 * The road at one size. Upright, time runs down the page, and from left to
 * right when there is room for it.
 */
export type Frame = {
  width: number
  height: number
  fontSize: number
  isUpright: boolean
  /** Forty seats: `rows` side by side across the road, in ranks along it. */
  seats: { rows: number; along: number; across: number; radius: number }
  road: Box
  start: Box & { center: Point; name: Label }
  end: Box & { center: Point; name: Label }
  prompt: Box & { badge: Point; text: Label; target: Box }
  before: Gate
  after: Gate
  tool: Box & { name: Label; note: Label }
  /** The way back of a blocked call, from the road to Claude. */
  lane: {
    turn: Point
    mouth: Point
    width: number
    bubble: Point
    path: string
  }
  /** Where the next tool takes its calls, ten in a line. */
  tray: Box & {
    pitch: number
    name: Label
    link: readonly [Point, Point]
  }
  legend: { x: number; y: number; line: number }
  formats: {
    x: number
    y: number
    line: number
    name: number | null
    missed: number
  }
}

/** What is true at a moment of the run. */
export type Counts = Record<Happening | End, number>

export type GateView = {
  title: string
  event: string | null
  /** What the rule does here, once there is something to say. */
  note: string | null
  isOn: boolean
}

export type LegendRow = { look: Look; count: number; name: string }

export type FormatRow = {
  shape: Shape
  sample: string
  tool: string
  missed: number
}

/** The road with everything on it, in words and numbers, for any size. */
export type Scene = {
  description: string
  place: Place
  before: GateView
  after: GateView
  tool: { name: string; isCode: boolean; note: string | null }
  /** The way back, with the message it carries. */
  lane: Message | null
  /** The tool that meets the rule, and whether calls come back from it. */
  next: { name: string; comesBack: boolean } | null
  legend: LegendRow[]
  formats: FormatRow[] | null
  /** The one way of writing it that Claude reads, when a hook gives it. */
  clean: string | null
}

export type Tone = 'good' | 'bad' | 'lucky'

export type Verdict = { tone: Tone; result: string; why: string }

export type RecordRow = {
  place: Place
  name: string
  isCurrent: boolean
  cells: { run: number; harm: number | null; isCurrent: boolean }[]
}
