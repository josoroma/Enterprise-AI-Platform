import { cn } from '@/lib/design/cn'
import type { PieceView } from '@/lib/labs/decision-path/types'

type DecisionPathLineProps = { piece: PieceView }

/** Thin, over the gray line. Where a case goes, the blue one covers it. */
export const DecisionPathLine = ({
  piece: { path, look, width },
}: DecisionPathLineProps) => (
  <path
    d={path}
    fill='none'
    className={cn(
      'transition-[stroke] duration-300',
      look === 'open' && 'stroke-signal stroke-2 [stroke-dasharray:5_4]',
      look === 'closed' && 'stroke-destructive stroke-2 [stroke-dasharray:2_5]',
      look === 'ahead' && 'stroke-foreground/50 stroke-[1.25]',
      (look === 'aside' || look === 'taken') &&
        (width > 0 ? 'stroke-transparent' : 'stroke-foreground/25 stroke-1'),
    )}
  />
)
