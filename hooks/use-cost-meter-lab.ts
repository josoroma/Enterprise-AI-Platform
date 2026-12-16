import { bindDrag } from '@ui-sdk/core'
import { animate } from 'motion/react'
import {
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'

import { useLessMotion } from '@/hooks/use-less-motion'
import { formatNumber, formatTime } from '@/lib/format/utils'
import { fillText } from '@/lib/i18n/utils'
import { STILL_TRANSITION } from '@/lib/labs/constants'
import {
  drawChart,
  drawRequest,
  placeAt,
  placeByKey,
  topOf,
} from '@/lib/labs/cost-meter/chart'
import {
  COST_METER_TEXT as TEXT,
  FRAMES,
  LOAD_SECONDS,
  REQUEST_FRAMES,
  SWAP_TRANSITION,
  TURN_SECONDS,
} from '@/lib/labs/cost-meter/constants'
import type { MeterState, Pose } from '@/lib/labs/cost-meter/types'
import {
  answerMeter,
  compareWays,
  loadJob,
  moveMeter,
  poseBetween,
  poseOf,
  startMeter,
} from '@/lib/labs/cost-meter/utils'
import {
  describeChart,
  describeGoal,
  describeParts,
  describeSimulated,
  formatAmount,
  listOrder,
  nameCosts,
  readMeter,
} from '@/lib/labs/cost-meter/view'
import type { LabProps } from '@/lib/labs/types'

/** The volume, the request and the job the reader chose, and what they cost. */
export const useCostMeterLab = ({ spec, locale }: LabProps<'cost-meter'>) => {
  const [state, setState] = useState<MeterState>(() => startMeter(spec))
  // Where the drawing is while the lines turn. Null when it is at rest.
  const [turning, setTurning] = useState<Pose | null>(null)
  const [plot, setPlot] = useState<HTMLElement | null>(null)
  const still = useLessMotion()
  const stopTurn = useRef<(() => void) | null>(null)
  const stopDrag = useRef<(() => void) | null>(null)
  const top = useMemo(() => topOf(spec), [spec])
  const comparison = compareWays(spec, state)
  const { job, requests } = comparison
  const pose = turning ?? poseOf(spec, state)
  const places = Math.round(spec.volume.max / spec.volume.step)

  useEffect(
    () => () => {
      stopTurn.current?.()
      stopDrag.current?.()
    },
    [],
  )

  const turnTo = (next: MeterState, duration: number) => {
    const from = pose
    const to = poseOf(spec, next)
    stopTurn.current?.()
    setState(next)
    if (still) {
      setTurning(null)
      return
    }
    setTurning(from)
    const run = animate(0, 1, {
      duration,
      ease: 'easeInOut',
      onUpdate: (share) => setTurning(poseBetween(from, to, share)),
      onComplete: () => setTurning(null),
    })
    stopTurn.current = () => run.stop()
  }

  // The line follows the hand, so it does not wait for an animation.
  const onPlaceChange = (place: number) => {
    stopTurn.current?.()
    setTurning(null)
    setState((current) => moveMeter(current, 'volume', { place }))
  }

  const chart = { spec, jobId: state.jobId, pose, top, locale }
  const parts = describeParts(spec, state, locale)

  return {
    jobs: {
      value: state.jobId,
      options: spec.jobs.map(({ id, label }) => ({
        value: id,
        label: label[locale],
      })),
      // Only where it decides something: a plan of the lab answers later.
      note: spec.plans.some(({ isDelayed }) => isDelayed)
        ? TEXT[job.isLive ? 'waits' : 'canWait'][locale]
        : null,
      onValueChange: (id: string) =>
        turnTo(loadJob(spec, id, state), LOAD_SECONDS),
    },
    request: spec.tokens
      ? {
          ...parts,
          narrow: drawRequest(spec, pose, REQUEST_FRAMES.narrow),
          wide: drawRequest(spec, pose, REQUEST_FRAMES.wide),
          limits: spec.tokens,
          fresh: state.fresh,
          answer: state.answer,
          isCached: state.isCached,
          onFreshChange: (fresh: number) =>
            turnTo(moveMeter(state, 'length', { fresh }), TURN_SECONDS),
          onAnswerChange: (answer: number) =>
            turnTo(moveMeter(state, 'length', { answer }), TURN_SECONDS),
          onCachedChange: (isCached: boolean) =>
            turnTo(moveMeter(state, 'cache', { isCached }), LOAD_SECONDS),
        }
      : null,
    drawing: {
      narrow: drawChart(chart, FRAMES.narrow),
      wide: drawChart(chart, FRAMES.wide),
      captions: {
        costs: nameCosts(spec, state, locale),
        volume: TEXT.volume[locale],
        wins: TEXT.wins[locale],
        here: formatNumber(requests, locale),
        cost: formatAmount(comparison.offers[0]?.cost ?? 0, locale),
      },
      description: describeChart(spec, state, comparison, locale),
    },
    line: {
      place: state.place,
      max: places,
      attachPlot: setPlot,
      onPlotClick: ({ clientX }: MouseEvent) => {
        if (plot)
          onPlaceChange(placeAt(clientX, plot.getBoundingClientRect(), places))
      },
      onKeyDown: (event: KeyboardEvent) => {
        const next = placeByKey(state.place, event.key, places)
        if (next === null) return
        event.preventDefault()
        onPlaceChange(next)
      },
      onPointerDown: (event: PointerEvent<HTMLElement>) => {
        if (!plot || event.button !== 0) return
        const line = event.currentTarget
        const box = line.getBoundingClientRect()
        // Holding the line off its center must not make it jump to the pointer.
        const grip = event.clientX - box.left - box.width / 2
        const began = state
        let last = state.place
        stopDrag.current?.()
        stopDrag.current = bindDrag(line, event.nativeEvent, {
          cancelOnEscape: true,
          onMove: ({ x }) => {
            const next = placeAt(x - grip, plot.getBoundingClientRect(), places)
            if (next === last) return
            last = next
            onPlaceChange(next)
          },
          onEnd: (end, canceled) => {
            // Only Escape puts the line back. A lost pointer leaves it there.
            if (canceled && end.type !== 'pointercancel') setState(began)
          },
        })
      },
    },
    volume: {
      step: state.place,
      max: places,
      display: formatNumber(requests, locale),
      onStepChange: onPlaceChange,
    },
    months: spec.months
      ? {
          value: state.months,
          max: spec.months.max,
          display: formatTime(state.months, 'month', locale),
          onValueChange: (months: number) =>
            turnTo(moveMeter(state, 'months', { months }), TURN_SECONDS),
        }
      : null,
    order: {
      title: fillText(TEXT.order[locale], {
        n: formatNumber(requests, locale),
      }),
      rows: listOrder(comparison, locale),
      transition: still ? STILL_TRANSITION : SWAP_TRANSITION,
    },
    goal: {
      reached: state.isFound,
      text: describeGoal(spec, state, comparison, locale),
      hint: fillText(TEXT.goalHint[locale], {
        n: formatNumber(requests, locale),
      }),
      onGuess: () => setState((current) => answerMeter(spec, current)),
    },
    reading: readMeter(spec, state, comparison, locale),
    simulated: describeSimulated(spec, locale),
  }
}
