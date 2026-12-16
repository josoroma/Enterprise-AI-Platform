import { animate } from 'motion/react'
import type { KeyboardEvent } from 'react'
import { useEffect, useRef, useState } from 'react'

import { useLessMotion } from '@/hooks/use-less-motion'
import { LAB_TEXT } from '@/lib/labs/constants'
import { stepByKey } from '@/lib/labs/keys'
import { RESEARCH_TEAM_TEXT, SECONDS } from '@/lib/labs/research-team/constants'
import { stepOnMap } from '@/lib/labs/research-team/map'
import { readTeam, tellStage } from '@/lib/labs/research-team/readings'
import type {
  Blame,
  Call,
  Stage,
  TeamState,
  Trip,
} from '@/lib/labs/research-team/types'
import {
  blameFor,
  callTeam,
  chooseAgent,
  goToStage,
  isAtStart,
  nextStage,
  openRound,
  sendRound,
  startTeam,
  touchPart,
} from '@/lib/labs/research-team/utils'
import {
  viewAnswers,
  viewDrawing,
  viewGoal,
  viewStages,
} from '@/lib/labs/research-team/view'
import type { LabProps } from '@/lib/labs/types'

/** Moves focus to another place of the same drawing: the lab has two. */
const focusPlace = (event: KeyboardEvent<SVGElement>, place: string) =>
  event.currentTarget.ownerSVGElement
    ?.querySelector<SVGElement>(`[data-place="${place}"]`)
    ?.focus()

/** The stage on screen, the split the reader makes and what is on its way. */
export const useResearchTeamLab = ({
  spec,
  locale,
}: LabProps<'research-team'>) => {
  const [state, setState] = useState<TeamState>(() => startTeam(spec))
  const [trip, setTrip] = useState<Trip | null>(null)
  /** The part Tab lands on. */
  const [stop, setStop] = useState(0)
  const still = useLessMotion()
  const stopTrip = useRef<(() => void) | null>(null)
  const top = useRef<HTMLDivElement | null>(null)
  const isMovingOn = useRef(false)

  useEffect(() => () => stopTrip.current?.(), [])

  // The button that opens the next stage goes away with the old one.
  useEffect(() => {
    if (!isMovingOn.current) return
    isMovingOn.current = false
    top.current
      ?.querySelector<HTMLElement>('[data-story]')
      ?.focus({ preventScroll: true })
    top.current?.scrollIntoView({ block: 'nearest' })
  }, [state.stage])

  const show = (next: TeamState, kind: Trip['kind'] | null) => {
    stopTrip.current?.()
    stopTrip.current = null
    setState(next)
    if (still || kind === null) {
      setTrip(null)
      return
    }
    setTrip({ kind, at: 0 })
    const moving = animate(0, 1, {
      duration: SECONDS[kind],
      ease: kind === 'give' ? 'easeInOut' : 'linear',
      onUpdate: (at) => setTrip({ kind, at }),
      onComplete: () => setTrip(null),
    })
    stopTrip.current = () => moving.stop()
  }

  const touch = (index: number) => {
    const part = spec.parts[index]
    if (!part || !openRound(state)) return
    setStop(index)
    const next = touchPart(state, part.id)
    show(next, next.last?.isGiven ? 'give' : null)
  }

  const choose = (agent: number) => show(chooseAgent(state, agent), null)

  const answer = (id: Blame | Call) => {
    switch (id) {
      case 'searches':
        return show(blameFor(state, id), 'round')
      case 'writing':
        return show(blameFor(state, id), 'write')
      case 'division':
        return show(blameFor(state, id), null)
      default:
        return show(callTeam(state, id), 'round')
    }
  }

  const round = openRound(state)
  const next = nextStage(state)

  return {
    top,
    stop,
    transition: { duration: still ? 0 : 0.45 },
    stages: viewStages(state, locale),
    stage: {
      id: state.stage,
      name: RESEARCH_TEAM_TEXT[state.stage][locale],
      story: tellStage(spec, state, locale),
      ask: RESEARCH_TEAM_TEXT[`${state.stage}Ask`][locale],
    },
    answers: viewAnswers(state, locale),
    drawing: viewDrawing(spec, state, trip, locale),
    reading: readTeam(spec, state, locale),
    goal: viewGoal(spec, state, locale),
    send: round
      ? {
          label: RESEARCH_TEAM_TEXT.send[locale],
          isOff: round.isSent || round.plan.every((own) => own.length === 0),
        }
      : null,
    canGoOn: next !== null && state.solved.includes(state.stage),
    restart: { label: LAB_TEXT.restart[locale], isOff: isAtStart(spec, state) },
    onAnswer: answer,
    onSend: () => show(sendRound(spec, state), 'round'),
    onNext: () => {
      if (!next) return
      isMovingOn.current = true
      show(goToStage(state, next), null)
    },
    onStageChange: (stage: Stage) => show(goToStage(state, stage), null),
    onRestart: () => show(startTeam(spec), null),
    onPartPress: touch,
    onPartKeyDown: (event: KeyboardEvent<SVGElement>, index: number) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault()
        if (!event.repeat) touch(index)
        return
      }
      const to = stepOnMap(event.key, index)
      if (to === undefined) return
      event.preventDefault()
      setStop(to)
      focusPlace(event, `part-${to}`)
    },
    onAgentPress: choose,
    onAgentKeyDown: (event: KeyboardEvent<SVGElement>, agent: number) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return
      if (event.key === ' ') {
        event.preventDefault()
        choose(agent)
        return
      }
      const to = stepByKey(event.key, agent, spec.first.length - 1)
      if (to === undefined) return
      event.preventDefault()
      choose(to)
      focusPlace(event, `agent-${to}`)
    },
  }
}
