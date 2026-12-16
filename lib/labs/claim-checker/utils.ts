import { nextLeft } from '@/lib/labs/cases'
import { OLD_ANSWER, PASS, THRESHOLD } from '@/lib/labs/claim-checker/constants'
import type {
  Answer,
  CheckerState,
  Claim,
  ClaimStatus,
  Edit,
  Mark,
  NoteView,
  Scores,
  Sheet,
  Step,
  Verdict,
} from '@/lib/labs/claim-checker/types'
import type { ClaimCheckerSpec } from '@/lib/labs/schema'

const NO_ANSWER: Answer = { verdict: null, passage: null }

const isKept = (edits: Record<string, Edit>) => (claim: Claim) =>
  edits[claim.id] !== 'remove'

/** A corrected claim counts as a supported one. */
export const isGrounded = (
  { id, verdict }: Claim,
  edits: Record<string, Edit>,
): boolean => verdict === 'supported' || edits[id] === 'correct'

/**
 * Two shares of the claims still in the answer: those a passage supports, and
 * those that answer the question.
 */
export const scoreAnswer = (
  claims: readonly Claim[],
  edits: Record<string, Edit>,
): Scores | undefined => {
  const kept = claims.filter(isKept(edits))
  if (kept.length === 0) return undefined
  const share = (count: number) => count / kept.length
  return {
    grounding: share(kept.filter((claim) => isGrounded(claim, edits)).length),
    relevance: share(kept.filter(({ isOffTopic }) => !isOffTopic).length),
  }
}

/** Compared in hundredths, as the reader sees both numbers. */
export const reaches = (score: number, threshold: number): boolean =>
  Math.round(score * 100) >= threshold

/** An answer goes out when neither score is under the threshold. */
export const isSent = (
  scores: Scores | undefined,
  threshold: number,
): boolean =>
  scores !== undefined &&
  reaches(scores.grounding, threshold) &&
  reaches(scores.relevance, threshold)

/** Saying that a note settles it takes the note. */
export const isWhole = ({ verdict, passage }: Answer): boolean =>
  verdict === 'not-found' || (verdict !== null && passage !== null)

export const isRight = (claim: Claim, { verdict, passage }: Answer): boolean =>
  verdict === claim.verdict && passage === (claim.passage ?? null)

export const answerFor = ({ answers }: CheckerState, id: string): Answer =>
  answers[id] ?? NO_ANSWER

export const isChecked = (state: CheckerState, claim: Claim): boolean =>
  isRight(claim, answerFor(state, claim.id))

export const countChecked = (
  { claims }: ClaimCheckerSpec,
  state: CheckerState,
): number => claims.filter((claim) => isChecked(state, claim)).length

export const isAllChecked = (
  spec: ClaimCheckerSpec,
  state: CheckerState,
): boolean => countChecked(spec, state) === spec.claims.length

export const startChecker = ({ claims }: ClaimCheckerSpec): CheckerState => ({
  stage: 'check',
  claim: claims[0]?.id ?? '',
  answers: {},
  tries: {},
  edits: {},
  threshold: THRESHOLD.start,
  isMet: false,
  hasSwitched: false,
})

/**
 * What is on the sheet now. An old source takes the place of a note and gives
 * an answer of its own, with one claim that repeats it.
 */
export const readSheet = (
  { claims, passages, scores }: ClaimCheckerSpec,
  { stage, claim, edits }: CheckerState,
): Sheet => {
  const old = stage === 'outdated' ? scores?.outdated : undefined
  if (old) {
    const only: Claim = {
      id: OLD_ANSWER,
      text: old.claim,
      verdict: 'supported',
      passage: old.passage,
      why: old.why,
    }
    return {
      claims: [only],
      passages: passages.map((passage) =>
        passage.id === old.passage
          ? { id: passage.id, title: old.title, text: old.text }
          : passage,
      ),
      edits: {},
      current: only,
      old: old.passage,
    }
  }
  const current = claims.find(({ id }) => id === claim) ?? claims[0]
  if (!current) throw new Error('An answer has at least one claim')
  return { claims, passages, edits, current, old: null }
}

export const chooseClaim = (
  state: CheckerState,
  claim: string,
): CheckerState => ({ ...state, claim })

/** A claim that is checked stays as it is. */
const answerClaim = (
  spec: ClaimCheckerSpec,
  state: CheckerState,
  answer: Answer,
): CheckerState => {
  const { current } = readSheet(spec, state)
  if (isChecked(state, current)) return state
  const isMiss = isWhole(answer) && !isRight(current, answer)
  return {
    ...state,
    answers: { ...state.answers, [current.id]: answer },
    tries: isMiss
      ? { ...state.tries, [current.id]: (state.tries[current.id] ?? 0) + 1 }
      : state.tries,
  }
}

/** The note stays chosen, so a second look at it takes one press. */
export const chooseVerdict = (
  spec: ClaimCheckerSpec,
  state: CheckerState,
  verdict: Verdict,
): CheckerState =>
  answerClaim(spec, state, {
    verdict,
    passage:
      verdict === 'not-found' ? null : answerFor(state, state.claim).passage,
  })

