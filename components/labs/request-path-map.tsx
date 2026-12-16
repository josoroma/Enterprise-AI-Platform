import type { Transition } from 'motion/react'

import { RequestPathGlyph } from '@/components/labs/request-path-glyph'
import { RequestPathNotebook } from '@/components/labs/request-path-notebook'
import { RequestPathStretch } from '@/components/labs/request-path-stretch'
import { RequestPathToken } from '@/components/labs/request-path-token'
import { cn } from '@/lib/design/cn'
import {
  NOTEBOOK,
  RESULT_STYLES,
  ROAD,
  STATION,
  WIDE,
} from '@/lib/labs/request-path/constants'
import type { PathDrawing } from '@/lib/labs/request-path/types'
import {
  drawWide,
  laneCenter,
  measureNotebook,
  placeWide,
} from '@/lib/labs/request-path/utils'

type RequestPathMapProps = {
  drawing: PathDrawing
  transition: Transition
  className?: string
}

/** The path in a wide lab, from left to right, with the names under it. */
export const RequestPathMap = ({
  drawing,
  transition,
  className,
}: RequestPathMapProps) => {
  const { stations, tokens, notebook, description } = drawing
  const { top, road, height, stops } = drawWide(drawing)
  const model = stops.find(({ station }) => station.kind === 'model')
  const first = stops[0]?.x ?? 0
  return (
    <svg
      role='img'
      aria-label={description}
      viewBox={`0 0 ${WIDE.width} ${height}`}
      className={cn('h-auto w-full select-none', className)}
    >
      {notebook && model ? (
        <g
          transform={`translate(${model.x - NOTEBOOK.width / 2} ${top - STATION.overhang - NOTEBOOK.stem - measureNotebook(tokens.length)})`}
        >
          <path
            d={`M${NOTEBOOK.width / 2} ${measureNotebook(tokens.length)}v${NOTEBOOK.stem}`}
            className='stroke-foreground/50 [stroke-dasharray:2_2]'
          />
          <RequestPathNotebook {...notebook} requests={tokens.length} />
          <text
            x={-10}
            y={measureNotebook(tokens.length) / 2 + 5}
            textAnchor='end'
            fontSize={WIDE.name.fontSize}
            className='fill-foreground font-semibold'
          >
            {notebook.name}
          </text>
        </g>
      ) : null}
      <rect
        x={stops[0]?.from}
        y={top}
        width={(stops.at(-1)?.to ?? 0) - (stops[0]?.from ?? 0)}
        height={road}
        rx={ROAD.corner}
        className='fill-secondary stroke-foreground/25'
      />
      {stops.map(({ station, from, to }) => (
        <g key={station.id} transform={`translate(${from} ${top})`}>
          <RequestPathStretch
            surface={station.surface}
            road={road}
            length={to - from}
            isDown={false}
          />
        </g>
      ))}
      <g transform={`translate(0 ${top})`}>
        {tokens.map((token) => {
          const y = laneCenter(token.lane, WIDE.lane)
          const x = placeWide(token, stations.length)
          return (
            <g key={token.id}>
              <line
                x1={first}
                x2={stops.at(-1)?.x}
                y1={y}
                y2={y}
                className='stroke-foreground/15'
              />
              <line
                x1={first}
                x2={x}
                y1={y}
                y2={y}
                className={cn(
                  token.isPicked ? 'stroke-[4.5]' : 'stroke-[2.5]',
                  token.result
                    ? RESULT_STYLES[token.result].line
                    : 'stroke-signal',
                )}
              />
            </g>
          )
        })}
        {stops.map(({ station, x }, index) => (
          <g key={station.id} transform={`translate(${x} 0)`}>
            <RequestPathGlyph
              station={station}
              index={index}
              tokens={tokens}
              lane={WIDE.lane}
              isDown={false}
              transition={transition}
            />
          </g>
        ))}
        {tokens.map((token) => (
          <g
            key={token.id}
            transform={`translate(${placeWide(token, stations.length)} ${laneCenter(token.lane, WIDE.lane)})`}
          >
            <RequestPathToken token={token} isDown={false} />
          </g>
        ))}
      </g>
      {stops.map(({ station, x, names, labels }) => (
        <g key={station.id} textAnchor='middle'>
          {names.map(({ text, y }) => (
            <text
              key={y}
              x={x}
              y={y}
              fontSize={WIDE.name.fontSize}
              className='fill-foreground font-semibold'
            >
              {text}
            </text>
          ))}
          {labels.map(({ text, y }) => (
            <text
              key={y}
              x={x}
              y={y}
              fontSize={WIDE.label.fontSize}
              className='fill-muted-foreground'
            >
              {text}
            </text>
          ))}
        </g>
      ))}
    </svg>
  )
}
