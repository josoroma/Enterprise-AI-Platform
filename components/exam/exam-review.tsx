'use client'

import type { RefObject } from 'react'

import { LessonLink } from '@/components/exam/lesson-link'
import { QuestionCard } from '@/components/questions/question-card'
import { FlagIcon } from '@/components/ui/flag-icon'
import { SegmentedControl } from '@/components/ui/segmented-control'
import type { Source } from '@/lib/content/schema'
import { EXAM_TEXT } from '@/lib/exam/constants'
import type { ExamItem, ExamLesson, ExamScenario } from '@/lib/exam/types'
import type { Locale } from '@/lib/i18n/types'
import { fillText } from '@/lib/i18n/utils'
import type { ExamAttempt } from '@/lib/progress/schema'
import type { ReviewFilter } from '@/lib/progress/types'

type ExamReviewProps = {
  /** In the order of the attempt. */
  questions: ExamItem[]
  attempt: ExamAttempt
  lessons: ExamLesson[]
  scenarios: ExamScenario[]
  sources: Source[]
  filter: ReviewFilter
  counts: Record<ReviewFilter, number>
  listRef: RefObject<HTMLOListElement | null>
  isVisible: (question: ExamItem) => boolean
  locale: Locale
  onFilter: (filter: ReviewFilter) => void
}

/**
 * The questions again, with the answers given and why each option is right. The
 * filter stays in reach down the list, unless the window is too small or the
 * text too large for it. Links stop below it when focus scrolls to them.
 */
export const ExamReview = ({
  questions,
  attempt,
  lessons,
  scenarios,
  sources,
  filter,
  counts,
  listRef,
  isVisible,
  locale,
  onFilter,
}: ExamReviewProps) => {
  const label = (text: 'all' | 'missed' | 'marked', count: number) =>
    fillText(EXAM_TEXT[text][locale], { count })
  return (
    <section aria-labelledby='exam-review-title'>
      <h2
        id='exam-review-title'
        className='mb-3 text-2xl font-semibold tracking-tight'
      >
        {EXAM_TEXT.review[locale]}
      </h2>
      <div className='top-[calc(4rem+var(--header-top))] z-10 -mx-2 bg-background p-2 [@media(min-width:22rem)_and_(min-height:30rem)]:sticky'>
        <SegmentedControl
          label={EXAM_TEXT.show[locale]}
          value={filter}
          options={[
            { value: 'all', label: label('all', counts.all) },
            { value: 'missed', label: label('missed', counts.missed) },
            { value: 'flagged', label: label('marked', counts.flagged) },
          ]}
          isBar
          onValueChange={onFilter}
        />
      </div>
      <p aria-live='polite' className='leading-relaxed not-empty:mt-4'>
        {counts[filter] > 0
          ? null
          : EXAM_TEXT[filter === 'missed' ? 'noneMissed' : 'noneMarked'][
              locale
            ]}
      </p>
      <ol
        ref={listRef}
        className='mt-8 grid max-w-3xl scroll-mt-16 grid-cols-[minmax(0,1fr)] gap-14 [&_a]:scroll-mt-16'
      >
        {questions.map((question, index) => {
          const lesson = lessons.find(({ id }) => id === question.lessonId)
          const scenario = scenarios.find(
            ({ id }) => id === question.scenarioId,
          )
          return isVisible(question) ? (
            <li key={question.id}>
              {scenario ? (
                <p className='mb-3 text-sm font-medium text-muted-foreground'>
                  {scenario.title}
                </p>
              ) : null}
              <QuestionCard
                question={question}
                number={index + 1}
                terms={[]}
                sources={sources}
                locale={locale}
                chosen={attempt.answers[question.id] ?? []}
                isAnswered
              />
              <div className='mt-3 flex flex-wrap items-center gap-x-6 sm:pl-14'>
                {lesson ? (
                  <p className='flex flex-wrap items-center gap-x-2'>
                    {EXAM_TEXT.lesson[locale]}{' '}
                    <LessonLink lesson={lesson} locale={locale} />
                  </p>
                ) : null}
                {attempt.flagged.includes(question.id) ? (
                  <p className='flex min-h-11 items-center gap-2'>
                    <FlagIcon className='size-5 fill-current' />
                    {EXAM_TEXT.markedForReview[locale]}
                  </p>
                ) : null}
              </div>
            </li>
          ) : null
        })}
      </ol>
    </section>
  )
}
