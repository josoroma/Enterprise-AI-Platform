import { animate } from 'motion/react'
import { useEffect, useRef, useState } from 'react'

import { useLessMotion } from '@/hooks/use-less-motion'
import { nextLeft, shownCase } from '@/lib/labs/cases'
import { OFF } from '@/lib/labs/constants'
import { TRIP_SECONDS } from '@/lib/labs/error-report/constants'
import type { ReportState } from '@/lib/labs/error-report/types'
import {
  currentRun,
  ON,
  openCase,
  setField,
  setFlag,
  startReport,
} from '@/lib/labs/error-report/utils'
import {
  keepDates,
  readReport,
  tellEnd,
  viewEnd,
  viewGoal,
  viewNote,
  viewRoads,
  viewSheet,
} from '@/lib/labs/error-report/view'
import type { LabProps } from '@/lib/labs/types'

/** The case on screen, the result written for it and where that leads. */
export const useErrorReportLab = ({
  spec,
  locale,
}: LabProps<'error-report'>) => {
  const [state, setState] = useState(() => startReport(spec))
  // The share of the trip the result has done, while it moves.
  const [at, setAt] = useState<number | null>(null)
  const still = useLessMotion()
  const stopTrip = useRef<(() => void) | null>(null)
  const casesRef = useRef<HTMLDivElement>(null)
  const sheetRef = useRef<HTMLParagraphElement>(null)
  const isLeaving = useRef(false)

  useEffect(() => () => stopTrip.current?.(), [])

  // The button that opens another case goes away with the old one. Focus goes
  // to the result to write, and the case it belongs to scrolls in.
  useEffect(() => {
    if (!isLeaving.current) return
    isLeaving.current = false
    sheetRef.current?.focus({ preventScroll: true })
    shownCase(casesRef.current)?.scrollIntoView({ block: 'nearest' })
  }, [state])

  const show = (next: ReportState, isSent: boolean) => {
    stopTrip.current?.()
    stopTrip.current = null
    setState(next)
    if (still || !isSent) {
      setAt(null)
      return
    }
    const { laps } = viewRoads(spec, next, null, locale)
    setAt(0)
    const trip = animate(0, 1, {
      duration: TRIP_SECONDS.first + (laps - 1) * TRIP_SECONDS.again,
      ease: 'linear',
      onUpdate: setAt,
      onComplete: () => setAt(null),
    })
    stopTrip.current = () => trip.stop()
  }

  const another = nextLeft(spec.cases, state.caseId, ({ id }) =>
    state.solved.includes(id),
  )
  const isSolved = currentRun(spec, state).tone === 'good'

  return {
    casesRef,
    sheetRef,
    cases: {
      value: state.caseId,
      cases: spec.cases.map(({ id, happened }) => ({
        id,
        text: keepDates(happened[locale]),
        isDone: state.solved.includes(id),
      })),
      onValueChange: (id: string) => show(openCase(state, id), false),
    },
    sheet: viewSheet(spec, state, locale),
    onFlagChange: (isOn: boolean) => show(setFlag(spec, state, isOn), true),
    onFieldChange: (id: string, value: string) =>
      show(setField(spec, state, id, value === OFF ? null : value), true),
    onTextChange: (id: string, isOn: boolean) =>
      show(setField(spec, state, id, isOn ? ON : null), true),
    roads: viewRoads(spec, state, at, locale),
    end: viewEnd(spec, state, at, locale),
    onAnother:
      isSolved && another
        ? () => {
            isLeaving.current = true
            show(openCase(state, another), false)
          }
        : null,
    story: tellEnd(spec, state, locale),
    reading: readReport(spec, state, locale),
    goal: viewGoal(spec, state, locale),
    note: viewNote(spec, locale),
    isAtStart: Object.keys(state.sheets).length === 0,
    onRestart: () => {
      isLeaving.current = true
      show(startReport(spec), false)
    },
  }
}
