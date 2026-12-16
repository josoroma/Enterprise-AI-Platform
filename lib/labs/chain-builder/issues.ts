import { findChains } from '@/lib/labs/chain-builder/utils'
import { unmet } from '@/lib/labs/rules'
import type { ChainBuilderSpec } from '@/lib/labs/schema'

export const chainBuilderIssues = ({
  connectors,
  orders,
}: ChainBuilderSpec): string[] => {
  const chains = orders.map(({ from, to }) => findChains(connectors, from, to))
  return unmet([
    [
      chains.every((found) => found.length > 0),
      'Every order can be done with three connectors or fewer',
    ],
    [
      chains.some((found) => (found[0]?.length ?? 0) > 1),
      'At least one order needs two connectors in a row',
    ],
    [
      connectors.every(({ id }) =>
        chains.some((found) => found.flat().includes(id)),
      ),
      'Every connector is useful in some order',
    ],
  ])
}
