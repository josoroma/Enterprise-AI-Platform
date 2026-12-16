import { z } from 'zod'

import { PARTS } from '@/lib/labs/command-run/constants'
import {
  FindingSchema,
  KeySchema,
  areUnique,
  demand,
  textUpTo,
} from '@/lib/labs/settings'

/** A piece of a shell command, the same in both editions. One line of it. */
const CodeSchema = z
  .string()
  .min(1)
  .max(40)
  .regex(/^[\x20-\x7e]+$/)

/**
 * What an option puts in the command. The lab reads the flags to know what
 * happens, so nothing here says which option is right.
 */
const AddsSchema = z
  .strictObject({
    /** Goes before `claude`, in the part `start` only: `timeout 10m`. */
    before: z
      .string()
      .regex(/^timeout \d+m$/)
      .optional(),
    /** One line each. `-p` goes right after `claude`. */
    flags: z.array(CodeSchema.regex(/^-/)).min(1).max(2).optional(),
    /** A file for Claude to read with the change. */
    file: CodeSchema.regex(/^\S+$/).optional(),
    /** Goes at the end of the prompt. */
    sentence: textUpTo(60).optional(),
  })
  .refine(
    (adds) => Object.values(adds).some((piece) => piece !== undefined),
    'An option adds something',
  )

const OptionSchema = z.strictObject({
  id: KeySchema,
  /** What it does, for someone who sees the flag for the first time. */
  label: textUpTo(50),
  adds: AddsSchema,
  /** Why it solves the problem, or what still goes wrong. */
  why: textUpTo(200),
})

const ProblemSchema = z
  .strictObject({
    /** The part of the command that solves it. */
    id: z.enum(PARTS),
    /** What the person in the story sees. One sentence. */
    says: textUpTo(90),
    options: z.array(OptionSchema).min(2).max(4),
    /** The option already in the command when the lab opens. */
    start: KeySchema.optional(),
  })
  .superRefine(({ id, options, start }, context) => {
    const adds = options.map((option) => option.adds)
    demand(context, [
      [areUnique(options), 'Every option id is used once in its problem'],
      [
        start === undefined || options.some((option) => option.id === start),
        'The option it starts with exists',
      ],
      [
        id === 'start' ||
          adds.every(
            ({ before, flags }) =>
              before === undefined && !flags?.includes('-p'),
          ),
        'Only the part `start` has `-p` and `timeout`',
      ],
      [
        id === 'context' || adds.every(({ file }) => file === undefined),
        'Only the part `context` gives Claude a file',
      ],
    ])
  })

const RunSchema = z.strictObject({
  id: KeySchema,
  name: textUpTo(28),
  /** Responses it needs, the last one included. Without it, it never ends. */
  turns: z.int().min(2).max(40).optional(),
  /** What each turn costs, in dollars. Invented. */
  turnCost: z.number().positive().max(1),
  /** Comments nobody has posted yet. */
  fresh: z.int().min(0).max(3),
  /** Things it finds that already have a comment, or a test. */
  known: z.int().min(0).max(3),
})

/** One command serves three runs of a pipeline with nobody at the keyboard. */
export const CommandRunSpecSchema = z
  .strictObject({
    id: z.literal('command-run'),
    /** The pipeline, and what it does with the answer. */
    story: textUpTo(240),
    /** The file with the change, which `cat` gives to Claude. */
    file: CodeSchema.regex(/^\S+$/),
    prompt: textUpTo(50),
    problems: z.array(ProblemSchema).length(PARTS.length),
    runs: z.array(RunSchema).length(3),
    finding: FindingSchema,
  })
  .superRefine(({ problems, runs }, context) => {
    demand(context, [
      [areUnique(problems), 'Each part of the command has one problem'],
      [areUnique(runs), 'Every run id is used once'],
      [
        runs.some(({ turns }) => turns === undefined),
        'One run never ends, so a limit has something to stop',
      ],
      [
        runs.some(({ turns, known }) => turns !== undefined && known > 0),
        'One run finds something that already has a comment',
      ],
      [
        runs.every(({ known }) => known !== 1),
        'What already has a comment is none or several, as the text says',
      ],
      [
        runs.every(({ fresh, known }) => fresh + known <= 3),
        'The comments of a run fit on the three lines of its drawing',
      ],
    ])
  })
export type CommandRunSpec = z.infer<typeof CommandRunSpecSchema>
