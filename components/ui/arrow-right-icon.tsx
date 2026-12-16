type ArrowRightIconProps = { className?: string }

export const ArrowRightIcon = ({ className }: ArrowRightIconProps) => (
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
    <path d='M5 12h14M13 6l6 6-6 6' />
  </svg>
)
