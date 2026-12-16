import { DRAG_GRIP } from '@/lib/labs/sorting-tray/constants'
import type { Drag, HandView } from '@/lib/labs/sorting-tray/types'

type SortingTrayGhostProps = { drag: Drag; hand: HandView }

/** The card on its way, under the pointer. */
export const SortingTrayGhost = ({ drag, hand }: SortingTrayGhostProps) => (
  <div
    aria-hidden
    style={{ left: drag.x - DRAG_GRIP.x, top: drag.y - DRAG_GRIP.y }}
    className='pointer-events-none fixed z-20 flex h-14 w-40 overflow-hidden rounded-xl border-2 border-signal bg-card text-sm leading-tight shadow-lg'
  >
    <span className='grid w-9 shrink-0 place-items-center bg-signal font-mono font-semibold text-background'>
      {hand.number}
    </span>
    <span className='m-auto line-clamp-2 flex-1 px-2'>{hand.text}</span>
  </div>
)
