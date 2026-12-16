import type { Transition } from 'motion/react'

import type { Point } from '@/lib/labs/learning'
import type { CurveFitterSpec } from '@/lib/labs/schema'
import type { LabGoalProps } from '@/lib/labs/types'

export type Axis = CurveFitterSpec['axes']['x']

export type Curve = (x: number) => number

export type Miss = { known: number; fresh: number }

export type Verdict = 'too-simple' | 'best' | 'follows-noise' | 'memorized'

export type FitState = {
  /** From 1, a straight line, to 9. */
  complexity: number
  /** The complexities the curve has had, for the error chart. */
  tried: readonly number[]
  showsFresh: boolean
  /** The complexity given as the answer. Moving the slider takes it back. */
  guess: number | null
  solved: boolean
}

/** A drawing and the box inside it where the data goes. */
export type Frame = {
  width: number
  height: number
  fontSize: number
  box: { left: number; top: number; width: number; height: number }
}

/** A number on an axis and how far along the box it goes. */
export type Tick = { at: number; label: string }

/** A point in the box and the height of the curve above or below it. */
export type Mark = Point & {
  onCurve: number
  /** The side of the box the curve has left there, if it has. */
  exit: 'top' | 'bottom' | null
}

export type PlotDrawing = {
  frame: Frame
  xTicks: Tick[]
  yTicks: Tick[]
  curve: string
  known: Mark[]
  /** Empty until the reader shows them. */
  fresh: Mark[]
}

/** The errors of one set of points, where each complexity left them. */
export type Trail = {
  now: Point
  past: (Point & { complexity: number })[]
  /** Between neighbors that were both tried. */
  links: { complexity: number; from: Point; to: Point }[]
}

export type ErrorDrawing = {
  frame: Frame
  columns: { complexity: number; x: number; isNow: boolean }[]
  known: Trail
  fresh: Trail | null
}

/** One picture, laid out for a phone and for a wide column. */
export type PictureProps<Drawing> = {
  narrow: Drawing
  wide: Drawing
  description: string
  transition: Transition
}

export type CurveFitterStat = {
  id: 'known' | 'fresh'
  name: string
  /** Null while the reader has not asked for it. */
  value: string | null
}

/** Everything the lab shows. The hook decides and the components draw. */
export type CurveFitterView = {
  task: string
  plot: PictureProps<PlotDrawing> & {
    xLabel: string
    yLabel: string
    /** How the fresh points appear. */
    arrival: Transition
  }
  errors: PictureProps<ErrorDrawing>
  stats: { title: string; items: CurveFitterStat[] }
  slider: {
    value: number
    display: string
    onValueChange: (complexity: number) => void
  }
  reveal: { label: string; isDone: boolean; onReveal: () => void }
  goal: Omit<LabGoalProps, 'locale'>
  reading: string
}
