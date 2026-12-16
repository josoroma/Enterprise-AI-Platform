import {
  EMPTY_EXAM,
  EMPTY_LESSON,
  EXAM_HISTORY_LENGTH,
  QUIZ_PASS_SCORE,
} from '@/lib/progress/constants'
import {
  CourseProgressSchema,
  ExamAttemptSchema,
  ExamRecordSchema,
  LessonProgressSchema,
} from '@/lib/progress/schema'
import type {
  ExamAttempt,
  ExamProgress,
  ExamRecord,
  LessonProgress,
} from '@/lib/progress/schema'
import type {
  ExamSettings,
  ExamStage,
  GradeAttempt,
  LessonKey,
  Progress,
  ReviewFilter,
} from '@/lib/progress/types'

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value)

const CourseFieldsSchema = CourseProgressSchema.omit({
  lessons: true,
  exam: true,
})

/** A damaged attempt does not cost the reader the history, or the reverse. */
const readExam = (saved: unknown): ExamProgress | undefined => {
  if (!isRecord(saved)) return undefined
  const attempt = ExamAttemptSchema.safeParse(saved.attempt)
  const history = Array.isArray(saved.history) ? saved.history : []
  return {
    ...(attempt.success ? { attempt: attempt.data } : {}),
    history: history.flatMap((record) => {
      const parsed = ExamRecordSchema.safeParse(record)
      return parsed.success ? [parsed.data] : []
    }),
  }
}

/**
 * Reads saved progress lesson by lesson, so one damaged entry does not cost the
 * reader the rest.
 */
export const readProgress = (saved: unknown): Progress => {
  const courses =
    isRecord(saved) && isRecord(saved.courses) ? saved.courses : {}
  return {
    courses: Object.fromEntries(
      Object.entries(courses).flatMap(([courseId, course]) => {
        if (!isRecord(course)) return []
        const lessons = isRecord(course.lessons) ? course.lessons : {}
        const exam = readExam(course.exam)
        const entry = {
          ...CourseFieldsSchema.safeParse(course).data,
          ...(exam ? { exam } : {}),
          lessons: Object.fromEntries(
            Object.entries(lessons).flatMap(([lessonId, lesson]) => {
              const parsed = LessonProgressSchema.safeParse(lesson)
              return parsed.success ? [[lessonId, parsed.data]] : []
            }),
          ),
        }
        return [[courseId, entry]]
      }),
    ),
  }
}

/**
 * Brings data saved by another version to the current shape, one step per
 * version. Version 2 added `exam` to a course and version 3 added `feedback` to
 * an attempt. The schema fills in what older data lacks, so no step moves data.
 */
export const migrateProgress = (saved: unknown, version: number): Progress => {
  void version
  return readProgress(saved)
}

/** Progress as it was saved. Text that cannot be read counts as none. */
export const parseProgress = (text: string | null): Progress => {
  try {
    const saved: unknown = JSON.parse(text ?? 'null')
    return isRecord(saved)
      ? migrateProgress(saved.state, Number(saved.version) || 0)
      : readProgress(null)
  } catch {
    return readProgress(null)
  }
}

export const lessonProgress = (
  progress: Progress,
  { courseId, lessonId }: LessonKey,
): LessonProgress =>
  progress.courses[courseId]?.lessons[lessonId] ?? EMPTY_LESSON

/** A copy of the progress with one lesson changed. */
export const updateLesson = (
  progress: Progress,
  { courseId, lessonId }: LessonKey,
  change: (lesson: LessonProgress) => LessonProgress,
): Progress => {
  const course = progress.courses[courseId] ?? { lessons: {} }
  return {
    courses: {
      ...progress.courses,
      [courseId]: {
        ...course,
        lessons: {
          ...course.lessons,
          [lessonId]: change(course.lessons[lessonId] ?? EMPTY_LESSON),
        },
      },
    },
  }
}

/** Whether a quiz score, from 0 to 1, is enough to finish the lesson. */
export const isQuizPassed = (score: number): boolean => score >= QUIZ_PASS_SCORE

