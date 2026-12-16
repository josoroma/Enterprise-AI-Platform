import { describe, expect, test } from 'vitest'

import { moduleRefs } from '@/lib/catalog/utils'
import type { Course, Module } from '@/lib/content/schema'
import {
  areaColumns,
  blueprintSource,
  countsText,
  courseMap,
  lessonCounts,
  lessonTasks,
  moduleTasks,
  openLessons,
  partText,
  resumePoint,
} from '@/lib/course/utils'
import { fixtureCourse } from '@/lib/testing/fixture-course'

const area = (id: string, weight: number) => ({
  id,
  title: { es: `Área ${id}`, en: `Area ${id}` },
  weight,
  tasks: [1, 2].map((number) => ({
    id: `${id}.${number}`,
    text: { es: `Tarea ${number}`, en: `Task ${number}` },
  })),
})

const unit = (id: string, tasks: string[], areaId?: string): Module => ({
  id,
  title: { es: id, en: id },
  summary: { es: id, en: id },
  ...(areaId ? { area: areaId } : {}),
  plan: tasks.map((task, index) => ({
    id: `${id}-${index}`,
    title: { es: task, en: task },
    tasks: [task],
  })),
  lessons: [],
  keepLearning: [],
})

/** Two weighted areas, with a module between them that covers neither. */
const weighted = (): Course => ({
  ...fixtureCourse(),
  blueprint: {
    title: { es: 'Guía', en: 'Guide' },
    version: '1',
    source: 'botany',
    areas: [area('roots', 30), area('stems', 70)],
  },
  modules: [
    unit('first', ['roots.2', 'roots.1'], 'roots'),
    unit('second', ['stems.1']),
    unit('third', ['stems.1', 'stems.1'], 'stems'),
  ],
})

describe('courseMap', () => {
  test('puts each module under the area it covers', () => {
    const { areas, modules } = courseMap(weighted())
    expect(
      areas.map(({ id, weight, modules }) => [id, weight, modules]),
    ).toEqual([
      ['roots', 30, [1]],
      ['stems', 70, [3]],
    ])
    expect(
      modules.map(({ moduleId, number, column, weight }) => [
        moduleId,
        number,
        column,
        weight,
      ]),
    ).toEqual([
      ['first', 1, 1, 30],
      ['second', 2, null, null],
      ['third', 3, 2, 70],
    ])
  })

  test('lists every module of a course that has no weights', () => {
    const { areas, modules } = courseMap(fixtureCourse())
    expect(areas).toEqual([])
    expect(modules).toHaveLength(1)
    expect(modules[0]).toMatchObject({ number: 1, column: null, weight: null })
  })

  test('columns are as wide as the weights', () => {
    expect(areaColumns(courseMap(weighted()).areas)).toBe(
      'minmax(0, 30fr) minmax(0, 70fr)',
    )
  })
})

describe('counts', () => {
  test('tell written lessons from planned ones', () => {
    expect(lessonCounts(moduleRefs(fixtureCourse()))).toEqual({
      modules: 1,
      ready: 1,
      planned: 1,
    })
  })

  test('read well in both languages', () => {
    const some = { modules: 6, ready: 1, planned: 38 }
    expect(countsText(some, 'es')).toBe(
      '6 módulos, 1 lección lista, 38 en preparación',
    )
    expect(countsText(some, 'en')).toBe(
      '6 modules, 1 lesson ready, 38 in preparation',
    )
  })

  test('leave out what is in preparation once nothing is', () => {
    expect(countsText({ modules: 1, ready: 12, planned: 0 }, 'en')).toBe(
      '1 module, 12 lessons ready',
    )
  })

  test('a part of a whole', () => {
    expect(partText(1, 8, 'es')).toBe('1 de 8')
    expect(partText(0, 8, 'en')).toBe('0 of 8')
  })
})

