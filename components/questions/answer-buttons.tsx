'use client'

import { RichText } from '@/components/lesson/rich-text'
import type { Locale } from '@/lib/i18n/types'
import type { ShownQuestion } from '@/lib/questions/types'
import { promptId, shuffledOptions } from '@/lib/questions/utils'

type AnswerButtonsProps = {
  question: ShownQuestion
  locale: Locale
  onChoose: (optionIds: string[]) => void
}

/**
 * The options of a question that answers as soon as one is chosen. They are
 * buttons because arrow keys choose a radio on the way past it, which here
 * would give the answer away.
 */
export const AnswerButtons = ({
  question,
  locale,
  onChoose,
}: AnswerButtonsProps) => (
  <div
    role='group'
    aria-labelledby={promptId(question.id)}
    className='grid gap-2'
  >
    {shuffledOptions(question).map((option) => (
      <button
        key={option.id}
        type='button'
        onClick={() => onChoose([option.id])}
        className='group flex min-h-12 w-full cursor-pointer touch-manipulation items-start gap-3 rounded-2xl border px-4 py-3 text-left leading-relaxed transition-[background-color,border-color,scale] hover:border-signal/60 hover:bg-accent active:scale-[0.99] noscript:pointer-events-none'
      >
        <span className='flex h-[1lh] shrink-0 items-center'>
          <span className='size-5 rounded-full border-2 border-foreground/60 bg-background group-hover:border-signal' />
        </span>
        <span className='min-w-0 text-pretty'>
          <RichText
            text={option.text}
            terms={[]}
            sources={[]}
            locale={locale}
          />
        </span>
      </button>
    ))}
  </div>
)
