import { GroupBalancePerson } from '@/components/labs/group-balance-person'

type GroupBalanceSwatchProps = { kind: 'many' | 'few' | 'right' | 'wrong' }

/** One person beside the words that say who it is. */
export const GroupBalanceSwatch = ({ kind }: GroupBalanceSwatchProps) => (
  <svg
    aria-hidden
    viewBox='-5 -7 10 14'
    className='inline-block h-4 w-auto shrink-0'
  >
    <GroupBalancePerson kind={kind} />
  </svg>
)