describe('resumePoint', () => {
  const lessons = [
    { path: '/en/a/b/one/', title: 'One' },
    { path: '/en/a/b/two/', title: 'Two' },
  ]

  test('a new reader starts with the first lesson', () => {
    expect(resumePoint(lessons, undefined, 'en')).toEqual({
      path: '/en/a/b/one/',
      title: 'One',
      started: false,
    })
  })

  test('a returning reader continues, whatever edition saved the path', () => {
    for (const saved of ['/a/b/two/', '/en/a/b/two/', '/en/a/b/two'])
      expect(resumePoint(lessons, saved, 'en')).toEqual({
        path: '/en/a/b/two/',
        title: 'Two',
        started: true,
      })
  })

  test('a saved lesson that no longer exists is ignored', () => {
    expect(resumePoint(lessons, '/a/b/gone/', 'en')).toMatchObject({
      title: 'One',
      started: false,
    })
  })

  test('a course with no written lessons has nowhere to go', () => {
    expect(resumePoint([], '/a/b/one/', 'es')).toBeNull()
  })
})

test('openLessons lists only written lessons, in the edition', () => {
  expect(openLessons(moduleRefs(fixtureCourse()), 'en')).toEqual([
    {
      path: '/en/garden-basics/soil/parts-of-a-plant/',
      title: 'Parts of a plant',
    },
  ])
})

test('openLessons shows a title without its markup', () => {
  const refs = moduleRefs(fixtureCourse()).map((ref) => ({
    ...ref,
    lessons: ref.lessons.map((lesson) => ({
      ...lesson,
      title: { es: 'Qué hace `riego`', en: 'What `water` does' },
    })),
  }))
  expect(openLessons(refs, 'es')[0]?.title).toBe('Qué hace riego')
})

describe('lessonTasks', () => {
  const lesson = fixtureCourse().modules[0]?.lessons[0]
  if (!lesson) throw new Error('The fixture has no lesson')

  test('lists each task once, in the order of the blueprint', () => {
    const tasks = [['stems.1', 'roots.2'], ['roots.2']]
    const objectives = lesson.objectives.map((objective, index) => ({
      ...objective,
      tasks: tasks[index] ?? [],
    }))
    const found = lessonTasks(weighted(), { ...lesson, objectives })
    expect(found.map((task) => task.id)).toEqual(['roots.2', 'stems.1'])
  })

  test('are empty without a blueprint', () => {
    expect(lessonTasks(fixtureCourse(), lesson)).toEqual([])
  })
})

describe('blueprintSource', () => {
  const course = weighted()
  const page = (id: string) => ({
    id,
    title: id,
    publisher: 'Test press',
    url: `https://example.com/${id}`,
    accessed: '2026-12-15',
  })
  const { blueprint } = course
  if (!blueprint) throw new Error('The course has no blueprint')
  const [first, ...others] = blueprint.areas
  if (!first) throw new Error('The blueprint has no area')
  const guided: Course = {
    ...course,
    sources: [page(blueprint.source), page('own')],
    blueprint: {
      ...blueprint,
      areas: [{ ...first, source: 'own' }, ...others],
    },
  }
  const found = (areaId?: string) => blueprintSource(guided, areaId)?.id

  test("is an area's own page, or else the blueprint's", () => {
    expect(found(first.id)).toBe('own')
    expect(found(others[0]?.id)).toBe(blueprint.source)
    expect(found()).toBe(blueprint.source)
  })

  test('is missing without a blueprint', () => {
    expect(blueprintSource(fixtureCourse())).toBeUndefined()
  })
})

describe('moduleTasks', () => {
  const course = weighted()
  const tasks = (index: number) => {
    const item = course.modules[index]
    return item ? moduleTasks(course, item).map((task) => task.id) : null
  }

  test('follow the blueprint, without repeats, even across areas', () => {
    expect(tasks(0)).toEqual(['roots.1', 'roots.2'])
    expect(tasks(1)).toEqual(['stems.1'])
    expect(tasks(2)).toEqual(['stems.1'])
  })

  test('are empty without a blueprint', () => {
    const plain = fixtureCourse()
    expect(plain.modules.flatMap((item) => moduleTasks(plain, item))).toEqual(
      [],
    )
  })
})
