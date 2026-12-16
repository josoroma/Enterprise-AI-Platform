import type { FRAMES, REQUEST_FRAMES } from '@/lib/labs/cost-meter/constants'
import type { CostMeterSpec } from '@/lib/labs/schema'

/** The tokens of one request, and whether its repeated part is cached. */
export type Lengths = Pick<
  CostMeterSpec['jobs'][number],
  'repeated' | 'fresh' | 'answer'
> & { isCached: boolean }

/** One request with the controls as they are, and without the cache. */
export type RequestPrice = { now: number; full: number }

/** Dollars for a million tokens. */
export type TokenPrice = NonNullable<CostMeterSpec['tokens']>['price']

export type Plan = CostMeterSpec['plans'][number]

export type Job = CostMeterSpec['jobs'][number]

/** A plan with the letter and the dashes that stand for it in the drawing. */
export type Way = Plan & {
  letter: string
  dash: string
  /** It answers later and somebody is waiting, so it is not in the running. */
  isLate: boolean
}

export type MeterState = {
  jobId: string
  /** The place of the volume slider, from 0. */
  place: number
  months: number
  fresh: number
  answer: number
  isCached: boolean
  /** What the reader changed last, which the reading explains. */
  moved: 'job' | 'volume' | 'months' | 'length' | 'cache'
  /** The reader answered with this volume, and it was not the one. */
  isWrong: boolean
  isFound: boolean
}

/**
 * Where the drawing is. Every part is a number, so it can be halfway between
 * two states: `cache` goes from 0 to 1.
 */
export type Pose = {
  requests: number
  months: number
  repeated: number
  fresh: number
  answer: number
  cache: number
}

/** What a plan costs: a start, and a price for each request. */
export type CostLine = { id: string; start: number; slope: number }

/** The volumes where one plan is the cheapest. */
export type Reign = { id: string; from: number; to: number }

export type Offer = { way: Way; cost: number }

/** What every way of paying costs with the controls as they are. */
export type Comparison = {
  job: Job
  requests: number
  request: RequestPrice
  /** The plans in the running, from the cheapest to the most expensive. */
  offers: Offer[]
  late: Offer[]
  /** More than one in a tie, and the last of them wins from there on. */
  cheapest: Way[]
  goal: Way
  /** The first volume where the goal's plan wins, if there is one. */
  win: number | undefined
  isGoalCheapest: boolean
}

export type Frame = (typeof FRAMES)[keyof typeof FRAMES]
export type RequestFrame = (typeof REQUEST_FRAMES)[keyof typeof REQUEST_FRAMES]

export type Point = { x: number; y: number }

export type LineView = {
  id: string
  letter: string
  dash: string
  isLate: boolean
  isCheapest: boolean
  points: string
  badge: Point
  /** On the line of a plan that answers too late. */
  clock: Point | null
  /** Where it meets the volume line, unless that is above the drawing. */
  dot: Point | null
}

export type ReignView = {
  id: string
  x: number
  width: number
  letter: string | null
  name: string | null
  /** The name fits, but not with the larger text of the narrowest phones. */
  isTight: boolean
  isHere: boolean
}

export type ChartPicture = {
  frame: Frame
  lines: LineView[]
  /** The lowest line, whichever plan it belongs to, and what is under it. */
  floor: string
  ground: string
  crossings: Point[]
  reigns: ReignView[]
  cursor: { x: number; y: number; volumeX: number; costY: number }
  xTicks: { x: number; value: number }[]
  yTicks: { y: number; value: number }[]
}

/** The words and numbers of the chart. They do not move with the lines. */
export type ChartCaptions = {
  costs: string
  volume: string
  wins: string
  /** The reader's volume, and what the cheapest plan costs there. */
  here: string
  cost: string
}

export type PartId = 'repeated' | 'fresh' | 'answer'

export type PartView = {
  id: PartId
  x: number
  width: number
  height: number
  /** How tall it would be without the cache. */
  fullHeight: number | null
  /** From the middle of the block to its words. */
  leader: string | null
  labelX: number
}

export type RequestPicture = { frame: RequestFrame; parts: PartView[] }

export type PartText = {
  id: PartId
  name: string
  tokens: string
  money: string
  /** The money without its unit, for the narrowest phones. */
  amount: string
}

export type OrderRow = {
  id: string
  letter: string
  dash: string
  name: string
  note: string
  cost: string
  /** Why it is first, or why it is not in the running. */
  tag: string | null
  isCheapest: boolean
  isLate: boolean
}
