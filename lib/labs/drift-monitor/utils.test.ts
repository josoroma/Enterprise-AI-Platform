import { describe, expect, it } from 'vitest'

import { LOCALES } from '@/lib/i18n/constants'
import { fillText } from '@/lib/i18n/utils'
import {
  ALERTS,
  CHECKS,
  DRIFT_MONITOR_TEXT,
  EVERY,
  FEW_GOOD,
  FRAMES,
  MAX_RETRAININGS,
  MAX_TOTALS,
  MOVED,
  PLACES,
  WEEK_SECONDS,
  WEEKS,
} from '@/lib/labs/drift-monitor/constants'
import type {
  DriftState,
  Frame,
  Policy,
  Season,
} from '@/lib/labs/drift-monitor/types'
import {
  bandsFell,
  captionDrift,
  choosePolicy,
  describeDrift,
  describeGoal,
  describeModel,
  drawDrift,
  goodRange,
  goToWeek,
  isGoodDay,
  levelAt,
  levelByKey,
  listTotals,
  meetsGoal,
  missedWeeks,
  placeCount,
  policyOf,
  readDrift,
  runSeason,
  seasonGoal,
  startDrift,
  studyChange,
  totalUpTo,
  weekX,
} from '@/lib/labs/drift-monitor/utils'
import { labSample } from '@/lib/testing/lab-sample'

const spec = labSample('drift-monitor', 'ml-lifecycle')
const { change, within } = spec
const seasons = new Map<string, Season>()
/** The lesson's season with a policy, worked out once. */
const season = (policy: Policy): Season => {
  const id = JSON.stringify(policy)
  const known = seasons.get(id) ?? runSeason(change, within, policy)
  seasons.set(id, known)
  return known
}
const levels = Array.from(
  { length: ALERTS.max - ALERTS.min + 1 },
  (_, index) => ALERTS.min + index,
)
const never: Policy = { kind: 'never' }
const every = (weeks: number): Policy => ({ kind: 'every', weeks })
const alert = (level: number): Policy => ({ kind: 'alert', level })
const policies = [never, ...EVERY.map(every), ...levels.map(alert)]
const corners = [12, 16, 20].flatMap((margin) =>
  [8, 10, 12].flatMap((week) =>
    [4, 6, 8].flatMap((lasts) =>
      [35, 45, 55].map((drop) => ({ margin, week, lasts, drop })),
    ),
  ),
)

describe('the season of the lesson', () => {
  it.each<[string, Policy, number, number]>([
    ['never training again', { kind: 'never' }, 624, 0],
    ['every 8 weeks', { kind: 'every', weeks: 8 }, 771, 2],
    ['every 4 weeks', { kind: 'every', weeks: 4 }, 785, 5],
    ['an alert at 20', { kind: 'alert', level: 20 }, 706, 3],
    ['an alert at 28', { kind: 'alert', level: 28 }, 798, 4],
    ['an alert at 30', { kind: 'alert', level: 30 }, 803, 5],
    ['an alert at 33', { kind: 'alert', level: 33 }, 814, 6],
    ['an alert at 36', { kind: 'alert', level: 36 }, 816, 10],
  ])('with %s', (_, policy, total, trained) => {
    expect(season(policy).total).toBe(total)
    expect(season(policy).retrained).toHaveLength(trained)
  })

  it('notes the week whose forecasts led to each retraining', () => {
    expect(season({ kind: 'every', weeks: 8 }).retrained).toEqual([8, 16])
    const alert = season({ kind: 'alert', level: 28 })
    expect(alert.retrained).toEqual([11, 12, 14, 15])
    expect(alert.retrained.map((week) => alert.good[week - 1]).join(', ')).toBe(
      '27, 26, 17, 21',
    )
  })

  it('has a goal no calendar reaches and some alert does', () => {
    const goal = seasonGoal(change, within)
    expect(goal).toBe(795)
    const isMet = (policy: Policy) => {
      const { total, retrained } = season(policy)
      return total >= goal && retrained.length <= MAX_RETRAININGS
    }
    expect(EVERY.some((weeks) => isMet({ kind: 'every', weeks }))).toBe(false)
    expect(levels.filter((level) => isMet({ kind: 'alert', level }))).toContain(
      28,
    )
  })

  it('counts every week and never trains after the last one', () => {
    for (const policy of levels.map((level): Policy => ({
      kind: 'alert',
      level,
    }))) {
      const { good, retrained } = season(policy)
      expect(good).toHaveLength(WEEKS)
      expect(Math.max(...good)).toBeLessThanOrEqual(CHECKS)
      expect(Math.max(0, ...retrained)).toBeLessThan(WEEKS)
    }
  })
})

