import { formatNumber } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { fillText } from '@/lib/i18n/utils'
import { axisTicks } from '@/lib/labs/axis'
import {
  COMPLEXITIES,
  CURVE_FITTER_TEXT,
  CURVE_PIECES,
  ERROR_HEADROOM,
  MAX_COMPLEXITY,
} from '@/lib/labs/curve-fitter/constants'
import type {
  Axis,
  Curve,
  CurveFitterStat,
  CurveFitterView,
  ErrorDrawing,
  FitState,
  Frame,
  Mark,
  Miss,
  PlotDrawing,
  Tick,
  Trail,
  Verdict,
} from '@/lib/labs/curve-fitter/types'
import { averageMiss, fitCurve, type Point } from '@/lib/labs/learning'
import { round } from '@/lib/labs/numbers'
import { onlyLowest } from '@/lib/labs/rules'
import type { CurveFitterSpec } from '@/lib/labs/schema'

/** A curve through the points, in the units of the axes. */
export const fit = (
  points: readonly Point[],
  complexity: number,
  { min, max }: Axis,
): Curve => {
  const scale = (x: number) => (x - (min + max) / 2) / ((max - min) / 2)
  const curve = fitCurve(
    points.map(({ x, y }) => ({ x: scale(x), y })),
    complexity,
  )
  return (x) => curve(scale(x))
}

/** The error the lab shows, for each complexity, rounded as it is shown. */
export const missByComplexity = (
  known: readonly Point[],
  fresh: readonly Point[],
  axis: Axis,
): Miss[] =>
  COMPLEXITIES.map((complexity) => {
    const curve = fit(known, complexity, axis)
    return {
      known: Math.round(averageMiss(curve, known) * 10) / 10,
      fresh: Math.round(averageMiss(curve, fresh) * 10) / 10,
    }
  })

/** The complexity with the least error on the fresh points, from 1. */
export const bestComplexity = (misses: readonly Miss[]): number =>
  (onlyLowest(misses.map(({ fresh }) => fresh)) ?? 0) + 1

/**
 * What the reading says about one complexity, from 1. A curve that does worse
 * on the fresh points than a straight line has only memorized the known ones.
 */
export const judgeFit = (
  misses: readonly Miss[],
  complexity: number,
): Verdict => {
  const best = bestComplexity(misses)
  if (complexity <= best) return complexity < best ? 'too-simple' : 'best'
  const errorAt = (at: number) => misses[at - 1]?.fresh ?? 0
  return errorAt(complexity) > errorAt(1) ? 'memorized' : 'follows-noise'
}

export const startFit = (): FitState => ({
  complexity: 1,
  tried: [1],
  showsFresh: false,
  guess: null,
  solved: false,
})

export const bendCurve = (state: FitState, complexity: number): FitState =>
  complexity === state.complexity
    ? state
    : {
        ...state,
        complexity,
        tried: state.tried.includes(complexity)
          ? state.tried
          : [...state.tried, complexity],
        guess: null,
      }

export const showFresh = (state: FitState): FitState => ({
  ...state,
  showsFresh: true,
})

/** Only an answer counts, and only with the fresh points in sight. */
export const answerFit = (
  state: FitState,
  misses: readonly Miss[],
): FitState =>
  state.showsFresh
    ? {
        ...state,
        guess: state.complexity,
        solved: state.solved || state.complexity === bestComplexity(misses),
      }
    : state

/** Once the challenge is met, the error chart shows every complexity. */
export const complexitiesSeen = ({
  solved,
  tried,
}: FitState): readonly number[] => (solved ? COMPLEXITIES : tried)

/**
 * The points and the curve, from the top left of the frame's box. A curve with
 * high powers leaves the box between points, and the box cuts it there. The
 * axes stay as they are, so every complexity is compared on the same scale.
 */
