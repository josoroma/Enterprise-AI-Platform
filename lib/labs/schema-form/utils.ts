import type { Locale } from '@/lib/i18n/types'
import { OTHER, UNCLEAR } from '@/lib/labs/schema-form/constants'
import type { Invoice, SchemaFormSpec } from '@/lib/labs/schema-form/schema'
import type {
  Cell,
  Extraction,
  SchemaFormState,
  Shape,
} from '@/lib/labs/schema-form/types'

/** Where most people start: everything required, and a closed list. */
export const FIRST_SHAPE: Shape = {
  order: 'required',
  other: false,
  unclear: false,
  total: 'required',
}

export const startForm = (): SchemaFormState => ({
  shape: FIRST_SHAPE,
  did: 'start',
  isShaped: false,
  pick: null,
  isFound: false,
})

/** The list of units, as the schema has it now. */
export const listUnits = (
  units: readonly string[],
  { other, unclear }: Shape,
): string[] => [
  ...units,
  ...(other ? [OTHER] : []),
  ...(unclear ? [UNCLEAR] : []),
]

const fillOrder = (
  { order, madeUpOrder }: Invoice,
  presence: Shape['order'],
  locale: Locale,
): Cell => {
  if (order) return { value: order[locale], verdict: 'read' }
  return presence === 'nullable'
    ? { value: null, verdict: 'honest' }
    : { value: madeUpOrder?.[locale] ?? '', verdict: 'wrong' }
}

const fillUnit = ({ unit }: Invoice, { other, unclear }: Shape): Cell => {
  if (unit.kind === 'listed') return { value: unit.value, verdict: 'read' }
  if (unit.kind === 'ambiguous')
    return unclear
      ? { value: UNCLEAR, verdict: 'honest' }
      : { value: unit.forced, verdict: 'wrong' }
  if (other) return { value: OTHER, verdict: 'honest' }
  // The invoice is clear, so `unclear` loses what it says.
  return { value: unclear ? UNCLEAR : unit.forced, verdict: 'wrong' }
}

/** What Claude writes for an invoice when the schema has this shape. */
export const extract = (
  invoice: Invoice,
  shape: Shape,
  locale: Locale,
): Extraction => {
  const unit = fillUnit(invoice, shape)
  return {
    order: fillOrder(invoice, shape.order, locale),
    unit,
    detail:
      unit.value === OTHER && invoice.unit.kind === 'unlisted'
        ? invoice.unit.detail[locale]
        : null,
    total: { value: invoice.total, verdict: 'read' },
  }
}

/** Whether a record has the shape the schema asks for. It never reads the invoice. */
export const conforms = (
  { order, unit, detail, total }: Extraction,
  units: readonly string[],
  shape: Shape,
): boolean =>
  (typeof order.value === 'string' ||
    (order.value === null && shape.order === 'nullable')) &&
  listUnits(units, shape).includes(String(unit.value)) &&
  (detail === null || shape.other) &&
  (typeof total.value === 'number' ||
    (total.value === null && shape.total === 'nullable'))

/** Whether the record says only what its invoice says. */
export const isFaithful = ({ order, unit, total }: Extraction): boolean =>
  [order, unit, total].every(({ verdict }) => verdict !== 'wrong')

export const sumOf = ({ amounts }: Invoice): number => amounts[0] + amounts[1]

export const addsUp = (invoice: Invoice): boolean =>
  sumOf(invoice) === invoice.total

const isAllFaithful = ({ invoices }: SchemaFormSpec, shape: Shape): boolean =>
  invoices.every((invoice) => isFaithful(extract(invoice, shape, 'es')))

/**
 * Nothing is made up, and `null` is only where a value can be missing. Every
 * invoice has a total.
 */
export const isRight = (spec: SchemaFormSpec, shape: Shape): boolean =>
  isAllFaithful(spec, shape) && shape.total === 'required'

/** The one thing left: `null` in a field that every invoice fills. */
export const isLoose = (spec: SchemaFormSpec, shape: Shape): boolean =>
  isAllFaithful(spec, shape) && shape.total === 'nullable'

export const changeShape = <Key extends keyof Shape>(
  spec: SchemaFormSpec,
  state: SchemaFormState,
  key: Key,
  value: Shape[Key],
): SchemaFormState => {
  const shape = { ...state.shape, [key]: value }
  return {
    ...state,
    shape,
    did: key,
    isShaped: state.isShaped || isRight(spec, shape),
  }
}

/** Every answer counts at once. The right one stays found. */
export const pickInvoice = (
  { invoices }: SchemaFormSpec,
  state: SchemaFormState,
  pick: string,
): SchemaFormState => ({
  ...state,
  did: 'pick',
  pick,
  isFound:
    state.isFound ||
    invoices.some((invoice) => invoice.id === pick && !addsUp(invoice)),
})

/** The schema is right, and the reader found what it cannot see. */
export const isSolved = ({ isShaped, isFound }: SchemaFormState): boolean =>
  isShaped && isFound
