import { z } from 'zod'

import { areUnique, demand, KeySchema, textUpTo } from '@/lib/labs/settings'

/** A name in code, the same in both editions. */
const CodeNameSchema = z.string().regex(/^[a-z][a-z0-9_]{0,13}$/)

const FieldSchema = z.strictObject({
  name: CodeNameSchema,
  /** The label of its control: the name, and what it is if that helps. */
  label: textUpTo(40),
})

/** The options of a closed list, and the two that open it. */
const UnitOptionSchema = z.string().regex(/^[a-z]{2,6}$/)

const InvoiceSchema = z.strictObject({
  id: KeySchema,
  /** A paper is 72 units wide on a phone. */
  supplier: z.string().trim().min(1).max(9),
  /** The order number, if the invoice has one. */
  order: textUpTo(7).optional(),
  /** What Claude writes when it has to write a number and there is none. */
  madeUpOrder: textUpTo(7).optional(),
  item: textUpTo(9),
  /** As the invoice writes it: "6 rolls". */
  quantity: textUpTo(9),
  unit: z.discriminatedUnion('kind', [
    /** In the list. */
    z.strictObject({ kind: z.literal('listed'), value: UnitOptionSchema }),
    /** Clear, and not in the list. */
    z.strictObject({
      kind: z.literal('unlisted'),
      /** The invoice's own word, for the field that goes with `other`. */
      detail: textUpTo(7),
      /** What Claude takes from a closed list. */
      forced: UnitOptionSchema,
    }),
    /** The invoice can be read in two ways. */
    z.strictObject({
      kind: z.literal('ambiguous'),
      readings: z.tuple([UnitOptionSchema, UnitOptionSchema]),
      forced: UnitOptionSchema,
    }),
  ]),
  /** The price of the goods, and of taking them there. */
  amounts: z.tuple([z.int().min(1).max(999), z.int().min(1).max(999)]),
  /** What the invoice says they add up to. */
  total: z.int().min(1).max(999),
})

const isOddTotal = ({ amounts, total }: z.infer<typeof InvoiceSchema>) =>
  amounts[0] + amounts[1] !== total

/**
 * Invoices, and the fields a schema asks of each: an order number that may be
 * missing, a unit from a list, the field beside `other`, and a total.
 */
export const SchemaFormSpecSchema = z
  .strictObject({
    id: z.literal('schema-form'),
    fields: z.strictObject({
      order: FieldSchema,
      unit: FieldSchema,
      detail: CodeNameSchema,
      total: FieldSchema,
    }),
    /** The closed list, before `other` and `unclear`. */
    units: z.array(UnitOptionSchema).length(3),
    /** One column of the drawing each. */
    invoices: z.array(InvoiceSchema).length(4),
  })
  .superRefine(({ fields, units, invoices }, context) => {
    const names = [
      fields.order.name,
      fields.unit.name,
      fields.detail,
      fields.total.name,
    ]
    const kinds = invoices.map(({ unit }) => unit.kind)
    demand(context, [
      [new Set(names).size === names.length, 'Field names repeat'],
      [
        new Set(units).size === units.length &&
          !units.includes('other') &&
          !units.includes('unclear'),
        'The closed list has three units, without other or unclear',
      ],
      [areUnique(invoices), 'Invoice ids repeat'],
      [
        new Set(invoices.map(({ supplier }) => supplier)).size ===
          invoices.length,
        'Suppliers repeat',
      ],
      [
        invoices.every(
          ({ order, madeUpOrder }) =>
            (order === undefined) !== (madeUpOrder === undefined),
        ),
        'An invoice has an order number, or the one Claude would make up',
      ],
      [
        invoices.filter(({ order }) => order === undefined).length === 1,
        'One invoice has no order number',
      ],
      [
        kinds.filter((kind) => kind === 'unlisted').length === 1 &&
          kinds.filter((kind) => kind === 'ambiguous').length === 1,
        'One unit is not in the list and one can be read in two ways',
      ],
      [
        invoices.every(({ unit }) =>
          unit.kind === 'listed'
            ? units.includes(unit.value)
            : units.includes(unit.forced) &&
              (unit.kind === 'unlisted' ||
                (unit.readings[0] !== unit.readings[1] &&
                  unit.readings.every((reading) => units.includes(reading)) &&
                  unit.readings.includes(unit.forced))),
        ),
        'Every unit Claude can take from the list is in the list',
      ],
      [invoices.filter(isOddTotal).length === 1, 'One total does not add up'],
      [
        invoices.every(
          (invoice) =>
            !isOddTotal(invoice) ||
            (invoice.order !== undefined && invoice.unit.kind === 'listed'),
        ),
        'The invoice that does not add up has nothing else to notice',
      ],
    ])
  })
export type SchemaFormSpec = z.infer<typeof SchemaFormSpecSchema>
export type Invoice = SchemaFormSpec['invoices'][number]
