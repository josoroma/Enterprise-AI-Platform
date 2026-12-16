import { CurveFitterErrorsPicture } from '@/components/labs/curve-fitter-errors-picture'
import type { CurveFitterView } from '@/lib/labs/curve-fitter/types'

/**
 * With large browser text the slider leaves more room at its sides, and the
 * padding keeps each column above its place on the track.
 */
export const CurveFitterErrors = ({
  narrow,
  wide,
  description,
  transition,
}: CurveFitterView['errors']) => (
  <div role='img' aria-label={description} className='px-[calc(0.75rem-12px)]'>
    <CurveFitterErrorsPicture
      drawing={narrow}
      transition={transition}
      className='@min-[39rem]:hidden'
    />
    <CurveFitterErrorsPicture
      drawing={wide}
      transition={transition}
      className='hidden @min-[39rem]:block'
    />
  </div>
)
