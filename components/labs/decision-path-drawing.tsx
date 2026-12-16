import { DecisionPathTree } from '@/components/labs/decision-path-tree'
import type { DecisionPathView } from '@/lib/labs/decision-path/types'

export const DecisionPathDrawing = ({
  trees,
  picture,
  transition,
}: DecisionPathView['drawing']) => (
  // CSS picks the layout, so the static page is right before any script runs.
  <div role='img' aria-label={picture} className='@container'>
    <DecisionPathTree
      tree={trees.small}
      transition={transition}
      className='mx-auto max-w-sm @[19rem]:hidden'
    />
    <DecisionPathTree
      tree={trees.narrow}
      transition={transition}
      className='mx-auto hidden max-w-sm @[19rem]:block @[40rem]:hidden'
    />
    <DecisionPathTree
      tree={trees.wide}
      transition={transition}
      className='hidden @[40rem]:block'
    />
  </div>
)
