import { formatList } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { fillText } from '@/lib/i18n/utils'
import {
  REASON_TEXT,
  REVIEW_PASSES_TEXT,
  REVIEWER_READING,
  REVIEWER_TEXT,
  WAY_READING,
} from '@/lib/labs/review-passes/constants'
import { layOut } from '@/lib/labs/review-passes/drawing'
import type { ReviewPassesSpec } from '@/lib/labs/review-passes/schema'
import type {
  DrawingView,
  Problem,
  ResultsView,
  Review,
  ReviewState,
  SessionView,
} from '@/lib/labs/review-passes/types'
import { review } from '@/lib/labs/review-passes/utils'

const SAY = REVIEW_PASSES_TEXT

const say = (
  key: keyof typeof SAY,
  locale: Locale,
  values: Record<string, string | number> = {},
): string => fillText(SAY[key][locale], values)

const tellPasses = (
  { files }: ReviewPassesSpec,
  { passes }: Review,
  locale: Locale,
): string => {
  if (passes === 1) return say('onePass', locale)
  return say(passes > files.length ? 'bothPasses' : 'filePasses', locale, {
    passes,
    files: files.length,
  })
}

const numberOf = (
  { problems }: ReviewPassesSpec,
  kind: Problem['kind'],
): number => problems.findIndex((problem) => problem.kind === kind) + 1

export const viewDrawing = (
  spec: ReviewPassesSpec,
  state: ReviewState,
  locale: Locale,
): DrawingView => {
  const result = review(spec, state)
  const { attention, outcomes } = result
  const named = (level: string) =>
    spec.files.filter((_, row) => attention[row] === level)
  const numbers = (isFound: boolean) =>
    outcomes.flatMap((outcome, index) =>
      outcome.isFound === isFound ? [String(index + 1)] : [],
    )
  const skimmed = named('skimmed')
  const [found, missed] = [numbers(true), numbers(false)]
  return {
    ...layOut(spec, state, result),
    description: [
      say('drawing', locale, {
        passes: tellPasses(spec, result, locale),
        close: named('close').length,
        total: spec.files.length,
      }),
      skimmed.length > 0 &&
        say('drawnSkimmed', locale, { names: formatList(skimmed, locale) }),
      found.length > 0 &&
        say('drawnFound', locale, { numbers: formatList(found, locale) }),
      missed.length > 0 &&
        say('drawnMissed', locale, { numbers: formatList(missed, locale) }),
    ]
      .filter(Boolean)
      .join(' '),
  }
}

export const viewResults = (
  spec: ReviewPassesSpec,
  state: ReviewState,
  locale: Locale,
): ResultsView => {
  const result = review(spec, state)
  return {
    isComplete: result.isComplete,
    headline: say('headline', locale, {
      found: result.found,
      total: spec.problems.length,
    }),
    passes: tellPasses(spec, result, locale),
    results: result.outcomes.map(({ problem, isFound, reason, file }, at) => ({
      id: problem.id,
      number: at + 1,
      text: problem.text[locale],
      isFound,
      why: fillText(REASON_TEXT[reason][locale], {
        file,
        other: problem.files.find((name) => name !== file) ?? file,
        last: result.passes,
      }),
    })),
  }
}

/** Who reviews, and what it already has in mind. */
export const viewSession = (
  { assumption }: ReviewPassesSpec,
  { reviewer }: ReviewState,
  locale: Locale,
): SessionView | null =>
  assumption
    ? {
        name: REVIEWER_TEXT[reviewer][locale],
        knows:
          reviewer === 'new'
            ? say('knowsNothing', locale)
            : say('knowsIdea', locale, { idea: assumption[locale] }),
        isBiased: reviewer !== 'new',
      }
    : null

export const readReview = (
  spec: ReviewPassesSpec,
  { way, reviewer }: ReviewState,
  locale: Locale,
): string =>
  [
    fillText(WAY_READING[way][locale], {
      total: spec.files.length,
      between: numberOf(spec, 'between'),
    }),
    ...(spec.assumption
      ? [
          fillText(REVIEWER_READING[reviewer][locale], {
            assumed: numberOf(spec, 'assumed'),
          }),
        ]
      : []),
  ].join(' ')

export const viewGoal = (
  spec: ReviewPassesSpec,
  { isMet }: ReviewState,
  locale: Locale,
): { reached: boolean; text: string } => ({
  reached: isMet,
  text: isMet
    ? spec.finding[locale]
    : say('goal', locale, { total: spec.problems.length }),
})

export const viewNote = (
  { assumption }: ReviewPassesSpec,
  locale: Locale,
): string =>
  [
    say('simulated', locale),
    ...(assumption ? [say('simulatedReviewer', locale)] : []),
  ].join(' ')
