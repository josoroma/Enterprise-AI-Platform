'use client'

import { DecisionExplainerControl } from '@/components/labs/decision-explainer-control'
import { DecisionExplainerDrawing } from '@/components/labs/decision-explainer-drawing'
import { DecisionExplainerFixed } from '@/components/labs/decision-explainer-fixed'
import { LabFrame } from '@/components/labs/lab-frame'
import { LabGoal } from '@/components/labs/lab-goal'
import { Button } from '@/components/ui/button'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { cn } from '@/lib/design/cn'
import { useDecisionExplainerLab } from '@/hooks/use-decision-explainer-lab'
import { DECISION_EXPLAINER_TEXT } from '@/lib/labs/decision-explainer/constants'
import type { LabProps } from '@/lib/labs/types'

export const DecisionExplainerLab = ({
  spec,
  locale,
}: LabProps<'decision-explainer'>) => {
  const { drawing, reasons, controls, fixed, isAtStart, goal, reading, ...on } =
    useDecisionExplainerLab({ spec, locale })
  return (
    <LabFrame
      locale={locale}
      title={DECISION_EXPLAINER_TEXT.title[locale]}
      task={DECISION_EXPLAINER_TEXT.task[locale]}
      question={
        <>
          <p className='font-medium'>{spec.subject[locale]}</p>
          <div className='grid grid-cols-[minmax(0,1fr)] gap-2'>
            <p aria-hidden className='text-sm font-medium'>
              {DECISION_EXPLAINER_TEXT.reasons[locale]}
            </p>
            <SegmentedControl
              isBar
              label={DECISION_EXPLAINER_TEXT.reasons[locale]}
              {...reasons}
              onValueChange={on.onReasonsChange}
            />
          </div>
        </>
      }
      reading={reading}
      simulated={DECISION_EXPLAINER_TEXT.simulated[locale]}
      controls={
        <div className='@container grid grid-cols-[minmax(0,1fr)] gap-5'>
          <div
            className={cn(
              'grid items-start gap-x-12 @xl:grid-cols-2 @xl:gap-y-6',
              // Closer without notes, so a phone has every control together
              // with the drawing.
              reasons.value === 'none' ? 'gap-y-3' : 'gap-y-5',
            )}
          >
            {controls.map((control) => (
              <DecisionExplainerControl
                key={control.id}
                control={control}
                locale={locale}
                onFactChange={on.onFactChange}
                onDragStart={on.onDragStart}
                onDragEnd={on.onDragEnd}
              />
            ))}
          </div>
          <DecisionExplainerFixed locale={locale} facts={fixed} />
          <Button
            variant='ghost'
            disabled={isAtStart}
            focusableWhenDisabled
            className='-ml-3 justify-self-start px-3'
            onClick={on.onBack}
          >
            {DECISION_EXPLAINER_TEXT.back[locale]}
          </Button>
          <LabGoal {...goal} locale={locale} />
        </div>
      }
    >
      <DecisionExplainerDrawing {...drawing} locale={locale} />
    </LabFrame>
  )
}
