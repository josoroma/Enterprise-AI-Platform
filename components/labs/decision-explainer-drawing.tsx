import { DecisionExplainerPicture } from '@/components/labs/decision-explainer-picture'
import type { Locale } from '@/lib/i18n/types'
import type { DrawingView } from '@/lib/labs/decision-explainer/types'

type DecisionExplainerDrawingProps = DrawingView & { locale: Locale }

/** CSS picks the size, so the static page is right before any script runs. */
export const DecisionExplainerDrawing = ({
  drawings: { small, narrow, wide },
  description,
  ...picture
}: DecisionExplainerDrawingProps) => (
  <div role='img' aria-label={description} className='@container'>
    <DecisionExplainerPicture
      {...picture}
      drawing={small}
      className='@[19rem]:hidden'
    />
    <DecisionExplainerPicture
      {...picture}
      drawing={narrow}
      className='mx-auto hidden max-w-md @[19rem]:block @[38rem]:hidden'
    />
    <DecisionExplainerPicture
      {...picture}
      drawing={wide}
      className='hidden @[38rem]:block'
    />
  </div>
)
