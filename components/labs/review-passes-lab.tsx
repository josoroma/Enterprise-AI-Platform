'use client'

import { LabFrame } from '@/components/labs/lab-frame'
import { LabGoal } from '@/components/labs/lab-goal'
import { LabPicker } from '@/components/labs/lab-picker'
import { ReviewPassesDrawing } from '@/components/labs/review-passes-drawing'
import { ReviewPassesLegend } from '@/components/labs/review-passes-legend'
import { ReviewPassesResults } from '@/components/labs/review-passes-results'
import { ReviewPassesSession } from '@/components/labs/review-passes-session'
import { Button } from '@/components/ui/button'
import { useReviewPassesLab } from '@/hooks/use-review-passes-lab'
import { LAB_TEXT } from '@/lib/labs/constants'
import { REVIEW_PASSES_TEXT } from '@/lib/labs/review-passes/constants'
import type { LabProps } from '@/lib/labs/types'

/** The files as one column of rows, so their names fit and the middle is one. */
export const ReviewPassesLab = ({
  spec,
  locale,
}: LabProps<'review-passes'>) => {
  const { ways, reviewers, drawing, session, results, goal, ...lab } =
    useReviewPassesLab({ spec, locale })
  return (
    <LabFrame
      locale={locale}
      title={REVIEW_PASSES_TEXT.title[locale]}
      task={
        REVIEW_PASSES_TEXT[reviewers ? 'taskReviewer' : 'taskPasses'][locale]
      }
      question={
        <>
          <LabPicker
            {...ways}
            locale={locale}
            label={REVIEW_PASSES_TEXT.ways[locale]}
          />
          {reviewers ? (
            <LabPicker
              {...reviewers}
              locale={locale}
              label={REVIEW_PASSES_TEXT.reviewers[locale]}
            />
          ) : null}
        </>
      }
      controls={
        <>
          <LabGoal {...goal} locale={locale} />
          <Button
            variant='outline'
            className='justify-self-start'
            disabled={lab.isAtStart}
            focusableWhenDisabled
            onClick={lab.onRestart}
          >
            {LAB_TEXT.restart[locale]}
          </Button>
        </>
      }
      reading={
        <>
          {/* The count is on screen over the list, and this is announced. */}
          <span className='sr-only'>{results.headline}. </span>
          {lab.reading}
        </>
      }
      simulated={lab.note}
    >
      <div className='@container'>
        <div className='mx-auto grid max-w-md grid-cols-[minmax(0,1fr)] gap-x-8 gap-y-5 @[40rem]:max-w-none @[40rem]:grid-cols-[minmax(0,21rem)_minmax(0,1fr)]'>
          <div className='grid grid-cols-[minmax(0,1fr)] content-start gap-3'>
            {session ? <ReviewPassesSession {...session} /> : null}
            <ReviewPassesDrawing {...drawing} />
            <ReviewPassesLegend locale={locale} />
          </div>
          <ReviewPassesResults {...results} />
        </div>
      </div>
    </LabFrame>
  )
}
