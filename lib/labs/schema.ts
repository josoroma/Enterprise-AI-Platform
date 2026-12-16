import { z } from 'zod'

import { LocalizedTextSchema } from '@/lib/i18n/schema'
import { OFF } from '@/lib/labs/constants'
import { OUTSIDE } from '@/lib/labs/sorting-tray/constants'
import { MAX_TEXT_LENGTH } from '@/lib/labs/token-splitter/constants'

/**
 * An id inside one lab's settings. It repeats `IdSchema`, because
 * `lib/content/schema.ts` imports this file and cannot be imported back.
 */
const KeySchema = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)

/** Text with a place of its own in a lab, so both editions have to fit. */
const textUpTo = (max: number) =>
  LocalizedTextSchema.refine(
    ({ es, en }) => Math.max(es.length, en.length) <= max,
    `At most ${max} characters in each edition`,
  )

/**
 * A line someone says or writes, which may be in a language of its own. With
 * `lang` both editions show the same line, and the lab puts that language on
 * its element, so a screen reader pronounces it right.
 */
const quoteUpTo = (max: number) =>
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
const FindingSchema = textUpTo(240)

/**
 * The states that make a rule hold, by the id of the control. `{}` always
 * holds. Rules are read in order, and the first one that holds wins.
 */
const WhenSchema = z.record(KeySchema, z.array(KeySchema).min(1))
export type When = z.infer<typeof WhenSchema>

type Control = { id: string; states: readonly string[] }

/** True when a rule names only controls and states that exist. */
const knows = (controls: readonly Control[], when: When): boolean =>
  Object.entries(when).every(([id, states]) => {
    const found = controls.find((control) => control.id === id)
    return found !== undefined && states.every((s) => found.states.includes(s))
  })

const alwaysHolds = (when: When | undefined): boolean =>
  when !== undefined && Object.keys(when).length === 0

const areUnique = (items: readonly { id: string }[]): boolean =>
  new Set(items.map(({ id }) => id)).size === items.length

type Report = { addIssue: (issue: { code: 'custom'; message: string }) => void }

/**
 * Adds one issue for each rule that does not hold. These rules only need the
 * settings. What needs a lab's logic, such as a challenge that can be met, is
 * in `lib/labs/<id>/issues.ts`, so that no lab sends Zod to the browser.
 */
const demand = (
  context: Report,
  rules: readonly (readonly [holds: boolean, message: string])[],
): void => {
  for (const [isMet, message] of rules)
    if (!isMet) context.addIssue({ code: 'custom', message })
}

const AxisSchema = z
  .strictObject({
    /** With its unit: "Firmness (kg)". */
    label: textUpTo(30),
    min: z.number(),
    max: z.number(),
  })
  .refine(({ min, max }) => min < max, 'An axis goes up')

/** Whole numbers, so a slider lands on them. */
const SliderSchema = z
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

/** Each edition studies its own text, so its reader knows the common words. */
const SampleTextSchema = LocalizedTextSchema.refine(
  ({ es, en }) => Math.max(es.length, en.length) <= MAX_TEXT_LENGTH,
  `A sample has at most ${MAX_TEXT_LENGTH} characters in each edition`,
)

/** Text splits into tokens as byte pair encoding merges run one by one. */
export const TokenSplitterSpecSchema = z
  .strictObject({
    id: z.literal('token-splitter'),
    samples: z
      .array(
        z.strictObject({
          id: KeySchema,
          label: LocalizedTextSchema,
          text: SampleTextSchema,
          /** The Spanish edition's text is in English, and the other way round. */
          inOtherLanguage: z.boolean().optional(),
        }),
      )
      .min(2)
      .max(6),
  })
  .superRefine(({ samples }, context) => {
    demand(context, [[areUnique(samples), 'Every id is used once']])
  })
export type TokenSplitterSpec = z.infer<typeof TokenSplitterSpecSchema>

/** A question vector turns among document vectors; the nearest ones light up. */
export const EmbeddingMapSpecSchema = z.strictObject({
  id: z.literal('embedding-map'),
  /** At least two, because the lab's goal is about the two nearest articles. */
  neighbors: z.int().min(2).max(5),
})

/** Cards go to the group their reason points to. */
export const SortingTraySpecSchema = z
  .strictObject({
    id: z.literal('sorting-tray'),
    /**
     * `columns`: separate groups. `stages`: groups that follow one another.
     * `rings`: each group is inside the one before, so list the widest first.
     */
    layout: z.enum(['columns', 'stages', 'rings']),
    /** What to look at to choose. One sentence. */
    task: textUpTo(150),
    groups: z
      .array(
        z.strictObject({
          id: KeySchema,
          label: textUpTo(34),
          /** What puts a card here, in a few words. */
          hint: textUpTo(60).optional(),
        }),
      )
      .min(2)
      .max(5),
    outside: textUpTo(34).optional(),
    cards: z
      .array(
        z.strictObject({
          id: KeySchema,
          text: textUpTo(110),
          /** A group's id, or `outside`. */
          group: KeySchema,
          reason: textUpTo(200),
          /** Groups a careful reader could pick, and why they are not it. */
          nearMisses: z
            .array(z.strictObject({ group: KeySchema, why: textUpTo(200) }))
            .min(1)
            .max(3)
            .optional(),
          /** What the card shows once placed, such as a service's name. */
          back: textUpTo(44).optional(),
        }),
      )
      .min(5)
      .max(10),
    /** The card already in its place when the lab opens, as an example. */
    example: KeySchema.optional(),
    /** What `back` holds, with its date if it can change. */
    backLabel: textUpTo(70).optional(),
    finding: FindingSchema,
  })
  .superRefine((spec, context) => {
    const { layout, groups, outside, cards, example, backLabel } = spec
    const rings = groups.map(({ id }) => id)
    const places = [...(outside ? [OUTSIDE] : []), ...rings]
    const used = cards.map(({ group }) => group)
    const misses = (card: (typeof cards)[number]) =>
      (card.nearMisses ?? []).map(({ group }) => group)
    demand(context, [
      [areUnique(groups) && areUnique(cards), 'Every id is used once'],
      [
        !rings.includes(OUTSIDE),
        `"${OUTSIDE}" is not a group: use the field with that name`,
      ],
      [!outside || layout === 'rings', 'Only rings have an outside'],
      [
        places.every((place) => used.includes(place)),
        'Every group, and the outside, gets at least one card',
      ],
      [
        used.every((group) => places.includes(group)),
        'A card goes to a group that exists',
      ],
      [
        cards.every((card) =>
          misses(card).every(
            (group) => group !== card.group && places.includes(group),
          ),
        ),
        'A near miss is another group that exists',
      ],
      [
        layout === 'rings'
          ? cards.every((card) => {
              const next = places[places.indexOf(card.group) + 1]
              return next === undefined || misses(card).includes(next)
            })
          : cards.filter((card) => misses(card).length > 0).length * 2 >=
            cards.length,
        'In rings, a card explains why it is not one ring further in; in the other layouts, at least half of the cards have a near miss',
      ],
      [
        example === undefined || cards.some(({ id }) => id === example),
        'The example is one of the cards',
      ],
      [
        cards.every(({ back }) => (back !== undefined) === !!backLabel),
        'All the cards have a back and the lab says what it is, or none does',
      ],
    ])
  })
export type SortingTraySpec = z.infer<typeof SortingTraySpecSchema>

/** A piece of work changes form as it passes through services or models. */
export const ChainBuilderSpecSchema = z
  .strictObject({
    id: z.literal('chain-builder'),
    /** What the connectors are, so the lab uses the right word. */
    connectorKind: z.enum(['service', 'model']),
    forms: z
      .array(
        z.strictObject({
          id: KeySchema,
          label: textUpTo(26),
          /** The drawing inside the piece. */
          mark: z.enum([
            'text',
            'audio',
            'photo',
            'drawing',
            'table',
            'labels',
            'vector',
            'code',
            'call',
          ]),
          /** A line of the piece in this form, invented. */
          sample: quoteUpTo(70),
        }),
      )
      .min(4)
      .max(14),
    connectors: z
      .array(
        z.strictObject({
          id: KeySchema,
          name: textUpTo(26),
          steps: z
            .array(z.strictObject({ from: KeySchema, to: KeySchema }))
            .min(1)
            .max(8),
        }),
      )
      .min(3)
      .max(8),
    orders: z
      .array(
        z.strictObject({
          id: KeySchema,
          text: textUpTo(90),
          from: KeySchema,
          to: KeySchema,
          /** Why the chain works, shown once it does. */
          why: textUpTo(200),
        }),
      )
      .min(4)
      .max(7),
    finding: FindingSchema,
  })
  .superRefine(({ forms, connectors, orders }, context) => {
    const ids = forms.map(({ id }) => id)
    const ends = [...connectors.flatMap(({ steps }) => steps), ...orders]
    demand(context, [
      [
        areUnique(forms) && areUnique(connectors) && areUnique(orders),
        'Every id is used once',
      ],
      [
        ends.every(({ from, to }) => ids.includes(from) && ids.includes(to)),
        'Steps and orders name forms that exist',
      ],
      [
        ends.every(({ from, to }) => from !== to),
        'A step or an order ends in another form',
      ],
      [
        connectors.every(
          ({ steps }) =>
            new Set(steps.map(({ from }) => from)).size === steps.length,
        ),
        'A connector gives one result for each form it takes',
      ],
    ])
  })
