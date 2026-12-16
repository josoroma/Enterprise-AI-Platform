import { cn } from '@/lib/design/cn'
import type { Frame } from '@/lib/labs/config-scope/types'

type ConfigScopePaperProps = {
  /** A sheet that stands for any card has none. */
  number: number | null
  sheet: Frame['sheet']
  fontSize: number
  /** How the paper and its number are painted. */
  className: string
  numberClassName: string
  isDashed?: boolean
}

/** A card as a sheet of paper, with a folded corner and its number. */
export const ConfigScopePaper = ({
  number,
  sheet: { width, height },
  fontSize,
  className,
  numberClassName,
  isDashed = false,
}: ConfigScopePaperProps) => (
  <>
    <path
      d={`M2.5 0H${width - 6}L${width} 6V${height - 2.5}Q${width} ${height} ${width - 2.5} ${height}H2.5Q0 ${height} 0 ${height - 2.5}V2.5Q0 0 2.5 0Z`}
      strokeWidth={1.5}
      strokeLinejoin='round'
      strokeDasharray={isDashed ? '3 2.5' : undefined}
      className={className}
    />
    {number === null ? null : (
      <text
        x={width / 2}
        y={height / 2 + fontSize * 0.42}
        textAnchor='middle'
        fontSize={fontSize}
        className={cn('font-mono font-semibold', numberClassName)}
      >
        {number}
      </text>
    )}
  </>
)
