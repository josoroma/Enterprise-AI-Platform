import { CheckIcon } from '@/components/ui/check-icon'
import { CrossIcon } from '@/components/ui/cross-icon'
import { Radio, RadioGroup } from '@/components/ui/radio'
import type { Locale } from '@/lib/i18n/types'
import { COMMAND_RUN_TEXT } from '@/lib/labs/command-run/constants'
import type { OptionView, Part } from '@/lib/labs/command-run/types'
import { LAB_TEXT } from '@/lib/labs/constants'

type CommandRunOptionsProps = {
  locale: Locale
  problem: Part
  options: readonly OptionView[]
  onValueChange: (id: string) => void
}

/**
 * What each option does in words, and exactly what it puts in the command. The
 * sign has its room from the start, so choosing moves nothing.
 */
export const CommandRunOptions = ({
  locale,
  problem,
  options,
  onValueChange,
}: CommandRunOptionsProps) => (
  <RadioGroup
    key={problem}
    aria-label={COMMAND_RUN_TEXT.question[locale]}
    value={options.find(({ isChosen }) => isChosen)?.id ?? null}
    onValueChange={(next) => {
      if (next !== null) onValueChange(next)
    }}
    className='grid grid-cols-[minmax(0,1fr)] gap-2'
  >
    {options.map(({ id, label, code, isChosen, isRight }) => (
      <label
        key={id}
        className='flex min-h-13 cursor-pointer flex-wrap items-center gap-x-2.5 gap-y-1 rounded-2xl border px-2.5 py-1.5 leading-snug transition-colors hover:bg-accent has-data-checked:border-signal has-data-checked:bg-signal/8 @[40rem]:min-h-14 @[40rem]:gap-x-3 @[40rem]:px-3.5 @[40rem]:py-2'
      >
        <Radio value={id} />
        <span className='grid min-w-0 flex-1 basis-36 grid-cols-[minmax(0,1fr)_1.25rem] gap-x-1 text-sm'>
          <span className='font-medium'>{label}</span>
          <span className='size-5'>
            {isChosen ? (
              <>
                {isRight ? (
                  <CheckIcon className='size-5 animate-pop text-success' />
                ) : (
                  <CrossIcon className='size-5 animate-pop text-destructive' />
                )}
                <span className='sr-only'>{` (${LAB_TEXT[isRight ? 'isRight' : 'isWrong'][locale]})`}</span>
              </>
            ) : null}
          </span>
          {code.map((line) => (
            <code
              key={line}
              translate='no'
              className='col-span-full font-mono text-xs leading-normal'
            >
              {line}
            </code>
          ))}
        </span>
      </label>
    ))}
  </RadioGroup>
)
