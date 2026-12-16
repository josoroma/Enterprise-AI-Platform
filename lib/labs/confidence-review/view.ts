import {
  formatNumber,
  formatPercent,
  lowerFirst,
  quote,
} from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { fillText } from '@/lib/i18n/utils'
import {
  CONFIDENCE,
  CONFIDENCE_REVIEW_TEXT as TEXT,
  ENOUGH,
  KINDS,
  METER_SPAN,
  PER_GROUP,
} from '@/lib/labs/confidence-review/constants'
import type { ConfidenceReviewSpec } from '@/lib/labs/confidence-review/schema'
import type {
  GroupRun,
  MeterView,
  ReviewState,
  RowView,
  Run,
} from '@/lib/labs/confidence-review/types'
import {
  bandAt,
  drawRandom,
  marksOf,
  sampleSize,
  weeklyTotal,
} from '@/lib/labs/confidence-review/utils'

const percent = (confidence: number): string => formatPercent(confidence / 100)

/** One decimal, and none when there is nothing after it. */
const hoursText = (hours: number, locale: Locale): string => {
  const rounded = Math.round(hours * 10) / 10
  return formatNumber(rounded, locale, Number.isInteger(rounded) ? 0 : 1)
}

const inHours = (hours: number, locale: Locale): string =>
  `${hoursText(hours, locale)} h`

/** A field is named as it is written. A type of form is common words. */
const nameIn = (
  { by }: ConfidenceReviewSpec,
  { group }: GroupRun,
  locale: Locale,
): string =>
  by === 'field'
    ? quote(group.name[locale], locale)
    : lowerFirst(group.name[locale], locale)

const tell = (run: GroupRun, locale: Locale, isUsed: boolean): string => {
  const words = {
    passed: formatNumber(run.passed, locale),
    wrong: formatNumber(run.wrong, locale),
    share: formatPercent(run.share),
    checked: run.checked.length,
    reviewed: formatNumber(run.reviewed, locale),
  }
  if (run.passed === 0) return fillText(TEXT.allReviewed[locale], words)
  if (run.tone === 'unknown') return fillText(TEXT.unknown[locale], words)
  if (run.share === 0) return fillText(TEXT.clean[locale], words)
  return fillText(TEXT[isUsed ? 'used' : 'passing'][locale], words)
}

const viewRow = (run: GroupRun, locale: Locale, isUsed: boolean): RowView => {
  const { group, threshold, checked, right, tone } = run
  const display =
    threshold === CONFIDENCE.max
      ? TEXT.none[locale]
      : fillText(TEXT.from[locale], { from: percent(threshold) })
  const count = (isPassing: boolean, isRight: boolean) =>
    checked.filter(
      (mark) =>
        mark.band >= bandAt(threshold) === isPassing &&
        mark.isRight === isRight,
    ).length
  const name = group.name[locale]
  return {
    id: group.id,
    name,
    threshold,
    display,
    tone,
    verdict: fillText(TEXT[run.isLate ? 'late' : 'checked'][locale], {
      right,
      checked: checked.length,
    }),
    text: tell(run, locale, isUsed),
    checked,
    description: fillText(TEXT.drawing[locale], {
      name,
      display,
      checked: checked.length,
      right: count(false, true),
      wrong: count(false, false),
      passedRight: count(true, true),
      passedWrong: count(true, false),
    }),
  }
}

export const viewRows = (
  run: Run,
  { isUsed }: ReviewState,
  locale: Locale,
): RowView[] => run.groups.map((group) => viewRow(group, locale, isUsed))

export const viewAverage = (
  spec: ConfidenceReviewSpec,
  { average }: Run,
  locale: Locale,
): { share: string; text: string } => ({
  share: formatPercent(average),
  text: fillText(KINDS[spec.by].average[locale], {
    total: formatNumber(weeklyTotal(spec), locale),
  }),
})

/** The hours of each group in a row. What does not fit is cut at the end. */
export const viewMeter = (
  spec: ConfidenceReviewSpec,
  { groups, hours, isOver }: Run,
  locale: Locale,
): MeterView => {
  const span = spec.hours * METER_SPAN
  const starts = groups.map((_, index) =>
    groups.slice(0, index).reduce((sum, run) => sum + run.hours, 0),
  )
  return {
    text: fillText(TEXT.hours[locale], {
      hours: hoursText(hours, locale),
      budget: spec.hours,
    }),
    budget: fillText(TEXT.budget[locale], { budget: spec.hours }),
    // What goes past the hours there are is a piece of its own.
    parts: groups.flatMap((run, index) => {
      const from = (starts[index] ?? 0) / span
      const to = from + run.hours / span
      const limit = 1 / METER_SPAN
      return [
        { id: run.group.id, from, to: Math.min(to, limit), isOver: false },
        {
          id: `${run.group.id} over`,
          from: Math.max(from, limit),
          to: Math.min(to, 1),
          isOver: true,
        },
      ].filter((part) => part.to > part.from)
    }),
    isOver,
    isCut: hours > span,
    each: groups.map((run) => ({
      id: run.group.id,
      name: run.group.name[locale],
      hours: inHours(run.hours, locale),
    })),
  }
}

