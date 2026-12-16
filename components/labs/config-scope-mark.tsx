import { ConfigScopePaper } from '@/components/labs/config-scope-paper'
import {
  CHECK_PATH,
  CROSS_PATH,
  MARK_LOOKS,
} from '@/lib/labs/config-scope/constants'
import type { Arrival, Frame } from '@/lib/labs/config-scope/types'

type ConfigScopeMarkProps = {
  number: number | null
  arrival: Arrival
  sheet: Frame['sheet']
  fontSize: number
}

/** A card in a session: there, missing or left over. */
export const ConfigScopeMark = ({
  number,
  arrival,
  sheet,
  fontSize,
}: ConfigScopeMarkProps) => {
  if (arrival === 'none')
    return (
      <circle
        cx={sheet.width / 2}
        cy={sheet.height / 2}
        r={1.75}
        className='fill-foreground/35'
      />
    )
  const { paper, number: numberClassName, badge } = MARK_LOOKS[arrival]
  return (
    <>
      <ConfigScopePaper
        number={number}
        sheet={sheet}
        fontSize={fontSize}
        className={paper}
        numberClassName={numberClassName}
        isDashed={arrival === 'missing'}
      />
      {badge ? (
        <g transform={`translate(${sheet.width - 1} ${sheet.height - 1.5})`}>
          <circle r={5.75} strokeWidth={1.5} className={badge} />
          <path
            d={arrival === 'right' ? CHECK_PATH : CROSS_PATH}
            strokeWidth={1.75}
            strokeLinecap='round'
            strokeLinejoin='round'
            className='fill-none stroke-card'
          />
        </g>
      ) : null}
    </>
  )
}
