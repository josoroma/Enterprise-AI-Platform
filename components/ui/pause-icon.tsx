type PauseIconProps = { className?: string }

export const PauseIcon = ({ className }: PauseIconProps) => (
  <svg
    aria-hidden
    viewBox='0 0 24 24'
    fill='none'
    stroke='currentColor'
    strokeWidth={2.25}
    strokeLinecap='round'
    strokeLinejoin='round'
    className={className}
  >
    <path d='M9 6v12M15 6v12' />
  </svg>
)
