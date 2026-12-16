'use client'

import { CaseStepper } from '@/components/labs/case-stepper'
import { DecisionPathDrawing } from '@/components/labs/decision-path-drawing'
import { DecisionPathDuties } from '@/components/labs/decision-path-duties'
import { DecisionPathPrompt } from '@/components/labs/decision-path-prompt'
import { LabFrame } from '@/components/labs/lab-frame'
import { LabGoal } from '@/components/labs/lab-goal'
import { useDecisionPathLab } from '@/hooks/use-decision-path-lab'
import { DECISION_PATH_TEXT } from '@/lib/labs/decision-path/constants'
import type { LabProps } from '@/lib/labs/types'

export const DecisionPathLab = ({
  spec,
  locale,
}: LabProps<'decision-path'>) => {
  const { casesRef, promptRef, cases, prompt, drawing, ...view } =
    useDecisionPathLab({ spec, locale })
  return (
    <LabFrame
      locale={locale}
      title={DECISION_PATH_TEXT.title[locale]}
      task={DECISION_PATH_TEXT.task[locale]}
      question={
        <>
          <div ref={casesRef}>
            <CaseStepper
              {...cases}
              locale={locale}
              label={DECISION_PATH_TEXT.cases[locale]}
            />
          </div>
          <DecisionPathPrompt
            {...prompt}
            key={cases.value}
            locale={locale}
            promptRef={promptRef}
          />
        </>
      }
      controls={<LabGoal {...view.goal} locale={locale} />}
      reading={view.reading}
      simulated={view.simulated}
    >
      <div className='grid grid-cols-[minmax(0,1fr)] gap-4'>
        <DecisionPathDrawing {...drawing} />
        {view.legend ? (
          <p className='px-2 text-sm leading-relaxed text-pretty text-muted-foreground sm:px-0'>
            {view.legend}
          </p>
        ) : null}
        {view.duties.length > 0 ? (
          <DecisionPathDuties duties={view.duties} locale={locale} />
        ) : null}
      </div>
    </LabFrame>
  )
}
