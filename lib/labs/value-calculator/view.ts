import {
  formatMoney,
  formatNumber,
  formatPercent,
  formatTime,
  upperFirst,
} from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { fillText } from '@/lib/i18n/utils'
import type { ValueCalculatorSpec } from '@/lib/labs/schema'
import {
  FRAMES,
  PARTS,
  SHARES,
  STRIP_MONTHS,
  VALUE_CALCULATOR_TEXT as TEXT,
} from '@/lib/labs/value-calculator/constants'
import { drawPlot } from '@/lib/labs/value-calculator/geometry'
import type {
  BoardView,
  Month,
  MonthState,
  PaybackView,
  SliderView,
  ValueCalculatorView,
} from '@/lib/labs/value-calculator/types'
import {
  answerOf,
  cheapestOf,
  goalOption,
  isAtStart,
  monthsOf,
  paybackOf,
} from '@/lib/labs/value-calculator/utils'

const share = (percent: number): string => formatPercent(percent / 100)

const nameOf = (month: Month | undefined, locale: Locale): string =>
  month?.option.name[locale] ?? ''

const describePicture = (
  spec: ValueCalculatorSpec,
  state: MonthState,
  months: Month[],
  best: Month | undefined,
  locale: Locale,
): string =>
  fillText(TEXT.picture[locale], {
    count: formatNumber(state.cases, locale),
    cases: spec.cases[locale],
    options: months
      .map((month) =>
        fillText(
          TEXT[month.option.solved === 0 ? 'pictureToday' : 'pictureOption'][
            locale
          ],
          {
            option: nameOf(month, locale),
            person: spec.person[locale],
            share: share(month.option.solved),
            left: formatNumber(month.left, locale),
            average: formatMoney(month.perCase, locale),
          },
        ),
      )
      .join(' '),
    best: nameOf(best, locale),
  })

const viewBoard = (
  spec: ValueCalculatorSpec,
  state: MonthState,
  months: Month[],
  best: number,
  locale: Locale,
): BoardView => ({
  howToRead: fillText(TEXT.howToRead[locale], { person: spec.person[locale] }),
  picture: describePicture(spec, state, months, months[best], locale),
  narrow: drawPlot(spec, state, FRAMES.narrow, locale),
  wide: drawPlot(spec, state, FRAMES.wide, locale),
  names: months.map(({ option }) => ({
    id: option.id,
    name: option.name[locale],
  })),
  best,
  rows: [
    // A part no option has would be a row of zeros.
    ...PARTS.filter(
      (id) => id !== 'fixed' || months.some((month) => month.fixed > 0),
    ).map((id) => ({
      id,
      name:
        id === 'people'
          ? upperFirst(spec.person[locale], locale)
          : TEXT[id][locale],
      values: months.map((month) => formatNumber(month[id], locale)),
    })),
    {
      id: 'total',
      name: TEXT.total[locale],
      values: months.map(({ total }) => formatNumber(total, locale)),
    },
    {
      id: 'average',
      name: TEXT.average[locale],
      values: months.map(({ perCase }) => formatNumber(perCase, locale, 2)),
    },
  ],
})

const viewSliders = (
  spec: ValueCalculatorSpec,
  state: MonthState,
  locale: Locale,
): SliderView[] => {
  const option = goalOption(spec).name[locale]
  const { attemptCents, personCents, volume } = spec
  return [
    {
      id: 'solved',
      label: fillText(TEXT.solves[locale], { option }),
      display: share(state.solved),
      value: state.solved,
      ...SHARES,
    },
    {
      id: 'attemptCents',
      label: fillText(TEXT.attempt[locale], { option }),
      display: formatMoney(state.attemptCents / 100, locale),
      value: state.attemptCents,
      min: attemptCents.min,
      max: attemptCents.max,
      step: attemptCents.step,
    },
    {
      id: 'personCents',
      label: fillText(TEXT.personCase[locale], {
        person: spec.person[locale],
      }),
      display: formatMoney(state.personCents / 100, locale),
      value: state.personCents,
      min: personCents.min,
      max: personCents.max,
      step: personCents.step,
    },
    {
      id: 'cases',
      label: fillText(TEXT.volume[locale], {
        cases: upperFirst(spec.cases[locale], locale),
      }),
      display: formatNumber(state.cases, locale),
      value: state.cases,
      min: volume.min,
      max: volume.max,
      step: volume.step,
    },
  ]
}

