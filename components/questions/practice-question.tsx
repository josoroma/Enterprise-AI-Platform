'use client'

import { RichText } from '@/components/lesson/rich-text'
import { QuestionCard } from '@/components/questions/question-card'
import { Button } from '@/components/ui/button'
import { useCheckQuestion } from '@/hooks/use-check-question'
import type { Question, Source, Term } from '@/lib/content/schema'
import { cn } from '@/lib/design/cn'
import { TEXT_LINK } from '@/lib/design/styles'
import type { Locale } from '@/lib/i18n/types'
import { QUESTION_TEXT } from '@/lib/questions/constants'
import { shownQuestion } from '@/lib/questions/utils'

type PracticeQuestionProps = {
  question: Question
  number: number
  solved: boolean
  terms: Term[]
  sources: Source[]
  locale: Locale
  onAnswer: (questionId: string, right: boolean) => void
}

export const PracticeQuestion = ({
  question,
  number,
  solved,
  terms,
  sources,
  locale,
  onAnswer,
}: PracticeQuestionProps) => {
  const { chosen, isAnswered, onChoose, onRetry } = useCheckQuestion(
    question,
    onAnswer,
  )
  return (
    <div>
      <QuestionCard
        question={shownQuestion(question, locale)}
        number={number}
        solved={solved}
        terms={terms}
        sources={sources}
        locale={locale}
        chosen={chosen}
        isAnswered={isAnswered}
        onChoose={onChoose}
      />
      <div className='mt-3 sm:pl-14'>
        {isAnswered ? (
          <Button variant='outline' className='mt-2' onClick={onRetry}>
            {QUESTION_TEXT.retry[locale]}
          </Button>
        ) : null}
        {question.hint && !isAnswered ? (
          <details>
            <summary
              className={cn(
                'inline-flex min-h-11 cursor-pointer list-none items-center rounded-sm [&::-webkit-details-marker]:hidden',
                TEXT_LINK,
              )}
            >
              {QUESTION_TEXT.hint[locale]}
            </summary>
            <p className='mt-1 max-w-[62ch] leading-relaxed text-pretty'>
              <RichText
                text={question.hint[locale]}
                terms={terms}
                sources={sources}
                locale={locale}
              />
            </p>
          </details>
        ) : null}
      </div>
    </div>
  )
}
