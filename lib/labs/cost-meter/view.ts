import {
  formatList,
  formatMoney,
  formatNumber,
  formatTime,
  quote,
} from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { fillText } from '@/lib/i18n/utils'
import { COST_METER_TEXT as TEXT } from '@/lib/labs/cost-meter/constants'
import { lineOf, reignsOf } from '@/lib/labs/cost-meter/chart'
import type {
  Comparison,
  MeterState,
  Offer,
  OrderRow,
  PartId,
  PartText,
  Reign,
  Way,
} from '@/lib/labs/cost-meter/types'
import {
  compareWays,
  poseOf,
  requestAt,
  startMeter,
} from '@/lib/labs/cost-meter/utils'
import type { CostMeterSpec } from '@/lib/labs/schema'

/** Adding prices leaves 507.49999 for 507.50, which would round down. */
const toCents = (cost: number): number => Math.round(cost * 100 + 1e-6) / 100

/** Cents only where they make a difference: 73.50, and 1,050. */
export const formatCost = (cost: number, locale: Locale): string =>
  formatMoney(toCents(cost), locale, cost < 100 ? 2 : 0)

/** The same amount without its unit, for an axis that already says it. */
export const formatAmount = (cost: number, locale: Locale): string => {
  const cents = toCents(cost)
  return formatNumber(cents, locale, cost >= 100 || cents % 1 === 0 ? 0 : 2)
}

/** A request costs less than a cent, so it shows every figure it has. */
const formatRequest = (cost: number, locale: Locale): string =>
  formatMoney(cost, locale, 5)

const joinNames = (ways: readonly Way[], locale: Locale): string =>
  formatList(
    ways.map(({ name }) => quote(name[locale], locale)),
    locale,
  )

const sentences = (...parts: (string | null)[]): string =>
  parts.filter((part) => part !== null).join(' ')

export const describeParts = (
  spec: CostMeterSpec,
  state: MeterState,
  locale: Locale,
): { total: string; parts: PartText[]; description: string } => {
  const pose = poseOf(spec, state)
  const cost = requestAt(spec, pose)
  const ids: PartId[] = ['repeated', 'fresh', 'answer']
  const parts = ids.map((id) => {
    const money = formatRequest(cost[id], locale)
    return {
      id,
      name: TEXT[id][locale],
      tokens: fillText(TEXT.tokens[locale], {
        n: formatNumber(pose[id], locale),
      }),
      money,
      amount: money.split(' ')[0] ?? money,
    }
  })
  const total = formatRequest(cost.total, locale)
  return {
    total,
    parts,
    description: fillText(TEXT.requestPicture[locale], {
      total,
      parts: parts.map((part) => fillText(TEXT.part[locale], part)).join('; '),
    }),
  }
}

/** From the most expensive to the cheapest, as the lines are in the chart. */
export const listOrder = (
  { offers, late, cheapest, request }: Comparison,
  locale: Locale,
): OrderRow[] => {
  const ids = new Set(cheapest.map(({ id }) => id))
  const isCacheAtWork = request.now < request.full
  const rankOf = (id: string) =>
    ids.has(id) ? TEXT[ids.size > 1 ? 'tie' : 'cheapest'][locale] : null
  const tagOf = ({ id, isLate, isDelayed }: Way) => {
    const tag = isLate ? TEXT.late[locale] : rankOf(id)
    if (!isDelayed || !isCacheAtWork) return tag
    const ended = tag && !tag.endsWith('.') ? `${tag}.` : tag
    return sentences(ended, TEXT.noCache[locale])
  }
  return [...offers.toReversed(), ...late].map(({ way, cost }) => ({
    id: way.id,
    letter: way.letter,
    dash: way.dash,
    name: way.name[locale],
    note: way.note[locale],
    cost: formatCost(cost, locale),
    tag: tagOf(way),
    isCheapest: ids.has(way.id),
    isLate: way.isLate,
  }))
}

const reignsIn = (
  { volume }: CostMeterSpec,
  { months }: MeterState,
  { offers, request }: Comparison,
): Reign[] =>
  reignsOf(
    offers.map(({ way }) => lineOf(way, months, request)),
    volume.max,
  )

