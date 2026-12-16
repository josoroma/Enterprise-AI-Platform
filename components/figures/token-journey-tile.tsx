import type { CSSProperties } from 'react'

import { TokenJourneyText } from '@/components/figures/token-journey-text'
import styles from '@/components/figures/token-journey.module.css'
import { cn } from '@/lib/design/cn'
import type { Tile } from '@/lib/labs/token-journey/types'

type TokenJourneyTileProps = {
  tile: Tile
  /** The token the model predicted, which stands out from the ones it read. */
  predicted?: boolean
  className?: string
}

export const TokenJourneyTile = ({
  tile: { box, mark, from, via },
  predicted = false,
  className,
}: TokenJourneyTileProps) => (
  <g
    className={className}
    style={
      {
        '--from-x': from.x,
        '--from-y': from.y,
        '--from-scale': from.scale,
        '--via-x': via?.x,
        '--via-y': via?.y,
      } as CSSProperties
    }
  >
    <rect
      {...box}
      rx={8}
      className={
        predicted
          ? 'fill-primary stroke-signal'
          : cn('fill-muted stroke-border', styles.face)
      }
    />
    <TokenJourneyText
      mark={mark}
      className={predicted ? 'fill-primary-foreground' : 'fill-foreground'}
    />
  </g>
)
