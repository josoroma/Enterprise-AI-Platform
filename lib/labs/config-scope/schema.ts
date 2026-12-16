import { z } from 'zod'

import {
  areUnique,
  demand,
  FindingSchema,
  KeySchema,
  textUpTo,
  TokensSchema,
} from '@/lib/labs/settings'

/**
 * Who reads what is written in a place:
 *
 * - `user`: the owner, in every project, from a file in the home folder.
 * - `project`: everyone in the project, from a file at its root.
 * - `rules`: the same, from `.claude/rules/`, or only while Claude works with
 *   the files that match the rule's `paths`.
 * - `folder`: everyone, while Claude works with a file of that folder.
 * - `machine`: an environment variable. Each computer has its own value.
 */
const ScopeSchema = z.enum(['user', 'project', 'rules', 'folder', 'machine'])
export type Scope = z.infer<typeof ScopeSchema>

const PlaceSchema = z.strictObject({
  id: KeySchema,
  /** As it is written, the same in both editions: `map/CLAUDE.md`. */
  path: z
    .string()
    .regex(/^[\w.~/-]+$/)
    .max(20),
  scope: ScopeSchema,
})

const SessionSchema = z
  .strictObject({
    id: KeySchema,
    /** Who it belongs to. Without it, the file names the session. */
    name: textUpTo(16).optional(),
    /** The name inside a sentence, when it is another. */
    said: textUpTo(30).optional(),
    /** On the computer of the person whose home folder the lab shows. */
    isOwner: z.literal(true).optional(),
    /** In another project of the owner. */
    isElsewhere: z.literal(true).optional(),
    /** The file Claude is working with, from the root of the project. */
    file: z
      .string()
      .regex(/^[\w-]+(?:\/[\w-]+)*(?:\.[\w-]+)+$/)
      .max(20)
      .optional(),
    /** The second line, when there is no file to show. */
    note: textUpTo(20).optional(),
  })
  .refine(
    ({ name, file }) => name !== undefined || file !== undefined,
    'A session has a name or a file',
  )
  .refine(
    ({ isOwner, isElsewhere }) => isOwner ?? !isElsewhere,
    'Only the owner has another project',
  )

/** What to notice with the card in one place or with one pattern. */
const WhySchema = textUpTo(180)

const CardSchema = z.strictObject({
  id: KeySchema,
  text: textUpTo(90),
  /** The sessions that should have it. No other should. */
  needs: z.array(KeySchema).min(1),
  /** The place it is in when the lab opens. */
  start: KeySchema,
  /** How much of the context it takes. Invented. */
  tokens: TokensSchema.optional(),
  /** Its file inside `.claude/rules/`, which shows its `paths` beside it. */
  file: z
    .string()
    .regex(/^[a-z-]+\.md$/)
    .max(13)
    .optional(),
  /** The `paths` it can have as a rule, besides none. */
  patterns: z
    .array(
      z.strictObject({
        glob: z
          .string()
          .regex(/^[\w.*?/{},-]+$/)
          .max(15),
        why: WhySchema,
      }),
    )
    .min(1)
    .max(3)
    .optional(),
  /** A value nobody should find in git. The drawing has room for 17 letters. */
  secret: z
    .strictObject({
      literal: z.string().regex(/^\S{1,17}$/),
      /** What the shared file says once each computer has its own value. */
      reference: z.string().regex(/^\$\{\w{1,14}\}$/),
    })
    .optional(),
  /** Why each place is right or wrong for it, by the id of the place. */
  why: z.record(KeySchema, WhySchema),
})

/**
 * Cards to write in a file, the files there are, and the sessions that read
 * them. Where a card is written decides which sessions get it, by the rules
 * Claude Code has for each place.
 */
export const ConfigScopeSpecSchema = z
  .strictObject({
    id: z.literal('config-scope'),
    /** Whose home folder the lab shows. */
    owner: z.string().trim().min(1).max(12).optional(),
    /** What happened before the lab opens. */
    opening: textUpTo(220),
    places: z.array(PlaceSchema).min(2).max(4),
    sessions: z.array(SessionSchema).min(2).max(4),
    cards: z.array(CardSchema).min(2).max(4),
    finding: FindingSchema,
    /** What the lab leaves out, for its "Simulated" note. */
    simplified: textUpTo(260),
  })
  .superRefine(({ owner, places, sessions, cards }, context) => {
    const placeIds = places.map(({ id }) => id).sort()
    const sessionIds = new Set(sessions.map(({ id }) => id))
    const has = (scope: Scope) => places.some((place) => place.scope === scope)
    const here = sessions.filter(({ isElsewhere }) => !isElsewhere)
    demand(context, [
      [
        areUnique(places) && areUnique(sessions) && areUnique(cards),
        'Places, sessions and cards have their own ids',
      ],
      [
        cards.every(({ needs }) => needs.every((id) => sessionIds.has(id))),
        'A card is needed in sessions that exist',
      ],
      [
        cards.every(({ start }) => placeIds.includes(start)),
        'A card starts in a place that exists',
      ],
      [
        cards.every(
          ({ why }) => Object.keys(why).sort().join(' ') === placeIds.join(' '),
        ),
        'A card says why about every place, and about no other',
      ],
      [
        !has('user') || owner !== undefined,
        'A home folder belongs to somebody',
      ],
      [
        places.every(
          ({ scope, path }) =>
            scope !== 'folder' || /^[\w-]+(?:\/[\w.-]+)+$/.test(path),
        ),
        'The file of a folder has the folder in its path',
      ],
      [
        cards.every(({ patterns }) => !patterns) ||
          cards.every(({ file }) => file !== undefined),
        'With patterns, every card has the name of its rule file',
      ],
      [
        has('rules') || cards.every(({ patterns }) => !patterns),
        'A pattern needs `.claude/rules/`',
      ],
      [
        (!has('folder') && !has('rules')) ||
          here.every(({ file }) => file !== undefined),
        'What loads with a file needs to know the file of each session',
      ],
      [
        cards.every(({ secret }) => !secret) ||
          (has('project') && has('machine')),
        'A secret has a shared file that asks for it and a computer that has it',
      ],
      [
        new Set(cards.map(({ tokens }) => tokens !== undefined)).size === 1,
        'All the cards say their tokens, or none does',
      ],
    ])
  })
export type ConfigScopeSpec = z.infer<typeof ConfigScopeSpecSchema>
