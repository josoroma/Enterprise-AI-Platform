type ArrowLeftIconProps = { className?: string }

export const ArrowLeftIcon = ({ className }: ArrowLeftIconProps) => (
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
    <path d='M19 12H5M11 6l-6 6 6 6' />
  </svg>
)
