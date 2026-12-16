import { formatList, formatNumber, formatPercent } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { fillText } from '@/lib/i18n/utils'
import {
  ALERTS,
  APART,
  BIG_STEP,
  CHECKS,
  DAY_SLOTS,
  DAYS,
  DRIFT_MONITOR_TEXT,
  EVERY,
  FEW_GOOD,
  MAX_RETRAININGS,
  MAX_TOTALS,
  MEMORY,
  MOVED,
  NAME_WEEKS,
  NOISE,
  PLACES,
  REACHED,
  WEEKS,
} from '@/lib/labs/drift-monitor/constants'
import type {
  Change,
  DriftCaptions,
  DriftPicture,
  DriftState,
  DriftTotal,
  Frame,
  PlacedPlace,
  Point,
  Policy,
  Reference,
  Season,
  Week,
  WeekCheck,
} from '@/lib/labs/drift-monitor/types'
import { clamp, round } from '@/lib/labs/numbers'
import type { DriftMonitorSpec } from '@/lib/labs/schema'
import { bell, seeded } from '@/lib/random/utils'

const demandIn = (week: number, change: Change, next: () => number): Week =>
  PLACES.map((base, place) => {
    const share = REACHED.includes(place)
      ? clamp((week - change.week + 1) / change.lasts, 0, 1)
      : 0
    const level = base * (1 - (change.drop / 100) * share)
    return Array.from({ length: DAYS }, () => level * (1 + NOISE * bell(next)))
  })

/** The model is each place's average over the weeks it learned from. */
const learn = (weeks: readonly Week[]): number[] =>
  PLACES.map((_, place) => {
    const days = weeks.flatMap((week) => week[place] ?? [])
    return days.reduce((sum, day) => sum + day, 0) / days.length
  })

/** A forecast is good when it misses by `within` percent or less. */
export const isGoodDay = (
  day: number,
  expected: number,
  within: number,
): boolean => Math.abs(day - expected) <= (within / 100) * day

/** The days for which a forecast is good. */
export const goodRange = (
  expected: number,
  within: number,
): { low: number; high: number } => ({
  low: expected / (1 + within / 100),
  high: expected / (1 - within / 100),
})

const checkWeek = (
  days: Week,
  expected: number[],
  within: number,
): WeekCheck => ({
  days,
  expected,
  good: days.reduce(
    (sum, place, index) =>
      sum +
      place.filter((day) => isGoodDay(day, expected[index] ?? 0, within))
        .length,
    0,
  ),
})

/** The season with one policy. The demand is the same for every policy. */
export const runSeason = (
  change: Change,
  within: number,
  policy: Policy,
): Season => {
  const next = seeded('drift-monitor-7')
  const before = Array.from({ length: 6 }, () => demandIn(0, change, next))
  const weeks = Array.from({ length: WEEKS }, (_, index) =>
    demandIn(index + 1, change, next),
  )
  const history = [...before]
  let model = learn(before)
  const season: Season = {
    good: [],
    retrained: [],
    total: 0,
    weeks: before.slice(-1).map((days) => checkWeek(days, model, within)),
  }
  weeks.forEach((week, index) => {
    const check = checkWeek(week, model, within)
    history.push(week)
    season.weeks.push(check)
    season.good.push(check.good)
    season.total += check.good
    const isDue =
      policy.kind === 'every'
        ? (index + 1) % policy.weeks === 0
        : policy.kind === 'alert' && check.good < policy.level
    // Retraining after the last week would change nothing the reader sees.
    if (isDue && index + 1 < WEEKS) {
      model = learn(history.slice(-MEMORY))
      season.retrained.push(index + 1)
    }
  })
  return season
}

/** Nine tenths of what the best policy within the limit gains over doing nothing. */
export const seasonGoal = (change: Change, within: number): number => {
  const idle = runSeason(change, within, { kind: 'never' }).total
  const levels = Array.from(
    { length: ALERTS.max - ALERTS.min + 1 },
    (_, index) => ALERTS.min + index,
  )
  const best = Math.max(
    ...[
      ...levels.map((level): Policy => ({ kind: 'alert', level })),
      ...EVERY.map((weeks): Policy => ({ kind: 'every', weeks })),
    ]
      .map((policy) => runSeason(change, within, policy))
      .filter(({ retrained }) => retrained.length <= MAX_RETRAININGS)
      .map(({ total }) => total),
  )
  return Math.floor((idle + (best - idle) * 0.9) / 5) * 5
}

