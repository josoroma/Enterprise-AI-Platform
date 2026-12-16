import { useEffect, useMemo, useRef, useState } from 'react'

import { useLessMotion } from '@/hooks/use-less-motion'
import { shownCase } from '@/lib/labs/cases'
import { STILL_TRANSITION } from '@/lib/labs/constants'
import { FALL_TRANSITION } from '@/lib/labs/model-picker/constants'
import type { Switchable } from '@/lib/labs/model-picker/types'
import {
  answerJob,
  askQuality,
  chooseCandidate,
  chooseJob,
  startPicker,
  switchCache,
  toggleNeed,
} from '@/lib/labs/model-picker/utils'
import { viewPicker } from '@/lib/labs/model-picker/view'
import type { LabProps } from '@/lib/labs/types'

/** What each job was asked for, who was chosen, and what that shows. */
export const useModelPickerLab = ({
  spec,
  locale,
}: LabProps<'model-picker'>) => {
  const [state, setState] = useState(() => startPicker(spec))
  const still = useLessMotion()
  const jobRef = useRef<HTMLDivElement>(null)
  const needsRef = useRef<HTMLParagraphElement>(null)
  const isMovingOn = useRef(false)
  const view = useMemo(
    () => viewPicker(spec, state, locale),
    [spec, state, locale],
  )

  // The button just pressed is gone and the new job starts above it, so focus
  // and the page go to where its work begins.
  useEffect(() => {
    if (!isMovingOn.current) return
    isMovingOn.current = false
    needsRef.current?.focus({ preventScroll: true })
    shownCase(jobRef.current)?.scrollIntoView({ block: 'nearest' })
  }, [state])

  return {
    ...view,
    jobRef,
    needsRef,
    jobId: state.jobId,
    transition: still ? STILL_TRANSITION : FALL_TRANSITION,
    onJobChange: (jobId: string) =>
      setState((current) => chooseJob(current, jobId)),
    onNeedToggle: (need: Switchable) =>
      setState((current) => toggleNeed(current, need)),
    onQualityChange: (quality: number) =>
      setState((current) => askQuality(current, quality)),
    onCacheChange: (isCached: boolean) =>
      setState((current) => switchCache(current, isCached)),
    onChoose: (id: string) =>
      setState((current) => chooseCandidate(current, id)),
    onAnswer: () => setState((current) => answerJob(spec, current)),
    onNext: () => {
      const jobId = view.next?.jobId
      isMovingOn.current = true
      setState(jobId ? chooseJob(state, jobId) : startPicker(spec))
    },
  }
}
