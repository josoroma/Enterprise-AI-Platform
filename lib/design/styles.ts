/** A contrast theme removes fills and draws borders, even transparent ones. */
export const BUTTON_VARIANTS = {
  primary:
    'border border-transparent bg-primary text-primary-foreground hover:bg-primary/90',
  secondary:
    'border border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/70',
  outline: 'border border-input bg-background text-foreground hover:bg-accent',
  ghost: 'text-foreground hover:bg-accent',
} as const

export const BUTTON_SIZES = {
  md: 'min-h-11 px-5 py-2 text-sm',
  lg: 'min-h-12 px-6 py-2 text-base',
  /** On a phone, as wide as its text and a focus ring need. */
  compact: 'min-h-11 px-2 py-2 text-sm sm:px-5',
  icon: 'size-11',
} as const

/** A link inside running text. */
export const TEXT_LINK =
  'font-medium text-signal underline decoration-signal/40 underline-offset-4 hover:decoration-signal'
