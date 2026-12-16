'use client'

import { CaseStepper } from '@/components/labs/case-stepper'
import { LabFrame } from '@/components/labs/lab-frame'
import { LabGoal } from '@/components/labs/lab-goal'
import { RequestPathDrawing } from '@/components/labs/request-path-drawing'
import { RequestPathEnding } from '@/components/labs/request-path-ending'
import { Button } from '@/components/ui/button'
import { useRequestPathLab } from '@/hooks/use-request-path-lab'
import { REQUEST_PATH_TEXT } from '@/lib/labs/request-path/constants'
import type { LabProps } from '@/lib/labs/types'

export const RequestPathLab = ({ spec, locale }: LabProps<'request-path'>) => {
  const {
    drawing,
    isStill,
    cases,
    picked,
    ending,
    endings,
    reading,
    goal,
    layers,
    onPick,
    onSend,
    onSendAll,
    onOptionChange,
    onRecordingChange,
  } = useRequestPathLab({ spec, locale })
  return (
    <LabFrame
      locale={locale}
      title={REQUEST_PATH_TEXT.title[locale]}
      task={REQUEST_PATH_TEXT.task[locale]}
      question={
        <>
          <CaseStepper
            locale={locale}
            label={REQUEST_PATH_TEXT.requests[locale]}
            cases={cases}
            value={picked}
            onValueChange={onPick}
          />
          <div className='flex flex-wrap items-center gap-x-6 gap-y-4'>
            <div className='flex flex-wrap gap-3'>
              <Button onClick={onSend}>{REQUEST_PATH_TEXT.send[locale]}</Button>
              <Button variant='secondary' onClick={onSendAll}>
                {REQUEST_PATH_TEXT.sendAll[locale]}
              </Button>
            </div>
            <RequestPathEnding
              locale={locale}
              ending={ending}
              endings={endings}
            />
          </div>
        </>
      }
      reading={reading}
      simulated={REQUEST_PATH_TEXT.simulated[locale]}
      controls={
        <>
          {layers ? (
            <div className='flex flex-wrap gap-3'>
              <Button
                variant='outline'
                disabled={layers.isAtStart}
                focusableWhenDisabled
                onClick={layers.onStart}
              >
                {REQUEST_PATH_TEXT.toStart[locale]}
              </Button>
              {layers.hasAll ? (
                <Button variant='secondary' onClick={layers.onEvery}>
                  {REQUEST_PATH_TEXT.allLayers[locale]}
                </Button>
              ) : null}
            </div>
          ) : null}
          <LabGoal {...goal} locale={locale} />
        </>
      }
    >
      <RequestPathDrawing
        drawing={drawing}
        isStill={isStill}
        aside={
          spec.aside && {
            name: spec.aside.name[locale],
            note: spec.aside.note[locale],
          }
        }
        onOptionChange={onOptionChange}
        onRecordingChange={onRecordingChange}
      />
    </LabFrame>
  )
}
