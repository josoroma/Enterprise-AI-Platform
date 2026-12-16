import { cn } from '@/lib/design/cn'

type RetentionTimelineBadgeProps = {
  number: number
  radius: number
  isMet: boolean
}

/** The number of a rule, the same beside its text and beside its bar. */
export const RetentionTimelineBadge = ({
  number,
  radius,
  isMet,
}: RetentionTimelineBadgeProps) => (
  <>
    <circle
      r={radius}
      className={cn(
        'stroke-[1.5] transition-colors',
        isMet
          ? 'fill-success stroke-success'
          : 'fill-card stroke-foreground/70',
      )}
    />
    <text
      dy='0.35em'
      textAnchor='middle'
      className={cn(
        'font-semibold tabular-nums transition-colors',
        isMet ? 'fill-background' : 'fill-foreground',
      )}
    >
      {number}
    </text>
  </>
)
