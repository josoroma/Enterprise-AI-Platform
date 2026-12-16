import { Fragment } from 'react'

import { cn } from '@/lib/design/cn'
import type { Chunk } from '@/lib/labs/rag-path/types'

type RagPathChunksProps = { chunks: Chunk[]; isSent: boolean }

/**
 * The text of each passage, in the order of the drawing. With large browser
 * text it moves below its code, to keep its words whole.
 */
export const RagPathChunks = ({ chunks, isSent }: RagPathChunksProps) => (
  <ul className='@container grid grid-cols-[minmax(0,1fr)] gap-3'>
    {chunks.map(({ code, title, sentences, similarity }) => (
      <li
        key={code}
        className='flex flex-wrap items-center gap-x-3 gap-y-1 text-sm leading-snug @min-[15rem]:flex-nowrap @min-[15rem]:items-start'
      >
        <span
          className={cn(
            'min-w-11 rounded-md border px-1.5 py-0.5 text-center font-mono text-xs leading-normal',
            isSent
              ? 'border-signal bg-signal/12 font-semibold'
              : 'border-foreground/50 bg-secondary text-secondary-foreground',
          )}
        >
          {code}
        </span>
        {similarity ? (
          <span className='font-mono tabular-nums @min-[15rem]:order-last'>
            {similarity}
          </span>
        ) : null}
        <span className='min-w-0 basis-full text-pretty @min-[15rem]:flex-1'>
          {sentences.map(({ text, isUsed }, index) => (
            <Fragment key={index}>
              {index > 0 ? ' ' : null}
              {isUsed ? (
                <mark className='bg-transparent text-inherit underline decoration-signal decoration-2 underline-offset-3'>
                  {text}
                </mark>
              ) : (
                text
              )}
            </Fragment>
          ))}
          <span className='block text-muted-foreground'>{title}</span>
        </span>
      </li>
    ))}
  </ul>
)
