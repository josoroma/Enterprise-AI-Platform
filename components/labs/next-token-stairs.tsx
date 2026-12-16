import { NextTokenSteps } from '@/components/labs/next-token-steps'
import type { StairsView } from '@/lib/labs/next-token/types'

/** CSS picks the layout, so the static page is right before any script runs. */
export const NextTokenStairs = ({
  textId,
  narrow,
  wide,
  description,
  ...rest
}: StairsView) => (
  <div
    key={textId}
    role='img'
    aria-label={description}
    // The first bar starts where the text around the drawing does.
    className='@xl:-mx-2.5'
  >
    <NextTokenSteps
      {...rest}
      stairs={narrow}
      className='mx-auto max-w-md @xl:hidden'
    />
    <NextTokenSteps {...rest} stairs={wide} className='hidden @xl:block' />
  </div>
)
