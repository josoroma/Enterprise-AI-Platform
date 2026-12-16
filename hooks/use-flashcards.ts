import { useEffect, useRef, useState } from 'react'

import { useProgress } from '@/hooks/use-progress'
import type { Flashcard } from '@/lib/content/schema'
import type { LessonKey } from '@/lib/progress/types'
import { lessonProgress } from '@/lib/progress/utils'
import { currentCard, judgeCard, startDeck } from '@/lib/questions/utils'

/** A pass through the cards, round after round until the reader knows all. */
export const useFlashcards = (lessonKey: LessonKey, cards: Flashcard[]) => {
  const saved = useProgress((state) => lessonProgress(state, lessonKey).cards)
  const recordCard = useProgress((state) => state.recordCard)
  const [deck, setDeck] = useState(() => startDeck(cards.map(({ id }) => id)))
  const [flipped, setFlipped] = useState(false)
  // The button that takes over when the pressed one leaves the page.
  const actionRef = useRef<HTMLButtonElement>(null)
  const deckBefore = useRef(deck)

  useEffect(() => {
    if (deckBefore.current === deck) return
    deckBefore.current = deck
    actionRef.current?.focus()
  }, [deck])

  const cardId = currentCard(deck)

  return {
    deck,
    card: cards.find((card) => card.id === cardId) ?? null,
    flipped,
    knownCount: cards.filter((card) => saved[card.id] === 'known').length,
    actionRef,
    onFlip: () => setFlipped((current) => !current),
    onJudge: (known: boolean) => {
      if (cardId === null) return
      recordCard(lessonKey, cardId, known)
      setFlipped(false)
      setDeck(judgeCard(deck, known))
    },
    onRestart: () => {
      setFlipped(false)
      setDeck(startDeck(cards.map(({ id }) => id)))
    },
  }
}
