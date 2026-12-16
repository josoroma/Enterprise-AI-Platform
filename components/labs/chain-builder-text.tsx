import type { ChainFrame, ChainText } from '@/lib/labs/chain-builder/types'

type ChainBuilderTextProps = {
  text: ChainText
  frame: ChainFrame
  className?: string
}

export const ChainBuilderText = ({
  text: { x, y, lines, anchor },
  frame: { fontSize, lineHeight },
  className,
}: ChainBuilderTextProps) => (
  <text y={y} textAnchor={anchor} fontSize={fontSize} className={className}>
    {lines.map((line, index) => (
      <tspan key={line} x={x} dy={index === 0 ? 0 : lineHeight}>
        {line}
      </tspan>
    ))}
  </text>
)