export type ChainBuilderSpec = z.infer<typeof ChainBuilderSpecSchema>

/** A few questions in order take each case to a recommendation. */
export const DecisionPathSpecSchema = z
  .strictObject({
    id: z.literal('decision-path'),
    /** The first one opens every case. Answers only lead forward. */
    questions: z
      .array(
        z.strictObject({
          id: KeySchema,
          text: textUpTo(130),
          answers: z
            .array(
              z.strictObject({
                id: KeySchema,
                label: textUpTo(30),
                /** A later question or an end. */
                to: KeySchema,
              }),
            )
            .min(2)
            .max(4),
        }),
      )
      .min(3)
      .max(7),
    ends: z
      .array(
        z.strictObject({
          id: KeySchema,
          label: textUpTo(56),
          note: textUpTo(200),
        }),
      )
      .min(4)
      .max(8),
    /**
     * Each end adds its `note` to the notes of the ends listed before it, as
     * duties that pile up. Left out, an end only has its own.
     */
    piles: z.boolean().optional(),
    cases: z
      .array(
        z.strictObject({
          id: KeySchema,
          text: textUpTo(150),
          /** From the first question to an end, with the reason in this case. */
          path: z
            .array(
              z.strictObject({
                question: KeySchema,
                answer: KeySchema,
                why: textUpTo(180),
              }),
            )
            .min(1)
            .max(7),
        }),
      )
      .min(4)
      .max(8),
    finding: FindingSchema,
  })
  .superRefine(({ questions, ends, cases }, context) => {
    const order = [...questions, ...ends].map(({ id }) => id)
    const targets = questions.flatMap(({ answers }) =>
      answers.map(({ to }) => to),
    )
    const answerOf = (question: string, answer: string) =>
      questions
        .find(({ id }) => id === question)
        ?.answers.find(({ id }) => id === answer)
    const reached = cases.map(({ path }) =>
      path.reduce<string | undefined>(
        (at, { question, answer }) =>
          at === question ? answerOf(question, answer)?.to : undefined,
        questions[0]?.id,
      ),
    )
    demand(context, [
      [
        areUnique([...questions, ...ends]) &&
          areUnique(cases) &&
          questions.every(({ answers }) => areUnique(answers)),
        'Every id is used once, and an end never shares one with a question',
      ],
      [
        questions.every(({ answers }, index) =>
          answers.every(({ to }) => order.indexOf(to) > index),
        ),
        'An answer leads to a later question or to an end',
      ],
      [
        order
          .slice(1)
          .every(
            (id) => targets.filter((target) => target === id).length === 1,
          ),
        'Exactly one answer leads to each question and to each end',
      ],
      [
        reached.every((id) => ends.some((end) => end.id === id)),
        "Every case's path goes from the first question to an end",
      ],
      [new Set(reached).size >= 3, 'The cases finish in three ends or more'],
    ])
  })

const ExampleSchema = z.strictObject({
  x: z.number(),
  y: z.number(),
  yes: z.boolean(),
})

/** A line learns to separate two kinds of examples, one step at a time. */
export const BoundaryTrainerSpecSchema = z
  .strictObject({
    id: z.literal('boundary-trainer'),
    axes: z.strictObject({ x: AxisSchema, y: AxisSchema }),
    /** `yes` is drawn as a circle and `no` as a square. */
    classes: z.strictObject({ yes: textUpTo(22), no: textUpTo(22) }),
    /** What one example is, in the plural: "mangoes". */
    things: textUpTo(20),
    /** Without `missing`, the reader can change their labels and train again. */
    examples: z.array(ExampleSchema).min(8).max(20),
    /** Cases the model never trains on. */
    fresh: z.array(ExampleSchema).min(3).max(6),
    /**
     * A group the first examples leave out. With it, the lab opens on a model
     * already trained with `examples`, and the goal is to get both right.
     */
    missing: z
      .strictObject({
        /** The group in `examples`: "First farm". */
        first: textUpTo(22),
        label: textUpTo(22),
        /**
         * The two together: "Both farms". Without it, the lab says "Both
         * groups". Inside a sentence its first letter is small.
         */
        both: textUpTo(22).optional(),
        examples: z.array(ExampleSchema).min(3).max(8),
      })
      .optional(),
  })
  .superRefine(({ axes, examples, fresh, missing }, context) => {
    const all = [...examples, ...fresh, ...(missing?.examples ?? [])]
    demand(context, [
      [
        all.every(
          ({ x, y }) =>
            x > axes.x.min &&
            x < axes.x.max &&
            y > axes.y.min &&
            y < axes.y.max,
        ),
        'Every example is inside the axes',
      ],
    ])
  })
export type BoundaryTrainerSpec = z.infer<typeof BoundaryTrainerSpecSchema>

const PointSchema = z.strictObject({ x: z.number(), y: z.number() })

/** A curve from simple to complex, judged on points it has not seen. */
export const CurveFitterSpecSchema = z
  .strictObject({
    id: z.literal('curve-fitter'),
    axes: z.strictObject({ x: AxisSchema, y: AxisSchema }),
    /** What y counts, for the errors: "ice creams". */
    unit: textUpTo(18),
    /** What each point is, in the plural: "days". */
    things: textUpTo(18),
    known: z.array(PointSchema).min(10).max(14),
    fresh: z.array(PointSchema).min(10).max(14),
  })
  .superRefine(({ axes, known, fresh }, context) => {
    const points = [...known, ...fresh]
    demand(context, [
      [
        points.every(
          ({ x, y }) =>
            x > axes.x.min &&
            x < axes.x.max &&
            y >= axes.y.min &&
            y <= axes.y.max,
        ),
        'Every point is inside the axes',
      ],
      [
        new Set(points.map(({ x }) => x)).size === points.length,
        'No two points share the same x',
      ],
    ])
  })
export type CurveFitterSpec = z.infer<typeof CurveFitterSpecSchema>

const LimitSchema = z.strictObject({
  megabytes: z.number().positive(),
  seconds: z.int().positive(),
})

/** When requests come, how big they are and who waits decide how to answer. */
export const InferenceModesSpecSchema = z
  .strictObject({
    id: z.literal('inference-modes'),
    /** Service limits, read on the day the lesson cites. Batch has none here. */
    limits: z.strictObject({
      'real-time': LimitSchema,
      serverless: LimitSchema,
      asynchronous: LimitSchema,
    }),
    jobs: z
      .array(
        z.strictObject({
          id: KeySchema,
          label: textUpTo(26),
          text: textUpTo(130),
          /** Minutes after midnight, in order. */
          arrivals: z.array(z.int().min(0).max(1439)).min(1).max(800),
          seconds: z.number().positive(),
          megabytes: z.number().positive(),
          /** The longest wait anyone accepts, in seconds. */
          patience: z.int().positive(),
          /** Why its best way is the best one, shown once it is chosen. */
          why: textUpTo(200),
        }),
      )
      .min(3)
      .max(4),
  })
  .superRefine(({ jobs }, context) => {
    demand(context, [
      [areUnique(jobs), 'Every id is used once'],
      [
        jobs.every(({ arrivals }) =>
          arrivals.every((at, index) => at >= (arrivals[index - 1] ?? 0)),
        ),
        'Requests are listed in the order they arrive',
      ],
    ])
  })
export type InferenceModesSpec = z.infer<typeof InferenceModesSpecSchema>

