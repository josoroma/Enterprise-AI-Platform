import { cn } from '@/lib/design/cn'
import type { QuestionView } from '@/lib/labs/decision-path/types'

type DecisionPathQuestionProps = { question: QuestionView; radius: number }

/** The open question has a ring around it, so color is not its only sign. */
export const DecisionPathQuestion = ({
  question: { number, x, y, look },
  radius,
}: DecisionPathQuestionProps) => {
  const isLit = look === 'open' || look === 'passed'
  return (
    <g transform={`translate(${x} ${y})`}>
      {look === 'open' ? (
        <circle
          r={radius + 4}
          className='fill-card stroke-signal stroke-[1.5]'
        />
      ) : null}
      <circle
        r={radius}
        className={cn(
          'transition-colors duration-300',
          isLit && 'fill-signal stroke-signal',
          look === 'ahead' && 'fill-card stroke-foreground/60',
          look === 'aside' && 'fill-card stroke-foreground/30',
        )}
      />
      <text
        textAnchor='middle'
        dy='0.35em'
        className={cn(
          'font-mono transition-[fill] duration-300',
          isLit && 'fill-background',
          look === 'ahead' && 'fill-foreground',
          look === 'aside' && 'fill-muted-foreground',
        )}
      >
        {number}
      </text>
    </g>
  )
}