export const isLessonDone = (lesson: LessonProgress): boolean =>
  isQuizPassed(lesson.quiz?.best ?? 0)

/** How many of these lessons are done. */
export const countDone = (
  progress: Progress,
  courseId: string,
  lessonIds: string[],
): number =>
  lessonIds.filter((lessonId) =>
    isLessonDone(lessonProgress(progress, { courseId, lessonId })),
  ).length

export const examProgress = (
  progress: Progress,
  courseId: string,
): ExamProgress => progress.courses[courseId]?.exam ?? EMPTY_EXAM

export const examStage = (attempt: ExamAttempt | undefined): ExamStage => {
  if (!attempt) return 'start'
  return attempt.finished ? 'result' : 'run'
}

/** A copy of the progress with the practice exam of one course changed. */
export const updateExam = (
  progress: Progress,
  courseId: string,
  change: (exam: ExamProgress) => ExamProgress,
): Progress => {
  const exam = examProgress(progress, courseId)
  const changed = change(exam)
  if (changed === exam) return progress
  const course = progress.courses[courseId] ?? { lessons: {} }
  return {
    courses: { ...progress.courses, [courseId]: { ...course, exam: changed } },
  }
}

/** A clean attempt, numbered after every one this device remembers. */
export const startAttempt = (
  exam: ExamProgress,
  started: number,
  settings: ExamSettings,
): ExamProgress => {
  // A tab that missed the start in another one must not erase those answers.
  if (examStage(exam.attempt) === 'run') return exam
  const numbers = [exam.attempt, ...exam.history].map(
    (item) => item?.number ?? 0,
  )
  return {
    ...exam,
    attempt: {
      number: Math.max(...numbers) + 1,
      started,
      finished: false,
      ...settings,
      answers: {},
      flagged: [],
      seconds: 0,
    },
  }
}

/**
 * Changes the attempt that started then while it is open. A tab that still
 * shows an older one changes nothing, and time used never goes back.
 */
export const changeAttempt = (
  exam: ExamProgress,
  started: number,
  change: (attempt: ExamAttempt) => ExamAttempt,
): ExamProgress => {
  const { attempt } = exam
  if (!attempt || attempt.finished || attempt.started !== started) return exam
  const changed = change(attempt)
  return {
    ...exam,
    attempt: {
      ...changed,
      seconds: Math.max(attempt.seconds, changed.seconds),
    },
  }
}

/** Changes what the result of the attempt that started then shows. */
export const filterAttempt = (
  exam: ExamProgress,
  started: number,
  filter: ReviewFilter,
): ExamProgress => {
  const { attempt } = exam
  if (!attempt?.finished || attempt.started !== started) return exam
  return { ...exam, attempt: { ...attempt, filter } }
}

/** The share of right answers, from 0 to 1. */
export const share = ({
  right,
  total,
}: {
  right: number
  total: number
}): number => right / total

/** The highest share of right answers. Between equals, the first to get it. */
export const bestAttempt = (history: ExamRecord[]): ExamRecord | null =>
  history.reduce<ExamRecord | null>(
    (best, record) => (best && share(best) >= share(record) ? best : record),
    null,
  )

/** The latest attempts, and the best one however old it is. */
const shortHistory = (history: ExamRecord[]): ExamRecord[] => {
  const best = bestAttempt(history)
  const recent = history.slice(-EXAM_HISTORY_LENGTH)
  return best === null || recent.includes(best)
    ? recent
    : [best, ...recent.slice(1)]
}

/** Closes the attempt and adds its result to the history, once. */
export const finishAttempt = (
  exam: ExamProgress,
  started: number,
  grade: GradeAttempt,
): ExamProgress => {
  const closed = changeAttempt(exam, started, (attempt) => ({
    ...attempt,
    finished: true,
  }))
  if (closed === exam || !closed.attempt) return exam
  const { number } = closed.attempt
  const record = { ...grade(closed.attempt), number }
  return { ...closed, history: shortHistory([...exam.history, record]) }
}
