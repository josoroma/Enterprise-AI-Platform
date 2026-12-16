import { cn } from '@/lib/design/cn'
import type { PartText, RequestPicture } from '@/lib/labs/cost-meter/types'

type CostMeterBlocksProps = {
  picture: RequestPicture
  parts: PartText[]
  className: string
}

/** One request as three blocks whose area is the money, and their names. */
export const CostMeterBlocks = ({
  picture: { frame, parts: places },
  parts,
  className,
}: CostMeterBlocksProps) => (
  <svg
    aria-hidden
    viewBox={`0 0 ${frame.width} ${frame.height}`}
    className={cn('h-auto w-full select-none', className)}
  >
    <line
      x2={frame.width}
      y1={frame.block + 0.5}
      y2={frame.block + 0.5}
      className='stroke-foreground/50'
    />
    {places.map(({ id, x, width, height, fullHeight, leader, labelX }) => {
      const text = parts.find((part) => part.id === id)
      return (
        <g key={id}>
          {fullHeight ? (
            <rect
              x={x + 0.5}
              y={frame.block - fullHeight}
              width={Math.max(width - 1, 0)}
              height={fullHeight}
              className='fill-none stroke-foreground/60 [stroke-dasharray:3_3]'
            />
          ) : null}
          <rect
            x={x}
            y={frame.block - height}
            width={width}
            height={height}
            className='fill-foreground/70'
          />
          {leader ? (
            <path d={leader} className='fill-none stroke-foreground/50' />
          ) : null}
          {text ? (
            <text y={frame.block + frame.leader} className='fill-foreground'>
              <tspan x={labelX} dy='1em' className='font-medium'>
                {text.name}
              </tspan>
              <tspan x={labelX} dy='1.2em' className='fill-muted-foreground'>
                {text.tokens}
              </tspan>
              <tspan
                x={labelX}
                dy='1.2em'
                className='hidden @[19rem]/lab:inline'
              >
                {text.money}
              </tspan>
              <tspan x={labelX} dy='1.2em' className='@[19rem]/lab:hidden'>
                {text.amount}
              </tspan>
            </text>
          ) : null}
        </g>
      )
    })}
  </svg>
)
