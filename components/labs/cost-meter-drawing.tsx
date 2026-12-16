import type { ComponentProps } from 'react'

import { CostMeterChart } from '@/components/labs/cost-meter-chart'
import { CostMeterLine } from '@/components/labs/cost-meter-line'
import type { Locale } from '@/lib/i18n/types'
import type { ChartCaptions, ChartPicture } from '@/lib/labs/cost-meter/types'

type CostMeterDrawingProps = {
  locale: Locale
  narrow: ChartPicture
  wide: ChartPicture
  captions: ChartCaptions
  description: string
  line: Omit<ComponentProps<typeof CostMeterLine>, 'locale' | 'display'>
}

/**
 * CSS picks the layout, so the static page is right before any script runs. The
 * text grows as the narrow drawing shrinks, to stay at 12px or more.
 */
export const CostMeterDrawing = ({
  locale,
  narrow,
  wide,
  captions,
  description,
  line,
}: CostMeterDrawingProps) => (
  <div>
    <h4 className='px-2 pb-1 text-sm font-medium sm:px-0'>{captions.costs}</h4>
    <div className='group/drawing relative'>
      <div role='img' aria-label={description}>
        <CostMeterChart
          locale={locale}
          picture={narrow}
          captions={captions}
          className='block text-[14.8px] @[19rem]/lab:text-[12.5px] @[46rem]/lab:hidden'
        />
        <CostMeterChart
          locale={locale}
          picture={wide}
          captions={captions}
          className='hidden text-[13.5px] @[46rem]/lab:block'
        />
      </div>
      <CostMeterLine {...line} locale={locale} display={captions.here} />
    </div>
  </div>
)
