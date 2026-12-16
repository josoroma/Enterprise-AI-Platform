import { BoundaryTrainerMark } from '@/components/labs/boundary-trainer-mark'
import { BoundaryTrainerShape } from '@/components/labs/boundary-trainer-shape'
import type { Locale } from '@/lib/i18n/types'
import type { Plot } from '@/lib/labs/boundary-trainer/types'
import type { BoundaryTrainerSpec } from '@/lib/labs/schema'
import { cn } from '@/lib/design/cn'

type BoundaryTrainerPlotProps = {
  spec: BoundaryTrainerSpec
  locale: Locale
  plot: Plot
  isTesting: boolean
  pointed: number | null
}

export const BoundaryTrainerPlot = ({
  spec: { axes, classes },
  locale,
  plot: {
    layout,
    yesSide,
    noSide,
    line,
    trail,
    labels,
    marks,
    groupName,
    ticks,
  },
  isTesting,
  pointed,
}: BoundaryTrainerPlotProps) => {
  const { width, height, box, radius, tickOffset, nameOffset } = layout
  const bottom = box.y + box.height
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className='block h-auto w-full select-none'
    >
      <path d={noSide} className='fill-foreground/6' />
      <path d={yesSide} className='fill-signal/12' />
      <rect {...box} className='fill-none stroke-foreground/25' />
      {trail.map((path, age) => (
        <path
          key={age}
          d={path}
          className={cn(
            'fill-none stroke-foreground [stroke-dasharray:4_4]',
            age === 0 ? 'opacity-45' : 'opacity-25',
          )}
        />
      ))}
      {groupName ? (
        <g className='fill-foreground font-semibold'>
          <path
            d={`M${groupName.tie.x} ${groupName.tie.from}V${groupName.tie.to}`}
            className='stroke-foreground/70'
          />
          <text x={groupName.x} y={groupName.y} textAnchor='middle'>
            {groupName.text}
          </text>
        </g>
      ) : null}
      {marks.map(({ id, x, y, thread }) =>
        thread ? (
          <line
            key={id}
            x1={x}
            y1={y}
            x2={thread.x}
            y2={thread.y}
            className={cn(
              'stroke-destructive stroke-[1.25] transition-opacity duration-200',
              isTesting && 'opacity-50',
            )}
          />
        ) : null,
      )}
      <path
        d={line}
        strokeLinecap='round'
        className='fill-none stroke-foreground stroke-3'
      />
      <g className='fill-muted-foreground'>
        {ticks.x.map(({ x, text }) => (
          <text key={text} x={x} y={bottom + tickOffset} textAnchor='middle'>
            {text}
          </text>
        ))}
        {ticks.y.map(({ y, text }) => (
          <text key={text} x={box.x - 6} y={y + 4.5} textAnchor='end'>
            {text}
          </text>
        ))}
      </g>
      <g className='fill-foreground font-medium'>
        <text x={box.x + box.width} y={bottom + nameOffset} textAnchor='end'>
          {axes.x.label[locale]}
        </text>
        <text x={box.x} y={box.y - 9}>
          {axes.y.label[locale]}
        </text>
      </g>
      {marks.map((mark) => (
        <BoundaryTrainerMark
          key={mark.id}
          mark={mark}
          radius={radius}
          // The new cases come to the front, with the labels that moved the line.
          isDim={isTesting && mark.kind === 'example' && !mark.isRelabeled}
          isPointed={mark.kind === 'example' && mark.index === pointed}
        />
      ))}
      {labels.map(({ yes, corner, x, y }) => {
        const isEnd = corner.endsWith('right')
        const isTop = corner.startsWith('top')
        return (
          <g
            key={`${yes}-${corner}`}
            transform={`translate(${x} ${y + (isTop ? 6 : -6)})`}
            className='transition-opacity duration-300 starting:opacity-0'
          >
            <g transform={`translate(${isEnd ? -6 : 6} 0)`}>
              <BoundaryTrainerShape kind='example' yes={yes} radius={5} />
            </g>
            <text
              x={isEnd ? -17 : 17}
              y={4.5}
              textAnchor={isEnd ? 'end' : 'start'}
              className='fill-foreground stroke-card stroke-3 font-semibold [paint-order:stroke]'
            >
              {classes[yes ? 'yes' : 'no'][locale]}
            </text>
          </g>
        )
      })}
    </svg>
  )
}
