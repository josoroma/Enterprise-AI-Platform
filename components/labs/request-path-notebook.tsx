import { NOTEBOOK } from '@/lib/labs/request-path/constants'
import { measureNotebook, placeRecord } from '@/lib/labs/request-path/utils'

type RequestPathNotebookProps = {
  /** The numbers of the requests the model worked on. */
  records: readonly number[]
  /** How many requests there can be, which sets the size of the page. */
  requests: number
  isRecording: boolean
}

/** The log beside the model. Off, it only counts; on, it writes each one down. */
export const RequestPathNotebook = ({
  records,
  requests,
  isRecording,
}: RequestPathNotebookProps) => {
  const height = measureNotebook(requests)
  return (
    <g>
      <rect
        width={NOTEBOOK.width}
        height={height}
        rx={5}
        strokeWidth={1.5}
        className={
          isRecording
            ? 'fill-card stroke-foreground'
            : 'fill-card stroke-foreground/50 [stroke-dasharray:4_3]'
        }
      />
      {records.map((number, index) => {
        const { x, y } = placeRecord(index)
        return isRecording ? (
          <g key={number} transform={`translate(${x} ${y})`}>
            <text
              y={4.5}
              fontSize={NOTEBOOK.fontSize}
              className='fill-foreground font-mono font-medium'
            >
              {number}
            </text>
            <path
              d='M10.5-2.5h10M10.5 2h7'
              strokeWidth={1.5}
              className='stroke-foreground/70'
            />
          </g>
        ) : (
          <path
            key={number}
            d={`M${NOTEBOOK.edge + 4 + index * 6} ${height / 2 - 6}v12`}
            strokeWidth={2}
            strokeLinecap='round'
            className='stroke-foreground/60'
          />
        )
      })}
    </g>
  )
}
