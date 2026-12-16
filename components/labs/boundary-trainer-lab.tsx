'use client'

import { BoundaryTrainerDrawing } from '@/components/labs/boundary-trainer-drawing'
import { BoundaryTrainerHistory } from '@/components/labs/boundary-trainer-history'
import { BoundaryTrainerKey } from '@/components/labs/boundary-trainer-key'
import { BoundaryTrainerScores } from '@/components/labs/boundary-trainer-scores'
import { LabFrame } from '@/components/labs/lab-frame'
import { LabGoal } from '@/components/labs/lab-goal'
import { LabStepper } from '@/components/labs/lab-stepper'
import { Button } from '@/components/ui/button'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { Switch } from '@/components/ui/switch'
import { useBoundaryTrainerLab } from '@/hooks/use-boundary-trainer-lab'
import { BOUNDARY_TRAINER_TEXT } from '@/lib/labs/boundary-trainer/constants'
import { nameBoth } from '@/lib/labs/boundary-trainer/view'
import type { LabProps } from '@/lib/labs/types'

export const BoundaryTrainerLab = ({
  spec,
  locale,
}: LabProps<'boundary-trainer'>) => {
  const lab = useBoundaryTrainerLab({ spec, locale })
  return (
    <LabFrame
      locale={locale}
      title={BOUNDARY_TRAINER_TEXT.title[locale]}
      task={
        BOUNDARY_TRAINER_TEXT[spec.missing ? 'taskMissing' : 'task'][locale]
      }
      reading={lab.reading}
      simulated={BOUNDARY_TRAINER_TEXT.simulated[locale]}
      controls={
        <>
          {spec.missing ? (
            <SegmentedControl
              label={BOUNDARY_TRAINER_TEXT.trainWith[locale]}
              value={lab.withBoth ? 'both' : 'first'}
              options={[
                { value: 'first', label: spec.missing.first[locale] },
                { value: 'both', label: nameBoth(spec, locale) },
              ]}
              onValueChange={(value) => lab.onGroupsChange(value === 'both')}
            />
          ) : null}
          <LabStepper
            {...lab.stepper}
            locale={locale}
            label={BOUNDARY_TRAINER_TEXT.step[locale]}
          />
          {spec.missing ? null : (
            <div className='flex flex-wrap items-center gap-x-8 gap-y-3'>
              <div className='w-full sm:w-72'>
                <Switch
                  label={BOUNDARY_TRAINER_TEXT.test[locale]}
                  checked={lab.isTesting}
                  onCheckedChange={lab.onTestingChange}
                />
              </div>
              <Button
                variant='outline'
                disabled={!lab.isChanged}
                focusableWhenDisabled
                onClick={lab.onRestore}
              >
                {BOUNDARY_TRAINER_TEXT.putBack[locale]}
              </Button>
            </div>
          )}
          <LabGoal {...lab.goal} locale={locale} />
        </>
      }
    >
      <div className='@container/lab'>
        {/* On a phone the key goes first, so the line stays in sight of the steps. */}
        <div className='grid grid-cols-[minmax(0,1fr)] gap-x-8 gap-y-4 @2xl/lab:grid-cols-[minmax(0,27.5rem)_minmax(13rem,1fr)] @2xl/lab:grid-rows-[auto_auto_1fr] @2xl/lab:gap-y-5'>
          <div className='mx-auto w-full max-w-[27.5rem] px-2 @2xl/lab:col-start-2 @2xl/lab:row-start-2 @2xl/lab:px-0'>
            <BoundaryTrainerKey
              locale={locale}
              hasLabels={spec.missing === undefined}
            />
          </div>
          <div className='mx-auto grid w-full max-w-[27.5rem] content-start gap-2 @2xl/lab:col-start-1 @2xl/lab:row-span-3 @2xl/lab:row-start-1'>
            <BoundaryTrainerDrawing
              {...lab.drawing}
              spec={spec}
              locale={locale}
            />
            {lab.hint ? (
              <p className='min-h-[4lh] px-2 text-sm leading-snug text-muted-foreground @min-[18.5rem]/lab:min-h-[2lh] @2xl/lab:px-7'>
                {lab.hint.map((line) => (
                  <span key={line} className='block text-pretty'>
                    {line}
                  </span>
                ))}
              </p>
            ) : null}
          </div>
          <div className='mx-auto w-full max-w-[27.5rem] px-2 @2xl/lab:col-start-2 @2xl/lab:row-start-1 @2xl/lab:px-0 @2xl/lab:pt-6'>
            <BoundaryTrainerScores scores={lab.scores} locale={locale} />
          </div>
          <div className='hidden @2xl/lab:col-start-2 @2xl/lab:row-start-3 @2xl/lab:block'>
            <BoundaryTrainerHistory
              title={BOUNDARY_TRAINER_TEXT.history[locale]}
              history={lab.history}
            />
          </div>
        </div>
      </div>
    </LabFrame>
  )
}