describe('the goal of any settings the schema takes', () => {
  const goals = new Map<string, number>()
  /** Working a goal out plays 22 seasons, so each one is kept. */
  const goalOf = ({ margin, ...moved }: (typeof corners)[number]): number => {
    const id = JSON.stringify({ margin, ...moved })
    const goal = goals.get(id) ?? seasonGoal(moved, margin)
    goals.set(id, goal)
    return goal
  }

  it.each(corners)(
    'is above doing nothing and can be reached: %o',
    ({ margin, ...moved }) => {
      const goal = goalOf({ margin, ...moved })
      const idle = runSeason(moved, margin, { kind: 'never' }).total
      const reached = levels.some((level) => {
        const { total, retrained } = runSeason(moved, margin, {
          kind: 'alert',
          level,
        })
        return total >= goal && retrained.length <= MAX_RETRAININGS
      })
      expect(goal - idle).toBeGreaterThanOrEqual(74)
      expect(reached).toBe(true)
    },
  )

  it('is reached by a calendar in a few of them, so the text has words for it', () => {
    const lucky = corners.filter(({ margin, ...moved }) => {
      const goal = goalOf({ margin, ...moved })
      return EVERY.some((weeks) =>
        meetsGoal(runSeason(moved, margin, every(weeks)), goal),
      )
    })
    expect(lucky).toHaveLength(17)
  })
})

describe('the forecasts of a week', () => {
  it('adds the week the model learned from last', () => {
    for (const policy of policies) {
      const { weeks, good } = season(policy)
      expect(weeks).toHaveLength(WEEKS + 1)
      expect(weeks.slice(1).map((week) => week.good)).toEqual(good)
      expect(weeks[0]?.good).toBe(35)
    }
  })

  it('is the same demand whatever the reader chooses', () => {
    const { weeks } = season(never)
    for (const policy of policies)
      expect(season(policy).weeks.map(({ days }) => days)).toEqual(
        weeks.map(({ days }) => days),
      )
  })

  it('calls a day good exactly when it falls in the band', () => {
    for (const { expected, days } of season(alert(28)).weeks)
      days.forEach((place, index) => {
        const model = expected[index] ?? 0
        const { low, high } = goodRange(model, within)
        for (const day of place)
          expect(isGoodDay(day, model, within)).toBe(day >= low && day <= high)
      })
  })

  it('changes what the model expects the week after a retraining', () => {
    const { weeks, retrained } = season(alert(28))
    for (let week = 1; week <= WEEKS; week += 1) {
      const isNew = weeks[week]?.expected !== weeks[week - 1]?.expected
      expect(isNew, `week ${week}`).toBe(retrained.includes(week - 1))
    }
  })

  it('never recovers on its own, as the reading says', () => {
    for (const { margin, ...moved } of corners) {
      const { good } = runSeason(moved, margin, never)
      const mean = (counts: number[]) =>
        counts.reduce((sum, count) => sum + count, 0) / counts.length
      const before = mean(good.slice(0, moved.week - 1))
      const after = good.slice(moved.week + moved.lasts - 1)
      expect(Math.max(...after)).toBeLessThan(before - 5)
    }
  })
})