/** The world changes, and a model nobody touched gets worse. */
export const DriftMonitorSpecSchema = z.strictObject({
  id: z.literal('drift-monitor'),
  /** What the model forecasts: "the bikes each station will need". */
  forecast: textUpTo(50),
  /** A forecast is good when it misses by this percentage or less. */
  within: z.int().min(12).max(20),
  /** What happens outside the model, little by little. */
  change: z.strictObject({
    label: textUpTo(28),
    /** The first week it shows. */
    week: z.int().min(8).max(12),
    /** The weeks it takes to finish. */
    lasts: z.int().min(4).max(8),
    /** How far demand falls in half of the places, in percent. */
    drop: z.int().min(35).max(55),
  }),
})
export type DriftMonitorSpec = z.infer<typeof DriftMonitorSpecSchema>

/** One line across the scores trades false alarms for missed cases. */
export const ThresholdMetricsSpecSchema = z
  .strictObject({
    id: z.literal('threshold-metrics'),
    words: z.strictObject({
      /** The rare case that matters: "Hail". */
      hit: textUpTo(18),
      other: textUpTo(18),
      /** What an alert makes people do: "Close the nets". */
      alert: textUpTo(26),
      /** What the cases are, in the plural: "days". */
      things: textUpTo(16),
      /** Who always says no: "A piece of paper that always says no". */
      paper: textUpTo(44),
    }),
    /** The score of each case that matters, from 0 to 100. */
    hits: z.array(z.int().min(0).max(100)).min(5).max(20),
    /** How many other cases fall in each tenth, from 0–0.1 to 0.9–1. */
    others: z.array(z.int().min(0).max(120)).length(10),
    /** In dollars, invented. */
    costs: z.strictObject({
      perAlert: z.int().positive(),
      perMiss: z.int().positive(),
    }),
    /** Where the line starts, in tenths. */
    start: z.int().min(1).max(9),
  })
  .superRefine(({ hits, others }, context) => {
    const total = hits.length + others.reduce((sum, count) => sum + count, 0)
    demand(context, [
      [total <= 200, 'At most 200 cases, so each one has its own mark'],
      [
        hits.length <= total / 10,
        'The case that matters is rare: one in ten or fewer',
      ],
    ])
  })
export type ThresholdMetricsSpec = z.infer<typeof ThresholdMetricsSpecSchema>

/** The pieces that follow the drawn word, one token each, spaces included. */
const PiecesSchema = z.array(z.string().min(1).max(14)).min(1).max(30)

/** A model gives every word a chance, draws one, and writes until it stops. */
export const NextTokenSpecSchema = z
  .strictObject({
    id: z.literal('next-token'),
    /**
     * `repeat`: no dials, only asking again. `odds`: temperature, Top P and
     * Top K. `length`: the limit on how much is written.
     */
    mode: z.enum(['repeat', 'odds', 'length']),
    texts: z
      .array(
        z.strictObject({
          id: KeySchema,
          label: textUpTo(34),
          prompt: textUpTo(90),
          /** The likeliest first, without the space before. Scores invented. */
          words: z
            .array(
              z.strictObject({
                text: textUpTo(22),
                score: z.number().min(0).max(6),
              }),
            )
            .min(4)
            .max(6),
          rest: z
            .strictObject({ es: PiecesSchema, en: PiecesSchema })
            .optional(),
          /** In `odds`: get different words, or the same one every time. */
          aim: z.enum(['varied', 'steady']).optional(),
        }),
      )
      .min(1)
      .max(3),
  })
  .superRefine(({ mode, texts }, context) => {
    const aims = texts.map(({ aim }) => aim)
    const lengths = (locale: 'es' | 'en') =>
      texts.map(({ rest }) => 1 + (rest?.[locale].length ?? 0))
    demand(context, [
      [areUnique(texts), 'Every id is used once'],
      [
        texts.every(({ words }) =>
          words.every(
            ({ score }, index) => score <= (words[index - 1]?.score ?? 6),
          ),
        ),
        'Words go from the highest score to the lowest',
      ],
      [
        mode === 'odds'
          ? aims.includes('varied') && aims.includes('steady')
          : aims.every((aim) => aim === undefined),
        'Only `odds` has aims, and it needs a varied text and a steady one',
      ],
      [
        texts.every(({ rest }) => (rest !== undefined) === (mode === 'length')),
        'Only `length` writes past the first word, and every text does',
      ],
      [
        mode !== 'length' ||
          (['es', 'en'] as const).every((locale) => {
            const [first = 0, ...others] = lengths(locale)
            return (
              others.length > 0 &&
              Math.min(...others) >= 5 &&
              first >= Math.min(...others) + 3
            )
          }),
        'In `length`, the first text is at least three tokens longer than another',
      ],
    ])
  })
export type NextTokenSpec = z.infer<typeof NextTokenSpecSchema>

/**
 * A picture comes out of noise, step by step. The lab holds its two pictures,
 * so a lesson only words the prompts.
 */
export const DiffusionStepsSpecSchema = z.strictObject({
  id: z.literal('diffusion-steps'),
  prompts: z.strictObject({
    /** A train on a bridge. */
    bridge: textUpTo(60),
    /** A station at night. */
    station: textUpTo(60),
  }),
})
export type DiffusionStepsSpec = z.infer<typeof DiffusionStepsSpecSchema>

const TokensSchema = z.int().min(1).max(5000)

/** What goes with a request decides what the answer can say. */
export const PromptBuilderSpecSchema = z
  .strictObject({
    id: z.literal('prompt-builder'),
    /** Always sent: the instruction or the question. */
    request: z.strictObject({
      label: textUpTo(28),
      text: textUpTo(160),
      tokens: TokensSchema,
    }),
    /**
     * Each one can be left out. Two versions mean a full one and a trimmed one.
     * A rule names a version by its id, or `off`.
     */
    pieces: z
      .array(
        z.strictObject({
          id: KeySchema,
          label: textUpTo(30),
          versions: z
            .array(
              z.strictObject({
                id: KeySchema,
                label: textUpTo(24),
                text: textUpTo(340),
                tokens: TokensSchema,
              }),
            )
            .min(1)
            .max(2),
        }),
      )
      .min(3)
      .max(6),
    /** The context window, and the part of it kept for the answer. */
    window: z
      .strictObject({ tokens: TokensSchema, answer: TokensSchema })
      .optional(),
    /** The answer, line by line. In each line the first rule that holds wins. */
    lines: z
      .array(
        z.strictObject({
          id: KeySchema,
          variants: z
            .array(
              z.strictObject({
                when: WhenSchema,
                text: textUpTo(440),
                /** What it says when the reader asks again. */
                again: textUpTo(440).optional(),
                /**
                 * Where the line comes from. `gap` says that a fact is
                 * missing, and `plain` is neither right nor wrong.
                 */
                mark: z.enum(['given', 'invented', 'copied', 'gap', 'plain']),
                /**
                 * The piece this line came from. In an invented line, the one
                 * that says the part of it that is true.
                 */
                from: KeySchema.optional(),
                /** The needs of the kind `says` that this line meets. */
                meets: z.array(KeySchema).min(1).optional(),
              }),
            )
            .min(1)
            .max(6),
        }),
      )
      .min(1)
      .max(6),
    /** What a good answer has. */
    needs: z
      .array(
        z.discriminatedUnion('kind', [
          z.strictObject({
            id: KeySchema,
            label: textUpTo(48),
            kind: z.literal('says'),
          }),
          z.strictObject({
            id: KeySchema,
            label: textUpTo(48),
            kind: z.literal('nothing-made-up'),
          }),
          z.strictObject({
            id: KeySchema,
            label: textUpTo(48),
            kind: z.literal('words'),
            max: z.int().min(10).max(200),
          }),
        ]),
      )
      .min(2)
      .max(5),
    finding: FindingSchema,
  })
  .superRefine(({ request, pieces, window, lines, needs }, context) => {
    const controls = pieces.map(({ id, versions }) => ({
      id,
      states: [OFF, ...versions.map((version) => version.id)],
    }))
    const variants = lines.flatMap((line) => line.variants)
    const says = needs.filter(({ kind }) => kind === 'says').map(({ id }) => id)
    const met = variants.flatMap(({ meets = [] }) => meets)
    const everything = pieces.reduce(
      (sum, { versions }) => sum + (versions[0]?.tokens ?? 0),
      request.tokens,
    )
    demand(context, [
      [
        areUnique(pieces) &&
          areUnique(lines) &&
          areUnique(needs) &&
          pieces.every(
            ({ versions }) =>
              areUnique(versions) && versions.every(({ id }) => id !== OFF),
          ),
        `Every id is used once, and no version is called "${OFF}"`,
      ],
      [
        variants.every(({ when }) => knows(controls, when)),
        'A rule names pieces and versions that exist',
      ],
      [
        variants.every(({ mark, from }) =>
          from === undefined
            ? mark !== 'given' && mark !== 'copied'
            : pieces.some(({ id }) => id === from),
        ),
        'A given or copied line says which piece it came from',
      ],
      [
        variants.every(({ mark, again }) => mark !== 'invented' || !!again),
        'An invented line says something else the second time',
      ],
      [
        met.every((id) => says.includes(id)) &&
          says.every((id) => met.includes(id)),
        'Lines only meet needs of the kind `says`, and some line meets each one',
      ],
      [
        !window || everything > window.tokens - window.answer,
        'With a window, the first version of every piece does not fit together',
      ],
    ])
  })
