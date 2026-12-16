import { z } from 'zod'

import {
  areUnique,
  demand,
  FindingSchema,
  KeySchema,
  textUpTo,
} from '@/lib/labs/settings'

/** How the review is split. `bigger` is one pass with a larger window. */
const WaySchema = z.enum(['all', 'bigger', 'files', 'both'])

/**
 * - `local`: in one file, for whoever reads it closely.
 * - `twin`: the same mistake in two files, which one review can judge two ways.
 * - `between`: each of the two files is right on its own.
 * - `assumed`: in one file, and the session that wrote it takes it for granted.
 */
const ProblemSchema = z.strictObject({
  id: KeySchema,
  kind: z.enum(['local', 'twin', 'between', 'assumed']),
  /** In the order they are read. */
  files: z.array(z.string()).min(1).max(2),
  text: textUpTo(100),
})

export const ReviewPassesSpecSchema = z
  .strictObject({
    id: z.literal('review-passes'),
    /** In the order a single pass reads them. Names are code: one for both. */
    files: z
      .array(z.string().regex(/^[a-z_]{1,10}\.[a-z]{2}$/))
      .min(8)
      .max(14),
    ways: z.array(WaySchema).min(3),
    /** Numbered in this order, from the top of the drawing. */
    problems: z.array(ProblemSchema).min(3).max(5),
    /** With it, the reader also chooses who reviews. */
    assumption: textUpTo(60).optional(),
    finding: FindingSchema,
  })
  .superRefine(({ files, ways, problems, assumption }, context) => {
    const rows = problems.map((problem) =>
      problem.files.map((file) => files.indexOf(file)),
    )
    const places = rows.flat()
    demand(context, [
      [new Set(files).size === files.length, 'Each file is listed once'],
      [
        new Set(ways).size === ways.length &&
          ['all', 'files', 'both'].every((way) =>
            ways.some((one) => one === way),
          ),
        'The ways are all, files and both, each once, and maybe bigger',
      ],
      [areUnique(problems), 'Each problem has an id of its own'],
      [!places.includes(-1), 'A problem is in files that exist'],
      [
        new Set(places).size === places.length,
        'A file has a part in one problem at most',
      ],
      [
        problems.every(
          ({ kind, files: own }) =>
            own.length === (kind === 'twin' || kind === 'between' ? 2 : 1),
        ),
        'A twin and a problem between files have two files, and the rest one',
      ],
      [
        rows.every(([from = 0, to = from]) => from <= to) &&
          rows.every(
            ([from = 0], at) => at === 0 || (rows[at - 1]?.[0] ?? 0) < from,
          ),
        'Problems and their files go from the top down',
      ],
      [
        problems.some(({ kind }) => kind === 'between'),
        'Some problem is between two files',
      ],
      [
        problems.filter(({ kind }) => kind === 'assumed').length ===
          (assumption ? 1 : 0),
        'An assumption comes with the one problem it hides',
      ],
      [
        // They share one lane at the side of the files.
        rows.every(([from = 0, to = from], at) =>
          rows.every(
            ([start = 0, end = start], other) =>
              at === other ||
              !usesLane(problems[at]?.kind) ||
              !usesLane(problems[other]?.kind) ||
              to < start ||
              end < from,
          ),
        ),
        'What joins two files does not cross another problem that needs its room',
      ],
    ])
  })
export type ReviewPassesSpec = z.infer<typeof ReviewPassesSpecSchema>

const usesLane = (kind: string | undefined): boolean => kind !== 'local'
