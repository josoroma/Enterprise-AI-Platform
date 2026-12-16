import { z } from 'zod'

import { MOMENTS, SPAN } from '@/lib/labs/batch-planner/constants'
import {
  areUnique,
  demand,
  FindingSchema,
  KeySchema,
  textUpTo,
} from '@/lib/labs/settings'

/** How long a job can take, from the moment its request arrives. */
const DeadlineSchema = z.strictObject({
  value: z.int().min(1).max(72),
  unit: z.enum(['minute', 'hour']),
})

const CaseSchema = z.strictObject({
  id: KeySchema,
  /** The job and its deadline, as the reader is told: "Deadline: 40 hours". */
  job: textUpTo(130),
  deadline: DeadlineSchema,
  /** Why it waits for a batch or cannot, shown once it is solved. */
  why: textUpTo(130),
})

/**
 * Jobs to send in batches or one by one. The right way is not in the settings:
 * the logic finds the longest interval that meets each deadline, if any does.
 */
export const BatchPlannerSpecSchema = z
  .strictObject({
    id: z.literal('batch-planner'),
    /** Hours between one batch and the next, from short to long. */
    intervals: z.array(z.int().min(1).max(48)).min(3).max(5),
    /** The interval each job starts with. */
    start: z.int(),
    cases: z.array(CaseSchema).min(3).max(5),
    finding: FindingSchema,
  })
  .superRefine(({ intervals, start, cases }, context) =>
    demand(context, [
      [areUnique(cases), 'Each case has an id of its own'],
      [
        intervals.every((hours, at) => hours > (intervals[at - 1] ?? 0)),
        'The intervals go up',
      ],
      [intervals.includes(start), 'The start is one of the intervals'],
      [
        cases.every(
          ({ deadline: { value, unit } }) =>
            unit === 'minute' || Math.max(...MOMENTS) + value <= SPAN,
        ),
        'Every deadline fits in the drawing',
      ],
    ]),
  )
export type BatchPlannerSpec = z.infer<typeof BatchPlannerSpecSchema>
