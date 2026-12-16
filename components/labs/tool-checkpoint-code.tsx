type ToolCheckpointCodeProps = { x: number; y: number }

/** A prompt and its cursor: what is inside a tool is the program's own code. */
export const ToolCheckpointCode = ({ x, y }: ToolCheckpointCodeProps) => (
  <path
    d={`M${x - 9} ${y - 6}l6.5 6-6.5 6M${x + 1} ${y + 6.5}h9`}
    strokeWidth={2.25}
    strokeLinecap='round'
    strokeLinejoin='round'
    className='fill-none stroke-foreground/60'
  />
)
