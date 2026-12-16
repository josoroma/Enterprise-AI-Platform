type RequestPathMeshProps = {
  /** Where each lane crosses the block. */
  lanes: readonly number[]
  /** From the middle of the block to where its points are. */
  reach: number
  isDown: boolean
}

/** Every lane that goes in is joined to every one that comes out. */
export const RequestPathMesh = ({
  lanes,
  reach,
  isDown,
}: RequestPathMeshProps) => (
  <g>
    {lanes.flatMap((from) =>
      lanes.map((to) => (
        <line
          key={`${from}-${to}`}
          {...(isDown
            ? { x1: from, y1: -reach, x2: to, y2: reach }
            : { x1: -reach, y1: from, x2: reach, y2: to })}
          className='stroke-signal/45'
        />
      )),
    )}
    {lanes.flatMap((lane) =>
      [-reach, reach].map((side) => (
        <circle
          key={`${lane} ${side}`}
          cx={isDown ? lane : side}
          cy={isDown ? side : lane}
          r={3}
          className='fill-signal'
        />
      )),
    )}
  </g>
)
