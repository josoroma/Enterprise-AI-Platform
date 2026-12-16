import { allChoices, unmet } from '@/lib/labs/rules'
import type { SchemaFormSpec } from '@/lib/labs/schema-form/schema'
import type { Shape } from '@/lib/labs/schema-form/types'
import {
  addsUp,
  conforms,
  extract,
  FIRST_SHAPE,
  isFaithful,
  isRight,
} from '@/lib/labs/schema-form/utils'

/** Every way to set the schema. */
export const ALL_SHAPES: Shape[] = allChoices([
  { id: 'order', states: ['required', 'nullable'] },
  { id: 'other', states: ['off', 'on'] },
  { id: 'unclear', states: ['off', 'on'] },
  { id: 'total', states: ['required', 'nullable'] },
]).map(({ order, other, unclear, total }) => ({
  order: order === 'nullable' ? order : 'required',
  other: other === 'on',
  unclear: unclear === 'on',
  total: total === 'nullable' ? total : 'required',
}))

export const schemaFormIssues = (spec: SchemaFormSpec): string[] => {
  const { invoices, units } = spec
  return unmet([
    [
      !isRight(spec, FIRST_SHAPE),
      'The schema the lab opens with puts something in a record that its invoice does not say',
    ],
    [
      ALL_SHAPES.filter((shape) => isRight(spec, shape)).length === 1,
      'Only one way to set the schema is right',
    ],
    [
      ALL_SHAPES.every((shape) =>
        invoices.every((invoice) =>
          conforms(extract(invoice, shape, 'es'), units, shape),
        ),
      ),
      'Every record has the shape of its schema, also the wrong ones',
    ],
    [
      invoices.every(
        (invoice) =>
          addsUp(invoice) || isFaithful(extract(invoice, FIRST_SHAPE, 'es')),
      ),
      'The invoice that does not add up is never the one with a wrong value',
    ],
  ])
}
