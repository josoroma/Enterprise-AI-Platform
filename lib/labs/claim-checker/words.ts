import type { Locale } from '@/lib/i18n/types'
import { fillText } from '@/lib/i18n/utils'
import { formatScore, layClaims } from '@/lib/labs/claim-checker/bars'
import { CLAIM_CHECKER_TEXT, PASS } from '@/lib/labs/claim-checker/constants'
import type {
  CheckerState,
  Claim,
  ClaimStatus,
  Mark,
  Scores,
} from '@/lib/labs/claim-checker/types'
import {
  answerFor,
  countChecked,
  isAllChecked,
  isChecked,
  isSent,
  isWhole,
  letterOf,
  listMarks,
  numberOf,
  readSheet,
  scoreAnswer,
  statusOf,
} from '@/lib/labs/claim-checker/utils'
import type { ClaimCheckerSpec } from '@/lib/labs/schema'
import type { LabGoalProps } from '@/lib/labs/types'

type TextId = keyof typeof CLAIM_CHECKER_TEXT

const speak =
  (locale: Locale) =>
  (id: TextId, values: Record<string, string | number> = {}): string =>
    fillText(CLAIM_CHECKER_TEXT[id][locale], values)

const STATES = {
  unchecked: 'stateUnchecked',
  supported: 'stateSupported',
  contradicted: 'stateContradicted',
  'not-found': 'stateNotFound',
  corrected: 'stateCorrected',
  removed: 'stateRemoved',
} satisfies Record<ClaimStatus, TextId>

const OUTCOMES = {
  supported: 'isSupported',
  contradicted: 'isContradicted',
  'not-found': 'isNotFound',
  corrected: 'isCorrected',
  removed: 'isRemoved',
} satisfies Record<Exclude<ClaimStatus, 'unchecked'>, TextId>

/** The line over the buttons says the same hint in fewer words. */
const MISSES = {
  sameNote: 'missFact',
  readAgain: 'missNote',
  search: 'missSentence',
  missing: 'missNothing',
} satisfies Partial<Record<TextId, TextId>>

/** What helps after a wrong answer, without saying the right one. */
const hintAfter = (
  state: CheckerState,
  { id, passage }: Claim,
): keyof typeof MISSES => {
  if (!passage) return (state.tries[id] ?? 0) > 1 ? 'missing' : 'search'
  return answerFor(state, id).passage === passage ? 'sameNote' : 'readAgain'
}

/** One or two words beside a claim. Being off topic only counts with scores. */
export const describeState = (
  status: ClaimStatus,
  { isOffTopic }: Claim,
  { stage }: CheckerState,
  locale: Locale,
): string =>
  CLAIM_CHECKER_TEXT[
    stage === 'scores' && status === 'supported' && isOffTopic
      ? 'stateOffTopic'
      : STATES[status]
  ][locale]

export const describeTask = (
  spec: ClaimCheckerSpec,
  state: CheckerState,
  locale: Locale,
): string => {
  const { passages, old } = readSheet(spec, state)
  const task = {
    check: 'task',
    scores: 'taskScores',
    outdated: 'taskOutdated',
  } satisfies Record<CheckerState['stage'], TextId>
  return speak(locale)(task[state.stage], { letter: letterOf(passages, old) })
}

/** The line over the buttons: what is asked, or how the claim turned out. */
export const describePrompt = (
  spec: ClaimCheckerSpec,
  state: CheckerState,
  locale: Locale,
): string => {
  const say = speak(locale)
  const { current, passages, edits } = readSheet(spec, state)
  const letter = letterOf(passages, current.passage)
  if (state.stage === 'outdated') return say('isOutdated', { letter })
  const status = statusOf(state, current, edits)
  if (status === 'supported' && state.stage === 'scores' && current.isOffTopic)
    return say('isOffTopic')
  if (status !== 'unchecked') return say(OUTCOMES[status], { letter })
  const answer = answerFor(state, current.id)
  if (isWhole(answer)) return say(MISSES[hintAfter(state, current)], { letter })
  if (answer.passage)
    return say('askNote', { letter: letterOf(passages, answer.passage) })
  if (answer.verdict === 'supported') return say('askSupported')
  if (answer.verdict === 'contradicted') return say('askContradicted')
  return say('ask')
}

const describeCheck = (
  spec: ClaimCheckerSpec,
  state: CheckerState,
  locale: Locale,
): string => {
  const say = speak(locale)
  const { claims, passages, current } = readSheet(spec, state)
  const answer = answerFor(state, current.id)
  if (isChecked(state, current)) return current.why[locale]
  if (isWhole(answer))
    return say(hintAfter(state, current), {
      letter: letterOf(passages, current.passage),
    })
  if (answer.passage)
    return say('needsVerdict', { letter: letterOf(passages, answer.passage) })
  if (answer.verdict)
    return say(
      answer.verdict === 'supported' ? 'needsSupport' : 'needsContradiction',
    )
  const done = countChecked(spec, state)
  const total = claims.length
  return done === 0
    ? say('before', { n: total })
    : say('progress', { done, total, n: numberOf(claims, current.id) })
}