export const drawPlot = (
  { axes, known, fresh }: CurveFitterSpec,
  { complexity, showsFresh }: Pick<FitState, 'complexity' | 'showsFresh'>,
  frame: Frame,
  locale: Locale,
): PlotDrawing => {
  const { width, height } = frame.box
  const curve = fit(known, complexity, axes.x)
  const toX = (x: number) =>
    round(((x - axes.x.min) / (axes.x.max - axes.x.min)) * width)
  const toY = (y: number) =>
    round(((axes.y.max - y) / (axes.y.max - axes.y.min)) * height)
  const toMark = ({ x, y }: Point): Mark => {
    const onCurve = toY(curve(x))
    const exit = onCurve < 0 ? 'top' : onCurve > height ? 'bottom' : null
    return { x: toX(x), y: toY(y), onCurve, exit }
  }
  const toTicks = (axis: Axis, place: (value: number) => number): Tick[] => {
    const { values, decimals } = axisTicks(axis)
    return values.map((value) => ({
      at: place(value),
      label: formatNumber(value, locale, decimals),
    }))
  }
  return {
    frame,
    xTicks: toTicks(axes.x, toX),
    yTicks: toTicks(axes.y, toY),
    curve: Array.from({ length: CURVE_PIECES + 1 }, (_, index) => {
      const x = axes.x.min + ((axes.x.max - axes.x.min) * index) / CURVE_PIECES
      return `${index === 0 ? 'M' : 'L'}${toX(x)} ${toY(curve(x))}`
    }).join(''),
    known: known.map(toMark),
    fresh: showsFresh ? fresh.map(toMark) : [],
  }
}

/**
 * The error of every complexity seen so far. The scale holds the worst one
 * from the start, so nothing moves when the fresh points appear.
 */
export const drawErrors = (
  misses: readonly Miss[],
  state: FitState,
  frame: Frame,
): ErrorDrawing => {
  const { left, top, width, height } = frame.box
  const worst = Math.max(
    ...misses.flatMap(({ known, fresh }) => [known, fresh]),
  )
  const seen = complexitiesSeen(state)
  const toX = (complexity: number) =>
    round(left + ((complexity - 1) / (COMPLEXITIES.length - 1)) * width)
  const toTrail = (set: keyof Miss): Trail => {
    const place = (complexity: number): Point => ({
      x: toX(complexity),
      y: round(
        top +
          height -
          ((misses[complexity - 1]?.[set] ?? 0) / worst) *
            (height - ERROR_HEADROOM),
      ),
    })
    return {
      now: place(state.complexity),
      past: COMPLEXITIES.filter(
        (complexity) =>
          complexity !== state.complexity && seen.includes(complexity),
      ).map((complexity) => ({ complexity, ...place(complexity) })),
      links: COMPLEXITIES.filter(
        (complexity) =>
          seen.includes(complexity) && seen.includes(complexity + 1),
      ).map((complexity) => ({
        complexity,
        from: place(complexity),
        to: place(complexity + 1),
      })),
    }
  }
  return {
    frame,
    columns: COMPLEXITIES.map((complexity) => ({
      complexity,
      x: toX(complexity),
      isNow: complexity === state.complexity,
    })),
    known: toTrail('known'),
    fresh: state.showsFresh ? toTrail('fresh') : null,
  }
}

/** One decimal, as the errors are compared. No error at all is a bare 0. */
export const formatMiss = (miss: number, locale: Locale): string =>
  formatNumber(miss, locale, miss === 0 ? 0 : 1)

/** "3: up to 2 bends". */
export const nameComplexity = (complexity: number, locale: Locale): string => {
  const { straight, oneBend, bends } = CURVE_FITTER_TEXT
  const text = complexity === 1 ? straight : complexity === 2 ? oneBend : bends
  return fillText(text[locale], { n: complexity, bends: complexity - 1 })
}

/** How a curve runs along its axis, for someone who cannot see it. */
export const traceCurve = (
  { axes, known }: CurveFitterSpec,
  complexity: number,
): { turns: number; leaves: boolean } => {
  const curve = fit(known, complexity, axes.x)
  const heights = Array.from({ length: CURVE_PIECES + 1 }, (_, index) =>
    curve(axes.x.min + ((axes.x.max - axes.x.min) * index) / CURVE_PIECES),
  )
  const rises = heights
    .slice(1)
    .map((height, index) => height > (heights[index] ?? 0))
  return {
    turns: rises.slice(1).filter((isUp, index) => isUp !== rises[index]).length,
    leaves: heights.some(
      (height) => height < axes.y.min || height > axes.y.max,
    ),
  }
}

/** The words of the lab, with the unit and the things of one lesson. */
const write = (
  { unit, things }: CurveFitterSpec,
  locale: Locale,
  text: keyof typeof CURVE_FITTER_TEXT,
  values: Record<string, string | number> = {},
): string =>
  fillText(CURVE_FITTER_TEXT[text][locale], {
    unit: unit[locale],
    things: things[locale],
    ...values,
  })