export const studyChange = (change: Change, within: number): Reference => ({
  idle: runSeason(change, within, { kind: 'never' }),
  goal: seasonGoal(change, within),
})

export const meetsGoal = (
  { total, retrained }: Season,
  goal: number,
): boolean => total >= goal && retrained.length <= MAX_RETRAININGS

/** The retrainings that came before there was anything new to learn. */
const trainedBefore = ({ retrained }: Season, { week }: Change): number =>
  retrained.filter((trained) => trained < week).length

/** Weeks with few good forecasts after which nobody trained. */
export const missedWeeks = ({ good, retrained }: Season): number =>
  good.filter(
    (count, index) =>
      count < FEW_GOOD && index + 1 < WEEKS && !retrained.includes(index + 1),
  ).length

export const startDrift = (): DriftState => ({
  kind: 'never',
  weeksApart: EVERY[1],
  level: ALERTS.start,
  week: 0,
  played: [],
  met: null,
})

export const policyOf = ({
  kind,
  weeksApart,
  level,
}: Pick<DriftState, 'kind' | 'weeksApart' | 'level'>): Policy => {
  if (kind === 'every') return { kind, weeks: weeksApart }
  return kind === 'alert' ? { kind, level } : { kind }
}

const policyKey = (policy: Policy): string => {
  if (policy.kind === 'every') return `every-${policy.weeks}`
  return policy.kind === 'alert' ? `alert-${policy.level}` : 'never'
}

/** A rule is chosen before the season begins, so choosing one starts it over. */
export const choosePolicy = (
  state: DriftState,
  choice: Partial<Pick<DriftState, 'kind' | 'weeksApart' | 'level'>>,
): DriftState => {
  const next = { ...state, ...choice }
  return policyKey(policyOf(next)) === policyKey(policyOf(state))
    ? state
    : { ...next, week: 0 }
}

/**
 * Reaching the last week adds the policy to the ones seen to the end. The first
 * one that meets the challenge is kept, so the challenge stays met.
 */
export const goToWeek = (
  state: DriftState,
  target: number,
  isEnough: (policy: Policy) => boolean,
): DriftState => {
  const week = clamp(target, 0, WEEKS)
  if (week < WEEKS) return { ...state, week }
  const policy = policyOf(state)
  const others = state.played.filter(
    (item) => policyKey(item) !== policyKey(policy),
  )
  return {
    ...state,
    week,
    played: [...others, policy],
    met: state.met ?? (isEnough(policy) ? policy : null),
  }
}

const holdLevel = (level: number): number =>
  clamp(level, ALERTS.min, ALERTS.max)

/** Where a key takes the alert line. Null for the keys that are the page's. */
export const levelByKey = (level: number, key: string): number | null => {
  switch (key) {
    case 'ArrowUp':
    case 'ArrowRight':
      return holdLevel(level + 1)
    case 'ArrowDown':
    case 'ArrowLeft':
      return holdLevel(level - 1)
    case 'PageUp':
      return holdLevel(level + BIG_STEP)
    case 'PageDown':
      return holdLevel(level - BIG_STEP)
    case 'Home':
      return ALERTS.min
    case 'End':
      return ALERTS.max
    default:
      return null
  }
}

const goodAt = ({ weeks }: Season, week: number): number =>
  weeks[week]?.good ?? 0

export const weekX = ({ plot }: Frame, week: number): number =>
  round(plot.left + week * plot.weekWidth)

export const placeCount = ({ plot }: Frame, count: number): number =>
  round(plot.bottom - (count / CHECKS) * (plot.bottom - plot.top))

/** The alert under a pointer, which can be off the plot. */
export const levelAt = (
  pointerY: number,
  box: Pick<DOMRect, 'top' | 'height'>,
  { height, plot }: Frame,
): number => {
  const y = ((pointerY - box.top) * height) / box.height
  const count = ((plot.bottom - y) / (plot.bottom - plot.top)) * CHECKS
  return holdLevel(Math.round(count))
}

const mix = (from: number, to: number, share: number): number =>
  from + (to - from) * share

const write = (points: readonly Point[]): string =>
  points.map(({ x, y }) => `${x},${y}`).join(' ')

