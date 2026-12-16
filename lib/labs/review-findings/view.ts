import {
  formatList,
  formatNumber,
  formatPercent,
  quote,
} from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { fillText } from '@/lib/i18n/utils'
import { OFF } from '@/lib/labs/constants'
import {
  DAYS,
  REVIEW_FINDINGS_TEXT,
} from '@/lib/labs/review-findings/constants'
import type { ReviewFindingsSpec } from '@/lib/labs/review-findings/schema'
import type {
  Mark,
  ReviewState,
  Verdict,
  WeekView,
} from '@/lib/labs/review-findings/types'
import { isSolved, readWeek, spareOff } from '@/lib/labs/review-findings/utils'

const SAY = REVIEW_FINDINGS_TEXT

const count = (
  marks: readonly Mark[],
  kind: Mark['kind'],
  status?: Mark['status'],
): number =>
  marks.filter(
    (mark) =>
      mark.kind === kind && (status === undefined || mark.status === status),
  ).length

const nameOf = (
  { categories }: ReviewFindingsSpec,
  id: string,
  locale: Locale,
): string => categories.find((one) => one.id === id)?.name[locale] ?? id

const listNames = (
  spec: ReviewFindingsSpec,
  ids: readonly string[],
  locale: Locale,
): string =>
  formatList(
    spec.categories
      .filter(({ id }) => ids.includes(id))
      .map(({ name }) => name[locale]),
    locale,
  )

/** The names of the serious bugs in some places, or null when there are none. */
const listBugs = (
  { categories }: ReviewFindingsSpec,
  places: readonly number[],
  locale: Locale,
): string | null => {
  const bugs = categories
    .flatMap(({ findings }) => findings)
    .filter(({ at }) => places.includes(at))
    .toSorted((a, b) => a.at - b.at)
    .flatMap((finding) =>
      finding.kind === 'serious' ? [quote(finding.text[locale], locale)] : [],
    )
  return bugs.length > 0 ? formatList(bugs, locale) : null
}

export const viewWeek = (
  spec: ReviewFindingsSpec,
  state: ReviewState,
  locale: Locale,
): WeekView => {
  const { marks, stopAt } = readWeek(spec, state)
  const reported = marks.filter(({ status }) => status !== 'hidden')
  const read = marks.filter(({ status }) => status === 'read')
  const real = reported.filter(({ kind }) => kind !== 'false')
  const serious = count(marks, 'serious')
  const seen = count(marks, 'serious', 'read')
  const outOf = (part: number, total: number) =>
    fillText(SAY.outOf[locale], { part, total })
  return {
    name: SAY.week[locale],
    tiles: [
      {
        id: 'precision',
        label: SAY.precision[locale],
        value: formatPercent(
          reported.length === 0 ? 0 : real.length / reported.length,
        ),
      },
      {
        id: 'serious',
        label: SAY.serious[locale],
        value: outOf(seen, serious),
        isGood: seen === serious,
      },
      {
        id: 'read',
        label: SAY.read[locale],
        value: outOf(read.length, reported.length),
      },
    ],
    days: DAYS.map(({ short }) => short[locale]),
    lanes: spec.categories.map(({ id, name }) => {
      const own = marks.filter(({ category }) => category === id)
      const silent = own.filter(({ status }) => status === 'hidden')
      return {
        id,
        name: name[locale],
        marks: own,
        places: marks.length,
        isOn:
          state.step === 'today'
            ? !state.off.includes(id)
            : silent.length < own.length,
        hasSwitch: state.step === 'today',
        description: fillText(SAY.lane[locale], {
          name: name[locale],
          reported: own.length - silent.length,
          total: own.length,
          wrong: count(own, 'false') - count(own, 'false', 'hidden'),
          seen: count(own, 'serious', 'read'),
          serious: count(own, 'serious'),
        }),
      }
    }),
    offWord: SAY.off[locale],
    reach: stopAt === null ? 1 : stopAt / marks.length,
    reachLabel: SAY[stopAt === null ? 'readsOn' : 'stopsHere'][locale],
  }
}

