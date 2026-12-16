import { moduleRefs } from '@/lib/catalog/utils'
import type { Course, Exam, Source } from '@/lib/content/schema'
import { plainText, sourcesIn } from '@/lib/content/utils'
import {
  EXAM_TEXT,
  ITEM_STATE_TEXT,
  LONGEST_TICK_MS,
  TIME_MARKS,
} from '@/lib/exam/constants'
import type {
  AreaGrade,
  Clock,
  ExamGrade,
  ExamItem,
  ExamPaper,
  ItemState,
  MapItem,
} from '@/lib/exam/types'
import { formatTime } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { fillText, localePath } from '@/lib/i18n/utils'
import type { ExamAttempt, ExamRecord } from '@/lib/progress/schema'
import type { ReviewFilter } from '@/lib/progress/types'
import { share } from '@/lib/progress/utils'
import type { AnswerKey, Answers, ShownQuestion } from '@/lib/questions/types'
import {
  isComplete,
  isRight,
  shownQuestion,
  shuffledOptions,
} from '@/lib/questions/utils'
import { seededShuffle } from '@/lib/random/utils'

/**
 * An exam in one language, with its questions tied to areas and lessons. The
 * other language stays on the server, and so does what no question names.
 */
export const examPaper = (
  course: Course,
  exam: Exam,
  locale: Locale,
): ExamPaper => {
  const areas = course.blueprint?.areas ?? []
  const questions = exam.questions.map((question) => ({
    ...shownQuestion(question, locale),
    areaId:
      areas.find((area) => area.tasks.some(({ id }) => id === question.task))
        ?.id ?? '',
    lessonId: question.lesson,
  }))
  const lessonIds = new Set(questions.map((question) => question.lessonId))
  return {
    courseId: course.id,
    minutes: exam.minutes,
    areas: areas.map(({ id, title, weight }) => ({
      id,
      title: title[locale],
      weight: weight / 100,
      total: questions.filter((question) => question.areaId === id).length,
    })),
    lessons: moduleRefs(course)
      .flatMap((unit) => unit.lessons)
      .filter((lesson) => lessonIds.has(lesson.lessonId))
      .map((lesson) => ({
        id: lesson.lessonId,
        title: plainText(lesson.title[locale]),
        path: lesson.minutes === null ? null : localePath(lesson.path, locale),
      })),
    sources: questionSources(questions, course.sources),
    questions,
  }
}

/**
 * The questions of one attempt, areas mixed. The order changes with the number
 * of the attempt and is the same every time that attempt is opened.
 */
export const attemptOrder = (
  { courseId, questions }: Pick<ExamPaper, 'courseId' | 'questions'>,
  number: number,
): ExamItem[] => seededShuffle(questions, `${courseId}-exam-${number}`)

/** The sources cited in the explanations, as the reader comes across them. */
export const questionSources = (
  questions: ShownQuestion[],
  sources: Source[],
): Source[] =>
  sourcesIn(
    questions.flatMap((question) =>
      shuffledOptions(question).map((option) => option.why),
    ),
    sources,
  )

/**
 * The answers without the options that have left the exam since they were
 * saved. The page cannot show those, so they do not count as chosen.
 */
export const knownAnswers = (
  questions: AnswerKey[],
  answers: Answers,
): Answers =>
  Object.fromEntries(
    questions.map(({ id, options }) => [
      id,
      (answers[id] ?? []).filter((chosen) =>
        options.some((option) => option.id === chosen),
      ),
    ]),
  )

export const itemState = (
  question: ShownQuestion,
  chosen: string[] = [],
): ItemState => {
  if (chosen.length === 0) return 'empty'
  return isComplete(question, chosen) ? 'answered' : 'unfinished'
}

/** What the map of the exam shows of each question. */
export const mapItems = (
  questions: ExamItem[],
  { answers, flagged }: Pick<ExamAttempt, 'answers' | 'flagged'>,
): MapItem[] =>
  questions.map((question, index) => ({
    id: question.id,
    number: index + 1,
    state: itemState(question, answers[question.id]),
    flagged: flagged.includes(question.id),
  }))

/** "Question 12, answered, marked for review". */
export const itemName = (item: MapItem, locale: Locale): string =>
  [
    fillText(EXAM_TEXT.mapItem[locale], { number: item.number }),
    ITEM_STATE_TEXT[item.state][locale],
    ...(item.flagged ? [EXAM_TEXT.flagged[locale]] : []),
  ].join(', ')

export const mapCounts = (
  items: MapItem[],
): Record<ItemState | 'flagged', number> => {
  const count = (state: ItemState) =>
    items.filter((item) => item.state === state).length
  return {
    answered: count('answered'),
    unfinished: count('unfinished'),
    empty: count('empty'),
    flagged: items.filter((item) => item.flagged).length,
  }
}

