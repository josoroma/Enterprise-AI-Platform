import { z } from 'zod'

export const QuizResultSchema = z.object({
  /** Share of right answers, from 0 to 1. */
  best: z.number().min(0).max(1),
  attempts: z.int().min(1),
})

export const LessonProgressSchema = z.object({
  practice: z.record(z.string(), z.enum(['right', 'wrong'])).default({}),
  cards: z.record(z.string(), z.enum(['known', 'again'])).default({}),
  quiz: QuizResultSchema.optional(),
})
export type LessonProgress = z.infer<typeof LessonProgressSchema>

/**
 * A practice exam being taken, or the last one finished, which stays until the
 * next one starts so that its answers can be read again.
 */
export const ExamAttemptSchema = z.object({
  /** From 1. The order of the questions comes from it. */
  number: z.int().min(1),
  /** When it started, in milliseconds. No two attempts share it. */
  started: z.int().min(0).default(0),
  finished: z.boolean().default(false),
  clock: z.enum(['shown', 'hidden', 'off']).default('shown'),
  /**
   * Whether each answer is explained at once or all of them at the end. An
   * attempt saved before version 3 has no choice in it, and nobody should wait.
   */
  feedback: z.enum(['instant', 'end']).default('instant'),
  /** The question on the page. Left out, the first one. */
  questionId: z.string().optional(),
  /** Chosen option ids, by question id. */
  answers: z.record(z.string(), z.array(z.string())).default({}),
  /** Ids of the questions marked for review. */
  flagged: z.array(z.string()).default([]),
  /** Time used, in seconds. */
  seconds: z.number().min(0).default(0),
  /** The questions the result shows, once the reader has chosen. */
  filter: z.enum(['all', 'missed', 'flagged']).optional(),
})
export type ExamAttempt = z.infer<typeof ExamAttemptSchema>

const ExamScoreSchema = z.object({
  right: z.int().min(0),
  total: z.int().min(1),
})

/** The result of a finished attempt. */
export const ExamRecordSchema = ExamScoreSchema.extend({
  number: z.int().min(1),
  day: z.iso.date(),
  /** Results by blueprint area id. */
  areas: z.record(z.string(), ExamScoreSchema).default({}),
})
export type ExamRecord = z.infer<typeof ExamRecordSchema>

export const ExamProgressSchema = z.object({
  attempt: ExamAttemptSchema.optional(),
  /** Finished attempts, oldest first. */
  history: z.array(ExamRecordSchema).default([]),
})
export type ExamProgress = z.infer<typeof ExamProgressSchema>

export const CourseProgressSchema = z.object({
  /** Path of the last lesson opened, without the language prefix. */
  lastPath: z.string().optional(),
  lessons: z.record(z.string(), LessonProgressSchema).default({}),
  exam: ExamProgressSchema.optional(),
})
export type CourseProgress = z.infer<typeof CourseProgressSchema>
