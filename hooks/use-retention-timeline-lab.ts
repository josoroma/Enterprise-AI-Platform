import { useId, useRef, useState } from 'react'

import { useLessMotion } from '@/hooks/use-less-motion'
import { fillText } from '@/lib/i18n/utils'
import { STILL_TRANSITION } from '@/lib/labs/constants'
import {
  DRAW,
  FRAMES,
  NEVER,
  RETENTION_TIMELINE_TEXT as TEXT,
  SLIDE,
} from '@/lib/labs/retention-timeline/constants'
import type {
  DateView,
  Event,
  RetentionState,
  RetentionView,
  Track,
} from '@/lib/labs/retention-timeline/types'
import {
  countMet,
  dateKey,
  describeMap,
  describeTrack,
  drawMap,
  drawTrack,
  judgeRules,
  landOn,
  listMarks,
  moveDate,
  offeredRoutes,
  readPlan,
  setPlace,
  setRecording,
  setRoute,
  settle,
  startRetention,
  viewDate,
  viewRules,
} from '@/lib/labs/retention-timeline/utils'
import type { LabProps } from '@/lib/labs/types'

/** One plan for the data of a company, and what each rule says about it. */
export const useRetentionTimelineLab = ({
  spec,
  locale,
}: LabProps<'retention-timeline'>): RetentionView => {
  const [state, setState] = useState(() => startRetention(spec))
  /** The state a finger found when it took a date: a drag is one change. */
  const held = useRef<RetentionState | null>(null)
  const id = useId()
  const still = useLessMotion()
  const { plan, before, isDone } = state
  const marks = listMarks(spec)
  const rules = judgeRules(spec, plan)
  const total = rules.length
  const apply = (step: (current: RetentionState) => RetentionState) =>
    setState((current) => settle(spec, step(current)))

  const dateOf = (track: Track, event: Event): DateView | null => {
    const stops = track[event]?.stops
    if (!stops) return null
    const stop = plan.days[dateKey(track.id, event)] ?? NEVER
    return {
      ...viewDate(marks, stop, locale),
      onValueChange: (position) => {
        const from = held.current
        const next = landOn(marks, stops, stop, position, from !== null)
        if (from) setState(moveDate(spec, from, track.id, event, next))
        else apply((now) => moveDate(spec, now, track.id, event, next))
      },
    }
  }

  return {
    id,
    tracks: spec.tracks.map((track) => ({
      id: track.id,
      name: track.name[locale],
      glyph: track.needsRecord ? 'bubble' : 'sheet',
      rules: viewRules(
        rules,
        ({ test }) => test.kind === 'days' && test.track === track.id,
        locale,
      ),
      narrow: drawTrack(spec, track, plan, FRAMES.narrow, locale),
      wide: drawTrack(spec, track, plan, FRAMES.wide, locale),
      description: describeTrack(spec, track, plan, locale),
      archive: dateOf(track, 'archive'),
      remove: dateOf(track, 'delete'),
      record: track.needsRecord
        ? {
            label: spec.record.label[locale],
            checked: plan.isRecording,
            onCheckedChange: (isOn) =>
              apply((current) => setRecording(current, isOn)),
          }
        : null,
    })),
    place: {
      rules: viewRules(rules, ({ test }) => test.kind === 'place', locale),
      area: spec.area.name[locale],
      picture: drawMap(spec, plan, locale),
      description: describeMap(spec, plan, locale),
      places: {
        value: plan.place,
        options: spec.places.map(({ id: place, name }) => ({
          id: place,
          text: name[locale],
        })),
        onValueChange: (place) =>
          apply((current) => setPlace(spec, current, place)),
      },
      routes: {
        value: plan.route,
        options: offeredRoutes(spec, plan.place).map(({ id: route, name }) => ({
          id: route,
          text: name[locale],
        })),
        onValueChange: (route) => apply((current) => setRoute(current, route)),
      },
    },
    goal: {
      reached: isDone,
      text: isDone
        ? spec.finding[locale]
        : fillText(TEXT.goal[locale], { total }),
      hint: fillText(TEXT.goalCount[locale], {
        count: countMet(rules),
        total,
      }),
    },
    reading: readPlan(spec, state, locale),
    isAtStart: before === null,
    slide: still ? STILL_TRANSITION : SLIDE,
    draw: still ? STILL_TRANSITION : DRAW,
    onDragStart: ({ isPrimary, button }) => {
      if (isPrimary && button === 0) held.current = state
    },
    onDragEnd: () => {
      if (!held.current) return
      held.current = null
      setState((current) => settle(spec, current))
    },
    onRestart: () => setState(startRetention(spec)),
  }
}
