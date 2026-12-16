import { z } from 'zod'

import {
  areUnique,
  demand,
  FindingSchema,
  KeySchema,
  textUpTo,
} from '@/lib/labs/settings'

/** The place of a finding in the week. No two share one, so it is also its id. */
const PlaceSchema = z.int().min(1).max(40)

const ReportedSchema = z.discriminatedUnion('kind', [
  z.strictObject({
    kind: z.literal('serious'),
    at: PlaceSchema,
    /** What breaks, named when nobody gets to see it. */
    text: textUpTo(60),
  }),
  z.strictObject({ kind: z.literal('minor'), at: PlaceSchema }),
  z.strictObject({ kind: z.literal('false'), at: PlaceSchema }),
])

const CategorySchema = z.strictObject({
  id: KeySchema,
  name: textUpTo(24),
  /** In the order in which the team reads them. */
  findings: z.array(ReportedSchema).min(2).max(15),
})

/** A general sentence for the whole prompt: "Be conservative". */
const LineSchema = z.strictObject({
  id: KeySchema,
  label: textUpTo(26),
  /** The places of the findings the review keeps to itself because of it. */
  hides: z.array(PlaceSchema).min(1),
})

/** One way to write the instruction of the noisy category. */
const WordingSchema = z.strictObject({
  id: KeySchema,
  text: textUpTo(130),
  /** The places, in that category, the review still reports. */
  keeps: z.array(PlaceSchema).min(1),
  /** Why it works or does not. */
  why: textUpTo(150),
})

/**
 * A week of findings from an automatic review. A team reads them in order and
 * stops at one false alarm too many. The reader turns categories off today, and
 * rewrites the noisy one later.
 */
export const ReviewFindingsSpecSchema = z
  .strictObject({
    id: z.literal('review-findings'),
    /** The false alarm at which the team stops reading. */
    patience: z.int().min(3).max(8),
    categories: z.array(CategorySchema).min(3).max(5),
    /** The category with most of the false alarms. */
    noisy: KeySchema,
    lines: z.array(LineSchema).min(1).max(2),
    wordings: z.array(WordingSchema).min(2).max(4),
    /** The two cases: without time to rewrite anything, and with it. */
    today: textUpTo(130),
    later: textUpTo(130),
    /** What to notice once both are solved. */
    finding: FindingSchema,
  })
  .superRefine(({ categories, noisy, lines, wordings }, context) => {
    const places = categories.flatMap(({ findings }) =>
      findings.map(({ at }) => at),
    )
    const loud = categories.find(({ id }) => id === noisy)
    const inNoisy = new Set(loud?.findings.map(({ at }) => at))
    demand(context, [
      [areUnique(categories), 'Each category has its own id'],
      [areUnique(lines), 'Each general sentence has its own id'],
      [areUnique(wordings), 'Each wording has its own id'],
      [loud !== undefined, 'The noisy category exists'],
      [
        new Set(places).size === places.length &&
          Math.max(...places) === places.length,
        'The findings fill the places of the week, one in each',
      ],
      [places.length % 5 === 0, 'Every day of the week has as many findings'],
      [
        categories.every(({ findings }) =>
          findings.every(({ at }, index) => {
            const before = findings[index - 1]
            return before === undefined || before.at < at
          }),
        ),
        'The findings of a category go in order',
      ],
      [
        lines.every(({ hides }) => hides.every((at) => places.includes(at))),
        'A general sentence hides findings that exist',
      ],
      [
        wordings.every(({ keeps }) => keeps.every((at) => inNoisy.has(at))),
        'A wording keeps findings of the noisy category',
      ],
    ])
  })
export type ReviewFindingsSpec = z.infer<typeof ReviewFindingsSpecSchema>
