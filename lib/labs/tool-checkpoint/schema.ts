import { z } from 'zod'

import {
  areUnique,
  demand,
  FindingSchema,
  KeySchema,
  textUpTo,
} from '@/lib/labs/settings'

/** As Claude sees it, so it is the same in both editions. */
const ToolNameSchema = z
  .string()
  .regex(/^[a-z]+(?:_[a-z]+)*$/)
  .max(16)

const ShareSchema = z.number().min(0).max(1)

/**
 * The share of conversations that go right with nothing but Claude's judgment,
 * and with the rule written in the prompt. Invented: no source gives one.
 */
const FollowsSchema = z
  .strictObject({ none: ShareSchema, prompt: ShareSchema })
  .refine(
    ({ none, prompt }) => prompt >= none,
    'Writing the rule in the prompt never makes it worse',
  )

/** What the lab says of a choice. */
const AnswerSchema = z.strictObject({
  /** Why it went that way. */
  why: textUpTo(230),
  /** What happened in one of the conversations. */
  example: textUpTo(260),
})

/** A name beside a mark of the drawing. */
const MarkSchema = textUpTo(16)

const common = {
  id: KeySchema,
  rule: textUpTo(90),
  /** Ends "In 4 of 40 conversations, …", with what goes wrong. */
  harm: textUpTo(80),
  /** What is counted in each batch: "Unverified refunds". */
  record: textUpTo(40),
}

/** A call that has to meet a condition before its tool runs. */
const GuardRuleSchema = z
  .strictObject({
    kind: z.literal('guard'),
    ...common,
    tool: ToolNameSchema,
    /** The share of conversations the rule is about. */
    concerns: ShareSchema.default(1),
    follows: FollowsSchema,
    /** The call that meets the rule. */
    next: z.strictObject({
      tool: ToolNameSchema,
      /** Whether the first call comes after it, or never. */
      comesBack: z.boolean(),
    }),
    /** What Claude reads when its call is blocked. */
    message: z.strictObject({ bare: textUpTo(40), clear: textUpTo(120) }),
    /** With a bare message, the share that still finds what to do. */
    guesses: ShareSchema,
    /** Ends the same sentence as `harm`, for a blocked call with no way on. */
    stuck: textUpTo(80),
    names: z.strictObject({
      open: MarkSchema,
      done: MarkSchema,
      harm: MarkSchema,
      stuck: MarkSchema,
    }),
    answers: z.strictObject({
      none: AnswerSchema,
      prompt: AnswerSchema,
      bare: AnswerSchema,
      clear: AnswerSchema,
      after: AnswerSchema,
    }),
  })
  .superRefine(({ tool, next, message, follows }, context) =>
    demand(context, [
      [tool !== next.tool, 'The next step is another tool'],
      [
        [message.clear.es, message.clear.en].every((text) =>
          text.includes(next.tool),
        ),
        'The clear message names the tool that comes next',
      ],
      [follows.prompt < 1, 'A rule in the prompt is not a guarantee'],
    ]),
  )

/** A result that has to change before Claude reads it. */
const CleanRuleSchema = z.strictObject({
  kind: z.literal('clean'),
  ...common,
  formats: z
    .array(
      z.strictObject({
        tool: ToolNameSchema,
        /** The same value as each tool writes it. */
        sample: z.string().min(1).max(12),
        follows: FollowsSchema,
      }),
    )
    .length(3)
    .refine(
      (formats) => new Set(formats.map(({ sample }) => sample)).size === 3,
      'Each tool writes it in a way of its own',
    ),
  /** The one way Claude reads it, after the hook. */
  clean: z.string().min(1).max(12),
  names: z.strictObject({ done: MarkSchema, harm: MarkSchema }),
  answers: z.strictObject({
    none: AnswerSchema,
    prompt: AnswerSchema,
    before: AnswerSchema,
    after: AnswerSchema,
  }),
})

export const ToolCheckpointSpecSchema = z.strictObject({
  id: z.literal('tool-checkpoint'),
  /** Who uses the assistant and for what. */
  story: textUpTo(170),
  /** Whether the two points show the names of their events, `PreToolUse`… */
  events: z.boolean(),
  rules: z
    .array(z.discriminatedUnion('kind', [GuardRuleSchema, CleanRuleSchema]))
    .min(1)
    .max(3)
    .refine(areUnique, 'Each rule has an id of its own'),
  goal: textUpTo(150),
  hint: textUpTo(150),
  finding: FindingSchema,
})
export type ToolCheckpointSpec = z.infer<typeof ToolCheckpointSpecSchema>
