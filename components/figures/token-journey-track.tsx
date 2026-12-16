import type { CSSProperties } from 'react'

import { TokenJourneyText } from '@/components/figures/token-journey-text'
import { TokenJourneyTile } from '@/components/figures/token-journey-tile'
import styles from '@/components/figures/token-journey.module.css'
import { cn } from '@/lib/design/cn'
import type { TokenTrack } from '@/lib/labs/token-journey/types'

type TokenJourneyTrackProps = { track: TokenTrack; index: number }

export const TokenJourneyTrack = ({
  track: { tile, id, cells, rest, links },
  index,
}: TokenJourneyTrackProps) => (
  <g style={{ '--token': index } as CSSProperties}>
    <path
      d={links.ids}
      pathLength={1}
      data-to='ids'
      className={cn('stroke-muted-foreground', styles.link)}
    />
    <TokenJourneyText mark={id} className={cn('fill-foreground', styles.id)} />
    <path
      d={links.vectors}
      pathLength={1}
      data-to='vectors'
      className={cn('stroke-muted-foreground', styles.link)}
    />
    {cells.map(({ box, mark, tint }, position) => (
      <g
        key={position}
        className={styles.cell}
        style={{ '--cell': position } as CSSProperties}
      >
        <rect {...box} rx={4} fillOpacity={tint} className='fill-signal' />
        <TokenJourneyText mark={mark} className='fill-foreground' />
      </g>
    ))}
    <g
      className={cn('fill-muted-foreground', styles.cell)}
      style={{ '--cell': cells.length } as CSSProperties}
    >
      {rest.map(({ x, y }) => (
        <circle key={`${x} ${y}`} cx={x} cy={y} r={1.25} />
      ))}
    </g>
    <path
      d={links.model}
      pathLength={1}
      data-to='model'
      className={cn('stroke-muted-foreground', styles.link)}
    />
    <TokenJourneyTile tile={tile} className={styles.token} />
  </g>
)
