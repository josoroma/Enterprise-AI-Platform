import { cn } from '@/lib/design/cn'

type SchemaFormMarkProps = { isGood: boolean; radius: number }

/** Yes or no, around the middle of its place. Each one has its own shape. */
export const SchemaFormMark = ({ isGood, radius }: SchemaFormMarkProps) => (
  <>
    <circle
      r={radius}
      strokeWidth={1.75}
      className={
        isGood ? 'fill-success stroke-success' : 'fill-card stroke-destructive'
      }
    />
    <path
      d={isGood ? 'm-4 0.3 2.8 2.8L4-2.8' : 'M-3-3 3 3M3-3-3 3'}
      transform={`scale(${radius / 8})`}
      strokeWidth={2}
      strokeLinecap='round'
      strokeLinejoin='round'
      className={cn('fill-none', isGood ? 'stroke-card' : 'stroke-destructive')}
    />
  </>
)
