'use client'

import { LabFrame } from '@/components/labs/lab-frame'
import { LabGoal } from '@/components/labs/lab-goal'
import { LabPicker } from '@/components/labs/lab-picker'
import { LabStepper } from '@/components/labs/lab-stepper'
import { RagPathAnswer } from '@/components/labs/rag-path-answer'
import { RagPathDrawing } from '@/components/labs/rag-path-drawing'
import { RagPathSetup } from '@/components/labs/rag-path-setup'
import { RagPathTexts } from '@/components/labs/rag-path-texts'
import { Button } from '@/components/ui/button'
import { useRagPathLab } from '@/hooks/use-rag-path-lab'
import { pick } from '@/lib/i18n/utils'
import { LAB_TEXT } from '@/lib/labs/constants'
import { LAST_STEP, RAG_PATH_TEXT } from '@/lib/labs/rag-path/constants'
import type { LabProps } from '@/lib/labs/types'

export const RagPathLab = ({ spec, locale }: LabProps<'rag-path'>) => {
  const { view, questionId, setup, motions, isAtStart, ...on } = useRagPathLab({
    spec,
    locale,
  })
  return (
    <LabFrame
      locale={locale}
      title={pick(RAG_PATH_TEXT.title, locale)}
      task={pick(RAG_PATH_TEXT.task, locale)}
      question={
        <>
          <LabPicker
            locale={locale}
            label={pick(RAG_PATH_TEXT.question, locale)}
            options={spec.questions.map(({ id, text }) => ({
              id,
              text: pick(text, locale),
            }))}
            value={questionId}
            onValueChange={on.onQuestionChange}
          />
          <div className='grid grid-cols-[minmax(0,1fr)]'>
            <LabStepper
              locale={locale}
              label={pick(RAG_PATH_TEXT.step, locale)}
              display={view.stepDisplay}
              step={view.step}
              max={LAST_STEP}
              onStepChange={on.onStepChange}
            />
            <p className='min-h-10 text-sm leading-snug text-pretty sm:min-h-0'>
              {view.stepName}
            </p>
          </div>
        </>
      }
      reading={
        <>
          {view.reading.answer ? (
            <span className='sr-only'>{view.reading.answer} </span>
          ) : null}
          {view.reading.text}
        </>
      }
      simulated={pick(RAG_PATH_TEXT.simulated, locale)}
      controls={
        <>
          <LabGoal {...view.goal} locale={locale} />
          <Button
            variant='outline'
            disabled={isAtStart}
            focusableWhenDisabled
            className='justify-self-start'
            onClick={on.onRestart}
          >
            {pick(LAB_TEXT.restart, locale)}
          </Button>
        </>
      }
    >
      {/* What sets the search up sits right under the prompt and its answer,
          so a phone shows a change and what it does together. */}
      <div className='@container'>
        <RagPathDrawing
          locale={locale}
          step={view.step}
          pictures={view.pictures}
          description={view.description}
          motions={motions}
        />
        <div className='grid grid-cols-[minmax(0,1fr)] gap-x-8 gap-y-5 @min-[40rem]:grid-cols-[minmax(24.5rem,1fr)_minmax(0,21rem)]'>
          <div className='mx-auto w-full max-w-md @min-[40rem]:col-start-2 @min-[40rem]:max-w-none'>
            <RagPathAnswer locale={locale} answer={view.answer} />
          </div>
          <div className='@min-[40rem]:col-start-1 @min-[40rem]:row-start-1 @min-[40rem]:pt-3'>
            <RagPathSetup
              locale={locale}
              setup={setup}
              late={view.late}
              onCutChange={on.onCutChange}
              onCountChange={on.onCountChange}
              onSyncChange={on.onSyncChange}
            />
          </div>
          <div className='@min-[40rem]:col-span-2'>
            <RagPathTexts
              locale={locale}
              step={view.step}
              chunks={view.chunks}
            />
          </div>
        </div>
      </div>
    </LabFrame>
  )
}
