type FlagIconProps = { className?: string }

export const FlagIcon = ({ className }: FlagIconProps) => (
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
    <path d='M6 21V4.5c3.5-2 8.5 2 12 0v9c-3.5 2-8.5-2-12 0' />
  </svg>
)