/** The line of a season up to a moment, which can be between two weeks. */
const lineUpTo = ({ weeks }: Season, at: number, frame: Frame): Point[] => {
  const whole = Math.floor(at)
  const points = weeks.slice(0, whole + 1).map(({ good }, week) => ({
    x: weekX(frame, week),
    y: placeCount(frame, good),
  }))
  const last = weeks[whole]
  const following = weeks[whole + 1]
  return last && following && at > whole
    ? [
        ...points,
        {
          x: weekX(frame, at),
          y: placeCount(frame, mix(last.good, following.good, at - whole)),
        },
      ]
    : points
}

/** The band that holds both lines, without the weeks in which idle is ahead. */
const gainBetween = (line: readonly Point[], idle: readonly Point[]): string =>
  write([
    ...line.map(({ x, y }, index) => ({
      x,
      y: Math.min(y, idle[index]?.y ?? y),
    })),
    ...idle.slice(0, line.length).reverse(),
  ])

/**
 * The demand the box has room for, the same for every policy and week. A model
 * trained again expects something between the days it has seen.
 */
const demandRange = (
  { weeks }: Season,
  within: number,
): { low: number; high: number } => {
  const days = weeks.flatMap((week) => week.days.flat())
  const bands = (weeks[0]?.expected ?? []).map(
    (expected) => goodRange(expected, within).high,
  )
  return { low: Math.min(...days), high: Math.max(...days, ...bands) }
}

const placeWeek = (
  season: Season,
  idle: Season,
  within: number,
  at: number,
  frame: Frame,
): PlacedPlace[] => {
  const whole = Math.floor(at)
  const from = season.weeks[whole]
  if (!from) return []
  const to = season.weeks[whole + 1] ?? from
  const shown = at - whole < 0.5 ? from : to
  const { places, band, dots } = frame
  const { low, high } = demandRange(idle, within)
  const inset = dots.radius + 1
  const toY = (demand: number): number =>
    mix(
      places.bottom - inset,
      places.top + inset,
      (demand - low) / (high - low),
    )
  const column = (places.right - places.left) / PLACES.length

  return PLACES.map((_, place) => {
    const middle = places.left + column * (place + 0.5)
    const expected = mix(
      from.expected[place] ?? 0,
      to.expected[place] ?? 0,
      at - whole,
    )
    const range = goodRange(expected, within)
    const top = toY(range.high)
    const sorted = (week: WeekCheck): number[] =>
      [...(week.days[place] ?? [])].sort((a, b) => a - b)
    const ends = sorted(to)
    const checks = sorted(shown)
    return {
      id: place + 1,
      band: {
        x: round(middle - band.width / 2),
        y: round(top),
        width: band.width,
        height: round(toY(range.low) - top),
      },
      days: sorted(from).map((day, rank) => {
        const slot = (DAY_SLOTS[rank] ?? 0) - (DAYS - 1) / 2
        return {
          // Every other column is the mirror image, or they would all look alike.
          x: round(middle + slot * dots.gap * (place % 2 === 0 ? 1 : -1)),
          y: round(toY(mix(day, ends[rank] ?? day, at - whole))),
          isGood: isGoodDay(
            checks[rank] ?? day,
            shown.expected[place] ?? 0,
            within,
          ),
        }
      }),
    }
  })
}

type Moment = {
  spec: Pick<DriftMonitorSpec, 'change' | 'within'>
  policy: Policy
  season: Season
  idle: Season
  /** The weeks drawn, with a fraction on the way from one to the next. */
  at: number
  /** The season with no retraining was seen to the end. */
  knowsIdle: boolean
}

/** Whether the two lines have been far enough apart to tell one from the other. */
const haveParted = (season: Season, idle: Season, at: number): boolean =>
  season.weeks
    .slice(0, Math.floor(at) + 1)
    .some(({ good }, week) => Math.abs(good - goodAt(idle, week)) >= APART)

