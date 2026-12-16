type CostMeterClockProps = {
  x: number
  y: number
  radius: number
}

/** Marks the line of a plan that answers later. */
export const CostMeterClock = ({ x, y, radius }: CostMeterClockProps) => (
  <g transform={`translate(${x} ${y})`} className='stroke-foreground'>
    <circle r={radius} className='fill-card stroke-[1.5]' />
    <path
      d={`M0 ${-radius * 0.55}V0H${radius * 0.45}`}
      className='fill-none stroke-[1.5] [stroke-linecap:round] [stroke-linejoin:round]'
    />
  </g>
)