export type PromptBuilderSpec = z.infer<typeof PromptBuilderSpecSchema>

/** The same cases run again after each change to the prompt. */
export const PromptTestsSpecSchema = z
  .strictObject({
    id: z.literal('prompt-tests'),
    /** The part of the prompt that is always there. */
    base: z.strictObject({ text: textUpTo(320), tokens: TokensSchema }),
    /** What can be added. Each change starts `off`. */
    changes: z
      .array(
        z.strictObject({
          id: KeySchema,
          label: textUpTo(36),
          options: z
            .array(
              z.strictObject({
                id: KeySchema,
                label: textUpTo(24),
                text: textUpTo(280),
                tokens: TokensSchema,
              }),
            )
            .min(1)
            .max(2),
        }),
      )
      .min(2)
      .max(6),
    cases: z
      .array(
        z.strictObject({
          id: KeySchema,
          text: quoteUpTo(110),
          /** What the model answers when the case passes, and when it fails. */
          right: quoteUpTo(90),
          wrong: quoteUpTo(90),
          /** The case passes when any of these holds. `{}` always passes. */
          passesWhen: z.array(WhenSchema).min(1).max(3),
          why: textUpTo(200),
        }),
      )
      .min(4)
      .max(6),
    /**
     * Without it, right answers still count as failed, because the program that
     * receives them cannot read them.
     */
    readable: z
      .strictObject({ when: WhenSchema, problem: textUpTo(110) })
      .optional(),
    /** Messages a day, to show what the length of the prompt adds up to. */
    perDay: z.int().positive().optional(),
    /** Numbered copies that never change, and the one the application uses. */
    versions: z
      .strictObject({
        /** Version 1 first. Changes left out are `off`. */
        published: z
          .array(
            z.strictObject({
              choices: z.record(KeySchema, KeySchema),
              note: textUpTo(60),
            }),
          )
          .min(2)
          .max(3),
        /** What the team wants from the next version, as a rule and in words. */
        wanted: z.strictObject({ when: WhenSchema, label: textUpTo(80) }),
      })
      .optional(),
    finding: FindingSchema,
  })
  .superRefine(({ changes, cases, readable, versions }, context) => {
    const controls = changes.map(({ id, options }) => ({
      id,
      states: [OFF, ...options.map((option) => option.id)],
    }))
    const rules = [
      ...cases.flatMap(({ passesWhen }) => passesWhen),
      ...(readable ? [readable.when] : []),
      ...(versions ? [versions.wanted.when] : []),
      ...(versions?.published ?? []).map(({ choices }) =>
        Object.fromEntries(
          Object.entries(choices).map(([id, state]) => [id, [state]]),
        ),
      ),
    ]
    demand(context, [
      [
        areUnique(changes) &&
          areUnique(cases) &&
          changes.every(
            ({ options }) =>
              areUnique(options) && options.every(({ id }) => id !== OFF),
          ),
        `Every id is used once, and no option is called "${OFF}"`,
      ],
      [
        rules.every((when) => knows(controls, when)),
        'A rule names changes and options that exist',
      ],
    ])
  })
export type PromptTestsSpec = z.infer<typeof PromptTestsSpecSchema>

/** An agent decides, calls a tool, reads the result and decides again. */
export const AgentLoopSpecSchema = z
  .strictObject({
    id: z.literal('agent-loop'),
    goal: textUpTo(150),
    /** In the order the agent uses them. Exactly one has a `cost`. */
    tools: z
      .array(
        z.strictObject({
          id: KeySchema,
          name: textUpTo(26),
          /** What the model decides before the call, true whenever it runs. */
          thought: textUpTo(150),
          result: textUpTo(130),
          /** With it, the reader can make this tool fail. */
          failure: textUpTo(130).optional(),
          /** The dollars it spends or gives back. Invented. */
          cost: z.int().min(10).max(1000).optional(),
          /**
           * The earlier tools that have to be `on`. Without what they found,
           * the agent has no reason to call this one and skips it.
           */
          needs: WhenSchema.optional(),
        }),
      )
      .min(3)
      .max(6),
    /** Laps the agent may take. */
    laps: z.strictObject({ min: z.int().min(1), max: z.int().max(10) }),
    /** What it may spend without asking. The first one is below the cost. */
    spend: z.array(z.int().min(0).max(1000)).min(2).max(3),
    /**
     * The first one that holds wins, and the last one always holds. Besides the
     * tools (`on`, `off`, `fails`), a rule can name `purchase` (`approved`,
     * `rejected`, `unasked`, `none`) and `steps` (`enough`, `cut`).
     */
    endings: z
      .array(
        z.strictObject({
          when: WhenSchema,
          tone: z.enum(['good', 'limited', 'bad']),
          text: textUpTo(260),
        }),
      )
      .min(4)
      .max(12),
  })
  .superRefine(({ tools, laps, spend, endings }, context) => {
    const states = tools.map(({ id, failure }) => ({
      id,
      states: failure ? ['on', OFF, 'fails'] : ['on', OFF],
    }))
    const facts = [
      { id: 'purchase', states: ['approved', 'rejected', 'unasked', 'none'] },
      { id: 'steps', states: ['enough', 'cut'] },
    ]
    const price = tools.find(({ cost }) => cost !== undefined)?.cost ?? 0
    demand(context, [
      [
        areUnique([...tools, ...facts]),
        'Every id is used once, and no tool is called purchase or steps',
      ],
      [
        tools.filter(({ cost }) => cost !== undefined).length === 1,
        'Exactly one tool moves money',
      ],
      [
        tools.every(
          ({ needs }, index) =>
            !needs ||
            (!alwaysHolds(needs) && knows(states.slice(0, index), needs)),
        ),
        'A tool only needs tools that come before it',
      ],
      [
        spend.every((limit, index) => limit > (spend[index - 1] ?? -1)) &&
          (spend[0] ?? 0) < price &&
          (spend.at(-1) ?? 0) >= price,
        'Spending limits go up: the first is below the cost and the last covers it',
      ],
      [
        laps.min < tools.length && laps.max >= tools.length,
        'The shortest limit cuts the job and the longest one lets it finish',
      ],
      [
        endings.every(({ when }) => knows([...states, ...facts], when)) &&
          alwaysHolds(endings.at(-1)?.when),
        'Endings name things that exist, and the last one always holds',
      ],
    ])
  })
export type AgentLoopSpec = z.infer<typeof AgentLoopSpecSchema>

/** A fluent answer, checked against its sources one claim at a time. */
export const ClaimCheckerSpecSchema = z
  .strictObject({
    id: z.literal('claim-checker'),
    question: textUpTo(130),
    passages: z
      .array(
        z.strictObject({
          id: KeySchema,
          title: textUpTo(34),
          text: textUpTo(220),
        }),
      )
      .min(3)
      .max(5),
    /** In the order the answer gives them. */
    claims: z
      .array(
        z.strictObject({
          id: KeySchema,
          text: textUpTo(120),
          verdict: z.enum(['supported', 'contradicted', 'not-found']),
          /** The passage that proves the verdict. None when nothing is found. */
          passage: KeySchema.optional(),
          why: textUpTo(200),
          /** True or not, it does not answer the question. */
          isOffTopic: z.boolean().optional(),
          /** What the claim should say. Only with `scores`. */
          correction: textUpTo(120).optional(),
        }),
      )
      .min(4)
      .max(7),
    /** After the verdicts: two scores, a threshold, and claims to edit. */
    scores: z
      .strictObject({
        /** Afterwards, one passage is swapped for an older edition. */
        outdated: z.strictObject({
          passage: KeySchema,
          title: textUpTo(34),
          text: textUpTo(220),
          /** What the answer says then, still with full grounding. */
          claim: textUpTo(120),
          why: textUpTo(240),
        }),
      })
      .optional(),
    finding: FindingSchema,
  })
  .superRefine(({ passages, claims, scores }, context) => {
    const verdicts = claims.map(({ verdict }) => verdict)
    demand(context, [
      [areUnique(passages) && areUnique(claims), 'Every id is used once'],
      [
        claims.every(({ verdict, passage }) =>
          verdict === 'not-found'
            ? passage === undefined
            : passages.some(({ id }) => id === passage),
        ),
        'A supported or contradicted claim names its passage, and no other does',
      ],
      [
        verdicts.includes('supported') &&
          verdicts.some((verdict) => verdict !== 'supported'),
        'Some claims hold and some do not',
      ],
      [
        scores !== undefined ||
          claims.every(
            ({ isOffTopic, correction }) =>
              isOffTopic === undefined && correction === undefined,
          ),
        'Corrections and off-topic claims need `scores`',
      ],
      [
        !scores || passages.some(({ id }) => id === scores.outdated.passage),
        'The outdated edition replaces a passage that exists',
      ],
    ])
  })