/** The first place of the slider at a crossing, or "about" the next one. */
const formatPlace = (
  requests: number,
  { volume: { step } }: CostMeterSpec,
  locale: Locale,
): string => {
  const place = Math.ceil(requests / step - 1e-6) * step
  const n = formatNumber(place, locale)
  return place - requests < 0.5 ? n : fillText(TEXT.about[locale], { n })
}

const describeReigns = (
  spec: CostMeterSpec,
  state: MeterState,
  comparison: Comparison,
  locale: Locale,
): string => {
  const names = new Map(
    comparison.offers.map(({ way }) => [way.id, way.name[locale]] as const),
  )
  const reigns = reignsIn(spec, state, comparison)
  return reigns
    .map(({ id, to }, at) => {
      const isLast = at === reigns.length - 1
      const text = isLast
        ? TEXT[at === 0 ? 'onlyReign' : 'lastReign']
        : TEXT[at === 0 ? 'firstReign' : 'nextReign']
      return fillText(text[locale], {
        plan: names.get(id) ?? '',
        n: formatPlace(to, spec, locale),
      })
    })
    .join(', ')
}

const listOffers = (offers: readonly Offer[], locale: Locale): string =>
  offers
    .map(({ way, cost }) => `${way.name[locale]}, ${formatCost(cost, locale)}`)
    .join('; ')

export const describeChart = (
  spec: CostMeterSpec,
  state: MeterState,
  comparison: Comparison,
  locale: Locale,
): string =>
  sentences(
    fillText(TEXT.picture[locale], {
      n: formatNumber(comparison.requests, locale),
      order: listOffers(comparison.offers, locale),
      reigns: describeReigns(spec, state, comparison, locale),
    }),
    comparison.late.length > 0
      ? fillText(TEXT.pictureLate[locale], {
          order: listOffers(comparison.late, locale),
        })
      : null,
  )

export const nameCosts = (
  { months }: CostMeterSpec,
  state: MeterState,
  locale: Locale,
): string =>
  months
    ? fillText(TEXT.costInMonths[locale], {
        months: formatTime(state.months, 'month', locale),
      })
    : TEXT.costAMonth[locale]

/** The cheapest plan at the reader's volume, or the ones that tie there. */
const readFirst = (
  spec: CostMeterSpec,
  state: MeterState,
  comparison: Comparison,
  locale: Locale,
): string | null => {
  const { offers, cheapest, requests } = comparison
  const last = cheapest.at(-1)
  if (!last) return null
  const values = {
    plan: last.name[locale],
    cost: formatCost(offers[0]?.cost ?? 0, locale),
  }
  if (cheapest.length === 1)
    return fillText(TEXT[spec.months ? 'readMonths' : 'readCheapest'][locale], {
      ...values,
      months: formatTime(state.months, 'month', locale),
      n: formatNumber(requests, locale),
    })
  const next = reignsIn(spec, state, comparison).find(
    ({ from }) => Math.abs(from - requests) < 1,
  )
  const isLast = next === undefined || next.to === spec.volume.max
  return fillText(TEXT[isLast ? 'readTie' : 'readTieUntil'][locale], {
    ...values,
    plans: joinNames(cheapest, locale),
    to: formatPlace(next?.to ?? requests, spec, locale),
  })
}

/** Nothing comes next in a tie: the reading has already named both plans. */
const readNext = (
  { offers: [, second], cheapest }: Comparison,
  locale: Locale,
): string | null =>
  second && cheapest.length === 1
    ? fillText(TEXT.readNext[locale], {
        plan: second.way.name[locale],
        cost: formatCost(second.cost, locale),
      })
    : null

const readAnswer = (
  { offers, goal, win, isGoalCheapest, requests }: Comparison,
  locale: Locale,
): string =>
  fillText(
    TEXT[
      win === undefined
        ? 'readNever'
        : isGoalCheapest
          ? 'readTooLate'
          : 'readTooEarly'
    ][locale],
    {
      n: formatNumber(requests, locale),
      goal: goal.name[locale],
      plan: offers[0]?.way.name[locale] ?? '',
    },
  )

