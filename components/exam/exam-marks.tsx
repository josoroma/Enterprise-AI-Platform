import { ItemMark } from '@/components/exam/item-mark'
import { EXAM_MARKS, EXAM_TEXT } from '@/lib/exam/constants'
import type { ItemState } from '@/lib/exam/types'
import type { Locale } from '@/lib/i18n/types'
import { fillText } from '@/lib/i18n/utils'
import type { ExamAttempt } from '@/lib/progress/schema'

type ExamMarksProps = {
  counts: Record<ItemState | 'flagged', number>
  feedback: ExamAttempt['feedback']
  locale: Locale
}

/** What each sign on the map means, and how many questions have it. */
export const ExamMarks = ({ counts, feedback, locale }: ExamMarksProps) => (
  <ul className='mt-5 grid gap-1.5 text-sm tabular-nums'>
    {EXAM_MARKS[feedback].map((mark) => (
      <li key={mark} className='flex items-center gap-2'>
        <span className='flex w-4 shrink-0 justify-center'>
          {mark === 'empty' ? (
            // An empty box of the map, in small.
            <span className='size-4 rounded-sm border border-input bg-background' />
          ) : (
            <ItemMark mark={mark} />
          )}
        </span>
        {fillText(EXAM_TEXT[`${mark}Count`][locale], { count: counts[mark] })}
      </li>
    ))}
  </ul>
)
