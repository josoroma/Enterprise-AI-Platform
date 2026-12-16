import type { CodeExplorerSpec } from '@/lib/labs/code-explorer/schema'

export type Tool = 'glob' | 'grep' | 'read' | 'edit'

export type SourceFile = CodeExplorerSpec['files'][number]
export type Step = CodeExplorerSpec['steps'][number]
export type StepOf<Kind extends Step['kind']> = Extract<Step, { kind: Kind }>
export type Edit = StepOf<'edit'>['edits'][number]

/** Places of lines, from 0, by the path of their file. */
export type Lines = Readonly<Record<string, readonly number[]>>

/** A row of what a tool returned: where it is and what it says. */
export type OutputRow = { place: string; code: string }

/** What one call returned, and what Claude knows from it. */
export type Found = {
  rows: readonly OutputRow[]
  names: readonly string[]
  lines: Lines
  tokens: number
}

/** A call the lab shows. `ask` is a pattern, a text, a path or an edit. */
export type Call = {
  tool: Tool
  ask: string
  /** One for each file when Claude opens all of them. Empty when not sent. */
  found: readonly Found[]
}

/** How the last thing the reader did turned out. */
export type Outcome =
  /** The step has its answer. `files` is how many Claude opened for it. */
  | { kind: 'solved'; tool: Tool; files: number }
  /** The reader said which files call the function, and those are all. */
  | { kind: 'complete' }
  /** The reader said so too early. */
  | { kind: 'missing'; files: readonly string[]; byAlias: boolean }
  /** The next step, when what Claude already has answers some of it. */
  | { kind: 'known' }
  | { kind: 'so-far' }
  /** More files that call the function. */
  | { kind: 'more'; files: readonly string[] }
  | { kind: 'all-read' }
  /** Claude opened the file that exports the function with another name. */
  | { kind: 'alias' }
  /** The exact text to replace is in the context. */
  | { kind: 'ready' }
  /** An edit at another step, or of a text Claude has not seen. */
  | { kind: 'early' }
  | { kind: 'late' }
  | { kind: 'blind' }
  /** An edit whose text is there several times. */
  | { kind: 'repeated'; times: number }
  | { kind: 'spilled'; times: number }
  | { kind: 'nothing'; tool: Tool }
  | { kind: 'elsewhere'; tool: Tool; count: number; files: number }
  /** A call after the step had its answer. */
  | { kind: 'extra' }

export type ExplorerState = {
  tool: Tool
  step: number
  isSolved: boolean
  /** The program as it is now. */
  files: readonly SourceFile[]
  /** Paths a search gave. Opening every file adds none, so Read lists these. */
  found: readonly string[]
  /** What is in the context. */
  names: readonly string[]
  lines: Lines
  /** The tokens of every call, in order. */
  spent: readonly number[]
  /** The last call. It stays on screen when the step changes. */
  call: Call | null
  outcome: Outcome | null
  /** Lines the last edit ran into, and lines that were changed for good. */
  clash: Lines
  changed: Lines
  /** The tokens the job took, once it was done under the limit. */
  metWith: number | null
}

/** Right, wrong, or neither: it helped, or it only cost something. */
export type Tone = 'right' | 'wrong' | 'part'

/** How a line of code looks in the drawing. `new` came with the last call. */
export type LineLook = 'unseen' | 'seen' | 'new' | 'clash' | 'changed'

export type Frame = {
  width: number
  row: number
  /** Between two folders. */
  gap: number
  top: number
  /** Where the check of a row and its name are. */
  mark: number
  name: number
  character: number
  fontSize: number
  /** A file on its side: one bar for each line of code. */
  strip: { x: number; pitch: number; bar: number; height: number }
  meter: { above: number; height: number; below: number }
}

export type Bar = {
  at: number
  x: number
  y: number
  width: number
  height: number
  look: LineLook
}

export type Row = {
  path: string
  /** The folder, shown softer, and the name. */
  folder: string
  name: string
  y: number
  mark: 'right' | 'wrong' | null
  /** Claude knows the path. `isNew` if the last call gave it. */
  isKnown: boolean
  isNew: boolean
  nameWidth: number
  page: { x: number; width: number }
  bars: readonly Bar[]
  /** From the new lines to the context, when the last call brought some. */
  drop: { from: string; to: string } | null
  /** Seconds until the call reaches this row. */
  delay: number
}

export type Meter = {
  y: number
  height: number
  segments: readonly { id: number; x: number; width: number; isNew: boolean }[]
  /** Where the limit of the challenge is, and the cost of opening everything. */
  limit: number
  end: number
}

export type Drawing = {
  frame: Frame
  height: number
  rows: readonly Row[]
  meter: Meter
  /** How far down the call travels, and over which part of the rows. */
  sweep: { x: number; width: number; from: number; to: number } | null
}

export type Verdict = { tone: Tone; text: string }

export type Choice = {
  id: string
  label: string
  /** For a name that the label shortens: the whole path. */
  title?: string
  isCode: boolean
  onPress: () => void
}

export type StepsView = {
  ask: string
  nodes: readonly { id: string; isDone: boolean; isCurrent: boolean }[]
  action: { label: string; isDisabled: boolean; onPress: () => void }
}

export type ToolsView = {
  tool: Tool
  label: string
  hint: string | null
  choices: readonly Choice[]
  onToolChange: (tool: Tool) => void
}

export type SceneView = {
  narrow: Drawing
  wide: Drawing
  description: string
  /** How many calls there have been. Each one plays its own motion. */
  turn: number
  still: boolean
  tokens: string
  limit: string
  everything: string
}

export type ResultView = {
  /** The call as code, or nothing before the first one. */
  name: string
  added: string | null
  rows: readonly ResultRow[]
  turn: number
}

export type ResultRow = {
  id: string
  place: string
  /** The place takes a line of its own, above the code. */
  isApart: boolean
  /** The code, with the text Grep looked for in a piece of its own. */
  pieces: readonly { id: number; text: string; isMatch: boolean }[]
  look: 'plain' | 'out' | 'in' | 'note'
}

export type CodeExplorerView = {
  task: string
  steps: StepsView
  tools: ToolsView
  scene: SceneView
  verdict: Verdict
  result: ResultView | null
  goal: { reached: boolean; text: string; hint: string }
  reading: string
  isAtStart: boolean
  onRestart: () => void
}
