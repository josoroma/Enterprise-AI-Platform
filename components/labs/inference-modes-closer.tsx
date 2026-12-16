import { motion, type Transition } from 'motion/react'

import { InferenceModesBar } from '@/components/labs/inference-modes-bar'
import { InferenceModesSwatch } from '@/components/labs/inference-modes-swatch'
import { CheckIcon } from '@/components/ui/check-icon'
import { CrossIcon } from '@/components/ui/cross-icon'
import { cn } from '@/lib/design/cn'
import { WEDGES } from '@/lib/labs/inference-modes/constants'
import type { Closer } from '@/lib/labs/inference-modes/types'
import { placeLimit, wedgePath } from '@/lib/labs/inference-modes/utils'

type InferenceModesCloserProps = Closer & { transition: Transition }

/** One moment of the day, opened up: the measure that decides and its limit. */
export const InferenceModesCloser = ({
  title,
  value,
  isOver,
  limit,
  limitAt,
  parts,
  arrivesAt,
  description,
  transition,
}: InferenceModesCloserProps) => {
  const { side, inset } = placeLimit(limitAt)
  const named = parts.filter(({ text }) => text !== null)
  return (
    <div className='pt-1'>
      {(['narrow', 'wide'] as const).map((layout) => (
        <svg
          key={layout}
          aria-hidden
          viewBox={`0 0 ${WEDGES[layout].width} ${WEDGES[layout].height}`}
          className={cn(
            'block w-full',
            layout === 'narrow' ? '@xl:hidden' : 'hidden @xl:block',
          )}
        >
          <motion.path
            initial={false}
            animate={{
              d: wedgePath(arrivesAt, layout),
              opacity: arrivesAt === null ? 0 : 1,
            }}
            transition={transition}
            className='fill-signal/15'
          />
        </svg>
      ))}
      <div className='grid grid-cols-[minmax(0,1fr)] gap-x-6 gap-y-2 rounded-2xl border border-foreground/25 px-3 py-3 @xl:grid-cols-[minmax(0,26%)_minmax(0,1fr)] @xl:px-5'>
        <div className='grid content-start'>
          <span className='text-sm font-medium text-balance'>{title}</span>
          {value === null ? null : (
            <span className='flex gap-1 font-medium text-balance'>
              {isOver ? (
                <CrossIcon className='mt-0.5 -ml-0.5 size-5 shrink-0 text-destructive' />
              ) : (
                <CheckIcon className='mt-0.5 -ml-0.5 size-5 shrink-0 text-success' />
              )}
              {value}
            </span>
          )}
        </div>
        <div className='min-w-0'>
          <div role='img' aria-label={description}>
            <InferenceModesBar
              layout='narrow'
              limitAt={limitAt}
              parts={parts}
              transition={transition}
              className='@xl:hidden'
            />
            <InferenceModesBar
              layout='wide'
              limitAt={limitAt}
              parts={parts}
              transition={transition}
              className='hidden @xl:block'
            />
          </div>
          <p
            style={{
              [side === 'right' ? 'paddingRight' : 'paddingLeft']:
                `${inset * 100}%`,
            }}
            className={cn('text-sm', side === 'right' && 'text-right')}
          >
            {limit}
          </p>
          {named.length ? (
            <ul className='flex flex-wrap gap-x-4 gap-y-1 pt-1 text-sm'>
              {named.map(({ kind, text }) => (
                <li key={kind} className='flex gap-1.5 text-balance'>
                  <InferenceModesSwatch kind={kind} />
                  {text}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>
    </div>
  )
}
