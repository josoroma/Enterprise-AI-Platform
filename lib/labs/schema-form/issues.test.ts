import { describe, expect, it } from 'vitest'

import { ALL_SHAPES, schemaFormIssues } from '@/lib/labs/schema-form/issues'
import {
  type Invoice,
  SchemaFormSpecSchema,
} from '@/lib/labs/schema-form/schema'
import { labSample } from '@/lib/testing/lab-sample'

const spec = labSample('schema-form', 'json-schemas')

const withInvoices = (change: (invoice: Invoice) => Partial<Invoice>) => ({
  ...spec,
  invoices: spec.invoices.map((invoice) => ({
    ...invoice,
    ...change(invoice),
  })),
})

const problems = (settings: unknown) =>
  SchemaFormSpecSchema.safeParse(settings).error?.issues.map(
    ({ message }) => message,
  ) ?? []

describe('the settings of schema-form', () => {
  it('are right in the lesson', () => {
    expect(problems(spec)).toEqual([])
    expect(schemaFormIssues(spec)).toEqual([])
    expect(ALL_SHAPES).toHaveLength(16)
  })

  it('need an invoice without an order number and the one Claude makes up', () => {
    const order = { es: 'OC-1', en: 'PO-1' }
    expect(
      problems(withInvoices(() => ({ order, madeUpOrder: undefined }))),
    ).toContain('One invoice has no order number')
    expect(problems(withInvoices(() => ({ order })))).toContain(
      'An invoice has an order number, or the one Claude would make up',
    )
  })

  it('need exactly one total that does not add up, on a clean invoice', () => {
    expect(
      problems(
        withInvoices(({ amounts }) => ({ total: amounts[0] + amounts[1] })),
      ),
    ).toContain('One total does not add up')
    expect(
      problems(
        withInvoices(({ amounts, unit }) => ({
          total: amounts[0] + amounts[1] + (unit.kind === 'unlisted' ? 10 : 0),
        })),
      ),
    ).toEqual(['The invoice that does not add up has nothing else to notice'])
  })

  it('take units only from the list', () => {
    expect(problems({ ...spec, units: ['box', 'ton', 'liter'] })).toContain(
      'Every unit Claude can take from the list is in the list',
    )
    expect(problems({ ...spec, units: ['bag', 'piece', 'other'] })).toContain(
      'The closed list has three units, without other or unclear',
    )
  })

  it('say so when the lab would open solved', () => {
    const solved = withInvoices(() => ({
      order: { es: 'OC-1', en: 'PO-1' },
      unit: { kind: 'listed', value: 'bag' },
    }))
    expect(schemaFormIssues(solved)).toHaveLength(2)
  })
})
