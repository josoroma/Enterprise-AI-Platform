import type { CommandView } from '@/lib/labs/session-tree/types'

/** What the person writes to go on like that. */
export const SessionTreeCommand = ({
  label,
  commands,
  message,
}: CommandView) => (
  <div
    role='group'
    aria-label={label}
    className='grid grid-cols-[minmax(0,1fr)] gap-1 rounded-xl border bg-secondary px-3.5 py-2.5 text-sm leading-snug text-secondary-foreground'
  >
    {commands.map((command) => (
      <p key={command} className='flex gap-2 font-mono'>
        <span aria-hidden>$</span>
        <span lang='en' className='min-w-0 wrap-break-word'>
          {command}
        </span>
      </p>
    ))}
    {message ? (
      <p className='flex animate-reveal gap-2'>
        <span aria-hidden className='font-mono'>
          &gt;
        </span>
        <span className='min-w-0 wrap-break-word'>{message}</span>
      </p>
    ) : null}
  </div>
)
