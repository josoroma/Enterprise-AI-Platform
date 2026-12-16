import { LOCALES } from '@/lib/i18n/constants'
import { NAME_CHARACTERS, NAME_LINES } from '@/lib/labs/research-team/constants'
import type { ResearchTeamSpec } from '@/lib/labs/research-team/schema'
import type { Plan, TeamState } from '@/lib/labs/research-team/types'
import {
  blameFor,
  callPlan,
  callTeam,
  checkDivision,
  chooseAgent,
  countSearches,
  evenPlan,
  goToStage,
  isComplete,
  roundsOf,
  sendRound,
  startTeam,
  touchPart,
  workOf,
} from '@/lib/labs/research-team/utils'
import { unmet } from '@/lib/labs/rules'
import { wrapLines } from '@/lib/labs/text'

/** Touches whatever turns one plan into the other. */
const rearrange = (state: TeamState, from: Plan, to: Plan): TeamState =>
  to.reduce(
    (team, own, agent) =>
      [
        ...(from[agent] ?? []).filter((id) => !own.includes(id)),
        ...own.filter((id) => !from[agent]?.includes(id)),
      ].reduce(touchPart, chooseAgent(team, agent)),
    state,
  )

/** The four stages, each answered right, with what a reader can press. */
export const playRight = (spec: ResearchTeamSpec): TeamState => {
  const split = rearrange(
    goToStage(blameFor(startTeam(spec), 'division'), 'division'),
    spec.first,
    evenPlan(spec),
  )
  const again = spec.weak.reduce(
    (state, { part }) => touchPart(state, part),
    goToStage(sendRound(spec, split), 'gaps'),
  )
  return callTeam(goToStage(sendRound(spec, again), 'question'), 'one')
}

export const researchTeamIssues = (spec: ResearchTeamSpec): string[] => {
  const { gaps, doubles, overloaded } = checkDivision(spec, spec.first)
  const everything = spec.parts.map(({ id }) => id)
  const cost = (call: 'one' | 'two' | 'all') =>
    countSearches([{ plan: callPlan(spec, call) }])
  const right = playRight(spec)
  const report = workOf(
    spec,
    roundsOf(spec, { ...right, stage: 'gaps', call: null }),
  )
  return unmet([
    [
      spec.parts.every(({ name }) =>
        LOCALES.every((locale) =>
          wrapLines(name[locale], NAME_CHARACTERS, Infinity).every(
            (line, index) =>
              index < NAME_LINES && line.length <= NAME_CHARACTERS,
          ),
        ),
      ),
      'The name of a part fits its place on the map',
    ],
    [
      gaps.length * 2 > spec.parts.length &&
        doubles.length > 0 &&
        overloaded.length === 0,
      'The first division leaves out most of the topic and repeats a part',
    ],
    [
      spec.weak.every(({ part }) => gaps.includes(part)),
      'Nobody had searched the weak parts before',
    ],
    [
      checkDivision(spec, evenPlan(spec)).isGood &&
        !checkDivision(spec, [everything]).isGood,
      'The team can cover the topic and one subagent cannot',
    ],
    [
      !isComplete(startTeam(spec)) && isComplete(right),
      'The challenge starts unsolved and can be met',
    ],
    [
      report.every(({ found, repeated }) => found === 3 && repeated === 0),
      'The second round completes the report',
    ],
    [
      cost('one') < cost('two') && cost('two') < cost('all'),
      'Each subagent more costs more searches',
    ],
  ])
}
