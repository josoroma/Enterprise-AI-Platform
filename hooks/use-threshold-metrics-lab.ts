import { bindDrag } from '@ui-sdk/core'
import {
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from 'react'

import { useLessMotion } from '@/hooks/use-less-motion'
import { STILL_TRANSITION } from '@/lib/labs/constants'
import { FRAMES, LINE_TRANSITION } from '@/lib/labs/threshold-metrics/constants'
import type { SeasonState } from '@/lib/labs/threshold-metrics/types'
import {
  answerLine,
  lineAt,
  lineByKey,
  moveLine,
  planSeason,
  startSeason,
  viewSeason,
} from '@/lib/labs/threshold-metrics/utils'
import type { LabProps } from '@/lib/labs/types'

/** Where the line is, what the reader compares it with, and what that shows. */
export const useThresholdMetricsLab = ({
  spec,
  locale,
}: LabProps<'threshold-metrics'>) => {
  const [state, setState] = useState<SeasonState>(() => startSeason(spec))
  const [plot, setPlot] = useState<HTMLElement | null>(null)
  const still = useLessMotion()
  const compareId = useId()
  const stopDrag = useRef<(() => void) | null>(null)
  const plans = useMemo(
    () => ({
      narrow: planSeason(FRAMES.narrow, spec, locale),
      wide: planSeason(FRAMES.wide, spec, locale),
    }),
    [spec, locale],
  )

  useEffect(() => () => stopDrag.current?.(), [])

  const move = (tenths: number) =>
    setState((current) => moveLine(current, tenths))

  const { tenths, from, isPaper, isSolved } = state
  const { threshold, boxes, ...view } = viewSeason(spec, state, locale)

  return {
    ...view,
    compareId,
    isPaper,
    isSolved,
    onThresholdChange: move,
    onPaperChange: (next: boolean) =>
      setState((current) => ({ ...current, isPaper: next, isWrong: false })),
    onGuess: () => setState((current) => answerLine(current, spec)),
    chart: {
      locale,
      boxes,
      threshold,
      tenths,
      from,
      still,
      transition: still ? STILL_TRANSITION : LINE_TRANSITION,
    },
    line: {
      locale,
      plans,
      tenths,
      threshold,
      attachPlot: setPlot,
      onPlotClick: ({ clientX }: MouseEvent) => {
        if (plot) move(lineAt(clientX, plot.getBoundingClientRect()))
      },
      onLineKeyDown: (event: KeyboardEvent) => {
        const next = lineByKey(tenths, event.key)
        if (next === null) return
        event.preventDefault()
        move(next)
      },
      onLinePointerDown: (event: PointerEvent<HTMLElement>) => {
        if (!plot || event.button !== 0) return
        const line = event.currentTarget
        const box = line.getBoundingClientRect()
        // Holding the line off its center must not make it jump to the pointer.
        const grip = event.clientX - box.left - box.width / 2
        const began = state
        stopDrag.current?.()
        stopDrag.current = bindDrag(line, event.nativeEvent, {
          cancelOnEscape: true,
          onMove: ({ x }) =>
            move(lineAt(x - grip, plot.getBoundingClientRect())),
          onEnd: (end, canceled) => {
            // Only Escape puts the line back. A lost pointer leaves it there.
            if (canceled && end.type !== 'pointercancel')
              setState((current) => ({ ...began, isSolved: current.isSolved }))
          },
        })
      },
    },
  }
}
