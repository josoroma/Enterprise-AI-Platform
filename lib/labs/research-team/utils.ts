import {
  BUDGET,
  NEED,
  ORIENTATION,
  REACH,
  STAGES,
} from '@/lib/labs/research-team/constants'
import type { ResearchTeamSpec } from '@/lib/labs/research-team/schema'
import type {
  Blame,
  Call,
  DivisionCheck,
  PartWork,
  Plan,
  Round,
  SecondCheck,
  Stage,
  TeamState,
} from '@/lib/labs/research-team/types'

/** The searches a subagent has for each of its parts. */
export const searchesEach = (parts: number): number =>
  parts === 0 ? 0 : Math.min(NEED, Math.floor(BUDGET / parts))

const ownersOf = (plan: Plan, part: string): number[] =>
  plan.flatMap((own, agent) => (own.includes(part) ? [agent] : []))

/** Everyone gets neighboring parts, and as many as the rest or one fewer. */
export const evenPlan = ({ parts, first }: ResearchTeamSpec): Plan => {
  const team = first.length
  const each = Math.floor(parts.length / team)
  const extra = parts.length % team
  return first.map((_, agent) => {
    const from = agent * each + Math.min(agent, extra)
    return parts
      .slice(from, from + each + (agent < extra ? 1 : 0))
      .map(({ id }) => id)
  })
}

export const emptyPlan = ({ first }: ResearchTeamSpec): Plan =>
  first.map(() => [])

/** Whom each answer to the short question sends out, and where. */
export const callPlan = (spec: ResearchTeamSpec, call: Call): Plan =>
  call === 'all'
    ? evenPlan(spec)
    : emptyPlan(spec).map((_, agent) =>
        agent < (call === 'one' ? 1 : 2) ? [spec.short.part] : [],
      )

export const checkDivision = (
  { parts }: ResearchTeamSpec,
  plan: Plan,
): DivisionCheck => {
  const owned = parts.map(({ id }) => ({
    part: id,
    owners: ownersOf(plan, id),
  }))
  const gaps = owned.flatMap(({ part, owners }) =>
    owners.length === 0 ? [part] : [],
  )
  const doubles = owned.filter(({ owners }) => owners.length > 1)
  const overloaded = plan.flatMap((own, agent) =>
    own.length > REACH ? [agent] : [],
  )
  return {
    gaps,
    doubles,
    overloaded,
    isGood: gaps.length + doubles.length + overloaded.length === 0,
  }
}

export const checkSecond = (
  spec: ResearchTeamSpec,
  plan: Plan,
): SecondCheck => {
  const { gaps, doubles } = checkDivision(spec, plan)
  const isWeak = (id: string) => spec.weak.some(({ part }) => part === id)
  const missing = gaps.filter(isWeak)
  const needless = spec.parts.flatMap(({ id }) =>
    isWeak(id) || gaps.includes(id) ? [] : [id],
  )
  return {
    missing,
    needless,
    doubles,
    isGood: missing.length + needless.length + doubles.length === 0,
  }
}

/** The round the second one follows: the reader's, once it covers the topic. */
export const basePlan = (
  spec: ResearchTeamSpec,
  { division }: TeamState,
): Plan =>
  checkDivision(spec, division.plan).isGood ? division.plan : evenPlan(spec)

/** The rounds behind what a stage shows. The last one is the latest. */
export const roundsOf = (
  spec: ResearchTeamSpec,
  state: TeamState,
): readonly Round[] => {
  const first = { plan: spec.first, isSent: true }
  switch (state.stage) {
    case 'report':
      return state.blame === 'searches' ? [first, first] : [first]
    case 'division':
      return [state.division]
    case 'gaps':
      return [{ plan: basePlan(spec, state), isSent: true }, state.second]
    case 'question':
      return state.call === null
        ? []
        : [{ plan: callPlan(spec, state.call), isSent: true }]
  }
}

/** What the whole round costs, counted or still to pay. */
export const countSearches = (rounds: readonly { plan: Plan }[]): number =>
  rounds
    .flatMap(({ plan }) => plan)
    .reduce(
      (sum, { length }) =>
        sum + (length === 0 ? 0 : ORIENTATION + length * searchesEach(length)),
      0,
    )

