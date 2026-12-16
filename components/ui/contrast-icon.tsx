type ContrastIconProps = { className?: string }

export const ContrastIcon = ({ className }: ContrastIconProps) => (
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
    <circle cx='12' cy='12' r='7.5' />
    <path d='M12 4.5a7.5 7.5 0 0 1 0 15z' fill='currentColor' />
  </svg>
)