describe('what the reader chooses', () => {
  const start = startDrift()
  const isEnough = (policy: Policy) => meetsGoal(season(policy), 795)

  it('starts before the season, with no retraining', () => {
    expect(policyOf(start)).toEqual(never)
    expect(start).toMatchObject({ week: 0, played: [], met: null })
  })

  it('starts the season over with every new rule', () => {
    const halfway = goToWeek(start, 12, isEnough)
    expect(halfway.week).toBe(12)
    const next = choosePolicy(halfway, { kind: 'alert' })
    expect(next.week).toBe(0)
    expect(policyOf(next)).toEqual(alert(ALERTS.start))
  })

  it('changes nothing when the rule is the same', () => {
    const halfway = goToWeek(start, 12, isEnough)
    expect(choosePolicy(halfway, { kind: 'never' })).toBe(halfway)
    // A level counts only while the alert is the rule.
    const quiet = choosePolicy(halfway, { level: 30 })
    expect(quiet).toBe(halfway)
  })

  it('remembers the level and the calendar it had', () => {
    const chosen = choosePolicy(choosePolicy(start, { kind: 'alert' }), {
      level: 31,
    })
    const away = choosePolicy(chosen, { kind: 'every', weeksApart: 4 })
    expect(policyOf(away)).toEqual(every(4))
    expect(policyOf(choosePolicy(away, { kind: 'alert' }))).toEqual(alert(31))
  })

  it('stays inside the season', () => {
    expect(goToWeek(start, -3, isEnough).week).toBe(0)
    expect(goToWeek(start, 99, isEnough).week).toBe(WEEKS)
  })

  it('keeps each rule seen to the end once, the latest one last', () => {
    const play = (state: DriftState, choice: Partial<DriftState>) =>
      goToWeek(choosePolicy(state, choice), WEEKS, isEnough)
    expect(goToWeek(start, WEEKS - 1, isEnough).played).toEqual([])
    const first = play(start, {})
    const second = play(first, { kind: 'every' })
    const third = play(second, { kind: 'never' })
    expect(third.played).toEqual([every(8), never])
  })

  it('meets the challenge at the end of a season, and keeps it met', () => {
    const chosen = choosePolicy(choosePolicy(start, { kind: 'alert' }), {
      level: 28,
    })
    expect(chosen.met).toBeNull()
    expect(goToWeek(chosen, WEEKS - 1, isEnough).met).toBeNull()
    const met = goToWeek(chosen, WEEKS, isEnough)
    expect(met.met).toEqual(alert(28))
    const later = goToWeek(choosePolicy(met, { level: 33 }), WEEKS, isEnough)
    expect(later.met).toEqual(alert(28))
  })

  it('does not count a season with more than six retrainings', () => {
    expect(isEnough(alert(33))).toBe(true)
    expect(isEnough(alert(34))).toBe(false)
    expect(policies.filter(isEnough)).toEqual(
      [28, 29, 30, 31, 32, 33].map(alert),
    )
  })

  it('moves the alert with the keys of a slider, and leaves the rest', () => {
    expect(
      ['ArrowUp', 'ArrowRight', 'ArrowDown', 'ArrowLeft'].map((key) =>
        levelByKey(28, key),
      ),
    ).toEqual([29, 29, 27, 27])
    expect(
      ['PageUp', 'PageDown', 'Home', 'End'].map((key) => levelByKey(28, key)),
    ).toEqual([33, 23, 20, 38])
    expect(levelByKey(28, 'Tab')).toBeNull()
    expect(
      ['ArrowUp', 'PageUp'].map((key) => levelByKey(ALERTS.max, key)),
    ).toEqual([ALERTS.max, ALERTS.max])
    expect(
      ['ArrowDown', 'PageDown'].map((key) => levelByKey(ALERTS.min, key)),
    ).toEqual([ALERTS.min, ALERTS.min])
  })
})