/** The smallest group a sample of everything barely reached, if any. */
const hardlySeen = (
  spec: ConfidenceReviewSpec,
  state: ReviewState,
  { groups }: Run,
): { run: GroupRun; checked: number } | undefined => {
  if (state.sample === 'each') return undefined
  return groups
    .map((run) => ({ run, checked: drawRandom(spec, run.group).length }))
    .filter(({ checked }) => checked < ENOUGH)
    .toSorted((a, b) => a.checked - b.checked)[0]
}

/** The same confidence in the best group and in this one, where both have some. */
const compare = (
  spec: ConfidenceReviewSpec,
  { groups }: Run,
  worst: GroupRun,
  locale: Locale,
): string | null => {
  const band = bandAt(worst.threshold)
  const best = groups.toSorted(
    (a, b) => b.right / b.checked.length - a.right / a.checked.length,
  )[0]
  const at = (run: GroupRun) =>
    marksOf(run.group).filter((mark) => mark.band === band)
  if (!best || best === worst || at(best).length === 0) return null
  const rightOf = (run: GroupRun) =>
    at(run).filter(({ isRight }) => isRight).length
  return fillText(TEXT.same[locale], {
    from: percent(worst.threshold),
    to: percent(worst.threshold + CONFIDENCE.step - 1),
    a: rightOf(best),
    b: at(best).length,
    best: nameIn(spec, best, locale),
    c: rightOf(worst),
    d: at(worst).length,
    worst: nameIn(spec, worst, locale),
  })
}

/** What the reader is seeing: the first thing that still has to change. */
export const readReview = (
  spec: ConfidenceReviewSpec,
  state: ReviewState,
  run: Run,
  locale: Locale,
): string => {
  const say = KINDS[spec.by]
  const common = {
    hours: hoursText(run.hours, locale),
    budget: spec.hours,
    one: say.one[locale],
    units: say.units[locale],
  }
  const worst = run.groups
    .filter(({ tone }) => tone === 'bad')
    .toSorted((a, b) => b.share - a.share)[0]
  const hidden = hardlySeen(spec, state, run)
  const about = (found: GroupRun) => ({
    ...common,
    worst: nameIn(spec, found, locale),
    passed: formatNumber(found.passed, locale),
    wrong: formatNumber(found.wrong, locale),
  })

  if (state.isUsed) {
    if (worst)
      return [
        fillText(TEXT.usedBadly[locale], about(worst)),
        worst.group.harm?.[locale],
        hidden?.run === worst
          ? fillText(TEXT.unwarned[locale], {
              ...common,
              checked: hidden.checked,
            })
          : null,
      ]
        .filter(Boolean)
        .join(' ')
    if (run.isOver)
      return fillText(TEXT.usedOver[locale], {
        ...common,
        left: formatNumber(
          Math.round((run.hours - spec.hours) * spec.perHour),
          locale,
        ),
      })
    if (hidden)
      return fillText(TEXT.lucky[locale], {
        name: nameIn(spec, hidden.run, locale),
        checked: hidden.checked,
      })
    const sumOf = (pick: (group: GroupRun) => number) =>
      run.groups.reduce((sum, group) => sum + pick(group), 0)
    const wrong = sumOf((group) => group.wrong)
    return fillText(TEXT[wrong > 0 ? 'usedWell' : 'usedClean'][locale], {
      ...common,
      passed: formatNumber(
        sumOf(({ passed }) => passed),
        locale,
      ),
      wrong: formatNumber(wrong, locale),
      total: formatNumber(weeklyTotal(spec), locale),
    })
  }

  if (hidden)
    return fillText(say[run.isOver ? 'fewOver' : 'few'][locale], {
      ...common,
      sample: formatNumber(sampleSize(spec), locale),
      checked: hidden.checked,
      name: nameIn(spec, hidden.run, locale),
    })
  if (worst)
    return [
      fillText(
        TEXT[state.reach === 'all' ? 'hidden' : 'raise'][locale],
        about(worst),
      ),
      state.reach === 'all' ? compare(spec, run, worst, locale) : null,
      run.isOver ? fillText(TEXT.tooFewHours[locale], common) : null,
    ]
      .filter(Boolean)
      .join(' ')
  if (run.isOver) {
    const big = run.groups.toSorted((a, b) => b.hours - a.hours)[0]
    return fillText(
      TEXT[state.reach === 'all' ? 'overAll' : 'overOwn'][locale],
      {
        ...common,
        big: big ? nameIn(spec, big, locale) : '',
        most: inHours(big?.hours ?? 0, locale),
      },
    )
  }
  return fillText(TEXT.ready[locale], common)
}

export const viewGoal = (
  spec: ConfidenceReviewSpec,
  { isDone }: ReviewState,
  locale: Locale,
): { reached: boolean; text: string; hint: string } => {
  const say = KINDS[spec.by]
  return {
    reached: isDone,
    text: isDone
      ? spec.finding[locale]
      : fillText(say.goal[locale], { limit: spec.limit, budget: spec.hours }),
    hint: fillText(TEXT.hint[locale], { one: say.one[locale] }),
  }
}

export const viewNote = ({ by }: ConfidenceReviewSpec, locale: Locale) =>
  fillText(KINDS[by].simulated[locale], { some: PER_GROUP })