const viewPayback = (months: Month[], locale: Locale): PaybackView | null => {
  const [first] = months
  const withSetup = months.filter(({ option }) => (option.setup ?? 0) > 0)
  if (!first || withSetup.length === 0) return null
  return {
    help: fillText(TEXT.paybackHelp[locale], { first: nameOf(first, locale) }),
    end: formatTime(STRIP_MONTHS, 'month', locale),
    rows: withSetup.map((month) => {
      const paid = paybackOf(month, first)
      return {
        id: month.option.id,
        name: nameOf(month, locale),
        setup: formatMoney(month.option.setup ?? 0, locale, 0),
        time:
          paid === undefined
            ? TEXT.never[locale]
            : formatTime(paid, 'month', locale),
        flag: paid !== undefined && paid <= STRIP_MONTHS ? paid : null,
      }
    }),
  }
}

/** What was wrong with an answer, without saying the right one. */
const readWrong = (
  spec: ValueCalculatorSpec,
  state: MonthState,
  mine: Month | undefined,
  best: Month | undefined,
  locale: Locale,
): string => {
  const words = {
    share: share(state.solved),
    before: share(state.solved - 1),
    option: nameOf(mine, locale),
    best: nameOf(best, locale),
  }
  if (answerOf(spec, state) === undefined)
    return fillText(TEXT.goalNever[locale], words)
  if (mine === best) return fillText(TEXT.wrongLate[locale], words)
  return fillText(
    TEXT[mine?.total === best?.total ? 'wrongTie' : 'wrongEarly'][locale],
    words,
  )
}

const readBest = (best: Month, locale: Locale): string =>
  fillText(TEXT.best[locale], {
    best: nameOf(best, locale),
    total: formatMoney(best.total, locale, 0),
    perCase: formatMoney(best.perCase, locale),
  })

/** How much of the cheapest month still goes to a person. */
const readPeople = (
  { person }: ValueCalculatorSpec,
  { option, left, people }: Month,
  locale: Locale,
): string => {
  const some = left === 0 ? 'bestNoPeople' : 'bestPeople'
  return fillText(TEXT[option.solved === 0 ? 'bestAllPeople' : some][locale], {
    people: formatMoney(people, locale, 0),
    person: person[locale],
  })
}

