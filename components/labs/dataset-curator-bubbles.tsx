import { motion } from 'motion/react'

import { DatasetCuratorBubble } from '@/components/labs/dataset-curator-bubble'
import { cn } from '@/lib/design/cn'
import type { Locale } from '@/lib/i18n/types'
import {
  DATASET_CURATOR_TEXT,
  FALL_SECONDS,
  TURN_SECONDS,
} from '@/lib/labs/dataset-curator/constants'
import type { Piles, TestView } from '@/lib/labs/dataset-curator/types'

type DatasetCuratorBubblesProps = {
  locale: Locale
  piles: Piles
  topics: { id: string; test: TestView | null }[]
  runs: number
  still: boolean
  className: string
}

/** What the model answers in each column. A new answer turns over. */
export const DatasetCuratorBubbles = ({
  locale,
  piles: { frame, lanes },
  topics,
  runs,
  still,
  className,
}: DatasetCuratorBubblesProps) => {
  const { height, tail, inset } = frame.bubble
  const { leading, size: type } = frame.label
  const noTest = DATASET_CURATOR_TEXT.noTest[locale]
  const lines = frame.size === 'wide' ? [noTest] : noTest.split(' ')
  const middle = inset + tail + height / 2
  return (
    <svg
      aria-hidden
      viewBox={`0 0 ${frame.width} ${height + tail + 2 * inset}`}
      className={cn('h-auto w-full', className)}
    >
      {topics.map(({ id, test }, at) => {
        const turns = !still && test?.was
        return (
          <g key={id} transform={`translate(${lanes[at]?.x ?? 0} 0)`}>
            {test ? (
              <>
                {turns ? (
                  <motion.g
                    key={`was-${runs}`}
                    initial={{ scaleX: 1 }}
                    animate={{ scaleX: 0 }}
                    transition={{ delay: FALL_SECONDS, duration: TURN_SECONDS }}
                  >
                    <DatasetCuratorBubble
                      answer={turns}
                      frame={frame}
                      isChanged={false}
                    />
                  </motion.g>
                ) : null}
                <motion.g
                  key={`now-${runs}`}
                  initial={turns ? { scaleX: 0 } : false}
                  animate={{ scaleX: 1 }}
                  transition={{
                    delay: FALL_SECONDS + TURN_SECONDS,
                    duration: TURN_SECONDS,
                  }}
                >
                  <DatasetCuratorBubble
                    answer={test.now}
                    frame={frame}
                    isChanged={test.was !== null}
                  />
                </motion.g>
              </>
            ) : (
              lines.map((text, line) => (
                <text
                  key={text}
                  y={
                    middle +
                    type * 0.35 +
                    (line - (lines.length - 1) / 2) * leading
                  }
                  textAnchor='middle'
                  fontSize={type}
                  className='fill-muted-foreground'
                >
                  {text}
                </text>
              ))
            )}
          </g>
        )
      })}
    </svg>
  )
}
