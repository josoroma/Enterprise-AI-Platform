'use client'

import { ScriptNotice } from '@/components/layout/script-notice'
import { PracticeQuestion } from '@/components/questions/practice-question'
import { usePractice } from '@/hooks/use-practice'
import type { Question, Source, Term } from '@/lib/content/schema'
import type { Locale } from '@/lib/i18n/types'
import { fillText } from '@/lib/i18n/utils'
import type { LessonKey } from '@/lib/progress/types'
import { PRACTICE_TEXT } from '@/lib/questions/constants'

type PracticeProps = {
  lessonKey: LessonKey
  questions: Question[]
  terms: Term[]
  sources: Source[]
  locale: Locale
}

export const Practice = ({
  lessonKey,
  questions,
  terms,
  sources,
  locale,
}: PracticeProps) => {
  const { isSolved, solvedCount, onAnswer } = usePractice(lessonKey, questions)
  return (
    <>
      <p className='mt-2 font-medium tabular-nums'>
        {fillText(PRACTICE_TEXT.solved[locale], {
          right: solvedCount,
          total: questions.length,
        })}
      </p>
      <ScriptNotice locale={locale} />
      <ol className='mt-8 grid grid-cols-[minmax(0,1fr)] gap-12'>
        {questions.map((question, index) => (
          <li key={question.id}>
            <PracticeQuestion
              question={question}
              number={index + 1}
              solved={isSolved(question.id)}
              terms={terms}
              sources={sources}
              locale={locale}
              onAnswer={onAnswer}
            />
          </li>
        ))}
      </ol>
    </>
  )
}
