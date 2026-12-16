import { describe, expect, it } from 'vitest'

import {
  examPath,
  findExam,
  findModule,
  lessonParams,
  moduleParams,
  moduleRefs,
  neighbors,
  readyLessons,
} from '@/lib/catalog/utils'
import { examCourse, fixtureCourse } from '@/lib/testing/fixture-course'

describe('a course added to the catalog', () => {
  const course = fixtureCourse()
  const modules = moduleRefs(course)

  it('gets a route for each written lesson and none for planned ones', () => {
    expect(lessonParams([course])).toEqual([
      { course: 'garden-basics', module: 'soil', lesson: 'parts-of-a-plant' },
    ])
  })

  it('gets navigation that marks planned lessons', () => {
    expect(
      modules[0]?.lessons.map((lesson) => [lesson.lessonId, lesson.minutes]),
    ).toEqual([
      ['parts-of-a-plant', 10],
      ['watering', null],
    ])
    expect(modules[0]?.weight).toBeNull()
  })

  it('never links to a lesson that is not written', () => {
    expect(readyLessons(modules)).toHaveLength(1)
    expect(neighbors(modules, 'parts-of-a-plant')).toEqual({
      previous: null,
      next: null,
    })
  })
})

describe('the address of a practice exam', () => {
  it('is one more page beside the modules, only in a course with an exam', () => {
    const soil = { course: 'garden-basics', module: 'soil' }
    expect(moduleParams([fixtureCourse()])).toEqual([soil])
    expect(moduleParams([examCourse()])).toEqual([
      soil,
      { course: 'garden-basics', module: 'practice-exam' },
    ])
    expect(examPath('garden-basics')).toBe('/garden-basics/practice-exam/')
  })

  it('leads to the exam and to no module', () => {
    const course = examCourse()
    expect(findExam(course, 'practice-exam')).toBe(course.exam)
    expect(findExam(course, 'soil')).toBeUndefined()
    expect(findExam(fixtureCourse(), 'practice-exam')).toBeUndefined()
    expect(findModule(course, 'practice-exam')).toBeUndefined()
  })
})
