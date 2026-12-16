import styles from '@/components/labs/review-passes-drawing.module.css'
import { cn } from '@/lib/design/cn'
import { SIZE, SMALL_TEXT } from '@/lib/labs/review-passes/constants'
import { codeOf } from '@/lib/labs/review-passes/drawing'
import type { FileView } from '@/lib/labs/review-passes/types'

/** A file and its code, lit as far as somebody read it. */
export const ReviewPassesFile = ({ name, y, attention, at }: FileView) => {
  const { x, width, height, nameX } = SIZE.file
  const sheet = { x, y: y - height / 2, width, height, rx: 6 }
  const code = codeOf(name, attention)
  return (
    <g>
      <rect {...sheet} className='fill-card stroke-foreground/20' />
      <g className='stroke-foreground/25'>
        {code.map((piece) => (
          <path
            key={`${piece.x} ${piece.y}`}
            d={`M${piece.x} ${y + piece.y}h${piece.width}`}
            strokeWidth={2}
          />
        ))}
      </g>
      <g
        className={cn(at !== null && styles.lights)}
        style={at === null ? undefined : { animationDelay: `${at}s` }}
      >
        {attention === 'skimmed' ? null : (
          <rect
            {...sheet}
            className={
              attention === 'close'
                ? 'fill-signal/20 stroke-signal'
                : 'fill-signal/8 stroke-signal/50'
            }
          />
        )}
        <g className='stroke-signal'>
          {code
            .filter(({ isLit }) => isLit)
            .map((piece) => (
              <path
                key={`${piece.x} ${piece.y}`}
                d={`M${piece.x} ${y + piece.y}h${piece.width}`}
                strokeWidth={3.5}
              />
            ))}
        </g>
      </g>
      <text
        x={nameX}
        y={y}
        dominantBaseline='central'
        className={cn(
          'font-mono text-[12.5px]',
          attention === 'skimmed' ? 'fill-muted-foreground' : 'fill-foreground',
          SMALL_TEXT,
        )}
      >
        {name}
      </text>
    </g>
  )
}
