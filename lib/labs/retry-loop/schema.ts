import { z } from 'zod'

import {
  areUnique,
  demand,
  FindingSchema,
  KeySchema,
  textUpTo,
} from '@/lib/labs/settings'

/** A value has one line of its own in a paper of the drawing. */
const ValueSchema = textUpTo(14)

/** What the check says. The drawing gives it two lines. */
const ErrorSchema = textUpTo(64)

const WhySchema = textUpTo(180)

/** One line of the document. */
const LineSchema = z.strictObject({
  id: KeySchema,
  label: textUpTo(14),
  value: ValueSchema,
})

/** One field of the extraction. */
const FieldSchema = z.strictObject({
  id: KeySchema,
  /** The name in the schema: `stated_total`. */
  name: z.string().regex(/^[a-z][a-z_]{1,15}$/),
  /** The line it comes from. Left out when no line has it. */
  from: KeySchema.optional(),
  /** What the first attempt put in it. */
  value: ValueSchema,
})

/** What comes back when the reader sends something. */
const AttemptSchema = z.strictObject({
  /** The fields that change from the first attempt, by their id. */
  values: z.record(KeySchema, ValueSchema).optional(),
  /** What the check says this time. Left out when it finds nothing. */
  error: ErrorSchema.optional(),
  /** The fields that pass the check and do not say what the document says. */
  untrue: z.array(KeySchema).min(1).optional(),
  why: WhySchema,
})

const CaseSchema = z.strictObject({
  id: KeySchema,
  /** What somebody sees first: "The weights do not add up to the total". */
  happened: textUpTo(70),
  /**
   * Why it failed. A slip is in the document and was read badly. The other two
   * go to a person: the data is in a document nobody sent, or the document
   * says two things that cannot both be true.
   */
  cause: z.enum(['slip', 'absent', 'conflict']),
  document: z.array(LineSchema).min(2).max(3),
  /** The document nobody sent, which has the data. */
  elsewhere: textUpTo(16).optional(),
  fields: z.array(FieldSchema).min(2).max(3),
  /** The field the check complains about. */
  flag: KeySchema,
  error: ErrorSchema,
  same: AttemptSchema,
  again: AttemptSchema,
  exact: AttemptSchema,
  person: z.strictObject({
    /** What the person does, in a few words. */
    does: textUpTo(34),
    why: WhySchema,
  }),
})

/**
 * Failed extractions, one by one. The reader decides what goes back to the
 * model, or gives the case to a person. One choice is right for each cause.
 */
export const RetryLoopSpecSchema = z
  .strictObject({
    id: z.literal('retry-loop'),
    /** What the papers are: "Cargo list". */
    document: textUpTo(14),
    cases: z.array(CaseSchema).min(3).max(6),
    /** What to notice once every case is solved. */
    finding: FindingSchema,
  })
  .superRefine(({ cases }, context) => {
    demand(context, [[areUnique(cases), 'Each case has its own id']])
    for (const item of cases) {
      const { id, cause, document, elsewhere, fields, flag } = item
      const attempts = [item.same, item.again, item.exact]
      const hasField = (key: string) => fields.some((field) => field.id === key)
      demand(context, [
        [
          areUnique(document) && areUnique(fields),
          `${id}: each line and each field has its own id`,
        ],
        [
          fields.every(
            ({ from }) =>
              from === undefined || document.some((line) => line.id === from),
          ),
          `${id}: a field comes from a line that exists`,
        ],
        [hasField(flag), `${id}: the check complains about a field it has`],
        [
          attempts.every(({ values = {}, untrue = [] }) =>
            [...Object.keys(values), ...untrue].every(hasField),
          ),
          `${id}: an attempt changes fields that exist`,
        ],
        [
          (elsewhere !== undefined) === (cause === 'absent'),
          `${id}: only data that is absent is in another document`,
        ],
        [
          elsewhere === undefined || document.length < 3,
          `${id}: the document nobody sent takes the place of a line`,
        ],
      ])
    }
  })
export type RetryLoopSpec = z.infer<typeof RetryLoopSpecSchema>