describe.each(Object.entries(FRAMES))('the %s drawing', (name, frame) => {
  const reference = studyChange(change, within)
  const draw = (policy: Policy, at: number, knowsIdle = true) =>
    drawDrift(
      {
        spec,
        policy,
        season: season(policy),
        idle: reference.idle,
        at,
        knowsIdle,
      },
      frame,
    )
  const moments = Array.from({ length: WEEKS * 4 + 1 }, (_, step) => step / 4)
  // The letters of Figtree are about half as wide as their size.
  const LARGEST_TEXT = name === 'narrow' ? 15 : 12
  const widthOf = (text: string) => text.length * 0.52 * LARGEST_TEXT

  it('grows the line week by week, inside the plot', () => {
    for (const policy of policies)
      for (const at of moments) {
        const { line, tip } = draw(policy, at)
        const points = line
          .split(' ')
          .map((point) => point.split(',').map(Number))
        expect(points).toHaveLength(Math.ceil(at) + 1)
        const xs = points.map(([x = NaN]) => x)
        const ys = points.map(([, y = NaN]) => y)
        expect(Math.min(...xs)).toBe(frame.plot.left)
        expect(Math.max(...xs)).toBe(weekX(frame, at))
        expect(Math.min(...ys)).toBeGreaterThanOrEqual(frame.plot.top)
        expect(Math.max(...ys)).toBeLessThanOrEqual(frame.plot.bottom)
        expect(tip.x).toBe(weekX(frame, at))
      }
  })

  it('draws as many good dots as the week has good forecasts', () => {
    for (const policy of [never, every(8), alert(28)])
      for (let week = 0; week <= WEEKS; week += 1) {
        const { places } = draw(policy, week)
        const days = places.flatMap((place) => place.days)
        expect(places).toHaveLength(PLACES.length)
        expect(days).toHaveLength(CHECKS)
        expect(days.filter(({ isGood }) => isGood)).toHaveLength(
          season(policy).weeks[week]?.good ?? NaN,
        )
        // The center of a dot says the same as its color.
        for (const { band, days: five } of places)
          for (const { y, isGood } of five) {
            const gap = Math.max(band.y - y, y - band.y - band.height)
            if (Math.abs(gap) > 0.02) expect(gap < 0).toBe(isGood)
          }
      }
  })

  it('keeps every band and dot in its column of the box, for any settings', () => {
    const { places, dots } = frame
    const column = (places.right - places.left) / PLACES.length
    const wrong: object[] = []
    for (const { margin, ...moved } of corners) {
      const idle = runSeason(moved, margin, never)
      for (const policy of [never, every(4), alert(20), alert(38)]) {
        const played = runSeason(moved, margin, policy)
        for (const at of [0, 0.5, 9, 12.5, 14, 17, 20.5, WEEKS]) {
          const picture = drawDrift(
            {
              spec: { change: { ...change, ...moved }, within: margin },
              policy,
              season: played,
              idle,
              at,
              knowsIdle: true,
            },
            frame,
          )
          const outside = picture.places.filter(({ band, days }, index) => {
            const left = places.left + column * index
            const xs = days.map(({ x }) => x)
            const ys = days.map(({ y }) => y)
            return !(
              Math.min(band.x, ...xs.map((x) => x - dots.radius)) > left &&
              band.x + band.width < left + column &&
              Math.max(...xs) + dots.radius < left + column &&
              Math.min(band.y, ...ys.map((y) => y - dots.radius)) >=
                places.top &&
              band.y + band.height <= frame.box.bottom &&
              Math.max(...ys) + dots.radius <= places.bottom
            )
          })
          // The gray line's name fits between the line and the flags.
          const isNameLow = (picture.idleName?.y ?? 0) >= frame.plot.bottom - 8
          if (outside.length > 0 || isNameLow)
            wrong.push({ margin, ...moved, policy, at, outside, isNameLow })
        }
      }
    }
    expect(wrong).toEqual([])
  })

  it('keeps the five dots of a place apart', () => {
    for (const { days } of draw(never, 0).places) {
      const xs = days.map(({ x }) => x).sort((a, b) => a - b)
      xs.slice(1).forEach((x, index) =>
        expect(x - (xs[index] ?? 0)).toBeGreaterThan(2 * frame.dots.radius),
      )
    }
  })

  it('has room for its words', () => {
    for (const locale of LOCALES) {
      const captions = captionDrift(season(never), WEEKS, change, locale)
      expect(widthOf(captions.title) + widthOf(captions.total)).toBeLessThan(
        frame.width,
      )
      // What the box shows on the left, and the arrow of the demand on the right.
      const row = (week: number) =>
        captionDrift(season(never), week, change, locale).week
      expect(
        frame.places.left +
          4 +
          Math.max(widthOf(row(0)), widthOf(row(WEEKS))) +
          widthOf(captions.demand),
      ).toBeLessThan(frame.places.right - 4 - 11)
    }
    // The longest name the settings take, for the first and last week they take.
    const half = widthOf('m'.repeat(28)) / 2
    for (const { margin, ...moved } of corners) {
      const { change: band } = drawDrift(
        {
          spec: { change: { ...change, ...moved }, within: margin },
          policy: never,
          season: season(never),
          idle: reference.idle,
          at: 0,
          knowsIdle: false,
        },
        frame,
      )
      expect(band.labelX - half).toBeGreaterThanOrEqual(0)
      expect(band.labelX + half).toBeLessThanOrEqual(frame.width)
    }
  })

  it('shades the weeks of the change', () => {
    const { change: band } = draw(never, 0)
    expect(band.x).toBe(weekX(frame, 9.5))
    expect(band.x + band.width).toBeCloseTo(weekX(frame, 15.5))
  })

  it('opens the week from a tab that covers no number', () => {
    for (const at of moments) {
      const { tabX, ticks } = draw(never, at)
      expect(tabX - frame.tab.width / 2).toBeGreaterThanOrEqual(1)
      expect(tabX + frame.tab.width / 2).toBeLessThanOrEqual(frame.width - 1)
      for (const { x } of ticks)
        expect(Math.abs(x - tabX)).toBeGreaterThan(frame.tab.width / 2 + 8)
    }
    expect(draw(never, 3.5).ticks.at(-1)?.week).toBe(WEEKS)
  })

  it('raises a flag when a week calls for training, and never before', () => {
    const flags = (policy: Policy, at: number) =>
      draw(policy, at).flags.map(({ week, isPlanned }) =>
        isPlanned ? `${week}?` : `${week}`,
      )
    expect(flags(never, WEEKS)).toEqual([])
    expect(flags(alert(28), 10)).toEqual([])
    expect(flags(alert(28), 12)).toEqual(['11', '12'])
    expect(flags(every(8), 0)).toEqual(['8?', '16?'])
    expect(flags(every(8), 9)).toEqual(['8', '16?'])
  })

  it('keeps the season with no retraining behind another one', () => {
    expect(draw(never, WEEKS).idleLine).toBeNull()
    expect(draw(never, WEEKS).gain).toBeNull()
    const half = draw(alert(28), 12, false)
    expect(half.idleLine?.split(' ')).toHaveLength(13)
    const whole = draw(alert(28), 12)
    expect(whole.idleLine?.split(' ')).toHaveLength(WEEKS + 1)
    expect(whole.idleName?.x).toBe(weekX(frame, WEEKS) - 5)
  })

  it('names the gray line as soon as it can be told from the other', () => {
    // Both lines are one until the first retraining changes something.
    expect(draw(alert(28), 11, false).idleName).toBeNull()
    expect(draw(every(8), 10, false).idleName).toBeNull()
    expect(draw(alert(28), 12, false).idleName?.x).toBe(weekX(frame, 12) - 5)
    for (const policy of policies.slice(1))
      for (const at of moments) {
        const { idleName } = draw(policy, at, false)
        if (idleName)
          expect(idleName.x - widthOf('Nunca')).toBeGreaterThan(frame.plot.left)
      }
    // Seeing the season to the end moves nothing.
    expect(draw(alert(28), WEEKS, false)).toEqual(draw(alert(28), WEEKS))
  })

  it('shades only the weeks in which retraining is ahead', () => {
    // In weeks 14 and 15, every 8 weeks has fewer good forecasts than nothing.
    const { gain } = draw(every(8), WEEKS)
    const points = (gain ?? '').split(' ').map((point) => point.split(',')[1])
    const top = points.slice(0, WEEKS + 1).map(Number)
    const bottom = points
      .slice(WEEKS + 1)
      .map(Number)
      .reverse()
    top.forEach((y, week) =>
      expect(y, `week ${week}`).toBeLessThanOrEqual(bottom[week] ?? NaN),
    )
  })

  it('puts the alert where a pointer holds it', () => {
    const box = { top: 100, height: frame.height * 1.5 }
    const under = (level: number) => box.top + placeCount(frame, level) * 1.5
    for (const level of levels) {
      expect(levelAt(under(level), box, frame)).toBe(level)
      expect(draw(alert(level), 0).alert).toEqual({
        level,
        y: placeCount(frame, level),
      })
    }
    expect(levelAt(-500, box, frame)).toBe(ALERTS.max)
    expect(levelAt(5000, box, frame)).toBe(ALERTS.min)
  })

  it('keeps the grip and its word inside the drawing', () => {
    const { grip, width, changeY, plot }: Frame = frame
    expect(grip.x + grip.radius).toBeLessThanOrEqual(width)
    expect(grip.x - grip.radius).toBeGreaterThan(weekX(frame, WEEKS))
    const word = placeCount(frame, ALERTS.min) + grip.wordY
    expect(word).toBeLessThan(plot.bottom)
    expect(grip.wordY - LARGEST_TEXT * 0.75).toBeGreaterThan(grip.radius + 5)
    // It starts past the dot at the end of the line.
    for (const locale of LOCALES)
      expect(width - widthOf(DRIFT_MONITOR_TEXT.alert[locale])).toBeGreaterThan(
        weekX(frame, WEEKS) + 4,
      )
    expect(changeY).toBeLessThan(frame.plot.top)
  })
})

