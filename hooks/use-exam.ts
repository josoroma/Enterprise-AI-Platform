import { useMemo, useRef, useState } from 'react'
import { flushSync } from 'react-dom'

import { useProgress } from '@/hooks/use-progress'
import type { ExamPaper } from '@/lib/exam/types'
import { knownAnswers } from '@/lib/exam/utils'
import type { ExamAttempt } from '@/lib/progress/schema'
import { examProgress, examStage } from '@/lib/progress/utils'
import { scrollBlock } from '@/lib/questions/utils'

/**
 * Where the reader is with a practice exam: before it, in it or at its result.
 * The saved attempt decides, so a reload or the other edition goes on from
 * the same place.
 */
export const useExam = ({ courseId, questions }: ExamPaper) => {
  const { attempt: saved, history } = useProgress((state) =>
    examProgress(state, courseId),
  )
  const startExam = useProgress((state) => state.startExam)
  // Which result the reader left to start again. Another attempt, even one from
  // another tab, shows its own result.
  const [left, setLeft] = useState<number | null>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const attempt = useMemo(
    () =>
      saved && { ...saved, answers: knownAnswers(questions, saved.answers) },
    [questions, saved],
  )

  /**
   * Makes a change that replaces what is on the page, then takes focus to its
   * heading. Only what the reader does comes through here: loading a saved
   * attempt moves nothing.
   */
  const onMove = (change: () => void) => {
    flushSync(change)
    headingRef.current?.focus({ preventScroll: true })
    const panel = panelRef.current
    panel?.scrollIntoView({
      block: scrollBlock(panel.offsetHeight, window.innerHeight),
    })
  }

  return {
    stage:
      attempt?.finished && attempt.started === left
        ? 'start'
        : examStage(attempt),
    attempt,
    history,
    panelRef,
    headingRef,
    onMove,
    onStart: (clock: ExamAttempt['clock']) =>
      onMove(() => startExam({ courseId, started: Date.now() }, clock)),
    onRestart: () => onMove(() => setLeft(attempt?.started ?? null)),
    onBack: () => onMove(() => setLeft(null)),
  }
}
