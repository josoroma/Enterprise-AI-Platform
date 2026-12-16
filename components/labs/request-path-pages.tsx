import { cn } from '@/lib/design/cn'
import { STATION } from '@/lib/labs/request-path/constants'

type RequestPathPagesProps = {
  /** None leaves the empty place of a page. */
  count: number
}

/** What a request picks up at a source, drawn around its lane. */
export const RequestPathPages = ({ count }: RequestPathPagesProps) => {
  const { width, height } = STATION.page
  const sheets = count > 1 ? [2, -2] : [0]
  return sheets.map((shift) => (
    <g key={shift} transform={`translate(${shift} ${-shift})`}>
      <rect
        x={-width / 2}
        y={-height / 2}
        width={width}
        height={height}
        rx={1.5}
        strokeWidth={1.5}
        className={cn(
          'fill-card',
          count > 0
            ? 'stroke-foreground'
            : 'stroke-foreground/50 [stroke-dasharray:2_2.5]',
        )}
      />
      {count > 0 ? (
        <path
          d='M-2.75-2.5h5.5M-2.75.5h5.5M-2.75 3.5h3'
          strokeWidth={1.25}
          className='stroke-foreground'
        />
      ) : null}
    </g>
  ))
}
