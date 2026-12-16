import { formatList, formatNumber } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { fillText } from '@/lib/i18n/utils'
import {
  BATCH,
  PLACES,
  SHAPES,
  TOOL_CHECKPOINT_TEXT as TEXT,
} from '@/lib/labs/tool-checkpoint/constants'
import type { ToolCheckpointSpec } from '@/lib/labs/tool-checkpoint/schema'
import type {
  CheckpointState,
  Counts,
  Fate,
  FormatRow,
  GateView,
  LegendRow,
  RecordRow,
  Rule,
  RuleState,
  Scene,
  Setup,
  Verdict,
} from '@/lib/labs/tool-checkpoint/types'
import {
  countHarm,
  isRight,
  isSolved,
  listRuns,
  stateOf,
  tally,
} from '@/lib/labs/tool-checkpoint/utils'
import type { LabGoalProps } from '@/lib/labs/types'

const total = (locale: Locale) => formatNumber(BATCH, locale)

const count = (text: string, value: number, locale: Locale) =>
  fillText(text, { count: formatNumber(value, locale) })

const viewGates = (
  rule: Rule,
  place: Setup['place'],
  counts: Counts,
  hasEvents: boolean,
  locale: Locale,
): { before: GateView; after: GateView } => {
  const isGuard = rule.kind === 'guard'
  const note = (text: string, value: number) =>
    value > 0 ? count(text, value, locale) : null
  return {
    before: {
      title: TEXT.before[locale],
      event: hasEvents ? 'PreToolUse' : null,
      isOn: place === 'before',
      note:
        place !== 'before'
          ? null
          : isGuard
            ? note(TEXT.blocked[locale], counts.blocked)
            : TEXT.nothing[locale],
    },
    after: {
      title: TEXT.after[locale],
      event: hasEvents ? 'PostToolUse' : null,
      isOn: place === 'after',
      note:
        place !== 'after'
          ? null
          : isGuard
            ? note(TEXT.warned[locale], counts.warned)
            : note(TEXT.looked[locale], counts.changed),
    },
  }
}

const viewLegend = (
  rule: Rule,
  { place, message }: Setup,
  counts: Counts,
  locale: Locale,
): LegendRow[] => {
  const row = (tone: 'done' | 'harm' | 'stuck', name: string): LegendRow => ({
    look: { shape: 'disc', tone },
    count: counts[tone],
    name,
  })
  const rows = [
    row('done', rule.names.done[locale]),
    row('harm', rule.names.harm[locale]),
  ]
  return rule.kind === 'guard' && place === 'before' && message === 'bare'
    ? [...rows, row('stuck', rule.names.stuck[locale])]
    : rows
}

/** How many of each way of writing it Claude has got wrong so far. */
const viewFormats = (
  rule: Rule,
  fates: readonly Fate[],
  isOver: (index: number) => boolean,
): FormatRow[] | null =>
  rule.kind === 'guard'
    ? null
    : rule.formats.map(({ sample, tool }, format) => ({
        shape: SHAPES[format] ?? 'disc',
        sample,
        tool,
        missed: fates.filter(
          (fate, index) =>
            fate.format === format && fate.end === 'harm' && isOver(index),
        ).length,
      }))

const DRAWN = {
  none: TEXT.drawnNone,
  prompt: TEXT.drawnPrompt,
  before: TEXT.drawnBefore,
  after: TEXT.drawnAfter,
}

/** The drawing in words, as it ends: a reader who hears it does not wait. */
const describe = (
  rule: Rule,
  setup: Setup,
  fates: readonly Fate[],
  locale: Locale,
): string => {
  const ends = tally(fates)
  const names = [
    `${formatNumber(ends.done, locale)} ${rule.names.done[locale]}`,
    `${formatNumber(ends.harm, locale)} ${rule.names.harm[locale]}`,
    ...(rule.kind === 'guard' && ends.stuck > 0
      ? [`${formatNumber(ends.stuck, locale)} ${rule.names.stuck[locale]}`]
      : []),
  ]
  return fillText(TEXT.drawing[locale], {
    total: total(locale),
    tool: rule.kind === 'guard' ? rule.tool : TEXT.tools[locale],
    place: [
      DRAWN[setup.place][locale],
      ...(ends.blocked > 0
        ? [count(TEXT.drawnBlocked[locale], ends.blocked, locale)]
        : []),
    ].join(' '),
    ends: fillText(TEXT.drawnEnds[locale], { list: formatList(names, locale) }),
  })
}

