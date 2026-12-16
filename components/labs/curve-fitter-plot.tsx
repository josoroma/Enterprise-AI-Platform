import { CurveFitterPlotPicture } from '@/components/labs/curve-fitter-plot-picture'
import type { CurveFitterView } from '@/lib/labs/curve-fitter/types'

/** CSS picks the layout, so the static page is right before any script runs. */
export const CurveFitterPlot = ({
  narrow,
  wide,
  description,
  ...shared
}: CurveFitterView['plot']) => (
  <div role='img' aria-label={description}>
    <CurveFitterPlotPicture
      {...shared}
      drawing={narrow}
      className='@min-[39rem]:hidden'
    />
    <CurveFitterPlotPicture
      {...shared}
      drawing={wide}
      className='hidden @min-[39rem]:block'
    />
  </div>
)
