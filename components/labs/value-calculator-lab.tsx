'use client'

import { LabFrame } from '@/components/labs/lab-frame'
import { LabGoal } from '@/components/labs/lab-goal'
import { ValueCalculatorBoard } from '@/components/labs/value-calculator-board'
import { ValueCalculatorPayback } from '@/components/labs/value-calculator-payback'
import { Button } from '@/components/ui/button'
import { Slider } from '@/components/ui/slider'
import { useValueCalculatorLab } from '@/hooks/use-value-calculator-lab'
import type { LabProps } from '@/lib/labs/types'
import { VALUE_CALCULATOR_TEXT } from '@/lib/labs/value-calculator/constants'

export const ValueCalculatorLab = ({
  spec,
  locale,
}: LabProps<'value-calculator'>) => {
  const { board, sliders, goal, payback, reading, ...lab } =
    useValueCalculatorLab({ spec, locale })
  return (
    <LabFrame
      locale={locale}
      title={VALUE_CALCULATOR_TEXT.title[locale]}
      task={VALUE_CALCULATOR_TEXT.task[locale]}
      reading={reading}
      simulated={VALUE_CALCULATOR_TEXT.simulated[locale]}
      controls={
        // The four sliders go first, so a phone shows each one together with
        // the drawing it changes.
        <div className='@container grid grid-cols-[minmax(0,1fr)] gap-6'>
          <div className='grid gap-x-12 gap-y-3 @xl:grid-cols-2'>
            {sliders.map((slider) => (
              <Slider
                key={slider.id}
                {...slider}
                locale={locale}
                onValueChange={(value) => lab.onLevelChange(slider.id, value)}
              />
            ))}
          </div>
          <div className='grid justify-items-start gap-x-12 gap-y-3 @2xl:grid-cols-[minmax(0,1fr)_auto] @2xl:items-end'>
            <LabGoal {...goal} locale={locale} onGuess={lab.onGuess} />
            <Button
              variant='outline'
              disabled={lab.isAtStart}
              focusableWhenDisabled
              onClick={lab.onReset}
            >
              {VALUE_CALCULATOR_TEXT.reset[locale]}
            </Button>
          </div>
          {payback ? (
            <ValueCalculatorPayback locale={locale} payback={payback} />
          ) : null}
        </div>
      }
    >
      <ValueCalculatorBoard locale={locale} board={board} />
    </LabFrame>
  )
}
