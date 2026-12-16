'use client'

import type { RefObject } from 'react'

import { RichText } from '@/components/lesson/rich-text'
import { QuestionChoices } from '@/components/questions/question-choices'
import { QuestionNumber } from '@/components/questions/question-number'
import { QuestionReview } from '@/components/questions/question-review'
import { QuestionStatus } from '@/components/questions/question-status'
import { cn } from '@/lib/design/cn'
import type { Source, Term } from '@/lib/content/schema'
import type { Locale } from '@/lib/i18n/types'
import type { QuestionPhase, ShownQuestion } from '@/lib/questions/types'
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
  phase: QuestionPhase
  /** Off in a quiz, which announces one score instead of every result. */
  announce?: boolean
  promptRef?: RefObject<HTMLHeadingElement | null>
  resultRef?: RefObject<HTMLElement | null>
  onChoose: (optionIds: string[]) => void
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
  phase,
  announce = true,
  promptRef,
  resultRef,
  onChoose,
}: QuestionCardProps) => (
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
    <div aria-live={announce ? 'polite' : undefined}>
      <QuestionStatus
        question={question}
        chosen={chosen}
        phase={phase}
        locale={locale}
      />
    </div>
    {phase === 'answered' ? (
      <QuestionReview
        ref={resultRef}
        question={question}
        chosen={chosen}
        terms={terms}
        sources={sources}
        locale={locale}
      />
    ) : (
      <QuestionChoices
        question={question}
        chosen={chosen}
        locale={locale}
        onChoose={onChoose}
      />
    )}
  </div>
)
