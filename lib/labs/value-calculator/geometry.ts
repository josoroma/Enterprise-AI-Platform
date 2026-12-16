import { formatMoney, formatNumber, formatPercent } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { clamp } from '@/lib/labs/numbers'
import type { ValueCalculatorSpec } from '@/lib/labs/schema'
import {
  AVERAGE_OVERHANG,
  CHARACTER,
  HEADROOM,
  STRIP_MONTHS,
} from '@/lib/labs/value-calculator/constants'
import type {
  Box,
  Building,
  Frame,
  Label,
  Month,
  MonthState,
  Plot,
  Strip,
} from '@/lib/labs/value-calculator/types'
import { monthsOf, startMonth } from '@/lib/labs/value-calculator/utils'

/** The dearest case of the month: one tried by the assistant and a person. */
const stackOf = (
  months: readonly Month[],
  { personCents, cases }: MonthState,
) =>
  personCents / 100 +
  Math.max(
    ...months.map(
      ({ option }) => option.perCase + (option.monthly ?? 0) / cases,
    ),
  )

/**
 * The price at the top of the drawing. It stays as it opens, so a slider moves
 * only its own part, until a case no longer fits.
 */
export const ceilingOf = (
  spec: ValueCalculatorSpec,
  state: MonthState,
): number => {
  const start = startMonth(spec)
  return Math.max(
    HEADROOM * stackOf(monthsOf(spec, start), start),
    stackOf(monthsOf(spec, state), state),
  )
}

/** The first of 1, 2, 5, 10, 20… that leaves room between two lines. */
export const rungStep = (ceiling: number, rungs: number): number => {
  const least = ceiling / Math.max(1, rungs)
  const power = 10 ** Math.floor(Math.log10(least))
  const step = [1, 2, 5, 10].find((size) => size * power >= least) ?? 10
  return step * power
}

/** A label over a part, moved in so that it stays over the whole option. */
const placeLeft = (
  text: string,
  part: Box,
  full: Box,
  fontSize: number,
): Label => {
  const half = (text.length * fontSize * CHARACTER) / 2
  const last = full.x + full.width - half
  return {
    x: clamp(part.x + part.width / 2, full.x + half, last),
    y: part.y - fontSize * 0.4,
    text,
  }
}

/**
 * The line of the average crosses the space, so the share stays above it. A
 * space too narrow for the percentage still has its check.
 */
const placeShare = (
  solved: number,
  saved: Box,
  { fontSize, shareRoom }: Frame,
): Building['share'] => {
  const x = saved.x + saved.width / 2
  const free = (saved.height * solved) / 100
  const hasLabel = saved.width >= shareRoom && free >= fontSize * 1.5
  const hasCheck =
    saved.width >= fontSize * 1.1 && free >= fontSize * (hasLabel ? 2.7 : 1.5)
  const size = fontSize * 0.36
  const top = saved.y + fontSize * 0.9
  return {
    label: hasLabel
      ? {
          x,
          y: saved.y + fontSize * (hasCheck ? 2.3 : 1.1),
          text: formatPercent(solved / 100),
        }
      : null,
    check: hasCheck
      ? `M${x - size} ${top}l${size * 0.7} ${size * 0.7}l${size * 1.3} ${-size * 1.5}`
      : null,
  }
}

const build = (
  spec: ValueCalculatorSpec,
  { option, left, perCase }: Month,
  center: number,
  ground: number,
  unit: number,
  { personCents, cases }: MonthState,
  frame: Frame,
  locale: Locale,
): Building => {
  const { building: width, fontSize } = frame
  const x = center - width / 2
  const fixed = ((option.monthly ?? 0) / cases) * unit
  const attempts = option.perCase * unit
  const height = (personCents / 100) * unit
  const solved = (option.solved / 100) * width
  const base = ground - attempts - fixed
  const y = base - height
  const people: Box = { x: x + solved, y, width: width - solved, height }
  const saved: Box = { x, y, width: solved, height }
  const count = formatNumber(left, locale)
  const counted = `${count} ${spec.cases[locale]}`
  const level = ground - perCase * unit
  const fits = counted.length * fontSize * CHARACTER <= width
  return {
    id: option.id,
    parts: {
      people,
      fixed: { x, y: base, width, height: fixed },
      attempts: { x, y: ground - attempts, width, height: attempts },
    },
    saved,
    average: {
      y: level,
      outside: `M${x - AVERAGE_OVERHANG} 0H${people.x}M${x + width} 0h${AVERAGE_OVERHANG}`,
      // Along the top of the part, a dashed line looks like a torn edge.
      inside: level - y > 3 ? `M${people.x} 0H${x + width}` : '',
    },
    left:
      left > 0
        ? placeLeft(
            fits ? counted : count,
            people,
            { ...people, x, width },
            fontSize,
          )
        : null,
    share: placeShare(option.solved, saved, frame),
  }
}

export const drawPlot = (
  spec: ValueCalculatorSpec,
  state: MonthState,
  frame: Frame,
  locale: Locale,
): Plot => {
  const months = monthsOf(spec, state)
  const ground = frame.top + frame.plot
  const ceiling = ceilingOf(spec, state)
  const unit = frame.plot / ceiling
  const step = rungStep(ceiling, Math.floor(frame.plot / frame.minRung))
  const start = frame.width * frame.labels
  const pitch = (frame.width - start) / months.length
  return {
    frame,
    height: ground + 2,
    ground,
    rungs: Array.from({ length: Math.floor(ceiling / step) }, (_, index) => {
      const price = (index + 1) * step
      return {
        price,
        y: ground - price * unit,
        label: formatMoney(price, locale),
      }
    }),
    buildings: months.map((month, index) =>
      build(
        spec,
        month,
        start + pitch * (index + 0.5),
        ground,
        unit,
        state,
        frame,
        locale,
      ),
    ),
  }
}

export const drawStrip = (flag: number | null): Strip => ({
  flag: flag === null ? null : flag / STRIP_MONTHS,
  months: Array.from(
    { length: STRIP_MONTHS },
    (_, month) => flag === null || month < flag,
  ),
})
