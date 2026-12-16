import { z } from 'zod'

import {
  areUnique,
  demand,
  FindingSchema,
  KeySchema,
  textUpTo,
} from '@/lib/labs/settings'

/** How much of the window a text takes. Invented, unless cited. */
const SizeSchema = z.int().min(1).max(100_000)

/** Something Claude still has to know at the end. */
const FactSchema = z.strictObject({
  id: KeySchema,
  /** Its name inside a sentence: "el reembolso", "the refund". */
  name: textUpTo(26),
  /** What Claude knows while it has the words that were said. */
  exact: textUpTo(64),
  /** What is left of it in a summary. */
  vague: textUpTo(64).optional(),
  /** What happens when nothing is left. */
  lost: textUpTo(64).optional(),
  /** In short is enough: no block keeps it, and a summary does it no harm. */
  isGist: z.literal(true).optional(),
})

const TurnSchema = z
  .strictObject({
    id: KeySchema,
    /** Beside its row in a wide drawing. */
    title: textUpTo(22),
    /** What the person asks and what Claude does. */
    text: textUpTo(150),
    /** The person's message and Claude's answer. */
    messages: SizeSchema,
    /** What the tools brought. */
    result: z
      .strictObject({
        tokens: SizeSchema,
        /** Inside its block: "42 campos". */
        note: textUpTo(12).optional(),
        /** With only the fields Claude needs. */
        trimmed: SizeSchema.optional(),
      })
      .refine(
        ({ tokens, trimmed }) => trimmed === undefined || trimmed < tokens,
        'A trimmed result is smaller',
      )
      .optional(),
    fact: FactSchema.extend({
      from: z.enum(['messages', 'result']),
    }).optional(),
  })
  .refine(
    ({ result, fact }) => fact?.from !== 'result' || result !== undefined,
    'A fact from a result needs the result',
  )

/** What a switch says. The reader turns it on and off. */
const LabelSchema = textUpTo(64)

export const ContextWindowSpecSchema = z
  .strictObject({
    id: z.literal('context-window'),
    /** The job, in a sentence: who does what, and what is at stake. */
    story: textUpTo(220),
    /** What fits, or where Claude Code compacts on its own. */
    capacity: SizeSchema,
    /** What a request that does not fit causes. */
    whenFull: z.enum(['reject', 'compact']),
    /** What goes with every request. */
    instructions: SizeSchema,
    tools: SizeSchema,
    /** How long a summary of the earlier turns is. */
    summary: SizeSchema,
    turns: z.array(TurnSchema).min(4).max(8),
    /** Sends each result with only the fields that matter. */
    trim: z.strictObject({ label: LabelSchema }).optional(),
    /** Does the reading of one turn in a window of its own. */
    apart: z
      .strictObject({
        label: LabelSchema,
        turn: KeySchema,
        /** The name of that window. */
        name: textUpTo(34),
        /** What it starts with. */
        own: SizeSchema,
        /** What comes back to the conversation. */
        returns: SizeSchema,
      })
      .optional(),
    /** Tells the other window one fact of the conversation. */
    brief: z
      .strictObject({
        label: LabelSchema,
        fact: KeySchema,
        tokens: SizeSchema,
      })
      .optional(),
    /** Exact copies of the facts, outside the conversation. */
    keep: z
      .strictObject({
        label: LabelSchema,
        /** The name of the block: "Datos del caso". */
        name: textUpTo(22),
        /** What each fact takes. */
        tokens: SizeSchema,
        /**
         * `always`: a block that goes with every request. `compacted`: a file
         * that Claude reads again after a compaction.
         */
        sent: z.enum(['always', 'compacted']),
      })
      .optional(),
    /** Whole, in a summary or sliding, with the last turns as they were. */
    history: z.strictObject({ whole: z.int().min(1).max(3) }).optional(),
    /** Runs `/compact` before one turn. */
    compact: z.strictObject({ label: LabelSchema, turn: KeySchema }).optional(),
    /** Why the combination that works is right. */
    finding: FindingSchema,
  })
  .superRefine((spec, context) => {
    const { turns, trim, apart, brief, keep, history, compact } = spec
    const facts = turns.flatMap(({ fact }) => (fact ? [fact] : []))
    const turnAt = (id?: string) => turns.findIndex((turn) => turn.id === id)
    const briefed = turns.findIndex(({ fact }) => fact?.id === brief?.fact)
    demand(context, [
      [areUnique(turns) && areUnique(facts), 'Every id is used once'],
      [facts.length >= 2 && facts.length <= 4, 'There are 2 to 4 facts'],
      [
        [trim, apart, brief, keep, history, compact].some(Boolean),
        'The reader has something to choose',
      ],
      [
        !trim ||
          turns.every(({ result }) => !result || result.trimmed !== undefined),
        'With `trim`, every result says how long it is trimmed',
      ],
      [
        !apart || turns[turnAt(apart.turn)]?.result !== undefined,
        'The turn done apart exists and has a result',
      ],
      [
        !brief ||
          (apart !== undefined &&
            briefed >= 0 &&
            briefed < turnAt(apart.turn) &&
            turns[briefed]?.fact?.lost !== undefined),
        'The brief tells the other window a fact said before, with its `lost`',
      ],
      [!compact || turnAt(compact.turn) > 0, '`/compact` has turns before it'],
      [
        facts.every(
          ({ id, vague }) => id === brief?.fact || vague !== undefined,
        ),
        'What a summary can touch says what is left of it',
      ],
      [
        !history || facts.every(({ lost }) => lost !== undefined),
        'What a sliding window can drop says what happens then',
      ],
    ])
  })
export type ContextWindowSpec = z.infer<typeof ContextWindowSpecSchema>
