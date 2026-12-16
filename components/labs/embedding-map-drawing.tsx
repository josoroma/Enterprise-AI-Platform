import { cn } from '@/lib/design/cn'
import { MAP, MAP_ARTICLES } from '@/lib/labs/embedding-map/constants'
import type { Arrow, MapView } from '@/lib/labs/embedding-map/types'
import {
  placeArrow,
  placeTopic,
  wedgePath,
} from '@/lib/labs/embedding-map/utils'

type EmbeddingMapDrawingProps = {
  /** Where to draw the arrow, which may be on its way to a question. */
  arrow: Arrow
  view: MapView
}

export const EmbeddingMapDrawing = ({
  arrow,
  view: { lit, nearest, topics, picture },
}: EmbeddingMapDrawingProps) => {
  const tip = placeArrow(arrow)
  const dots = MAP_ARTICLES.map(({ number, arrow: place }) => ({
    number,
    ...placeArrow(place),
    isLit: lit.includes(number),
  }))
  return (
    <svg
      role='img'
      aria-label={picture}
      viewBox={`${-MAP.half} ${-MAP.half} ${2 * MAP.half} ${2 * MAP.half}`}
      className='block h-auto w-full select-none'
    >
      <circle r={MAP.reach} className='fill-none stroke-border' />
      {dots.map(({ number, x, y, isLit }) => (
        <line
          key={number}
          x2={x}
          y2={y}
          className={cn(
            'transition-colors duration-300',
            isLit ? 'stroke-signal stroke-[1.75]' : 'stroke-foreground/25',
          )}
        />
      ))}
      {nearest ? (
        <path
          d={wedgePath(arrow.bearing, nearest.bearing)}
          className='fill-signal/20 stroke-signal'
        />
      ) : null}
      <line
        x2={tip.x}
        y2={tip.y}
        strokeLinecap='round'
        className={cn(
          'stroke-[3.5]',
          nearest
            ? 'stroke-signal'
            : 'stroke-foreground/60 [stroke-dasharray:2_7]',
        )}
      />
      <circle r={4} className='fill-foreground' />
      {dots.map(({ number, x, y, isLit }) => (
        <g key={number} transform={`translate(${x} ${y})`}>
          <circle
            r={MAP.dotRadius}
            className={cn(
              'transition-colors duration-300',
              isLit
                ? 'fill-signal stroke-signal'
                : 'fill-card stroke-foreground/50',
            )}
          />
          <text
            textAnchor='middle'
            y={MAP.fontSize * 0.35}
            fontSize={MAP.fontSize}
            className={cn(
              'font-mono @sm:text-[11px]',
              isLit ? 'fill-background' : 'fill-foreground',
            )}
          >
            {number}
          </text>
        </g>
      ))}
      {topics.map(({ id, name, lit: isLit }) => {
        const { x, y, anchor } = placeTopic(id)
        return (
          <text
            key={id}
            x={x}
            y={y}
            textAnchor={anchor}
            fontSize={MAP.fontSize}
            className={cn(
              '@sm:text-[11px]',
              isLit
                ? 'fill-foreground font-semibold'
                : 'fill-muted-foreground font-medium',
            )}
          >
            {name}
          </text>
        )
      })}
      <g transform={`translate(${tip.x} ${tip.y})`}>
        <circle
          r={MAP.tipRadius}
          className={cn(
            'stroke-card stroke-2',
            nearest ? 'fill-signal' : 'fill-foreground',
          )}
        />
        <text
          textAnchor='middle'
          y={MAP.fontSize * 0.42}
          className='fill-background text-[16px] font-semibold'
        >
          ?
        </text>
      </g>
    </svg>
  )
}
