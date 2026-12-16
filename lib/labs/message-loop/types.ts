import type { PACES } from '@/lib/labs/message-loop/constants'
import type { MessageLoopSpec } from '@/lib/labs/message-loop/schema'

/** What the program does with a response. */
export type Move = 'run' | 'end' | 'continue' | 'partial' | 'cap'

export type StopReason = 'tool_use' | 'end_turn'

export type LoopState = {
  /** The response in front of the reader, counting from 0. */
  step: number
  /** The mistakes made with it, the latest last. */
  tried: readonly Move[]
  /** The program showed the last response and ended. */
  isDone: boolean
}

export type ListedCall =
  MessageLoopSpec['responses'][number]['calls'][number] & {
    /** Stands for the id that ties a call to its result. */
    number: number
  }

export type Tone = 'open' | 'wrong' | 'right'

/** The sizes of one drawing, in viewBox units. */
export type Sheet = {
  width: number
  /** The names of the two sides. Their glyphs need room. */
  head: { height: number; size: number; glyph: number }
  /** The list of messages. The responses are as wide as its right side. */
  list: { x: number; width: number; pad: number }
  /** A message that is already in the list. */
  row: { height: number; pitch: number }
  /** Whether a row has room for the names of its tools and its kind. */
  hasTools: boolean
  hasKind: boolean
  /** The response in front of the reader, and the letters of a line of it. */
  card: { width: number; pad: number; letters: number; codeLetters: number }
  text: { size: number; line: number }
  code: { size: number; line: number }
  /** What the program does next. */
  slot: { width: number; height: number }
  /** What the customer sees: below the rest, or a phone as tall as the rest. */
  screen: {
    width: number
    letters: number
    /** The most lines a text takes. */
    lines: number
    size: number
    line: number
    isPhone: boolean
  }
}

/** A call as a chip in the list, or a result at its end of the wire. */
export type PlacedCall = {
  number: number
  tool: string
  result: string
  /** The chip with its number, in its message. */
  x: number
  /** The line of its result. */
  resultY: number
  /** From the call to its result. */
  wire: string
}

export type PlacedRound = {
  step: number
  /** The line of Claude's response. */
  y: number
  /** The bars that stand for its text. */
  textX: number
  calls: PlacedCall[]
  /** Its results have just gone out. */
  isLatest: boolean
}

export type PlacedRequest = {
  number: number
  tool: string
  /** The line of its name, and then the lines of its input. */
  y: number
  input: string[]
  /** From the call to what the program does. */
  wire: string
}

export type Scene = {
  sheet: Sheet
  height: number
  panel: { y: number; height: number }
  question: { y: number; lines: string[]; isOpen: boolean }
  rounds: PlacedRound[]
  response: {
    step: number
    x: number
    y: number
    height: number
    lines: string[]
    requests: PlacedRequest[]
    tag: { x: number; y: number; width: number; text: string }
  }
  slot: { y: number }
  screen: {
    x: number
    y: number
    height: number
    /** From the program to the customer. */
    arrow: string
    /** The top of the program's message. */
    bubble: number
    question: string[]
    reply: string[]
  }
}

/** What the program did with the response, in its place in the drawing. */
export type SlotView = {
  tone: Tone
  text: string
  /** The results it sends or leaves out. */
  chips: { number: number; isMissing: boolean }[]
}

/** What the customer has in front of them. Null while they wait. */
export type ScreenView = { tone: Tone; text: string | null }

export type MoveView = { move: Move; label: string; isTried: boolean }

export type ReadingView = {
  tone: Tone
  /** "Correct." or "Not correct." */
  verdict: string | null
  /** Why, with code between backticks. */
  text: string
  /** The response that has just come, for someone who cannot see it. */
  news: string | null
}

export type LoopPicture = {
  /** One for each size. */
  scenes: { small: Scene; narrow: Scene; wide: Scene }
  slot: SlotView
  screen: ScreenView
  /** How many messages the list has, in words. */
  count: string
  description: string
  /** Changes with every choice, so its mark is drawn again. */
  turn: string
}

/** The parts of a move, each with its own time. */
export type Pace = keyof typeof PACES
