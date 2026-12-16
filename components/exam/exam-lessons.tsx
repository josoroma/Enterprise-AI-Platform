import { LessonLink } from '@/components/exam/lesson-link'
import { EXAM_TEXT } from '@/lib/exam/constants'
import type { AreaGrade } from '@/lib/exam/types'
import type { Locale } from '@/lib/i18n/types'
import { fillText } from '@/lib/i18n/utils'

type ExamLessonsProps = { areas: AreaGrade[]; locale: Locale }

/** Where to study what was missed, area by area. */
export const ExamLessons = ({ areas, locale }: ExamLessonsProps) => {
  const toReview = areas.filter((area) => area.review.length > 0)
  if (toReview.length === 0) return null
  return (
    <section aria-labelledby='exam-lessons-title'>
      <h2
        id='exam-lessons-title'
        className='text-2xl font-semibold tracking-tight'
      >
        {EXAM_TEXT.toReview[locale]}
      </h2>
      <ul className='mt-6 border-b'>
        {toReview.map((area) => (
          <li
            key={area.id}
            className='grid grid-cols-1 gap-x-16 gap-y-2 border-t py-5 lg:grid-cols-[1fr_2fr]'
          >
            <h3 className='text-lg leading-snug font-semibold text-pretty lg:py-2'>
              {area.title}
            </h3>
            <ul className='grid grid-cols-1 gap-2'>
              {area.review.map(({ lesson, missed }) => (
                <li
                  key={lesson.id}
                  className='flex flex-wrap items-center justify-between gap-x-6'
                >
                  <span className='flex-[1_1_12rem]'>
                    <LessonLink lesson={lesson} locale={locale} />
                  </span>
                  <span className='text-sm text-muted-foreground tabular-nums'>
                    {fillText(EXAM_TEXT.missedCount[locale], { count: missed })}
                  </span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  )
}
