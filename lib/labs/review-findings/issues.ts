import { OFF } from '@/lib/labs/constants'
import type { ReviewFindingsSpec } from '@/lib/labs/review-findings/schema'
import type { ReviewState } from '@/lib/labs/review-findings/types'
import {
  isSolved,
  readWeek,
  setLine,
  setWording,
  startReview,
} from '@/lib/labs/review-findings/utils'
import { allChoices, unmet } from '@/lib/labs/rules'

/** Every general sentence with every set of categories turned off. */
export const everyToday = ({
  categories,
  lines,
}: ReviewFindingsSpec): ReviewState[] =>
  [OFF, ...lines.map(({ id }) => id)].flatMap((line) =>
    allChoices(categories.map(({ id }) => ({ id, states: ['on', OFF] }))).map(
      (choices) => ({
        ...startReview(),
        line,
        off: Object.keys(choices).filter((id) => choices[id] === OFF),
      }),
    ),
  )

export const reviewFindingsIssues = (spec: ReviewFindingsSpec): string[] => {
  const start = startReview()
  const later: ReviewState = { ...start, step: 'later' }
  const solved = everyToday(spec).filter((state) => isSolved(spec, state))
  const right = spec.wordings.filter(({ id }) =>
    isSolved(spec, setWording(spec, later, id)),
  )
  const silenced = (state: ReviewState, kind: string) =>
    readWeek(spec, state).marks.filter(
      (mark) => mark.kind === kind && mark.status === 'hidden',
    ).length
  const firstStop = readWeek(spec, start).stopAt
  return unmet([
    [firstStop !== null, 'At the start the team stops reading'],
    [
      readWeek(spec, start).marks.some(
        ({ kind, status }) => kind === 'serious' && status === 'unread',
      ),
      'At the start a serious bug is left unread',
    ],
    [
      solved.length === 1 &&
        solved[0]?.line === OFF &&
        solved[0].off.join() === spec.noisy,
      'Today, only turning off the noisy category works',
    ],
    [
      spec.lines.every(
        ({ id }) => silenced(setLine(spec, start, id), 'serious') === 1,
      ),
      'Each general sentence silences one serious bug',
    ],
    [
      spec.lines.every(({ id }) => {
        const { stopAt } = readWeek(spec, setLine(spec, start, id))
        return stopAt !== null && firstStop !== null && stopAt >= firstStop
      }),
      'A general sentence does not bring the readers back',
    ],
    [right.length === 1, 'Later, one wording works'],
    [
      right.every(
        ({ id }) => silenced(setWording(spec, later, id), 'minor') === 0,
      ),
      'The right wording keeps every real finding',
    ],
  ])
}
