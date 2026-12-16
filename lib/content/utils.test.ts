import { describe, expect, it } from 'vitest'

import {
  CourseSchema,
  ExamQuestionSchema,
  QuestionSchema,
} from '@/lib/content/schema'
import type { Course, Lesson } from '@/lib/content/schema'
import {
  citedSources,
  parseRichText,
  plainText,
  questionsPerArea,
} from '@/lib/content/utils'
import {
  examQuestion,
  fixtureCourse,
  withLesson,
} from '@/lib/testing/fixture-course'

const withText = (es: string, en: string): Course =>
  withLesson((lesson) => (lesson.summary = { es, en }))

describe('parseRichText', () => {
  it('reads every kind of markup and keeps the text between', () => {
    expect(parseRichText('A **b** `c` [[term-id|d]].[^source-id] End')).toEqual(
      [
        { kind: 'text', text: 'A ' },
        { kind: 'strong', text: 'b' },
        { kind: 'text', text: ' ' },
        { kind: 'code', text: 'c' },
        { kind: 'text', text: ' ' },
        { kind: 'term', termId: 'term-id', text: 'd' },
        { kind: 'text', text: '.' },
        { kind: 'cite', sourceId: 'source-id' },
        { kind: 'text', text: ' End' },
      ],
    )
  })

  it('leaves plain text, lone asterisks and brackets alone', () => {
    expect(parseRichText('2 * 3 [x]')).toEqual([
      { kind: 'text', text: '2 * 3 [x]' },
    ])
    expect(plainText('A **b**.[^s]')).toBe('A b.')
  })
})

describe('QuestionSchema', () => {
  const base = fixtureCourse().modules[0]?.lessons[0]?.quiz[0]

  it('accepts the two exam question types only in their exact shape', () => {
    expect(QuestionSchema.safeParse(base).success).toBe(true)
    expect(
      QuestionSchema.safeParse({ ...base, type: 'multiple' }).success,
    ).toBe(false)
    const five = [...(base?.options ?? []), { ...base?.options[0], id: 'e' }]
    expect(
      QuestionSchema.safeParse({ ...base, type: 'multiple', options: five })
        .success,
    ).toBe(true)
  })

  it('rejects a fifth option, and a question where every option is right', () => {
    const five = ['a', 'b', 'c', 'd', 'e'].map((id, index) => ({
      ...base?.options[0],
      id,
      correct: index === 0,
    }))
    const all = five.map((option) => ({ ...option, correct: true }))
    expect(QuestionSchema.safeParse({ ...base, options: five }).success).toBe(
      false,
    )
    expect(
      QuestionSchema.safeParse({ ...base, type: 'multiple', options: all })
        .success,
    ).toBe(false)
  })
})

describe('ExamQuestionSchema', () => {
  it('has the same two types, with a task and a lesson and no hint', () => {
    const accepts = (question: unknown) =>
      ExamQuestionSchema.safeParse(question).success
    const question = examQuestion('e1')
    expect(accepts(question)).toBe(true)
    expect(accepts(examQuestion('e2', { type: 'multiple' }))).toBe(true)
    expect(accepts({ ...question, type: 'multiple' })).toBe(false)
    expect(accepts({ ...question, hint: question.prompt })).toBe(false)
    expect(accepts({ ...question, lesson: undefined })).toBe(false)
    expect(accepts({ ...question, task: undefined })).toBe(false)
  })
})

describe('CourseSchema', () => {
  it('accepts the fixture', () => {
    expect(CourseSchema.safeParse(fixtureCourse()).error).toBeUndefined()
  })

  it.each(['', '   '])(
    'rejects a blank text in either edition (%j)',
    (blank) => {
      expect(CourseSchema.safeParse(withText('Hola', blank)).success).toBe(
        false,
      )
      expect(CourseSchema.safeParse(withText(blank, 'Hello')).success).toBe(
        false,
      )
    },
  )

  it('rejects a missing translation', () => {
    const course = withLesson((lesson) => {
      lesson.summary = { es: 'Hola' } as Lesson['summary']
    })
    expect(CourseSchema.safeParse(course).success).toBe(false)
  })
})

describe('questionsPerArea', () => {
  const share = (total: number, ...weights: number[]) =>
    Object.values(
      questionsPerArea(
        total,
        weights.map((weight, index) => ({ id: `area-${index}`, weight })),
      ),
    )

  it('gives the question left over to the largest fraction', () => {
    // The exact shares are 13, 15.6, 18.2, 9.1 and 9.1.
    expect(share(65, 20, 24, 28, 14, 14)).toEqual([13, 16, 18, 9, 9])
  })

  it('gives equal fractions to the areas listed first', () => {
    expect(share(2, 25, 25, 25, 25)).toEqual([1, 1, 0, 0])
    expect(share(10, 33, 33, 34)).toEqual([3, 3, 4])
    expect(share(5, 50, 50)).toEqual([3, 2])
  })

  it.each([1, 7, 50, 65, 99, 100])('always adds up to %i', (total) => {
    const shares = share(total, 20, 24, 28, 14, 14)
    expect(shares.reduce((sum, count) => sum + count, 0)).toBe(total)
  })
})

describe('citedSources', () => {
  it('lists each cited source once', () => {
    const course = fixtureCourse()
    const lesson = course.modules[0]?.lessons[0]
    expect(lesson && citedSources(lesson, course.sources)).toEqual(
      course.sources,
    )
  })
})