it('plays a season in under five seconds', () => {
  expect(WEEKS * WEEK_SECONDS).toBeLessThan(5)
})

describe.each(LOCALES)('the words in %s', (locale) => {
  const reference = studyChange(change, within)
  const read = (policy: Policy, week: number) =>
    readDrift(change, policy, season(policy), reference, week, locale)
  const text = (id: keyof typeof DRIFT_MONITOR_TEXT) =>
    DRIFT_MONITOR_TEXT[id][locale]

  it('fills every slot, for every rule and week', () => {
    for (const policy of policies)
      for (let week = 0; week <= WEEKS; week += 1)
        expect(
          [
            read(policy, week),
            describeDrift(spec, policy, season(policy), week, locale),
            ...Object.values(
              captionDrift(season(policy), week, change, locale),
            ),
          ].join(' '),
        ).not.toMatch(/\{\w+\}|undefined|NaN/)
    expect(describeModel(spec, locale)).toContain(spec.forecast[locale])
    expect(describeModel(spec, locale)).toContain('15%')
  })

  it.each<[string, Policy, number, (keyof typeof DRIFT_MONITOR_TEXT)[]]>([
    ['before the change', never, 6, ['readSame']],
    ['when it barely shows', never, 10, ['readEarly']],
    ['when nobody trains', never, 14, ['readFalling']],
    ['when the alert goes off', alert(28), 11, ['readAlarm']],
    ['trained too soon', alert(28), 12, ['readBehind', 'readAlarm']],
    ['caught up', alert(28), 16, ['readCaughtUp']],
    ['some weeks after', alert(28), 18, ['readRecovered']],
    ['on a date', every(8), 8, ['readDate']],
    ['with little to learn', every(8), 9, ['readTrainedEarly']],
    ['on a late date', every(8), 16, ['readDate']],
    ['with no dates left', every(12), 14, ['readNoDates']],
  ])('says what happens %s', (_, policy, week, ids) => {
    const good = season(policy).good[week - 1]
    expect(read(policy, week)).toContain(String(good))
    for (const id of ids) expect(read(policy, week)).toContain(text(id))
  })

  it('names the next date and the level that stays quiet', () => {
    expect(read(every(8), 12)).toContain('16')
    expect(read(alert(20), 16)).toContain('20')
    expect(read(alert(20), 16)).toContain('24')
  })

  it('says at the start who knows the dates', () => {
    expect(read(never, 0)).toContain('35')
    const list = locale === 'es' ? '4, 8, 12, 16 y 20' : '4, 8, 12, 16 and 20'
    expect(read(every(4), 0)).toContain(list)
    expect(read(every(12), 0)).toContain(' 12,')
    // The same words for every level, so a moving slider is announced once.
    expect(read(alert(20), 0)).toBe(read(alert(38), 0))
  })

  it('adds up the season at the end', () => {
    const why = (id: 'readEndNotDue' | 'readEndQuiet', weeks: number) =>
      fillText(text(id), { weeks })
    expect(read(never, WEEKS)).toContain('624')
    for (const [policy, parts] of [
      [every(4), ['785', '5 ', '624', why('readEndNotDue', 4)]],
      [every(8), ['771', '2 ', '624', why('readEndNotDue', 5)]],
      [alert(20), ['706', '3 ', '624', why('readEndQuiet', 9)]],
      [alert(36), ['816', '10 ', '624', ': 3.']],
    ] as const)
      for (const part of parts) expect(read(policy, WEEKS)).toContain(part)
    expect(read(every(12), WEEKS)).toContain(text('retrainedOne'))
    // LabGoal says why this one works.
    expect(read(alert(28), WEEKS)).toContain('798')
    expect(read(alert(28), WEEKS)).not.toContain(String(FEW_GOOD))
  })

  it('gives the challenge its number and then its reason', () => {
    expect(describeGoal(spec, null, reference.goal, locale)).toContain('795')
    const met = describeGoal(spec, alert(28), reference.goal, locale)
    expect(met).toContain('798')
    expect(met).toContain('4 ')
  })

  it('says the bands moved only when they did, for any settings', () => {
    const wrong: object[] = []
    for (const { margin, ...moved } of corners) {
      const settings = { ...change, ...moved }
      for (const policy of [
        every(4),
        every(8),
        alert(24),
        alert(30),
        alert(38),
      ]) {
        const played = runSeason(moved, margin, policy)
        for (const week of played.retrained.map((last) => last + 1)) {
          if (week === WEEKS) continue
          const words = readDrift(
            settings,
            policy,
            played,
            // Only the last week, which is skipped, reads it.
            reference,
            week,
            locale,
          )
          const fell = bandsFell(played, week)
          const isWrong =
            (words.includes(text('readCaughtUp')) && fell < MOVED) ||
            (words.includes(text('readTrained')) && fell >= MOVED) ||
            (words.includes(text('readTrainedEarly')) &&
              Math.abs(fell) >= MOVED)
          if (isWrong) wrong.push({ margin, ...moved, policy, week, fell })
        }
      }
    }
    expect(wrong).toEqual([])
  })

  it('explains a calendar or an early alert that reaches the goal', () => {
    expect(describeGoal(spec, every(8), 0, locale)).toContain(
      text('goalEvery').split('. ')[1],
    )
    expect(describeGoal(spec, alert(38), 0, locale)).toContain(
      text('goalAlertEarly').split('. ')[1],
    )
  })

  it('lists doing nothing first and then the latest seasons', () => {
    const rows = listTotals(
      spec,
      {
        played: [alert(20), never, alert(24), every(8), alert(28), alert(36)],
        met: alert(28),
      },
      reference.goal,
      locale,
    )
    expect(rows).toHaveLength(MAX_TOTALS)
    expect(rows.map(({ total, retrainings }) => [total, retrainings])).toEqual([
      ['624', '0'],
      ['790', '3'],
      ['771', '2'],
      ['798', '4'],
      ['816', '10'],
    ])
    expect(rows.map(({ meetsGoal: isMet }) => isMet)).toEqual([
      false,
      false,
      false,
      true,
      false,
    ])
    expect(new Set(rows.map(({ id }) => id)).size).toBe(rows.length)
  })

  it('keeps the season that met the challenge in the list', () => {
    const later = [30, 31, 32, 33, 34].map(alert)
    const idsOf = (played: Policy[], met: Policy | null) =>
      listTotals(spec, { played, met }, reference.goal, locale).map(
        ({ id }) => id,
      )
    expect(idsOf([never, alert(28), ...later], alert(28))).toEqual([
      'never',
      'alert-28',
      'alert-32',
      'alert-33',
      'alert-34',
    ])
    expect(idsOf([alert(28), ...later], alert(28))).toHaveLength(MAX_TOTALS)
    expect(idsOf([alert(20), ...later], null)).not.toContain('alert-20')
  })

  it('says in the text alternative what the drawing shows now', () => {
    const picture = (policy: Policy, week: number) =>
      describeDrift(spec, policy, season(policy), week, locale)
    expect(picture(never, 0)).toContain(text('pictureEmpty'))
    const alarm = picture(alert(28), 13)
    expect(alarm).toContain(
      '38, 38, 35, 33, 38, 38, 34, 36, 35, 34, 27, 26, 29.',
    )
    expect(alarm).toContain('28')
    expect(alarm).toContain(locale === 'es' ? '11 y 12' : '11 and 12')
    // What comes next is not told before it happens, and dates are known.
    expect(picture(alert(28), 10)).not.toContain(
      text('pictureFlags').split('{')[0],
    )
    expect(picture(every(8), 0)).toContain(text('picturePlanned').split('{')[0])
  })
})

it('counts the weeks nobody acted on', () => {
  expect(missedWeeks(season(never))).toBe(13)
  expect(missedWeeks(season(alert(28)))).toBe(1)
})

it('adds the good forecasts of the weeks shown', () => {
  expect(totalUpTo(season(never), 0)).toBe(0)
  expect(totalUpTo(season(never), 14)).toBe(440)
  expect(totalUpTo(season(never), WEEKS)).toBe(624)
})
