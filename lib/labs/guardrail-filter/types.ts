import type { LEVELS } from '@/lib/labs/guardrail-filter/constants'
import type { Choices } from '@/lib/labs/rules'
import type { GuardrailFilterSpec } from '@/lib/labs/schema'

export type Filter = GuardrailFilterSpec['filters'][number]

export type FilterKind = Filter['kind']

/** `none`, `low`, `narrow`, `mask`… */
export type Level = (typeof LEVELS)[FilterKind][number]

export type Message = GuardrailFilterSpec['messages'][number]

/** How sure a filter is that the text is what it looks for. */
export type Sure = Message['found'][string]

export type Ending = { state: 'pass' | 'stop' | 'mask'; by?: string }

export type Gate = 'in' | 'out'

type Compare = NonNullable<GuardrailFilterSpec['compare']>

export type Person = Compare['people'][number]

/** What is wrong with an answer. The good one has nothing. */
export type Verdict = NonNullable<Person['breaks']> | 'none'

export type FilterState = {
  choices: Choices
  isSecretIn: boolean
  /** The message shown in full. */
  opened: string
  /** How many times each message was sent again, because its ending changed. */
  runs: Readonly<Record<string, number>>
  /** The messages whose ending changed with the last setting. */
  changed: readonly string[]
  /** Every message ended as it should at least once. It opens `compare`. */
  isSettled: boolean
  person: string
  verdicts: Readonly<Record<string, Verdict>>
  /** The reader was last at the answers, not at the filters. */
  isJudging: boolean
  isMet: boolean
}

/** One message on its way, ready to draw at any size. */
export type Lane = {
  id: string
  number: number
  side: Message['side']
  text: string
  ending: Ending['state']
  isRight: boolean
  /** It comes out with what the prompt should not hold. */
  isLeak: boolean
  /** How sure the filter in its way is. Null when none notices it. */
  sure: Sure | null
  /** The room each gate leaves it. */
  slots: Record<Gate, number>
  run: number
  isChanged: boolean
  isOpen: boolean
  /** Everything above in words. */
  name: string
}

export type FrameSize = 'small' | 'narrow' | 'wide'

/** Where things are along the way of a message, from left to right. */
export type Frame = {
  width: number
  pitch: number
  number: number
  /** Only a wide drawing has room for the words of a message. */
  words: { x: number; characters: number } | null
  start: number
  entrance: number
  model: { from: number; to: number }
  exit: number
  end: number
  mark: number
}

/** A stretch of the way, which takes `LEG_SECONDS`. */
export type Leg = {
  from: number
  to: number
  /** How thick the band around the line is. */
  band: number
  /** Seconds before the message gets to this stretch. */
  delay: number
}

/** Half of a post of a gate: it grows from the edge of a lane to its middle. */
export type Jaw = { id: string; y: number; height: number }

export type LaneDrawing = {
  lane: Lane
  /** The middle of the lane. */
  y: number
  words: { text: string; y: number }[]
  legs: Leg[]
  /** What covers the private data, along the way. */
  covers: number[]
  /** When the message gets to its end. */
  arrival: number
}

export type Picture = {
  frame: Frame
  height: number
  /** Where the first lane starts. */
  top: number
  lanes: LaneDrawing[]
  gates: { id: Gate; x: number; from: number; to: number; jaws: Jaw[] }[]
  model: { x: number; y: number; width: number; height: number }
  /** Where the prompt is, and where its secret goes when it leaves. */
  secret: { x: number; y: number; width: number; out: number } | null
}

/** A piece of a message, and whether it stands for private data. */
export type TextPart = { text: string; isCovered: boolean }

/** What a message says with the filters set one way. */
export type MessageLook = {
  text: TextPart[]
  isRight: boolean
  status: string
}

export type MessageView = {
  number: number
  from: string
  note: string
  look: MessageLook
  /** What it says at any other setting, so its card keeps one height. */
  others: MessageLook[]
}

export type FilterControl = {
  id: string
  label: string
  kind: FilterKind
  value: string
  options: { value: string; label: string }[]
}

export type AnswerView = { id: string; who: string; answer: string }

export type CompareView = {
  title: string
  question: string
  people: { id: string; text: string; isDone: boolean }[]
  first: AnswerView
  /** The answer in front of the reader. */
  current: AnswerView
  verdict: Verdict | null
  isRight: boolean
}
