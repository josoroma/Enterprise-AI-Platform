import { notFound } from 'next/navigation'

import { CourseView } from '@/components/course/course-view'
import { COURSES } from '@/lib/catalog/constants'
import { courseParams, findCourse } from '@/lib/catalog/utils'
import type { RouteProps } from '@/lib/site/types'
import { courseMetadata } from '@/lib/site/utils'

type CoursePageProps = RouteProps<'course'>

export const dynamicParams = false

export const generateStaticParams = () => courseParams(COURSES)

export const generateMetadata = async ({ params }: CoursePageProps) => {
  const course = findCourse(COURSES, (await params).course)
  return course ? courseMetadata(course, 'en') : {}
}

const CoursePage = async ({ params }: CoursePageProps) => {
  const course = findCourse(COURSES, (await params).course)
  if (!course) notFound()
  return <CourseView course={course} locale='en' />
}

export default CoursePage
