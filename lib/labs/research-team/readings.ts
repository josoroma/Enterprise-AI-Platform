import { formatList, quote } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { fillText } from '@/lib/i18n/utils'
import {
  BUDGET,
  LETTERS,
  NEED,
  ORIENTATION,
  RESEARCH_TEAM_TEXT,
} from '@/lib/labs/research-team/constants'
import type { ResearchTeamSpec } from '@/lib/labs/research-team/schema'
import type {
  DivisionCheck,
  Plan,
  Reading,
  TeamState,
  Tone,
} from '@/lib/labs/research-team/types'
import {
  basePlan,
  callPlan,
  checkDivision,
  checkSecond,
  countSearches,
  roundsOf,
  searchesEach,
  workOf,
} from '@/lib/labs/research-team/utils'

type Words = {
  say: (
    key: keyof typeof RESEARCH_TEAM_TEXT,
    values?: Record<string, string | number>,
  ) => string
  /** The names of some parts, as they are on the map. */
  name: (...ids: readonly string[]) => string
  letters: (agents: readonly number[]) => string
}

const wordsFor = (spec: ResearchTeamSpec, locale: Locale): Words => ({
  say: (key, values = {}) => fillText(RESEARCH_TEAM_TEXT[key][locale], values),
  name: (...ids) =>
    formatList(
      spec.parts.flatMap(({ id, name }) =>
        ids.includes(id) ? [quote(name[locale], locale)] : [],
      ),
      locale,
    ),
  letters: (agents) =>
    formatList(
      agents.map((agent) => LETTERS[agent] ?? ''),
      locale,
    ),
})

const reading = (tone: Tone, ...sentences: readonly string[]): Reading => ({
  tone,
  text: sentences.filter(Boolean).join(' '),
})

/** The searches of every owner but the one that searches the part best. */
const countRepeats = (plan: Plan, owners: readonly number[]): number => {
  const searches = owners.map((agent) => searchesEach(plan[agent]?.length ?? 0))
  return searches.reduce((sum, count) => sum + count, 0) - Math.max(...searches)
}

const readReport = (
  spec: ResearchTeamSpec,
  state: TeamState,
  locale: Locale,
  { say }: Words,
): Reading => {
  const n = checkDivision(spec, spec.first).gaps.length
  const cost = countSearches(roundsOf(spec, state))
  const total = spec.parts.length
  switch (state.blame) {
    case null:
      return reading(
        'plain',
        say('readReport', { n: total - n, total, cost, need: NEED }),
      )
    case 'searches':
      return reading('wrong', say('readSearches', { n, cost }))
    case 'writing':
      return reading('wrong', say('readWriting', { n }))
    case 'division':
      return reading(
        'right',
        say('readDivision', { narrow: spec.narrow[locale], n }),
      )
  }
}

/** The repeated part the reader has just touched, or the first one. */
const pickDouble = (
  doubles: DivisionCheck['doubles'],
  last: TeamState['last'],
) => doubles.find(({ part }) => part === last?.part) ?? doubles[0]

/** Only the touch that did the damage is wrong, not the ones after it. */
const toneOf = (last: TeamState['last'], isCause: boolean): Tone =>
  last?.isGiven && isCause ? 'wrong' : 'plain'

const tellDouble = (
  { say, name, letters }: Words,
  plan: Plan,
  double: DivisionCheck['doubles'][number] | undefined,
  isSent: boolean,
): string =>
  double
    ? say(isSent ? 'sentRepeat' : 'wouldRepeat', {
        part: name(double.part),
        owners: letters(double.owners),
        n: countRepeats(plan, double.owners),
      })
    : ''

const tellTouch = (
  { say, name, letters }: Words,
  { last, agent }: TeamState,
): string =>
  last
    ? say(last.isGiven ? 'given' : 'taken', {
        agent: letters([agent]),
        part: name(last.part),
      })
    : ''

const readSent = (
  spec: ResearchTeamSpec,
  plan: Plan,
  words: Words,
): Reading => {
  const { say, name, letters } = words
  const { gaps, doubles, overloaded, isGood } = checkDivision(spec, plan)
  if (isGood)
    return reading(
      'right',
      say('sentWell', { weak: name(...spec.weak.map(({ part }) => part)) }),
    )
  const [over] = overloaded
  const n = over === undefined ? 0 : (plan[over]?.length ?? 0)
  return reading(
    'wrong',
    gaps.length === 1 ? say('sentGap', { parts: name(...gaps) }) : '',
    gaps.length > 1 ? say('sentGaps', { n: gaps.length }) : '',
    over === undefined
      ? tellDouble(words, plan, doubles[0], true)
      : say('sentSkim', {
          agent: letters([over]),
          n,
          each: searchesEach(n),
          need: NEED,
        }),
  )
}

