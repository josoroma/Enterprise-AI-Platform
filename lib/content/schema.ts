import { z } from 'zod'

import { LOCALES } from '@/lib/i18n/constants'
import { LocalizedTextSchema } from '@/lib/i18n/schema'
import { LabSpecSchema } from '@/lib/labs/schema'

/** Ids are URL segments and progress keys. Never rename a published one. */
export const IdSchema = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)

export const DaySchema = z.iso.date()

/** A page someone opened. `accessed` is the day its facts were read. */
export const SourceSchema = z.strictObject({
  id: IdSchema,
  title: z.string().min(1),
  /** The language of `title`. Left out, it is English. */
  lang: z.enum(LOCALES).optional(),
  publisher: z.string().min(1),
  url: z.url({ protocol: /^https$/ }),
  published: DaySchema.optional(),
  accessed: DaySchema,
})
export type Source = z.infer<typeof SourceSchema>

export const OptionSchema = z.strictObject({
  id: IdSchema,
  text: LocalizedTextSchema,
  correct: z.boolean(),
  /** Why this option is right or wrong. Shown after answering. */
  why: LocalizedTextSchema,
})
export type Option = z.infer<typeof OptionSchema>

/**
 * What every question has, in a lesson or in the exam. Certification exams use
 * these two types: multiple choice (one right answer and three distractors) and
 * multiple response (two or more right answers out of five or more). A course
 * whose exam has only the first uses only the first.
 */
const questionFields = {
  id: IdSchema,
  type: z.enum(['single', 'multiple']),
  prompt: LocalizedTextSchema,
  options: z.array(OptionSchema),
}

const checkOptions = (
  question: { type: 'single' | 'multiple'; options: Option[] },
  context: z.RefinementCtx,
): void => {
  const right = question.options.filter((option) => option.correct).length
  const fits =
    question.type === 'single'
      ? question.options.length === 4 && right === 1
      : question.options.length >= 5 &&
        right >= 2 &&
        right < question.options.length
  if (!fits)
    context.addIssue({
      code: 'custom',
      path: ['options'],
      message:
        question.type === 'single'
          ? 'Multiple choice needs four options and one right answer'
          : 'Multiple response needs five or more options and two or more right answers, not all',
    })
}

export const QuestionSchema = z
  .strictObject({
    ...questionFields,
    objective: IdSchema,
    hint: LocalizedTextSchema.optional(),
  })
  .superRefine(checkOptions)
export type Question = z.infer<typeof QuestionSchema>

/** A question of the practice exam: no objective and no hint. */
export const ExamQuestionSchema = z
  .strictObject({
    ...questionFields,
    /** The blueprint task it tests, which decides the area it counts for. */
    task: z.string().min(1),
    /** The lesson that teaches it: where the results send a reader. */
    lesson: IdSchema,
    /** The situation it belongs to, in an exam that has them. */
    scenario: IdSchema.optional(),
  })
  .superRefine(checkOptions)
export type ExamQuestion = z.infer<typeof ExamQuestionSchema>

/** A practice exam, with as many questions per area as the area weighs. */
export const ExamSchema = z.strictObject({
  title: LocalizedTextSchema,
  /** How long the real exam gives. */
  minutes: z.int().min(1),
  /**
   * How many questions an attempt takes from `questions`, which then holds two
   * or more whole exams. Left out, every attempt has them all.
   */
  length: z.int().min(1).optional(),
  /** Situations that several questions share. The page shows them above each. */
  scenarios: z
    .array(
      z.strictObject({
        id: IdSchema,
        title: LocalizedTextSchema,
        text: LocalizedTextSchema,
      }),
    )
    .min(2)
    .optional(),
  questions: z.array(ExamQuestionSchema).min(1),
})
export type Exam = z.infer<typeof ExamSchema>

/** The longest line of code that fits a lesson's column on a computer. */
const MAX_CODE_WIDTH = 72

const codeLines = (code: string): string[] => code.split('\n')

/**
 * Code as it is typed, without markup. The editions have the same lines and
 * differ only where a comment or an example is in the reader's language.
 */
const CodeBlockSchema = z
  .strictObject({
    kind: z.literal('code'),
    /** What the reader is looking at, such as the name of the file. */
    caption: LocalizedTextSchema,
    /** Not a `LocalizedText`, which would take the first line's indentation. */
    code: z.strictObject({ es: z.string().min(1), en: z.string().min(1) }),
    /** The lines the text talks about, counted from 1. */
    highlight: z.array(z.int().min(1)).min(1).optional(),
  })
  .superRefine(({ code, highlight = [] }, context) => {
    const [es, en] = [codeLines(code.es), codeLines(code.en)]
    const rules: [holds: boolean, message: string][] = [
      [es.length === en.length, 'Both editions have the same lines of code'],
      [es.length <= 40, 'A code block has at most 40 lines'],
      [
        [...es, ...en].every((line) => line.length <= MAX_CODE_WIDTH),
        `A line of code has at most ${MAX_CODE_WIDTH} characters`,
      ],
      [
        [...es, ...en].every((line) => line === line.trimEnd()),
        'A line of code has no spaces at the end',
      ],
      [
        highlight.every((line) => line <= es.length),
        'A highlighted line exists',
      ],
    ]
    for (const [holds, message] of rules)
      if (!holds) context.addIssue({ code: 'custom', path: ['code'], message })
  })

/**
 * Strings inside blocks, prompts and answers accept light markup:
 * `**strong**`, `` `code` ``, `[[term-id|shown text]]` and `[^source-id]`.
 */
