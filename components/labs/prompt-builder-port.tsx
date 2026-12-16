import { cn } from '@/lib/design/cn'
import { PORT_LOOKS } from '@/lib/labs/prompt-builder/constants'

type PromptBuilderPortProps = {
  /** The piece, for the threads that leave from here. */
  id?: string
  letter: string
  look: keyof typeof PORT_LOOKS
}

/**
 * The letter of a piece, on the edge of its block that faces the answer: the
 * left one on a phone and the right one beside it.
 */
export const PromptBuilderPort = ({
  id,
  letter,
  look,
}: PromptBuilderPortProps) => (
  <span
    aria-hidden
    data-port={id ? 'piece' : undefined}
    data-id={id}
    className={cn(
      'absolute top-3 -left-3 grid size-6 place-items-center rounded-full border font-mono text-xs font-semibold transition-colors duration-300 @2xl:-right-3 @2xl:left-auto',
      PORT_LOOKS[look],
    )}
  >
    {letter}
  </span>
)
