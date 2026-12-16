import { cn } from '@/lib/design/cn'
import type { AnswerView } from '@/lib/labs/guardrail-filter/types'

type GuardrailFilterAnswerProps = {
  answer: AnswerView
  /** It is the one being judged. */
  isCurrent: boolean
  /** The name is already right above it on a phone. */
  isNamed: boolean
  className?: string
}

/** What one person got. */
export const GuardrailFilterAnswer = ({
  answer: { who, answer },
  isCurrent,
  isNamed,
  className,
}: GuardrailFilterAnswerProps) => (
  <div
    className={cn(
      'grid content-start gap-1 rounded-2xl border px-4 py-3',
      isCurrent && 'border-signal bg-signal/8',
      className,
    )}
  >
    <p className={cn('text-sm font-medium', isNamed && 'hidden @xl:block')}>
      {who}
    </p>
    <p aria-live={isCurrent ? 'polite' : undefined}>{answer}</p>
  </div>
)
