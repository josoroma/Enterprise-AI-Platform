type MenuIconProps = { className?: string }

export const MenuIcon = ({ className }: MenuIconProps) => (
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
    <path d='M4 7h16M4 12h16M4 17h16' />
  </svg>
)
