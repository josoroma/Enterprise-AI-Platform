import { useState } from 'react'

import { placeCrowd } from '@/lib/labs/group-balance/drawing'
import type { BalanceState } from '@/lib/labs/group-balance/types'
import { changeBalance, startBalance } from '@/lib/labs/group-balance/utils'
import { describeBalance } from '@/lib/labs/group-balance/view'
import type { LabProps } from '@/lib/labs/types'

/** The training mix and the facts the reader chose, and how each group fares. */
export const useGroupBalanceLab = ({
  spec,
  locale,
}: LabProps<'group-balance'>) => {
  const [state, setState] = useState<BalanceState>(startBalance)
  const view = describeBalance({ spec, state, locale })
  return {
    ...view,
    ...state,
    figures: placeCrowd(view.scores, state.before, state.isOpen),
    onToggle: () =>
      setState((now) => changeBalance(now, { isOpen: !now.isOpen })),
    onShareChange: (share: number) =>
      setState((now) => changeBalance(now, { share })),
    onExtraChange: (hasExtra: boolean) =>
      setState((now) => changeBalance(now, { hasExtra })),
  }
}
