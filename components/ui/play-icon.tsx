type PlayIconProps = { className?: string }

export const PlayIcon = ({ className }: PlayIconProps) => (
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
    <path d='M8 5.5v13l10.5-6.5z' />
  </svg>
)