/** Places everything in one layout of the drawing. */
export const drawDrift = (
  { spec: { change, within }, policy, season, idle, at, knowsIdle }: Moment,
  frame: Frame,
): DriftPicture => {
  const week = Math.round(at)
  const line = lineUpTo(season, at, frame)
  const idleLine = lineUpTo(idle, knowsIdle ? WEEKS : at, frame)
  const start = weekX(frame, change.week - 0.5)
  const end = weekX(frame, change.week + change.lasts - 0.5)
  const tabX = weekX(frame, at)
  const isOther = policy.kind !== 'never'
  return {
    frame,
    week,
    line: write(line),
    tip: line.at(-1) ?? { x: 0, y: 0 },
    idleLine: isOther ? write(idleLine) : null,
    idleName:
      isOther && (knowsIdle || haveParted(season, idle, at))
        ? {
            x: (idleLine.at(-1)?.x ?? 0) - 5,
            // Under its lowest week of the last ones, above the flags.
            y: Math.max(...idleLine.slice(-NAME_WEEKS).map(({ y }) => y)) + 15,
          }
        : null,
    gain: isOther ? gainBetween(line, lineUpTo(idle, at, frame)) : null,
    change: {
      x: start,
      width: round(end - start),
      labelX: round((start + end) / 2),
    },
    alert:
      policy.kind === 'alert'
        ? { y: placeCount(frame, policy.level), level: policy.level }
        : null,
    flags: season.retrained
      .filter((trained) => policy.kind === 'every' || trained <= week)
      .map((trained) => ({
        week: trained,
        x: weekX(frame, trained + 0.5),
        isPlanned: trained > week,
      })),
    ticks: Array.from(
      { length: WEEKS / frame.ticks.every },
      (_, index) => (index + 1) * frame.ticks.every,
    )
      .map((tick) => ({ week: tick, x: weekX(frame, tick) }))
      // The tab that opens a week would cover its neighbors.
      .filter(({ x }) => Math.abs(x - tabX) > frame.tab.width / 2 + 10),
    tabX,
    places: placeWeek(season, idle, within, at, frame),
  }
}

/** The outline of the tab, open at the bottom, around x = 0. */
export const tabPath = ({ tab, box }: Frame): string => {
  const half = tab.width / 2
  const corner = 6
  const side = box.top + 1 - tab.top - corner
  return `M${-half} ${box.top + 1}v${-side}q0 ${-corner} ${corner} ${-corner}h${
    tab.width - 2 * corner
  }q${corner} 0 ${corner} ${corner}v${side}`
}

export const totalUpTo = ({ good }: Season, week: number): number =>
  good.slice(0, week).reduce((sum, count) => sum + count, 0)

const listWeeks = (weeks: readonly number[], locale: Locale): string =>
  formatList(weeks.map(String), locale)

const countRetrainings = (n: number, locale: Locale): string =>
  n === 1
    ? DRIFT_MONITOR_TEXT.retrainedOne[locale]
    : fillText(DRIFT_MONITOR_TEXT.retrainedMany[locale], { n })

export const describeModel = (
  { forecast, within }: Pick<DriftMonitorSpec, 'forecast' | 'within'>,
  locale: Locale,
): string =>
  fillText(DRIFT_MONITOR_TEXT.about[locale], {
    forecast: forecast[locale],
    within: formatPercent(within / 100),
  })

/** The words inside the drawing. */
export const captionDrift = (
  season: Season,
  week: number,
  { label }: Pick<DriftMonitorSpec['change'], 'label'>,
  locale: Locale,
): DriftCaptions => ({
  title: DRIFT_MONITOR_TEXT.chart[locale],
  total: fillText(DRIFT_MONITOR_TEXT.totalSoFar[locale], {
    total: formatNumber(totalUpTo(season, week), locale),
  }),
  change: label[locale],
  idle: DRIFT_MONITOR_TEXT.never[locale],
  alert: DRIFT_MONITOR_TEXT.alert[locale],
  week: fillText(
    DRIFT_MONITOR_TEXT[week === 0 ? 'boxStart' : 'boxWeek'][locale],
    { week, good: goodAt(season, week) },
  ),
  demand: DRIFT_MONITOR_TEXT.demand[locale],
})

const readStart = (policy: Policy, season: Season, locale: Locale): string => {
  if (policy.kind === 'alert') return DRIFT_MONITOR_TEXT.readStartAlert[locale]
  if (policy.kind === 'every')
    return fillText(
      DRIFT_MONITOR_TEXT[
        season.retrained.length === 1 ? 'readStartOnce' : 'readStartEvery'
      ][locale],
      { weeks: listWeeks(season.retrained, locale) },
    )
  return fillText(DRIFT_MONITOR_TEXT.readStart[locale], {
    good: goodAt(season, 0),
  })
}

