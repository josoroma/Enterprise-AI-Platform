import { DecisionExplainerDoors } from '@/components/labs/decision-explainer-doors'
import { DecisionExplainerFact } from '@/components/labs/decision-explainer-fact'
import { DecisionExplainerScan } from '@/components/labs/decision-explainer-scan'
import { DecisionExplainerSlip } from '@/components/labs/decision-explainer-slip'
import { DecisionExplainerStairs } from '@/components/labs/decision-explainer-stairs'
import { cn } from '@/lib/design/cn'
import type { Locale } from '@/lib/i18n/types'
import {
  DECISION_EXPLAINER_TEXT,
  DRAWING,
} from '@/lib/labs/decision-explainer/constants'
import type { Drawing, DrawingView } from '@/lib/labs/decision-explainer/types'

type DecisionExplainerPictureProps = Omit<
  DrawingView,
  'drawings' | 'description'
> & {
  locale: Locale
  drawing: Drawing
  className: string
}

/**
 * The facts go into the box and a paper comes out from behind it. What is
 * inside is only drawn with the reasons open, so a closed box hides nothing.
 */
export const DecisionExplainerPicture = ({
  locale,
  drawing,
  reasons,
  isYes,
  answers,
  className,
}: DecisionExplainerPictureProps) => {
  const { frame, height, box, rows, foot, staircase, scan, slip } = drawing
  return (
    <svg
      aria-hidden
      viewBox={`0 0 ${frame.width} ${height}`}
      fontSize={frame.fontSize}
      className={cn('h-auto w-full tabular-nums select-none', className)}
    >
      {rows.map((row) => (
        <DecisionExplainerFact key={row.id} row={row} frame={frame} />
      ))}
      <g textAnchor='end' className='fill-muted-foreground'>
        {reasons === 'none' ? null : (
          <text x={frame.names} y={foot} dy='0.35em'>
            {DECISION_EXPLAINER_TEXT.sum[locale]}
          </text>
        )}
        <text x={frame.names} y={slip.y + DRAWING.slip / 2} dy='0.3em'>
          {DECISION_EXPLAINER_TEXT.decision[locale]}
        </text>
      </g>
      <DecisionExplainerSlip
        key={answers}
        slip={slip}
        isYes={isYes}
        isNew={answers > 0}
      />
      <rect {...box} rx={DRAWING.corner} className='fill-card' />
      {staircase ? (
        <DecisionExplainerStairs staircase={staircase} frame={frame} />
      ) : null}
      <DecisionExplainerDoors
        box={box}
        isOpen={reasons === 'exact'}
        isScanned={scan !== null}
      >
        {scan ? (
          <DecisionExplainerScan
            locale={locale}
            scan={scan}
            box={box}
            foot={foot}
            frame={frame}
          />
        ) : null}
        {reasons === 'none' ? (
          <text
            x={box.x + box.width / 2}
            y={DRAWING.header - 9}
            textAnchor='middle'
            className='fill-foreground font-medium'
          >
            {DECISION_EXPLAINER_TEXT.model[locale]}
          </text>
        ) : null}
      </DecisionExplainerDoors>
      <rect
        {...box}
        rx={DRAWING.corner}
        fill='none'
        strokeWidth={DRAWING.wall}
        className='stroke-foreground'
      />
      <path
        d={`M${slip.x - 2} ${slip.y}h${slip.width + 4}`}
        strokeWidth={6}
        strokeLinecap='round'
        className='stroke-foreground'
      />
    </svg>
  )
}
