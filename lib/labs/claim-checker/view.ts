import type { Locale, Localized } from '@/lib/i18n/types'
import { fillText, pick } from '@/lib/i18n/utils'
import { formatScore, viewScores } from '@/lib/labs/claim-checker/bars'
import { CLAIM_CHECKER_TEXT, PASS } from '@/lib/labs/claim-checker/constants'
import { drawThreads } from '@/lib/labs/claim-checker/threads'
import type {
  CheckerState,
  Claim,
  ClaimCheckerView,
  Places,
} from '@/lib/labs/claim-checker/types'
import {
  answerFor,
  countChecked,
  isSent,
  letterOf,
  listMarks,
  lookOfNote,
  numberOf,
  readSheet,
  scoreAnswer,
  statusOf,
  stepAhead,
} from '@/lib/labs/claim-checker/utils'
import {
  describeBars,
  describeGoal,
  describePrompt,
  describeReading,
  describeState,
  describeTask,
  describeThreads,
} from '@/lib/labs/claim-checker/words'
import type { ClaimCheckerSpec } from '@/lib/labs/schema'

/** Everything on screen, from the settings and what the reader did. */
export const viewChecker = (
  spec: ClaimCheckerSpec,
  state: CheckerState,
  places: Places | null,
  locale: Locale,
): ClaimCheckerView => {
  const say = (
    text: Localized,
    values: Record<string, string | number> = {},
  ): string => fillText(pick(text, locale), values)
  const TEXT = CLAIM_CHECKER_TEXT
  const isChecking = state.stage === 'check'

  const sheet = readSheet(spec, state)
  const { claims, passages, current, edits } = sheet
  const answer = answerFor(state, current.id)
  const status = statusOf(state, current, edits)
  const isOpen = status === 'unchecked'
  const n = numberOf(claims, current.id)
  const step = stepAhead(spec, state)
  const goesOut = isSent(scoreAnswer(claims, edits), state.threshold)

  const textOf = ({ id, text, correction }: Claim): string =>
    say(edits[id] === 'correct' && correction ? correction : text)

  return {
    task: describeTask(spec, state, locale),
    request: say(spec.question),
    stepper: {
      count: say(isChecking ? TEXT.countChecked : TEXT.countOnly, {
        n,
        total: claims.length,
        done: countChecked(spec, state),
      }),
      text: textOf(current),
      isAlone: claims.length === 1,
      back: claims[n - 2]?.id ?? null,
      forward: claims[n]?.id ?? null,
    },
    claims: claims.map((claim, index) => {
      const look = statusOf(state, claim, edits)
      return {
        id: claim.id,
        number: index + 1,
        text: textOf(claim),
        status: look,
        state: describeState(look, claim, state, locale),
      }
    }),
    current: current.id,
    prompt: {
      number: n,
      status,
      text: describePrompt(spec, state, locale),
      isOpen,
      verdict: answer.verdict,
      edit:
        state.stage === 'scores'
          ? {
              label: say(TEXT.edit, { n }),
              value: edits[current.id] ?? 'keep',
              options: (current.correction
                ? (['keep', 'correct', 'remove'] as const)
                : (['keep', 'remove'] as const)
              ).map((value) => ({ value, label: say(TEXT[value]) })),
            }
          : null,
      next: step ? { label: say(TEXT[step.label]), isMain: step.isMain } : null,
      isSettled: isChecking && !isOpen,
    },
    scores: isChecking
      ? null
      : {
          isSent: goesOut,
          status: say(goesOut ? TEXT.sent : TEXT.notSent),
          picture: describeBars(spec, state, locale),
          scores: viewScores(sheet, state.threshold, locale),
          goal: say(TEXT.goalMark, { n: formatScore(PASS, locale) }),
          threshold: state.threshold,
          display: formatScore(state.threshold / 100, locale),
        },
    notes: passages.map(({ id, title, text }) => ({
      id,
      letter: letterOf(passages, id),
      title: say(title),
      text: say(text),
      tag: id === sheet.old ? say(TEXT.outOfDate) : null,
      look: lookOfNote(spec, state, id),
      isPicked: isOpen && answer.passage === id,
      isOpen,
      hasMoved: state.hasSwitched,
    })),
    threads: drawThreads(listMarks(spec, state), places),
    picture: describeThreads(spec, state, locale),
    goal: describeGoal(spec, state, locale),
    reading: describeReading(spec, state, locale),
    simulated: [TEXT.simulated, ...(spec.scores ? [TEXT.simulatedScores] : [])]
      .map((text) => say(text))
      .join(' '),
    canRestart: state.isMet,
  }
}
