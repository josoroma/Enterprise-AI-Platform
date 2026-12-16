import { AnimatePresence, type Transition } from 'motion/react'

import { ToolRouterCable } from '@/components/labs/tool-router-cable'
import { ToolRouterHook } from '@/components/labs/tool-router-hook'
import { ToolRouterMessage } from '@/components/labs/tool-router-message'
import { ToolRouterRule } from '@/components/labs/tool-router-rule'
import { ToolRouterTool } from '@/components/labs/tool-router-tool'
import { cn } from '@/lib/design/cn'
import type { Board, MessageView } from '@/lib/labs/tool-router/types'

type ToolRouterBoardProps = {
  board: Board
  description: string
  heads: readonly [messages: string, tools: string]
  foreign: string
  messages: readonly MessageView[]
  picked: number
  moveCable: (index: number) => Transition
  onPick: (index: number) => void
  className?: string
}

/** Messages on the left, tools on the right and a cable for each choice. */
export const ToolRouterBoard = ({
  board: { frame, height, headY, rule, hook, rows, cables, tools, foreignY },
  description,
  heads,
  foreign,
  messages,
  picked,
  moveCable,
  onPick,
  className,
}: ToolRouterBoardProps) => {
  const isPulling = messages.some(({ byRule }) => byRule)
  const target = cables[picked]?.to
  // The open one goes last, over the others.
  const order = cables
    .map((_, index) => index)
    .sort((a, b) => Number(a === picked) - Number(b === picked))
  return (
    <svg
      role='group'
      aria-label={description}
      viewBox={`0 0 ${frame.width} ${height}`}
      className={cn('w-full overflow-visible', className)}
    >
      <g aria-hidden>
        <ToolRouterRule frame={frame} rule={rule} isPulling={isPulling} />
        {heads.map((head, side) => (
          <text
            key={head}
            x={side === 0 ? frame.text.x : frame.tool.x}
            y={headY}
            dominantBaseline='central'
            fontSize={frame.fontSize}
            className='fill-muted-foreground'
          >
            {head}
          </text>
        ))}
        {foreignY === null ? null : (
          <text
            x={frame.tool.x}
            y={foreignY}
            dominantBaseline='central'
            fontSize={frame.fontSize}
            className='fill-muted-foreground'
          >
            {foreign}
          </text>
        )}
        <AnimatePresence initial={false}>
          {tools.map((tool) => (
            <ToolRouterTool
              key={tool.id}
              tool={tool}
              frame={frame}
              isTarget={tool.id === target}
              transition={moveCable(0)}
            />
          ))}
        </AnimatePresence>
        {order.map((index) => {
          const [cable, message] = [cables[index], messages[index]]
          return cable && message ? (
            <ToolRouterCable
              key={index}
              cable={cable}
              fate={message.fate}
              isPicked={message.isPicked}
              transition={moveCable(index)}
            />
          ) : null
        })}
        <ToolRouterHook hook={hook} from={rule.height} isPulling={isPulling} />
      </g>
      {rows.map((row, index) => {
        const message = messages[index]
        return message ? (
          <ToolRouterMessage
            key={index}
            number={index + 1}
            row={row}
            message={message}
            frame={frame}
            transition={moveCable(index)}
            onPick={() => onPick(index)}
          />
        ) : null
      })}
    </svg>
  )
}
