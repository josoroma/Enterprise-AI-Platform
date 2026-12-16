import { z } from 'zod'

import {
  areUnique,
  demand,
  FindingSchema,
  KeySchema,
  textUpTo,
} from '@/lib/labs/settings'

/** A part of the topic. Its name goes in two lines of 12 characters. */
const PartSchema = z.strictObject({ id: KeySchema, name: textUpTo(24) })

export const ResearchTeamSpecSchema = z
  .strictObject({
    id: z.literal('research-team'),
    /** The title of the map. */
    topic: textUpTo(40),
    /** The map, in three rows of three. */
    parts: z.array(PartSchema).length(9),
    /**
     * The division that failed: the parts each subagent was sent to search.
     * There is one list for each subagent in the team. It is too narrow, and
     * two of them have a part in common.
     */
    first: z.array(z.array(KeySchema).min(1).max(4)).min(3).max(4),
    /** Why it was narrow: what the coordinator took the topic for. */
    narrow: textUpTo(140),
    /** Parts whose first search brings back little, and what it found. */
    weak: z
      .array(z.strictObject({ part: KeySchema, found: textUpTo(60) }))
      .length(2),
    /** A question that one part answers. */
    short: z.strictObject({ part: KeySchema, answer: textUpTo(110) }),
    /** What has just happened, at the first stage and at the last one. */
    story: z.strictObject({
      report: textUpTo(180),
      question: textUpTo(180),
    }),
    finding: FindingSchema,
  })
  .superRefine(({ parts, first, weak, short }, context) => {
    const isPart = (id: string) => parts.some((part) => part.id === id)
    demand(context, [
      [areUnique(parts), 'Two parts have the same id'],
      [
        [...first.flat(), ...weak.map(({ part }) => part), short.part].every(
          isPart,
        ),
        'Every part that is named is on the map',
      ],
      [
        first.every((own) => new Set(own).size === own.length),
        'A subagent has each of its parts once',
      ],
      [
        weak[0]?.part !== weak[1]?.part &&
          weak.every(({ part }) => part !== short.part),
        'The weak parts and the one with the short answer are three',
      ],
    ])
  })
export type ResearchTeamSpec = z.infer<typeof ResearchTeamSpecSchema>
