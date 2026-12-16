import { ToolRouterMark } from '@/components/labs/tool-router-mark'
import type { Fate } from '@/lib/labs/tool-router/types'

type ToolRouterTalliesProps = {
  fates: readonly { fate: Fate; text: string }[]
  trips: string | null
}

/** How many messages end in each way. It is also the key to the marks. */
export const ToolRouterTallies = ({ fates, trips }: ToolRouterTalliesProps) => (
  <ul className='flex flex-wrap gap-x-5 gap-y-1 px-2 text-sm sm:px-0'>
    {fates.map(({ fate, text }) => (
      <li key={fate} className='flex items-center gap-1.5 tabular-nums'>
        <svg aria-hidden viewBox='-9 -9 18 18' className='size-4.5'>
          <ToolRouterMark fate={fate} radius={7.5} />
        </svg>
        {text}
      </li>
    ))}
    {trips ? <li className='font-medium tabular-nums'>{trips}</li> : null}
  </ul>
)
