import { quote, upperFirst } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { fillText } from '@/lib/i18n/utils'
import { OFF } from '@/lib/labs/constants'
import { ERROR_REPORT_TEXT, SIDES } from '@/lib/labs/error-report/constants'
import type { ErrorReportSpec } from '@/lib/labs/error-report/schema'
import type {
  EndView,
  Field,
  FieldView,
  MarkView,
  ReportState,
  RoadsView,
  Run,
  SheetView,
} from '@/lib/labs/error-report/types'
import {
  currentCase,
  currentRun,
  currentSheet,
  isFinished,
} from '@/lib/labs/error-report/utils'

const SAY = ERROR_REPORT_TEXT

const say = (
  key: keyof typeof SAY,
  locale: Locale,
  values: Record<string, string | number> = {},
): string => fillText(SAY[key][locale], values)

/**
 * A date such as 2027-03-07 stays on one line: its format is what the reader
 * has to compare. The hyphen that does not break looks like the other one.
 */
export const keepDates = (text: string): string =>
  text.replaceAll(/(?<=\d|[A-Z]{2})-(?=\d|[A-Z]{2})/g, '\u2011')

/** The flag as the result has it: "isError: true". */
const flagOn = ({ flag }: ErrorReportSpec, locale: Locale): string =>
  say('flagOn', locale, { name: flag.name, on: flag.on })

const viewMark = (isTrue: boolean, locale: Locale): MarkView => ({
  isTrue,
  text: say(isTrue ? 'isTrue' : 'isFalse', locale),
})

const codeOf = (field: Field, value: string | undefined): string => {
  const option =
    field.kind === 'choice'
      ? field.options.find(({ id }) => id === value)
      : undefined
  return option?.code ?? ''
}

/** What the sender returns, as the reader has written it. */
export const viewSheet = (
  spec: ErrorReportSpec,
  state: ReportState,
  locale: Locale,
): SheetView => {
  const item = currentCase(spec, state)
  const { isFlagged, isTouched, values } = currentSheet(state)
  const { isFlagWrong, lies } = currentRun(spec, state)
  const side = SIDES[spec.from]

  const viewField = (field: Field): FieldView => {
    const value = values[field.id]
    const option =
      field.kind === 'choice'
        ? field.options.find(({ id }) => id === value)
        : undefined
    const text = item.texts[field.id]?.[locale]
    return {
      id: field.id,
      name: field.name,
      kind: field.kind,
      value: value ?? OFF,
      options:
        field.kind === 'choice'
          ? [
              { value: OFF, label: field.without ?? say('without', locale) },
              ...field.options.map(({ id, code }) => ({
                value: id,
                label: code,
              })),
            ]
          : [],
      asks: field.asks[locale],
      says:
        option?.means[locale] ??
        (value === undefined || text === undefined ? null : keepDates(text)),
      without: field.kind === 'text' ? (field.without ?? null) : null,
      // With a failure that never happened, nothing else is worth a mark.
      mark:
        value === undefined || isFlagWrong
          ? null
          : viewMark(!lies.includes(field.id), locale),
    }
  }

  return {
    kind: side.sender[locale],
    sender: spec.sender,
    flag: {
      label: flagOn(spec, locale),
      isOn: isFlagged,
      says: side[isFlagged ? 'failed' : 'worked'][locale],
      mark: isTouched ? viewMark(!isFlagWrong, locale) : null,
    },
    fields: isFlagged ? spec.fields.map(viewField) : [],
    plain: isFlagged ? null : item.plain,
  }
}

/** How many times the receiver goes down its road. */
const countLaps = (spec: ErrorReportSpec, run: Run): number => {
  const isLost = run.tone === 'bad' || !run.hasDetail
  const tries = spec.moves.find(({ id }) => id === run.move)?.tries
  return isLost ? (tries ?? 1) : 1
}

