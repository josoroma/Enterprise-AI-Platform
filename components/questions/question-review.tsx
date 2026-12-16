import type { RefObject } from 'react'

import { RichText } from '@/components/lesson/rich-text'
import { CheckIcon } from '@/components/ui/check-icon'
import { CrossIcon } from '@/components/ui/cross-icon'
import type { Source, Term } from '@/lib/content/schema'
import type { Locale } from '@/lib/i18n/types'
import { cn } from '@/lib/design/cn'
import { QUESTION_TEXT } from '@/lib/questions/constants'
import type { ShownQuestion } from '@/lib/questions/types'
import { reviewOptions } from '@/lib/questions/utils'

type QuestionReviewProps = {
  question: ShownQuestion
  chosen: string[]
  /** The rows come in one by one, the reader's own answer first. */
  isFresh: boolean
  terms: Term[]
  sources: Source[]
  locale: Locale
  ref?: RefObject<HTMLElement | null>
}

/**
 * Every option after answering: whether it is right, and why. The scroll margin
 * keeps the result above it in view when focus lands here. Citations take the
 * text color, because the link color is too faint on the green and red rows.
 * It is a group: as a landmark, a graded quiz would add one per question.
 */
export const QuestionReview = ({
  question,
  chosen,
  isFresh,
  terms,
  sources,
  locale,
  ref,
}: QuestionReviewProps) => (
  <section
    ref={ref}
    role='group'
    tabIndex={-1}
    aria-label={QUESTION_TEXT.review[locale]}
    className='scroll-mt-16 rounded-2xl'
  >
    <ul className='grid gap-2 [&_sup_a]:text-foreground'>
      {reviewOptions(question, chosen).map((item, index) => (
        <li
          key={item.option.id}
          data-mark={item.mark}
          style={isFresh ? { animationDelay: `${index * 80}ms` } : undefined}
          className={cn(
            'group flex gap-3 rounded-2xl border px-4 py-3 leading-relaxed data-[mark=right]:border-success/60 data-[mark=right]:bg-success/8 data-[mark=wrong-choice]:border-destructive/60 data-[mark=wrong-choice]:bg-destructive/8',
            isFresh && 'animate-reveal',
          )}
        >
          <span className='flex h-[1lh] shrink-0 items-center'>
            {item.mark === 'right' ? (
              <CheckIcon className='size-5 text-success' />
            ) : (
              <CrossIcon className='size-5 text-muted-foreground group-data-[mark=wrong-choice]:text-destructive' />
            )}
          </span>
          <div className='grid min-w-0 gap-1'>
            <p className='text-sm leading-[calc(1rem*1.625)] font-semibold'>
              {item.option.correct
                ? QUESTION_TEXT.rightOption[locale]
                : QUESTION_TEXT.wrongOption[locale]}
              {item.chosen ? `, ${QUESTION_TEXT.chosen[locale]}` : null}
            </p>
            <p className='font-medium text-pretty'>
              <RichText
                text={item.option.text}
                terms={terms}
                sources={sources}
                locale={locale}
              />
            </p>
            <p className='text-pretty'>
              <RichText
                text={item.option.why}
                terms={terms}
                sources={sources}
                locale={locale}
              />
            </p>
          </div>
        </li>
      ))}
    </ul>
  </section>
)
