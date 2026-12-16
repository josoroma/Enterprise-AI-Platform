import type { DriftMonitorSpec } from '@/lib/labs/schema'

export type Change = Omit<DriftMonitorSpec['change'], 'label'>

/**
 * `never`, every so many weeks, or after a week with fewer good forecasts than
 * the alert asks for.
 */
export type Policy =
  | { kind: 'never' }
  | { kind: 'every'; weeks: number }
  | { kind: 'alert'; level: number }

/** What each place needed on each day. */
export type Week = number[][]

/** A week as it was, beside what the model expected in each place. */
export type WeekCheck = { expected: number[]; days: Week; good: number }

export type Season = {
  good: number[]
  retrained: number[]
  total: number
  /** From week 0, the last one the model learned from, to the end. */
  weeks: WeekCheck[]
}

/** The season with no retraining, and the total the challenge asks for. */
export type Reference = { idle: Season; goal: number }

export type DriftState = {
  kind: Policy['kind']
  /** Both choices are kept, so going back to one finds it as it was. */
  weeksApart: number
  level: number
  /** The weeks shown, from 0. */
  week: number
  /** The policies seen to the end, the latest one last. */
  played: Policy[]
  /** The first one that met the challenge. */
  met: Policy | null
}

export type Point = { x: number; y: number }

/** Sizes of one layout, in units of its `viewBox`. */
export type Frame = {
  width: number
  height: number
  /** Baselines of the two rows of text above the plot. */
  titleY: number
  changeY: number
  /** `left` is week 0 and `weekWidth` is one week. */
  plot: { left: number; top: number; bottom: number; weekWidth: number }
  /** Its name goes `wordY` under its center, with room for the focus ring. */
  grip: { x: number; radius: number; wordY: number }
  ticks: { every: number; y: number }
  tab: { width: number; top: number; textY: number }
  /** The box that opens one week. */
  box: { top: number; bottom: number; radius: number; titleY: number }
  places: { left: number; right: number; top: number; bottom: number }
  band: { width: number }
  dots: { gap: number; radius: number }
}

export type FrameName = 'narrow' | 'wide'

export type PlacedDay = Point & { isGood: boolean }

export type PlacedPlace = {
  id: number
  band: { x: number; y: number; width: number; height: number }
  days: PlacedDay[]
}

export type PlacedFlag = {
  week: number
  x: number
  /** A date on the calendar that has not come yet. */
  isPlanned: boolean
}

/** Where everything goes for one moment of one season. */
export type DriftPicture = {
  frame: Frame
  line: string
  tip: Point
  /** The season with no retraining, when the line is another one. */
  idleLine: string | null
  /** Where its name ends, once the two lines part. */
  idleName: Point | null
  /** Between both lines, where retraining is ahead. */
  gain: string | null
  change: { x: number; width: number; labelX: number }
  alert: { y: number; level: number } | null
  flags: PlacedFlag[]
  ticks: { week: number; x: number }[]
  tabX: number
  places: PlacedPlace[]
  week: number
}

export type DriftCaptions = {
  title: string
  total: string
  change: string
  idle: string
  alert: string
  week: string
  /** What a higher dot means in the box. */
  demand: string
}

export type DriftTotal = {
  id: string
  label: string
  retrainings: string
  total: string
  meetsGoal: boolean
}
