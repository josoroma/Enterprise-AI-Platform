import type { CSSProperties } from 'react'

import { TokenJourneyText } from '@/components/figures/token-journey-text'
import { TokenJourneyTile } from '@/components/figures/token-journey-tile'
import { TokenJourneyTrack } from '@/components/figures/token-journey-track'
import styles from '@/components/figures/token-journey.module.css'
import { cn } from '@/lib/design/cn'
import type { JourneyView } from '@/lib/labs/token-journey/types'

type TokenJourneyDrawingProps = { view: JourneyView; className?: string }

export const TokenJourneyDrawing = ({
  view,
  className,
}: TokenJourneyDrawingProps) => (
  <svg
    viewBox={`0 0 ${view.width} ${view.height}`}
    fill='none'
    aria-hidden='true'
    className={className}
  >
    {view.labels.map(({ stage, lines }) => (
      <g key={stage} data-stage={stage} className={styles.label}>
        {lines.map((mark) => (
          <TokenJourneyText key={mark.text} mark={mark} />
        ))}
      </g>
    ))}
    <TokenJourneyText mark={view.sentence} className='fill-foreground' />
    {view.longer ? (
      <TokenJourneyText mark={view.longer} className='fill-foreground' />
    ) : null}
    {view.arrows.map((path) => (
      <path
        key={path}
        d={path}
        strokeLinecap='round'
        strokeLinejoin='round'
        strokeWidth={1.5}
        className='stroke-muted-foreground'
      />
    ))}
    <rect {...view.model.box} rx={16} className='fill-muted stroke-border' />
    {view.model.layers.map((layer, index) => (
      <rect
        key={index}
        {...layer}
        rx={Math.min(layer.width, layer.height) / 2}
        className={cn('fill-signal', styles.layer)}
        style={{ '--layer': index } as CSSProperties}
      />
    ))}
    {view.tracks.map((track, index) => (
      <TokenJourneyTrack key={index} track={track} index={index} />
    ))}
    <rect
      {...view.slot}
      rx={8}
      strokeDasharray='4 4'
      className='stroke-muted-foreground'
    />
    <TokenJourneyTile tile={view.next} predicted className={styles.next} />
    <TokenJourneyTile tile={view.joined} predicted className={styles.joined} />
  </svg>
)
