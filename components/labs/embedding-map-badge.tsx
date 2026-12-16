import { cn } from '@/lib/design/cn'

type EmbeddingMapBadgeProps = { number: number; lit: boolean }

/** An article's number, drawn as it looks on the map. */
export const EmbeddingMapBadge = ({ number, lit }: EmbeddingMapBadgeProps) => (
  <span
    className={cn(
      'grid size-7 shrink-0 place-items-center rounded-full border font-mono text-sm tabular-nums',
      lit
        ? 'border-signal bg-signal text-background'
        : 'border-foreground/50 bg-card text-foreground',
    )}
  >
    {number}
  </span>
)