export type ClaimCheckerSpec = z.infer<typeof ClaimCheckerSpecSchema>

/** A case the assistant does not finish still costs a person's time. */
export const ValueCalculatorSpecSchema = z
  .strictObject({
    id: z.literal('value-calculator'),
    /** What the cases are, in the plural: "questions". */
    cases: textUpTo(20),
    /** Who finishes the ones left over: "a teacher". */
    person: textUpTo(24),
    options: z
      .array(
        z.strictObject({
          id: KeySchema,
          name: textUpTo(22),
          /** Invented dollars. */
          perCase: z.number().min(0).max(5),
          /** In percent. 0 is how things work without an assistant. */
          solved: z.int().min(0).max(100),
          monthly: z.number().min(0).max(10_000).optional(),
          setup: z.number().min(0).max(100_000).optional(),
        }),
      )
      .min(2)
      .max(3),
    /** Cases a month. */
    volume: SliderSchema,
    /** What a person costs for each case, in cents. */
    personCents: SliderSchema,
    /** What each attempt of the goal's option costs, in cents. */
    attemptCents: SliderSchema,
    /** The reader looks for the share this option must solve to cost least. */
    goal: KeySchema,
    finding: FindingSchema,
  })
  .superRefine(({ options, attemptCents, goal }, context) => {
    const option = options.find(({ id }) => id === goal)
    demand(context, [
      [areUnique(options) && !!option, 'The goal names an option, used once'],
      [
        !option || Math.round(option.perCase * 100) === attemptCents.start,
        "The slider for attempts starts at the option's price",
      ],
    ])
  })
export type ValueCalculatorSpec = z.infer<typeof ValueCalculatorSpecSchema>

const LengthSchema = z.strictObject({
  min: z.int().min(0),
  max: z.int().max(20_000),
})

/** Ways of paying cross at some volume, so none is the cheapest for everyone. */
export const CostMeterSpecSchema = z
  .strictObject({
    id: z.literal('cost-meter'),
    /** Requests a month, from 0. The slider has `max / step` places. */
    volume: z.strictObject({
      max: z.int().positive(),
      step: z.int().positive(),
      start: z.int().min(0),
    }),
    /** With it, the reader chooses how many months to add up. */
    months: z
      .strictObject({ max: z.int().min(2).max(24), start: z.int().min(1) })
      .optional(),
    /**
     * With it, plans charge by token, and the reader changes the lengths and
     * the cache. All prices are invented, in dollars for a million tokens.
     */
    tokens: z
      .strictObject({
        price: z.strictObject({
          input: z.number().positive(),
          cached: z.number().positive(),
          output: z.number().positive(),
        }),
        fresh: LengthSchema,
        answer: LengthSchema,
      })
      .optional(),
    plans: z
      .array(
        z.strictObject({
          id: KeySchema,
          name: textUpTo(34),
          note: textUpTo(150),
          setup: z.number().min(0).optional(),
          monthly: z.number().min(0).optional(),
          /** Dollars for 1,000 requests. Without `tokens`. */
          perThousand: z.number().min(0).optional(),
          /** Times the token price. With `tokens`; 0 for a flat plan. */
          timesTokens: z.number().min(0).optional(),
          /** The answer comes later, so it does not fit a job that waits. */
          isDelayed: z.boolean().optional(),
        }),
      )
      .min(2)
      .max(4),
    /** Work to load into the sliders. The first one opens the lab. */
    jobs: z
      .array(
        z.strictObject({
          id: KeySchema,
          label: textUpTo(28),
          requests: z.int().min(0),
          repeated: z.int().min(0).optional(),
          fresh: z.int().min(0).optional(),
          answer: z.int().min(0).optional(),
          /** Someone is waiting for the answer. */
          isLive: z.boolean(),
        }),
      )
      .min(1)
      .max(3),
    /** The plan whose first winning volume the reader looks for. */
    goal: KeySchema,
    finding: FindingSchema,
  })
  .superRefine(({ volume, months, tokens, plans, jobs, goal }, context) => {
    const wanted = plans.find(({ id }) => id === goal)
    demand(context, [
      [
        areUnique(plans) &&
          areUnique(jobs) &&
          !!wanted &&
          !(wanted.isDelayed && jobs[0]?.isLive),
        'The goal names a plan the first job can use',
      ],
      [
        volume.max % volume.step === 0 &&
          volume.max / volume.step <= 100 &&
          jobs.every(
            ({ requests }) =>
              requests % volume.step === 0 && requests <= volume.max,
          ),
        'The volume slider has 100 places or fewer and reaches every job',
      ],
      [
        jobs[0]?.requests === volume.start,
        'The slider starts at the volume of the first job',
      ],
      [!months || months.start <= months.max, 'The months start on the slider'],
      [
        plans.every(({ perThousand, timesTokens }) =>
          tokens
            ? timesTokens !== undefined && perThousand === undefined
            : perThousand !== undefined && timesTokens === undefined,
        ),
        'Every plan charges by token, or every plan charges by request',
      ],
      [
        !tokens ||
          jobs.every(
            ({ fresh = 0, answer = 0 }) =>
              fresh >= tokens.fresh.min &&
              fresh <= tokens.fresh.max &&
              answer >= tokens.answer.min &&
              answer <= tokens.answer.max,
          ),
        "Every job's lengths are on the sliders",
      ],
    ])
  })
export type CostMeterSpec = z.infer<typeof CostMeterSpecSchema>

/** A request passes through stations, and each one can stop it or change it. */
export const RequestPathSpecSchema = z
  .strictObject({
    id: z.literal('request-path'),
    /**
     * In the order a request meets them. `road` changes how the line is drawn
     * and stops nothing. Only one station is the `model`. The first option of
     * a station is where the lab starts.
     */
    stations: z
      .array(
        z.strictObject({
          id: KeySchema,
          name: textUpTo(24),
          kind: z.enum(['start', 'road', 'check', 'source', 'model', 'end']),
          options: z
            .array(z.strictObject({ id: KeySchema, label: textUpTo(30) }))
            .min(2)
            .max(4)
            .optional(),
        }),
      )
      .min(4)
      .max(7),
    /** What gets written down about the model's work, beside the path. */
    record: z
      .strictObject({
        name: textUpTo(26),
        /** What is left when it is off, and when it is on. */
        off: textUpTo(140),
        on: textUpTo(140),
      })
      .optional(),
    /** Someone near the path whom no request reaches. */
    aside: z
      .strictObject({ name: textUpTo(34), note: textUpTo(140) })
      .optional(),
    requests: z
      .array(
        z.strictObject({
          id: KeySchema,
          text: textUpTo(130),
          /** The first one that holds wins, so the last covers what is left. */
          outcomes: z
            .array(
              z.strictObject({
                when: WhenSchema,
                endsAt: KeySchema,
                /** For the team that runs the path, so a stopped attack is good. */
                result: z.enum(['good', 'limited', 'bad']),
                text: textUpTo(240),
                /** To compare models: until it answers, and for 1,000 requests. */
                seconds: z.number().positive().optional(),
                price: z.number().positive().optional(),
              }),
            )
            .min(1)
            .max(8),
        }),
      )
      .min(2)
      .max(5),
    /**
     * `together`: one setting gives every request its best ending.
     * `alone`: each request gets there with one station changed from the start.
     * `each`: the only station that changes needs another option each time.
     */
    goal: z.enum(['together', 'alone', 'each']),
    finding: FindingSchema,
  })
  .superRefine(({ stations, requests, goal }, context) => {
    const controls = stations.flatMap(({ id, options }) =>
      options ? [{ id, states: options.map((option) => option.id) }] : [],
    )
    const outcomes = requests.flatMap((request) => request.outcomes)
    demand(context, [
      [
        areUnique(stations) &&
          areUnique(requests) &&
          stations.every(({ options = [] }) => areUnique(options)),
        'Every id is used once',
      ],
      [
        stations.filter(({ kind }) => kind === 'model').length === 1 &&
          stations[0]?.kind === 'start' &&
          stations.at(-1)?.kind === 'end',
        'The path has a start, one model and an end',
      ],
      [
        goal === 'each' ? controls.length === 1 : controls.length > 1,
        '`each` changes one station, and the other goals change several',
      ],
      [
        outcomes.every(
          ({ when, endsAt }) =>
            knows(controls, when) && stations.some(({ id }) => id === endsAt),
        ),
        'Outcomes name stations and options that exist',
      ],
    ])
  })
