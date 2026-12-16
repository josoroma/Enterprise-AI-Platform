import { SessionTreeDot } from '@/components/labs/session-tree-dot'
import { SessionTreePage } from '@/components/labs/session-tree-page'
import { cn } from '@/lib/design/cn'
import { SMALL_TEXT } from '@/lib/labs/session-tree/constants'
import { pageX } from '@/lib/labs/session-tree/drawing'
import type { Frame, RowView } from '@/lib/labs/session-tree/types'

type SessionTreeRowProps = {
  frame: Frame
  row: RowView
  y: number
  /** It comes in from above when the reader makes it grow. */
  isGrowing?: boolean
}

/** One session: its dot in the tree, its name and the files it knows. */
export const SessionTreeRow = ({
  frame,
  row: { link, name, label, note, letters, isRight, pages },
  y,
  isGrowing = false,
}: SessionTreeRowProps) => {
  const { page, right, fontSize, lanes } = frame
  const isAside = link === 'branch' || link === 'summary'
  const textY = -page.height / 2 - fontSize * 0.62
  return (
    <g transform={`translate(0 ${y})`}>
      <g className={cn(isGrowing && 'animate-reveal')}>
        <SessionTreeDot
          x={lanes[isAside ? 1 : 0]}
          size={frame.dot}
          letters={letters}
          isRight={isRight}
        />
        <text
          x={page.x - 1}
          y={textY}
          fontSize={fontSize}
          className={cn('fill-foreground', SMALL_TEXT)}
        >
          {name ? (
            <tspan className='font-mono font-medium'>{name} </tspan>
          ) : null}
          <tspan
            className={cn(
              !name && 'font-medium',
              // The longest name fills the line of the smallest phones.
              link === 'summary' && '@max-[19rem]:hidden',
            )}
          >
            {label}
          </tspan>
        </text>
        <text
          x={right}
          y={textY}
          fontSize={fontSize}
          textAnchor='end'
          className={cn('fill-foreground', SMALL_TEXT)}
        >
          {note}
        </text>
        {pages.map((item, index) => (
          <SessionTreePage
            key={item.id}
            size={page}
            page={item}
            x={pageX(frame, index, pages.length)}
          />
        ))}
      </g>
    </g>
  )
}
