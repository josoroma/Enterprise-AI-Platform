import type { Localized } from '@/lib/i18n/types'
import type { Choices } from '@/lib/labs/rules'
import type { ToolRouterSpec } from '@/lib/labs/tool-router/schema'

export type Control = ToolRouterSpec['controls'][number]

export type Message = ToolRouterSpec['messages'][number]

export type Route = Message['routes'][number]

export type Fate = Route['fate']

/** What a change did to a message. `moved`: another tool, no better. */
export type Move = 'same' | 'better' | 'worse' | 'moved'

/** A tool with the name and the description it has now. */
export type ToolNow = {
  id: string
  letter: string | undefined
  name: string
  about: Localized | undefined
  isForeign: boolean
}

export type RouterState = {
  choices: Choices
  /** The last change: the control, and how everything was before it. */
  last: { control: string; before: Choices } | null
  /** The message whose explanation shows. */
  picked: number
  hasWon: boolean
}

/** The sizes of one drawing, in viewBox units. */
export type Frame = {
  width: number
  /** The smallest text. */
  fontSize: number
  text: {
    x: number
    width: number
    /** How many letters a line holds. */
    letters: number
    size: number
    line: number
  }
  /** The height of a message's row. */
  row: number
  disc: { x: number; radius: number }
  /** Where the rule's hook hangs. */
  hook: number
  /** `pad` is the room before a name, where the cables end. */
  tool: { x: number; width: number; pad: number; size: number }
  rule: { letters: number; codeLetters: number }
}

export type Point = { x: number; y: number }

export type CableShape = {
  /** The tool it goes to. */
  to: string
  /** Always two curves, so one shape can turn into another. */
  d: string
  end: Point
  /** The way it could have gone just as well. */
  twin: string | null
}

export type ToolShape = {
  id: string
  name: string
  letter: string | undefined
  /** How long its description is, as lines of text from 0 to 1. */
  bars: readonly number[]
  isForeign: boolean
  isAlone: boolean
  y: number
  height: number
}

export type Board = {
  frame: Frame
  height: number
  /** The middle of the line with the names of both columns. */
  headY: number
  rule: {
    label: string
    lines: readonly string[]
    isCode: boolean
    height: number
  }
  hook: Point
  rows: readonly { y: number; lines: readonly string[] }[]
  cables: readonly CableShape[]
  tools: readonly ToolShape[]
  foreignY: number | null
}

/** A piece of a sentence, in the font of code when it is a name. */
export type TextPiece = { text: string; isCode: boolean }

export type MessageView = {
  name: string
  fate: Fate
  byRule: boolean
  isPicked: boolean
}

export type SheetRow = {
  id: string
  letter: string | undefined
  /** A name in code, or words such as "System prompt". */
  name: string
  isCodeName: boolean
  text: string
  isCodeText: boolean
  isNew: boolean
}
