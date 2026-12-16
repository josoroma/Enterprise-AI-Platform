import Link from 'next/link'

import { ExamAreas } from '@/components/exam/exam-areas'
import { ExamHost } from '@/components/exam/exam-host'
import { ExamRules } from '@/components/exam/exam-rules'
import { PageContainer } from '@/components/layout/page-container'
import { ArrowLeftIcon } from '@/components/ui/arrow-left-icon'
import { coursePath } from '@/lib/catalog/utils'
import type { Course, Exam as CourseExam } from '@/lib/content/schema'
import { examPaper } from '@/lib/exam/utils'
import type { Locale } from '@/lib/i18n/types'
import { localePath } from '@/lib/i18n/utils'

type ExamViewProps = { course: Course; exam: CourseExam; locale: Locale }

export const ExamView = ({ course, exam, locale }: ExamViewProps) => {
  const paper = examPaper(course, exam, locale)
  return (
    <PageContainer className='pt-8 sm:pt-12'>
      <Link
        href={localePath(coursePath(course.id), locale)}
        className='-ml-3 inline-flex min-h-11 items-center gap-2 rounded-full px-3 text-sm font-medium text-signal hover:bg-accent hover:text-foreground'
      >
        <ArrowLeftIcon className='size-4' />
        {course.title[locale]}
      </Link>
      <h1 className='mt-6 text-4xl font-semibold tracking-tight text-balance sm:text-5xl'>
        {exam.title[locale]}
      </h1>
      <ExamHost
        paper={paper}
        rules={<ExamRules paper={paper} locale={locale} />}
        areas={
          <ExamAreas course={course} areas={paper.areas} locale={locale} />
        }
        locale={locale}
      />
    </PageContainer>
  )
}
