import { AnimatePresence, motion, type Transition } from 'motion/react'

import { RequestPathMesh } from '@/components/labs/request-path-mesh'
import { STATION } from '@/lib/labs/request-path/constants'
import { turnBox } from '@/lib/labs/request-path/utils'

type RequestPathModelProps = {
  badge: string | null
  /** Where each lane crosses the block. */
  lanes: readonly number[]
  /** How wide the road is. The block sticks out of it on both sides. */
  road: number
  isDown: boolean
  transition: Transition
}

/** The largest block. Another model slides into its place from the side. */
export const RequestPathModel = ({
  badge,
  lanes,
  road,
  isDown,
  transition,
}: RequestPathModelProps) => {
  const { model, overhang } = STATION
  const along = isDown ? model.phone : badge ? model.named : model.wide
  const block = turnBox(
    isDown,
    [-along / 2, along],
    [-overhang, road + 2 * overhang],
  )
  const middle = block.y + block.height / 2
  const from = isDown ? { x: -road / 2, y: 0 } : { x: 0, y: -road / 2 }
  return (
    // Only a change of model slides: the first one is there before scripts run.
    <AnimatePresence initial={false}>
      <motion.g
        key={badge ?? 'only'}
        initial={{ ...from, opacity: 0 }}
        animate={{ x: 0, y: 0, opacity: 1 }}
        transition={transition}
      >
        <rect {...block} rx={12} className='fill-card' />
        <rect
          {...block}
          rx={12}
          strokeWidth={2}
          className='fill-signal/12 stroke-signal'
        />
        <RequestPathMesh lanes={lanes} reach={along / 2 - 9} isDown={isDown} />
        {badge ? (
          <>
            {/* The color of the block again, so the lines stop at the name. */}
            {['fill-card', 'fill-signal/12'].map((fill) => (
              <rect
                key={fill}
                x={block.x + 2}
                y={middle - 10}
                width={block.width - 4}
                height={20}
                className={fill}
              />
            ))}
            <text
              x={block.x + block.width / 2}
              y={middle + 5}
              textAnchor='middle'
              fontSize={14}
              className='fill-foreground font-semibold'
            >
              {badge}
            </text>
          </>
        ) : null}
      </motion.g>
    </AnimatePresence>
  )
}