/** The slider moved last decides what to explain. */
const readMonth = (
  spec: ValueCalculatorSpec,
  state: MonthState,
  months: Month[],
  best: Month,
  locale: Locale,
): string => {
  const mine = months.find(({ option }) => option.id === spec.goal)
  const [first] = months
  if (!mine || !first) return ''
  const option = nameOf(mine, locale)
  const cases = spec.cases[locale]
  const person = spec.person[locale]
  if (state.isWrong) return readWrong(spec, state, mine, best, locale)

  const bestIs = fillText(TEXT.bestIs[locale], {
    best: nameOf(best, locale),
    total: formatMoney(best.total, locale, 0),
  })

  if (state.moved === 'solved') {
    const from = goalOption(spec).solved
    const opening = monthsOf(spec, { ...state, solved: from }).find(
      (month) => month.option.id === spec.goal,
    )
    const more = mine.total - (opening?.total ?? mine.total)
    return [
      fillText(TEXT[mine.left > 0 ? 'solvedMoved' : 'solvedAll'][locale], {
        share: share(state.solved),
        option,
        left: formatNumber(mine.left, locale),
        cases,
        person,
        total: formatMoney(mine.total, locale, 0),
        // The price of an attempt has the same comparison in its reading.
        change:
          more === 0
            ? ''
            : fillText(TEXT[more > 0 ? 'moreThan' : 'lessThan'][locale], {
                change: formatMoney(Math.abs(more), locale, 0),
                from: share(from),
              }),
      }),
      best === mine ? TEXT.isBest[locale] : bestIs,
    ].join(' ')
  }

  const change = (state.attemptCents - spec.attemptCents.start) / 100
  if (state.moved === 'attemptCents' && change !== 0)
    return [
      fillText(TEXT[change > 0 ? 'attemptUp' : 'attemptDown'][locale], {
        option,
        from: formatMoney(spec.attemptCents.start / 100, locale),
        to: formatMoney(state.attemptCents / 100, locale),
        change: formatMoney(state.cases * Math.abs(change), locale, 0),
      }),
      // With everything solved there is no point left to gain.
      ...(state.solved < SHARES.max
        ? [
            fillText(
              TEXT[change > 0 ? 'pointAfterUp' : 'pointAfterDown'][locale],
              {
                point: formatMoney(
                  (state.cases / 100) * (state.personCents / 100),
                  locale,
                  0,
                ),
              },
            ),
          ]
        : []),
      bestIs,
    ].join(' ')

  const about = `${readBest(best, locale)} ${readPeople(spec, best, locale)}`
  if (state.moved === null) {
    // The one that looks cheaper, because each attempt costs less.
    const cheap = months.find(
      ({ option: { perCase }, total }) =>
        perCase > 0 && perCase < best.option.perCase && total > best.total,
    )
    return cheap
      ? `${about} ${fillText(TEXT.cheapAttempt[locale], {
          option: nameOf(cheap, locale),
          left: formatNumber(cheap.left, locale),
          cases,
        })}`
      : about
  }

  // The volume moves the fee of each case, and the rest of its cost stays.
  const now =
    state.moved === 'cases' && mine.fixed > 0
      ? `${readBest(best, locale)} ${fillText(TEXT.feePerCase[locale], {
          count: formatNumber(state.cases, locale),
          cases,
          option,
          fee: formatMoney(mine.fixed / state.cases, locale),
        })}`
      : about
  const paid = paybackOf(best, first)
  return best.option.setup && paid !== undefined
    ? `${now} ${fillText(TEXT.paid[locale], {
        option: nameOf(best, locale),
        time: formatTime(paid, 'month', locale),
      })}`
    : now
}

/** What to do next. A phone shows it on the same screen as the button. */
const hintAt = (
  spec: ValueCalculatorSpec,
  state: MonthState,
): 'goalNever' | 'goalHint' | 'goalLower' | 'goalHigher' => {
  const answer = answerOf(spec, state)
  if (answer === undefined) return 'goalNever'
  if (!state.isWrong) return 'goalHint'
  return state.solved > answer ? 'goalLower' : 'goalHigher'
}

export const viewMonth = (
  spec: ValueCalculatorSpec,
  state: MonthState,
  locale: Locale,
): ValueCalculatorView => {
  const months = monthsOf(spec, state)
  const at = cheapestOf(months, spec.goal)
  const best = months[at]
  const option = goalOption(spec).name[locale]
  return {
    board: viewBoard(spec, state, months, at, locale),
    sliders: viewSliders(spec, state, locale),
    goal: {
      reached: state.answered !== null,
      text:
        state.answered === null
          ? fillText(TEXT.goal[locale], { option })
          : fillText(TEXT.goalMet[locale], {
              n: share(state.answered),
              finding: spec.finding[locale],
            }),
      hint: fillText(TEXT[hintAt(spec, state)][locale], {
        option,
        share: share(state.solved),
      }),
    },
    payback: viewPayback(months, locale),
    isAtStart: isAtStart(state, spec),
    reading: best ? readMonth(spec, state, months, best, locale) : '',
  }
}
