import type { ModuleRef } from '@/lib/catalog/types'
import { moduleRefs, readyLessons } from '@/lib/catalog/utils'
import type { Course, Lesson, Module, Source } from '@/lib/content/schema'
import { plainText } from '@/lib/content/utils'
import { COURSE_COUNTS, COURSE_TEXT } from '@/lib/course/constants'
import type {
  BlueprintTask,
  CountForms,
  CourseMap,
  LessonCounts,
  MapArea,
  OpenLesson,
  ResumePoint,
} from '@/lib/course/types'
import { formatNumber } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { localePath, switchLocalePath } from '@/lib/i18n/utils'

/**
 * The course map: the weighted areas as columns, and every module with the
 * column above it. A module with no area, and a course with none, still map.
 */
export const courseMap = (course: Course): CourseMap => {
  const areas = course.blueprint?.areas ?? []
  const refs = moduleRefs(course)
  return {
    areas: areas.map((area) => ({
      id: area.id,
      title: area.title,
      weight: area.weight,
      modules: course.modules.flatMap((unit, index) =>
        unit.area === area.id ? [index + 1] : [],
      ),
    })),
    modules: course.modules.flatMap((unit, index) => {
      const ref = refs[index]
      const column = areas.findIndex((area) => area.id === unit.area) + 1
      return ref
        ? [
            {
              ...ref,
              number: index + 1,
              summary: unit.summary,
              column: column || null,
            },
          ]
        : []
    }),
  }
}

/**
 * Columns as wide as the areas weigh. The bar and the mark above each module
 * use the same grid, which is what lines them up.
 */
export const areaColumns = (areas: MapArea[]): string =>
  areas.map((area) => `minmax(0, ${area.weight}fr)`).join(' ')

export const lessonCounts = (modules: ModuleRef[]): LessonCounts => {
  const ready = readyLessons(modules).length
  const all = modules.reduce((sum, unit) => sum + unit.lessons.length, 0)
  return { modules: modules.length, ready, planned: all - ready }
}

const countOf = (count: number, forms: CountForms, locale: Locale): string =>
  `${formatNumber(count, locale)} ${forms[count === 1 ? 'one' : 'other'][locale]}`

/** "6 módulos, 1 lección lista, 38 en preparación". */
export const countsText = (
  { modules, ready, planned }: LessonCounts,
  locale: Locale,
): string =>
  [
    countOf(modules, COURSE_COUNTS.modules, locale),
    countOf(ready, COURSE_COUNTS.ready, locale),
    ...(planned > 0
      ? [
          `${formatNumber(planned, locale)} ${COURSE_TEXT.inPreparation[locale].toLowerCase()}`,
        ]
      : []),
  ].join(', ')

/** "1 de 8". */
export const partText = (part: number, total: number, locale: Locale): string =>
  `${formatNumber(part, locale)} ${COURSE_TEXT.of[locale]} ${formatNumber(total, locale)}`

/** The written lessons of a course, with addresses in one edition. */
export const openLessons = (
  modules: ModuleRef[],
  locale: Locale,
): OpenLesson[] =>
  readyLessons(modules).map((lesson) => ({
    path: localePath(lesson.path, locale),
    title: plainText(lesson.title[locale]),
  }))

/**
 * Where the reader goes next: the last lesson opened, or the first one. A saved
 * path that no longer has a page is ignored.
 */
export const resumePoint = (
  lessons: OpenLesson[],
  lastPath: string | undefined,
  locale: Locale,
): ResumePoint | null => {
  const last =
    lastPath === undefined
      ? undefined
      : lessons.find(
          (lesson) => lesson.path === switchLocalePath(lastPath, locale),
        )
  if (last) return { ...last, started: true }
  const first = lessons[0]
  return first ? { ...first, started: false } : null
}

/** The blueprint tasks with these ids, in the blueprint's order. */
const blueprintTasks = (course: Course, ids: string[]): BlueprintTask[] =>
  (course.blueprint?.areas ?? [])
    .flatMap((area) => area.tasks)
    .filter((task) => ids.includes(task.id))

/** The tasks a module's lessons cover. */
export const moduleTasks = (course: Course, unit: Module): BlueprintTask[] =>
  blueprintTasks(
    course,
    unit.plan.flatMap((plan) => plan.tasks),
  )

/** The tasks a lesson's objectives serve. */
export const lessonTasks = (course: Course, lesson: Lesson): BlueprintTask[] =>
  blueprintTasks(
    course,
    lesson.objectives.flatMap((objective) => objective.tasks),
  )

/** The page a blueprint, or one of its areas, was read from. */
export const blueprintSource = (
  { blueprint, sources }: Course,
  areaId?: string,
): Source | undefined => {
  const area = blueprint?.areas.find((item) => item.id === areaId)
  const id = area?.source ?? blueprint?.source
  return sources.find((source) => source.id === id)
}
