import { formatPercent, formatTime } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { fillText } from '@/lib/i18n/utils'
import {
  BATCH_HOURS,
  BATCH_PLANNER_TEXT,
  PRICE,
} from '@/lib/labs/batch-planner/constants'
import type { BatchPlannerSpec } from '@/lib/labs/batch-planner/schema'
import type {
  PlannerState,
  PriceView,
  TimelineView,
  VerdictView,
} from '@/lib/labs/batch-planner/types'
import {
  batchesAMonth,
  currentCase,
  currentPlan,
  departures,
  hoursOf,
  isDone,
  isLate,
  judge,
  traceTrips,
} from '@/lib/labs/batch-planner/utils'

const SAY = BATCH_PLANNER_TEXT

/** Everything the sentences are about, already in words. */
const tell = (spec: BatchPlannerSpec, state: PlannerState, locale: Locale) => {
  const item = currentCase(spec, state)
  const plan = currentPlan(spec, state)
  const outcome = judge(spec, item, plan)
  const trips = traceTrips(plan, item)
  const inHours = (value: number) => formatTime(value, 'hour', locale)
  return {
    item,
    plan,
    outcome,
    trips,
    inHours,
    words: {
      interval: inHours(plan.interval),
      batch: inHours(BATCH_HOURS),
      total: inHours(outcome.worst),
      deadline: formatTime(item.deadline.value, item.deadline.unit, locale),
      late: trips.filter(isLate).length,
      all: trips.length,
    },
  }
}

export const viewTimeline = (
  spec: BatchPlannerSpec,
  state: PlannerState,
  locale: Locale,
): TimelineView => {
  const { plan, outcome, trips, words } = tell(spec, state, locale)
  const isBatch = plan.way === 'batch'
  return {
    description: fillText(
      SAY[isBatch ? 'describeBatch' : 'describeDirect'][locale],
      words,
    ),
    departures: departures(plan),
    trips,
    title: SAY[isBatch ? 'worst' : 'worstDirect'][locale],
    rest: SAY.rest[locale],
    due: fillText(SAY.due[locale], { time: words.deadline }),
    sum: {
      parts: fillText(SAY[isBatch ? 'sum' : 'sumDirect'][locale], {
        wait: plan.interval,
        batch: BATCH_HOURS,
      }),
      total: fillText(SAY[isBatch ? 'total' : 'totalDirect'][locale], {
        total: outcome.worst,
      }),
      isLate: outcome.tone === 'bad',
    },
  }
}

export const viewVerdict = (
  spec: BatchPlannerSpec,
  state: PlannerState,
  locale: Locale,
): VerdictView => {
  const { item, plan, outcome, inHours, words } = tell(spec, state, locale)
  const { tone, worst, longest } = outcome
  const due = hoursOf(item.deadline)
  if (tone === 'bad')
    return {
      tone,
      headline: SAY.late[locale],
      text:
        longest === null
          ? fillText(SAY.lateNever[locale], words)
          : fillText(SAY.lateFix[locale], { late: inHours(worst - due) }),
    }
  if (tone === 'half')
    return plan.way === 'direct'
      ? {
          tone,
          headline: SAY.tooDear[locale],
          text: fillText(SAY.tooDearWhy[locale], words),
        }
      : {
          tone,
          headline: SAY.tooOften[locale],
          text: fillText(SAY.tooOftenWhy[locale], {
            count: batchesAMonth(plan.interval),
          }),
        }
  const next = spec.intervals.find((hours) => hours > plan.interval)
  const sums =
    plan.way === 'direct'
      ? []
      : [
          fillText(SAY.goodMargin[locale], { total: worst, due }),
          ...(next === undefined
            ? []
            : [fillText(SAY.goodNext[locale], { next })]),
        ]
  return {
    tone,
    headline: SAY.good[locale],
    text: [...sums, item.why[locale]].join(' '),
  }
}

export const viewPrice = (
  spec: BatchPlannerSpec,
  state: PlannerState,
  locale: Locale,
): PriceView => {
  const { way } = currentPlan(spec, state)
  return {
    label: SAY.price[locale],
    rows: (['direct', 'batch'] as const).map((id) => ({
      id,
      name: SAY[id][locale],
      share: PRICE[id],
      isCurrent: id === way,
    })),
  }
}

export const showShare = (share: number): string => formatPercent(share)

export const readPlanner = (
  spec: BatchPlannerSpec,
  state: PlannerState,
  locale: Locale,
): string => {
  const { plan, words } = tell(spec, state, locale)
  return fillText(
    SAY[plan.way === 'batch' ? 'readBatch' : 'readDirect'][locale],
    words,
  )
}

export const viewGoal = (
  spec: BatchPlannerSpec,
  state: PlannerState,
  locale: Locale,
) => {
  const reached = isDone(spec, state)
  return {
    reached,
    text: reached ? spec.finding[locale] : SAY.goal[locale],
    hint: SAY.hint[locale],
  }
}