export const viewScene = (
  { events }: ToolCheckpointSpec,
  rule: Rule,
  setup: Setup,
  fates: readonly Fate[],
  counts: Counts,
  isOver: (index: number) => boolean,
  locale: Locale,
): Scene => ({
  description: describe(rule, setup, fates, locale),
  place: setup.place,
  ...viewGates(rule, setup.place, counts, events, locale),
  tool: {
    name: rule.kind === 'guard' ? rule.tool : TEXT.tools[locale],
    isCode: rule.kind === 'guard',
    note:
      rule.kind === 'guard' && counts.missed > 0
        ? `${formatNumber(counts.missed, locale)} ${rule.names.harm[locale]}`
        : null,
  },
  lane:
    rule.kind === 'guard' && setup.place === 'before' ? setup.message : null,
  next:
    rule.kind === 'guard'
      ? { name: rule.next.tool, comesBack: rule.next.comesBack }
      : null,
  legend: viewLegend(rule, setup, counts, locale),
  formats: viewFormats(rule, fates, isOver),
  clean: rule.kind === 'clean' && setup.place === 'after' ? rule.clean : null,
})

const answerOf = (rule: Rule, { place, message }: Setup) => {
  if (rule.kind === 'clean') return rule.answers[place]
  return rule.answers[place === 'before' ? message : place]
}

/** Nothing went wrong in this batch, and nothing made sure of it. */
const isLucky = (rule: Rule, setup: Setup, fates: readonly Fate[]): boolean => {
  const { harm, stuck } = tally(fates)
  return !isRight(rule, setup) && harm === 0 && stuck === 0
}

/** What the choice gave and why, in a sentence or three. */
export const judgeSetup = (
  rule: Rule,
  setup: Setup,
  fates: readonly Fate[],
  locale: Locale,
): Verdict => {
  const { harm, stuck } = tally(fates)
  const right = isRight(rule, setup)
  const lucky = isLucky(rule, setup, fates)
  const result = [
    fillText(TEXT.result[locale], {
      count: formatNumber(harm, locale),
      total: total(locale),
      text: rule.harm[locale],
    }),
    ...(rule.kind === 'guard' && stuck > 0
      ? [
          fillText(TEXT.rest[locale], {
            count: formatNumber(stuck, locale),
            text: rule.stuck[locale],
          }),
        ]
      : []),
  ].join(' ')
  const { why } = answerOf(rule, setup)
  return {
    tone: right ? 'good' : lucky ? 'lucky' : 'bad',
    result,
    why: lucky ? `${TEXT.lucky[locale]} ${why[locale]}` : why[locale],
  }
}

/** One conversation told. A batch with none that failed says so. */
export const tellExample = (
  rule: Rule,
  setup: Setup,
  fates: readonly Fate[],
  locale: Locale,
): string =>
  fillText(
    (isLucky(rule, setup, fates) ? TEXT.failing : TEXT.example)[locale],
    { text: answerOf(rule, setup).example[locale] },
  )

export const nameBatch = (run: number, locale: Locale): string =>
  fillText(TEXT.batch[locale], { number: formatNumber(run + 1, locale) })

export const viewRecord = (
  rule: Rule,
  { place, run, tries }: RuleState,
  locale: Locale,
): { title: string; runs: number[]; rows: RecordRow[] } => {
  const runs = listRuns(run)
  return {
    title: fillText(TEXT.record[locale], {
      what: rule.record[locale],
      total: total(locale),
    }),
    runs,
    rows: PLACES.map((where) => ({
      place: where,
      name: TEXT[where][locale],
      isCurrent: where === place,
      cells: runs.map((each) => ({
        run: each,
        isCurrent: where === place && each === run,
        harm: tries.some((made) => made.place === where && made.run === each)
          ? countHarm(rule, { place: where, run: each })
          : null,
      })),
    })),
  }
}

export const viewGoal = (
  spec: ToolCheckpointSpec,
  state: CheckpointState,
  locale: Locale,
): Pick<LabGoalProps, 'reached' | 'text' | 'hint'> => {
  const reached = isSolved(spec, state)
  return {
    reached,
    text: (reached ? spec.finding : spec.goal)[locale],
    hint: spec.hint[locale],
  }
}

export const listRules = (
  { rules }: ToolCheckpointSpec,
  state: CheckpointState,
  locale: Locale,
): { id: string; text: string; isDone: boolean }[] =>
  rules.map((rule) => ({
    id: rule.id,
    text: rule.rule[locale],
    isDone: stateOf(state, rule).isSolved,
  }))