/** Why a week after the change has few good forecasts and nobody trains. */
const readNobodyTrains = (
  policy: Policy,
  season: Season,
  week: number,
  locale: Locale,
): string => {
  if (policy.kind === 'never') return DRIFT_MONITOR_TEXT.readFalling[locale]
  if (policy.kind === 'alert')
    return fillText(DRIFT_MONITOR_TEXT.readNoAlarm[locale], {
      level: policy.level,
    })
  const next = season.retrained.find((trained) => trained > week)
  return next === undefined
    ? DRIFT_MONITOR_TEXT.readNoDates[locale]
    : fillText(DRIFT_MONITOR_TEXT.readWaiting[locale], { next })
}

/** How far the bands of the places the change reaches fell, as a share. */
export const bandsFell = (season: Season, week: number): number => {
  const now = season.weeks[week]?.expected ?? []
  const before = season.weeks[week - 1]?.expected ?? []
  const sumOf = (expected: readonly number[]) =>
    REACHED.reduce((sum, place) => sum + (expected[place] ?? 0), 0)
  return 1 - sumOf(now) / sumOf(before)
}

/** What the retraining after the week before did for this one. */
const readTraining = (
  change: Change,
  season: Season,
  week: number,
): keyof typeof DRIFT_MONITOR_TEXT => {
  const isGood = goodAt(season, week) >= FEW_GOOD
  if (week <= change.week) return 'readTrainedEarly'
  if (!isGood && week - MEMORY < change.week + change.lasts - 1)
    return 'readBehind'
  if (bandsFell(season, week) < MOVED) return 'readTrained'
  return isGood ? 'readCaughtUp' : 'readRetrained'
}

const readWeek = (
  change: Change,
  policy: Policy,
  season: Season,
  week: number,
  locale: Locale,
): string => {
  const good = goodAt(season, week)
  const isDue = season.retrained.includes(week)
  const isFresh = season.retrained.includes(week - 1)
  const hasLearned = season.retrained.some(
    (trained) => trained >= change.week && trained < week,
  )
  const explain = (): string[] => {
    const due =
      DRIFT_MONITOR_TEXT[policy.kind === 'alert' ? 'readAlarm' : 'readDate'][
        locale
      ]
    if (isFresh)
      return [
        DRIFT_MONITOR_TEXT[readTraining(change, season, week)][locale],
        ...(isDue ? [due] : []),
      ]
    if (isDue) return [due]
    if (week < change.week) return [DRIFT_MONITOR_TEXT.readSame[locale]]
    if (good < FEW_GOOD) return [readNobodyTrains(policy, season, week, locale)]
    return [
      DRIFT_MONITOR_TEXT[hasLearned ? 'readRecovered' : 'readEarly'][locale],
    ]
  }
  return [
    fillText(DRIFT_MONITOR_TEXT.readWeek[locale], { week, good }),
    ...explain(),
  ].join(' ')
}

const readEnd = (
  change: Change,
  policy: Policy,
  season: Season,
  { idle, goal }: Reference,
  locale: Locale,
): string => {
  const total = formatNumber(season.total, locale)
  if (policy.kind === 'never')
    return fillText(DRIFT_MONITOR_TEXT.readEndNever[locale], {
      total,
      week: change.week,
    })
  const result = fillText(DRIFT_MONITOR_TEXT.readEnd[locale], {
    total,
    retrainings: countRetrainings(season.retrained.length, locale),
    idle: formatNumber(idle.total, locale),
  })
  if (meetsGoal(season, goal)) return result
  if (season.retrained.length > MAX_RETRAININGS)
    return `${result} ${fillText(DRIFT_MONITOR_TEXT.readEndMany[locale], {
      early: trainedBefore(season, change),
    })}`
  const weeks = missedWeeks(season)
  if (weeks === 0) return result
  const why = policy.kind === 'every' ? 'readEndNotDue' : 'readEndQuiet'
  return `${result} ${fillText(DRIFT_MONITOR_TEXT[why][locale], { weeks })}`
}

/** What the reader is seeing, for every moment at rest. */
export const readDrift = (
  change: Change,
  policy: Policy,
  season: Season,
  reference: Reference,
  week: number,
  locale: Locale,
): string => {
  if (week === 0) return readStart(policy, season, locale)
  return week === WEEKS
    ? readEnd(change, policy, season, reference, locale)
    : readWeek(change, policy, season, week, locale)
}

