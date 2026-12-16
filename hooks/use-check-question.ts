import { useState } from 'react'

import type { Question } from '@/lib/content/schema'
import { isComplete, isRight } from '@/lib/questions/utils'

/**
 * One question answered on its own, as many times as the reader wants. The
 * choice that completes the answer is the one that grades it.
 */
export const useCheckQuestion = (
  question: Question,
  onAnswer?: (questionId: string, right: boolean) => void,
) => {
  const [chosen, setChosen] = useState<string[]>([])

  return {
    chosen,
    isAnswered: isComplete(question, chosen),
    onChoose: (optionIds: string[]) => {
      setChosen(optionIds)
      if (isComplete(question, optionIds))
        onAnswer?.(question.id, isRight(question, optionIds))
    },
    onRetry: () => setChosen([]),
  }
}