/**
 * Two subagents in the same part find the same sources, so only the one that
 * searches most adds any. A weak part gives one source to a first search, and
 * the rest to a second one that says what is missing.
 */
export const workOf = (
  { parts, weak }: ResearchTeamSpec,
  rounds: readonly Round[],
): readonly PartWork[] =>
  parts.map(({ id }) => {
    const isWeak = weak.some(({ part }) => part === id)
    return rounds.reduce<PartWork>(
      (work, { plan, isSent }, index) => {
        const owners = ownersOf(plan, id)
        const searches = owners.map((agent) =>
          searchesEach(plan[agent]?.length ?? 0),
        )
        const most = Math.max(0, ...searches)
        const isPoor = isWeak && isSent && index === 0
        const added = Math.min(
          NEED - work.found,
          isPoor ? Math.min(1, most) : most,
        )
        const repeated =
          searches.reduce((sum, count) => sum + count, 0) -
          (work.found === NEED ? 0 : most)
        return {
          id,
          owners,
          found: work.found + (isSent ? added : 0),
          planned: isSent ? 0 : added,
          repeated: work.repeated + (isSent ? repeated : 0),
          plannedRepeats: isSent ? 0 : repeated,
        }
      },
      {
        id,
        owners: [],
        found: 0,
        planned: 0,
        repeated: 0,
        plannedRepeats: 0,
      },
    )
  })

export const startTeam = (spec: ResearchTeamSpec): TeamState => ({
  stage: 'report',
  solved: [],
  blame: null,
  division: { plan: spec.first, isSent: false },
  second: { plan: emptyPlan(spec), isSent: false },
  call: null,
  agent: 0,
  last: null,
})

/** Nothing to start over from. */
export const isAtStart = (spec: ResearchTeamSpec, state: TeamState): boolean =>
  JSON.stringify(state) === JSON.stringify(startTeam(spec))

const solve = (state: TeamState, isRight: boolean): TeamState =>
  isRight && !state.solved.includes(state.stage)
    ? { ...state, solved: [...state.solved, state.stage] }
    : state

export const blameFor = (state: TeamState, blame: Blame): TeamState =>
  solve({ ...state, blame }, blame === 'division')

export const callTeam = (state: TeamState, call: Call): TeamState =>
  solve({ ...state, call }, call === 'one')

/** The round the reader is dividing, at the two stages where they do. */
export const openRound = (state: TeamState): Round | null => {
  if (state.stage === 'division') return state.division
  return state.stage === 'gaps' ? state.second : null
}

const withRound = (state: TeamState, round: Round): TeamState =>
  state.stage === 'gaps'
    ? { ...state, second: round }
    : { ...state, division: round }

/** Gives the part to the chosen subagent, or takes it back. */
export const touchPart = (state: TeamState, part: string): TeamState => {
  const round = openRound(state)
  const own = round?.plan[state.agent]
  if (!round || !own) return state
  const isGiven = !own.includes(part)
  return withRound(
    { ...state, last: { part, isGiven } },
    {
      isSent: false,
      plan: round.plan.map((parts, agent) => {
        if (agent !== state.agent) return parts
        return isGiven ? [...parts, part] : parts.filter((id) => id !== part)
      }),
    },
  )
}

export const sendRound = (
  spec: ResearchTeamSpec,
  state: TeamState,
): TeamState => {
  const round = openRound(state)
  if (!round) return state
  const check = state.stage === 'gaps' ? checkSecond : checkDivision
  return solve(
    withRound(state, { ...round, isSent: true }),
    check(spec, round.plan).isGood,
  )
}

export const chooseAgent = (state: TeamState, agent: number): TeamState => ({
  ...state,
  agent,
  last: null,
})

/** Each stage opens as it was left, with the first subagent chosen. */
export const goToStage = (state: TeamState, stage: Stage): TeamState => ({
  ...state,
  stage,
  agent: 0,
  last: null,
})

export const nextStage = ({ stage }: TeamState): Stage | null =>
  STAGES[STAGES.indexOf(stage) + 1] ?? null

export const isComplete = ({ solved }: TeamState): boolean =>
  solved.length === STAGES.length
