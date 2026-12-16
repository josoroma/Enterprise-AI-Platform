import { CheckIcon } from '@/components/ui/check-icon'
import { CrossIcon } from '@/components/ui/cross-icon'
import { cn } from '@/lib/design/cn'
import type { Locale } from '@/lib/i18n/types'
import { QUESTION_TEXT } from '@/lib/questions/constants'
import type { ShownQuestion } from '@/lib/questions/types'
import { isRight } from '@/lib/questions/utils'

type QuestionStatusProps = {
  question: ShownQuestion
  chosen: string[]
  isFresh: boolean
  locale: Locale
}

/** Whether the answer is right, in a word and a sign. */
export const QuestionStatus = ({
  question,
  chosen,
  isFresh,
  locale,
}: QuestionStatusProps) => {
  const motion = isFresh && 'animate-pop'
  return (
    <p className='mb-4 flex items-center gap-2 text-lg font-semibold'>
      {isRight(question, chosen) ? (
        <>
          <CheckIcon className={cn('size-6 text-success', motion)} />
          {QUESTION_TEXT.right[locale]}
        </>
      ) : (
        <>
          <CrossIcon className={cn('size-6 text-destructive', motion)} />
          {QUESTION_TEXT[chosen.length === 0 ? 'unanswered' : 'wrong'][locale]}
        </>
      )}
    </p>
  )
}
