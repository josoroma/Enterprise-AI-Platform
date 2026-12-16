import type { ReactNode } from 'react'

import type { Locale } from '@/lib/i18n/types'
import type { LabSpec } from '@/lib/labs/schema'

export type LabId = LabSpec['id']

export type LabSpecOf<Id extends LabId> = Extract<LabSpec, { id: Id }>

export type LabProps<Id extends LabId> = {
  spec: LabSpecOf<Id>
  locale: Locale
}

/** The parts every lab shares. See `.claude/rules/labs.md`. */
export type LabFrameProps = {
  locale: Locale
  title: string
  /** One sentence: what to do. */
  task: string
  /**
   * The case, its question and the buttons that answer it. They go above the
   * drawing, so a phone shows the answer and what it changes together.
   */
  question?: ReactNode
  /** The drawing. */
  children: ReactNode
  controls?: ReactNode
  /** What the reader is seeing now. Announced when it changes. */
  reading: ReactNode
  /** What was simplified, when the lab shows no real service output. */
  simulated?: string
}

/** A task with a clear end, for the controls of a lab. */
export type LabGoalProps = {
  locale: Locale
  reached: boolean
  /** What to find and, once it is found, why that counts. Announced. */
  text: string
  /** Shown until the goal is reached. It is not announced. */
  hint?: string
  /**
   * For a goal that is a place on a slider: gives the current place as the
   * answer. What was wrong with it goes in the lab's reading.
   */
  onGuess?: () => void
}

export type FigureFrameProps = {
  locale: Locale
  caption: string
  children: ReactNode
  playback: FigurePlayback
}

export type FigurePlayback = {
  /** Ref for the frame, so the figure only runs while it is on screen. */
  attach: (frame: HTMLElement | null) => void
  /** Running now: on screen, not paused, and motion allowed. */
  playing: boolean
  /** The reader pressed pause. */
  paused: boolean
  /** The reader asked for less motion, so there is nothing to pause. */
  still: boolean
  onToggle: () => void
}
