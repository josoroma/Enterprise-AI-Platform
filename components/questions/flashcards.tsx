'use client'

import { ScriptNotice } from '@/components/layout/script-notice'
import { Flashcard } from '@/components/questions/flashcard'
import { Button } from '@/components/ui/button'
import { useFlashcards } from '@/hooks/use-flashcards'
import type { Flashcard as FlashcardData } from '@/lib/content/schema'
import type { Locale } from '@/lib/i18n/types'
import { fillText } from '@/lib/i18n/utils'
import type { LessonKey } from '@/lib/progress/types'
import { FLASHCARD_TEXT } from '@/lib/questions/constants'

type FlashcardsProps = {
  lessonKey: LessonKey
  cards: FlashcardData[]
  locale: Locale
}

export const Flashcards = ({ lessonKey, cards, locale }: FlashcardsProps) => {
  const {
    deck,
    card,
    flipped,
    knownCount,
    actionRef,
    onFlip,
    onJudge,
    onRestart,
  } = useFlashcards(lessonKey, cards)
  return (
    <>
      <p className='mt-2 font-medium tabular-nums'>
        {fillText(FLASHCARD_TEXT.saved[locale], {
          known: knownCount,
          total: cards.length,
        })}
      </p>
      <ScriptNotice locale={locale} />
      {card ? (
        <Flashcard
          key={`${deck.round}-${card.id}`}
          card={card}
          position={fillText(FLASHCARD_TEXT.position[locale], {
            round: deck.round,
            position: deck.position + 1,
            total: deck.cardIds.length,
          })}
          flipped={flipped}
          locale={locale}
          flipRef={actionRef}
          onFlip={onFlip}
          onJudge={onJudge}
        />
      ) : (
        <div className='mt-6 grid min-h-95 place-content-center justify-items-center gap-5 rounded-3xl border bg-card p-6 text-center text-card-foreground'>
          <p
            id='flashcards-finished'
            className='text-2xl font-semibold text-balance'
          >
            {fillText(FLASHCARD_TEXT.finished[locale], { total: cards.length })}
          </p>
          <Button
            ref={actionRef}
            variant='outline'
            aria-describedby='flashcards-finished'
            onClick={onRestart}
          >
            {FLASHCARD_TEXT.restart[locale]}
          </Button>
        </div>
      )}
    </>
  )
}
