import type { AgentLoopSpec } from '@/lib/labs/schema'

/** What the reader says when the agent stops to ask. */
export type Answer = 'approved' | 'rejected'

/** What the reader decided about the money, or that nobody was asked. */
export type Purchase = Answer | 'waiting' | 'unasked' | 'none'

export type ToolState = 'on' | 'off' | 'fails'

export type AgentTool = AgentLoopSpec['tools'][number]

export type Outcome = 'done' | 'failed' | 'asks' | 'rejected'

export type Run = {
  /** One lap of the loop each, in order. */
  laps: { tool: string; outcome: Outcome }[]
  /** Tools it had and passed over, because it never found a reason to use them. */
  skipped: string[]
  purchase: Purchase
  /** The limit came before the job was finished. */
  isCut: boolean
}

export type Ending = AgentLoopSpec['endings'][number]

export type Tone = Ending['tone']

export type LoopState = {
  tools: Record<string, ToolState>
  /** The most laps it may take. */
  laps: number
  /** The dollars it may spend without asking. */
  spend: number
  answer: Answer | null
  /** 0 before it starts, then one for each lap and one more for the ending. */
  step: number
  /** The endings already seen, by their place in the settings. */
  seen: readonly number[]
}

export type Point = readonly [x: number, y: number]

/** The sizes of one drawing, in viewBox units. */
export type Track = {
  width: number
  height: number
  /** How wide the road is. The rest of the loop is its center line. */
  road: number
  left: number
  right: number
  top: number
  bottom: number
  corner: number
  /** Where the two stops are along the top. */
  model: number
  app: number
  stop: { width: number; height: number }
  stopLabel: { y: number; fontSize: number }
  /** The bubble with the final answer. */
  answer: { x: number; y: number }
  count: {
    x: number
    y: number
    fontSize: number
    beadsY: number
    bead: number
    /** From one bead to the next. */
    gap: number
  }
  back: { x: number; y: number; line: number }
  /** The bar across the road, and where a call waits before it. */
  gate: { y: number; wait: number }
  person: { x: number; y: number; nameY: number }
  limit: { x: number; y: number; line: number }
  /** The smallest text. */
  fontSize: number
  tool: {
    y: number
    radius: number
    /** From one tool to the next, at most. */
    gap: number
    /** How wide its branch is. */
    spur: number
    /** The height of a line of its name. 0 leaves the name out. */
    nameLine: number
    /** From its center to the first text below it. */
    noteY: number
  }
}

/** A stretch of the way, and the share of the lap at which it ends. */
export type Leg = { points: readonly Point[]; until: number }

export type ToolMark = 'done' | 'failed' | 'rejected' | 'skipped'

export type ToolView = {
  id: string
  letter: string
  name: string
  state: ToolState
  /** What it moves, when it moves money: "$180". */
  cost: string | null
  /** How its part went, once it has happened. */
  mark: ToolMark | null
  /** This lap is calling it. */
  isCalled: boolean
}

export type GateView = {
  isOpen: boolean
  /** It has just turned a call back. */
  isRefusing: boolean
  /**
   * `away`: the limit covers the expense, so nobody looks. `unasked`: it has
   * been spent that way. `watching`: anything over the limit stops here.
   */
  person: 'away' | 'unasked' | 'watching' | 'asked' | Answer
  lines: readonly [string, string]
}

/** The call on its way round the loop, or where it stopped. */
export type CallView = {
  lap: number
  /** Which tool it goes to. */
  tool: number
  outcome: Outcome
  /** The share of the lap it has done. */
  at: number
}

export type LoopDrawing = {
  count: { text: string; used: number; max: number; isCut: boolean }
  tools: readonly ToolView[]
  gate: GateView
  call: CallView | null
  /** How the run ended, once it has. */
  tone: Tone | null
  description: string
}

export type LapView = {
  number: number
  tool: { letter: string; name: string }
  outcome: Outcome
  isCurrent: boolean
  thoughtLabel: string
  thought: string
  /** Who did what with the tool, above its name. */
  callLabel: string
  /** What came back, or why the call was not made. */
  reply: { label: string | null; text: string }
  note: string | null
  /** How much of it the call has gone through. */
  hasCall: boolean
  hasReply: boolean
}

export type EndingView = {
  tone: Tone
  verdict: string
  text: string
  /** The tools it did not use, and why. */
  unused: string | null
}

export type ToolControl = {
  id: string
  label: string
  state: ToolState
  /** The reader can make it fail. */
  canFail: boolean
}