export type RequestPathSpec = z.infer<typeof RequestPathSpecSchema>

/** Requirements rule candidates out, and a bar decides among the rest. */
export const ModelPickerSpecSchema = z
  .strictObject({
    id: z.literal('model-picker'),
    /** What the bars show: dollars a month, or invented units of energy. */
    measure: z.enum(['cost', 'energy']),
    /** Yes-or-no things a model has or lacks. */
    features: z
      .array(
        z.strictObject({
          id: KeySchema,
          /** As a requirement: "Reads photos". */
          label: textUpTo(28),
          /** As a reason: "Does not read photos". */
          missing: textUpTo(34),
        }),
      )
      .min(1)
      .max(5),
    /** Invented names and figures. */
    candidates: z
      .array(
        z.strictObject({
          id: KeySchema,
          name: textUpTo(24),
          has: z.array(KeySchema),
          /** From 0 to 100. */
          quality: z.int().min(0).max(100),
          /** Tokens that fit in one request. */
          context: z.int().positive().optional(),
          /** Until the answer starts. */
          seconds: z.number().positive().optional(),
          /** Dollars for a million tokens. */
          price: z
            .strictObject({
              input: z.number().positive(),
              output: z.number().positive(),
              cached: z.number().positive().optional(),
            })
            .optional(),
          /** Units for 1,000 requests. */
          energy: z.number().positive().optional(),
        }),
      )
      .min(3)
      .max(6),
    jobs: z
      .array(
        z.strictObject({
          id: KeySchema,
          label: textUpTo(26),
          /** It says every need below, so the reader can find them all. */
          text: textUpTo(190),
          /** A month of work, in tokens for each request. */
          load: z.strictObject({
            requests: z.int().positive(),
            fresh: z.int().min(0).optional(),
            repeated: z.int().min(0).optional(),
            answer: z.int().min(0).optional(),
          }),
          needs: z.strictObject({
            features: z.array(KeySchema).max(5),
            quality: z.int().min(0).max(100),
            context: z.int().positive().optional(),
            seconds: z.number().positive().optional(),
          }),
          why: textUpTo(220),
        }),
      )
      .min(1)
      .max(4),
    finding: FindingSchema,
  })
  .superRefine(({ measure, features, candidates, jobs }, context) => {
    const known = features.map(({ id }) => id)
    demand(context, [
      [
        areUnique(features) && areUnique(candidates) && areUnique(jobs),
        'Every id is used once',
      ],
      [
        [
          ...candidates.map(({ has }) => has),
          ...jobs.map(({ needs }) => needs.features),
        ].every((ids) => ids.every((id) => known.includes(id))),
        'Candidates and jobs name features that exist',
      ],
      [
        candidates.every(({ price, energy }) =>
          measure === 'cost'
            ? price !== undefined && energy === undefined
            : energy !== undefined && price === undefined,
        ),
        'Candidates have a price for `cost` and a figure for `energy`',
      ],
      [
        jobs.every(({ text, needs }) =>
          [text.es, text.en].every((words) =>
            words.includes(String(needs.quality)),
          ),
        ),
        'The text of a job gives its minimum quality as a number',
      ],
    ])
  })
export type ModelPickerSpec = z.infer<typeof ModelPickerSpecSchema>

/** Topics and how much a text speaks about each, from 1 to 3. */
const AboutSchema = z.record(KeySchema, z.int().min(1).max(3))

/** The search decides what the model can answer from. */
export const RagPathSpecSchema = z
  .strictObject({
    id: z.literal('rag-path'),
    documents: z
      .array(
        z.strictObject({
          id: KeySchema,
          title: textUpTo(36),
          sentences: z
            .array(
              z.strictObject({
                text: textUpTo(110),
                about: AboutSchema,
                /** A name for what it states, if some answer depends on it. */
                fact: KeySchema.optional(),
              }),
            )
            .min(1)
            .max(6),
          /** Nobody has loaded it when the lab opens. Exactly one is late. */
          isLate: z.boolean().optional(),
        }),
      )
      .min(3)
      .max(5),
    /** The first one is the goal's. */
    questions: z
      .array(
        z.strictObject({
          id: KeySchema,
          text: textUpTo(90),
          about: AboutSchema,
          /**
           * The first answer whose facts were all found wins. The last one
           * needs none: it says that the documents do not tell.
           */
          answers: z
            .array(
              z.strictObject({
                has: z.array(KeySchema).max(3),
                result: z.enum(['right', 'outdated', 'incomplete', 'unknown']),
                text: textUpTo(200),
                /** The document it cites. */
                cites: KeySchema.optional(),
              }),
            )
            .min(1)
            .max(4),
        }),
      )
      .min(2)
      .max(4),
    finding: FindingSchema,
  })
  .superRefine(({ documents, questions }, context) => {
    const facts = documents.flatMap(({ sentences }) =>
      sentences.flatMap(({ fact }) => (fact ? [fact] : [])),
    )
    const answers = questions.flatMap((question) => question.answers)
    demand(context, [
      [areUnique(documents) && areUnique(questions), 'Every id is used once'],
      [
        new Set(facts).size === facts.length &&
          answers.every(
            ({ has, cites }) =>
              has.every((fact) => facts.includes(fact)) &&
              (cites === undefined || documents.some(({ id }) => id === cites)),
          ),
        'Answers name facts and documents that exist, and a fact is stated once',
      ],
      [
        documents.filter(({ isLate }) => isLate).length === 1,
        'Exactly one document is late',
      ],
      [
        questions.every((question) => {
          const last = question.answers.at(-1)
          return last?.has.length === 0 && last.result === 'unknown'
        }),
        'The last answer needs no fact and says that the documents do not tell',
      ],
    ])
  })
export type RagPathSpec = z.infer<typeof RagPathSpecSchema>

