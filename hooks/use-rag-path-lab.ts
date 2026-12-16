import { useEffect, useMemo, useState } from 'react'

import { useLessMotion } from '@/hooks/use-less-motion'
import { MOTIONS, REST_MS, STILL } from '@/lib/labs/rag-path/constants'
import type { Cut } from '@/lib/labs/rag-path/types'
import {
  changeSetup,
  chooseQuestion,
  goToStep,
  isAtStart,
  settle,
  startPath,
} from '@/lib/labs/rag-path/utils'
import { viewPath } from '@/lib/labs/rag-path/view'
import type { LabProps } from '@/lib/labs/types'

/** The question on its way, how the search is set up and what comes out. */
export const useRagPathLab = ({ spec, locale }: LabProps<'rag-path'>) => {
  const [state, setState] = useState(() => startPath(spec))
  const still = useLessMotion()
  const view = useMemo(
    () => viewPath(spec, state, locale),
    [spec, state, locale],
  )

  // A slider on its way to 4 passes over 2, and that is not an answer yet.
  useEffect(() => {
    const rest = setTimeout(
      () => setState((current) => settle(spec, current)),
      REST_MS,
    )
    return () => clearTimeout(rest)
  }, [spec, state])

  return {
    view,
    questionId: state.questionId,
    setup: state.setup,
    motions: still ? STILL : MOTIONS,
    isAtStart: isAtStart(spec, state),
    onQuestionChange: (id: string) =>
      setState((current) => chooseQuestion(current, id)),
    onStepChange: (step: number) =>
      setState((current) => goToStep(current, step)),
    onCutChange: (cut: Cut) =>
      setState((current) => changeSetup(current, { cut })),
    onCountChange: (count: number) =>
      setState((current) => changeSetup(current, { count })),
    onSyncChange: (isSynced: boolean) =>
      setState((current) => changeSetup(current, { isSynced })),
    onRestart: () => setState(startPath(spec)),
  }
}
