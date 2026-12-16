import { useId } from 'react'

import { cn } from '@/lib/design/cn'
import type { Locale } from '@/lib/i18n/types'
import { COMMAND_RUN_TEXT } from '@/lib/labs/command-run/constants'
import type { CommandLine, Part } from '@/lib/labs/command-run/types'

type CommandRunCommandProps = {
  locale: Locale
  lines: readonly CommandLine[]
  /** The part the reader is choosing. What it put in the command is marked. */
  problem: Part
}

/** The whole command. A long prompt wraps and stays one line for the shell. */
export const CommandRunCommand = ({
  locale,
  lines,
  problem,
}: CommandRunCommandProps) => {
  const id = useId()
  return (
    <figure className='order-last grid min-w-0 grid-cols-[minmax(0,1fr)] grid-rows-[auto_1fr] overflow-hidden rounded-2xl border @[40rem]:order-none'>
      <figcaption
        id={id}
        className='flex items-center gap-2 border-b bg-secondary px-4 py-2 text-sm font-medium text-secondary-foreground'
      >
        <svg
          aria-hidden
          viewBox='0 0 20 20'
          className='size-4 fill-none stroke-current stroke-2 [stroke-linecap:round] [stroke-linejoin:round]'
        >
          <path d='m4 5 5 5-5 5M11 15h6' />
        </svg>
        {COMMAND_RUN_TEXT.command[locale]}
      </figcaption>
      <pre
        translate='no'
        className='px-3 py-3 font-mono text-xs leading-relaxed whitespace-pre-wrap @[40rem]:px-4 @[40rem]:text-[0.8125rem]'
      >
        <code>
          {lines.map((line, at) => (
            <span key={at} className='block pl-[4ch] -indent-[4ch]'>
              {line.map(({ text, part }, index) =>
                part === null ? (
                  <span key={index}>{text}</span>
                ) : (
                  <span
                    key={`${part} ${text}`}
                    className={cn(
                      'rounded-sm box-decoration-clone py-0.5 transition-colors duration-700 starting:bg-signal/50',
                      part === problem &&
                        'bg-signal/15 underline decoration-signal decoration-2 underline-offset-4',
                    )}
                  >
                    {text}
                  </span>
                ),
              )}
              {'\n'}
            </span>
          ))}
        </code>
      </pre>
    </figure>
  )
}