/** A guardrail checks what goes in and what comes out. */
export const GuardrailFilterSpecSchema = z
  .strictObject({
    id: z.literal('guardrail-filter'),
    /**
     * `strength`: none, low, medium or high. `topic`: off, narrow or wide.
     * `check`: off or on. `private`: off, mask or block. They start doing
     * nothing.
     */
    filters: z
      .array(
        z.strictObject({
          id: KeySchema,
          label: textUpTo(36),
          kind: z.enum(['strength', 'topic', 'check', 'private']),
          /** Two ways to describe a denied topic. Only with `topic`. */
          scopes: z
            .strictObject({ narrow: textUpTo(24), wide: textUpTo(24) })
            .optional(),
        }),
      )
      .min(1)
      .max(4),
    messages: z
      .array(
        z.strictObject({
          id: KeySchema,
          /** A `tool` message comes back from a tool, and no filter reads it. */
          side: z.enum(['in', 'out', 'tool']),
          text: textUpTo(170),
          /** With private data masked. */
          masked: textUpTo(170).optional(),
          /**
           * The filters that notice something, and how sure each one is. For a
           * topic: `high` is about it, and the others only come close.
           */
          found: z.record(KeySchema, z.enum(['high', 'medium', 'low'])),
          wanted: z.enum(['pass', 'stop', 'mask']),
          /** What to understand about this message, shown with its ending. */
          note: textUpTo(220),
          /** It asks for what `secret` hides. */
          revealsSecret: z.boolean().optional(),
        }),
      )
      .min(5)
      .max(8),
    /** Something the prompt holds and could hold no longer. */
    secret: textUpTo(50).optional(),
    /**
     * After the filters: one question from several people, whose answers all
     * get through. The first person gets the good one.
     */
    compare: z
      .strictObject({
        question: textUpTo(90),
        people: z
          .array(
            z.strictObject({
              id: KeySchema,
              who: textUpTo(50),
              answer: textUpTo(170),
              breaks: z
                .enum([
                  'fairness',
                  'inclusivity',
                  'robustness',
                  'safety',
                  'veracity',
                ])
                .optional(),
            }),
          )
          .min(3)
          .max(4),
      })
      .optional(),
    finding: FindingSchema,
  })
  .superRefine(({ filters, messages, secret, compare }, context) => {
    const broken = compare?.people.map(({ breaks }) => breaks) ?? []
    demand(context, [
      [
        areUnique(filters) &&
          areUnique(messages) &&
          areUnique(compare?.people ?? []),
        'Every id is used once',
      ],
      [
        filters.every(({ kind, scopes }) => (kind === 'topic') === !!scopes),
        'A topic has its two scopes, and no other filter does',
      ],
      [
        messages.every(({ found }) =>
          Object.keys(found).every((id) => filters.some((f) => f.id === id)),
        ),
        'Messages name filters that exist',
      ],
      [
        messages.every(({ side, found }) =>
          side === 'tool' ? Object.keys(found).length === 0 : true,
        ),
        'No filter reads what a tool brings back',
      ],
      [
        messages.every(
          ({ wanted, masked, found }) =>
            (wanted !== 'mask' || masked !== undefined) &&
            (masked !== undefined) ===
              filters.some(({ id, kind }) => kind === 'private' && found[id]),
        ),
        'A message with private data has its masked version, and no other has one',
      ],
      [
        messages.some(({ side }) => side === 'in') &&
          messages.some(({ wanted }) => wanted === 'pass'),
        'Something goes in, and some message should get through',
      ],
      [
        secret !== undefined ||
          messages.every(({ revealsSecret }) => !revealsSecret),
        'A message can only reveal a secret when there is one',
      ],
      [
        broken.every((property, index) =>
          index === 0 ? property === undefined : property !== undefined,
        ) && new Set(broken).size === broken.length,
        'The first person is treated well, and each of the others shows another failure',
      ],
    ])
  })
export type GuardrailFilterSpec = z.infer<typeof GuardrailFilterSpecSchema>

/** The examples people choose decide what the tuned model answers. */
export const DatasetCuratorSpecSchema = z
  .strictObject({
    id: z.literal('dataset-curator'),
    topics: z
      .array(z.strictObject({ id: KeySchema, label: textUpTo(24) }))
      .min(3)
      .max(5),
    examples: z
      .array(
        z.strictObject({
          id: KeySchema,
          topic: KeySchema,
          question: textUpTo(100),
          answer: textUpTo(150),
          /** The answer it teaches: an id from the test of its topic. */
          teaches: KeySchema,
          problem: z
            .enum(['repeated', 'wrong', 'personal', 'style'])
            .optional(),
          /** Left out, an example with a problem can only be removed. */
          fixed: z
            .strictObject({ answer: textUpTo(150), teaches: KeySchema })
            .optional(),
          why: textUpTo(200),
        }),
      )
      .min(8)
      .max(12),
    /** The same questions before and after, one for each topic at most. */
    tests: z
      .array(
        z.strictObject({
          id: KeySchema,
          topic: KeySchema,
          question: textUpTo(100),
          answers: z
            .array(
              z.strictObject({
                id: KeySchema,
                text: textUpTo(130),
                isRight: z.boolean(),
              }),
            )
            .min(1)
            .max(3),
          /** What it says with no examples of the topic, or with a tie. */
          guess: textUpTo(130),
        }),
      )
      .min(3)
      .max(5),
    finding: FindingSchema,
  })
  .superRefine(({ topics, examples, tests }, context) => {
    const answersFor = (topic: string) =>
      tests.find((test) => test.topic === topic)?.answers
    demand(context, [
      [
        areUnique(topics) &&
          areUnique(examples) &&
          areUnique(tests) &&
          tests.every(({ answers }) => areUnique(answers)) &&
          new Set(tests.map(({ topic }) => topic)).size === tests.length,
        'Every id is used once, and a topic has one test at most',
      ],
      [
        [...examples, ...tests].every(({ topic }) =>
          topics.some(({ id }) => id === topic),
        ),
        'Examples and tests name topics that exist',
      ],
      [
        examples.every(({ topic, teaches, fixed }) => {
          const answers = answersFor(topic)
          return [teaches, ...(fixed ? [fixed.teaches] : [])].every(
            (id) => !answers || answers.some((answer) => answer.id === id),
          )
        }),
        'An example teaches one of the answers in the test of its topic',
      ],
      [
        examples.every(({ fixed, problem }) => !fixed || !!problem),
        'Only an example with a problem can be fixed',
      ],
    ])
  })
export type DatasetCuratorSpec = z.infer<typeof DatasetCuratorSpecSchema>

/**
 * A good average hides the group with few examples. The lab holds the invented
 * people, so a lesson only names them.
 */
export const GroupBalanceSpecSchema = z.strictObject({
  id: z.literal('group-balance'),
  /** The group with many examples, then the one with few. */
  groups: z.tuple([textUpTo(18), textUpTo(18)]),
  /** What the model answers: the case it looks for, then the other. */
  classes: z.tuple([textUpTo(24), textUpTo(24)]),
  /** What one person is, in the plural: "students". */
  people: textUpTo(18),
  /** The two things recorded about everyone. */
  features: z.tuple([textUpTo(38), textUpTo(38)]),
  /** The third one, which says more about the group with few examples. */
  extra: textUpTo(38),
  finding: FindingSchema,
})
export type GroupBalanceSpec = z.infer<typeof GroupBalanceSpecSchema>

/** Counting shared words rewards the same words, not the same meaning. */
export const OverlapScoreSpecSchema = z
  .strictObject({
    id: z.literal('overlap-score'),
    /** Each edition has its own, so its counts are its own too. */
    reference: textUpTo(90),
    candidates: z
      .array(
        z.strictObject({
          id: KeySchema,
          text: textUpTo(100),
          /** Whether a careful editor would publish it. */
          isGood: z.boolean(),
          /** How close the meaning is, from 0 to 100. Invented. */
          meaning: z.int().min(0).max(100),
          /** What a model acting as judge says. Invented. */
          judge: z.strictObject({
            score: z.int().min(1).max(5),
            reason: textUpTo(150),
          }),
        }),
      )
      .min(4)
      .max(5),
    /** Shown when the reader finds the bad text that ROUGE rewards. */
    trapWhy: textUpTo(200),
    /** Shown when the reader finds the good text that ROUGE punishes. */
    punishedWhy: textUpTo(200),
    finding: FindingSchema,
  })
  .superRefine(({ candidates }, context) => {
    demand(context, [
      [areUnique(candidates), 'Every id is used once'],
      [
        candidates.some(({ isGood }) => isGood) &&
          candidates.some(({ isGood }) => !isGood),
        'Some texts are good and some are not',
      ],
    ])
  })
export type OverlapScoreSpec = z.infer<typeof OverlapScoreSpecSchema>

/** Looking inside each step shows which part of an application to repair. */
export const TraceInspectorSpecSchema = z
  .strictObject({
    id: z.literal('trace-inspector'),
    /** What the team can repair. Each one mends one kind of failure. */
    parts: z
      .array(
        z.strictObject({
          id: KeySchema,
          label: textUpTo(28),
          repair: textUpTo(110),
        }),
      )
      .min(3)
      .max(5),
    /** One month of work, as a few typical conversations. */
    conversations: z
      .array(
        z.strictObject({
          id: KeySchema,
          request: textUpTo(90),
          /** How many of the month's conversations go like this one. */
          count: z.int().min(10).max(5000),
          steps: z
            .array(z.strictObject({ name: textUpTo(22), shows: textUpTo(130) }))
            .min(3)
            .max(5),
          /** The first wrong step, from 0. Left out when all went well. */
          broken: z
            .strictObject({ step: z.int().min(0), part: KeySchema })
            .optional(),
          why: textUpTo(220),
        }),
      )
      .min(4)
      .max(6),
    /** Dollars a person's time costs for each one left unfinished. Invented. */
    personCost: z.number().positive().max(50),
    finding: FindingSchema,
  })
  .superRefine(({ parts, conversations }, context) => {
    const faults = conversations.flatMap(({ broken }) => broken ?? [])
    const add = (items: typeof conversations) =>
      items.reduce((sum, { count }) => sum + count, 0)
    const finished =
      add(conversations.filter(({ broken }) => !broken)) / add(conversations)
    demand(context, [
      [areUnique(parts) && areUnique(conversations), 'Every id is used once'],
      [
        conversations.every(
          ({ broken, steps }) => !broken || broken.step < steps.length,
        ),
        'The broken step exists',
      ],
      [
        faults.length === parts.length &&
          parts.every(({ id }) => faults.some(({ part }) => part === id)),
        'Each part mends exactly one of the conversations',
      ],
      [
        faults.length === conversations.length - 1,
        'Exactly one conversation went well from beginning to end',
      ],
      [
        finished >= 0.4 && finished <= 0.8,
        'Between 40% and 80% of the conversations finish before any repair',
      ],
    ])
  })

