'use client'

import { Button } from '@/components/ui/button'
import { useExamClock } from '@/hooks/use-exam-clock'
import { cn } from '@/lib/design/cn'
import { EXAM_TEXT } from '@/lib/exam/constants'
import { clockText, clockWords } from '@/lib/exam/utils'
import { formatTime } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { fillText } from '@/lib/i18n/utils'

type ExamClockProps = {
  isShown: boolean
  saved: number
  minutes: number
  locale: Locale
  onToggle: () => void
  onTick: (seconds: number) => void
  onStop: () => void
  onTimeUp: () => void
}

/**
 * The time left. The digits are no live region: a screen reader hears only the
 * last marks, and a reader who hid the clock sees those in its place.
 */
export const ExamClock = ({
  isShown,
  saved,
  minutes,
  locale,
  onToggle,
  onTick,
  onStop,
  onTimeUp,
}: ExamClockProps) => {
  const { left, isUp, mark } = useExamClock({
    saved,
    minutes,
    onTick,
    onStop,
    onTimeUp,
  })
  if (isUp)
    return (
      <p className='mb-8 rounded-2xl border border-foreground/60 px-4 py-3 leading-relaxed font-medium text-pretty'>
        {EXAM_TEXT.timeIsUp[locale]}
      </p>
    )
  return (
    <div className='mb-6 flex min-h-11 flex-wrap items-center gap-x-4 gap-y-1 border-b pb-4'>
      {isShown ? (
        <p>
          {EXAM_TEXT.timeLeft[locale]}{' '}
          <span role='timer' className='font-semibold tabular-nums'>
            <span aria-hidden>{clockText(left)}</span>
            <span className='sr-only'>{clockWords(left, locale)}</span>
          </span>
        </p>
      ) : null}
      <p
        aria-live='polite'
        className={cn('font-medium', (isShown || mark === null) && 'sr-only')}
      >
        {mark === null
          ? null
          : fillText(EXAM_TEXT.lessThan[locale], {
              time: formatTime(mark, 'minute', locale),
            })}
      </p>
      <Button
        variant='ghost'
        size='compact'
        className='-mx-2 sm:mx-0'
        onClick={onToggle}
      >
        {EXAM_TEXT[isShown ? 'hideClock' : 'showClock'][locale]}
      </Button>
    </div>
  )
}
