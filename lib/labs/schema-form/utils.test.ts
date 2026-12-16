import { describe, expect, it } from 'vitest'

import { ALL_SHAPES } from '@/lib/labs/schema-form/issues'
import type { Shape } from '@/lib/labs/schema-form/types'
import {
  addsUp,
  changeShape,
  conforms,
  extract,
  FIRST_SHAPE,
  isFaithful,
  isLoose,
  isRight,
  isSolved,
  listUnits,
  pickInvoice,
  startForm,
} from '@/lib/labs/schema-form/utils'
import { labSample } from '@/lib/testing/lab-sample'

const spec = labSample('schema-form', 'json-schemas')

const RIGHT: Shape = {
  order: 'nullable',
  other: true,
  unclear: true,
  total: 'required',
}

const fill = (id: string, shape: Partial<Shape>) => {
  const invoice = spec.invoices.find((item) => item.id === id)
  if (!invoice) throw new Error(id)
  return extract(invoice, { ...FIRST_SHAPE, ...shape }, 'en')
}

describe('extract', () => {
  it('makes up an order number while the field has to hold one', () => {
    expect(fill('tubalia', {}).order).toEqual({
      value: 'PO-4480',
      verdict: 'wrong',
    })
    expect(fill('tubalia', { order: 'nullable' }).order).toEqual({
      value: null,
      verdict: 'honest',
    })
  })

  it('reads what is there whatever the field allows', () => {
    for (const order of ['required', 'nullable'] as const)
      expect(fill('voltera', { order }).order).toEqual({
        value: 'PO-4471',
        verdict: 'read',
      })
    for (const total of ['required', 'nullable'] as const)
      expect(fill('cal-duna', { total }).total).toEqual({
        value: 480,
        verdict: 'read',
      })
  })

  it('keeps the invoice’s own word only with other', () => {
    expect(fill('voltera', {}).unit).toEqual({
      value: 'piece',
      verdict: 'wrong',
    })
    const open = fill('voltera', { other: true })
    expect(open.unit).toEqual({ value: 'other', verdict: 'honest' })
    expect(open.detail).toBe('roll')
    // A clear unit that goes to `unclear` is lost.
    expect(fill('voltera', { unclear: true })).toMatchObject({
      unit: { value: 'unclear', verdict: 'wrong' },
      detail: null,
    })
  })

  it('flags a doubt only with unclear', () => {
    for (const other of [false, true]) {
      expect(fill('el-nogal', { other }).unit).toEqual({
        value: 'meter',
        verdict: 'wrong',
      })
      expect(fill('el-nogal', { other, unclear: true }).unit).toEqual({
        value: 'unclear',
        verdict: 'honest',
      })
    }
  })
})

describe('conforms', () => {
  it('accepts every record Claude writes, made up or not', () => {
    for (const shape of ALL_SHAPES)
      for (const invoice of spec.invoices)
        expect(conforms(extract(invoice, shape, 'en'), spec.units, shape)).toBe(
          true,
        )
  })

  it('refuses a record from a more open schema', () => {
    const fits = (id: string, shape: Partial<Shape>) =>
      conforms(fill(id, shape), spec.units, FIRST_SHAPE)
    expect(fits('tubalia', { order: 'nullable' })).toBe(false)
    expect(fits('voltera', { other: true })).toBe(false)
    expect(fits('el-nogal', { unclear: true })).toBe(false)
    expect(
      conforms(
        { ...fill('cal-duna', {}), total: { value: null, verdict: 'read' } },
        spec.units,
        FIRST_SHAPE,
      ),
    ).toBe(false)
  })
})

describe('the right schema', () => {
  it('is one of the sixteen', () => {
    expect(ALL_SHAPES.filter((shape) => isRight(spec, shape))).toEqual([RIGHT])
    expect(listUnits(spec.units, RIGHT)).toEqual([
      'bag',
      'piece',
      'meter',
      'other',
      'unclear',
    ])
  })

  it('is loose when a field that is always there allows null', () => {
    const shape: Shape = { ...RIGHT, total: 'nullable' }
    expect(isRight(spec, shape)).toBe(false)
    expect(isLoose(spec, shape)).toBe(true)
    expect(isLoose(spec, RIGHT)).toBe(false)
  })

  it('still takes a total that does not add up', () => {
    const [odd, ...others] = spec.invoices.filter((item) => !addsUp(item))
    expect(others).toEqual([])
    expect(odd?.id).toBe('cal-duna')
    if (odd) expect(isFaithful(extract(odd, RIGHT, 'en'))).toBe(true)
  })
})

describe('the challenge', () => {
  const shaped = (['order', 'other', 'unclear'] as const).reduce(
    (state, key) => changeShape(spec, state, key, RIGHT[key]),
    startForm(),
  )

  it('opens its second step with the right schema, and keeps it open', () => {
    expect(startForm().isShaped).toBe(false)
    expect(shaped).toMatchObject({ shape: RIGHT, isShaped: true })
    expect(changeShape(spec, shaped, 'other', false).isShaped).toBe(true)
  })

  it('ends with the total that does not add up, and stays met', () => {
    const missed = pickInvoice(spec, shaped, 'voltera')
    expect(isSolved(missed)).toBe(false)
    const found = pickInvoice(spec, missed, 'cal-duna')
    expect(isSolved(found)).toBe(true)
    expect(isSolved(pickInvoice(spec, found, 'el-nogal'))).toBe(true)
  })
})
