import type { ExamProgress, LessonProgress } from '@/lib/progress/schema'

export const PROGRESS_KEY = 'enterprise-ai-platform:progress'

/** Raise this when the saved shape changes, and teach `migrateProgress` how. */
export const PROGRESS_VERSION = 2

/** This course's own bar for marking a lesson done. It is not the exam's. */
export const QUIZ_PASS_SCORE = 0.8

export const EMPTY_LESSON: LessonProgress = { practice: {}, cards: {} }

export const EMPTY_EXAM: ExamProgress = { history: [] }

/** How many finished attempts are kept, the best one always among them. */
export const EXAM_HISTORY_LENGTH = 6