/** What the switch did to the crossing, and to the winner at this volume. */
const readCrossing = (
  spec: CostMeterSpec,
  state: MeterState,
  comparison: Comparison,
  locale: Locale,
): string | null => {
  const { win, offers, cheapest } = comparison
  const { isCached } = state
  const before = compareWays(spec, { ...state, isCached: !isCached })
  const [first] = offers
  if (first && first.way.id !== before.offers[0]?.way.id)
    return cheapest.length > 1
      ? readFirst(spec, state, comparison, locale)
      : fillText(
          TEXT[isCached ? 'readCrossingPassed' : 'readCrossingBackPast'][
            locale
          ],
          {
            plan: first.way.name[locale],
            cost: formatCost(first.cost, locale),
          },
        )
  const uncached = isCached ? before.win : win
  const cached = isCached ? win : before.win
  if (uncached === undefined || uncached === cached) return null
  if (!isCached) return TEXT.readCrossingBack[locale]
  return TEXT[cached === undefined ? 'readCrossingGone' : 'readCrossingMoved'][
    locale
  ]
}

const readCache = (
  spec: CostMeterSpec,
  state: MeterState,
  comparison: Comparison,
  locale: Locale,
): string => {
  const { job, request } = comparison
  const from = formatRequest(request.full, locale)
  const to = formatRequest(request.now, locale)
  if (!job.repeated) return fillText(TEXT.readNothingCached[locale], { from })
  return sentences(
    fillText(TEXT[state.isCached ? 'readCached' : 'readUncached'][locale], {
      from,
      to,
    }),
    readCrossing(spec, state, comparison, locale),
  )
}

/** One or two sentences about what the reader has just changed. */
export const readMeter = (
  spec: CostMeterSpec,
  state: MeterState,
  comparison: Comparison,
  locale: Locale,
): string => {
  const { offers, late, request } = comparison
  if (state.isWrong) return readAnswer(comparison, locale)
  if (state.moved === 'cache') return readCache(spec, state, comparison, locale)
  const first = readFirst(spec, state, comparison, locale)
  if (state.moved === 'length')
    return sentences(
      fillText(TEXT.readLength[locale], {
        request: formatRequest(request.now, locale),
      }),
      first,
    )
  if (state.moved === 'months' && spec.plans.some(({ setup }) => setup))
    return sentences(first, TEXT.readSpread[locale])
  const cheaper = late.find(({ cost }) => cost < (offers[0]?.cost ?? 0))
  return sentences(
    first,
    readNext(comparison, locale),
    state.moved === 'job' && cheaper
      ? fillText(TEXT.readLate[locale], { plan: cheaper.way.name[locale] })
      : null,
  )
}

/**
 * The finding of the settings belongs to the controls as the lab opens. With
 * any others, a challenge already met says where the crossing is now.
 */
export const describeGoal = (
  spec: CostMeterSpec,
  state: MeterState,
  { win, goal, request, job }: Comparison,
  locale: Locale,
): string => {
  const values = {
    goal: goal.name[locale],
    n: formatNumber(win ?? 0, locale),
  }
  if (!state.isFound) return fillText(TEXT.goal[locale], values)
  const start = compareWays(spec, startMeter(spec))
  const isAsOpened =
    Math.abs(start.request.now - request.now) < 1e-12 &&
    state.months === (spec.months?.start ?? 1) &&
    job.isLive === start.job.isLive
  if (isAsOpened) return spec.finding[locale]
  return fillText(
    TEXT[win === undefined ? 'goalNowhere' : 'goalElsewhere'][locale],
    values,
  )
}

export const describeSimulated = (
  { tokens, plans }: CostMeterSpec,
  locale: Locale,
): string =>
  sentences(
    TEXT.simulated[locale],
    tokens ? TEXT.simulatedTokens[locale] : null,
    plans.some(({ setup }) => setup) ? TEXT.simulatedSetup[locale] : null,
  )
