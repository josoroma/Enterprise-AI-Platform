import { useId, useMemo, useState } from 'react'

import { useLessMotion } from '@/hooks/use-less-motion'
import { STILL_TRANSITION } from '@/lib/labs/constants'
import { CLOSER_TRANSITION } from '@/lib/labs/inference-modes/constants'
import type { Mode } from '@/lib/labs/inference-modes/types'
import {
  chooseJob,
  chooseMode,
  startDay,
  viewDay,
} from '@/lib/labs/inference-modes/utils'
import type { LabProps } from '@/lib/labs/types'

/** The job under study, the ways tried for each one and what they show. */
export const useInferenceModesLab = ({
  spec,
  locale,
}: LabProps<'inference-modes'>) => {
  const [state, setState] = useState(() => startDay(spec))
  const id = useId()
  const still = useLessMotion()
  const view = useMemo(
    () => viewDay(spec, state, locale),
    [spec, state, locale],
  )

  return {
    view,
    id,
    jobId: state.jobId,
    /** A day passes once after each choice, unless motion is reduced. */
    isSweeping: state.isSweeping && !still,
    transition: still ? STILL_TRANSITION : CLOSER_TRANSITION,
    onJobChange: (jobId: string) =>
      setState((current) => chooseJob(current, jobId)),
    onModeChange: (mode: Mode) =>
      setState((current) => chooseMode(current, mode)),
  }
}
