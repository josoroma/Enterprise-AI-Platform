import { formatList, formatNumber } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { fillText } from '@/lib/i18n/utils'
import type { LabGoalProps } from '@/lib/labs/types'
import {
  BLAMES,
  CALLS,
  LETTERS,
  NEED,
  REACH,
  RESEARCH_TEAM_TEXT,
  SHARES,
  STAGES,
} from '@/lib/labs/research-team/constants'
import { landingOf } from '@/lib/labs/research-team/map'
import type { ResearchTeamSpec } from '@/lib/labs/research-team/schema'
import type {
  AgentView,
  AnswerView,
  Dot,
  PartTone,
  PartView,
  PartWork,
  Round,
  StageView,
  Tally,
  TeamDrawing,
  TeamState,
  Trip,
} from '@/lib/labs/research-team/types'
import {
  countSearches,
  isComplete,
  openRound,
  roundsOf,
  workOf,
} from '@/lib/labs/research-team/utils'

/** More rows of crosses than this say nothing new. */
const MOST_GROUPS = 4

const repeat = (dot: Dot, count: number): Dot[] =>
  Array.from({ length: count }, () => dot)

const groupDots = (dots: readonly Dot[]): Dot[][] =>
  Array.from({ length: Math.ceil(dots.length / NEED) }, (_, index) =>
    dots.slice(index * NEED, (index + 1) * NEED),
  ).slice(0, MOST_GROUPS)

/** What a part shows: its own sources first, and the repeated ones after. */
const dotsOf = (work: PartWork): Dot[][] =>
  groupDots([
    ...repeat('found', work.found),
    ...repeat('planned', work.planned),
    ...repeat('missing', NEED - work.found - work.planned),
    ...repeat('repeated', work.repeated + work.plannedRepeats),
  ])

const lettersOf = (agents: readonly number[]): string[] =>
  agents.map((agent) => LETTERS[agent] ?? '')

const toneOf = (
  { stage, blame }: TeamState,
  { owners, found }: PartWork,
  isAsked: boolean,
  isSent: boolean,
): PartTone => {
  if (stage === 'question' && !isAsked)
    return owners.length > 0 ? 'needless' : 'quiet'
  if (found > 0) return 'searched'
  if (isAsked) return 'asked'
  if (owners.length > 0) return 'planned'
  if (stage === 'report') return blame === 'division' ? 'blamed' : 'empty'
  return isSent ? 'empty' : 'open'
}

const tellPart = (
  work: PartWork,
  tone: PartTone,
  isSent: boolean,
  locale: Locale,
): string => {
  const { found, owners, repeated } = work
  const say = (
    key: keyof typeof RESEARCH_TEAM_TEXT,
    values: Record<string, string | number> = {},
  ) => fillText(RESEARCH_TEAM_TEXT[key][locale], values)
  if (tone === 'needless') return say('stateNeedless')
  if (tone === 'asked') return say('stateAnswer')
  if (tone === 'empty' || tone === 'blamed') return say('stateEmpty')
  const states = [
    found > 0 ? say('stateFound', { n: found, need: NEED }) : '',
    repeated > 0 ? say('stateRepeated', { n: repeated }) : '',
    !isSent && owners.length > 0
      ? say(owners.length > 1 ? 'stateDouble' : 'statePlanned', {
          owners: formatList(lettersOf(owners), locale),
        })
      : '',
  ].filter(Boolean)
  return states.length > 0 ? states.join(', ') : say('stateNobody')
}

/** While a round is on its way, a part changes when its sources arrive. */
const workAt = (
  spec: ResearchTeamSpec,
  rounds: readonly Round[],
  trip: Trip | null,
): readonly PartWork[] => {
  const after = workOf(spec, rounds)
  const latest = rounds.at(-1)
  if (trip?.kind !== 'round' || !latest) return after
  const before = workOf(spec, [
    ...rounds.slice(0, -1),
    { ...latest, isSent: false },
  ])
  return after.map((work, index) => {
    const landing = landingOf(latest.plan, work.id)
    return landing !== null && landing > trip.at
      ? (before[index] ?? work)
      : work
  })
}

const viewAgents = (
  spec: ResearchTeamSpec,
  state: TeamState,
  latest: Round | undefined,
  trip: Trip | null,
  locale: Locale,
): readonly AgentView[] =>
  spec.first.map((_, agent) => {
    const letter = LETTERS[agent] ?? ''
    const parts = latest?.plan[agent]?.length ?? 0
    const count =
      parts === 0
        ? RESEARCH_TEAM_TEXT.partsNone[locale]
        : fillText(
            RESEARCH_TEAM_TEXT[parts === 1 ? 'partsOne' : 'partsMany'][locale],
            { n: parts },
          )
    const at = trip?.kind === 'round' ? trip.at : 1
    return {
      letter,
      count,
      label: fillText(RESEARCH_TEAM_TEXT.agentParts[locale], {
        letter,
        parts: count,
      }),
      isChosen: openRound(state) !== null && state.agent === agent,
      hasParts: parts > 0,
      isOver: parts > REACH,
      isDone: parts > 0 && latest?.isSent === true && at >= SHARES.search,
      searched:
        parts > 0 && at > SHARES.out && at < SHARES.search
          ? (at - SHARES.out) / (SHARES.search - SHARES.out)
          : null,
    }
  })

