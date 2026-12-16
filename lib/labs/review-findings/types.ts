import type { ReviewFindingsSpec } from '@/lib/labs/review-findings/schema'

export type Category = ReviewFindingsSpec['categories'][number]
export type Kind = Category['findings'][number]['kind']

/** Today there is no time to rewrite an instruction. Later there is. */
export type Step = 'today' | 'later'

export type ReviewState = {
  step: Step
  /** Today: the general sentence, or `OFF`. */
  line: string
  /** Today: the categories turned off. */
  off: readonly string[]
  /** Later: the new instruction of the noisy category. */
  wording: string | null
  /** The steps solved at some point. They stay solved until starting over. */
  solved: readonly Step[]
}

/** `hidden` is what the review did not report. */
export type Status = 'read' | 'unread' | 'hidden'

export type Mark = {
  at: number
  category: string
  kind: Kind
  status: Status
  /** The false alarm at which the team stops. */
  isLast: boolean
}

export type Week = {
  marks: readonly Mark[]
  /** The place of the last finding the team reads, or null when it reads all. */
  stopAt: number | null
}

/** What the choices on screen do, and why. */
export type Verdict = { isRight: boolean; text: string }

export type LaneView = {
  id: string
  name: string
  marks: readonly Mark[]
  /** The places of the whole week, so every lane has the same scale. */
  places: number
  description: string
  isOn: boolean
  /** Whether the reader can turn it on and off. */
  hasSwitch: boolean
}

export type TileView = {
  id: string
  label: string
  value: string
  /** Only for a number with a right value. */
  isGood?: boolean
}

export type WeekView = {
  name: string
  tiles: readonly TileView[]
  days: readonly string[]
  lanes: readonly LaneView[]
  offWord: string
  /** How far the team gets, as a share of the week. */
  reach: number
  reachLabel: string
}
