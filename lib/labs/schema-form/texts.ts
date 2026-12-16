import type { Locale } from '@/lib/i18n/types'
import { fillText, pick } from '@/lib/i18n/utils'
import { SCHEMA_FORM_TEXT, UNCLEAR } from '@/lib/labs/schema-form/constants'
import type { Invoice, SchemaFormSpec } from '@/lib/labs/schema-form/schema'
import type { Answer, Did, SchemaFormState } from '@/lib/labs/schema-form/types'
import {
  addsUp,
  extract,
  isFaithful,
  isLoose,
  isSolved,
  sumOf,
} from '@/lib/labs/schema-form/utils'

type Answering = (
  spec: SchemaFormSpec,
  state: SchemaFormState,
  locale: Locale,
) => Answer[]

type TextKey = keyof typeof SCHEMA_FORM_TEXT

const say = (
  key: TextKey,
  locale: Locale,
  values: Record<string, string | number> = {},
): string => fillText(pick(SCHEMA_FORM_TEXT[key], locale), values)

const find = (
  { invoices }: SchemaFormSpec,
  test: (invoice: Invoice) => boolean,
): Invoice[] => invoices.filter(test).slice(0, 1)

const answer = (isGood: boolean, text: string): Answer => ({ isGood, text })

const answerOrder: Answering = (spec, { shape }, locale) =>
  find(spec, ({ order }) => order === undefined).map(
    ({ supplier, madeUpOrder }) =>
      shape.order === 'nullable'
        ? answer(true, say('orderNull', locale, { supplier }))
        : answer(
            false,
            say('orderMadeUp', locale, {
              supplier,
              value: madeUpOrder?.[locale] ?? '',
            }),
          ),
  )

const answerOther: Answering = ({ fields, invoices }, { shape }, locale) =>
  invoices.flatMap(({ unit, quantity }) =>
    unit.kind === 'unlisted'
      ? [
          answer(
            shape.other,
            say(shape.other ? 'otherOn' : 'otherOff', locale, {
              quantity: quantity[locale],
              detail: fields.detail,
              word: unit.detail[locale],
              value: shape.unclear ? UNCLEAR : unit.forced,
            }),
          ),
        ]
      : [],
  )

const answerUnclear: Answering = ({ invoices }, { shape }, locale) =>
  invoices.flatMap(({ unit, quantity }) =>
    unit.kind === 'ambiguous'
      ? [
          answer(
            shape.unclear,
            say(shape.unclear ? 'unclearOn' : 'unclearOff', locale, {
              quantity: quantity[locale],
              a: unit.readings[0],
              b: unit.readings[1],
              value: unit.forced,
            }),
          ),
        ]
      : [],
  )

const answerTotal: Answering = ({ invoices }, { shape }, locale) => [
  shape.total === 'nullable'
    ? answer(false, say('totalNull', locale, { n: invoices.length }))
    : answer(true, say('totalRequired', locale, { n: invoices.length })),
]

const answerPick: Answering = (spec, { pick: picked }, locale) =>
  find(spec, ({ id }) => id === picked).map((invoice) =>
    answer(
      !addsUp(invoice),
      say(addsUp(invoice) ? 'addsUp' : 'odd', locale, {
        supplier: invoice.supplier,
        a: invoice.amounts[0],
        b: invoice.amounts[1],
        sum: sumOf(invoice),
        total: invoice.total,
      }),
    ),
  )

const ANSWERS: Record<Did, Answering> = {
  start: () => [],
  order: answerOrder,
  other: answerOther,
  unclear: answerUnclear,
  total: answerTotal,
  pick: answerPick,
}

/** Whether the last choice was right, and why. Nothing before the first one. */
export const answerChoice = (
  spec: SchemaFormSpec,
  state: SchemaFormState,
  locale: Locale,
): Answer | null => ANSWERS[state.did](spec, state, locale)[0] ?? null

const sayCount = (
  { invoices }: SchemaFormSpec,
  { shape }: SchemaFormState,
  locale: Locale,
): string => {
  const total = invoices.length
  const wrong = invoices.filter(
    (invoice) => !isFaithful(extract(invoice, shape, locale)),
  ).length
  if (wrong === 0) return say('noneWrong', locale, { total })
  return say(wrong === 1 ? 'oneWrong' : 'someWrong', locale, { wrong, total })
}

/** How the records are now, and what the schema still gets wrong. */
export const describeState = (
  spec: SchemaFormSpec,
  state: SchemaFormState,
  locale: Locale,
): string => {
  const { shape, did } = state
  const [picked] = find(spec, ({ id }) => id === state.pick)
  if (did === 'pick' && picked && !addsUp(picked))
    return say('found', locale, { supplier: picked.supplier })
  const isLost = shape.unclear && !shape.other
  return [
    sayCount(spec, state, locale),
    ...spec.invoices.flatMap(({ unit, quantity }) =>
      isLost && unit.kind === 'unlisted'
        ? [
            say('lost', locale, {
              quantity: quantity[locale],
              word: unit.detail[locale],
            }),
          ]
        : [],
    ),
    ...(isLoose(spec, shape)
      ? [say('loose', locale, { name: spec.fields.total.name })]
      : []),
  ].join(' ')
}

/** The challenge has two steps: the schema, and what no schema can see. */
export const describeGoal = (
  state: SchemaFormState,
  locale: Locale,
): { reached: boolean; text: string } => {
  if (isSolved(state)) return { reached: true, text: say('goalFound', locale) }
  return {
    reached: false,
    text: say(state.isShaped ? 'goalPick' : 'goalShape', locale),
  }
}

/** The name of the button that answers with an invoice. */
export const namePick = (
  { supplier, amounts, total }: Invoice,
  locale: Locale,
): string =>
  say('pick', locale, { supplier, a: amounts[0], b: amounts[1], total })

/** What the drawing shows now, for who cannot see it. */
export const describeDrawing = (
  spec: SchemaFormSpec,
  state: SchemaFormState,
  locale: Locale,
): string => {
  const { fields, invoices } = spec
  const records = invoices.map((invoice) => {
    const record = extract(invoice, state.shape, locale)
    const { order, unit, detail, total } = record
    const cells = [
      say(order.verdict === 'wrong' ? 'drawnWrongOrder' : 'drawnCell', locale, {
        name: fields.order.name,
        value: String(order.value),
      }),
      say('drawnUnit', locale, {
        name: fields.unit.name,
        value: String(unit.value),
        quantity: invoice.quantity[locale],
      }),
      ...(detail === null
        ? []
        : [say('drawnCell', locale, { name: fields.detail, value: detail })]),
      say(state.pick === invoice.id ? 'drawnSum' : 'drawnCell', locale, {
        name: fields.total.name,
        value: String(total.value),
        sum: sumOf(invoice),
      }),
    ]
    return say('drawnRecord', locale, {
      supplier: invoice.supplier,
      cells: cells.join('; '),
      faithful: say(
        isFaithful(record) ? 'drawnFaithful' : 'drawnUnfaithful',
        locale,
      ),
    })
  })
  return say('drawing', locale, {
    total: invoices.length,
    records: records.join(' '),
  })
}
