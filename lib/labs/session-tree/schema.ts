import { z } from 'zod'

import {
  areUnique,
  demand,
  FindingSchema,
  KeySchema,
  textUpTo,
} from '@/lib/labs/settings'

/** The name of a file or a session, the same in both editions. */
const code = (max: number) =>
  z
    .string()
    .regex(/^[\w./-]+$/)
    .max(max)

/** What comes of one way to go on. */
const EndSchema = z.strictObject({
  /** What the person gets: "A fix for functions that no longer exist". */
  gets: textUpTo(110),
  /** Why it is right, or what it costs. */
  why: textUpTo(180),
})

const CaseSchema = z.strictObject({
  id: KeySchema,
  /** The situation, with what the person wants now. */
  happened: textUpTo(170),
  /** The files that are no longer as the session read them. */
  changed: z.array(code(14)),
  /** The person wants two proposals, A and B, from the same analysis. */
  compares: z.boolean().optional(),
  /** The session already has a fork, and the fork made the changes. */
  isForked: z.boolean().optional(),
  ends: z.strictObject({
    resume: EndSchema,
    /** Resuming and saying which files changed, when any did. */
    told: EndSchema.optional(),
    fork: EndSchema,
    fresh: EndSchema,
  }),
})

/**
 * A session read some files, and time goes by. For each situation the reader
 * resumes it, forks it or starts another one with a summary. Which is right
 * comes from the files that changed and from what the person wants.
 */
export const SessionTreeSpecSchema = z
  .strictObject({
    id: z.literal('session-tree'),
    /** Who works with Claude on what. It opens the task. */
    story: textUpTo(120),
    /** The name of the session. The new ones are called like it, with a 2. */
    session: code(14),
    /** What the session read. Each file is a page in the drawing. */
    files: z.array(code(14)).min(8).max(12),
    /** What the person writes to a new session. */
    summary: textUpTo(140),
    /** Over what the person gets: "What Celeste gets". */
    receives: textUpTo(28),
    cases: z.array(CaseSchema).min(3).max(6),
    /** What to notice once every situation is solved. */
    finding: FindingSchema,
  })
  .superRefine(({ files, cases }, context) => {
    demand(context, [
      [new Set(files).size === files.length, 'Each file is listed once'],
      [areUnique(cases), 'Each situation has its own id'],
    ])
    for (const { id, changed, compares, isForked, ends } of cases)
      demand(context, [
        [
          new Set(changed).size === changed.length &&
            changed.every((file) => files.includes(file)),
          `${id}: the files that changed are files the session read`,
        ],
        [changed.length !== 1, `${id}: no file changed, or at least two`],
        [
          (ends.told !== undefined) === changed.length > 0,
          `${id}: there is something to tell only when files changed`,
        ],
        [
          !compares || (changed.length === 0 && !isForked),
          `${id}: two ideas are compared from an analysis that is still true`,
        ],
        [!isForked || changed.length > 0, `${id}: the fork changed files`],
      ])
  })
export type SessionTreeSpec = z.infer<typeof SessionTreeSpecSchema>
