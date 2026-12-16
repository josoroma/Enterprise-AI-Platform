import { notFound } from 'next/navigation'

import { ModuleView } from '@/components/course/module-view'
import { ExamView } from '@/components/exam/exam-view'
import { COURSES } from '@/lib/catalog/constants'
import {
  findCourse,
  findExam,
  findModule,
  moduleParams,
} from '@/lib/catalog/utils'
import type { RouteProps } from '@/lib/site/types'
import { examMetadata, moduleMetadata } from '@/lib/site/utils'

type ModulePageProps = RouteProps<'course' | 'module'>

export const dynamicParams = false

export const generateStaticParams = () => moduleParams(COURSES)

export const generateMetadata = async ({ params }: ModulePageProps) => {
  const ids = await params
  const course = findCourse(COURSES, ids.course)
  const exam = course && findExam(course, ids.module)
  if (exam) return examMetadata(course, exam, 'es')
  const unit = course && findModule(course, ids.module)
  return unit ? moduleMetadata(course, unit, 'es') : {}
}

const ModulePage = async ({ params }: ModulePageProps) => {
  const ids = await params
  const course = findCourse(COURSES, ids.course)
  const exam = course && findExam(course, ids.module)
  if (exam) return <ExamView course={course} exam={exam} locale='es' />
  const unit = course && findModule(course, ids.module)
  if (!unit) notFound()
  return <ModuleView course={course} module={unit} locale='es' />
}

export default ModulePage
