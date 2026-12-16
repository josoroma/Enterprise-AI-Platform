import { RetentionTimelineBadge } from '@/components/labs/retention-timeline-badge'
import { CheckIcon } from '@/components/ui/check-icon'
import { cn } from '@/lib/design/cn'
import type { Locale } from '@/lib/i18n/types'
import { fillText } from '@/lib/i18n/utils'
import { RETENTION_TIMELINE_TEXT as TEXT } from '@/lib/labs/retention-timeline/constants'
import type { RuleView } from '@/lib/labs/retention-timeline/types'

type RetentionTimelineRulesProps = {
  locale: Locale
  id: string
  rules: RuleView[]
}

/** What is asked, whether it is met, and its reason one tap away. */
export const RetentionTimelineRules = ({
  locale,
  id,
  rules,
}: RetentionTimelineRulesProps) => (
  <ul className='grid grid-cols-[minmax(0,1fr)] gap-2'>
    {rules.map(({ id: rule, number, text, why, isMet }) => (
      <li key={rule}>
        <details name={`${id}-why`} className='group/why leading-snug'>
          <summary className='grid min-h-11 cursor-pointer list-none grid-cols-[auto_minmax(0,1fr)_auto] gap-x-2.5 rounded-lg py-2 text-[0.9375rem] [&::-webkit-details-marker]:hidden'>
            <svg
              aria-hidden
              viewBox='-11 -11 22 22'
              className='size-5.5 text-[13px]'
            >
              <RetentionTimelineBadge
                number={number}
                radius={10}
                isMet={isMet}
              />
            </svg>
            {/* With large browser text the rule goes below its number, so its
                words stay whole. */}
            <span className='col-span-3 row-start-2 text-pretty @[14rem]/lab:col-span-1 @[14rem]/lab:col-start-2 @[14rem]/lab:row-start-1'>
              <span className='sr-only'>
                {fillText(TEXT.rule[locale], { number })}.{' '}
              </span>
              {text}.{' '}
              {/* Both words take their room, or the lines would break in other
                  places and move the slider away from the finger. */}
              <span className='inline-grid font-semibold whitespace-nowrap'>
                <span
                  aria-hidden={!isMet}
                  className={cn('[grid-area:1/1]', !isMet && 'invisible')}
                >
                  <CheckIcon className='mr-0.5 inline-block size-4 align-[-0.2em] text-success' />
                  {TEXT.met[locale]}
                </span>
                <span
                  aria-hidden={isMet}
                  className={cn('[grid-area:1/1]', isMet && 'invisible')}
                >
                  {TEXT.missing[locale]}
                </span>
              </span>
            </span>
            <svg
              aria-hidden
              viewBox='0 0 16 16'
              className='col-start-3 row-start-1 mt-0.5 size-4 fill-none stroke-foreground/70 stroke-[1.75] transition-transform group-open/why:rotate-180'
            >
              <path
                d='m3.5 6 4.5 4.5L12.5 6'
                strokeLinecap='round'
                strokeLinejoin='round'
              />
            </svg>
          </summary>
          <p className='pb-2 text-sm leading-snug text-pretty @[14rem]/lab:pr-6 @[14rem]/lab:pl-8'>
            {why}
          </p>
        </details>
      </li>
    ))}
  </ul>
)