/** Marks the areas with the lowest share, unless every area has the same. */
const markLowest = (areas: Omit<AreaGrade, 'lowest'>[]): AreaGrade[] => {
  const shares = areas.map(share)
  const lowest = Math.min(...shares)
  const stands = shares.some((value) => value > lowest)
  return areas.map((area) => ({
    ...area,
    lowest: stands && share(area) === lowest,
  }))
}

/** The result, overall and by area in the blueprint's order. */
export const gradeExam = (paper: ExamPaper, answers: Answers): ExamGrade => {
  const isMissed = (question: ExamItem) =>
    !isRight(question, answers[question.id] ?? [])
  const { questions } = paper
  const right = questions.filter((question) => !isMissed(question)).length
  const areas = paper.areas
    .filter((area) => area.total > 0)
    .map((area) => {
      const missed = questions.filter(
        (question) => question.areaId === area.id && isMissed(question),
      )
      return {
        ...area,
        right: area.total - missed.length,
        review: paper.lessons
          .map((lesson) => ({
            lesson,
            missed: missed.filter(({ lessonId }) => lessonId === lesson.id)
              .length,
          }))
          .filter((item) => item.missed > 0)
          .toSorted((a, b) => b.missed - a.missed),
      }
    })
  return {
    right,
    total: questions.length,
    score: questions.length === 0 ? 0 : right / questions.length,
    areas: markLowest(areas),
  }
}

/**
 * A grade with the score saved when the attempt was submitted. The exam may
 * have changed since, and the list of attempts shows that same score.
 */
export const recordedGrade = (
  grade: ExamGrade,
  record: ExamRecord | undefined,
): ExamGrade =>
  record
    ? {
        right: record.right,
        total: record.total,
        score: share(record),
        areas: markLowest(
          grade.areas.map((area) => ({ ...area, ...record.areas[area.id] })),
        ),
      }
    : grade

/** What the history keeps of a grade. */
export const examRecord = (
  grade: ExamGrade,
  day: string,
): Omit<ExamRecord, 'number'> => ({
  day,
  right: grade.right,
  total: grade.total,
  areas: Object.fromEntries(
    grade.areas.map(({ id, right, total }) => [id, { right, total }]),
  ),
})

/** The attempt before this one, when the device still remembers it. */
export const previousAttempt = (
  history: ExamRecord[],
  number: number,
): ExamRecord | null =>
  history.findLast((record) => record.number < number) ?? null

export const isShown = (
  question: ExamItem,
  filter: ReviewFilter,
  { answers, flagged }: Pick<ExamAttempt, 'answers' | 'flagged'>,
): boolean => {
  if (filter === 'missed') return !isRight(question, answers[question.id] ?? [])
  return filter === 'all' || flagged.includes(question.id)
}

/** Reads the clock: adds the time since the last reading and starts it. */
export const readClock = ({ ms, since }: Clock, now: number): Clock => ({
  ms:
    since === null
      ? ms
      : ms + Math.min(Math.max(now - since, 0), LONGEST_TICK_MS),
  since: now,
})

export const stopClock = (clock: Clock, now: number): Clock => ({
  ms: readClock(clock, now).ms,
  since: null,
})

/** Time left as minutes and seconds: 89:05. */
export const clockText = (seconds: number): string => {
  const whole = Math.max(0, Math.ceil(seconds))
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, '0')}`
}

/** The same time in words, for a screen reader. */
export const clockWords = (seconds: number, locale: Locale): string => {
  const whole = Math.max(0, Math.ceil(seconds))
  return [
    formatTime(Math.floor(whole / 60), 'minute', locale),
    formatTime(whole % 60, 'second', locale),
  ].join(', ')
}

/**
 * The mark the time left is under, in minutes, or null when there is nothing to
 * say. An exam shorter than a mark never had that much time, so it skips it.
 */
export const timeMark = (seconds: number, minutes: number): number | null =>
  TIME_MARKS.find((mark) => mark < minutes && seconds <= mark * 60) ?? null

/** How long a finished attempt took, or nothing when it had no clock. */
export const timeUsedText = (
  { clock, seconds }: Pick<ExamAttempt, 'clock' | 'seconds'>,
  minutes: number,
  locale: Locale,
): string | null => {
  if (clock === 'off') return null
  const time = formatTime(minutes, 'minute', locale)
  if (seconds >= minutes * 60)
    return fillText(EXAM_TEXT.timeRanOut[locale], { time })
  return fillText(EXAM_TEXT.timeUsed[locale], {
    used: Math.max(1, Math.round(seconds / 60)),
    time,
  })
}