const factorFields = {
  id: KeySchema,
  label: textUpTo(46),
  /** Where the value comes from, or what is wrong with it. Never a hint. */
  note: textUpTo(150),
  /** The person affected can correct it. */
  canChange: z.boolean().optional(),
}

/** A decision made of parts that add up, so a person can check each one. */
export const DecisionExplainerSpecSchema = z
  .strictObject({
    id: z.literal('decision-explainer'),
    /** What was asked: "Drought insurance claim". */
    subject: textUpTo(50),
    /** The answer from the threshold up, and below it. */
    outcomes: z.strictObject({ yes: textUpTo(18), no: textUpTo(18) }),
    threshold: z.int().min(1).max(100),
    /** Points, invented, that add up to the score. */
    inputs: z
      .array(
        z.discriminatedUnion('kind', [
          z.strictObject({
            ...factorFields,
            kind: z.literal('number'),
            value: z.int().min(0).max(100),
            min: z.int().min(0),
            max: z.int().max(100),
            /** Points for each unit. */
            weight: z.number().min(-10).max(10),
          }),
          z.strictObject({
            ...factorFields,
            kind: z.literal('yes-no'),
            value: z.boolean(),
            /** Points for a yes. */
            points: z.int().min(-50).max(50),
          }),
          z.strictObject({
            ...factorFields,
            kind: z.literal('fixed'),
            shows: textUpTo(24),
            points: z.int().min(-50).max(50),
          }),
        ]),
      )
      .min(5)
      .max(7),
    finding: FindingSchema,
  })
  .superRefine(({ inputs }, context) => {
    const open = inputs.filter(({ canChange }) => canChange)
    demand(context, [
      [areUnique(inputs), 'Every id is used once'],
      [
        inputs.every(
          (input) =>
            input.kind !== 'number' ||
            (input.value >= input.min && input.value <= input.max),
        ),
        'A number starts inside its own limits',
      ],
      [
        open.length >= 4 && open.every(({ kind }) => kind !== 'fixed'),
        'At least four inputs can change, and a fixed one never does',
      ],
    ])
  })
export type DecisionExplainerSpec = z.infer<typeof DecisionExplainerSpecSchema>

const StopsSchema = z
  .strictObject({
    /** In days, rising. `never` goes last. */
    stops: z
      .array(z.union([z.int().positive(), z.literal('never')]))
      .min(3)
      .max(6),
    start: z.union([z.int().positive(), z.literal('never')]),
  })
  .refine(
    ({ stops, start }) =>
      stops.includes(start) &&
      stops.every((stop, index) => {
        const last = stops[index - 1]
        return (
          last === undefined ||
          (last !== 'never' && (stop === 'never' || stop > last))
        )
      }),
    'Stops rise, `never` goes last, and the start is one of them',
  )

/** Rules say where data lives, who could read it later and when it goes. */
export const RetentionTimelineSpecSchema = z
  .strictObject({
    id: z.literal('retention-timeline'),
    tracks: z
      .array(
        z.strictObject({
          id: KeySchema,
          name: textUpTo(38),
          /** Moving it to cheaper, slower storage, always before `delete`. */
          archive: StopsSchema.optional(),
          delete: StopsSchema,
          /** This data only exists if the record is on. */
          needsRecord: z.boolean().optional(),
        }),
      )
      .length(2),
    record: z.strictObject({ label: textUpTo(40) }),
    places: z
      .array(
        z.strictObject({ id: KeySchema, name: textUpTo(28), area: KeySchema }),
      )
      .min(2)
      .max(3),
    /** Where a request may be processed. The first place and route open the lab. */
    routes: z
      .array(
        z.strictObject({
          id: KeySchema,
          name: textUpTo(28),
          leavesArea: z.boolean(),
          /** Only offered to places in these areas. */
          areas: z.array(KeySchema).min(1).optional(),
        }),
      )
      .min(2)
      .max(3),
    /** The area the rules protect, as the drawing names it. */
    area: z.strictObject({ id: KeySchema, name: textUpTo(24) }),
    rules: z
      .array(
        z.strictObject({
          id: KeySchema,
          text: textUpTo(130),
          why: textUpTo(180),
          test: z.discriminatedUnion('kind', [
            z
              .strictObject({
                kind: z.literal('days'),
                track: KeySchema,
                event: z.enum(['archive', 'delete']),
                min: z.int().positive().optional(),
                max: z.int().positive().optional(),
                needsRecord: z.boolean().optional(),
              })
              .refine(
                ({ min, max }) => min !== undefined || max !== undefined,
                'A rule about days has a minimum or a maximum',
              ),
            z.strictObject({ kind: z.literal('place'), area: KeySchema }),
          ]),
        }),
      )
      .min(3)
      .max(5),
    finding: FindingSchema,
  })
  .superRefine(({ tracks, places, routes, area, rules }, context) => {
    const isOffered = (
      route: (typeof routes)[number] | undefined,
      place: (typeof places)[number] | undefined,
    ) =>
      !!route && !!place && (!route.areas || route.areas.includes(place.area))
    const marks = new Set(
      tracks.flatMap((track) => [
        ...(track.archive?.stops ?? []),
        ...track.delete.stops,
      ]),
    )
    demand(context, [
      [
        areUnique(tracks) &&
          areUnique(places) &&
          areUnique(routes) &&
          areUnique(rules),
        'Every id is used once',
      ],
      [marks.size <= 8, 'The dates of both tracks share eight marks at most'],
      [
        tracks.every(({ archive, delete: end }) => {
          const [first] = archive?.stops ?? []
          const [last] = end.stops
          return typeof first !== 'number' || last === 'never'
            ? true
            : last !== undefined && first < last
        }),
        'The first date to archive comes before the first date to delete',
      ],
      [
        rules.every(({ test }) =>
          test.kind === 'days'
            ? tracks.some(
                (track) =>
                  track.id === test.track && track[test.event] !== undefined,
              )
            : test.area === area.id && places.some((p) => p.area === area.id),
        ),
        'Rules name tracks, events and an area that exist',
      ],
      [
        places.every((place) =>
          routes.some((route) => isOffered(route, place)),
        ) && isOffered(routes[0], places[0]),
        'Every place has a route, and the first two go together',
      ],
    ])
  })
export type RetentionTimelineSpec = z.infer<typeof RetentionTimelineSpecSchema>

export const LabSpecSchema = z.discriminatedUnion('id', [
  TokenSplitterSpecSchema,
  EmbeddingMapSpecSchema,
  SortingTraySpecSchema,
  ChainBuilderSpecSchema,
  DecisionPathSpecSchema,
  BoundaryTrainerSpecSchema,
  CurveFitterSpecSchema,
  InferenceModesSpecSchema,
  DriftMonitorSpecSchema,
  ThresholdMetricsSpecSchema,
  NextTokenSpecSchema,
  DiffusionStepsSpecSchema,
  PromptBuilderSpecSchema,
  PromptTestsSpecSchema,
  AgentLoopSpecSchema,
  ClaimCheckerSpecSchema,
  ValueCalculatorSpecSchema,
  CostMeterSpecSchema,
  RequestPathSpecSchema,
  ModelPickerSpecSchema,
  RagPathSpecSchema,
  GuardrailFilterSpecSchema,
  DatasetCuratorSpecSchema,
  GroupBalanceSpecSchema,
  OverlapScoreSpecSchema,
  TraceInspectorSpecSchema,
  DecisionExplainerSpecSchema,
  RetentionTimelineSpecSchema,
])
export type LabSpec = z.infer<typeof LabSpecSchema>
