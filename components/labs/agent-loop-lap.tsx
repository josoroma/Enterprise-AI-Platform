import type { ReactNode } from 'react'

import { AgentLoopLetter } from '@/components/labs/agent-loop-letter'
import { CrossIcon } from '@/components/ui/cross-icon'
import { cn } from '@/lib/design/cn'
import type { LapView } from '@/lib/labs/agent-loop/types'

type AgentLoopLapProps = {
  lap: LapView
  /** The buttons that answer the call, while it waits. */
  children?: ReactNode
}

/**
 * One lap. The one in front of the reader is open and fills in as the call goes
 * round. A wide lab keeps the earlier ones below it, with what came back.
 */
export const AgentLoopLap = ({ lap, children }: AgentLoopLapProps) => {
  const { number, tool, outcome, isCurrent, thought, reply, note } = lap
  const isWrong = outcome === 'failed' || outcome === 'rejected'
  return (
    <li
      aria-current={isCurrent ? 'step' : undefined}
      className={cn(
        'grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-2 text-sm leading-relaxed @max-[14rem]:grid-cols-[minmax(0,1fr)]',
        isCurrent
          ? 'grid rounded-2xl border border-signal px-3.5 py-3'
          : 'hidden px-3.75 @[40rem]:grid',
      )}
    >
      <span
        className={cn(
          'flex size-6 shrink-0 items-center justify-center rounded-full border font-mono text-xs font-medium',
          isCurrent
            ? 'border-transparent bg-signal text-background'
            : 'border-signal text-signal',
        )}
      >
        {number}
      </span>
      <div className='grid gap-1.5'>
        {isCurrent ? (
          <p className='text-pretty'>
            <span className='block text-muted-foreground'>
              {lap.thoughtLabel}
            </span>
            {thought}
          </p>
        ) : null}
        <p
          className={cn(
            'transition-opacity duration-300',
            !lap.hasCall && 'opacity-0',
          )}
        >
          {isCurrent ? (
            <span className='block text-muted-foreground'>{lap.callLabel}</span>
          ) : null}
          <span className='flex gap-2 font-medium'>
            <AgentLoopLetter letter={tool.letter} />
            {tool.name}
          </span>
        </p>
        <div
          // An answer replaces the question at once, without fading it out.
          key={outcome}
          className={cn(
            'grid gap-1.5 transition-opacity duration-300',
            !lap.hasReply && 'opacity-0',
          )}
        >
          <p className='text-pretty'>
            {isCurrent && reply.label ? (
              <span className='block text-muted-foreground'>{reply.label}</span>
            ) : null}
            {isWrong ? (
              <CrossIcon className='mr-1 -ml-0.5 inline-block size-4.5 align-[-0.25em] text-destructive' />
            ) : null}
            {reply.text}
          </p>
          {note ? (
            <p className={cn('text-pretty', isCurrent && 'font-medium')}>
              {note}
            </p>
          ) : null}
        </div>
      </div>
      {/* In a narrow card the two buttons need its whole width. */}
      {children && lap.hasReply ? (
        <div className='col-span-full @[44rem]:col-start-2'>{children}</div>
      ) : null}
    </li>
  )
}
