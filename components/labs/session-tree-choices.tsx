import type { RefObject } from 'react'

import { Button } from '@/components/ui/button'
import { CheckIcon } from '@/components/ui/check-icon'
import { CrossIcon } from '@/components/ui/cross-icon'
import { cn } from '@/lib/design/cn'
import type { Locale } from '@/lib/i18n/types'
import { LAB_TEXT } from '@/lib/labs/constants'
import type { ChoiceView, Way } from '@/lib/labs/session-tree/types'

type SessionTreeChoicesProps = {
  locale: Locale
  ask: string
  askRef: RefObject<HTMLParagraphElement | null>
  choices: readonly ChoiceView[]
  onChoose: (way: Way) => void
}

/**
 * The three ways to go on. They are buttons, because in a radio group the
 * arrow keys would give an answer on the way to another.
 */
export const SessionTreeChoices = ({
  locale,
  ask,
  askRef,
  choices,
  onChoose,
}: SessionTreeChoicesProps) => (
  <div
    role='group'
    aria-label={ask}
    className='grid grid-cols-[minmax(0,1fr)] gap-2'
  >
    <p ref={askRef} tabIndex={-1} className='w-fit rounded-sm font-medium'>
      {ask}
    </p>
    <div className='grid grid-cols-[repeat(auto-fit,minmax(min(5.5rem,100%),1fr))] gap-2 sm:max-w-2xl'>
      {choices.map(({ way, label, isChosen, isRight }) => {
        const Icon = isRight ? CheckIcon : CrossIcon
        return (
          <Button
            key={way}
            variant='outline'
            aria-pressed={isChosen}
            className='relative min-h-12 rounded-2xl! px-2! py-1.5 text-center leading-tight aria-pressed:border-signal aria-pressed:bg-signal/8'
            onClick={() => onChoose(way)}
          >
            <span className='min-w-0'>{label}</span>
            {/* On the corner, where it takes no room from the words. */}
            {isChosen ? (
              <span className='absolute -top-2 -right-1.5 animate-pop rounded-full border border-transparent bg-card'>
                <Icon
                  className={cn(
                    'size-5',
                    isRight ? 'text-success' : 'text-destructive',
                  )}
                />
                <span className='sr-only'>{` (${LAB_TEXT[isRight ? 'isRight' : 'isWrong'][locale]})`}</span>
              </span>
            ) : null}
          </Button>
        )
      })}
    </div>
  </div>
)
