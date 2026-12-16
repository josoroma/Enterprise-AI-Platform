'use client'

import { RichText } from '@/components/lesson/rich-text'
import { QuestionActions } from '@/components/questions/question-actions'
import { QuestionCard } from '@/components/questions/question-card'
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
  const { chosen, phase, promptRef, resultRef, onChoose, onSubmit, onRetry } =
    useCheckQuestion(question, onAnswer)
  const answered = phase === 'answered'
  return (
    <form onSubmit={onSubmit}>
      <QuestionCard
        question={shownQuestion(question, locale)}
        number={number}
        solved={solved}
        terms={terms}
        sources={sources}
        locale={locale}
        chosen={chosen}
        phase={phase}
        promptRef={promptRef}
        resultRef={resultRef}
        onChoose={onChoose}
      />
      <div className='mt-5 flex flex-wrap items-start gap-x-6 gap-y-3 sm:pl-14'>
        <QuestionActions
          answered={answered}
          locale={locale}
          onRetry={onRetry}
        />
        {question.hint && !answered ? (
          <details className='min-w-0 flex-1 basis-60'>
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
    </form>
  )
}