/** Why turning things off today works or does not. Empty before any choice. */
const judgeToday = (
  spec: ReviewFindingsSpec,
  state: ReviewState,
  locale: Locale,
): string => {
  const { marks, stopAt } = readWeek(spec, state)
  const falseAlarms = marks.filter(({ kind }) => kind === 'false')
  if (isSolved(spec, state))
    return fillText(SAY.solvedToday[locale], {
      noisy: nameOf(spec, spec.noisy, locale),
      wrong: count(marks, 'false', 'read'),
      serious: count(marks, 'serious'),
    })
  const line = spec.lines.find(({ id }) => id === state.line)
  const lineBugs = line && listBugs(spec, line.hides, locale)
  // A category that hides a serious bug says so. Another may be there for
  // nothing: the crosses are elsewhere, or the team already reads it all.
  const guilty = spec.categories.filter(
    ({ id, findings }) =>
      state.off.includes(id) && findings.some(({ kind }) => kind === 'serious'),
  )
  const offBugs = listBugs(
    spec,
    guilty.flatMap(({ findings }) => findings.map(({ at }) => at)),
    locale,
  )
  const harmless = state.off.filter(
    (id) => id !== spec.noisy && !guilty.some((one) => one.id === id),
  )
  const spare = spareOff(spec, state).filter((id) => harmless.includes(id))
  return [
    ...(line && lineBugs
      ? [
          fillText(SAY.lineHides[locale], {
            line: quote(line.label[locale], locale),
            count: falseAlarms.filter(({ at }) => line.hides.includes(at))
              .length,
            total: falseAlarms.length,
            bugs: lineBugs,
          }),
        ]
      : []),
    ...(offBugs
      ? [
          fillText(SAY.offHides[locale], {
            categories: listNames(
              spec,
              guilty.map(({ id }) => id),
              locale,
            ),
            bugs: offBugs,
          }),
        ]
      : []),
    ...(stopAt !== null && harmless.length > 0
      ? [
          fillText(SAY.notThere[locale], {
            categories: listNames(spec, harmless, locale),
          }),
        ]
      : []),
    ...(spare.length > 0
      ? [
          fillText(SAY.spare[locale], {
            categories: listNames(spec, spare, locale),
            count: marks.filter(
              ({ category, kind }) =>
                spare.includes(category) && kind !== 'false',
            ).length,
          }),
        ]
      : []),
  ].join(' ')
}

/** Whether the choices on screen work and why, or null before any choice. */
export const judgeChoice = (
  spec: ReviewFindingsSpec,
  state: ReviewState,
  locale: Locale,
): Verdict | null => {
  const text =
    state.step === 'today'
      ? judgeToday(spec, state, locale)
      : spec.wordings.find(({ id }) => id === state.wording)?.why[locale]
  return text ? { isRight: isSolved(spec, state), text } : null
}

/** Where the reading stops and what is left behind, or that it does not stop. */
export const tellWeek = (
  spec: ReviewFindingsSpec,
  state: ReviewState,
  locale: Locale,
): string => {
  const { marks, stopAt } = readWeek(spec, state)
  if (state.step === 'later' && state.wording === null)
    return fillText(SAY.waiting[locale], {
      noisy: nameOf(spec, spec.noisy, locale),
      count: marks.filter(
        ({ kind, status }) => kind !== 'false' && status === 'hidden',
      ).length,
    })
  if (stopAt === null)
    return fillText(SAY.readsAll[locale], {
      count: marks.filter(({ status }) => status === 'read').length,
    })
  const day = DAYS[Math.floor(((stopAt - 1) / marks.length) * DAYS.length)]
  const bugs = listBugs(
    spec,
    marks.flatMap(({ at, status }) => (status === 'unread' ? [at] : [])),
    locale,
  )
  return [
    fillText(SAY.stops[locale], {
      day: day?.on[locale] ?? '',
      patience: spec.patience,
    }),
    ...(bugs ? [fillText(SAY.unread[locale], { bugs })] : []),
  ].join(' ')
}

export const viewGoal = (
  spec: ReviewFindingsSpec,
  { step, solved }: ReviewState,
  locale: Locale,
): { reached: boolean; text: string; hint?: string } => {
  if (solved.length === 2) return { reached: true, text: spec.finding[locale] }
  if (solved.includes(step))
    return { reached: false, text: SAY.goalNext[locale] }
  return step === 'today'
    ? {
        reached: false,
        text: SAY.goalToday[locale],
        hint: SAY.hintToday[locale],
      }
    : {
        reached: false,
        text: fillText(SAY.goalLater[locale], {
          noisy: nameOf(spec, spec.noisy, locale),
        }),
        hint: SAY.hintLater[locale],
      }
}

/** The choices under the drawing: a general sentence today, a wording later. */
export const viewChoices = (
  spec: ReviewFindingsSpec,
  state: ReviewState,
  locale: Locale,
) => ({
  line: {
    label: SAY.line[locale],
    value: state.line,
    options: [
      { value: OFF, label: SAY.noLine[locale] },
      ...spec.lines.map(({ id, label }) => ({
        value: id,
        label: label[locale],
      })),
    ],
  },
  wording: {
    label: fillText(SAY.wording[locale], {
      noisy: nameOf(spec, spec.noisy, locale),
    }),
    value: state.wording,
    options: spec.wordings.map(({ id, text }) => ({ id, text: text[locale] })),
  },
})

export const viewTask = ({ patience }: ReviewFindingsSpec, locale: Locale) => ({
  task: fillText(SAY.task[locale], {
    patience: formatNumber(patience, locale),
  }),
  note: fillText(SAY.note[locale], {
    patience: formatNumber(patience, locale),
  }),
})
