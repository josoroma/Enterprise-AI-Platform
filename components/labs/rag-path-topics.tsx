import { cn } from '@/lib/design/cn'
import { TOPICS } from '@/lib/labs/rag-path/constants'
import type { TopicBar } from '@/lib/labs/rag-path/types'

type RagPathTopicsProps = {
  topics: TopicBar[]
  baseline: number
  isShown: boolean
}

/**
 * A text as numbers: one bar for each topic, the question's on the left. There
 * are hundreds, so CSS grows them: in a hidden drawing that costs nothing.
 */
export const RagPathTopics = ({
  topics,
  baseline,
  isShown,
}: RagPathTopicsProps) => (
  <g>
    {topics.map(({ key, x, width, height, isAsked }) => (
      <g key={key} className={isAsked ? 'fill-signal' : 'fill-foreground/50'}>
        <rect
          x={x}
          y={baseline - TOPICS.height}
          width={width}
          height={TOPICS.height}
          className='origin-bottom transition-transform duration-500 transform-fill'
          style={{
            transform: `scaleY(${isShown ? height / TOPICS.height : 0})`,
          }}
        />
        <rect
          x={x}
          y={baseline}
          width={width}
          height={1}
          className={cn(
            'transition-opacity duration-300',
            !isShown && 'opacity-0',
          )}
        />
      </g>
    ))}
  </g>
)
