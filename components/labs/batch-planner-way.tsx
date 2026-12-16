import type { RefObject } from 'react'

import { SegmentedControl } from '@/components/ui/segmented-control'
import type { Locale } from '@/lib/i18n/types'
import { BATCH_PLANNER_TEXT } from '@/lib/labs/batch-planner/constants'
import type { Plan } from '@/lib/labs/batch-planner/types'

type BatchPlannerWayProps = {
  questionRef: RefObject<HTMLParagraphElement | null>
  locale: Locale
  plan: Plan
  intervals: readonly number[]
  onPlanChange: (change: Partial<Plan>) => void
}

/**
 * In batches or one by one, and how often a batch leaves. With no batches the
 * interval leaves its room to a sentence, so the drawing stays in place.
 */
export const BatchPlannerWay = ({
  questionRef,
  locale,
  plan,
  intervals,
  onPlanChange,
}: BatchPlannerWayProps) => (
  <div className='flex flex-wrap gap-x-10 gap-y-3'>
    <div className='grid grow content-start gap-2 sm:grow-0'>
      <p
        ref={questionRef}
        tabIndex={-1}
        className='text-sm font-medium outline-none'
      >
        {BATCH_PLANNER_TEXT.question[locale]}
      </p>
      <SegmentedControl
        isBar
        label={BATCH_PLANNER_TEXT.question[locale]}
        value={plan.way}
        options={(['batch', 'direct'] as const).map((way) => ({
          value: way,
          label: BATCH_PLANNER_TEXT[way][locale],
        }))}
        onValueChange={(way) => onPlanChange({ way })}
      />
    </div>
    <div className='min-h-20 grow sm:grow-0'>
      {plan.way === 'batch' ? (
        <div className='grid gap-2'>
          <span aria-hidden className='text-sm font-medium'>
            {BATCH_PLANNER_TEXT.interval[locale]}
          </span>
          <SegmentedControl
            isBar
            label={BATCH_PLANNER_TEXT.interval[locale]}
            value={String(plan.interval)}
            options={intervals.map((hours) => ({
              value: String(hours),
              label: `${hours} h`,
            }))}
            onValueChange={(hours) => onPlanChange({ interval: Number(hours) })}
          />
        </div>
      ) : (
        <p className='max-w-64 pt-7 text-sm leading-relaxed text-pretty'>
          {BATCH_PLANNER_TEXT.noInterval[locale]}
        </p>
      )}
    </div>
  </div>
)