const readDivision = (
  spec: ResearchTeamSpec,
  state: TeamState,
  words: Words,
): Reading => {
  const { say, name, letters } = words
  const {
    division: { plan, isSent },
    last,
    agent,
  } = state
  if (isSent) return readSent(spec, plan, words)
  const { gaps, doubles, overloaded, isGood } = checkDivision(spec, plan)
  if (isGood)
    return reading(
      'plain',
      say('ready', {
        cost: countSearches([{ plan }]),
        need: NEED,
        orientation: ORIENTATION,
      }),
    )
  if (!last && plan.every((own, at) => own.join() === spec.first[at]?.join()))
    return reading(
      'plain',
      say('readFailed', {
        n: gaps.length,
        doubles: name(...doubles.map(({ part }) => part)),
      }),
    )
  const touch = tellTouch(words, state)
  const over = overloaded.includes(agent) ? agent : overloaded[0]
  if (over !== undefined) {
    const n = plan[over]?.length ?? 0
    return reading(
      toneOf(last, over === agent),
      touch,
      say('wouldSkim', {
        n,
        agent: letters([over]),
        each: searchesEach(n),
        need: NEED,
      }),
    )
  }
  const double = pickDouble(doubles, last)
  if (double)
    return reading(
      toneOf(last, double.part === last?.part),
      touch,
      tellDouble(words, plan, double, false),
    )
  return reading(
    'plain',
    touch,
    gaps.length === 1 ? say('oneLeft') : say('manyLeft', { n: gaps.length }),
  )
}

const readSecond = (
  spec: ResearchTeamSpec,
  state: TeamState,
  words: Words,
): Reading => {
  const { say, name } = words
  const { plan, isSent } = state.second
  const { missing, needless, doubles, isGood } = checkSecond(spec, plan)
  const all = countSearches([{ plan: basePlan(spec, state) }])
  const work = workOf(spec, roundsOf(spec, state))
  if (isSent) {
    if (isGood)
      return reading(
        'right',
        say('sentAgain', { cost: countSearches([{ plan }]), all }),
      )
    const wasted = work
      .filter(({ id }) => needless.includes(id))
      .reduce((sum, { repeated }) => sum + repeated, 0)
    return reading(
      'wrong',
      missing.length > 0 ? say('sentHalf', { parts: name(...missing) }) : '',
      needless.length > 0
        ? say('sentWaste', { parts: name(...needless), n: wasted })
        : tellDouble(words, plan, doubles[0], true),
    )
  }
  const { last } = state
  if (!last)
    return reading(
      'plain',
      say('readGaps', {
        cost: all,
        n: work.filter(({ found }) => found === NEED).length,
        total: spec.parts.length,
      }),
    )
  const touch = tellTouch(words, state)
  const waste = needless.includes(last.part) ? last.part : needless[0]
  if (waste !== undefined)
    return reading(
      toneOf(last, waste === last.part),
      waste === last.part ? '' : touch,
      say('wouldWaste', {
        part: name(waste),
        n: work.find(({ id }) => id === waste)?.plannedRepeats ?? 0,
      }),
    )
  const double = pickDouble(doubles, last)
  if (double)
    return reading(
      toneOf(last, double.part === last.part),
      touch,
      tellDouble(words, plan, double, false),
    )
  return reading(
    'plain',
    touch,
    missing.length > 0
      ? say('stillHalf', { parts: name(...missing) })
      : say('readyAgain'),
  )
}

const readQuestion = (
  spec: ResearchTeamSpec,
  { call }: TeamState,
  locale: Locale,
  { say, name }: Words,
): Reading => {
  if (!call)
    return reading(
      'plain',
      say('readQuestion', { part: name(spec.short.part) }),
    )
  const costOf = (asked: typeof call) =>
    countSearches([{ plan: callPlan(spec, asked) }])
  const values = {
    answer: spec.short.answer[locale],
    cost: costOf(call),
    one: costOf('one'),
    total: spec.parts.length,
  }
  if (call === 'one') return reading('right', say('readOne', values))
  return reading('wrong', say(call === 'two' ? 'readTwo' : 'readAll', values))
}

/** What the drawing shows now, and whether the last choice was right. */
export const readTeam = (
  spec: ResearchTeamSpec,
  state: TeamState,
  locale: Locale,
): Reading => {
  const words = wordsFor(spec, locale)
  switch (state.stage) {
    case 'report':
      return readReport(spec, state, locale, words)
    case 'division':
      return readDivision(spec, state, words)
    case 'gaps':
      return readSecond(spec, state, words)
    case 'question':
      return readQuestion(spec, state, locale, words)
  }
}

/** The stage in one or two sentences, above what it asks. */
export const tellStage = (
  spec: ResearchTeamSpec,
  { stage }: TeamState,
  locale: Locale,
): string => {
  switch (stage) {
    case 'report':
      return spec.story.report[locale]
    case 'question':
      return spec.story.question[locale]
    case 'division':
      return fillText(RESEARCH_TEAM_TEXT.divisionStory[locale], {
        need: NEED,
        budget: BUDGET,
      })
    case 'gaps':
      return fillText(RESEARCH_TEAM_TEXT.gapsStory[locale], {
        weak: spec.weak
          .map(({ part, found }) =>
            fillText(RESEARCH_TEAM_TEXT.weakPart[locale], {
              part:
                spec.parts.find(({ id }) => id === part)?.name[locale] ?? '',
              found: found[locale],
            }),
          )
          .join(' '),
      })
  }
}
