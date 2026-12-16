import { cn } from '@/lib/design/cn'
import { SMALL_TEXT } from '@/lib/labs/retry-loop/constants'
import {
  centerX,
  pieceLines,
  pieceX,
  tracePiece,
} from '@/lib/labs/retry-loop/geometry'
import type { Frame, PieceView } from '@/lib/labs/retry-loop/types'

type RetryLoopRequestProps = {
  frame: Frame
  turn: string
  request: string
  cost: string
  pieces: readonly PieceView[]
}

/** The three things a request can take, and the model that gets them. */
export const RetryLoopRequest = ({
  frame,
  turn,
  request,
  cost,
  pieces,
}: RetryLoopRequestProps) => {
  const { inner, piece, model, title, label } = frame
  const isOff = pieces.every(({ isSent }) => !isSent)
  return (
    <g>
      <text
        y={title + 1}
        fontSize={title}
        className={cn('fill-foreground font-semibold', SMALL_TEXT)}
      >
        {request}
      </text>
      <text
        x={inner}
        y={title + 1}
        textAnchor='end'
        fontSize={label}
        className={cn('fill-muted-foreground', SMALL_TEXT)}
      >
        {cost}
      </text>
      {pieces.map((view, index) => {
        const { id, isSent } = view
        const lines = pieceLines(frame, view)
        const gap = label * 1.2
        return (
          <g key={isSent ? `${id} ${turn}` : id}>
            {isSent ? (
              <path
                d={tracePiece(frame, index)}
                strokeWidth={2}
                className='animate-reveal fill-none stroke-signal'
              />
            ) : null}
            <g transform={`translate(${pieceX(frame, index)} ${piece.y})`}>
              <g className={cn(isSent && 'animate-reveal')}>
                <rect
                  width={piece.width}
                  height={piece.height}
                  rx={8}
                  strokeWidth={isSent ? 1.75 : 1.25}
                  strokeDasharray={isSent ? undefined : '4 4'}
                  className={
                    isSent
                      ? 'fill-signal/10 stroke-signal'
                      : 'fill-transparent stroke-foreground/35'
                  }
                />
                {lines.map((line, at) => (
                  <text
                    key={line}
                    x={piece.width / 2}
                    y={
                      piece.height / 2 +
                      label * 0.35 +
                      (at - (lines.length - 1) / 2) * gap
                    }
                    textAnchor='middle'
                    fontSize={label}
                    className={cn(
                      isSent
                        ? 'fill-foreground font-medium'
                        : 'fill-muted-foreground',
                      SMALL_TEXT,
                    )}
                  >
                    {line}
                  </text>
                ))}
              </g>
            </g>
          </g>
        )
      })}
      <g transform={`translate(${centerX(frame)} ${model.y})`}>
        <rect
          x={-model.width / 2}
          width={model.width}
          height={model.height}
          rx={model.height / 2}
          strokeWidth={1.5}
          strokeDasharray={isOff ? '4 4' : undefined}
          className={cn(
            'fill-card',
            isOff ? 'stroke-foreground/35' : 'stroke-foreground',
          )}
        />
        <text
          y={model.height / 2 + label * 0.35}
          textAnchor='middle'
          fontSize={label}
          className={cn(
            'font-medium',
            isOff ? 'fill-muted-foreground' : 'fill-foreground',
            SMALL_TEXT,
          )}
        >
          Claude
        </text>
      </g>
    </g>
  )
}
