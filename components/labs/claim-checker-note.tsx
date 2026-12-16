import { motion } from 'motion/react'

import { cn } from '@/lib/design/cn'
import type { Locale } from '@/lib/i18n/types'
import { fillText } from '@/lib/i18n/utils'
import {
  CLAIM_CHECKER_TEXT,
  NOTE_LOOKS,
  THREAD_TRANSITION,
} from '@/lib/labs/claim-checker/constants'
import type { NoteView } from '@/lib/labs/claim-checker/types'
import { STILL_TRANSITION } from '@/lib/labs/constants'

type ClaimCheckerNoteProps = {
  locale: Locale
  note: NoteView
  isStill: boolean
  onChoose: (id: string) => void
}

/** A note of the company. It is a button while a claim waits for an answer. */
export const ClaimCheckerNote = ({
  locale,
  note: { id, letter, title, text, tag, look, isPicked, isOpen, hasMoved },
  isStill,
  onChoose,
}: ClaimCheckerNoteProps) => {
  const inside = (
    <>
      <span
        aria-hidden
        data-port='note'
        data-id={id}
        className='absolute top-2.5 -left-3 grid size-6 place-items-center rounded-full border border-foreground bg-foreground font-mono text-xs font-semibold text-background @max-[13rem]:top-1 @max-[13rem]:left-0'
      >
        {letter}
      </span>
      <span className='sr-only'>
        {fillText(CLAIM_CHECKER_TEXT.note[locale], { letter })}.{' '}
      </span>
      {/* A new key when an old source takes its place, which lets it in. */}
      <motion.span
        key={text}
        initial={hasMoved ? { opacity: 0, y: -6 } : false}
        animate={{ opacity: 1, y: 0 }}
        transition={isStill ? STILL_TRANSITION : THREAD_TRANSITION}
        className='block'
      >
        <span className='block leading-snug font-medium'>
          {title}
          {tag ? (
            <>
              {' '}
              <span className='inline-block rounded-full border border-foreground/60 px-2 text-sm font-normal'>
                {tag}
              </span>
            </>
          ) : null}
        </span>{' '}
        <span className='mt-0.5 block text-sm leading-snug text-pretty'>
          {text}
        </span>
      </motion.span>
    </>
  )
  const card = cn(
    'relative block w-full rounded-2xl border py-2.5 pr-3 pl-5 text-left transition-colors @max-[13rem]:px-2 @max-[13rem]:pt-8 @max-[13rem]:hyphens-auto',
    NOTE_LOOKS[look],
  )
  return (
    <li>
      {isOpen ? (
        <button
          type='button'
          aria-pressed={isPicked}
          className={cn(
            card,
            'cursor-pointer touch-manipulation hover:bg-accent',
          )}
          onClick={() => onChoose(id)}
        >
          {inside}
        </button>
      ) : (
        <div className={card}>{inside}</div>
      )}
    </li>
  )
}
