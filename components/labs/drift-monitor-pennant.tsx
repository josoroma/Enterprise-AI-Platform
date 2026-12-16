import { cn } from '@/lib/design/cn'

/** A retraining, drawn as it looks on the axis of the weeks. */
export const DriftMonitorPennant = ({ className }: { className?: string }) => (
  <svg
    aria-hidden
    viewBox='0 0 12 20'
    className={cn('inline-block h-4 w-2.5', className)}
  >
    <path
      d='M1.5 20V1L10.5 5.5L1.5 10'
      className='fill-signal stroke-signal stroke-[1.5]'
    />
  </svg>
)
