import { useEffect, useRef, useState } from 'react'

import { useLessMotion } from '@/hooks/use-less-motion'
import type {
  CheckerState,
  Edit,
  Places,
  Point,
  Verdict,
} from '@/lib/labs/claim-checker/types'
import {
  chooseClaim,
  choosePassage,
  chooseVerdict,
  editClaim,
  isChecked,
  moveThreshold,
  readSheet,
  startChecker,
  stepAhead,
} from '@/lib/labs/claim-checker/utils'
import { viewChecker } from '@/lib/labs/claim-checker/view'
import type { LabProps } from '@/lib/labs/types'

/** The claim being checked, what the reader said of each one and the scores. */
export const useClaimCheckerLab = ({
  spec,
  locale,
}: LabProps<'claim-checker'>) => {
  const [state, setState] = useState(() => startChecker(spec))
  const [board, setBoard] = useState<HTMLElement | null>(null)
  const [places, setPlaces] = useState<Places | null>(null)
  const isStill = useLessMotion()
  const follows = useRef<'answer' | 'claim' | null>(null)

  // The texts decide how tall each row is, so the page says where they are. A
  // new observer reports once before the next paint, and then on every resize.
  useEffect(() => {
    if (!board) return
    const ports = [...board.querySelectorAll<HTMLElement>('[data-port]')]
    const watcher = new ResizeObserver(() => {
      const { left, top, width, height } = board.getBoundingClientRect()
      const placed = (kind: string, side: 'left' | 'right') =>
        Object.fromEntries(
          ports
            .filter(({ dataset }) => dataset.port === kind)
            .map((port): [string, Point] => {
              const box = port.getBoundingClientRect()
              return [
                port.dataset.id ?? '',
                { x: box[side] - left, y: box.top - top + box.height / 2 },
              ]
            }),
        )
      setPlaces({
        width,
        height,
        claims: placed('claim', 'right'),
        notes: placed('note', 'left'),
      })
    })
    watcher.observe(board)
    for (const port of ports)
      if (port.parentElement) watcher.observe(port.parentElement)
    return () => watcher.disconnect()
  }, [board, state])

  // The button just pressed is gone, so focus goes to the line over it. It is
  // on the page twice, and the place CSS hides ignores this. A reader down at
  // the last note can have that line, or the next claim, above the screen.
  useEffect(() => {
    const target = follows.current
    follows.current = null
    if (!target) return
    const lab = board?.closest('section')
    for (const prompt of lab?.querySelectorAll<HTMLElement>('[data-prompt]') ??
      []) {
      prompt.focus({ preventScroll: true })
      const part = target === 'claim' ? prompt.closest('[data-claim]') : prompt
      part?.scrollIntoView({ block: 'nearest' })
    }
  }, [board, state])

  const answer = (next: CheckerState) => {
    if (isChecked(next, readSheet(spec, next).current))
      follows.current = 'answer'
    setState(next)
  }
  const open = (next: CheckerState) => {
    follows.current = 'claim'
    setState(next)
  }

  return {
    view: viewChecker(spec, state, places, locale),
    places,
    isStill,
    attachBoard: setBoard,
    onClaimChange: (claim: string) =>
      setState((now) => chooseClaim(now, claim)),
    onVerdictChange: (verdict: Verdict) =>
      answer(chooseVerdict(spec, state, verdict)),
    onNoteChange: (passage: string) =>
      answer(choosePassage(spec, state, passage)),
    onEditChange: (edit: Edit) => setState(editClaim(spec, state, edit)),
    onThresholdChange: (threshold: number) =>
      setState((now) => moveThreshold(now, threshold)),
    onNext: () => {
      const step = stepAhead(spec, state)
      if (!step) return
      // Changing the source leaves the button where it is, with its focus.
      if (state.stage === 'check') open(step.to)
      else setState(step.to)
    },
    onRestart: () => open(startChecker(spec)),
  }
}
