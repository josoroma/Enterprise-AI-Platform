'use client'

import { CaseStepper } from '@/components/labs/case-stepper'
import { LabFrame } from '@/components/labs/lab-frame'
import { LabGoal } from '@/components/labs/lab-goal'
import { RetryLoopChoices } from '@/components/labs/retry-loop-choices'
import { RetryLoopDrawing } from '@/components/labs/retry-loop-drawing'
import { RetryLoopVerdict } from '@/components/labs/retry-loop-verdict'
import { Button } from '@/components/ui/button'
import { useRetryLoopLab } from '@/hooks/use-retry-loop-lab'
import { LAB_TEXT } from '@/lib/labs/constants'
import { FRAMES, RETRY_LOOP_TEXT } from '@/lib/labs/retry-loop/constants'
import type { LabProps } from '@/lib/labs/types'

/**
 * The drawing is one lap of the loop, from top to bottom: what goes in the
 * request, the document next to what came out of it, and the check. The error
 * goes back up on the right, only when the reader sends it.
 */
export const RetryLoopLab = ({ spec, locale }: LabProps<'retry-loop'>) => {
  const { casesRef, questionRef, cases, drawing, verdict, goal, ...lab } =
    useRetryLoopLab({ spec, locale })
  return (
    <LabFrame
      locale={locale}
      title={RETRY_LOOP_TEXT.title[locale]}
      task={RETRY_LOOP_TEXT.task[locale]}
      question={
        <>
          <div ref={casesRef}>
            <CaseStepper
              {...cases}
              locale={locale}
              label={RETRY_LOOP_TEXT.cases[locale]}
            />
          </div>
          <RetryLoopChoices
            question={RETRY_LOOP_TEXT.question[locale]}
            questionRef={questionRef}
            choices={lab.choices}
            isDone={lab.isDone}
            onChoose={lab.onChoose}
          />
        </>
      }
      controls={
        <>
          <LabGoal {...goal} locale={locale} />
          <Button
            variant='outline'
            className='justify-self-start'
            disabled={lab.isAtStart}
            focusableWhenDisabled
            onClick={lab.onRestart}
          >
            {LAB_TEXT.restart[locale]}
          </Button>
        </>
      }
      reading={
        <>
          {/* It is on screen under the drawing, and this is announced. */}
          <span className='sr-only'>
            {drawing.check.isPassed && drawing.check.by === 'check'
              ? null
              : `${drawing.check.text}. `}
            {verdict.verdict} {verdict.why}{' '}
          </span>
          {lab.reading}
        </>
      }
      simulated={RETRY_LOOP_TEXT.simulated[locale]}
    >
      <div className='@container'>
        <div className='mx-auto grid max-w-md grid-cols-[minmax(0,1fr)] gap-4 @xl:max-w-none'>
          <RetryLoopDrawing
            {...drawing}
            frame={FRAMES.narrow}
            className='@xl:hidden'
          />
          <RetryLoopDrawing
            {...drawing}
            frame={FRAMES.wide}
            className='hidden @xl:block'
          />
          <RetryLoopVerdict
            {...verdict}
            another={RETRY_LOOP_TEXT.another[locale]}
            onAnother={lab.onAnother}
          />
        </div>
      </div>
    </LabFrame>
  )
}
