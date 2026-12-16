import { CheckIcon } from '@/components/ui/check-icon'
import { CrossIcon } from '@/components/ui/cross-icon'
import type { Locale } from '@/lib/i18n/types'
import { fillText } from '@/lib/i18n/utils'
import { QUESTION_TEXT } from '@/lib/questions/constants'
import type { QuestionPhase, ShownQuestion } from '@/lib/questions/types'
import { choicesNeeded, isRight } from '@/lib/questions/utils'

type QuestionStatusProps = {
  question: ShownQuestion
  chosen: string[]
  phase: QuestionPhase
  locale: Locale
}

/** The result of one question, or what is missing to get it. */
export const QuestionStatus = ({
  question,
  chosen,
  phase,
  locale,
}: QuestionStatusProps) => {
  if (phase === 'choosing') return null
  if (phase === 'missing')
    return (
      <p className='mb-4 font-medium text-pretty'>
        {question.type === 'single'
          ? QUESTION_TEXT.missingOne[locale]
          : fillText(QUESTION_TEXT.missingMany[locale], {
              needed: choicesNeeded(question),
              chosen: chosen.length,
            })}
      </p>
    )
  return (
    <p className='mb-4 flex items-center gap-2 text-lg font-semibold'>
      {isRight(question, chosen) ? (
        <>
          <CheckIcon className='size-6 text-success' />
          {QUESTION_TEXT.right[locale]}
        </>
      ) : (
        <>
          <CrossIcon className='size-6 text-destructive' />
          {QUESTION_TEXT[chosen.length === 0 ? 'unanswered' : 'wrong'][locale]}
        </>
      )}
    </p>
  )
}
