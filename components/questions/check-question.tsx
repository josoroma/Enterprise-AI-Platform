'use client'

import { ScriptNotice } from '@/components/layout/script-notice'
import { QuestionCard } from '@/components/questions/question-card'
import { Button } from '@/components/ui/button'
import { CheckIcon } from '@/components/ui/check-icon'
import { useCheckQuestion } from '@/hooks/use-check-question'
import type { Question, Source, Term } from '@/lib/content/schema'
import type { Locale } from '@/lib/i18n/types'
import { QUESTION_TEXT } from '@/lib/questions/constants'
import { shownQuestion } from '@/lib/questions/utils'

type CheckQuestionProps = {
  question: Question
  terms: Term[]
  sources: Source[]
  locale: Locale
}

/** One question in the middle of a section, before reading on. */
export const CheckQuestion = ({
  question,
  terms,
  sources,
  locale,
}: CheckQuestionProps) => {
  const { chosen, isAnswered, onChoose, onRetry } = useCheckQuestion(question)
  return (
    <div className='rounded-3xl border bg-card px-5 py-5 text-card-foreground sm:px-7 sm:py-6'>
      <p className='mb-3 flex items-center gap-2 text-sm font-medium text-signal'>
        <CheckIcon className='size-4' />
        {QUESTION_TEXT.check[locale]}
      </p>
      <ScriptNotice locale={locale} />
      <QuestionCard
        question={shownQuestion(question, locale)}
        terms={terms}
        sources={sources}
        locale={locale}
        chosen={chosen}
        isAnswered={isAnswered}
        onChoose={onChoose}
      />
      {isAnswered ? (
        <Button variant='outline' className='mt-5' onClick={onRetry}>
          {QUESTION_TEXT.retry[locale]}
        </Button>
      ) : null}
    </div>
  )
}
