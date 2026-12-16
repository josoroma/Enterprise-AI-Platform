import { formatNumber } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import {
  BAR_FRAMES,
  CLAIM_CHECKER_TEXT,
  NUMBER_ROOM,
  OVERHANG,
  PASS,
} from '@/lib/labs/claim-checker/constants'
import type {
  BarDrawing,
  BarFrame,
  Claim,
  Scores,
  ScoreView,
  Segment,
  Sheet,
} from '@/lib/labs/claim-checker/types'
import {
  isGrounded,
  reaches,
  scoreAnswer,
} from '@/lib/labs/claim-checker/utils'

/** The claims each score counts. */
const COUNTS: Record<
  keyof Scores,
  (sheet: Sheet) => (claim: Claim) => boolean
> = {
  grounding:
    ({ edits }) =>
    (claim) =>
      isGrounded(claim, edits),
  relevance:
    () =>
    ({ isOffTopic }) =>
      !isOffTopic,
}

/**
 * The claims still in the answer share the bar in equal parts. Those that count
 * go first, so together they are as long as the score. The others follow, and
 * a claim that was removed has no width.
 */
export const layClaims = (
  sheet: Sheet,
  score: keyof Scores,
  width: number,
): Segment[] => {
  const { claims, edits } = sheet
  const counts = COUNTS[score](sheet)
  const kept = claims.filter(({ id }) => edits[id] !== 'remove')
  const order = [
    ...kept.filter(counts),
    ...kept.filter((claim) => !counts(claim)),
  ]
  const part = kept.length > 0 ? width / kept.length : 0
  return claims.map((claim, index) => {
    const at = order.indexOf(claim)
    return {
      id: claim.id,
      number: index + 1,
      x: at < 0 ? width : at * part,
      width: at < 0 ? 0 : part,
      isCounted: counts(claim),
    }
  })
}

export const formatScore = (value: number, locale: Locale): string =>
  formatNumber(value, locale, 2)

/**
 * The number of a claim goes near the start of its part, or near the end when
 * a line would cross it there. Up to five claims, one of the two is always free.
 */
export const placeNumber = (
  { x, width }: Pick<Segment, 'x' | 'width'>,
  inset: number,
  lines: readonly number[],
): number => {
  const start = x + inset
  return lines.every((line) => Math.abs(line - start) > NUMBER_ROOM)
    ? start
    : x + width - inset
}

export const drawBar = (
  sheet: Sheet,
  score: keyof Scores,
  percent: number,
  frame: BarFrame,
): BarDrawing => {
  const threshold = (percent / 100) * frame.width
  const goal = PASS * frame.width
  return {
    frame,
    height: frame.barHeight + 2 * OVERHANG,
    segments: layClaims(sheet, score, frame.width).map((segment) => ({
      ...segment,
      numberX: placeNumber(segment, frame.inset, [threshold, goal]),
    })),
    threshold,
    goal,
  }
}

/** Grounding and relevance, each with its number, its word and its bar. */
export const viewScores = (
  sheet: Sheet,
  threshold: number,
  locale: Locale,
): ScoreView[] => {
  const scores = scoreAnswer(sheet.claims, sheet.edits)
  return (['grounding', 'relevance'] as const).map((id) => {
    const isPassing = !!scores && reaches(scores[id], threshold)
    const status = scores ? (isPassing ? 'passes' : 'below') : 'noScore'
    return {
      id,
      label: CLAIM_CHECKER_TEXT[id][locale],
      value: scores ? formatScore(scores[id], locale) : '',
      status: CLAIM_CHECKER_TEXT[status][locale],
      isPassing,
      narrow: drawBar(sheet, id, threshold, BAR_FRAMES.narrow),
      wide: drawBar(sheet, id, threshold, BAR_FRAMES.wide),
    }
  })
}
