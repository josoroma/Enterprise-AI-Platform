import { useId } from 'react'

import { Button } from '@/components/ui/button'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { cn } from '@/lib/design/cn'
import type { Locale } from '@/lib/i18n/types'
import { pick } from '@/lib/i18n/utils'
import {
  CODE_EXPLORER_TEXT,
  CODE_TEXT,
  TOOL_NAMES,
  TOOLS,
} from '@/lib/labs/code-explorer/constants'
import type { ToolsView } from '@/lib/labs/code-explorer/types'

type CodeExplorerToolsProps = { locale: Locale; tools: ToolsView }

/** The four tools, and what the chosen one can be asked. A tap makes the call. */
export const CodeExplorerTools = ({
  locale,
  tools: { tool, label, hint, choices, onToolChange },
}: CodeExplorerToolsProps) => {
  const id = useId()
  return (
    <div className='grid grid-cols-[minmax(0,1fr)] gap-3'>
      <SegmentedControl
        isBar
        label={pick(CODE_EXPLORER_TEXT.tool, locale)}
        value={tool}
        options={TOOLS.map((value) => ({ value, label: TOOL_NAMES[value] }))}
        onValueChange={onToolChange}
      />
      <div className='grid grid-cols-[minmax(0,1fr)] gap-2'>
        <p id={id} className='text-sm font-medium'>
          {label}
        </p>
        {hint ? <p className='text-sm text-muted-foreground'>{hint}</p> : null}
        <div
          role='group'
          aria-labelledby={id}
          className='@container flex flex-wrap gap-2'
        >
          {choices.map(({ id, label, isCode, onPress }) => (
            <Button
              key={id}
              variant='outline'
              className={cn('px-3.5', isCode && CODE_TEXT)}
              onClick={onPress}
            >
              {label}
            </Button>
          ))}
        </div>
      </div>
    </div>
  )
}