/** Pointing at a note takes back that none says anything. */
export const choosePassage = (
  spec: ClaimCheckerSpec,
  state: CheckerState,
  passage: string,
): CheckerState => {
  const { verdict } = answerFor(state, state.claim)
  return answerClaim(spec, state, {
    verdict: verdict === 'not-found' ? null : verdict,
    passage,
  })
}

/** The next claim left to check. */
export const nextUnchecked = (
  { claims }: ClaimCheckerSpec,
  state: CheckerState,
): string | null =>
  nextLeft(claims, state.claim, (claim) => isChecked(state, claim))

/** Opens on a claim that fails, where there is something to do. */
export const openScores = (
  { claims }: ClaimCheckerSpec,
  state: CheckerState,
): CheckerState => ({
  ...state,
  stage: 'scores',
  claim:
    claims.find(({ verdict }) => verdict !== 'supported')?.id ?? state.claim,
})

/** The goal stays met, whatever the reader tries next. */
export const editClaim = (
  { claims }: ClaimCheckerSpec,
  state: CheckerState,
  edit: Edit,
): CheckerState => {
  const edits = { ...state.edits, [state.claim]: edit }
  return {
    ...state,
    edits,
    isMet: state.isMet || isSent(scoreAnswer(claims, edits), PASS * 100),
  }
}

export const moveThreshold = (
  state: CheckerState,
  threshold: number,
): CheckerState => ({ ...state, threshold })

export const switchSource = (state: CheckerState): CheckerState => ({
  ...state,
  stage: state.stage === 'outdated' ? 'scores' : 'outdated',
  hasSwitched: true,
})

/** Where the main button goes: one claim, then the scores, then the source. */
export const stepAhead = (
  spec: ClaimCheckerSpec,
  state: CheckerState,
): Step | null => {
  if (state.stage === 'outdated')
    return { label: 'restoreSource', isMain: false, to: switchSource(state) }
  if (state.stage === 'scores')
    return state.isMet
      ? {
          label: 'changeSource',
          isMain: !state.hasSwitched,
          to: switchSource(state),
        }
      : null
  if (!isChecked(state, readSheet(spec, state).current)) return null
  const next = nextUnchecked(spec, state)
  if (next) return { label: 'next', isMain: true, to: chooseClaim(state, next) }
  return spec.scores
    ? { label: 'openScores', isMain: true, to: openScores(spec, state) }
    : { label: 'restart', isMain: false, to: startChecker(spec) }
}

export const letterOf = (
  passages: readonly { id: string }[],
  id: string | null | undefined,
): string => {
  const at = passages.findIndex((passage) => passage.id === id)
  return at < 0 ? '' : String.fromCharCode(65 + at)
}

export const numberOf = (
  claims: readonly { id: string }[],
  id: string,
): number => claims.findIndex((claim) => claim.id === id) + 1

/** How a claim stands. Nothing tells them apart before they are checked. */
export const statusOf = (
  state: CheckerState,
  claim: Claim,
  edits: Record<string, Edit>,
): ClaimStatus => {
  if (state.stage === 'check' && !isChecked(state, claim)) return 'unchecked'
  if (edits[claim.id] === 'remove') return 'removed'
  if (edits[claim.id] === 'correct') return 'corrected'
  return claim.verdict
}

/**
 * How a note looks for the claim on screen. After an answer that does not hold,
 * the note the reading sends back to stands out, unless it is already chosen.
 */
export const lookOfNote = (
  spec: ClaimCheckerSpec,
  state: CheckerState,
  id: string,
): NoteView['look'] => {
  const { current, edits } = readSheet(spec, state)
  const status = statusOf(state, current, edits)
  if (status === 'unchecked') {
    const answer = answerFor(state, current.id)
    if (answer.passage === id) return 'picked'
    if (isWhole(answer)) return current.passage === id ? 'hinted' : 'plain'
    return answer.verdict ? 'open' : 'plain'
  }
  if (status === 'removed' || current.passage !== id) return 'plain'
  return status === 'contradicted' ? 'contradicted' : 'supported'
}

/** The threads on the board: the claims checked, and the try on screen. */
export const listMarks = (
  spec: ClaimCheckerSpec,
  state: CheckerState,
): Mark[] => {
  const { claims, edits, current } = readSheet(spec, state)
  return claims.flatMap((claim): Mark[] => {
    const isCurrent = claim.id === current.id
    const status = statusOf(state, claim, edits)
    const mark = (kind: Mark['kind'], passage: string | null): Mark[] => [
      { claim: claim.id, passage, kind, isCurrent },
    ]
    if (status === 'removed') return []
    if (status === 'not-found') return mark('loose', null)
    if (status === 'contradicted')
      return mark('contradicted', claim.passage ?? null)
    if (status !== 'unchecked') return mark('supported', claim.passage ?? null)
    const answer = answerFor(state, claim.id)
    if (!isCurrent || (!answer.verdict && !answer.passage)) return []
    if (!isWhole(answer)) return mark('waiting', answer.passage)
    return answer.passage ? mark('snapped', answer.passage) : []
  })
}
