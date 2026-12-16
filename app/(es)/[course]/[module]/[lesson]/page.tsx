import { notFound } from 'next/navigation'

import { LessonView } from '@/components/lesson/lesson-view'
import { COURSES } from '@/lib/catalog/constants'
import {
  findCourse,
  findLesson,
  findModule,
  lessonParams,
} from '@/lib/catalog/utils'
import type { RouteProps } from '@/lib/site/types'
import { lessonMetadata } from '@/lib/site/utils'

type LessonPageProps = RouteProps<'course' | 'module' | 'lesson'>

export const dynamicParams = false

export const generateStaticParams = () => lessonParams(COURSES)

export const generateMetadata = async ({ params }: LessonPageProps) => {
  const ids = await params
  const course = findCourse(COURSES, ids.course)
  const unit = course && findModule(course, ids.module)
  const lesson = unit && findLesson(unit, ids.lesson)
  return lesson ? lessonMetadata(course, unit, lesson, 'es') : {}
}

const LessonPage = async ({ params }: LessonPageProps) => {
  const ids = await params
  const course = findCourse(COURSES, ids.course)
  const unit = course && findModule(course, ids.module)
  const lesson = unit && findLesson(unit, ids.lesson)
  if (!lesson) notFound()
  return (
    <LessonView course={course} module={unit} lesson={lesson} locale='es' />
  )
}

export default LessonPage
