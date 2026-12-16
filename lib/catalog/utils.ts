import type { LessonRef, ModuleRef } from '@/lib/catalog/types'
import type { Course, Exam, Lesson, Module } from '@/lib/content/schema'

/** First path segments the app uses itself, so no course may take them. */
export const reservedIds = (): string[] => ['en', 'es', 'about']

/**
 * Where a course's practice exam is, beside its modules. No module may take it,
 * in any course, so that an exam can be added later.
 */
export const EXAM_SEGMENT = 'practice-exam'

export const coursePath = (courseId: string): string => `/${courseId}/`

export const modulePath = (courseId: string, moduleId: string): string =>
  `/${courseId}/${moduleId}/`

export const examPath = (courseId: string): string =>
  modulePath(courseId, EXAM_SEGMENT)

export const lessonPath = (
  courseId: string,
  moduleId: string,
  lessonId: string,
): string => `/${courseId}/${moduleId}/${lessonId}/`

export const findCourse = (
  catalog: Course[],
  courseId: string,
): Course | undefined => catalog.find((course) => course.id === courseId)

export const findModule = (
  course: Course,
  moduleId: string,
): Module | undefined => course.modules.find((module) => module.id === moduleId)

/** The course's exam, when it has one and the segment is its address. */
export const findExam = (course: Course, segment: string): Exam | undefined =>
  segment === EXAM_SEGMENT ? course.exam : undefined

export const findLesson = (
  module: Module,
  lessonId: string,
): Lesson | undefined => module.lessons.find((lesson) => lesson.id === lessonId)

/** The course map: modules in order, each with its written and planned lessons. */
export const moduleRefs = (course: Course): ModuleRef[] =>
  course.modules.map((module) => ({
    moduleId: module.id,
    title: module.title,
    path: modulePath(course.id, module.id),
    weight:
      course.blueprint?.areas.find((area) => area.id === module.area)?.weight ??
      null,
    lessons: module.plan.map((plan) => {
      const lesson = findLesson(module, plan.id)
      return {
        courseId: course.id,
        lessonId: plan.id,
        title: lesson?.title ?? plan.title,
        path: lessonPath(course.id, module.id, plan.id),
        minutes: lesson?.minutes ?? null,
      }
    }),
  }))

/** Written lessons in teaching order. */
export const readyLessons = (modules: ModuleRef[]): LessonRef[] =>
  modules
    .flatMap((module) => module.lessons)
    .filter((lesson) => lesson.minutes !== null)

export const neighbors = (
  modules: ModuleRef[],
  lessonId: string,
): { previous: LessonRef | null; next: LessonRef | null } => {
  const lessons = readyLessons(modules)
  const index = lessons.findIndex((lesson) => lesson.lessonId === lessonId)
  return {
    previous: lessons[index - 1] ?? null,
    next: index < 0 ? null : (lessons[index + 1] ?? null),
  }
}

export const courseParams = (catalog: Course[]): { course: string }[] =>
  catalog.map((course) => ({ course: course.id }))

/**
 * The pages one level below a course: its modules and, when it has one, its
 * exam. They share a route because a static export refuses a route with no
 * pages, which is what one for exams would be in a catalog that has none.
 */
export const moduleParams = (
  catalog: Course[],
): { course: string; module: string }[] =>
  catalog.flatMap((course) =>
    [
      ...course.modules.map((module) => module.id),
      ...(course.exam ? [EXAM_SEGMENT] : []),
    ].map((segment) => ({ course: course.id, module: segment })),
  )

export const lessonParams = (
  catalog: Course[],
): { course: string; module: string; lesson: string }[] =>
  catalog.flatMap((course) =>
    course.modules.flatMap((module) =>
      module.lessons.map((lesson) => ({
        course: course.id,
        module: module.id,
        lesson: lesson.id,
      })),
    ),
  )
