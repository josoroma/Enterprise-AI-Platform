'use client'

import { DriftMonitorDrawing } from '@/components/labs/drift-monitor-drawing'
import { DriftMonitorKey } from '@/components/labs/drift-monitor-key'
import { DriftMonitorPolicy } from '@/components/labs/drift-monitor-policy'
import { DriftMonitorTotals } from '@/components/labs/drift-monitor-totals'
import { LabFrame } from '@/components/labs/lab-frame'
import { LabGoal } from '@/components/labs/lab-goal'
import { LabStepper } from '@/components/labs/lab-stepper'
import { Button } from '@/components/ui/button'
import { PlayIcon } from '@/components/ui/play-icon'
import { useDriftMonitorLab } from '@/hooks/use-drift-monitor-lab'
import { DRIFT_MONITOR_TEXT } from '@/lib/labs/drift-monitor/constants'
import type { LabProps } from '@/lib/labs/types'

export const DriftMonitorLab = ({
  spec,
  locale,
}: LabProps<'drift-monitor'>) => {
  const {
    about,
    drawing,
    policy,
    stepper,
    goal,
    totals,
    reading,
    simulated,
    onPlay,
  } = useDriftMonitorLab({ spec, locale })

  return (
    <LabFrame
      locale={locale}
      title={DRIFT_MONITOR_TEXT.title[locale]}
      task={DRIFT_MONITOR_TEXT.task[locale]}
      reading={reading}
      simulated={simulated}
      controls={
        <div className='@container'>
          <div className='grid grid-cols-[minmax(0,1fr)] gap-x-10 gap-y-5 @2xl:grid-cols-2'>
            <div className='grid grid-cols-[minmax(0,1fr)] content-start gap-4'>
              <DriftMonitorPolicy {...policy} locale={locale} />
              <Button className='justify-self-start' onClick={onPlay}>
                <PlayIcon className='size-4' />
                {DRIFT_MONITOR_TEXT.play[locale]}
              </Button>
              <LabStepper
                {...stepper}
                locale={locale}
                label={DRIFT_MONITOR_TEXT.week[locale]}
                back={DRIFT_MONITOR_TEXT.previous[locale]}
                forward={DRIFT_MONITOR_TEXT.next[locale]}
              />
            </div>
            <div className='grid grid-cols-[minmax(0,1fr)] content-start gap-5'>
              <LabGoal {...goal} locale={locale} />
              {totals.length > 0 ? (
                <DriftMonitorTotals totals={totals} locale={locale} />
              ) : null}
            </div>
          </div>
        </div>
      }
    >
      <div className='grid grid-cols-[minmax(0,1fr)] gap-4'>
        <p className='max-w-[68ch] px-2 text-sm leading-relaxed text-pretty sm:px-0'>
          {about}
        </p>
        <DriftMonitorDrawing {...drawing} locale={locale} />
        <DriftMonitorKey locale={locale} />
      </div>
    </LabFrame>
  )
}
