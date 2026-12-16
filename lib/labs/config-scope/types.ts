import type { ConfigScopeSpec } from '@/lib/labs/config-scope/schema'
import type { LabGoalProps } from '@/lib/labs/types'

export type ScopeCard = ConfigScopeSpec['cards'][number]
export type ScopePlace = ConfigScopeSpec['places'][number]
export type ScopeSession = ConfigScopeSpec['sessions'][number]

/** Where a card is written and, as a rule, the `paths` it has. */
export type Spot = { place: string; glob: string | null }

/**
 * A card in a session. `leaked`: a secret that git took there. `none`: it is
 * not there and nobody misses it.
 */
export type Arrival = 'right' | 'missing' | 'extra' | 'leaked' | 'none'

export type ScopeState = {
  /** The card the reader is placing. */
  card: string
  spots: Readonly<Record<string, Spot>>
  /** How many times a card has changed its place or its pattern. */
  moves: number
  /** The last card that moved. */
  moved: string | null
  /** Once met, the challenge stays met until the lab starts over. */
  met: boolean
  did: 'start' | 'pick' | 'move'
}

/** Sizes of the drawing, in viewBox units. */
export type Frame = {
  width: number
  /** The column of files, from the left edge. */
  files: number
  /** The column of sessions. On a phone it is below the files. */
  sessions: { x: number; width: number; height: number; gap: number }
  isStacked: boolean
  /** The lines that go down between both, one for each place. */
  lane: { x: number; gap: number }
  region: { head: number; foot: number; gap: number }
  row: { height: number; gap: number; indent: number; inset: number }
  /** A rule with its `paths`, under the name of the folder. */
  line: { port: number; first: number; step: number }
  sheet: { width: number; height: number; gap: number }
  fontSize: number
  nameSize: number
}

export type Point = { x: number; y: number }

type Box = Point & { width: number; height: number }

/** Files that go to the same people: a home folder, a repository. */
export type RegionKind = 'home' | 'repository' | 'machine'

export type Region = Box & { kind: RegionKind }

export type Row = Box & {
  id: string
  /** Where its line leaves. */
  port: Point
}

/** A card where it is written. */
export type Paper = Point & { id: string; number: number; isChosen: boolean }

/** What goes from a file to each session that loads it. */
export type Wire = {
  id: string
  branches: { id: string; path: string; end: Point; isChosen: boolean }[]
}

/** A card on its way to a session, after it moved. */
export type Pulse = { id: string; x: number[]; y: number[]; times: number[] }

export type Mark = Paper & { arrival: Arrival }

export type Seat = Box & {
  id: string
  marks: Mark[]
  /** Nothing is missing and nothing is left over. */
  isGood: boolean
  /** What its instructions take, as a bar. */
  bar: (Box & { id: string; isExtra: boolean })[]
}

/** The drawing at one size. */
export type Board = {
  frame: Frame
  height: number
  regions: Region[]
  /** Where the name of the sessions goes. */
  head: Point
  rows: Row[]
  papers: Paper[]
  wires: Wire[]
  pulses: Pulse[]
  seats: Seat[]
}

/** A name and, after it, what it means. */
export type Title = { name: string; note: string }

/** A line of a file, such as the `paths` of a rule. */
export type RowLine = { id: string; name: string; note: string | null }

export type RowView = {
  path: string
  /** For a reader who hears the drawing. */
  label: string
  lines: RowLine[]
  /** What goes in a folder, while it does not show its files. */
  hint: string | null
  /** It says a secret that git takes to everybody. */
  isLeaking: boolean
  isChosen: boolean
  onPress: () => void
}

export type SeatView = {
  name: string
  isCode: boolean
  note: string
  isNoteCode: boolean
}

export type ScopeWords = {
  regions: Record<RegionKind, Title>
  sessions: string
  rows: Record<string, RowView>
  seats: Record<string, SeatView>
}

export type Verdict = { isRight: boolean | null; lead: string; why: string }

export type ConfigScopeView = {
  cards: { id: string; text: string; isDone: boolean }[]
  card: string
  onCardChange: (id: string) => void
  boards: { tiny: Board; narrow: Board; wide: Board }
  words: ScopeWords
  description: string
  moves: number
  still: boolean
  legend: { arrival: Arrival; text: string }[]
  paths: {
    label: string
    value: string
    options: { value: string; label: string }[]
    onValueChange: (value: string) => void
  } | null
  verdict: Verdict
  goal: Pick<LabGoalProps, 'reached' | 'text' | 'hint'>
  isAtStart: boolean
  onRestart: () => void
}
