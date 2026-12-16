import { TokenSplitterTiles } from '@/components/labs/token-splitter-tiles'
import type { TokenSplitterDrawingProps } from '@/lib/labs/token-splitter/types'

export const TokenSplitterDrawing = ({
  text,
  narrow,
  wide,
  description,
  transition,
}: TokenSplitterDrawingProps) => (
  // CSS picks the layout, so the static page is right before any script runs.
  <div key={text} role='img' aria-label={description} className='@container'>
    <TokenSplitterTiles
      drawing={narrow}
      transition={transition}
      className='max-w-md @2xl:hidden'
    />
    <TokenSplitterTiles
      drawing={wide}
      transition={transition}
      className='hidden @2xl:block'
    />
  </div>
)
