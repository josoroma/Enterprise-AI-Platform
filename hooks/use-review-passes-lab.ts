import { useState } from 'react'

import {
  REVIEWER_TEXT,
  REVIEWERS,
  WAY_TEXT,
} from '@/lib/labs/review-passes/constants'
import type { Choice } from '@/lib/labs/review-passes/types'
import { choose, isAtStart, startReview } from '@/lib/labs/review-passes/utils'
import {
  readReview,
  viewDrawing,
  viewGoal,
  viewNote,
  viewResults,
  viewSession,
} from '@/lib/labs/review-passes/view'
import type { LabProps } from '@/lib/labs/types'

/** The review the reader asked for, and what it finds. */
export const useReviewPassesLab = ({
  spec,
  locale,
}: LabProps<'review-passes'>) => {
  const [state, setState] = useState(startReview)
  const change = (next: Partial<Choice>) => setState(choose(spec, state, next))

  return {
    ways: {
      options: spec.ways.map((id) => ({ id, text: WAY_TEXT[id][locale] })),
      value: state.way,
      onValueChange: (id: string) => {
        const way = spec.ways.find((one) => one === id)
        if (way) change({ way })
      },
    },
    reviewers: spec.assumption
      ? {
          options: REVIEWERS.map((id) => ({
            id,
            text: REVIEWER_TEXT[id][locale],
          })),
          value: state.reviewer,
          onValueChange: (id: string) => {
            const reviewer = REVIEWERS.find((one) => one === id)
            if (reviewer) change({ reviewer })
          },
        }
      : null,
    drawing: viewDrawing(spec, state, locale),
    session: viewSession(spec, state, locale),
    results: viewResults(spec, state, locale),
    reading: readReview(spec, state, locale),
    goal: viewGoal(spec, state, locale),
    note: viewNote(spec, locale),
    isAtStart: isAtStart(state),
    onRestart: () => setState(startReview()),
  }
}
