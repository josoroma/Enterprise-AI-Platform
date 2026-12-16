import { CommandRunStrip } from '@/components/labs/command-run-strip'
import { CheckIcon } from '@/components/ui/check-icon'
import { CrossIcon } from '@/components/ui/cross-icon'
import { STRIPS } from '@/lib/labs/command-run/constants'
import type { LaneView } from '@/lib/labs/command-run/types'

type CommandRunLaneProps = { lane: LaneView; tries: number }

/** One run: its name, how far it got and how it ended. */
export const CommandRunLane = ({ lane, tries }: CommandRunLaneProps) => {
  const { name, caption, outcome } = lane
  return (
    <li className='grid grid-cols-[minmax(0,1fr)] py-1.5 text-[0.8125rem] leading-tight @[40rem]:grid-cols-[17rem_minmax(0,1fr)] @[40rem]:items-center @[40rem]:gap-x-4 @[40rem]:gap-y-1 @[40rem]:py-2.5 @[40rem]:text-sm'>
      <p className='px-2 font-semibold sm:px-0 @[40rem]:self-end'>{name}</p>
      <CommandRunStrip
        strip={STRIPS.narrow}
        lane={lane}
        tries={tries}
        className='@[40rem]:hidden'
      />
      <CommandRunStrip
        strip={STRIPS.wide}
        lane={lane}
        tries={tries}
        className='hidden @[40rem]:col-start-2 @[40rem]:row-span-2 @[40rem]:row-start-1 @[40rem]:block'
      />
      <p
        key={caption}
        className='flex gap-1 px-2 transition-opacity duration-300 sm:px-0 @[40rem]:self-start starting:opacity-0'
      >
        {outcome.isGood ? (
          <CheckIcon className='size-4 shrink-0 text-success' />
        ) : (
          <CrossIcon className='size-4 shrink-0 text-destructive' />
        )}
        <span className='min-w-0'>{caption}</span>
      </p>
    </li>
  )
}
