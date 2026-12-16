import { bindDrag } from '@ui-sdk/core'
import { animate } from 'motion/react'
import {
  type KeyboardEvent,
  type PointerEvent,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'

import { useLessMotion } from '@/hooks/use-less-motion'
import { fillText } from '@/lib/i18n/utils'
import {
  DRIFT_MONITOR_TEXT,
  FRAMES,
  STEP_SECONDS,
  WEEK_SECONDS,
  WEEKS,
} from '@/lib/labs/drift-monitor/constants'
import type { DriftState, Frame, Policy } from '@/lib/labs/drift-monitor/types'
import {
  captionDrift,
  choosePolicy,
  describeDrift,
  describeGoal,
  describeModel,
  drawDrift,
  goToWeek,
  levelAt,
  levelByKey,
  listTotals,
  meetsGoal,
  policyOf,
  readDrift,
  runSeason,
  startDrift,
  studyChange,
} from '@/lib/labs/drift-monitor/utils'
import type { LabProps } from '@/lib/labs/types'

export const useDriftMonitorLab = ({
  spec,
  locale,
}: LabProps<'drift-monitor'>) => {
  const [state, setState] = useState<DriftState>(startDrift)
  // Where the drawing is on its way to a week. Null while it rests.
  const [trip, setTrip] = useState<{ at: number; isPlaying: boolean } | null>(
    null,
  )
  const still = useLessMotion()
  const stopTrip = useRef<(() => void) | null>(null)
  const stopDrag = useRef<(() => void) | null>(null)
  const { change, within } = spec
  const { kind, weeksApart, level, played, met } = state
  const policy = useMemo(
    () => policyOf({ kind, weeksApart, level }),
    [kind, weeksApart, level],
  )
  const reference = useMemo(() => studyChange(change, within), [change, within])
  const season = useMemo(
    () => runSeason(change, within, policy),
    [change, within, policy],
  )
  const at = trip?.at ?? state.week
  const isPlaying = trip?.isPlaying ?? false
  const week = isPlaying ? Math.round(at) : state.week

  useEffect(
    () => () => {
      stopTrip.current?.()
      stopDrag.current?.()
    },
    [],
  )

  const isEnough = (item: Policy) =>
    meetsGoal(runSeason(change, within, item), reference.goal)

  const rest = () => {
    stopTrip.current?.()
    setTrip(null)
  }

  const onWeekChange = (next: number) => {
    stopTrip.current?.()
    setState((current) => goToWeek(current, next, isEnough))
    if (still || at === next) {
      setTrip(null)
      return
    }
    // The season stops now, not with the first frame of the step.
    setTrip({ at, isPlaying: false })
    const run = animate(at, next, {
      duration: STEP_SECONDS,
      ease: 'easeOut',
      onUpdate: (value) => setTrip({ at: value, isPlaying: false }),
      onComplete: () => setTrip(null),
    })
    stopTrip.current = () => run.stop()
  }

  const onPlay = () => {
    const finish = () => {
      setState((current) => goToWeek(current, WEEKS, isEnough))
      setTrip(null)
    }
    stopTrip.current?.()
    if (still) {
      finish()
      return
    }
    setState((current) => goToWeek(current, 0, isEnough))
    setTrip({ at: 0, isPlaying: true })
    const run = animate(0, WEEKS, {
      duration: WEEKS * WEEK_SECONDS,
      ease: 'linear',
      onUpdate: (value) => setTrip({ at: value, isPlaying: true }),
      onComplete: finish,
    })
    stopTrip.current = () => run.stop()
  }

  const onChoice = (
    choice: Partial<Pick<DriftState, 'kind' | 'weeksApart' | 'level'>>,
  ) => {
    rest()
    setState((current) => choosePolicy(current, choice))
  }

  const draw = (frame: Frame) =>
    drawDrift(
      {
        spec,
        policy,
        season,
        idle: reference.idle,
        at,
        knowsIdle: played.some((item) => item.kind === 'never'),
      },
      frame,
    )

  return {
    about: describeModel(spec, locale),
    drawing: {
      narrow: draw(FRAMES.narrow),
      wide: draw(FRAMES.wide),
      captions: captionDrift(season, week, change, locale),
      description: describeDrift(spec, policy, season, week, locale),
      onGripKeyDown: (event: KeyboardEvent) => {
        const next = levelByKey(level, event.key)
        if (next === null) return
        event.preventDefault()
        // At either end the line stays, and so does the season that plays.
        if (next !== level) onChoice({ level: next })
      },
      onGripPointerDown: (event: PointerEvent<HTMLElement>, frame: Frame) => {
        const plane = event.currentTarget.parentElement
        if (!plane || event.button !== 0) return
        const { top, height } = event.currentTarget.getBoundingClientRect()
        // Holding the grip off its center must not move the line.
        const offset = event.clientY - top - height / 2
        let last = level
        stopDrag.current?.()
        stopDrag.current = bindDrag(event.currentTarget, event.nativeEvent, {
          cancelOnEscape: true,
          onMove: ({ y }) => {
            const box = plane.getBoundingClientRect()
            const next = levelAt(y - offset, box, frame)
            if (next === last) return
            last = next
            onChoice({ level: next })
          },
          onEnd: (end, canceled) => {
            // Only Escape puts the line back. A lost pointer leaves it there.
            if (canceled && end.type !== 'pointercancel') setState(state)
          },
        })
      },
    },
    policy: {
      kind,
      weeksApart,
      level,
      onKindChange: (next: Policy['kind']) => onChoice({ kind: next }),
      onWeeksApartChange: (next: number) => onChoice({ weeksApart: next }),
      onLevelChange: (next: number) => onChoice({ level: next }),
    },
    stepper: {
      step: week,
      max: WEEKS,
      display: fillText(DRIFT_MONITOR_TEXT.weekOf[locale], { week }),
      onStepChange: onWeekChange,
    },
    onPlay,
    goal: {
      reached: met !== null,
      text: describeGoal(spec, met, reference.goal, locale),
    },
    totals: listTotals(spec, { played, met }, reference.goal, locale),
    reading: isPlaying
      ? DRIFT_MONITOR_TEXT.readPlaying[locale]
      : readDrift(change, policy, season, reference, week, locale),
    simulated: DRIFT_MONITOR_TEXT.simulated[locale],
  }
}
