import { motion, type Transition } from 'motion/react'

import { cn } from '@/lib/design/cn'
import { BAR_FRAMES, BAR_INSET } from '@/lib/labs/model-picker/constants'
import { placeBar } from '@/lib/labs/model-picker/utils'

type ModelPickerBarProps = {
  share: number
  isOut: boolean
  transition: Transition
}

/** A month to scale. Ruled out, the bar empties and its outline stays. */
export const ModelPickerBar = ({
  share,
  isOut,
  transition,
}: ModelPickerBarProps) =>
  (['narrow', 'wide'] as const).map((layout) => {
    const frame = BAR_FRAMES[layout]
    const { width, height } = placeBar(share, frame)
    return (
      <svg
        key={layout}
        aria-hidden
        viewBox={`0 0 ${frame.width} ${frame.height}`}
        className={cn(
          'w-full',
          layout === 'narrow' ? 'block @xl:hidden' : 'hidden @xl:block',
        )}
      >
        <motion.rect
          initial={false}
          animate={{ width: isOut ? 0 : width }}
          transition={transition}
          x={BAR_INSET}
          y={BAR_INSET}
          height={height}
          rx={1.5}
          className='fill-signal group-data-[verdict=right]:fill-success'
        />
        <motion.rect
          initial={false}
          animate={{ width }}
          transition={transition}
          x={BAR_INSET}
          y={BAR_INSET}
          height={height}
          rx={1.5}
          strokeWidth={2 * BAR_INSET}
          className={cn(
            'fill-none transition-colors',
            isOut
              ? 'stroke-current opacity-50'
              : 'stroke-signal group-data-[verdict=right]:stroke-success',
          )}
        />
      </svg>
    )
  })