const countDone = (
  spec: ResearchTeamSpec,
  { stage }: TeamState,
  works: readonly PartWork[],
  latest: Round | undefined,
  locale: Locale,
): Tally => {
  const total = spec.parts.length
  const say = RESEARCH_TEAM_TEXT
  if (stage === 'question') {
    const called = (latest?.plan ?? []).filter(({ length }) => length > 0)
    return {
      value: formatNumber(called.length, locale),
      label: say[called.length === 1 ? 'calledOne' : 'called'][locale],
    }
  }
  const isPlan = stage === 'division' && latest?.isSent === false
  const n = works.filter(({ owners, found }) =>
    isPlan ? owners.length > 0 : found === NEED,
  ).length
  return {
    value: fillText(say.ofAll[locale], { n, total }),
    label: say[isPlan ? 'assigned' : 'complete'][locale],
  }
}

export const viewDrawing = (
  spec: ResearchTeamSpec,
  state: TeamState,
  trip: Trip | null,
  locale: Locale,
): TeamDrawing => {
  const rounds = roundsOf(spec, state)
  const latest = rounds.at(-1)
  const works = workAt(spec, rounds, trip)
  const isQuestion = state.stage === 'question'
  const open = openRound(state)
  const plan = latest?.plan ?? []
  const parts = spec.parts.map(({ id, name }, index): PartView => {
    const work = works[index] ?? {
      id,
      owners: [],
      found: 0,
      planned: 0,
      repeated: 0,
      plannedRepeats: 0,
    }
    const isAsked = isQuestion && id === spec.short.part
    const tone = toneOf(state, work, isAsked, latest?.isSent === true)
    const isNeedless = tone === 'needless'
    return {
      id,
      name: name[locale],
      tone,
      filled: isNeedless ? 0 : work.found / NEED,
      owners: lettersOf(work.owners),
      isOwn: open?.plan[state.agent]?.includes(id) ?? false,
      isWaste: isNeedless || work.repeated + work.plannedRepeats > 0,
      isAsked,
      dots: isNeedless
        ? [repeat('repeated', NEED)]
        : tone === 'quiet'
          ? []
          : dotsOf(work),
      label: fillText(RESEARCH_TEAM_TEXT.partState[locale], {
        part: name[locale],
        state: tellPart(work, tone, latest?.isSent ?? false, locale),
      }),
    }
  })
  const agents = viewAgents(spec, state, latest, trip, locale)
  const done = countDone(spec, state, works, latest, locale)
  const cost = {
    value: formatNumber(countSearches(rounds), locale),
    label: RESEARCH_TEAM_TEXT.searches[locale],
  }
  const touched = state.last
  return {
    topic: spec.topic[locale],
    parts,
    agents,
    done,
    cost,
    canTouch: open !== null,
    plan,
    trip,
    given:
      touched && touched.isGiven
        ? {
            part: spec.parts.findIndex(({ id }) => id === touched.part),
            agent: state.agent,
          }
        : null,
    description: fillText(RESEARCH_TEAM_TEXT.drawing[locale], {
      topic: spec.topic[locale],
      parts: [...parts, ...agents].map(({ label }) => label).join('; '),
      tally: fillText(RESEARCH_TEAM_TEXT.tally[locale], {
        done: done.value,
        doneLabel: done.label,
        cost: cost.value,
        costLabel: cost.label,
      }),
    }),
  }
}

export const viewStages = (
  { solved }: TeamState,
  locale: Locale,
): readonly StageView[] =>
  STAGES.map((id, index) => {
    const isSolved = solved.includes(id)
    const name = fillText(RESEARCH_TEAM_TEXT.stageName[locale], {
      n: index + 1,
      name: RESEARCH_TEAM_TEXT[id][locale],
    })
    return {
      id,
      number: index + 1,
      isSolved,
      label: isSolved
        ? fillText(RESEARCH_TEAM_TEXT.stageSolved[locale], { name })
        : name,
    }
  })

const ANSWER_LABELS = {
  searches: 'blameSearches',
  division: 'blameDivision',
  writing: 'blameWriting',
  one: 'callOne',
  two: 'callTwo',
  all: 'callAll',
} as const

/** The answers of the two stages that ask for one. */
export const viewAnswers = (
  { stage, blame, call }: TeamState,
  locale: Locale,
): readonly AnswerView[] | null => {
  const label = (id: keyof typeof ANSWER_LABELS) =>
    RESEARCH_TEAM_TEXT[ANSWER_LABELS[id]][locale]
  if (stage === 'report')
    return BLAMES.map((id) => ({
      id,
      label: label(id),
      isRight: blame === id && id === 'division',
      isWrong: blame === id && id !== 'division',
    }))
  if (stage === 'question')
    return CALLS.map((id) => ({
      id,
      label: label(id),
      isRight: call === id && id === 'one',
      isWrong: call === id && id !== 'one',
    }))
  return null
}

export const viewGoal = (
  { finding }: ResearchTeamSpec,
  state: TeamState,
  locale: Locale,
): Pick<LabGoalProps, 'reached' | 'text'> => {
  const reached = isComplete(state)
  return {
    reached,
    text: reached
      ? finding[locale]
      : fillText(RESEARCH_TEAM_TEXT.goal[locale], { n: state.solved.length }),
  }
}
