type MessageLoopWaitProps = { x: number; y: number }

/** Three dots: no answer yet. */
export const MessageLoopWait = ({ x, y }: MessageLoopWaitProps) => (
  <g className='fill-muted-foreground'>
    {[-11, 0, 11].map((shift) => (
      <circle key={shift} cx={x + shift} cy={y} r={3} />
    ))}
  </g>
)
