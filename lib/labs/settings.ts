import { z } from 'zod'

import { LocalizedTextSchema } from '@/lib/i18n/schema'

// What the settings of several labs are made of. Each lab puts these pieces
// together in its own schema.

/**
 * An id inside one lab's settings. It repeats `IdSchema`, because
 * `lib/content/schema.ts` imports the labs and cannot be imported back.
 */
export const KeySchema = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)

/** Text with a place of its own in a lab, so both editions have to fit. */
export const textUpTo = (max: number) =>
  LocalizedTextSchema.refine(
    ({ es, en }) => Math.max(es.length, en.length) <= max,
    `At most ${max} characters in each edition`,
  )

/**
 * A line someone says or writes, which may be in a language of its own. With
 * `lang` both editions show the same line, and the lab puts that language on
 * its element, so a screen reader pronounces it right.
 */
export const quoteUpTo = (max: number) =>
  LocalizedTextSchema.extend({
    lang: z
      .string()
      .regex(/^[a-z]{2}$/)
      .optional(),
  })
    .refine(
      ({ es, en }) => Math.max(es.length, en.length) <= max,
      `At most ${max} characters in each edition`,
    )
    .refine(
      ({ es, en, lang }) => lang === undefined || es === en,
      'A line with `lang` is the same in both editions',
    )

/** What to notice once the challenge is done. */
export const FindingSchema = textUpTo(240)

/**
 * The states that make a rule hold, by the id of the control. `{}` always
 * holds. Rules are read in order, and the first one that holds wins.
 */
export const WhenSchema = z.record(KeySchema, z.array(KeySchema).min(1))
export type When = z.infer<typeof WhenSchema>

export type Control = { id: string; states: readonly string[] }

/** True when a rule names only controls and states that exist. */
export const knows = (controls: readonly Control[], when: When): boolean =>
  Object.entries(when).every(([id, states]) => {
    const found = controls.find((control) => control.id === id)
    return found !== undefined && states.every((s) => found.states.includes(s))
  })

export const alwaysHolds = (when: When | undefined): boolean =>
  when !== undefined && Object.keys(when).length === 0

export const areUnique = (items: readonly { id: string }[]): boolean =>
  new Set(items.map(({ id }) => id)).size === items.length

export type Report = {
  addIssue: (issue: { code: 'custom'; message: string }) => void
}

/**
 * Adds one issue for each rule that does not hold. These rules only need the
 * settings. What needs a lab's logic, such as a challenge that can be met, is
 * in `lib/labs/<id>/issues.ts`, so that no lab sends Zod to the browser.
 */
export const demand = (
  context: Report,
  rules: readonly (readonly [holds: boolean, message: string])[],
): void => {
  for (const [isMet, message] of rules)
    if (!isMet) context.addIssue({ code: 'custom', message })
}

export const AxisSchema = z
  .strictObject({
    /** With its unit: "Firmness (kg)". */
    label: textUpTo(30),
    min: z.number(),
    max: z.number(),
  })
  .refine(({ min, max }) => min < max, 'An axis goes up')

/** Whole numbers, so a slider lands on them. */
export const SliderSchema = z
  .strictObject({
    min: z.int().min(0),
    max: z.int(),
    step: z.int().positive(),
    start: z.int(),
  })
  .refine(
    ({ min, max, step, start }) =>
      max > min &&
      start >= min &&
      start <= max &&
      (max - min) % step === 0 &&
      (start - min) % step === 0 &&
      (max - min) / step <= 100,
    'The steps reach the end and the start, in 100 steps or fewer',
  )

/** How much of a model's context a text takes. Invented, unless cited. */
export const TokensSchema = z.int().min(1).max(5000)
