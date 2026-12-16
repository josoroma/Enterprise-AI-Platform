import { ToolRouterCode } from '@/components/labs/tool-router-code'
import type { Fate } from '@/lib/labs/tool-router/types'
import { ToolRouterMark } from '@/components/labs/tool-router-mark'

type ToolRouterAnswerProps = {
  /** What the last change did to all of them. */
  change: string | null
  answer: { went: string; fate: Fate; verdict: string; why: string } | null
  codeWords?: readonly string[]
}

/** The open message: where it went, how that ended and why. */
export const ToolRouterAnswer = ({
  change,
  answer,
  codeWords,
}: ToolRouterAnswerProps) => (
  <div className='grid min-h-28 grid-cols-[minmax(0,1fr)] content-start gap-2 rounded-2xl border border-transparent bg-secondary px-4 py-3 leading-relaxed text-pretty text-secondary-foreground'>
    {change ? (
      <p className='border-b border-foreground/15 pb-2 text-sm leading-snug font-medium'>
        <ToolRouterCode text={change} codeWords={codeWords} />
      </p>
    ) : null}
    {answer ? (
      <div>
        <p className='flex flex-wrap items-center gap-x-3 text-sm'>
          <span className='font-medium'>
            <ToolRouterCode text={answer.went} />
          </span>
          <span className='flex items-center gap-1.5 font-medium'>
            <svg aria-hidden viewBox='-9 -9 18 18' className='size-4.5'>
              <ToolRouterMark fate={answer.fate} radius={7.5} />
            </svg>
            {answer.verdict}
          </span>
        </p>
        <p className='mt-1'>
          <ToolRouterCode text={answer.why} codeWords={codeWords} />
        </p>
      </div>
    ) : null}
  </div>
)
