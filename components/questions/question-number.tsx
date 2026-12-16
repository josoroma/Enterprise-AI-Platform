import { CheckIcon } from '@/components/ui/check-icon'
import { cn } from '@/lib/design/cn'
import type { Locale } from '@/lib/i18n/types'
import { fillText } from '@/lib/i18n/utils'
import { PRACTICE_TEXT, QUESTION_TEXT } from '@/lib/questions/constants'

type QuestionNumberProps = {
  number: number
  solved: boolean
  locale: Locale
}

/** The check replaces the number in a circle of the same size. */
export const QuestionNumber = ({
  number,
  solved,
  locale,
}: QuestionNumberProps) => (
  <p className='mb-3 sm:absolute sm:top-0 sm:left-0 sm:mb-0'>
    <span
      aria-hidden
      className={cn(
        'grid size-8 place-items-center rounded-full border font-mono text-sm font-medium tabular-nums',
        solved ? 'border-success text-success' : 'border-foreground/60',
      )}
    >
      {solved ? <CheckIcon className='size-4' /> : number}
    </span>
    <span className='sr-only'>
      {fillText(QUESTION_TEXT.position[locale], { number })}
      {solved ? ` ${PRACTICE_TEXT.solvedMark[locale]}` : null}
    </span>
  </p>
)
