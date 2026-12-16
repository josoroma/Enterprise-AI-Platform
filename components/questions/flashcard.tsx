'use client'

import type { RefObject } from 'react'

import { RichText } from '@/components/lesson/rich-text'
import { Button } from '@/components/ui/button'
import type { Flashcard as FlashcardData } from '@/lib/content/schema'
import type { Locale } from '@/lib/i18n/types'
import { FLASHCARD_TEXT } from '@/lib/questions/constants'

type FlashcardProps = {
  card: FlashcardData
  /** Round and place in it, in words. */
  position: string
  flipped: boolean
  locale: Locale
  flipRef: RefObject<HTMLButtonElement | null>
  onFlip: () => void
  onJudge: (known: boolean) => void
}

/**
 * Both faces and the button share one grid cell: the taller face sets the
 * height, and the button's area covers the card. The answer is hidden from
 * screen readers until the flip, and then comes after the question.
 */
export const Flashcard = ({
  card,
  position,
  flipped,
  locale,
  flipRef,
  onFlip,
  onJudge,
}: FlashcardProps) => {
  const frontId = `flashcard-${card.id}-front`
  const positionId = `flashcard-${card.id}-position`
  const [front, back] = [card.front, card.back].map((side) => (
    <RichText
      key={side[locale]}
      text={side[locale]}
      terms={[]}
      sources={[]}
      locale={locale}
    />
  ))
  return (
    <div className='mt-6'>
      <div className='group relative grid perspective-distant'>
        <div
          data-flipped={flipped ? '' : undefined}
          className='col-start-1 row-start-1 grid min-h-80 transition-transform duration-500 transform-3d data-flipped:rotate-x-180'
        >
          <div className='col-start-1 row-start-1 grid content-start gap-6 rounded-3xl border bg-card p-6 pb-24 text-card-foreground backface-hidden group-hover:border-signal sm:p-8 sm:pb-28'>
            <p id={positionId} className='text-sm tabular-nums'>
              {position}
            </p>
            <p
              id={frontId}
              className='max-w-[40ch] text-2xl leading-snug font-semibold text-pretty'
            >
              {front}
            </p>
          </div>
          <div className='col-start-1 row-start-1 grid rotate-x-180 content-start gap-4 rounded-3xl border border-signal bg-card p-6 pb-24 text-card-foreground backface-hidden sm:p-8 sm:pb-28'>
            <p aria-hidden className='max-w-[62ch] text-muted-foreground'>
              {front}
            </p>
            <div className='grid max-w-[52ch] text-xl leading-relaxed text-pretty'>
              <p aria-hidden className='invisible col-start-1 row-start-1'>
                {back}
              </p>
              <p aria-live='polite' className='col-start-1 row-start-1'>
                {flipped ? back : null}
              </p>
            </div>
          </div>
        </div>
        <Button
          ref={flipRef}
          variant='secondary'
          aria-describedby={`${positionId} ${frontId}`}
          onClick={onFlip}
          className='z-1 col-start-1 row-start-1 m-6 self-end justify-self-start after:absolute after:inset-0 after:rounded-3xl sm:m-8 noscript:hidden'
        >
          {FLASHCARD_TEXT[flipped ? 'showFront' : 'showBack'][locale]}
        </Button>
      </div>
      <div className='mt-4 flex min-h-11 flex-wrap gap-3'>
        {flipped ? (
          <>
            <Button variant='outline' onClick={() => onJudge(false)}>
              {FLASHCARD_TEXT.again[locale]}
            </Button>
            <Button onClick={() => onJudge(true)}>
              {FLASHCARD_TEXT.known[locale]}
            </Button>
          </>
        ) : null}
      </div>
    </div>
  )
}
