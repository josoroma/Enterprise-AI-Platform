'use client'

import { RichText } from '@/components/lesson/rich-text'
import { AnswerButtons } from '@/components/questions/answer-buttons'
import { QuestionChoices } from '@/components/questions/question-choices'
import { QuestionNumber } from '@/components/questions/question-number'
import { QuestionReview } from '@/components/questions/question-review'
import { QuestionStatus } from '@/components/questions/question-status'
import { useQuestionFocus } from '@/hooks/use-question-focus'
import { cn } from '@/lib/design/cn'
import type { Source, Term } from '@/lib/content/schema'
import type { Locale } from '@/lib/i18n/types'
import type { ShownQuestion } from '@/lib/questions/types'
import { promptId } from '@/lib/questions/utils'

type QuestionCardProps = {
  question: ShownQuestion
  terms: Term[]
  sources: Source[]
  locale: Locale
  /** Its place in a list, from 1. */
  number?: number
  /** The reader got it right before. */
  solved?: boolean
  chosen: string[]
  /** Shows the result and what each option teaches in place of the options. */
  isAnswered: boolean
  /** Choosing answers the question. Off in an exam that answers at the end. */
  isInstant?: boolean
  onChoose?: (optionIds: string[]) => void
}

/** One question: the prompt, then its options or what each one teaches. */
export const QuestionCard = ({
  question,
  terms,
  sources,
  locale,
  number,
  solved = false,
  chosen,
  isAnswered,
  isInstant = true,
  onChoose = () => {},
}: QuestionCardProps) => {
  const { promptRef, resultRef, isFresh } = useQuestionFocus(isAnswered)
  const isButtons = isInstant && question.type === 'single'
  return (
    <div className={cn(number !== undefined && 'relative sm:pl-14')}>
      {number === undefined ? null : (
        <QuestionNumber number={number} solved={solved} locale={locale} />
      )}
      <h3
        ref={promptRef}
        id={promptId(question.id)}
        tabIndex={-1}
        className='mb-4 max-w-[62ch] scroll-mt-16 rounded-sm text-lg leading-relaxed font-medium text-pretty'
      >
        <RichText
          text={question.prompt}
          terms={terms}
          sources={sources}
          locale={locale}
        />
      </h3>
      <div aria-live='polite'>
        {isAnswered ? (
          <QuestionStatus
            question={question}
            chosen={chosen}
            isFresh={isFresh}
            locale={locale}
          />
        ) : null}
      </div>
      {isAnswered ? (
        <QuestionReview
          ref={resultRef}
          question={question}
          chosen={chosen}
          isFresh={isFresh}
          terms={terms}
          sources={sources}
          locale={locale}
        />
      ) : null}
      {!isAnswered && isButtons ? (
        <AnswerButtons
          question={question}
          locale={locale}
          onChoose={onChoose}
        />
      ) : null}
      {!isAnswered && !isButtons ? (
        <QuestionChoices
          question={question}
          chosen={chosen}
          isInstant={isInstant}
          locale={locale}
          onChoose={onChoose}
        />
      ) : null}
    </div>
  )
}