export const BlockSchema = z.discriminatedUnion('kind', [
  z.strictObject({ kind: z.literal('text'), body: LocalizedTextSchema }),
  z.strictObject({
    kind: z.literal('list'),
    ordered: z.boolean(),
    items: z.array(LocalizedTextSchema).min(2).max(7),
  }),
  z.strictObject({
    kind: z.literal('callout'),
    tone: z.enum(['idea', 'careful', 'exam']),
    title: LocalizedTextSchema,
    body: LocalizedTextSchema,
  }),
  z.strictObject({
    kind: z.literal('table'),
    caption: LocalizedTextSchema,
    columns: z.array(LocalizedTextSchema).min(2).max(4),
    rows: z.array(z.array(LocalizedTextSchema)).min(2).max(8),
  }),
  z.strictObject({
    kind: z.literal('figure'),
    figure: z.enum(['token-journey']),
    caption: LocalizedTextSchema,
  }),
  CodeBlockSchema,
  z.strictObject({ kind: z.literal('lab'), lab: LabSpecSchema }),
  z.strictObject({ kind: z.literal('check'), question: QuestionSchema }),
])
export type Block = z.infer<typeof BlockSchema>

export const SectionSchema = z.strictObject({
  id: IdSchema,
  title: LocalizedTextSchema,
  blocks: z.array(BlockSchema).min(1).max(8),
})
export type Section = z.infer<typeof SectionSchema>

export const ObjectiveSchema = z.strictObject({
  id: IdSchema,
  text: LocalizedTextSchema,
  /** Task ids of the course blueprint, or none in a course without one. */
  tasks: z.array(z.string().min(1)),
  /** The sections that teach it: where the quiz sends a reader who missed it. */
  sections: z.array(IdSchema).min(1),
})

export const TermSchema = z.strictObject({
  id: IdSchema,
  term: LocalizedTextSchema,
  definition: LocalizedTextSchema,
})
export type Term = z.infer<typeof TermSchema>

export const FlashcardSchema = z.strictObject({
  id: IdSchema,
  front: LocalizedTextSchema,
  back: LocalizedTextSchema,
})
export type Flashcard = z.infer<typeof FlashcardSchema>

export const LessonSchema = z.strictObject({
  id: IdSchema,
  title: LocalizedTextSchema,
  summary: LocalizedTextSchema,
  minutes: z.int().min(10).max(60),
  reviewed: DaySchema,
  objectives: z.array(ObjectiveSchema).min(2).max(5),
  sections: z.array(SectionSchema).min(3).max(7),
  takeaways: z.array(LocalizedTextSchema).min(3).max(6),
  terms: z.array(TermSchema).min(2).max(12),
  practice: z.array(QuestionSchema).min(4).max(10),
  quiz: z.array(QuestionSchema).min(5).max(10),
  flashcards: z.array(FlashcardSchema).min(4).max(12),
})
export type Lesson = z.infer<typeof LessonSchema>

/** A lesson's place on the course map. It stays once the lesson is written. */
export const LessonPlanSchema = z.strictObject({
  id: IdSchema,
  title: LocalizedTextSchema,
  /** Task ids of the course blueprint, or none in a course without one. */
  tasks: z.array(z.string().min(1)),
})

export const LearningLinkSchema = z.strictObject({
  title: LocalizedTextSchema,
  /** The language of `title` when both editions keep the original one. */
  lang: z.enum(LOCALES).optional(),
  publisher: z.string().min(1),
  url: z.url({ protocol: /^https$/ }),
  note: LocalizedTextSchema,
  accessed: DaySchema,
})
export type LearningLink = z.infer<typeof LearningLinkSchema>

export const ModuleSchema = z.strictObject({
  id: IdSchema,
  title: LocalizedTextSchema,
  summary: LocalizedTextSchema,
  /** The blueprint area this module covers, when it maps to one. */
  area: IdSchema.optional(),
  /** Every lesson in teaching order; `lessons` holds the written ones. */
  plan: z.array(LessonPlanSchema).min(1),
  lessons: z.array(LessonSchema),
  keepLearning: z.array(LearningLinkSchema),
})
export type Module = z.infer<typeof ModuleSchema>

/** What an exam or syllabus asks for. Courses without one leave it out. */
export const BlueprintSchema = z.strictObject({
  title: LocalizedTextSchema,
  version: z.string().min(1),
  source: IdSchema,
  /** The page that gives the version, when `source` does not. */
  versionSource: IdSchema.optional(),
  areas: z
    .array(
      z.strictObject({
        id: IdSchema,
        title: LocalizedTextSchema,
        weight: z.int().min(1).max(100),
        /** The page its tasks were read from, when it has one of its own. */
        source: IdSchema.optional(),
        tasks: z
          .array(
            z.strictObject({
              id: z.string().min(1),
              text: LocalizedTextSchema,
            }),
          )
          .min(1),
      }),
    )
    .min(1),
})
export type Blueprint = z.infer<typeof BlueprintSchema>

export const CourseSchema = z.strictObject({
  id: IdSchema,
  title: LocalizedTextSchema,
  shortTitle: LocalizedTextSchema,
  summary: LocalizedTextSchema,
  audience: LocalizedTextSchema,
  /** Who the course is, and is not, connected to. */
  notice: LocalizedTextSchema,
  reviewed: DaySchema,
  /**
   * Facts a reader plans around: exam length, price, passing score. Empty when
   * there are none.
   */
  facts: z.array(
    z.strictObject({
      label: LocalizedTextSchema,
      value: LocalizedTextSchema,
      source: IdSchema,
    }),
  ),
  blueprint: BlueprintSchema.optional(),
  exam: ExamSchema.optional(),
  modules: z.array(ModuleSchema).min(1),
  /** Every page a lesson, the exam, a fact or the blueprint cites, and no other. */
  sources: z.array(SourceSchema),
})
export type Course = z.infer<typeof CourseSchema>
