'use client'

import { ConfidenceReviewKey } from '@/components/labs/confidence-review-key'
import { ConfidenceReviewMeter } from '@/components/labs/confidence-review-meter'
import { ConfidenceReviewRow } from '@/components/labs/confidence-review-row'
import { LabFrame } from '@/components/labs/lab-frame'
import { LabGoal } from '@/components/labs/lab-goal'
import { Button } from '@/components/ui/button'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { useConfidenceReviewLab } from '@/hooks/use-confidence-review-lab'
import {
  CONFIDENCE_REVIEW_TEXT,
  KINDS,
} from '@/lib/labs/confidence-review/constants'
import { LAB_TEXT } from '@/lib/labs/constants'
import type { LabProps } from '@/lib/labs/types'

/**
 * Each group has its slider right over its drawing, so the thumb holds the line
 * that sends what is left of it to a person.
 */
export const ConfidenceReviewLab = ({
  spec,
  locale,
}: LabProps<'confidence-review'>) => {
  const { sample, reach, average, rows, meter, goal, ...lab } =
    useConfidenceReviewLab({ spec, locale })
  return (
    <LabFrame
      locale={locale}
      title={CONFIDENCE_REVIEW_TEXT.title[locale]}
      task={KINDS[spec.by].task[locale]}
      question={
        <div className='flex flex-wrap gap-x-10 gap-y-4'>
          <SegmentedControl {...sample} />
          <SegmentedControl {...reach} />
        </div>
      }
      controls={
        <>
          <LabGoal {...goal} locale={locale} />
          <div className='flex flex-wrap gap-x-4 gap-y-3'>
            <Button
              disabled={lab.isUsed}
              focusableWhenDisabled
              onClick={lab.onUse}
            >
              {CONFIDENCE_REVIEW_TEXT.use[locale]}
            </Button>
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
      reading={lab.reading}
      simulated={lab.note}
    >
      <div className='@container'>
        <div className='flex flex-wrap items-end justify-between gap-x-8 gap-y-3'>
          <p className='flex items-center gap-3'>
            <span className='shrink-0 text-5xl leading-none font-semibold tracking-tight tabular-nums'>
              {average.share}
            </span>
            <span className='max-w-[26ch] text-sm leading-snug text-pretty'>
              {average.text}
            </span>
          </p>
          <ConfidenceReviewKey locale={locale} />
        </div>
        <div className='mt-5 grid grid-cols-[minmax(0,1fr)] gap-5 @[40rem]:gap-4'>
          {rows.map((row) => (
            <ConfidenceReviewRow
              key={row.id}
              {...row}
              locale={locale}
              onThresholdChange={lab.onThresholdChange}
            />
          ))}
        </div>
        <ConfidenceReviewMeter {...meter} />
      </div>
    </LabFrame>
  )
}
