import type { ModuleRef } from '@/lib/catalog/types'
import type { Blueprint } from '@/lib/content/schema'
import type { Localized } from '@/lib/i18n/types'

/** A part of the bar on the course map. */
export type MapArea = {
  id: string
  title: Localized
  weight: number
  /** Numbers of the modules that cover it, as the map shows them. */
  modules: number[]
}

export type MapModule = ModuleRef & {
  number: number
  summary: Localized
  /** Which column of the bar sits above it, from 1. */
  column: number | null
}

export type CourseMap = { areas: MapArea[]; modules: MapModule[] }

export type LessonCounts = { modules: number; ready: number; planned: number }

/** A lesson the reader can open, light enough to send to the browser. */
export type OpenLesson = { path: string; title: string }

export type ResumePoint = OpenLesson & { started: boolean }

/** A noun that changes with its number. */
export type CountForms = { one: Localized; other: Localized }

export type BlueprintTask = Blueprint['areas'][number]['tasks'][number]
