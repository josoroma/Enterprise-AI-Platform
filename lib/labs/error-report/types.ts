import type { ErrorReportSpec } from '@/lib/labs/error-report/schema'

export type Move = ErrorReportSpec['moves'][number]
export type Field = ErrorReportSpec['fields'][number]
export type ReportCase = ErrorReportSpec['cases'][number]
export type End = ReportCase['ends'][string]

/** What the result of one case says. */
export type Sheet = {
  /** Marked as an error. */
  isFlagged: boolean
  /** The option of each field that says something. A text field has `ON`. */
  values: Record<string, string>
  /** The reader has changed it. */
  isTouched: boolean
}

export type ReportState = {
  caseId: string
  sheets: Record<string, Sheet>
  /** The cases solved, which stay so until the reader starts over. */
  solved: readonly string[]
}

/** How the receiver chose its road. */
export type Way =
  /** The result is not marked as an error, so it counts as good. */
  | 'unmarked'
  /** Every other road was closed. */
  | 'only'
  /** More than one was open, and the details named this one. */
  | 'told'
  /** More than one was open, and it did what it always does. */
  | 'habit'

/** `half`: the right road, but by luck or without knowing what to do on it. */
export type Tone = 'good' | 'half' | 'bad'

export type Run = {
  /** The field that closed each road, the flag included. */
  closed: Record<string, string>
  open: readonly string[]
  move: string
  way: Way
  /** The flag does not say what happened. */
  isFlagWrong: boolean
  /** The choice fields that say something that did not happen. */
  lies: readonly string[]
  /** The fields an error does not have yet. */
  missing: readonly string[]
  /** The first field that closed the right road. */
  blocker: string | null
  hasDetail: boolean
  tone: Tone
  end: End
}

export type Point = readonly [x: number, y: number]

/** The sizes of one drawing of the roads, in viewBox units. */
export type Frame = {
  width: number
  /** From the edge to the first road, and from each road to the next. */
  top: number
  gap: number
  /** The receiver, halfway down. `nameY` is from its center. */
  agent: { x: number; size: number; nameY: number }
  /** Where the result comes in: from below on a phone, or from the left. */
  entry: 'bottom' | 'left'
  /** How far the roads go together before they part, to clear the name. */
  lead: number
  /** Where a road becomes straight, and where its barrier is. */
  bend: number
  barrier: number
  node: { x: number; radius: number }
  textX: number
  /** How wide a road is. */
  road: number
  fontSize: number
  noteSize: number
}

/** Where the result is on its way, and the way behind it. */
export type Trip = {
  place: Point
  trail: readonly Point[]
  /** How many times it has reached the end of its road. */
  arrivals: number
}

export type RoadView = {
  id: string
  icon: Move['icon']
  label: string
  /** The field that closed it. */
  closedBy: string | null
  isTaken: boolean
  /** How many times the receiver goes, when going does not help. */
  tries: number
}

export type RoadsView = {
  roads: readonly RoadView[]
  /** The place of the road the receiver takes. */
  taken: number
  laps: number
  tone: Tone
  /** The share of the trip done, or null once it has arrived. */
  at: number | null
  name: string
  closedWord: string
  description: string
}

/**
 * Whether what a field says is what happened. Null until the reader writes.
 * Something false says so on screen, and what is true only has a check.
 */
export type MarkView = { isTrue: boolean; text: string } | null

export type FieldView = {
  id: string
  name: string
  kind: Field['kind']
  /** The option it has, or `OFF`. */
  value: string
  options: { value: string; label: string }[]
  /** What it does not answer yet. */
  asks: string
  /** What it says: what the value means, or the text. */
  says: string | null
  without: string | null
  mark: MarkView
}

export type SheetView = {
  kind: string
  sender: string
  flag: { label: string; isOn: boolean; says: string; mark: MarkView }
  fields: readonly FieldView[]
  /** The whole result when it is not an error. */
  plain: string | null
}

export type EndView = {
  tone: Tone
  verdict: string
  why: string
  reader: string
  says: string
  isArrived: boolean
}
