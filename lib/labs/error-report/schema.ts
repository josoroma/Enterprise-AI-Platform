import { z } from 'zod'

import {
  areUnique,
  demand,
  FindingSchema,
  KeySchema,
  textUpTo,
} from '@/lib/labs/settings'

/** A name or a value that is code, so it is the same in both editions. */
const code = (max: number) => z.string().trim().min(1).max(max)

/** The glyph at the end of a road. */
const IconSchema = z.enum([
  'accept',
  'repeat',
  'edit',
  'explain',
  'person',
  'stop',
  'detour',
])

/** One thing the receiver can do next. It is a road in the drawing. */
const MoveSchema = z.strictObject({
  id: KeySchema,
  icon: IconSchema,
  /** In the present: "Repeats the same call". */
  label: textUpTo(25),
  /** How many times it goes and comes back, when going does not help. */
  tries: z.int().min(2).max(4).optional(),
})

const ClosesSchema = z.array(KeySchema)

/** A field whose value is one of a few codes: `errorCategory`. */
const ChoiceFieldSchema = z.strictObject({
  kind: z.literal('choice'),
  id: KeySchema,
  name: code(18),
  /** What the receiver does not know without it: "What kind of problem?" */
  asks: textUpTo(40),
  /** The code there is while nobody says: `unavailable`. */
  without: code(14).optional(),
  options: z
    .array(
      z.strictObject({
        id: KeySchema,
        code: code(14),
        /** What the value tells the receiver. */
        means: textUpTo(48),
        /** The roads that stop making sense. */
        closes: ClosesSchema.min(1),
      }),
    )
    .min(2)
    .max(4),
})

/** A field with a text of its own in each case: `message`. */
const TextFieldSchema = z.strictObject({
  kind: z.literal('text'),
  id: KeySchema,
  name: code(18),
  asks: textUpTo(40),
  /** What it says while nobody explains: `Operation failed`. */
  without: code(24).optional(),
  closes: ClosesSchema,
})

const FieldSchema = z.discriminatedUnion('kind', [
  ChoiceFieldSchema,
  TextFieldSchema,
])

/** Where a road ends. */
const EndSchema = z.strictObject({
  /** What somebody reads because of it: a customer, or whoever opens a report. */
  says: textUpTo(130),
  /** Why it ends like that. */
  why: textUpTo(130),
})

const CaseSchema = z.strictObject({
  id: KeySchema,
  /** What really happened. The reader knows it and the receiver does not. */
  happened: textUpTo(130),
  /** The road that fits what happened. */
  right: KeySchema,
  /** The option that is true of each choice field. Empty when nothing failed. */
  truth: z.record(KeySchema, KeySchema),
  /** The whole result when it is not marked as an error. */
  plain: code(48),
  /** What each text field says. */
  texts: z.record(KeySchema, textUpTo(90)),
  /** Where each road ends, by its id. The right one is told with every field. */
  ends: z.record(KeySchema, EndSchema),
  /** The right road without the field that says what to do on it. */
  vague: EndSchema.optional(),
})

/**
 * Something fails, and the reader decides what the result says about it. Each
 * field closes the roads that make no sense, and the receiver takes one of
 * those left.
 */
export const ErrorReportSpecSchema = z
  .strictObject({
    id: z.literal('error-report'),
    /** A tool answers an agent, or a subagent reports to its coordinator. */
    from: z.enum(['tool', 'subagent']),
    /** The name of the tool or the subagent. */
    sender: code(22),
    /** What marks a result as an error, and the road of one without it. */
    flag: z.strictObject({
      name: code(18),
      on: code(14),
      /** Left out when the flag is just absent: `isError`. */
      off: code(14).optional(),
      move: KeySchema,
    }),
    fields: z.array(FieldSchema).min(2).max(4),
    /** The text field that says what to do on the right road. */
    detail: KeySchema,
    /** By habit: the receiver takes the first one still open. */
    moves: z.array(MoveSchema).min(4).max(5),
    /** Who reads the consequence: "The guest reads". */
    reader: textUpTo(28),
    cases: z.array(CaseSchema).min(3).max(6),
    /** What to notice once every case is solved. */
    finding: FindingSchema,
    /** Which names are a standard and which a habit, for the last note. */
    note: textUpTo(200),
  })
  .superRefine(({ flag, fields, detail, moves, cases }, context) => {
    const roads = new Set(moves.map(({ id }) => id))
    const choices = fields.filter((field) => field.kind === 'choice')
    const texts = fields.filter((field) => field.kind === 'text')
    const closed = fields.flatMap((field) =>
      field.kind === 'choice'
        ? field.options.flatMap(({ closes }) => closes)
        : field.closes,
    )
    const has = (record: object, items: readonly { id: string }[]) =>
      Object.keys(record).length === items.length &&
      items.every(({ id }) => id in record)
    demand(context, [
      [areUnique(moves), 'Each road has its own id'],
      [areUnique(fields), 'Each field has its own id'],
      [areUnique(cases), 'Each case has its own id'],
      [
        choices.every(({ options }) => areUnique(options)),
        'Each option of a field has its own id',
      ],
      [roads.has(flag.move), 'The road without the flag exists'],
      [closed.every((id) => roads.has(id)), 'Fields close roads that exist'],
      [
        !closed.includes(flag.move),
        'The flag already closes the road of a result without it',
      ],
      [
        texts.some(({ id }) => id === detail),
        'The field that says what to do is a text',
      ],
    ])
    for (const { id, right, truth, texts: said, ends, vague } of cases)
      demand(context, [
        [roads.has(right), `${id}: the right road exists`],
        [has(ends, moves), `${id}: every road has an end`],
        [has(said, texts), `${id}: every text field says something`],
        [
          right === flag.move
            ? Object.keys(truth).length === 0
            : has(truth, choices) &&
              choices.every(({ id: field, options }) =>
                options.some((option) => option.id === truth[field]),
              ),
          `${id}: a failure says what is true of each field, and nothing else does`,
        ],
        [
          (vague === undefined) === (right === flag.move),
          `${id}: only a failure has a right road taken without the details`,
        ],
      ])
  })
export type ErrorReportSpec = z.infer<typeof ErrorReportSpecSchema>
