type GuardrailFilterKeyProps = {
  x?: number
  y?: number
  /** In a circle of its own, so it stands out over a line. */
  isTagged?: boolean
}

/** What the prompt should not hold, drawn as a key. */
export const GuardrailFilterKey = ({
  x = 0,
  y = 0,
  isTagged = false,
}: GuardrailFilterKeyProps) => (
  <g transform={`translate(${x} ${y})`}>
    {isTagged ? (
      <circle
        r={10}
        strokeWidth={1.5}
        className='fill-card stroke-foreground'
      />
    ) : null}
    <path
      d='M-6.5 0a2.7 2.7 0 1 0 5.4 0a2.7 2.7 0 1 0-5.4 0M-1.1 0H6.5M3.2 0v3M6.5 0v3'
      strokeWidth={1.75}
      strokeLinecap='round'
      strokeLinejoin='round'
      className='fill-none stroke-foreground'
    />
  </g>
)
