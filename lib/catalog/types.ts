import type { Localized } from '@/lib/i18n/types'

/** A place in the course map, light enough to send to the browser. */
export type LessonRef = {
  courseId: string
  lessonId: string
  title: Localized
  path: string
  /** Set once the lesson is written. */
  minutes: number | null
}

export type ModuleRef = {
  moduleId: string
  title: Localized
  path: string
  /** Share of the exam, when the module covers a blueprint area. */
  weight: number | null
  lessons: LessonRef[]
}
