import { ConfigScopeMark } from '@/components/labs/config-scope-mark'
import { FRAMES } from '@/lib/labs/config-scope/constants'
import type { ConfigScopeView } from '@/lib/labs/config-scope/types'

type ConfigScopeLegendProps = { items: ConfigScopeView['legend'] }

export const ConfigScopeLegend = ({ items }: ConfigScopeLegendProps) => {
  const { sheet } = FRAMES.narrow
  return (
    <ul className='flex flex-wrap justify-center gap-x-5 gap-y-1.5 px-2 text-[0.8125rem] leading-snug'>
      {items.map(({ arrival, text }) => (
        <li key={arrival} className='flex items-center gap-2'>
          <svg
            aria-hidden
            viewBox={`-1 -1 ${sheet.width + 7} ${sheet.height + 6}`}
            className='h-5 shrink-0'
          >
            <ConfigScopeMark
              number={null}
              arrival={arrival}
              sheet={sheet}
              fontSize={FRAMES.narrow.fontSize}
            />
          </svg>
          {text}
        </li>
      ))}
    </ul>
  )
}
