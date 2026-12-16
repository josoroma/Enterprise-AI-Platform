import { useState } from 'react'
import type { SubmitEvent } from 'react'

import { useQuestionFocus } from '@/hooks/use-question-focus'
import type { Question } from '@/lib/content/schema'
import type { QuestionPhase } from '@/lib/questions/types'
import { isComplete, isRight } from '@/lib/questions/utils'

/** One question answered on its own, as many times as the reader wants. */
export const useCheckQuestion = (
  question: Question,
  onAnswer?: (questionId: string, right: boolean) => void,
) => {
  const [chosen, setChosen] = useState<string[]>([])
  const [phase, setPhase] = useState<QuestionPhase>('choosing')
  const { resultRef, promptRef } = useQuestionFocus(phase === 'answered')

  return {
    chosen,
    phase,
    resultRef,
    promptRef,
    onChoose: (optionIds: string[]) => {
      setChosen(optionIds)
      setPhase('choosing')
    },
    onSubmit: (event: SubmitEvent<HTMLFormElement>) => {
      event.preventDefault()
      if (!isComplete(question, chosen)) {
        setPhase('missing')
        return
      }
      setPhase('answered')
      onAnswer?.(question.id, isRight(question, chosen))
    },
    onRetry: () => {
      setChosen([])
      setPhase('choosing')
    },
  }
}
