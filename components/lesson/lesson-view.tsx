import { PageContainer } from '@/components/layout/page-container'
import { LessonHeader } from '@/components/lesson/lesson-header'
import { LessonOutline } from '@/components/lesson/lesson-outline'
import { LessonOutlineMenu } from '@/components/lesson/lesson-outline-menu'
import { LessonPager } from '@/components/lesson/lesson-pager'
import { LessonPart } from '@/components/lesson/lesson-part'
import { LessonSection } from '@/components/lesson/lesson-section'
import { LessonSources } from '@/components/lesson/lesson-sources'
import { LessonTakeaways } from '@/components/lesson/lesson-takeaways'
import { LessonTerms } from '@/components/lesson/lesson-terms'
import { Flashcards } from '@/components/questions/flashcards'
import { Practice } from '@/components/questions/practice'
import { Quiz } from '@/components/questions/quiz'
import { moduleRefs, neighbors } from '@/lib/catalog/utils'
import type { Course, Lesson, Module } from '@/lib/content/schema'
import { citedSources } from '@/lib/content/utils'
import type { Locale } from '@/lib/i18n/types'
import { fillText } from '@/lib/i18n/utils'
import { lessonOutline } from '@/lib/lesson/utils'
import {
  FLASHCARD_TEXT,
  PRACTICE_TEXT,
  QUIZ_TEXT,
} from '@/lib/questions/constants'
import { reviewObjectives } from '@/lib/questions/utils'

type LessonViewProps = {
  course: Course
  module: Module
  lesson: Lesson
  locale: Locale
}

/**
 * The explanation, then what to keep, then recall with help (practice and
 * cards) before recall without it (the quiz).
 */
export const LessonView = ({
  course,
  module: unit,
  lesson,
  locale,
}: LessonViewProps) => {
  const sources = citedSources(lesson, course.sources)
  const outline = lessonOutline(lesson, sources, locale)
  const lessonKey = { courseId: course.id, lessonId: lesson.id }
  const shared = { terms: lesson.terms, sources, locale }
  return (
    <PageContainer className='pt-6 pb-20 sm:pt-10 sm:pb-28'>
      <article>
        <LessonHeader
          course={course}
          module={unit}
          lesson={lesson}
          sources={sources}
          locale={locale}
        />
        <LessonOutlineMenu entries={outline} locale={locale} />
        <div className='mt-14 lg:mt-20 lg:grid lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-14'>
          <LessonOutline entries={outline} locale={locale} />
          <div className='grid grid-cols-[minmax(0,1fr)] gap-16 sm:gap-20'>
            {lesson.sections.map((section) => (
              <LessonSection key={section.id} section={section} {...shared} />
            ))}
            <LessonPart part='takeaways' locale={locale}>
              <LessonTakeaways
                lesson={lesson}
                sources={sources}
                locale={locale}
              />
            </LessonPart>
            <LessonPart
              part='practice'
              intro={PRACTICE_TEXT.intro[locale]}
              locale={locale}
            >
              <Practice
                lessonKey={lessonKey}
                questions={lesson.practice}
                {...shared}
              />
            </LessonPart>
            <LessonPart
              part='flashcards'
              intro={FLASHCARD_TEXT.intro[locale]}
              locale={locale}
            >
              <Flashcards
                lessonKey={lessonKey}
                cards={lesson.flashcards}
                locale={locale}
              />
            </LessonPart>
            <LessonPart
              part='quiz'
              intro={fillText(QUIZ_TEXT.intro[locale], {
                total: lesson.quiz.length,
              })}
              locale={locale}
            >
              <Quiz
                lessonKey={lessonKey}
                questions={lesson.quiz}
                objectives={reviewObjectives(lesson, locale)}
                hasExam={course.blueprint !== undefined}
                {...shared}
              />
            </LessonPart>
            <LessonPart part='terms' locale={locale}>
              <LessonTerms {...shared} />
            </LessonPart>
            {sources.length > 0 ? (
              <LessonPart part='sources' locale={locale}>
                <LessonSources
                  sources={sources}
                  reviewed={lesson.reviewed}
                  locale={locale}
                />
              </LessonPart>
            ) : null}
            <LessonPager
              course={course}
              {...neighbors(moduleRefs(course), lesson.id)}
              locale={locale}
            />
          </div>
        </div>
      </article>
    </PageContainer>
  )
}
