type DashIconProps = { className?: string }

export const DashIcon = ({ className }: DashIconProps) => (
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
    <path d='M6 12h12' />
  </svg>
)
