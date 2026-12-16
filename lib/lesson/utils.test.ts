import { describe, expect, it } from 'vitest'

import { citedSources } from '@/lib/content/utils'
import { currentAnchor, lessonOutline, sourceNumber } from '@/lib/lesson/utils'
import { fixtureCourse } from '@/lib/testing/fixture-course'

const course = fixtureCourse()
const lesson = course.modules[0]?.lessons[0]
if (!lesson) throw new Error('The fixture course has no lesson')

describe('lessonOutline', () => {
  it('lists the sections and then the fixed parts', () => {
    const outline = lessonOutline(
      lesson,
      citedSources(lesson, course.sources),
      'es',
    )
    expect(outline.map((entry) => entry.title)).toEqual([
      'La raíz',
      'El tallo',
      'Un mapa',
      'Para recordar',
      'Práctica',
      'Tarjetas de repaso',
      'Cuestionario',
      'Términos de la lección',
      'Fuentes',
    ])
  })

  it('leaves out the sources when the lesson cites none', () => {
    expect(
      lessonOutline(lesson, [], 'en').map((entry) => entry.anchor),
    ).not.toContain('sources')
  })

  it('keeps anchors apart when a section shares the name of a part', () => {
    const [first, ...others] = lesson.sections
    if (!first) throw new Error('The fixture lesson has no section')
    const anchors = lessonOutline(
      { ...lesson, sections: [{ ...first, id: 'quiz' }, ...others] },
      course.sources,
      'en',
    ).map((entry) => entry.anchor)
    expect(new Set(anchors).size).toBe(anchors.length)
  })
})

describe('sourceNumber', () => {
  it('starts at one and is null for a source that is not listed', () => {
    expect(sourceNumber(course.sources, 'botany')).toBe(1)
    expect(sourceNumber(course.sources, 'other')).toBeNull()
  })
})

describe('currentAnchor', () => {
  const anchors = ['a', 'b', 'c', 'd']
  const before = { atStart: false, atEnd: false, followed: '' }

  it('is the last place inside the band, in page order', () => {
    expect(currentAnchor(anchors, new Set(['b', 'a']), null, before)).toBe('b')
  })

  it('stays where it was between two places', () => {
    expect(currentAnchor(anchors, new Set(), 'b', before)).toBe('b')
    expect(currentAnchor(anchors, new Set(), null, before)).toBeNull()
  })

  it('is none again after jumping back above the first place', () => {
    const top = { ...before, atStart: true }
    expect(currentAnchor(anchors, new Set(), 'd', top)).toBeNull()
  })

  it('is the last place at the end of the page', () => {
    const end = { atStart: false, atEnd: true, followed: '' }
    expect(currentAnchor(anchors, new Set(['b']), 'b', end)).toBe('d')
  })

  it('is the place followed there when the page cannot scroll to it', () => {
    const toC = { atStart: false, atEnd: true, followed: 'c' }
    expect(currentAnchor(anchors, new Set(['b']), 'b', toC)).toBe('c')
    const toA = { atStart: false, atEnd: true, followed: 'a' }
    expect(currentAnchor(anchors, new Set(['b']), 'b', toA)).toBe('d')
  })
})
