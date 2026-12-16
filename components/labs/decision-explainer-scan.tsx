import { type CSSProperties, useId } from 'react'

import { DecisionExplainerGuess } from '@/components/labs/decision-explainer-guess'
import type { Locale } from '@/lib/i18n/types'
import {
  DECISION_EXPLAINER_TEXT,
  DRAWING,
} from '@/lib/labs/decision-explainer/constants'
import type { Drawing, Frame, Scan } from '@/lib/labs/decision-explainer/types'

type DecisionExplainerScanProps = {
  locale: Locale
  scan: Scan
  box: Drawing['box']
  foot: number
  frame: Frame
}

/**
 * What a tool sees through the closed doors, once they are closed. Nothing
 * here adds up.
 */
export const DecisionExplainerScan = ({
  locale,
  scan: { axis, guesses },
  box,
  foot,
  frame,
}: DecisionExplainerScanProps) => {
  const id = useId()
  const middle = box.x + box.width / 2
  return (
    <g
      style={{ '--delay': `${DRAWING.doors}s` } as CSSProperties}
      className='fill-foreground transition-opacity delay-(--delay) duration-200 motion-reduce:delay-0 starting:opacity-0'
    >
      <defs>
        {(['adds', 'takes'] as const).map((kind) => (
          <linearGradient
            key={kind}
            id={`${id}${kind}`}
            className={
              kind === 'adds' ? 'text-signal' : 'text-muted-foreground'
            }
          >
            <stop stopColor='currentColor' />
            <stop offset='1' stopColor='currentColor' stopOpacity='0' />
          </linearGradient>
        ))}
      </defs>
      <text
        x={middle}
        y={DRAWING.header - 9}
        textAnchor='middle'
        className='font-medium'
      >
        {DECISION_EXPLAINER_TEXT.fromOutside[locale]}
      </text>
      <path
        d={`M${axis} ${DRAWING.header}V${foot - frame.row / 2}`}
        className='stroke-foreground/50'
      />
      {guesses.map((guess, at) => (
        <DecisionExplainerGuess
          key={guess.id}
          guess={guess}
          at={at}
          axis={axis}
          bar={frame.bar}
          fade={`url(#${id}${guess.side === 1 ? 'adds' : 'takes'})`}
        />
      ))}
      <text x={middle} y={foot} dy='0.35em' textAnchor='middle'>
        {DECISION_EXPLAINER_TEXT.unknown[locale]}
      </text>
    </g>
  )
}
