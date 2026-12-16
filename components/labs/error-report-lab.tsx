'use client'

import { CaseStepper } from '@/components/labs/case-stepper'
import { ErrorReportEnd } from '@/components/labs/error-report-end'
import { ErrorReportRoads } from '@/components/labs/error-report-roads'
import { ErrorReportSheet } from '@/components/labs/error-report-sheet'
import { LabFrame } from '@/components/labs/lab-frame'
import { LabGoal } from '@/components/labs/lab-goal'
import { Button } from '@/components/ui/button'
import { useErrorReportLab } from '@/hooks/use-error-report-lab'
import { LAB_TEXT } from '@/lib/labs/constants'
import {
  ERROR_REPORT_TEXT,
  FRAMES,
  SIDES,
} from '@/lib/labs/error-report/constants'
import type { LabProps } from '@/lib/labs/types'

/**
 * The result is both what the reader writes and the first half of the drawing:
 * it comes out of the tool and goes down one of the roads. On a phone the roads
 * are over it, so the case, a field and where it leads are on one screen.
 */
export const ErrorReportLab = ({ spec, locale }: LabProps<'error-report'>) => {
  const { casesRef, sheetRef, cases, sheet, roads, end, goal, ...lab } =
    useErrorReportLab({ spec, locale })
  return (
    <LabFrame
      locale={locale}
      title={ERROR_REPORT_TEXT.title[locale]}
      task={SIDES[spec.from].task[locale]}
      question={
        <div ref={casesRef}>
          <CaseStepper
            {...cases}
            locale={locale}
            label={ERROR_REPORT_TEXT.cases[locale]}
          />
        </div>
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
          {/* The end is on screen next to the roads, and this is announced. */}
          <span className='sr-only'>{lab.story} </span>
          {lab.reading}
        </>
      }
      simulated={lab.note}
    >
      <div className='@container'>
        <div className='mx-auto grid max-w-md grid-cols-[minmax(0,1fr)] @[40rem]:max-w-none @[40rem]:grid-cols-[minmax(0,18rem)_minmax(0,1fr)] @[40rem]:grid-rows-[auto_1fr] @[46rem]:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]'>
          <div className='@[40rem]:col-start-2'>
            <ErrorReportRoads
              {...roads}
              frame={FRAMES.narrow}
              className='w-full @[40rem]:hidden'
            />
            <ErrorReportRoads
              {...roads}
              frame={FRAMES.wide}
              // It starts at the edge of the paper, narrower than its column.
              className='-ml-3 hidden w-[calc(100%+0.75rem)] @[40rem]:block'
            />
          </div>
          <div className='@[40rem]:col-start-1 @[40rem]:row-span-2 @[40rem]:row-start-1'>
            <ErrorReportSheet
              {...sheet}
              headRef={sheetRef}
              onFlagChange={lab.onFlagChange}
              onFieldChange={lab.onFieldChange}
              onTextChange={lab.onTextChange}
            />
          </div>
          <div className='pt-4 @[40rem]:col-start-2'>
            <ErrorReportEnd
              {...end}
              another={ERROR_REPORT_TEXT.another[locale]}
              onAnother={lab.onAnother}
            />
          </div>
        </div>
      </div>
    </LabFrame>
  )
}
