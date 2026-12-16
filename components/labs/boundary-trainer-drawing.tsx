import { BoundaryTrainerPlot } from '@/components/labs/boundary-trainer-plot'
import {
  BoundaryTrainerTargets,
  type BoundaryTrainerTargetsProps,
} from '@/components/labs/boundary-trainer-targets'
import { cn } from '@/lib/design/cn'
import type { Locale } from '@/lib/i18n/types'
import { SHOWN_LAYOUTS } from '@/lib/labs/boundary-trainer/constants'
import type { Plot } from '@/lib/labs/boundary-trainer/types'
import type { BoundaryTrainerSpec } from '@/lib/labs/schema'

type BoundaryTrainerDrawingProps = {
  spec: BoundaryTrainerSpec
  locale: Locale
  /** The same plot laid out for a phone and for a wide lab. */
  plots: { narrow: Plot; wide: Plot }
  picture: string
  isTesting: boolean
  pointed: number | null
  /** The examples as buttons, when the reader can change their labels. */
  targets: BoundaryTrainerTargetsProps | null
}

export const BoundaryTrainerDrawing = ({
  spec,
  locale,
  plots,
  picture,
  isTesting,
  pointed,
  targets,
}: BoundaryTrainerDrawingProps) => (
  <div className='@container relative'>
    <div role='img' aria-label={picture}>
      {SHOWN_LAYOUTS.map(({ size, shown, letters }) => (
        <div key={size} className={cn(shown, letters)}>
          <BoundaryTrainerPlot
            spec={spec}
            locale={locale}
            plot={plots[size]}
            isTesting={isTesting}
            pointed={pointed}
          />
        </div>
      ))}
    </div>
    {targets
      ? SHOWN_LAYOUTS.map(({ size, shown }) => (
          <BoundaryTrainerTargets
            key={size}
            {...targets}
            plot={plots[size]}
            className={shown}
          />
        ))
      : null}
  </div>
)
