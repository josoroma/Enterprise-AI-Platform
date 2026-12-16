import { z } from 'zod'

import {
  BANDS,
  CONFIDENCE,
  MOST,
  PER_GROUP,
} from '@/lib/labs/confidence-review/constants'
import {
  areUnique,
  demand,
  FindingSchema,
  KeySchema,
  textUpTo,
} from '@/lib/labs/settings'

/** How many were right and how many wrong, among those with one confidence. */
const BandSchema = z.tuple([
  z.int().min(0).max(MOST.right),
  z.int().min(0).max(MOST.wrong),
])

/** A type of document or a field, with its own relation to the confidence. */
const GroupSchema = z.strictObject({
  id: KeySchema,
  name: textUpTo(22),
  /** How many come in a week. */
  volume: z.int().positive().multipleOf(PER_GROUP),
  /** What a person finds when checking 50 of them, from 60% to 95% sure. */
  bands: z.array(BandSchema).length(BANDS),
  /** What happens outside the office when too many mistakes pass. */
  harm: textUpTo(110).optional(),
})

/**
 * A week of extracted fields in a few groups. The reader chooses which ones to
 * check and from which confidence a field passes without a person.
 */
export const ConfidenceReviewSpecSchema = z
  .strictObject({
    id: z.literal('confidence-review'),
    /** What the groups are: types of form, or fields of several documents. */
    by: z.enum(['type', 'field']),
    /** Hours of review there are in a week, and what a person checks in one. */
    hours: z.int().positive(),
    perHour: z.int().positive(),
    /** The most mistakes that may pass in any group, in every 100. */
    limit: z.int().min(1).max(10),
    /** The threshold everybody uses before looking. */
    start: z
      .int()
      .min(CONFIDENCE.min)
      .max(CONFIDENCE.max)
      .multipleOf(CONFIDENCE.step),
    groups: z.array(GroupSchema).min(3).max(4),
    /** What to notice once every group is under the limit. */
    finding: FindingSchema,
  })
  .superRefine(({ groups }, context) => {
    demand(context, [
      [areUnique(groups), 'Each group has its own id'],
      ...groups.map(
        ({ id, bands }) =>
          [
            bands.flat().reduce((sum, count) => sum + count, 0) === PER_GROUP,
            `${id}: the bands add up to ${PER_GROUP}`,
          ] as const,
      ),
    ])
  })
export type ConfidenceReviewSpec = z.infer<typeof ConfidenceReviewSpecSchema>
