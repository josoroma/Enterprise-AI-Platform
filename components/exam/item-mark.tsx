import { CheckIcon } from '@/components/ui/check-icon'
import { CrossIcon } from '@/components/ui/cross-icon'
import { DashIcon } from '@/components/ui/dash-icon'
import { FlagIcon } from '@/components/ui/flag-icon'
import type { ItemState } from '@/lib/exam/types'

type ItemMarkProps = { mark: ItemState | 'flagged' }

/** The sign of a question's state. One that has no answer has no sign. */
export const ItemMark = ({ mark }: ItemMarkProps) => {
  switch (mark) {
    case 'right':
      return <CheckIcon className='size-3.5 text-success' />
    case 'wrong':
      return <CrossIcon className='size-3.5 text-destructive' />
    case 'answered':
      return <CheckIcon className='size-3.5 text-signal' />
    case 'unfinished':
      return <DashIcon className='size-3.5' />
    case 'flagged':
      return <FlagIcon className='size-3.5 fill-current' />
    case 'empty':
      return null
  }
}
