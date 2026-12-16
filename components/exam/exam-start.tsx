'use client'

import type { ReactNode, RefObject } from 'react'

import { ExamHistory } from '@/components/exam/exam-history'
import { ScriptNotice } from '@/components/layout/script-notice'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { useExamStart } from '@/hooks/use-exam-start'
import { EXAM_TEXT } from '@/lib/exam/constants'
import { formatTime } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { fillText } from '@/lib/i18n/utils'
import type { ExamAttempt, ExamRecord } from '@/lib/progress/schema'
import type { ExamSettings } from '@/lib/progress/types'

type ExamStartProps = {
  minutes: number
  rules: ReactNode
  areas: ReactNode
  /** The last attempt, already finished. */
  attempt?: ExamAttempt
  history: ExamRecord[]
  headingRef: RefObject<HTMLHeadingElement | null>
  locale: Locale
  onStart: (settings: ExamSettings) => void
  onBack: () => void
}

export const ExamStart = ({
  minutes,
  rules,
  areas,
  attempt,
  history,
  headingRef,
  locale,
  onStart,
  onBack,
}: ExamStartProps) => {
  const start = useExamStart(onStart)
  return (
    <div className='grid grid-cols-1 items-start gap-x-16 gap-y-14 lg:grid-cols-[1.35fr_1fr]'>
      <div>
        <h2
          ref={headingRef}
          tabIndex={-1}
          className='rounded-sm text-2xl font-semibold tracking-tight'
        >
          {EXAM_TEXT.start[locale]}
        </h2>
        {rules}
        <ScriptNotice locale={locale} />
        {start.isReady ? (
          <div className='mt-8 grid justify-items-start gap-4 noscript:hidden'>
            <div>
              <label className='flex min-h-11 cursor-pointer items-center gap-3 font-medium'>
                <Checkbox
                  checked={start.instant}
                  onCheckedChange={start.onInstantChange}
                />
                {EXAM_TEXT.useInstant[locale]}
              </label>
              <p className='max-w-[56ch] pl-8 leading-relaxed text-pretty'>
                {EXAM_TEXT[start.instant ? 'instantHelp' : 'endHelp'][locale]}
              </p>
            </div>
            <label className='flex min-h-11 cursor-pointer items-center gap-3 font-medium'>
              <Checkbox
                checked={start.timed}
                onCheckedChange={start.onTimedChange}
              />
              {fillText(EXAM_TEXT.useClock[locale], {
                time: formatTime(minutes, 'minute', locale),
              })}
            </label>
            {attempt ? (
              <p className='max-w-[62ch] leading-relaxed text-pretty'>
                {EXAM_TEXT.replaces[locale]}
              </p>
            ) : null}
            <div className='flex flex-wrap gap-3'>
              <Button size='lg' onClick={start.onBegin}>
                {attempt
                  ? fillText(EXAM_TEXT.beginAgain[locale], {
                      number: attempt.number + 1,
                    })
                  : EXAM_TEXT.begin[locale]}
              </Button>
              {attempt ? (
                <Button size='lg' variant='outline' onClick={onBack}>
                  {EXAM_TEXT.backToResult[locale]}
                </Button>
              ) : null}
            </div>
          </div>
        ) : (
          // As tall as the choice that takes its place, so nothing moves.
          <p className='mt-8 min-h-55 leading-relaxed sm:min-h-48.5 noscript:hidden'>
            {EXAM_TEXT.looking[locale]}
          </p>
        )}
      </div>
      <div className='grid grid-cols-1 gap-12'>
        {areas}
        <ExamHistory history={history} locale={locale} />
      </div>
    </div>
  )
}
