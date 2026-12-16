import { CheckIcon } from '@/components/ui/check-icon'
import { CrossIcon } from '@/components/ui/cross-icon'
import { cn } from '@/lib/design/cn'
import type { MessageLook } from '@/lib/labs/guardrail-filter/types'

type GuardrailFilterLookProps = MessageLook & {
  note: string
  /** Only there to keep the room it would take. */
  isHidden?: boolean
}

/** The words of a message, what to understand about it and how it ends. */
export const GuardrailFilterLook = ({
  text,
  note,
  isRight,
  status,
  isHidden = false,
}: GuardrailFilterLookProps) => {
  const Icon = isRight ? CheckIcon : CrossIcon
  return (
    <div
      aria-hidden={isHidden || undefined}
      className={cn(
        'grid grid-cols-[minmax(0,1fr)] content-start gap-1.5 [grid-area:1/1]',
        isHidden && 'invisible',
      )}
    >
      <p className='font-medium text-pretty'>
        {text.map((part, at) =>
          part.isCovered ? (
            <span
              key={at}
              className='rounded-sm border border-transparent bg-foreground px-1 font-mono text-[0.8em] text-background'
            >
              {part.text}
            </span>
          ) : (
            part.text
          ),
        )}
      </p>
      <p
        aria-live={isHidden ? undefined : 'polite'}
        className='text-sm leading-relaxed text-pretty'
      >
        {note}
      </p>
      <p className='flex items-start gap-2 text-sm leading-relaxed'>
        <Icon
          className={cn(
            'mt-0.5 size-5 shrink-0',
            isRight ? 'text-success' : 'text-destructive',
          )}
        />
        <span className='min-w-0 flex-1 text-pretty'>{status}</span>
      </p>
    </div>
  )
}
