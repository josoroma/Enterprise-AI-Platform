'use client'

import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { Button } from '@/components/ui/button'
import { EXAM_TEXT } from '@/lib/exam/constants'
import type { ItemState, SubmitReason } from '@/lib/exam/types'
import type { Locale } from '@/lib/i18n/types'
import { fillText } from '@/lib/i18n/utils'

type ExamSubmitProps = {
  open: boolean
  reason: SubmitReason
  counts: Record<ItemState | 'flagged', number>
  locale: Locale
  /** Where focus goes after it. Null for where it was. */
  finalFocus: () => HTMLElement | null
  onOpenChange: (open: boolean, answer: { returnValue?: unknown }) => void
}

/** Asks before closing an attempt, with what it would leave unanswered. */
export const ExamSubmit = ({
  open,
  reason,
  counts,
  locale,
  finalFocus,
  onOpenChange,
}: ExamSubmitProps) => {
  const pending = (['empty', 'unfinished', 'flagged'] as const).filter(
    (mark) => counts[mark] > 0,
  )
  const isComplete = counts.empty + counts.unfinished === 0
  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent finalFocus={finalFocus}>
        <AlertDialogTitle>
          {
            EXAM_TEXT[reason === 'time-up' ? 'timeUpTitle' : 'askSubmit'][
              locale
            ]
          }
        </AlertDialogTitle>
        <AlertDialogDescription>
          {reason === 'time-up' ? (
            <span className='mb-3 block'>{EXAM_TEXT.timeUpBody[locale]}</span>
          ) : null}
          {isComplete ? (
            <span className='block'>{EXAM_TEXT.allAnswered[locale]} </span>
          ) : null}
          {pending.map((mark) => (
            <span key={mark} className='block font-medium tabular-nums'>
              {fillText(EXAM_TEXT[`${mark}Count`][locale], {
                count: counts[mark],
              })}
              .{' '}
            </span>
          ))}
          <span className='mt-3 block'>
            {isComplete ? null : `${EXAM_TEXT.countAsWrong[locale]} `}
            {EXAM_TEXT.noWayBack[locale]}
          </span>
        </AlertDialogDescription>
        <div className='mt-3 flex flex-wrap justify-end gap-3'>
          <AlertDialogClose render={<Button variant='outline' />}>
            {EXAM_TEXT.keepGoing[locale]}
          </AlertDialogClose>
          <AlertDialogClose value='confirm' render={<Button />}>
            {EXAM_TEXT.submitNow[locale]}
          </AlertDialogClose>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  )
}
