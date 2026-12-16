import { CALLOUT_PATHS } from '@/lib/lesson/constants'

type CalloutIconProps = {
  tone: keyof typeof CALLOUT_PATHS
  className?: string
}

export const CalloutIcon = ({ tone, className }: CalloutIconProps) => (
  <svg
    aria-hidden
    viewBox='0 0 24 24'
    fill='none'
    stroke='currentColor'
    strokeWidth={2}
    strokeLinecap='round'
    strokeLinejoin='round'
    className={className}
  >
    <path d={CALLOUT_PATHS[tone]} />
  </svg>
)
