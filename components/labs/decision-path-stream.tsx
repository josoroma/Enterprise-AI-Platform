import { motion, type Transition } from 'motion/react'
import { Fragment } from 'react'

import type { PieceView } from '@/lib/labs/decision-path/types'

type DecisionPathStreamProps = { pieces: PieceView[]; transition: Transition }

/** The gray line behind the rest, wider where more solved cases went through. */
export const DecisionPathStream = ({
  pieces,
  transition,
}: DecisionPathStreamProps) => (
  // One opacity for all, so it is not darker where two pieces meet.
  <g className='fill-foreground stroke-foreground opacity-20'>
    {pieces.map(({ id, band, width, taper }) => (
      <Fragment key={id}>
        <motion.path
          d={band}
          fill='none'
          initial={false}
          animate={{ strokeWidth: width }}
          transition={transition}
        />
        {taper ? (
          <motion.path
            stroke='none'
            initial={false}
            animate={{ d: taper }}
            transition={transition}
          />
        ) : null}
      </Fragment>
    ))}
  </g>
)
