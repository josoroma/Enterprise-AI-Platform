import type { RefObject } from 'react'

import { Button } from '@/components/ui/button'
import { CheckIcon } from '@/components/ui/check-icon'
import { CrossIcon } from '@/components/ui/cross-icon'
import type { Choice, ChoiceView } from '@/lib/labs/retry-loop/types'

type RetryLoopChoicesProps = {
  question: string
  questionRef: RefObject<HTMLParagraphElement | null>
  choices: readonly ChoiceView[]
  isDone: boolean
  onChoose: (choice: Choice) => void
}

/** Each button sends something at once, and can send it again. */
export const RetryLoopChoices = ({
  question,
  questionRef,
  choices,
  isDone,
  onChoose,
}: RetryLoopChoicesProps) => (
  <div className='grid grid-cols-[minmax(0,1fr)] gap-2'>
    <p ref={questionRef} tabIndex={-1} className='font-medium outline-none'>
      {question}
    </p>
    <div
      role='group'
      aria-label={question}
      className='grid grid-cols-[repeat(auto-fit,minmax(min(100%,8.5rem),1fr))] gap-2'
    >
      {choices.map(({ id, label, mark, said }) => {
        const Icon = mark === 'good' ? CheckIcon : CrossIcon
        return (
          <Button
            key={id}
            variant='outline'
            className='relative h-auto min-h-12 rounded-2xl px-3 py-2 text-sm leading-snug text-balance whitespace-normal'
            disabled={isDone}
            focusableWhenDisabled
            onClick={() => onChoose(id)}
          >
            <span>{label}</span>
            {mark ? (
              <Icon
                className={
                  mark === 'good'
                    ? 'absolute top-1.5 right-2 size-4.5 animate-pop text-success'
                    : 'absolute top-1.5 right-2 size-4.5 animate-pop text-destructive'
                }
              />
            ) : null}
            {said ? <span className='sr-only'> ({said})</span> : null}
          </Button>
        )
      })}
    </div>
  </div>
)
