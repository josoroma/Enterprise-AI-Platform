import { cn } from '@/lib/design/cn'
import type { Frame, PaperView } from '@/lib/labs/schema-form/types'

type SchemaFormPaperProps = {
  paper: PaperView
  supplier: string
  font: Frame['font']
  nameAt: number
}

/** An invoice as it was printed. What Claude read in it is marked. */
export const SchemaFormPaper = ({
  paper: { x, width, outline, lines, rules, blank },
  supplier,
  font,
  nameAt,
}: SchemaFormPaperProps) => (
  <>
    <path
      d={outline}
      strokeWidth={1.25}
      strokeLinejoin='round'
      className='fill-background stroke-foreground/35'
    />
    <text
      x={x + width / 2}
      y={nameAt}
      textAnchor='middle'
      fontSize={font.name}
      className='fill-foreground font-semibold'
    >
      {supplier}
    </text>
    {rules.map(({ id, y }) => (
      <path
        key={id}
        d={`M${x + 5} ${y}h${width - 10}`}
        strokeWidth={1}
        className='stroke-foreground/30'
      />
    ))}
    {blank ? (
      <path
        d={`M${blank.from} ${blank.y}H${blank.to}`}
        strokeWidth={1.5}
        strokeDasharray='2 3'
        className='stroke-foreground/60'
      />
    ) : null}
    {lines.map(({ id, text, x: textX, y, anchor, mark, isStrong, squeeze }) => (
      <g key={id}>
        {mark === 'none' ? null : (
          <rect
            x={x + 2}
            y={y - font.print * 0.95}
            width={width - 4}
            height={font.print * 1.3}
            rx={3}
            className={cn(
              'transition-[fill]',
              mark === 'read' ? 'fill-signal/15' : 'fill-destructive/15',
            )}
          />
        )}
        <text
          x={textX}
          y={y}
          textAnchor={anchor}
          fontSize={font.print}
          textLength={squeeze}
          lengthAdjust={squeeze ? 'spacingAndGlyphs' : undefined}
          className={cn('fill-foreground', isStrong && 'font-semibold')}
        >
          {text}
        </text>
      </g>
    ))}
  </>
)
