import { CheckIcon } from '@/components/ui/check-icon'
import { CrossIcon } from '@/components/ui/cross-icon'
import { cn } from '@/lib/design/cn'
import type { Answer } from '@/lib/labs/schema-form/types'

type SchemaFormAnswerProps = { answer: Answer; className?: string }

/** Whether a choice was right and why. The reading announces the same. */
export const SchemaFormAnswer = ({
  answer: { isGood, text },
  className,
}: SchemaFormAnswerProps) => {
  const Icon = isGood ? CheckIcon : CrossIcon
  return (
    <p
      key={text}
      className={cn(
        'flex max-w-[62ch] animate-reveal items-start gap-2.5 rounded-2xl border border-transparent px-3.5 py-2.5 text-[0.9375rem] leading-snug text-pretty',
        isGood ? 'bg-success/10' : 'bg-destructive/10',
        className,
      )}
    >
      <Icon
        className={cn(
          'size-5 shrink-0',
          isGood ? 'text-success' : 'text-destructive',
        )}
      />
      <span className='min-w-0 flex-1'>{text}</span>
    </p>
  )
}
