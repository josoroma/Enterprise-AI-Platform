import { cn } from '@/lib/design/cn'
import { MARKS, SMALL_TEXT } from '@/lib/labs/session-tree/constants'

type SessionTreeDotProps = {
  x: number
  size: number
  letters: readonly string[]
  isRight: boolean | null
}

/**
 * Where a session is today. It holds the idea the session works on, or both,
 * and says whether going on there was right.
 */
export const SessionTreeDot = ({
  x,
  size,
  letters,
  isRight,
}: SessionTreeDotProps) => {
  const color =
    isRight === null
      ? 'stroke-foreground'
      : isRight
        ? 'stroke-success'
        : 'stroke-destructive'
  const hasMark = isRight !== null
  const places = letters.map((letter, index) => ({
    letter,
    y: (index - (letters.length - 1) / 2) * size * 1.9,
  }))
  return (
    <g transform={`translate(${x} 0)`}>
      {letters.length === 0 ? (
        <circle
          r={hasMark ? size : size * 0.6}
          strokeWidth={2}
          className={cn(hasMark ? 'fill-card' : 'fill-foreground', color)}
        />
      ) : null}
      {places.map(({ letter, y }) => (
        <g key={letter} transform={`translate(0 ${y})`}>
          <circle r={size} strokeWidth={2} className={cn('fill-card', color)} />
          <text
            y={size * 0.5}
            fontSize={size * 1.45}
            textAnchor='middle'
            className={cn('fill-foreground font-semibold', SMALL_TEXT)}
          >
            {letter}
          </text>
        </g>
      ))}
      {hasMark ? (
        <g
          transform={
            letters.length === 0
              ? undefined
              : `translate(0 ${(places.at(-1)?.y ?? 0) + size * 1.75})`
          }
        >
          {letters.length === 0 ? null : (
            <circle r={size * 0.72} className='fill-card' />
          )}
          <path
            d={MARKS[isRight ? 'right' : 'wrong']}
            transform={`scale(${size / 7})`}
            strokeWidth={1.8}
            strokeLinecap='round'
            strokeLinejoin='round'
            className={cn('fill-none', color)}
          />
        </g>
      ) : null}
    </g>
  )
}