/** What the claim on screen does to the scores. */
const describeClaim = (
  spec: ClaimCheckerSpec,
  state: CheckerState,
  locale: Locale,
): string => {
  const { claims, passages, current, edits } = readSheet(spec, state)
  if (state.stage === 'outdated') return current.why[locale]
  const status = statusOf(state, current, edits)
  if (status === 'removed' || status === 'unchecked') return ''
  const texts = {
    supported: current.isOffTopic ? 'lowersOffTopic' : 'countsInBoth',
    contradicted: 'lowersContradicted',
    'not-found': 'lowersNotFound',
    corrected: 'corrected',
  } satisfies Record<typeof status, TextId>
  return speak(locale)(texts[status], {
    n: numberOf(claims, current.id),
    letter: letterOf(passages, current.passage),
  })
}

export const describeReading = (
  spec: ClaimCheckerSpec,
  state: CheckerState,
  locale: Locale,
): string => {
  if (state.stage === 'check') return describeCheck(spec, state, locale)
  const say = speak(locale)
  const { claims, edits } = readSheet(spec, state)
  const scores = scoreAnswer(claims, edits)
  if (!scores) return say('nothingLeft')
  return [
    say('scores', {
      g: formatScore(scores.grounding, locale),
      r: formatScore(scores.relevance, locale),
      t: formatScore(state.threshold / 100, locale),
      sent: say(isSent(scores, state.threshold) ? 'isSent' : 'isNotSent'),
    }),
    describeClaim(spec, state, locale),
  ]
    .filter(Boolean)
    .join(' ')
}

/** Without scores the goal is the claims. With them, it is both scores. */
export const describeGoal = (
  spec: ClaimCheckerSpec,
  state: CheckerState,
  locale: Locale,
): Pick<LabGoalProps, 'reached' | 'text' | 'hint'> => {
  const say = speak(locale)
  const n = spec.claims.length
  if (!spec.scores) {
    const reached = isAllChecked(spec, state)
    return {
      reached,
      text: reached ? spec.finding[locale] : say('goal', { n }),
    }
  }
  if (!state.isMet)
    return {
      reached: false,
      text: say('goalScores', { n: formatScore(PASS, locale) }),
      hint: state.stage === 'check' ? say('hintScores', { n }) : undefined,
    }
  return {
    reached: true,
    text: state.hasSwitched ? spec.finding[locale] : say('metScores'),
  }
}

const PICTURES = {
  supported: 'pictureSupported',
  contradicted: 'pictureContradicted',
  loose: 'pictureLoose',
  snapped: 'pictureSnapped',
  waiting: 'pictureWaiting',
} satisfies Record<Mark['kind'], TextId>

/** The threads in words, for readers who do not see them. */
export const describeThreads = (
  spec: ClaimCheckerSpec,
  state: CheckerState,
  locale: Locale,
): string => {
  const say = speak(locale)
  const { claims, passages } = readSheet(spec, state)
  const marks = listMarks(spec, state)
  const bare = claims.flatMap(({ id }, index) =>
    marks.some(({ claim }) => claim === id) ? [] : [index + 1],
  )
  const parts = [
    ...marks.map(({ claim, passage, kind }) =>
      say(PICTURES[kind], {
        n: numberOf(claims, claim),
        letter: letterOf(passages, passage),
      }),
    ),
    ...(bare.length > 0 ? [say('pictureNone', { list: bare.join(', ') })] : []),
  ]
  return say('picture', { parts: parts.join(' ') })
}

/** The bars in words. */
export const describeBars = (
  spec: ClaimCheckerSpec,
  state: CheckerState,
  locale: Locale,
): string => {
  const say = speak(locale)
  const sheet = readSheet(spec, state)
  const scores = scoreAnswer(sheet.claims, sheet.edits)
  const line = (id: keyof Scores): string => {
    const segments = layClaims(sheet, id, 1).filter(({ width }) => width > 0)
    const list = (isCounted: boolean) =>
      segments
        .filter((segment) => segment.isCounted === isCounted)
        .map(({ number }) => number)
        .join(', ') || say('none')
    return say('pictureScore', {
      score: say(id),
      value: scores ? formatScore(scores[id], locale) : say('noScore'),
      on: list(true),
      off: list(false),
    })
  }
  return [
    line('grounding'),
    line('relevance'),
    say('pictureMarks', {
      t: formatScore(state.threshold / 100, locale),
      goal: formatScore(PASS, locale),
    }),
  ].join(' ')
}
