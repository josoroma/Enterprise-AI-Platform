import { describe, expect, it } from 'vitest'

import { chainBuilderIssues } from '@/lib/labs/chain-builder/issues'
import { labSample } from '@/lib/testing/lab-sample'

const spec = labSample('chain-builder', 'foundation-models')

describe('chainBuilderIssues', () => {
  it('reports an order nothing can do', () => {
    const connectors = spec.connectors.filter(({ id }) => id !== 'diffusion')
    expect(chainBuilderIssues({ ...spec, connectors })).toEqual([
      'Every order can be done with three connectors or fewer',
    ])
  })

  it('reports a connector no order needs', () => {
    const orders = spec.orders.filter(({ id }) => id !== 'poster')
    expect(chainBuilderIssues({ ...spec, orders })).toEqual([
      'Every connector is useful in some order',
    ])
  })

  it('reports orders that all take one step', () => {
    const orders = spec.orders.filter(({ id }) => id !== 'similar')
    expect(chainBuilderIssues({ ...spec, orders })).toContain(
      'At least one order needs two connectors in a row',
    )
  })
})
