import { motion, type Transition } from 'motion/react'

import { DecisionPathBranch } from '@/components/labs/decision-path-branch'
import { DecisionPathEnd } from '@/components/labs/decision-path-end'
import { DecisionPathLine } from '@/components/labs/decision-path-line'
import { DecisionPathQuestion } from '@/components/labs/decision-path-question'
import { DecisionPathStream } from '@/components/labs/decision-path-stream'
import { cn } from '@/lib/design/cn'
import type { TreeView } from '@/lib/labs/decision-path/types'

type DecisionPathTreeProps = {
  tree: TreeView
  transition: Transition
  className?: string
}

export const DecisionPathTree = ({
  tree: { frame, height, questions, ends, branches, pieces, run },
  transition,
  className,
}: DecisionPathTreeProps) => (
  <svg
    viewBox={`0 0 ${frame.width} ${height}`}
    fontSize={frame.fontSize}
    className={cn('w-full', className)}
  >
    <DecisionPathStream pieces={pieces} transition={transition} />
    {pieces.map((piece) => (
      <DecisionPathLine key={piece.id} piece={piece} />
    ))}
    {branches.map((branch) => (
      <DecisionPathBranch
        key={branch.id}
        branch={branch}
        mark={frame.mark}
        transition={transition}
      />
    ))}
    {run ? (
      <motion.path
        key={run.id}
        d={run.path}
        fill='none'
        strokeWidth={frame.radius}
        strokeLinecap='round'
        initial={{ pathLength: 0, pathSpacing: 2, pathOffset: 0, opacity: 1 }}
        animate={{ pathOffset: run.returns ? [0, 0.45, 0] : 1, opacity: 0 }}
        transition={{
          ...transition,
          opacity: { duration: 0, delay: Number(transition.duration ?? 0) },
        }}
        className={run.returns ? 'stroke-destructive' : 'stroke-signal'}
      />
    ) : null}
    {ends.map((end) => (
      <DecisionPathEnd key={end.id} end={end} frame={frame} />
    ))}
    {questions.map((question) => (
      <DecisionPathQuestion
        key={question.id}
        question={question}
        radius={frame.radius}
      />
    ))}
  </svg>
)
