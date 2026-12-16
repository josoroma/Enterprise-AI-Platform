import { motion, type Transition } from 'motion/react'

import { cn } from '@/lib/design/cn'
import { LINE, PAGE, TEXT } from '@/lib/labs/rag-path/constants'
import type { Page } from '@/lib/labs/rag-path/types'

type RagPathPageProps = { page: Page; transition: Transition }

/**
 * A document with one line for each sentence. The lines stay when their passage
 * leaves, and those that reached the prompt are marked.
 */
export const RagPathPage = ({
  page: { letter, box, title, isLoaded, notLoaded, lines },
  transition,
}: RagPathPageProps) => {
  const { x, y, width, height } = box
  const { fold } = PAGE
  return (
    <g>
      <path
        d={`M${x} ${y}h${width - fold}l${fold} ${fold}v${height - fold}h${-width}z`}
        strokeLinejoin='round'
        className={cn(
          'transition-colors duration-300',
          isLoaded
            ? 'fill-background stroke-foreground/50'
            : 'fill-transparent stroke-foreground/50 [stroke-dasharray:4_3]',
        )}
      />
      <path
        d={`M${x + width - fold} ${y}v${fold}h${fold}`}
        strokeLinejoin='round'
        className='fill-none stroke-foreground/50'
      />
      <text
        x={x + PAGE.side}
        y={y + 17}
        className={cn(
          'font-mono text-[13px] font-semibold',
          isLoaded ? 'fill-foreground' : 'fill-muted-foreground',
        )}
      >
        {letter}
      </text>
      {isLoaded
        ? lines.map((line) => (
            <motion.rect
              key={line.key}
              initial={false}
              animate={{ y: line.y }}
              transition={transition}
              x={line.x}
              width={line.width}
              height={LINE.thickness}
              rx={LINE.thickness / 2}
              className={cn(
                'transition-colors duration-300',
                line.isSent ? 'fill-signal' : 'fill-foreground/20',
              )}
            />
          ))
        : notLoaded.map((word) => (
            <text
              key={word.text}
              x={word.x}
              y={word.y}
              textAnchor='middle'
              fontSize={TEXT.size}
              className='fill-muted-foreground'
            >
              {word.text}
            </text>
          ))}
      {title.map((line) => (
        <text
          key={line.y}
          x={line.x}
          y={line.y}
          textAnchor='middle'
          fontSize={TEXT.size}
          className={isLoaded ? 'fill-foreground' : 'fill-muted-foreground'}
        >
          {line.text}
        </text>
      ))}
    </g>
  )
}
