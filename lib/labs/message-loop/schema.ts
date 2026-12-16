import { z } from 'zod'

import { demand, FindingSchema, textUpTo } from '@/lib/labs/settings'

/** A tool's name is code, the same in both editions. */
const ToolNameSchema = z
  .string()
  .regex(/^[a-z]+(?:_[a-z]+)*$/, 'A tool name is snake_case')
  .max(14)

const isJsonObject = (text: string): boolean => {
  try {
    const value: unknown = JSON.parse(text)
    return typeof value === 'object' && value !== null && !Array.isArray(value)
  } catch {
    return false
  }
}

const CallSchema = z.strictObject({
  tool: ToolNameSchema,
  /** As Claude writes it: `{"part": "B12", "shop": "Norte"}`. */
  input: z.string().max(34).refine(isJsonObject, 'An input is a JSON object'),
  /** What the tool answers. */
  result: textUpTo(20),
})

const ResponseSchema = z.strictObject({
  /** What Claude writes. One that calls a tool may sound like the last one. */
  text: textUpTo(80),
  /** The tools it asks for. With none, its `stop_reason` is `end_turn`. */
  calls: z.array(CallSchema).max(2),
  /**
   * The third choice, a mistake besides running or ending at the wrong time:
   * send "go on" with no result, run only the first of two calls, or end
   * because there were enough rounds.
   */
  slip: z.enum(['continue', 'partial', 'cap']),
  /** What it costs the customer to end here, when Claude asked for a tool. */
  early: textUpTo(120).optional(),
})

export const MessageLoopSpecSchema = z
  .strictObject({
    id: z.literal('message-loop'),
    /** What the customer asks: the first message of the list. */
    question: textUpTo(80),
    /** Claude's responses, in order. Only the last one ends its turn. */
    responses: z.array(ResponseSchema).min(3).max(4),
    /** Why it worked, once the customer has the answer. */
    finding: FindingSchema,
  })
  .superRefine(({ responses }, context) => {
    const last = responses.length - 1
    demand(context, [
      [
        responses.every(({ calls }, at) => calls.length > 0 === at < last),
        'Every response calls a tool, except the last one',
      ],
      [
        responses.some(({ calls }) => calls.length === 2),
        'One response makes two calls',
      ],
      [
        responses.every(
          ({ slip, calls }) => slip !== 'partial' || calls.length === 2,
        ),
        'Only two calls can be run in part',
      ],
      [
        responses.every(
          ({ slip, calls }, at) =>
            slip !== 'cap' || (at >= 2 && calls.length > 0),
        ),
        'Counting rounds tempts from the third one, while work is left',
      ],
      [
        responses.every(
          ({ early, calls }) => (early !== undefined) === calls.length > 0,
        ),
        'A response that calls a tool says what ending there costs',
      ],
    ])
  })
export type MessageLoopSpec = z.infer<typeof MessageLoopSpecSchema>
