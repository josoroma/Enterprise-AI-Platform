import type { Choices } from '@/lib/labs/rules'
import type { RequestPathSpec } from '@/lib/labs/schema'

export type Station = RequestPathSpec['stations'][number]

export type Request = RequestPathSpec['requests'][number]

export type Outcome = Request['outcomes'][number]

export type Result = Outcome['result']

export type PathState = {
  choices: Choices
  /** The request in front of the reader. */
  picked: string
  /** Requests sent with the options the stations have now. */
  sent: readonly string[]
  /** Requests that got their best ending the way the challenge asks. */
  solved: readonly string[]
  /** The options of the first send, to know when a second one differs. */
  tried: Choices | null
  /** Something was sent with two settings, so what stayed the same shows. */
  hasCompared: boolean
  isRecording: boolean
  /** What the reader did last, which is what the reading talks about. */
  last: 'send' | 'pick' | 'record'
  /** Once met, the challenge stays met. */
  isMet: boolean
}

/** How the stretch of road at a station looks. */
export type Surface = 'plain' | 'open' | 'walled'

export type StationView = {
  id: string
  name: string
  kind: Station['kind']
  /** The chosen option in words, or that the station never changed. */
  label: string | null
  /** The name of the chosen model, short enough to go inside its block. */
  badge: string | null
  surface: Surface
  /** Pages a request picks up here, for a source. */
  pages: number
  /** A check that is in force: its bars are across the lanes. */
  isShut: boolean
  /** It has one state, and the reader already sent with two settings. */
  isSame: boolean
  control: {
    value: string
    options: { value: string; label: string }[]
  } | null
}

export type RequestView = {
  id: string
  number: number
  text: string
  isDone: boolean
  /** It ended, and as well as it can with any options. */
  isBest: boolean
  isPicked: boolean
  /** Where it stops, counted in stations from 0, the start. */
  end: number
  /** It stops in front of that station, and not in it. */
  isHeld: boolean
  /** The check it went through that changed its answer, counted the same way. */
  changedAt: number | null
  /** Null until it is sent with the options of now. */
  ending: Outcome | null
}

/** A request on the road. */
export type Token = {
  id: string
  number: number
  lane: number
  /** Where it is, in stations: 2.5 is halfway between the third and fourth. */
  at: number
  end: number
  isHeld: boolean
  changedAt: number | null
  isPicked: boolean
  isRunning: boolean
  /** How it ended, once it gets there. */
  result: Result | null
}

/**
 * What one check does in one lane. It stays half open, `narrowed`, where it
 * changed the answer that went through.
 */
export type LaneGate = 'shut' | 'lifted' | 'narrowed' | 'stopped'

export type Run = {
  ids: readonly string[]
  /** How far the requests have gone, in stations. */
  at: number
  /** What was already reached, so sending again does not take it away. */
  done: readonly string[]
  wasMet: boolean
}

export type Ending = {
  number: number
  result: Result
  verdict: string
  text: string
  hasPicture: boolean
}

export type Point = { x: number; y: number }

/** Along the road or across it. */
export type Span = readonly [from: number, size: number]

export type Box = Point & { width: number; height: number }

/** The notebook beside the model, when the path has one. */
export type Notebook = {
  name: string
  records: readonly number[]
  isRecording: boolean
}

/** Everything the drawing shows, in either of its two layouts. */
export type PathDrawing = {
  stations: readonly StationView[]
  tokens: readonly Token[]
  notebook: Notebook | null
  description: string
}

export type Line = { text: string; y: number }

/** A station in the wide drawing, with its stretch of road and its words. */
export type Stop = {
  station: StationView
  x: number
  from: number
  to: number
  names: Line[]
  labels: Line[]
}
