'use client'

import { BatchPlannerLegend } from '@/components/labs/batch-planner-legend'
import { BatchPlannerPrice } from '@/components/labs/batch-planner-price'
import { BatchPlannerTimeline } from '@/components/labs/batch-planner-timeline'
import { BatchPlannerVerdict } from '@/components/labs/batch-planner-verdict'
import { BatchPlannerWay } from '@/components/labs/batch-planner-way'
import { CaseStepper } from '@/components/labs/case-stepper'
import { LabFrame } from '@/components/labs/lab-frame'
import { LabGoal } from '@/components/labs/lab-goal'
import { Button } from '@/components/ui/button'
import { useBatchPlannerLab } from '@/hooks/use-batch-planner-lab'
import { BATCH_PLANNER_TEXT, FRAMES } from '@/lib/labs/batch-planner/constants'
import { LAB_TEXT } from '@/lib/labs/constants'
import type { LabProps } from '@/lib/labs/types'

/** The way to send a job is above the drawing, so a phone shows both. */
export const BatchPlannerLab = ({
  spec,
  locale,
}: LabProps<'batch-planner'>) => {
  const { casesRef, questionRef, cases, plan, timeline, verdict, ...lab } =
    useBatchPlannerLab({ spec, locale })
  return (
    <LabFrame
      locale={locale}
      title={BATCH_PLANNER_TEXT.title[locale]}
      task={BATCH_PLANNER_TEXT.task[locale]}
      question={
        <>
          <div ref={casesRef}>
            <CaseStepper
              {...cases}
              locale={locale}
              label={BATCH_PLANNER_TEXT.cases[locale]}
            />
          </div>
          <BatchPlannerWay
            questionRef={questionRef}
            locale={locale}
            plan={plan}
            intervals={spec.intervals}
            onPlanChange={lab.onPlanChange}
          />
        </>
      }
      controls={
        <>
          <LabGoal {...lab.goal} locale={locale} />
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
          {/* The verdict is on screen under the drawing, and this is announced. */}
          <span className='sr-only'>
            {verdict.headline} {verdict.text}{' '}
          </span>
          {lab.reading}
        </>
      }
      simulated={BATCH_PLANNER_TEXT.note[locale]}
    >
      <div className='@container'>
        <BatchPlannerTimeline
          {...timeline}
          frame={FRAMES.narrow}
          className='mx-auto w-full max-w-md text-[12.5px] @max-[19rem]:text-[14.8px] @xl:hidden'
        />
        <BatchPlannerTimeline
          {...timeline}
          frame={FRAMES.wide}
          className='hidden w-full text-[15px] @xl:block'
        />
        <BatchPlannerLegend locale={locale} />
        <div className='mt-5 grid grid-cols-[minmax(0,1fr)] gap-x-10 gap-y-5 px-2 sm:px-0 @xl:grid-cols-[minmax(0,1fr)_14rem]'>
          <BatchPlannerVerdict
            {...verdict}
            another={BATCH_PLANNER_TEXT.another[locale]}
            onAnother={lab.onAnother}
          />
          <BatchPlannerPrice {...lab.price} />
        </div>
      </div>
    </LabFrame>
  )
}
