import {
  formatList,
  formatMoney,
  formatNumber,
  lowerFirst,
  quote,
} from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { fillText } from '@/lib/i18n/utils'
import { writeOption } from '@/lib/labs/command-run/command'
import {
  COMMAND_RUN_TEXT,
  STATIONS,
  WAITED_MINUTES,
} from '@/lib/labs/command-run/constants'
import type { CommandRunSpec } from '@/lib/labs/command-run/schema'
import type {
  CommandState,
  LaneView,
  OptionView,
  Outcome,
  Run,
  VerdictView,
} from '@/lib/labs/command-run/types'
import {
  chosenOption,
  placeOf,
  readRules,
  runAll,
} from '@/lib/labs/command-run/utils'
import type { Choices } from '@/lib/labs/rules'

/** How a run ended, in one line. */
export const describeEnd = (
  { how, by, turns, cost, fresh, repeated }: Outcome,
  run: Run,
  cutoff: number | null,
  locale: Locale,
): string => {
  const posted = fillText(
    COMMAND_RUN_TEXT[fresh === 1 ? 'oneNew' : 'manyNew'][locale],
    { fresh },
  )
  const key =
    how === 'stopped'
      ? by === 'budget'
        ? 'stoppedByBudget'
        : 'stoppedByTurns'
      : how === 'posts' && run.known > 0
        ? 'postsNew'
        : how
  return fillText(COMMAND_RUN_TEXT[key][locale], {
    minutes: cutoff ?? WAITED_MINUTES,
    turns: formatNumber(turns, locale),
    cost: formatMoney(cost, locale),
    needed: run.turns ?? '',
    posted,
    known: how === 'repeats' ? repeated : run.known,
  })
}

const describeWay = (
  { at, turns }: Outcome,
  name: string,
  locale: Locale,
): string =>
  fillText(COMMAND_RUN_TEXT.way[locale], {
    name,
    stations: formatList(
      STATIONS.slice(0, placeOf(at) + 1).map((station) =>
        station === 'claude'
          ? fillText(COMMAND_RUN_TEXT.turnsOf[locale], { turns })
          : COMMAND_RUN_TEXT[station][locale],
      ),
      locale,
    ),
  })

export const viewLanes = (
  spec: CommandRunSpec,
  { choices, before }: Pick<CommandState, 'choices' | 'before'>,
  locale: Locale,
): LaneView[] => {
  const { cutoff } = readRules(spec, choices)
  const earlier = runAll(spec, before)
  return runAll(spec, choices).flatMap((outcome, index) => {
    const run = spec.runs[index]
    if (!run) return []
    const name = run.name[locale]
    return [
      {
        id: run.id,
        name,
        caption: describeEnd(outcome, run, cutoff, locale),
        way: describeWay(outcome, name, locale),
        run,
        outcome,
        from: placeOf(earlier[index]?.at ?? outcome.at),
        to: placeOf(outcome.at),
      },
    ]
  })
}

export const viewOptions = (
  spec: CommandRunSpec,
  { problem, choices }: CommandState,
  solution: Choices,
  locale: Locale,
): OptionView[] =>
  (spec.problems.find(({ id }) => id === problem)?.options ?? []).map(
    (option) => ({
      id: option.id,
      label: option.label[locale],
      code: writeOption(option, locale),
      isChosen: choices[problem] === option.id,
      isRight: solution[problem] === option.id,
    }),
  )

/** Whether the choice for this problem is right, and why. */
export const viewVerdict = (
  spec: CommandRunSpec,
  { problem, choices }: CommandState,
  solution: Choices,
  locale: Locale,
): VerdictView | null => {
  const option = chosenOption(spec, choices, problem)
  return option
    ? { isRight: solution[problem] === option.id, text: option.why[locale] }
    : null
}

/** What the reading opens with, by how many runs end well. */
const GOOD_RUNS = ['noneGood', 'oneGood', 'twoGood', 'allGood'] as const

/** What the three runs show together. The ones that fail say how. */
export const describeReading = (
  spec: CommandRunSpec,
  state: CommandState,
  locale: Locale,
): string => {
  const { prints, cutoff } = readRules(spec, state.choices)
  if (!prints)
    return COMMAND_RUN_TEXT[cutoff === null ? 'allWait' : 'allCut'][locale]
  const lanes = viewLanes(spec, state, locale)
  const failing = lanes.filter(({ outcome }) => !outcome.isGood)
  const good = GOOD_RUNS[lanes.length - failing.length] ?? 'allGood'
  return [
    COMMAND_RUN_TEXT[good][locale],
    ...failing.map(({ name, caption }) =>
      fillText(COMMAND_RUN_TEXT.failing[locale], {
        name: quote(name, locale),
        caption: lowerFirst(caption, locale),
      }),
    ),
  ].join(' ')
}
