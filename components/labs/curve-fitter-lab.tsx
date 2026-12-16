'use client'

import { CurveFitterErrors } from '@/components/labs/curve-fitter-errors'
import { CurveFitterPlot } from '@/components/labs/curve-fitter-plot'
import { CurveFitterStats } from '@/components/labs/curve-fitter-stats'
import { LabFrame } from '@/components/labs/lab-frame'
import { LabGoal } from '@/components/labs/lab-goal'
import { Button } from '@/components/ui/button'
import { Slider } from '@/components/ui/slider'
import { useCurveFitterLab } from '@/hooks/use-curve-fitter-lab'
import {
  CURVE_FITTER_TEXT,
  MAX_COMPLEXITY,
} from '@/lib/labs/curve-fitter/constants'
import type { LabProps } from '@/lib/labs/types'

export const CurveFitterLab = ({ spec, locale }: LabProps<'curve-fitter'>) => {
  const { task, plot, errors, stats, slider, reveal, goal, reading } =
    useCurveFitterLab({ spec, locale })

  return (
    <LabFrame
      locale={locale}
      title={CURVE_FITTER_TEXT.title[locale]}
      task={task}
      reading={reading}
      simulated={CURVE_FITTER_TEXT.simulated[locale]}
      controls={
        <>
          <Button
            variant='secondary'
            className='justify-self-start'
            disabled={reveal.isDone}
            focusableWhenDisabled
            onClick={reveal.onReveal}
          >
            {reveal.label}
          </Button>
          <LabGoal {...goal} locale={locale} />
        </>
      }
    >
      <div className='@container'>
        {/* The slider follows the error chart because it is the axis of it. */}
        <div className='mx-auto grid max-w-sm grid-cols-[minmax(0,1fr)] gap-x-6 gap-y-3 @min-[39rem]:max-w-none @min-[39rem]:grid-cols-[minmax(0,376fr)_minmax(0,264fr)]'>
          <CurveFitterPlot {...plot} />
          <div className='grid content-between gap-3'>
            <CurveFitterStats {...stats} locale={locale} />
            <div className='grid gap-1'>
              <CurveFitterErrors {...errors} />
              <Slider
                {...slider}
                label={CURVE_FITTER_TEXT.complexity[locale]}
                min={1}
                max={MAX_COMPLEXITY}
                locale={locale}
              />
            </div>
          </div>
        </div>
      </div>
    </LabFrame>
  )
}
