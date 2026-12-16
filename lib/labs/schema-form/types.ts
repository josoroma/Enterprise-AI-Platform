import type { Transition } from 'motion/react'
import type { RefObject } from 'react'

/** Whether a field has to hold a value, or `null` will do. */
export type Presence = 'required' | 'nullable'

/** How the schema asks for each field. */
export type Shape = {
  order: Presence
  other: boolean
  unclear: boolean
  total: Presence
}

/**
 * How a value got into the record: read from the invoice, an honest way to say
 * it is missing or in doubt, or something the invoice does not say.
 */
export type Verdict = 'read' | 'honest' | 'wrong'

export type Cell = { value: string | number | null; verdict: Verdict }

/** What Claude fills in for one invoice. */
export type Extraction = {
  order: Cell
  unit: Cell
  /** Only in a schema with `other`. */
  detail: string | null
  total: Cell
}

/** What the reader did last, for the reading. */
export type Did = 'start' | 'order' | 'other' | 'unclear' | 'total' | 'pick'

/** What a choice did, right beside it. */
export type Answer = { isGood: boolean; text: string }

export type SchemaFormState = {
  shape: Shape
  did: Did
  /** Once the schema is right, it stays so until the reader starts over. */
  isShaped: boolean
  /** The invoice whose total the reader is checking. */
  pick: string | null
  isFound: boolean
}

export type Band = { top: number; height: number }

/** Where everything goes in a drawing of one width. */
export type Frame = {
  width: number
  height: number
  /** The names of the fields, left of the papers. A phone has no room. */
  gutter: number
  paper: { width: number; gap: number; pad: number }
  slot: { width: number; height: number; top: number }
  /** The field beside `other`, from the top of its band. */
  detail: { height: number; top: number }
  font: { name: number; print: number; code: number; type: number }
  print: {
    name: number
    rule: number
    order: number
    item: number
    quantity: number
    goods: number
    delivery: number
    totalRule: number
    total: number
    sum: number
    end: number
  }
  bands: { order: Band; unit: Band; total: Band }
  /** How tall the band of the unit is with a longer list, and with `other`. */
  unitHeights: { closed: number; longer: number; open: number }
  checks: { fits: number; faithful: number; label: number; radius: number }
  /** Where the buttons over the amounts end, clear of the code below. */
  spotEnd: number
}

/** A piece of code in a band. */
export type CodeLine = {
  id: string
  text: string
  x: number
  y: number
  anchor: 'start' | 'end'
  look: 'name' | 'type' | 'new'
}

export type BandView = Band & { id: string; lines: CodeLine[] }

export type SlotView = {
  id: string
  x: number
  y: number
  width: number
  height: number
  text: string
  verdict: Verdict
  /** The sign at its corner. What was read needs none. */
  badge: 'good' | 'bad' | null
  /** From the printed value to the record. None, when nothing is printed. */
  link: { x: number; from: number; to: number } | null
}

/** A text on a paper. The marked ones are where a value came from. */
export type PrintedLine = {
  id: string
  text: string
  x: number
  y: number
  anchor: 'start' | 'end'
  mark: 'none' | 'read' | 'forced'
  isStrong?: boolean
  /** The width to squeeze it into, when it would leave the paper. */
  squeeze?: number
}

export type PaperView = {
  id: string
  x: number
  width: number
  outline: string
  lines: PrintedLine[]
  rules: { id: string; y: number }[]
  /** The line left empty where the order number would be. */
  blank: { from: number; to: number; y: number } | null
  slots: SlotView[]
  sum: { text: string; isRight: boolean; x: number; y: number } | null
  fits: boolean
  isFaithful: boolean
}

export type Drawing = {
  frame: Frame
  papers: PaperView[]
  bands: BandView[]
  /** The amounts of each invoice, down to what the record keeps. */
  spots: Spot[]
}

/** How the last change gets to where it is. */
export type Moves = { hasMoved: boolean; transition: Transition }

export type PresenceControl = {
  label: string
  value: Presence
  onValueChange: (value: Presence) => void
}

export type UnitControl = {
  label: string
  other: boolean
  unclear: boolean
  onOtherChange: (isOn: boolean) => void
  onUnclearChange: (isOn: boolean) => void
}

/** A place in a drawing that answers the second step. In percent of it. */
export type Spot = {
  id: string
  left: number
  top: number
  width: number
  height: number
}

export type PicksView = {
  value: string | null
  /** The name of each invoice's button, by its id. */
  names: Record<string, string>
  onPick: (id: string) => void
}

export type SchemaFormView = {
  narrow: Drawing
  wide: Drawing
  description: string
  motion: Moves
  /** Ref for the controls. Each one says which changes it answers. */
  panel: RefObject<HTMLDivElement | null>
  controls: {
    order: PresenceControl
    unit: UnitControl
    total: PresenceControl
  }
  /** Buttons on the drawing for the second step, once the schema is right. */
  picks: PicksView | null
  /** What the reader did last and whether it was right. */
  did: Did
  answer: Answer | null
  goal: { reached: boolean; text: string }
  reading: string
  isAtStart: boolean
  onRestart: () => void
}
