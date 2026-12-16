'use client'

import { CostMeterDrawing } from '@/components/labs/cost-meter-drawing'
import { CostMeterNotes } from '@/components/labs/cost-meter-notes'
import { CostMeterOrder } from '@/components/labs/cost-meter-order'
import { CostMeterRequest } from '@/components/labs/cost-meter-request'
import { LabFrame } from '@/components/labs/lab-frame'
import { LabGoal } from '@/components/labs/lab-goal'
import { LabStepper } from '@/components/labs/lab-stepper'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { Slider } from '@/components/ui/slider'
import { useCostMeterLab } from '@/hooks/use-cost-meter-lab'
import { COST_METER_TEXT as TEXT } from '@/lib/labs/cost-meter/constants'
import type { LabProps } from '@/lib/labs/types'

export const CostMeterLab = ({ spec, locale }: LabProps<'cost-meter'>) => {
  const { jobs, request, drawing, line, volume, months, order, ...lab } =
    useCostMeterLab({ spec, locale })
  return (
    <LabFrame
      locale={locale}
      title={TEXT.title[locale]}
      task={TEXT.task[locale]}
      reading={lab.reading}
      simulated={lab.simulated}
      question={
        jobs.options.length > 1 ? (
          // As a bar it is a row shorter on a phone, so the chart is in view.
          <div className='grid grid-cols-[minmax(0,1fr)] gap-2'>
            <span aria-hidden className='text-sm font-medium'>
              {TEXT.job[locale]}
            </span>
            <SegmentedControl
              isBar
              label={TEXT.job[locale]}
              value={jobs.value}
              options={jobs.options}
              onValueChange={jobs.onValueChange}
            />
            {jobs.note ? <p className='text-sm'>{jobs.note}</p> : null}
          </div>
        ) : null
      }
      controls={<LabGoal {...lab.goal} locale={locale} />}
    >
      {/* First what the task asks for: the chart, the volume and what each
          plan costs there. Then the request, whose price turns the lines. */}
      <div className='@container/lab grid grid-cols-[minmax(0,1fr)] gap-3 @[38rem]/lab:gap-7'>
        <div className='grid grid-cols-[minmax(0,1fr)] items-start gap-x-7 gap-y-3 @[38rem]/lab:grid-cols-[minmax(0,1fr)_17.5rem]'>
          <div className='grid grid-cols-[minmax(0,1fr)] gap-3'>
            <div className='mx-auto w-full max-w-md @[38rem]/lab:max-w-none'>
              <CostMeterDrawing {...drawing} locale={locale} line={line} />
            </div>
            <div className='grid grid-cols-[minmax(0,1fr)] gap-2 px-2 sm:px-0'>
              <LabStepper
                {...volume}
                locale={locale}
                label={TEXT.volume[locale]}
                back={TEXT.fewer[locale]}
                forward={TEXT.more[locale]}
              />
              {months ? (
                <Slider
                  {...months}
                  label={TEXT.months[locale]}
                  min={1}
                  locale={locale}
                />
              ) : null}
              <p className='text-sm leading-relaxed text-pretty text-muted-foreground'>
                {TEXT.hint[locale]}
              </p>
            </div>
          </div>
          <div>
            <CostMeterOrder {...order} />
            <div className='px-2 @[38rem]/lab:hidden'>
              <CostMeterNotes title={TEXT.notes[locale]} rows={order.rows} />
            </div>
          </div>
        </div>
        {request ? (
          <div className='px-2 sm:px-0'>
            <CostMeterRequest {...request} locale={locale} />
          </div>
        ) : null}
      </div>
    </LabFrame>
  )
}
