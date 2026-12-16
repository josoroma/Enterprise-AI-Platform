type AgentLoopLetterProps = { letter: string }

/** A tool's letter, as the drawing shows it. */
export const AgentLoopLetter = ({ letter }: AgentLoopLetterProps) => (
  <span className='inline-flex size-5.5 shrink-0 items-center justify-center rounded-full border-[1.5px] border-foreground font-mono text-xs font-medium'>
    {letter}
  </span>
)
