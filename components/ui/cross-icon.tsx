type CrossIconProps = { className?: string }

export const CrossIcon = ({ className }: CrossIconProps) => (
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
    <path d='M6.5 6.5 17.5 17.5M17.5 6.5 6.5 17.5' />
  </svg>
)
