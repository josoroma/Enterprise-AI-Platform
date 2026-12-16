import type { ReactNode } from 'react'

import type { Source } from '@/lib/content/schema'
import type { Locale } from '@/lib/i18n/types'
import type { ShownQuestion } from '@/lib/questions/types'

/** A question in one language, with the area and the lesson it belongs to. */
export type ExamItem = ShownQuestion & {
  areaId: string
  lessonId: string
  scenarioId?: string
}

/** A situation that several questions share. */
export type ExamScenario = { id: string; title: string; text: string }

export type ExamArea = {
  id: string
  title: string
  /** Share of the exam, from 0 to 1. */
  weight: number
  /** How many questions of an attempt are about it. */
  total: number
}

export type ExamLesson = {
  id: string
  title: string
  /** Null while the lesson is planned and has no page. */
  path: string | null
}

/** All that the page of an exam sends to the browser, in one language. */
export type ExamPaper = {
  courseId: string
  minutes: number
  /** How many questions an attempt has. */
  length: number
  /** In the blueprint's order. */
  areas: ExamArea[]
  /** The lessons its questions come from, in teaching order. */
  lessons: ExamLesson[]
  /** What its explanations cite. */
  sources: Source[]
  scenarios: ExamScenario[]
  /** All there are. `attemptOrder` gives the ones of an attempt. */
  questions: ExamItem[]
}

export type ExamProps = {
  paper: ExamPaper
  /** What to know before starting, and the questions of each area. */
  rules: ReactNode
  areas: ReactNode
  locale: Locale
}

/**
 * `unfinished`: the number of options chosen is not the one it asks for. An
 * answer is `right` or `wrong` in an attempt that explains each one at once,
 * and only `answered` in one that waits for the end.
 */
export type ItemState = 'right' | 'wrong' | 'answered' | 'unfinished' | 'empty'

/** A question on the map of the exam. */
export type MapItem = {
  id: string
  number: number
  state: ItemState
  flagged: boolean
}

export type AreaGrade = ExamArea & {
  right: number
  /** No other area has a lower share of right answers. */
  lowest: boolean
  /** The lessons of the questions missed, the one with most of them first. */
  review: { lesson: ExamLesson; missed: number }[]
}

export type ExamGrade = {
  right: number
  total: number
  /** Share of right answers, from 0 to 1. */
  score: number
  areas: AreaGrade[]
}

/** Why the question about submitting is open. */
export type SubmitReason = 'asked' | 'time-up'

/** Time used. `since` is when it was last read, or null while it is stopped. */
export type Clock = { ms: number; since: number | null }
