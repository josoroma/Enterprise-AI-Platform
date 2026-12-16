import { motion } from 'motion/react'

import type { Locale } from '@/lib/i18n/types'
import {
  DATASET_CURATOR_TEXT,
  FALL_SECONDS,
  TURN_SECONDS,
  VERDICT_LOOKS,
} from '@/lib/labs/dataset-curator/constants'
import type { TestView } from '@/lib/labs/dataset-curator/types'

type DatasetCuratorAnswerProps = {
  locale: Locale
  test: TestView
  runs: number
  still: boolean
}

export const DatasetCuratorAnswer = ({
  locale,
  test: {
    topicLabel,
    question,
    now: { text, verdict },
    was,
  },
  runs,
  still,
}: DatasetCuratorAnswerProps) => {
  // A new answer appears when the drawing turns over, not before.
  const fade = {
    initial: was && !still ? { opacity: 0 } : false,
    animate: { opacity: 1 },
    transition: { delay: FALL_SECONDS + TURN_SECONDS, duration: 0.3 },
  }
  return (
    <li className='grid grid-cols-[1.25rem_minmax(0,1fr)] gap-x-2.5 text-sm leading-snug @xl:row-span-3 @xl:grid-cols-[minmax(0,1fr)] @xl:grid-rows-subgrid @xl:px-2 @xl:text-center'>
      <motion.svg
        key={`mark-${runs}`}
        {...fade}
        aria-hidden
        viewBox='-10 -10 20 20'
        className='size-5 fill-none stroke-[2.75] @xl:hidden'
        strokeLinecap='round'
        strokeLinejoin='round'
      >
        <path
          d={VERDICT_LOOKS[verdict].path}
          className={VERDICT_LOOKS[verdict].mark}
        />
      </motion.svg>
      <div className='grid grid-cols-[minmax(0,1fr)] gap-1 @xl:contents'>
        <motion.p
          key={`verdict-${runs}`}
          {...fade}
          className='flex min-h-5.5 flex-wrap items-center gap-x-2 gap-y-1 @xl:-mx-2 @xl:justify-center @xl:gap-x-1.5 @xl:self-start'
        >
          <span>
            <span className='@xl:sr-only'>{topicLabel}: </span>
            <span className='font-semibold'>
              {DATASET_CURATOR_TEXT[verdict][locale]}
            </span>
          </span>
          {was ? (
            <span className='rounded-full border border-signal px-2 text-xs leading-5 font-medium text-signal @xl:px-1.5'>
              {DATASET_CURATOR_TEXT.changed[locale]}
            </span>
          ) : null}
        </motion.p>
        <p className='text-pretty text-muted-foreground'>{question}</p>
        <motion.p
          key={`answer-${runs}`}
          {...fade}
          className='text-base leading-snug text-pretty @xl:text-[0.9375rem]'
        >
          {text}
        </motion.p>
      </div>
    </li>
  )
}
