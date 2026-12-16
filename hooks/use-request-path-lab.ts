import { animate } from 'motion/react'
import { useEffect, useRef, useState } from 'react'

import { useLessMotion } from '@/hooks/use-less-motion'
import {
  LEG_SECONDS,
  REQUEST_PATH_TEXT,
} from '@/lib/labs/request-path/constants'
import type { PathDrawing, PathState, Run } from '@/lib/labs/request-path/types'
import {
  countChanges,
  describePath,
  everyLayer,
  firstOptions,
  listEndings,
  listRecords,
  pickRequest,
  placeTokens,
  readPath,
  readRun,
  sendRequests,
  setRecording,
  setStations,
  startPath,
  viewEnding,
  viewRequests,
  viewStations,
  withoutRun,
} from '@/lib/labs/request-path/utils'
import type { LabProps } from '@/lib/labs/types'

/** The stations, the requests sent through them and the ones still running. */
export const useRequestPathLab = ({
  spec,
  locale,
}: LabProps<'request-path'>) => {
  const [state, setState] = useState<PathState>(() => startPath(spec))
  const [run, setRun] = useState<Run | null>(null)
  const still = useLessMotion()
  const stopRun = useRef<(() => void) | null>(null)

  useEffect(() => () => stopRun.current?.(), [])

  const halt = () => {
    stopRun.current?.()
    stopRun.current = null
    setRun(null)
  }

  const send = (from: PathState, ids: readonly string[]) => {
    halt()
    const next = sendRequests(from, spec, ids)
    setState(next)
    if (still) return
    const far = Math.max(
      ...viewRequests(spec, next, locale)
        .filter(({ id }) => ids.includes(id))
        .map(({ end }) => end),
    )
    const start: Run = {
      ids,
      at: 0,
      // Sent again on the way, they still have not shown how they end.
      done:
        run?.done ??
        viewRequests(spec, from, locale)
          .filter(({ isDone }) => isDone)
          .map(({ id }) => id),
      wasMet: run?.wasMet ?? from.isMet,
    }
    setRun(start)
    const travel = animate(0, far, {
      duration: far * LEG_SECONDS,
      ease: 'linear',
      onUpdate: (at) => setRun({ ...start, at }),
      onComplete: () => setRun(null),
    })
    stopRun.current = () => travel.stop()
  }

  const change = (next: PathState) => {
    if (next.sent !== state.sent) halt()
    setState(next)
  }

  const stations = viewStations(spec, state, locale)
  const requests = viewRequests(spec, state, locale)
  const tokens = placeTokens(requests, run)
  const ended = withoutRun(requests, run)
  const picked = requests.find(({ isPicked }) => isPicked)
  const start = firstOptions(spec)
  const all = requests.map(({ id }) => id)
  const isMet = run ? run.wasMet : state.isMet
  const drawing: PathDrawing = {
    stations,
    tokens,
    notebook: spec.record
      ? {
          name: spec.record.name[locale],
          records: listRecords(spec, ended),
          isRecording: state.isRecording,
        }
      : null,
    description: describePath(spec, stations, ended, locale),
  }

  return {
    drawing,
    isStill: still,
    cases: ended.map(({ id, number, text, isDone }) => ({
      id,
      text: `${number}. ${text}`,
      isDone,
    })),
    picked: state.picked,
    ending:
      picked && tokens.some(({ id, result }) => id === picked.id && result)
        ? viewEnding(picked, locale)
        : null,
    endings: listEndings(spec, locale),
    reading: run
      ? readRun(requests, run, locale)
      : readPath(spec, state, ended, locale),
    goal: {
      reached: isMet,
      text: isMet ? spec.finding[locale] : REQUEST_PATH_TEXT[spec.goal][locale],
    },
    /** Only where each request is judged by what changed from the start. */
    layers:
      spec.goal === 'alone'
        ? {
            isAtStart: countChanges(state.choices, start) === 0,
            hasAll: isMet,
            onStart: () => change(setStations(state, start)),
            onEvery: () => send(setStations(state, everyLayer(spec)), all),
          }
        : null,
    onPick: (id: string) => setState((current) => pickRequest(current, id)),
    onSend: () => send(state, [state.picked]),
    onSendAll: () => send(state, all),
    onOptionChange: (station: string, option: string) =>
      change(setStations(state, { ...state.choices, [station]: option })),
    onRecordingChange: (isRecording: boolean) =>
      setState((current) => setRecording(current, isRecording)),
  }
}
