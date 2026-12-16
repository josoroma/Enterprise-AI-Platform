import { cn } from '@/lib/design/cn'
import { GLYPHS } from '@/lib/labs/error-report/constants'

type ErrorReportGlyphProps = {
  icon: keyof typeof GLYPHS
  /** How big it is, next to the size it is drawn at. */
  scale: number
  className?: string
}

/** What the receiver does at the end of a road, around the center. */
export const ErrorReportGlyph = ({
  icon,
  scale,
  className,
}: ErrorReportGlyphProps) => (
  <path
    d={GLYPHS[icon]}
    transform={`scale(${scale})`}
    strokeWidth={1.6}
    strokeLinecap='round'
    strokeLinejoin='round'
    className={cn('fill-none', className)}
  />
)
