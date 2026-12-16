import type { Ref } from 'react'

import { CommandRunLane } from '@/components/labs/command-run-lane'
import type { Locale } from '@/lib/i18n/types'
import { COMMAND_RUN_TEXT, STATIONS } from '@/lib/labs/command-run/constants'
import type { LaneView } from '@/lib/labs/command-run/types'

type CommandRunBoardProps = {
  locale: Locale
  lanes: readonly LaneView[]
  tries: number
  boardRef: Ref<HTMLDivElement>
}

/** The three runs, one above the other, under the names of the stations. */
export const CommandRunBoard = ({
  locale,
  lanes,
  tries,
  boardRef,
}: CommandRunBoardProps) => (
  <div
    ref={boardRef}
    className='grid scroll-mb-3 grid-cols-[minmax(0,1fr)] @[40rem]:col-span-full'
  >
    <div
      aria-hidden
      className='grid grid-cols-4 items-end border-b pb-1 text-center text-xs font-medium @[40rem]:ml-72 @[40rem]:text-sm'
    >
      {STATIONS.map((station) => (
        <span key={station}>{COMMAND_RUN_TEXT[station][locale]}</span>
      ))}
    </div>
    <ul
      aria-label={COMMAND_RUN_TEXT.runs[locale]}
      className='grid grid-cols-[minmax(0,1fr)] divide-y'
    >
      {lanes.map((lane) => (
        <CommandRunLane key={lane.id} lane={lane} tries={tries} />
      ))}
    </ul>
  </div>
)
