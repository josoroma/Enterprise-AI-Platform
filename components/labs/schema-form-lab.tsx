'use client'

import { LabFrame } from '@/components/labs/lab-frame'
import { LabGoal } from '@/components/labs/lab-goal'
import { SchemaFormAnswer } from '@/components/labs/schema-form-answer'
import { SchemaFormControls } from '@/components/labs/schema-form-controls'
import { SchemaFormPicks } from '@/components/labs/schema-form-picks'
import { SchemaFormSheet } from '@/components/labs/schema-form-sheet'
import { Button } from '@/components/ui/button'
import { useSchemaFormLab } from '@/hooks/use-schema-form-lab'
import { cn } from '@/lib/design/cn'
import { pick } from '@/lib/i18n/utils'
import { LAB_TEXT } from '@/lib/labs/constants'
import { SCHEMA_FORM_TEXT } from '@/lib/labs/schema-form/constants'
import type { LabProps } from '@/lib/labs/types'

export const SchemaFormLab = ({ spec, locale }: LabProps<'schema-form'>) => {
  const {
    narrow,
    wide,
    description,
    motion,
    panel,
    controls,
    picks,
    did,
    answer,
    goal,
    reading,
    isAtStart,
    onRestart,
  } = useSchemaFormLab({ spec, locale })
  const sheets = [
    { drawing: narrow, className: 'mx-auto max-w-md @[40rem]:hidden' },
    { drawing: wide, className: 'hidden @[40rem]:block' },
  ]
  return (
    <LabFrame
      locale={locale}
      title={pick(SCHEMA_FORM_TEXT.title, locale)}
      task={pick(SCHEMA_FORM_TEXT.task, locale)}
      reading={
        <>
          {/* The answer is beside the choice, and only this gets announced. */}
          {answer ? <span className='sr-only'>{answer.text} </span> : null}
          {reading}
        </>
      }
      simulated={pick(SCHEMA_FORM_TEXT.simulated, locale)}
      controls={
        <>
          <SchemaFormControls
            locale={locale}
            panel={panel}
            controls={controls}
            did={did}
            answer={answer}
          />
          <LabGoal {...goal} locale={locale} />
          <Button
            variant='outline'
            disabled={isAtStart}
            focusableWhenDisabled
            className='justify-self-start'
            onClick={onRestart}
          >
            {pick(LAB_TEXT.restart, locale)}
          </Button>
        </>
      }
    >
      <div className='@container'>
        {sheets.map(({ drawing, className }) => (
          <div key={drawing.frame.width} className={cn('relative', className)}>
            <SchemaFormSheet
              locale={locale}
              invoices={spec.invoices}
              drawing={drawing}
              description={description}
              moves={motion}
            />
            {picks ? (
              <SchemaFormPicks
                locale={locale}
                picks={picks}
                spots={drawing.spots}
              />
            ) : null}
          </div>
        ))}
        {answer && did === 'pick' ? (
          <SchemaFormAnswer answer={answer} className='mx-2 mt-4 sm:mx-0' />
        ) : null}
      </div>
    </LabFrame>
  )
}
