import { cn } from '@/lib/design/cn'
import { LOOKS, MARK_PATHS } from '@/lib/labs/chain-builder/constants'
import type {
  ChainFrame,
  ChainLook,
  ChainMark,
} from '@/lib/labs/chain-builder/types'
import { piecePaths, placeMark } from '@/lib/labs/chain-builder/utils'

type ChainBuilderShapeProps = {
  mark: ChainMark
  frame: ChainFrame
  look: ChainLook
}

/**
 * A piece, with a gap around it so its edge shows against a block. An empty
 * place has no front edge of its own: the block that waits for it has it.
 */
export const ChainBuilderShape = ({
  mark,
  frame,
  look,
}: ChainBuilderShapeProps) => {
  const { piece, outline } = piecePaths(mark, frame)
  const { x, y } = placeMark(frame)
  const isEmpty = look === 'empty'
  return (
    <>
      <path
        d={piece}
        strokeWidth={isEmpty ? 0 : 5}
        strokeLinejoin='round'
        className='fill-card stroke-card'
      />
      <path
        d={isEmpty ? outline : piece}
        strokeWidth={1.5}
        strokeLinejoin='round'
        strokeDasharray={isEmpty ? '4 4' : undefined}
        className={cn('transition-colors', LOOKS[look].piece)}
      />
      <path
        d={MARK_PATHS[mark]}
        transform={`translate(${x} ${y})`}
        fill='none'
        strokeWidth={1.75}
        strokeLinecap='round'
        strokeLinejoin='round'
        className={cn('transition-colors', LOOKS[look].mark)}
      />
    </>
  )
}