export const describePlot = (
  spec: CurveFitterSpec,
  { complexity, showsFresh }: FitState,
  locale: Locale,
): string => {
  const { turns, leaves } = traceCurve(spec, complexity)
  return [
    write(spec, locale, showsFresh ? 'plotBoth' : 'plot', {
      known: spec.known.length,
      fresh: spec.fresh.length,
      x: spec.axes.x.label[locale],
      y: spec.axes.y.label[locale],
    }),
    write(spec, locale, 'plotCurve', {
      display: nameComplexity(complexity, locale),
      turns,
    }),
    ...(leaves ? [write(spec, locale, 'plotLeaves')] : []),
  ].join(' ')
}

const missTexts = (
  misses: readonly Miss[],
  complexity: number,
  locale: Locale,
): Record<'n' | keyof Miss, string> => {
  const { known, fresh } = misses[complexity - 1] ?? { known: 0, fresh: 0 }
  return {
    n: String(complexity),
    known: formatMiss(known, locale),
    fresh: formatMiss(fresh, locale),
  }
}

export const describeErrors = (
  spec: CurveFitterSpec,
  misses: readonly Miss[],
  state: FitState,
  locale: Locale,
): string => {
  const seen = complexitiesSeen(state)
  return [
    write(spec, locale, 'errors'),
    ...COMPLEXITIES.filter((complexity) => seen.includes(complexity)).map(
      (complexity) =>
        write(
          spec,
          locale,
          state.showsFresh ? 'errorBoth' : 'errorKnown',
          missTexts(misses, complexity, locale),
        ),
    ),
  ].join(' ')
}

export const measureFit = (
  spec: CurveFitterSpec,
  misses: readonly Miss[],
  { complexity, showsFresh }: FitState,
  locale: Locale,
): [CurveFitterStat, CurveFitterStat] => {
  const { known, fresh } = missTexts(misses, complexity, locale)
  return [
    { id: 'known', name: write(spec, locale, 'known'), value: known },
    {
      id: 'fresh',
      name: write(spec, locale, 'fresh'),
      value: showsFresh ? fresh : null,
    },
  ]
}

const VERDICT_TEXT = {
  'too-simple': 'tooSimple',
  best: 'best',
  'follows-noise': 'followsNoise',
  memorized: 'memorized',
} as const satisfies Record<Verdict, keyof typeof CURVE_FITTER_TEXT>

/**
 * What is on screen now, or what was wrong with the answer just given. Who
 * finds the best complexity early still has to see a curve that memorizes.
 */
export const readFit = (
  spec: CurveFitterSpec,
  misses: readonly Miss[],
  { complexity, tried, showsFresh, guess, solved }: FitState,
  locale: Locale,
): string => {
  const values = missTexts(misses, complexity, locale)
  if (!showsFresh) return write(spec, locale, 'readHidden', values)
  const best = bestComplexity(misses)
  if (guess !== null && guess !== best)
    return write(
      spec,
      locale,
      tried.includes(best) ? 'wrongTried' : 'wrongUntried',
      values,
    )
  const both = write(spec, locale, 'readBoth', values)
  if (!solved || complexity !== best) {
    const verdict = VERDICT_TEXT[judgeFit(misses, complexity)]
    return `${both} ${write(spec, locale, verdict)}`
  }
  return tried.includes(MAX_COMPLEXITY)
    ? both
    : `${both} ${write(spec, locale, 'tryLast', { last: MAX_COMPLEXITY })}`
}

/** What to find and, once the reader has answered well, why it counts. */
export const describeGoal = (
  spec: CurveFitterSpec,
  misses: readonly Miss[],
  { showsFresh, guess, solved }: FitState,
  locale: Locale,
): Pick<CurveFitterView['goal'], 'reached' | 'text' | 'hint'> => ({
  reached: solved,
  text: solved
    ? write(spec, locale, 'goalWhy', {
        ...missTexts(misses, bestComplexity(misses), locale),
        count: COMPLEXITIES.length,
      })
    : write(spec, locale, 'goal'),
  hint:
    guess === null
      ? write(spec, locale, showsFresh ? 'goalHint' : 'goalFirst')
      : write(spec, locale, 'goalMissed', { n: guess }),
})

/** The texts that only change with the settings. */
export const nameParts = (
  spec: CurveFitterSpec,
  locale: Locale,
): { task: string; reveal: string; error: string } => ({
  task: write(spec, locale, 'task'),
  reveal: write(spec, locale, 'reveal'),
  error: write(spec, locale, 'error'),
})
