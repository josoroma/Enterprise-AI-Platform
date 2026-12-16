type CheckIconProps = { className?: string }

export const CheckIcon = ({ className }: CheckIconProps) => (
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
    <path d='m5 12.5 4.5 4.5L19 7.5' />
  </svg>
)
