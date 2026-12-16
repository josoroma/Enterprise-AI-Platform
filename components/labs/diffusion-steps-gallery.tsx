import { Fragment } from 'react'

import { DiffusionStepsPicture } from '@/components/labs/diffusion-steps-picture'
import { cn } from '@/lib/design/cn'
import type { DiffusionStepsGalleryProps } from '@/lib/labs/diffusion-steps/types'

/** A row for each prompt and a column for each noise, filled as they finish. */
export const DiffusionStepsGallery = ({
  title,
  noises,
  rows,
  description,
}: DiffusionStepsGalleryProps) => (
  <div role='img' aria-label={description} className='grid gap-2'>
    <p className='text-sm font-medium'>{title}</p>
    <div className='grid grid-cols-3 gap-2 @xl:gap-x-3'>
      {rows.map(({ id, label, places }) => (
        <Fragment key={id}>
          <p className='col-span-3 text-sm leading-snug text-muted-foreground'>
            {label}
          </p>
          {places.map(({ id: noise, inks, isCurrent }) => (
            <DiffusionStepsPicture
              key={noise}
              inks={inks}
              className={cn(
                'rounded-md',
                isCurrent && 'outline-2 outline-offset-2 outline-signal',
              )}
            />
          ))}
        </Fragment>
      ))}
      {noises.map(({ id, label }) => (
        <span key={id} className='text-center text-xs wrap-normal'>
          {label}
        </span>
      ))}
    </div>
  </div>
)
