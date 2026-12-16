import type { ReactNode } from 'react'

import { SegmentedControl } from '@/components/ui/segmented-control'
import { cn } from '@/lib/design/cn'
import type { StationView } from '@/lib/labs/request-path/types'

type RequestPathStationProps = {
  station: StationView
  /** The road beside it, on a phone. */
  road: ReactNode
  /** What else is set here: the log, beside the model. */
  children?: ReactNode
  onValueChange: (option: string) => void
}

/**
 * A station and its control. On a phone it is a row beside its stretch of road.
 * In a wide lab the drawing has the names, so only what can be set is left.
 */
export const RequestPathStation = ({
  station: { name, label, isSame, control },
  road,
  children,
  onValueChange,
}: RequestPathStationProps) => (
  <div
    className={cn(
      'relative pl-(--road) @[37.5rem]:pl-0',
      !control && !children && '@[37.5rem]:hidden',
    )}
  >
    <div className='@[37.5rem]:hidden'>{road}</div>
    {control ? (
      <div className='grid grid-cols-[minmax(0,1fr)] gap-1 pb-3 @[37.5rem]:gap-1.5 @[37.5rem]:pb-0'>
        <span aria-hidden className='text-sm font-medium'>
          {name}
        </span>
        <SegmentedControl
          label={name}
          value={control.value}
          options={control.options}
          isBar
          onValueChange={onValueChange}
        />
      </div>
    ) : (
      <p className='flex min-h-12 flex-wrap items-center gap-x-2 text-sm font-medium @[37.5rem]:hidden'>
        {name}
        {isSame ? (
          <span className='font-normal text-muted-foreground'>{label}</span>
        ) : null}
      </p>
    )}
    {children}
  </div>
)
