import { cn } from '@/lib/design/cn'
import {
  CARD_STRIPS,
  CARD_STROKES,
  CHECK_PATH,
} from '@/lib/labs/sorting-tray/constants'
import type { CardView, Frame } from '@/lib/labs/sorting-tray/types'

type SortingTrayFaceProps = {
  number: number
  lines: readonly string[]
  tone: CardView['tone']
  frame: Frame
  width: number
  /** Light on dark, for the cards with the less common back. */
  isDark?: boolean
}

/** One side of a card: its number on a strip, and a few words. */
export const SortingTrayFace = ({
  number,
  lines,
  tone,
  frame: {
    card: { height, margin, size, leading },
  },
  width,
  isDark = false,
}: SortingTrayFaceProps) => (
  <>
    <rect
      width={width}
      height={height}
      rx={9}
      className={isDark ? 'fill-foreground/80' : 'fill-card'}
    />
    <path
      d={`M${margin - 5} 0H9Q0 0 0 9V${height - 9}Q0 ${height} 9 ${height}H${margin - 5}Z`}
      className={
        isDark && tone === 'idle' ? 'fill-background/20' : CARD_STRIPS[tone]
      }
    />
    <rect
      width={width}
      height={height}
      rx={9}
      className={cn('fill-none', CARD_STROKES[tone])}
    />
    <text
      x={(margin - 5) / 2}
      y={height / 2 + size * 0.36 - (tone === 'right' ? 8 : 0)}
      textAnchor='middle'
      fontSize={size}
      className={cn(
        'font-mono font-semibold',
        tone === 'idle' && !isDark ? 'fill-foreground' : 'fill-background',
      )}
    >
      {number}
    </text>
    {tone === 'right' ? (
      <path
        d={CHECK_PATH}
        transform={`translate(${(margin - 5) / 2} ${height / 2 + 11})`}
        strokeLinecap='round'
        strokeLinejoin='round'
        className='fill-none stroke-background stroke-[2.25]'
      />
    ) : null}
    {lines.map((text, index) => (
      <text
        key={text}
        x={margin + 1}
        y={
          height / 2 + size * 0.35 + (index - (lines.length - 1) / 2) * leading
        }
        fontSize={size}
        className={isDark ? 'fill-background' : 'fill-foreground'}
      >
        {text}
      </text>
    ))}
  </>
)
