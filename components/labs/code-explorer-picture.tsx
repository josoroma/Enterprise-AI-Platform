import { motion } from 'motion/react'

import { CodeExplorerMeter } from '@/components/labs/code-explorer-meter'
import { CodeExplorerRow } from '@/components/labs/code-explorer-row'
import { cn } from '@/lib/design/cn'
import { SECONDS } from '@/lib/labs/code-explorer/constants'
import type { Drawing, SceneView } from '@/lib/labs/code-explorer/types'

type CodeExplorerPictureProps = {
  drawing: Drawing
  scene: SceneView
  className: string
}

/** One size of the drawing. A call sweeps down it, over what it looks at. */
export const CodeExplorerPicture = ({
  drawing: { frame, height, rows, meter, sweep },
  scene,
  className,
}: CodeExplorerPictureProps) => {
  const { turn, still } = scene
  return (
    <svg
      aria-hidden
      viewBox={`0 0 ${frame.width} ${height}`}
      className={cn('w-full overflow-visible', className)}
    >
      {rows.map((row) => (
        <CodeExplorerRow
          key={row.path}
          row={row}
          frame={frame}
          turn={turn}
          still={still}
        />
      ))}
      <CodeExplorerMeter frame={frame} meter={meter} scene={scene} />
      {still
        ? null
        : rows.map(({ path, drop, delay }) =>
            drop ? (
              <motion.path
                key={`${turn}-${path}`}
                initial={{ d: drop.from, opacity: 0 }}
                animate={{ d: drop.to, opacity: [0, 0.7, 0.7, 0] }}
                transition={{
                  duration: SECONDS.drop,
                  delay: delay + SECONDS.line,
                  ease: 'easeIn',
                }}
                className='fill-signal'
              />
            ) : null,
          )}
      {sweep && !still ? (
        <motion.rect
          key={turn}
          x={sweep.x}
          width={sweep.width}
          height={2.5}
          rx={1.25}
          initial={{ y: sweep.from, opacity: 0 }}
          animate={{ y: sweep.to, opacity: [0, 1, 1, 0] }}
          transition={{ duration: SECONDS.sweep, ease: 'linear' }}
          className='fill-signal'
        />
      ) : null}
    </svg>
  )
}
