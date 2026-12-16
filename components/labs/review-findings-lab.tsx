'use client'

import { CaseStepper } from '@/components/labs/case-stepper'
import { LabFrame } from '@/components/labs/lab-frame'
import { LabGoal } from '@/components/labs/lab-goal'
import { LabPicker } from '@/components/labs/lab-picker'
import { ReviewFindingsVerdict } from '@/components/labs/review-findings-verdict'
import { ReviewFindingsWeek } from '@/components/labs/review-findings-week'
import { Button } from '@/components/ui/button'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { useReviewFindingsLab } from '@/hooks/use-review-findings-lab'
import { LAB_TEXT } from '@/lib/labs/constants'
import { REVIEW_FINDINGS_TEXT } from '@/lib/labs/review-findings/constants'
import type { LabProps } from '@/lib/labs/types'

/**
 * A week of findings the team reads in order until the false alarms tire it.
 * First the reader can only silence things, and then rewrites an instruction.
 * What is written comes over the drawing today and under it later, so on a phone
 * each choice has what it changes next to it.
 */
export const ReviewFindingsLab = ({
  spec,
  locale,
}: LabProps<'review-findings'>) => {
  const { casesRef, weekRef, cases, week, choices, goal, ...lab } =
    useReviewFindingsLab({ spec, locale })
  return (
    <LabFrame
      locale={locale}
      title={REVIEW_FINDINGS_TEXT.title[locale]}
      task={lab.task}
      question={
        <>
          <div ref={casesRef}>
            <CaseStepper
              {...cases}
              locale={locale}
              label={REVIEW_FINDINGS_TEXT.cases[locale]}
            />
          </div>
          {lab.step === 'today' ? (
            <SegmentedControl
              {...choices.line}
              onValueChange={lab.onLineChange}
            />
          ) : null}
        </>
      }
      controls={
        <>
          {lab.step === 'later' ? (
            <LabPicker
              {...choices.wording}
              locale={locale}
              onValueChange={lab.onWordingChange}
            />
          ) : null}
          {lab.verdict ? <ReviewFindingsVerdict verdict={lab.verdict} /> : null}
          <LabGoal {...goal} locale={locale} />
          <div className='flex flex-wrap gap-3'>
            {lab.onAnother ? (
              <Button onClick={lab.onAnother}>
                {REVIEW_FINDINGS_TEXT.another[locale]}
              </Button>
            ) : null}
            <Button
              variant='outline'
              disabled={lab.isAtStart}
              focusableWhenDisabled
              onClick={lab.onRestart}
            >
              {LAB_TEXT.restart[locale]}
            </Button>
          </div>
        </>
      }
      reading={
        <>
          {lab.verdict ? (
            <span className='sr-only'>{lab.verdict.text} </span>
          ) : null}
          {lab.reading}
        </>
      }
      simulated={lab.note}
    >
      <ReviewFindingsWeek
        {...week}
        locale={locale}
        weekRef={weekRef}
        onCategoryChange={lab.onCategoryChange}
      />
    </LabFrame>
  )
}
