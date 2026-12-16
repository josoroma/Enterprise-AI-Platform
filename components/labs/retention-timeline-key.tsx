import type { Locale } from '@/lib/i18n/types'
import { RETENTION_TIMELINE_TEXT as TEXT } from '@/lib/labs/retention-timeline/constants'

type RetentionTimelineKeyProps = { locale: Locale }

/** What the two marks of the map mean, whatever their color is now. */
export const RetentionTimelineKey = ({ locale }: RetentionTimelineKeyProps) => (
  <ul className='grid gap-1 px-1 pt-2.5 text-sm leading-snug'>
    <li className='flex items-center gap-2'>
      <svg aria-hidden viewBox='-9 -10 18 20' className='h-5 w-4.5'>
        <path
          d='M-6 -8H2.5L6.5 -4V8.5H-6ZM-3 -1H3M-3 3.5H3'
          strokeWidth={1.75}
          strokeLinejoin='round'
          strokeLinecap='round'
          className='fill-none stroke-foreground'
        />
      </svg>
      {TEXT.keyStored[locale]}
    </li>
    <li className='flex items-center gap-2'>
      <svg aria-hidden viewBox='-9 -10 18 20' className='h-5 w-4.5'>
        <circle r={5.5} className='fill-foreground' />
      </svg>
      {TEXT.keyWorks[locale]}
    </li>
  </ul>
)
