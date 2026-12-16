import { SessionTreePage } from '@/components/labs/session-tree-page'
import { SessionTreeRow } from '@/components/labs/session-tree-row'
import { cn } from '@/lib/design/cn'
import { SMALL_TEXT } from '@/lib/labs/session-tree/constants'
import { pageX, placeRows, traceLink } from '@/lib/labs/session-tree/drawing'
import type { Frame, TreeView } from '@/lib/labs/session-tree/types'

type SessionTreeDrawingProps = TreeView & { frame: Frame; className?: string }

/** The tree at one size: sessions of the past, the disk, sessions of today. */
export const SessionTreeDrawing = ({
  frame,
  past,
  disk,
  next,
  description,
  className,
}: SessionTreeDrawingProps) => {
  const { width, page, right, fontSize } = frame
  const place = placeRows(frame, past.length)
  const start = place.past[0] ?? 0
  const half = page.height / 2
  const band = { top: place.disk - half - fontSize * 1.85, pad: frame.room }
  return (
    <svg
      role='img'
      aria-label={description}
      viewBox={`0 0 ${width} ${place.height}`}
      className={cn('overflow-visible', className)}
    >
      {past.map(({ id, link }, index) => (
        <path
          key={id}
          d={traceLink(frame, { link, from: start, y: place.past[index] ?? 0 })}
          strokeWidth={2.5}
          className='fill-none stroke-foreground/70'
        />
      ))}
      {next.map(({ id, link, isRight }, index) => (
        <path
          key={id}
          d={traceLink(frame, {
            link,
            from: link === 'branch' ? place.disk : start,
            y: place.next[index] ?? 0,
          })}
          pathLength={link === 'trunk' || link === 'branch' ? 1 : undefined}
          strokeWidth={2.5}
          strokeLinecap={link === 'summary' ? 'round' : undefined}
          strokeDasharray={
            link === 'summary' ? '0.1 6' : link === 'open' ? '5 5' : 1
          }
          className={cn(
            'fill-none',
            isRight === null
              ? 'stroke-foreground/70'
              : isRight
                ? 'stroke-success'
                : 'stroke-destructive',
            link === 'trunk' || link === 'branch'
              ? 'transition-[stroke-dashoffset] duration-500 starting:[stroke-dashoffset:1]'
              : 'transition-opacity duration-500 starting:opacity-0',
          )}
        />
      ))}
      <rect
        x={page.x - band.pad - 2}
        y={band.top}
        width={right - page.x + band.pad * 2 + 4}
        height={place.disk + half + band.pad + 1 - band.top}
        rx={8}
        className='fill-secondary stroke-foreground/25'
      />
      <g transform={`translate(0 ${place.disk})`}>
        <text
          x={page.x - 1}
          y={-half - fontSize * 0.62}
          fontSize={fontSize}
          className={cn('fill-foreground font-semibold', SMALL_TEXT)}
        >
          {disk.label}
        </text>
        <text
          x={right}
          y={-half - fontSize * 0.62}
          fontSize={fontSize}
          textAnchor='end'
          className={cn('fill-foreground', SMALL_TEXT)}
        >
          {disk.note}
        </text>
        {disk.pages.map((item, index) => (
          <SessionTreePage
            key={item.id}
            size={page}
            page={item}
            x={pageX(frame, index, disk.pages.length)}
          />
        ))}
      </g>
      {past.map((row, index) => (
        <SessionTreeRow
          key={row.id}
          frame={frame}
          row={row}
          y={place.past[index] ?? 0}
        />
      ))}
      {next.map((row, index) => (
        <SessionTreeRow
          key={row.id}
          frame={frame}
          row={row}
          y={place.next[index] ?? 0}
          isGrowing
        />
      ))}
    </svg>
  )
}