/** The drawing in words: what is on it now, without what comes next. */
export const describeDrift = (
  { change, within }: Pick<DriftMonitorSpec, 'change' | 'within'>,
  policy: Policy,
  season: Season,
  week: number,
  locale: Locale,
): string => {
  const text = DRIFT_MONITOR_TEXT
  const flags = season.retrained.filter((trained) => trained <= week)
  const planned =
    policy.kind === 'every'
      ? season.retrained.filter((trained) => trained > week)
      : []
  const check = season.weeks[week]
  const missed = (check?.days ?? []).flatMap((days, place) => {
    const expected = check?.expected[place] ?? 0
    return days
      .filter((day) => !isGoodDay(day, expected, within))
      .map((day) => (day < expected ? 'below' : 'above'))
  })
  return [
    fillText(text.picture[locale], {
      label: change.label[locale],
      from: change.week,
      to: change.week + change.lasts - 1,
    }),
    week === 0
      ? text.pictureEmpty[locale]
      : fillText(text.pictureLine[locale], {
          week,
          values: season.good.slice(0, week).join(', '),
        }),
    ...(policy.kind === 'alert'
      ? [fillText(text.pictureAlert[locale], { level: policy.level })]
      : []),
    ...(flags.length > 0
      ? [
          fillText(text.pictureFlags[locale], {
            weeks: listWeeks(flags, locale),
          }),
        ]
      : []),
    ...(planned.length > 0
      ? [
          fillText(text.picturePlanned[locale], {
            weeks: listWeeks(planned, locale),
          }),
        ]
      : []),
    fillText(text.pictureBox[locale], { good: check?.good ?? 0 }),
    fillText(text.picturePlaces[locale], {
      below: missed.filter((side) => side === 'below').length,
      above: missed.filter((side) => side === 'above').length,
    }),
  ].join(' ')
}

const nameOf = (policy: Policy, locale: Locale): string => {
  if (policy.kind === 'every')
    return fillText(DRIFT_MONITOR_TEXT.rowEvery[locale], {
      weeks: policy.weeks,
    })
  return policy.kind === 'alert'
    ? fillText(DRIFT_MONITOR_TEXT.rowAlert[locale], { level: policy.level })
    : DRIFT_MONITOR_TEXT.never[locale]
}

/**
 * The seasons seen to the end: doing nothing first, then the latest ones. The
 * one that met the challenge always stays, because its text speaks of it.
 */
export const listTotals = (
  { change, within }: Pick<DriftMonitorSpec, 'change' | 'within'>,
  { played, met }: Pick<DriftState, 'played' | 'met'>,
  goal: number,
  locale: Locale,
): DriftTotal[] => {
  const idle = played.filter(({ kind }) => kind === 'never')
  const others = played.filter(({ kind }) => kind !== 'never')
  const isMet = (policy: Policy): boolean =>
    met !== null && policyKey(policy) === policyKey(met)
  const room = MAX_TOTALS - idle.length - others.filter(isMet).length
  const latest = others.filter((policy) => !isMet(policy)).slice(-room)
  const shown = others.filter(
    (policy) => isMet(policy) || latest.includes(policy),
  )
  return [...idle, ...shown].map((policy) => {
    const season = runSeason(change, within, policy)
    return {
      id: policyKey(policy),
      label: nameOf(policy, locale),
      retrainings: String(season.retrained.length),
      total: formatNumber(season.total, locale),
      meetsGoal: meetsGoal(season, goal),
    }
  })
}

/** The challenge or, once a season meets it, why that one does. */
export const describeGoal = (
  { change, within }: Pick<DriftMonitorSpec, 'change' | 'within'>,
  met: Policy | null,
  goal: number,
  locale: Locale,
): string => {
  if (!met)
    return fillText(DRIFT_MONITOR_TEXT.goal[locale], {
      goal: formatNumber(goal, locale),
    })
  const season = runSeason(change, within, met)
  const why =
    met.kind === 'every'
      ? 'goalEvery'
      : trainedBefore(season, change) === 0
        ? 'goalAlert'
        : 'goalAlertEarly'
  return fillText(DRIFT_MONITOR_TEXT[why][locale], {
    total: formatNumber(season.total, locale),
    retrainings: countRetrainings(season.retrained.length, locale),
  })
}
