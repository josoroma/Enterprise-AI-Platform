import { type KeyboardEvent, useState } from 'react'

import { useLessMotion } from '@/hooks/use-less-motion'
import { LEVELS } from '@/lib/labs/guardrail-filter/constants'
import type { FilterState, Verdict } from '@/lib/labs/guardrail-filter/types'
import {
  judgeAnswer,
  meetPerson,
  setFilters,
  startFilter,
} from '@/lib/labs/guardrail-filter/utils'
import {
  describeGates,
  describeGoal,
  describeSimulated,
  listSure,
  readFilter,
  viewCompare,
  viewControls,
  viewLanes,
  viewMessage,
} from '@/lib/labs/guardrail-filter/view'
import { stepByKey } from '@/lib/labs/keys'
import type { LabProps } from '@/lib/labs/types'

/** The filters at the gates, the message being read and what is said of each answer. */
export const useGuardrailFilterLab = ({
  spec,
  locale,
}: LabProps<'guardrail-filter'>) => {
  const [state, setState] = useState<FilterState>(() => startFilter(spec))
  const still = useLessMotion()
  const lanes = viewLanes(spec, state, locale)

  const open = (opened: string) =>
    setState((current) => ({ ...current, opened }))

  return {
    drawing: {
      lanes,
      isSecretIn: spec.secret ? state.isSecretIn : null,
      description: describeGates(spec, state, locale),
      still,
      onOpen: open,
      /** The messages are one stop for the Tab key, and arrows read them. */
      onLaneKeyDown: (event: KeyboardEvent<SVGElement>, at: number) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          open(lanes[at]?.id ?? '')
          return
        }
        const to = stepByKey(event.key, at, lanes.length - 1)
        const lane = to === undefined ? undefined : lanes[to]
        if (to === undefined || !lane) return
        event.preventDefault()
        open(lane.id)
        event.currentTarget
          .closest('[role=toolbar]')
          ?.querySelectorAll<SVGElement>('[role=button]')
          [to]?.focus()
      },
    },
    sure: listSure(spec),
    message: viewMessage(spec, state, lanes, locale),
    controls: viewControls(spec, state, locale),
    compare: viewCompare(spec, state, locale),
    goal: describeGoal(spec, state, locale),
    reading: readFilter(spec, state, lanes, locale),
    simulated: describeSimulated(spec, locale),
    isSecretIn: state.isSecretIn,
    onLevelChange: (filter: string, level: string) =>
      setState((current) =>
        setFilters(spec, current, {
          choices: { ...current.choices, [filter]: level },
        }),
      ),
    /** For a filter that is only on or off. */
    onCheckChange: (filter: string, isOn: boolean) =>
      setState((current) =>
        setFilters(spec, current, {
          choices: { ...current.choices, [filter]: LEVELS.check[isOn ? 1 : 0] },
        }),
      ),
    onSecretChange: (isSecretIn: boolean) =>
      setState((current) => setFilters(spec, current, { isSecretIn })),
    onPersonChange: (person: string) =>
      setState((current) => meetPerson(current, person)),
    onVerdictChange: (verdict: Verdict) =>
      setState((current) => judgeAnswer(spec, current, verdict)),
  }
}
