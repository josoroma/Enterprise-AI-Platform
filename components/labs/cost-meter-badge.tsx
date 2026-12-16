import { cn } from '@/lib/design/cn'

type CostMeterBadgeProps = {
  letter: string
  radius: number
  isCheapest: boolean
  isLate: boolean
}

/** The letter of a plan, at the end of its line and beside its name. */
export const CostMeterBadge = ({
  letter,
  radius,
  isCheapest,
  isLate,
}: CostMeterBadgeProps) => (
  <>
    <circle
      r={radius}
      className={cn(
        'stroke-[1.5]',
        isCheapest
          ? 'fill-signal stroke-signal'
          : 'fill-card stroke-foreground/70',
        isLate && '[stroke-dasharray:3_2.5]',
      )}
    />
    <text
      dy='0.35em'
      textAnchor='middle'
      className={cn(
        'font-semibold',
        isCheapest ? 'fill-background' : 'fill-foreground',
      )}
    >
      {letter}
    </text>
  </>
)
