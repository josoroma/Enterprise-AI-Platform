import { describe, expect, it } from 'vitest'

import { COURSES } from '@/lib/catalog/constants'
import {
  isWritten,
  LAB_USES,
  labSample,
  readSamples,
} from '@/lib/testing/lab-sample'

const listed = COURSES.flatMap((course) =>
  course.modules.flatMap((unit) => unit.lessons),
)

describe('LAB_USES', () => {
  it.each(listed.map((lesson) => [lesson.id, lesson] as const))(
    'has the labs of %s as the lesson has them',
    (id, lesson) => {
      const labs = lesson.sections.flatMap((section) =>
        section.blocks.flatMap((block) =>
          block.kind === 'lab' ? [block.lab] : [],
        ),
      )
      const uses = LAB_USES.filter((use) => use.lesson === id && isWritten(use))
      expect(uses.map(({ spec }) => spec)).toEqual(labs)
    },
  )

  it('keeps no sample of a lab its lesson already has', () => {
    expect(readSamples().filter(isWritten)).toEqual([])
  })
})

describe('isWritten', () => {
  const spec = labSample('next-token', 'inference-parameters', 'length')

  it.each([
    ['the lesson has the lab', 'inference-parameters', undefined, true],
    ['that section has the lab', 'inference-parameters', 'length', true],
    ['only other sections do', 'inference-parameters', 'elsewhere', false],
    ['the listed lesson does not', 'what-is-ai', undefined, false],
    ['the lesson is not listed', 'still-to-come', undefined, false],
  ])('when %s', (_, lesson, section, expected) => {
    expect(isWritten({ lesson, section, spec })).toBe(expected)
  })
})

describe('labSample', () => {
  it('asks for the section when a lesson uses a lab twice', () => {
    const lesson = 'inference-parameters'
    expect(() => labSample('next-token', lesson)).toThrow(/Say the section/)
    expect(labSample('next-token', lesson, 'length').mode).toBe('length')
  })

  it('refuses a lab the lesson does not use', () => {
    expect(() => labSample('rag-path', 'what-is-ai')).toThrow(/no sample/)
  })
})
