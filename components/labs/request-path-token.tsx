import { cn } from '@/lib/design/cn'
import {
  RESULT_MARKS,
  RESULT_STYLES,
  TOKEN,
} from '@/lib/labs/request-path/constants'
import type { Token } from '@/lib/labs/request-path/types'
import { turnBox } from '@/lib/labs/request-path/utils'

type RequestPathTokenProps = {
  token: Pick<Token, 'number' | 'result' | 'isPicked' | 'isRunning'>
  isDown: boolean
}

/** A request's number. Once it ends, it grows along the road to fit its mark. */
export const RequestPathToken = ({
  token: { number, result, isPicked, isRunning },
  isDown,
}: RequestPathTokenProps) => {
  const { radius, stroke, ring, length, fontSize } = TOKEN
  const size = result ? length : 2 * radius
  const pill = (extra: number) => ({
    ...turnBox(
      isDown,
      [-size / 2 - extra, size + 2 * extra],
      [-radius - extra, 2 * (radius + extra)],
    ),
    rx: radius + extra,
  })
  const style = result ? RESULT_STYLES[result] : null
  const shift = result ? (length - 2 * radius) / 2 : 0
  const place = (along: number) =>
    isDown ? `translate(0 ${along})` : `translate(${along} 0)`
  return (
    <g>
      {isPicked && !isRunning ? (
        <rect
          {...pill(ring.gap)}
          strokeWidth={ring.stroke}
          className='fill-none stroke-signal'
        />
      ) : null}
      <rect
        {...pill(0)}
        strokeWidth={stroke}
        className={
          style
            ? style.token
            : isRunning
              ? 'fill-signal stroke-signal'
              : 'fill-card stroke-foreground/60'
        }
      />
      <text
        transform={place(-shift)}
        y={fontSize * 0.36}
        textAnchor='middle'
        fontSize={fontSize}
        className={cn(
          'font-mono font-medium',
          style ? style.ink : isRunning ? 'fill-background' : 'fill-foreground',
        )}
      >
        {number}
      </text>
      {result && style ? (
        <path
          d={RESULT_MARKS[result]}
          transform={place(shift)}
          strokeWidth={2.25}
          strokeLinecap='round'
          strokeLinejoin='round'
          className={cn('fill-none', style.mark)}
        />
      ) : null}
    </g>
  )
}
