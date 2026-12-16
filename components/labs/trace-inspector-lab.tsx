'use client'

import { CaseStepper } from '@/components/labs/case-stepper'
import { LabFrame } from '@/components/labs/lab-frame'
import { LabGoal } from '@/components/labs/lab-goal'
import { TraceInspectorAnswers } from '@/components/labs/trace-inspector-answers'
import { TraceInspectorMonth } from '@/components/labs/trace-inspector-month'
import { TraceInspectorSteps } from '@/components/labs/trace-inspector-steps'
import { Button } from '@/components/ui/button'
import { useTraceInspectorLab } from '@/hooks/use-trace-inspector-lab'
import { TRACE_INSPECTOR_TEXT } from '@/lib/labs/trace-inspector/constants'
import type { LabProps } from '@/lib/labs/types'

export const TraceInspectorLab = ({
  spec,
  locale,
}: LabProps<'trace-inspector'>) => {
  const {
    casesRef,
    questionRef,
    monthRef,
    cases,
    steps,
    track,
    timing,
    answers,
    month,
    next,
    goal,
    reading,
    onMark,
    onRepair,
  } = useTraceInspectorLab({ spec, locale })
  return (
    <LabFrame
      locale={locale}
      title={TRACE_INSPECTOR_TEXT.title[locale]}
      task={TRACE_INSPECTOR_TEXT.task[locale]}
      question={
        <>
          <div ref={casesRef}>
            <CaseStepper
              {...cases}
              locale={locale}
              label={TRACE_INSPECTOR_TEXT.conversations[locale]}
            />
          </div>
          <p ref={questionRef} tabIndex={-1} className='rounded-md font-medium'>
            {TRACE_INSPECTOR_TEXT.stepQuestion[locale]}
          </p>
        </>
      }
      controls={
        <>
          {next ? (
            <Button
              variant={next.isRestart ? 'secondary' : 'primary'}
              className='justify-self-start px-[min(1.25rem,5vw)]!'
              onClick={next.onPress}
            >
              {next.label}
            </Button>
          ) : null}
          <LabGoal {...goal} locale={locale} />
        </>
      }
      reading={reading}
      simulated={TRACE_INSPECTOR_TEXT.simulated[locale]}
    >
      <div className='@container grid grid-cols-[minmax(0,1fr)] gap-4'>
        <TraceInspectorSteps
          key={cases.value}
          locale={locale}
          steps={steps}
          track={track}
          timing={timing}
          onMark={onMark}
        />
        <TraceInspectorAnswers
          {...answers}
          locale={locale}
          onMark={onMark}
          onRepair={onRepair}
        />
        <TraceInspectorMonth
          locale={locale}
          month={month}
          fill={timing.fill}
          monthRef={monthRef}
        />
      </div>
    </LabFrame>
  )
}
