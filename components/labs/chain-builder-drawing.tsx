import { ChainBuilderChain } from '@/components/labs/chain-builder-chain'
import type { ChainDrawingProps } from '@/lib/labs/chain-builder/types'

export const ChainBuilderDrawing = ({
  order,
  narrow,
  wide,
  description,
  still,
}: ChainDrawingProps) => (
  // CSS picks the layout, so the static page is right before any script runs. A
  // tablet held upright gets the wide one, which fits it without shrinking.
  <div key={order} role='img' aria-label={description} className='@container'>
    <ChainBuilderChain
      drawing={narrow}
      still={still}
      className='mx-auto max-w-sm @min-[40rem]:hidden'
    />
    <ChainBuilderChain
      drawing={wide}
      still={still}
      className='hidden @min-[40rem]:block'
    />
  </div>
)
