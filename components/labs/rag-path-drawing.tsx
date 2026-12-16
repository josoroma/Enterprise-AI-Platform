import { RagPathPicture } from '@/components/labs/rag-path-picture'
import type { Locale } from '@/lib/i18n/types'
import type { Motions, RagPathView } from '@/lib/labs/rag-path/types'

type RagPathDrawingProps = Pick<
  RagPathView,
  'step' | 'pictures' | 'description'
> & { locale: Locale; motions: Motions }

export const RagPathDrawing = ({
  pictures: { small, narrow, wide },
  description,
  ...shared
}: RagPathDrawingProps) => (
  // CSS picks the layout, so the static page is right before any script runs.
  <div
    role='img'
    aria-label={description}
    className='mx-auto max-w-md @min-[40rem]:max-w-none'
  >
    <RagPathPicture
      {...shared}
      picture={small}
      className='@min-[19rem]:hidden'
    />
    <RagPathPicture
      {...shared}
      picture={narrow}
      className='hidden @min-[19rem]:block @min-[40rem]:hidden'
    />
    <RagPathPicture
      {...shared}
      picture={wide}
      className='hidden @min-[40rem]:block'
    />
  </div>
)
