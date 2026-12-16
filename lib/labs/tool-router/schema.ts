import { z } from 'zod'

import { OFF } from '@/lib/labs/constants'
import {
  alwaysHolds,
  areUnique,
  demand,
  FindingSchema,
  KeySchema,
  knows,
  textUpTo,
  type When,
  WhenSchema,
} from '@/lib/labs/settings'
import { NO_TOOL, ON } from '@/lib/labs/tool-router/constants'

/** Code, so it is the same in both editions. */
const ToolNameSchema = z
  .string()
  .regex(/^[a-z]+(?:_[a-z]+)*$/)
  .max(15)

/** A switch starts `off`. With `options`, the first one is where it starts. */
const ToolRouterControlSchema = z.strictObject({
  id: KeySchema,
  label: textUpTo(28),
  options: z
    .array(z.strictObject({ id: KeySchema, label: textUpTo(22) }))
    .min(2)
    .max(3)
    .optional(),
  /** Why nothing moved, for a control that can leave everything as it was. */
  idle: textUpTo(160).optional(),
})

const ToolRouterToolSchema = z.strictObject({
  id: KeySchema,
  /** What a control calls it, so the label is still true after a new name. */
  letter: z
    .string()
    .regex(/^[A-F]$/)
    .optional(),
  /** When the agent has it. Without it, always. */
  when: WhenSchema.optional(),
  name: ToolNameSchema,
  renamed: z
    .strictObject({ when: WhenSchema, name: ToolNameSchema })
    .optional(),
  /** Its description, which the lab shows as Claude gets it. */
  about: textUpTo(240).optional(),
  rewritten: z
    .strictObject({ when: WhenSchema, about: textUpTo(240) })
    .optional(),
  /** It belongs to the role of another agent. */
  isForeign: z.literal(true).optional(),
})

/**
 * `right`: its tool. `chance`: it went well, and nothing made sure of it.
 * `slow`: it gets there through other agents. `wrong`: another tool, the wrong
 * job or no tool at all.
 */
const FateSchema = z.enum(['right', 'chance', 'slow', 'wrong'])

const ToolRouterRouteSchema = z.strictObject({
  when: WhenSchema,
  /** A tool, or `no-tool` when Claude answers with text alone. */
  to: KeySchema,
  /** The other tool it could have taken just as well. */
  also: KeySchema.optional(),
  fate: FateSchema,
  /** The rule above the tools took it there. */
  byRule: z.literal(true).optional(),
  why: textUpTo(200),
})

const ToolRouterMessageSchema = z.strictObject({
  id: KeySchema,
  text: textUpTo(40),
  /** The first one that holds wins, and the last one always holds. */
  routes: z.array(ToolRouterRouteSchema).min(2).max(6),
})

/** Messages find their tool by what Claude reads about each one. */
export const ToolRouterSpecSchema = z
  .strictObject({
    id: z.literal('tool-router'),
    /** What comes in: messages from people, or steps of an agent's own work. */
    kind: z.enum(['message', 'step']),
    story: textUpTo(240),
    /** Values the texts show as code, besides every name with an underscore. */
    codeWords: z.array(z.string().regex(/^[a-z]+$/)).optional(),
    controls: z.array(ToolRouterControlSchema).min(2).max(5),
    /** What else decides, besides the tools: a prompt, or `tool_choice`. */
    rule: z.strictObject({
      label: textUpTo(20),
      /** The first one that holds wins, and the last one always holds. */
      versions: z
        .array(
          z.union([
            z.strictObject({ when: WhenSchema, text: textUpTo(64) }),
            z.strictObject({ when: WhenSchema, code: z.string().max(64) }),
          ]),
        )
        .min(2)
        .max(3),
    }),
    /** From top to bottom. */
    tools: z.array(ToolRouterToolSchema).min(3).max(14),
    /** When Claude may answer without a tool. Without it, always. */
    noTool: WhenSchema.optional(),
    messages: z.array(ToolRouterMessageSchema).min(4).max(6),
    /** Counts the messages that end in one tool. */
    trips: z.strictObject({ to: KeySchema, label: textUpTo(28) }).optional(),
    goal: textUpTo(140),
    hint: textUpTo(140),
    finding: FindingSchema,
  })
  .superRefine((spec, context) => {
    const { controls, rule, tools, noTool, messages, trips } = spec
    const places = controls.map(({ id, options }) => ({
      id,
      states: options?.map((option) => option.id) ?? [OFF, ON],
    }))
    const targets = [...tools.map(({ id }) => id), NO_TOOL]
    const letters = tools.flatMap(({ letter, when }) =>
      letter ? [{ id: `${letter} ${JSON.stringify(when ?? {})}` }] : [],
    )
    const whens: When[] = [
      ...rule.versions.map(({ when }) => when),
      ...tools.flatMap(({ when, renamed, rewritten }) => [
        when ?? {},
        renamed?.when ?? {},
        rewritten?.when ?? {},
      ]),
      noTool ?? {},
      ...messages.flatMap(({ routes }) => routes.map(({ when }) => when)),
    ]
    demand(context, [
      [areUnique(controls), 'Each control has its own id'],
      [
        controls.every(({ options }) => areUnique(options ?? [])),
        'Each option of a control has its own id',
      ],
      [areUnique(tools), 'Each tool has its own id'],
      [areUnique(letters), 'Two tools there at once have different letters'],
      [areUnique(messages), 'Each message has its own id'],
      [
        whens.every((when) => knows(places, when)),
        'A rule names a control or a state that does not exist',
      ],
      [
        alwaysHolds(rule.versions.at(-1)?.when),
        'The last version of the rule always holds',
      ],
      [
        messages.every(({ routes }) => alwaysHolds(routes.at(-1)?.when)),
        'The last route of each message always holds',
      ],
      [
        messages.every(({ routes }) =>
          routes.every(
            ({ to, also }) =>
              targets.includes(to) &&
              (also === undefined || (targets.includes(also) && also !== to)),
          ),
        ),
        'Each route goes to a tool that exists, and `also` names another one',
      ],
      [
        trips === undefined || tools.some(({ id }) => id === trips.to),
        'The trips go to a tool that exists',
      ],
      [
        tools.every(({ rewritten, about }) => !rewritten || about),
        'A description that is rewritten has one to start from',
      ],
    ])
  })
export type ToolRouterSpec = z.infer<typeof ToolRouterSpecSchema>
