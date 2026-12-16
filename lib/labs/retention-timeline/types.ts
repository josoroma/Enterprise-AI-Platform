import type { Transition } from 'motion/react'
import type { PointerEvent } from 'react'

import type { RetentionTimelineSpec } from '@/lib/labs/schema'
import type { LabGoalProps } from '@/lib/labs/types'

export type Stop = RetentionTimelineSpec['tracks'][number]['delete']['start']

export type Track = RetentionTimelineSpec['tracks'][number]

export type Place = RetentionTimelineSpec['places'][number]

export type Route = RetentionTimelineSpec['routes'][number]

export type Rule = RetentionTimelineSpec['rules'][number]

export type Event = 'archive' | 'delete'

export type Plan = {
  /** Days until each event, by `track.event`. */
  days: Record<string, Stop>
  isRecording: boolean
  place: string
  route: string
}

export type Test = Rule['test']

export type Dates = { archive?: readonly Stop[]; delete: readonly Stop[] }

/** The control the reader used: a date by its `track.event`, or the rest. */
export type Moved = string

export type RetentionState = {
  plan: Plan
  /**
   * The dates as the reader left them. One that gives way to the date being
   * moved goes back here when there is room again.
   */
  asked: Plan['days']
  /** The plan before the last change, to say what that change did. */
  before: Plan | null
  moved: Moved | null
  /** Once the reader has met all the rules, until they start over. */
  isDone: boolean
}

/** A rule with its number in the list and whether the plan meets it. */
export type JudgedRule = { rule: Rule; number: number; isMet: boolean }

/** Sizes of a timeline, in viewBox units. */
export type Frame = {
  width: number
  fontSize: number
  /** From a side to the day the data is born, and from the other to "never". */
  inset: number
  top: number
  /** A row for each rule about a date: above to archive, below to delete. */
  lane: { height: number; bar: number; puck: number; badge: number }
  band: { height: number; gap: number; glyphY: number; wordY: number }
  axis: { tick: number; numberY: number; unitY: number; height: number }
}

export type FrameName = 'narrow' | 'wide'

export type CellState = 'at-hand' | 'archived' | 'gone'

/** Where a rule wants the date, and where the reader's date is. */
export type Window = {
  id: string
  number: number
  y: number
  x: number
  width: number
  /** The rule sets no latest date, so the window has no right edge. */
  isOpenEnd: boolean
  badgeX: number
  puckX: number
  /** The date falls in the window. */
  isInside: boolean
  isMet: boolean
}

export type Word = { state: CellState; text: string; x: number }

export type TrackPicture = {
  frame: Frame
  height: number
  marks: { id: string; x: number; label: string; isSet: boolean }[]
  /** The unit of the marks above it: days, years. */
  units: { id: string; x: number; text: string }[]
  /** Between two units, where the scale jumps. */
  scaleX: number
  band: {
    y: number
    height: number
    start: number
    end: number
    /** Where the data goes to the archive, or the end if it never does. */
    archiveX: number
    deleteX: number
    isForever: boolean
    isArchived: boolean
    isRecorded: boolean
  }
  cells: { id: string; x: number; state: CellState }[]
  /** The names of the stretches with room for them. */
  words: Word[]
  /** A row for each rule about a date. */
  windows: Window[]
  /** The reader's dates, as lines across the rows of their rules. */
  lines: { event: Event; x: number; top: number; bottom: number }[]
}

/** How far from where the data is kept a model may work. */
export type Reach = 'place' | 'area' | 'world'

/**
 * A spot of the map: no one goes there, the model may work there, or it may
 * and that breaks the rule about the area.
 */
export type SpotState = 'idle' | 'used' | 'breaks'

export type MapPicture = {
  /** The name of what is outside the area, in lines. */
  world: string[]
  places: {
    id: string
    x: number
    y: number
    lines: string[]
    nameY: number
    isStored: boolean
    isInside: boolean
    state: SpotState
  }[]
  /** Regions with no name, so a route has where to go. */
  others: { id: string; x: number; y: number; state: SpotState }[]
  links: { id: string; d: string; state: SpotState }[]
  number: number | null
  isMet: boolean
}

export type RuleView = {
  id: string
  number: number
  text: string
  why: string
  isMet: boolean
}

export type DateView = {
  display: string
  /** Over the marks of the drawing: 0 is today. */
  value: number
  max: number
  onValueChange: (position: number) => void
}

/** What one item of a track looks like in its band. */
export type Glyph = 'sheet' | 'bubble'

export type TrackView = {
  id: string
  name: string
  glyph: Glyph
  rules: RuleView[]
  narrow: TrackPicture
  wide: TrackPicture
  description: string
  archive: DateView | null
  remove: DateView | null
  record: {
    label: string
    checked: boolean
    onCheckedChange: (checked: boolean) => void
  } | null
}

type Choice = {
  value: string
  options: { id: string; text: string }[]
  onValueChange: (id: string) => void
}

export type PlaceView = {
  rules: RuleView[]
  area: string
  picture: MapPicture
  description: string
  places: Choice
  routes: Choice
}

/** Everything the lab shows. The hook decides and the components draw. */
export type RetentionView = {
  /** Keeps the patterns of two labs on one page apart. */
  id: string
  tracks: TrackView[]
  place: PlaceView
  goal: Omit<LabGoalProps, 'locale'>
  reading: string
  isAtStart: boolean
  slide: Transition
  draw: Transition
  onDragStart: (event: PointerEvent) => void
  onDragEnd: () => void
  onRestart: () => void
}
