'use client'

import { LabFrame } from '@/components/labs/lab-frame'
import { LabGoal } from '@/components/labs/lab-goal'
import { NextTokenAnswer } from '@/components/labs/next-token-answer'
import { NextTokenStairs } from '@/components/labs/next-token-stairs'
import { NextTokenTexts } from '@/components/labs/next-token-texts'
import { Button } from '@/components/ui/button'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { Slider } from '@/components/ui/slider'
import { useNextTokenLab } from '@/hooks/use-next-token-lab'
import { NEXT_TOKEN_TEXT } from '@/lib/labs/next-token/constants'
import type { LabProps } from '@/lib/labs/types'

export const NextTokenLab = ({ spec, locale }: LabProps<'next-token'>) => {
  const { asking, writing, dials, goal, reading } = useNextTokenLab({
    spec,
    locale,
  })

  return (
    <LabFrame
      locale={locale}
      title={NEXT_TOKEN_TEXT.title[spec.mode][locale]}
      task={NEXT_TOKEN_TEXT.task[spec.mode][locale]}
      reading={reading}
      simulated={NEXT_TOKEN_TEXT.simulated[spec.mode][locale]}
      question={
        asking ? (
          <>
            {asking.texts.length > 1 ? (
              <SegmentedControl
                isBar
                label={NEXT_TOKEN_TEXT.texts[locale]}
                options={asking.texts}
                value={asking.textId}
                onValueChange={asking.onTextChange}
              />
            ) : null}
            <NextTokenAnswer {...asking.answer} locale={locale} />
            <div className='flex flex-wrap gap-3'>
              <Button onClick={asking.onAsk}>
                {NEXT_TOKEN_TEXT.once[locale]}
              </Button>
              <Button variant='secondary' onClick={asking.onAskBatch}>
                {NEXT_TOKEN_TEXT.batch[locale]}
              </Button>
            </div>
          </>
        ) : null
      }
      controls={
        goal ? (
          <>
            <div className='@container'>
              <div className='grid grid-cols-[minmax(0,1fr)] gap-x-8 gap-y-2 @xl:grid-cols-[repeat(auto-fit,minmax(0,1fr))]'>
                {dials.map(({ id, ...dial }) => (
                  <Slider key={id} {...dial} locale={locale} />
                ))}
              </div>
            </div>
            <LabGoal {...goal} locale={locale} />
          </>
        ) : null
      }
    >
      <div className='@container grid gap-4'>
        {asking ? <NextTokenStairs {...asking.stairs} /> : null}
        {writing ? <NextTokenTexts {...writing} locale={locale} /> : null}
        <p className='px-2 text-sm leading-relaxed text-pretty text-muted-foreground sm:px-0'>
          {asking ? asking.legend : NEXT_TOKEN_TEXT.tilesLegend[locale]}
        </p>
      </div>
    </LabFrame>
  )
}
