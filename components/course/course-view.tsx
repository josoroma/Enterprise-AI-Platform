import { CourseAction } from '@/components/course/course-action'
import { CourseFacts } from '@/components/course/course-facts'
import { CourseMap } from '@/components/course/course-map'
import { CourseProgress } from '@/components/course/course-progress'
import { ExamOffer } from '@/components/exam/exam-offer'
import { PageContainer } from '@/components/layout/page-container'
import { examPath, moduleRefs } from '@/lib/catalog/utils'
import type { Course } from '@/lib/content/schema'
import { openLessons } from '@/lib/course/utils'
import { cn } from '@/lib/design/cn'
import type { Locale } from '@/lib/i18n/types'
import { localePath } from '@/lib/i18n/utils'

type CourseViewProps = { course: Course; locale: Locale }

export const CourseView = ({ course, locale }: CourseViewProps) => {
  const hasFacts = course.facts.length > 0
  return (
    <PageContainer className='grid grid-cols-1 gap-20 pt-12 sm:pt-16 lg:gap-28'>
      <div
        className={cn(
          'grid grid-cols-1 items-start gap-x-16 gap-y-14',
          hasFacts && 'lg:grid-cols-[1.35fr_1fr]',
        )}
      >
        <div className='lg:@container'>
          <h1 className='text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl'>
            {course.title[locale]}
          </h1>
          <p className='mt-6 max-w-[58ch] text-lg leading-relaxed text-pretty sm:text-xl sm:leading-relaxed'>
            {course.summary[locale]}
          </p>
          <div className='mt-8'>
            <CourseAction
              courseId={course.id}
              lessons={openLessons(moduleRefs(course), locale)}
              locale={locale}
            />
          </div>
          <p className='mt-10 max-w-[62ch] border-l-2 pl-5 text-sm leading-relaxed text-pretty text-muted-foreground'>
            {course.notice[locale]}
          </p>
        </div>
        {hasFacts ? <CourseFacts course={course} locale={locale} /> : null}
      </div>
      <CourseMap course={course} locale={locale} />
      {course.exam ? (
        <ExamOffer
          courseId={course.id}
          title={course.exam.title[locale]}
          path={localePath(examPath(course.id), locale)}
          total={course.exam.length ?? course.exam.questions.length}
          locale={locale}
        />
      ) : null}
      <CourseProgress
        courseId={course.id}
        hasExam={course.exam !== undefined}
        locale={locale}
      />
    </PageContainer>
  )
}
