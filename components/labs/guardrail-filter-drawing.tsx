import {
  GuardrailFilterPicture,
  type GuardrailFilterPictureProps,
} from '@/components/labs/guardrail-filter-picture'
import { FRAMES } from '@/lib/labs/guardrail-filter/constants'
import { drawPicture } from '@/lib/labs/guardrail-filter/geometry'
import type { Lane } from '@/lib/labs/guardrail-filter/types'

type GuardrailFilterDrawingProps = GuardrailFilterPictureProps & {
  lanes: readonly Lane[]
}

/** CSS picks the size, so the static page is right before any script runs. */
export const GuardrailFilterDrawing = ({
  lanes,
  ...picture
}: GuardrailFilterDrawingProps) => {
  const hasSecret = picture.isSecretIn !== null
  return (
    <div className='@container'>
      <GuardrailFilterPicture
        {...picture}
        picture={drawPicture(lanes, FRAMES.small, hasSecret)}
        className='@[19rem]:hidden'
      />
      <GuardrailFilterPicture
        {...picture}
        picture={drawPicture(lanes, FRAMES.narrow, hasSecret)}
        className='mx-auto hidden max-w-md @[19rem]:block @[38rem]:hidden'
      />
      <GuardrailFilterPicture
        {...picture}
        picture={drawPicture(lanes, FRAMES.wide, hasSecret)}
        className='hidden @[38rem]:block'
      />
    </div>
  )
}
