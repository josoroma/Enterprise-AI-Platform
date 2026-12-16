import type {
  CourseProgress,
  ExamAttempt,
  ExamRecord,
} from '@/lib/progress/schema'

export type Progress = { courses: Record<string, CourseProgress> }

export type LessonKey = { courseId: string; lessonId: string }

/** Before a practice exam, in it, or at the result of the last attempt. */
export type ExamStage = 'start' | 'run' | 'result'

/**
 * An attempt of a practice exam, by when it started. Numbers start again after
 * the reader erases the progress, and a page from before may still be around.
 */
export type AttemptKey = { courseId: string; started: number }

/** Which questions of a finished attempt are on the page. */
export type ReviewFilter = NonNullable<ExamAttempt['filter']>

/** What the reader chooses before an attempt. */
export type ExamSettings = Pick<ExamAttempt, 'clock' | 'feedback'>

export type GradeAttempt = (attempt: ExamAttempt) => Omit<ExamRecord, 'number'>

export type ProgressActions = {
  /** Saves where to continue the course. */
  visitLesson: (courseId: string, path: string) => void
  recordPractice: (key: LessonKey, questionId: string, right: boolean) => void
  recordCard: (key: LessonKey, cardId: string, known: boolean) => void
  recordQuiz: (key: LessonKey, score: number) => void
  /** Does nothing while an attempt is open, here or in another tab. */
  startExam: (key: AttemptKey, settings: ExamSettings) => void
  /** Does nothing once the attempt is finished or another one has started. */
  changeExam: (
    key: AttemptKey,
    change: (attempt: ExamAttempt) => ExamAttempt,
  ) => void
  /** Grades the answers saved by then, another tab's included. */
  finishExam: (key: AttemptKey, grade: GradeAttempt) => void
  /** Keeps the filter, so a reader who opens a lesson finds it on the way back. */
  filterExam: (key: AttemptKey, filter: ReviewFilter) => void
  resetCourse: (courseId: string) => void
}

export type ProgressStore = Progress & ProgressActions

/** Where progress is kept as text: localStorage, or a stand-in for it. */
export type TextStorage = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>