export const viewRoads = (
  spec: ErrorReportSpec,
  state: ReportState,
  at: number | null,
  locale: Locale,
): RoadsView => {
  const run = currentRun(spec, state)
  const label = (id: string) =>
    spec.moves.find((move) => move.id === id)?.label[locale] ?? ''
  const laps = countLaps(spec, run)
  const side = SIDES[spec.from]
  return {
    roads: spec.moves.map(({ id, icon }) => ({
      id,
      icon,
      label: label(id),
      closedBy: run.closed[id] ?? null,
      isTaken: id === run.move,
      tries: id === run.move && laps > 1 ? laps : 0,
    })),
    taken: spec.moves.findIndex(({ id }) => id === run.move),
    laps,
    tone: run.tone,
    at,
    name: side.name[locale],
    closedWord: say('closedBy', locale),
    description: say('drawing', locale, {
      name: side.name[locale],
      total: spec.moves.length,
      open: run.open.map(label).join('; '),
      closed: Object.entries(run.closed)
        .map(([id, field]) =>
          say('closedRoad', locale, { road: label(id), field }),
        )
        .join('; '),
      move: label(run.move),
      verdict: say(run.tone, locale),
    }),
  }
}

export const viewEnd = (
  spec: ErrorReportSpec,
  state: ReportState,
  at: number | null,
  locale: Locale,
): EndView => {
  const run = currentRun(spec, state)
  return {
    tone: run.tone,
    verdict: say(run.tone, locale),
    why: keepDates(run.end.why[locale]),
    reader: spec.reader[locale],
    says: quote(keepDates(run.end.says[locale]), locale),
    isArrived: at === null,
  }
}

/** How the receiver read the result, and what it lacks or gets wrong. */
export const readReport = (
  spec: ErrorReportSpec,
  state: ReportState,
  locale: Locale,
): string => {
  const { flag, fields, detail } = spec
  const run = currentRun(spec, state)
  const { values, isTouched } = currentSheet(state)
  const side = SIDES[spec.from]
  const find = (id: string | undefined) =>
    fields.find((field) => field.id === id)
  const words = {
    agent: side.agent[locale],
    Agent: upperFirst(side.agent[locale], locale),
    toAgent: side.toAgent[locale],
    open: run.open.length,
    detail: find(detail)?.name ?? '',
  }

  if (run.way === 'unmarked')
    return say(run.isFlagWrong ? 'unmarkedBad' : 'unmarkedGood', locale, {
      ...words,
      flag: flag.off
        ? say('flagOff', locale, { name: flag.name, off: flag.off })
        : say('flagGone', locale, { name: flag.name }),
    })

  const lie = find(run.lies[0])
  // The question left without an answer. What to do comes last.
  const gap =
    find(run.missing.find((id) => id !== detail)) ?? find(run.missing[0])
  const gapWords = {
    ...words,
    field: gap?.name ?? '',
    asks: gap ? quote(gap.asks[locale], locale) : '',
  }
  const told = () => {
    if (run.isFlagWrong && isTouched)
      return say('flagLie', locale, { flag: flagOn(spec, locale) })
    if (lie?.kind === 'choice') {
      const value = values[lie.id]
      const means = lie.options.find(({ id }) => id === value)?.means[locale]
      return [
        say('lie', locale, {
          field: lie.name,
          code: codeOf(lie, value),
          means: quote(means ?? '', locale),
        }),
        ...(run.blocker ? [say('blocked', locale)] : []),
      ].join(' ')
    }
    if (run.tone === 'good') return say('solved', locale, words)
    if (run.tone === 'bad') return say('habit', locale, gapWords)
    if (run.open.length > 1)
      return say(run.hasDetail ? 'told' : 'luck', locale, words)
    return say(run.hasDetail ? 'incomplete' : 'bare', locale, gapWords)
  }
  return isTouched ? told() : `${side.today[locale]} ${told()}`
}

/** The end of the road in one line, for a reader who hears it. */
export const tellEnd = (
  spec: ErrorReportSpec,
  state: ReportState,
  locale: Locale,
): string => {
  const { verdict, why, reader, says } = viewEnd(spec, state, null, locale)
  const { roads, taken, name } = viewRoads(spec, state, null, locale)
  return say('story', locale, {
    name,
    move: roads[taken]?.label ?? '',
    verdict,
    why,
    reader,
    says,
  })
}

export const viewGoal = (
  spec: ErrorReportSpec,
  state: ReportState,
  locale: Locale,
) => {
  const reached = isFinished(spec, state)
  return {
    reached,
    text: reached
      ? spec.finding[locale]
      : say('goal', locale, {
          agent: SIDES[spec.from].agent[locale],
          cases: spec.cases.length,
          done: state.solved.length,
        }),
  }
}

/** The lab's note: what is invented, and which names are only a habit. */
export const viewNote = (
  { from, note }: ErrorReportSpec,
  locale: Locale,
): string => `${SIDES[from].simulated[locale]} ${note[locale]}`
