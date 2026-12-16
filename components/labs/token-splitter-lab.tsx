'use client'

import { LabFrame } from '@/components/labs/lab-frame'
import { LabGoal } from '@/components/labs/lab-goal'
import { LabStepper } from '@/components/labs/lab-stepper'
import { TokenSplitterDrawing } from '@/components/labs/token-splitter-drawing'
import { TokenSplitterStats } from '@/components/labs/token-splitter-stats'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { TextField } from '@/components/ui/text-field'
import { useTokenSplitterLab } from '@/hooks/use-token-splitter-lab'
import { fillText } from '@/lib/i18n/utils'
import {
  MAX_TEXT_LENGTH,
  TOKEN_SPLITTER_TEXT,
} from '@/lib/labs/token-splitter/constants'
import type { LabProps } from '@/lib/labs/types'

export const TokenSplitterLab = ({
  spec,
  locale,
}: LabProps<'token-splitter'>) => {
  const {
    drawing,
    legend,
    stats,
    stepper,
    samples,
    field,
    goal,
    reading,
    simulated,
  } = useTokenSplitterLab({ spec, locale })

  return (
    <LabFrame
      locale={locale}
      title={TOKEN_SPLITTER_TEXT.title[locale]}
      task={TOKEN_SPLITTER_TEXT.task[locale]}
      reading={reading}
      simulated={simulated}
      controls={
        <>
          <LabStepper
            {...stepper}
            locale={locale}
            label={TOKEN_SPLITTER_TEXT.steps[locale]}
            back={TOKEN_SPLITTER_TEXT.previous[locale]}
            forward={TOKEN_SPLITTER_TEXT.next[locale]}
          />
          <SegmentedControl
            {...samples}
            label={TOKEN_SPLITTER_TEXT.samples[locale]}
          />
          <div className='max-w-lg'>
            <TextField
              {...field}
              label={TOKEN_SPLITTER_TEXT.field[locale]}
              description={fillText(TOKEN_SPLITTER_TEXT.fieldHelp[locale], {
                max: MAX_TEXT_LENGTH,
              })}
              maxLength={MAX_TEXT_LENGTH}
              autoCapitalize='none'
              autoComplete='off'
              spellCheck={false}
            />
          </div>
          <LabGoal {...goal} locale={locale} />
        </>
      }
    >
      <div className='grid gap-5'>
        <TokenSplitterDrawing {...drawing} />
        <div className='grid gap-5 px-2 sm:px-0'>
          <p className='text-sm leading-relaxed text-pretty text-muted-foreground'>
            {legend}
          </p>
          <TokenSplitterStats stats={stats} locale={locale} />
        </div>
      </div>
    </LabFrame>
  )
}
