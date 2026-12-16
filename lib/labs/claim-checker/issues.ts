import { PASS } from '@/lib/labs/claim-checker/constants'
import { scoreAnswer } from '@/lib/labs/claim-checker/utils'
import { unmet } from '@/lib/labs/rules'
import type { ClaimCheckerSpec } from '@/lib/labs/schema'

export const claimCheckerIssues = ({
  claims,
  scores,
}: ClaimCheckerSpec): string[] => {
  const first = scoreAnswer(claims, {})
  return unmet([
    [
      !scores ||
        (first !== undefined &&
          first.grounding < PASS &&
          first.relevance < PASS),
      'Both scores start below the line',
    ],
    [
      !scores ||
        claims.some(
          ({ verdict, isOffTopic }) => verdict === 'supported' && !isOffTopic,
        ),
      'Some claim is supported and answers the question, so both can reach 1',
    ],
  ])
}
