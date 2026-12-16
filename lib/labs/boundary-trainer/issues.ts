import {
  LABELS_TO_CHANGE,
  MAX_STEPS,
  START,
} from '@/lib/labs/boundary-trainer/constants'
import {
  countRight,
  judge,
  settledAt,
  startTrainer,
  toRow,
  train,
} from '@/lib/labs/boundary-trainer/utils'
import { unmet } from '@/lib/labs/rules'
import type { BoundaryTrainerSpec } from '@/lib/labs/schema'

/** Some group of neighbors whose changed labels the line ends up learning. */
const canMislearn = (spec: BoundaryTrainerSpec): boolean => {
  const rows = spec.examples.map((item) => toRow(item, spec.axes))
  return rows.some((center) => {
    const changed = rows
      .map((row, index) => ({
        index,
        distance: Math.hypot(
          ...row.map((value, axis) => value - (center[axis] ?? 0)),
        ),
      }))
      .sort((a, b) => a.distance - b.distance)
      .slice(0, LABELS_TO_CHANGE)
      .map(({ index }) => index)
    const state = { ...startTrainer(spec), changed, step: MAX_STEPS }
    return judge(spec, state).hasMislearned
  })
}

export const boundaryTrainerIssues = (spec: BoundaryTrainerSpec): string[] => {
  const { axes, examples, fresh, missing } = spec
  const first = train(examples, axes)
  const done = settledAt(first, examples, axes)
  const taught = first[Math.max(done, 0)] ?? START
  const both = [...examples, ...(missing?.examples ?? [])]
  return unmet([
    [
      countRight(START, examples, axes) <= examples.length / 2 &&
        countRight(START, fresh, axes) < fresh.length,
      'The first line gets at least half of the examples wrong, and a fresh one',
    ],
    [done > 2, 'Training gets every example right, in three steps or more'],
    [
      countRight(taught, fresh, axes) === fresh.length,
      'The trained line gets every fresh case right',
    ],
    [
      !missing ||
        countRight(taught, missing.examples, axes) <=
          missing.examples.length / 2,
      'Without the missing group, the model gets at least half of it wrong',
    ],
    [
      !missing || settledAt(train(both, axes, taught), both, axes) > 0,
      'Training with both groups gets every example right',
    ],
    [
      missing !== undefined || canMislearn(spec),
      'Changing three labels that are close together misleads the line',
    ],
  ])
}
