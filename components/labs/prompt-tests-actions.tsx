import { Button } from '@/components/ui/button'
import { SegmentedControl } from '@/components/ui/segmented-control'
import type { Locale } from '@/lib/i18n/types'
import { pick } from '@/lib/i18n/utils'
import { PROMPT_TESTS_TEXT } from '@/lib/labs/prompt-tests/constants'
import type { PromptTestsView } from '@/lib/labs/prompt-tests/types'

type PromptTestsActionsProps = PromptTestsView['actions'] & { locale: Locale }

/**
 * The version the application uses, with its note, and what to do with the
 * draft, below its column. The buttons keep focus when they turn off.
 */
export const PromptTestsActions = ({
  locale,
  versions,
  canRun,
  onRun,
}: PromptTestsActionsProps) => (
  <div className='grid grid-cols-[minmax(0,1fr)] gap-x-4 gap-y-4 @[38rem]:grid-cols-[minmax(0,1fr)_auto]'>
    {versions ? (
      <div className='grid gap-2'>
        <SegmentedControl
          label={pick(PROMPT_TESTS_TEXT.uses, locale)}
          value={versions.live}
          options={versions.options}
          onValueChange={versions.onLiveChange}
        />
        <p className='text-sm text-muted-foreground'>{versions.note}</p>
      </div>
    ) : null}
    <div className='flex flex-wrap justify-end gap-2 self-center @[38rem]:col-start-2'>
      {versions ? (
        <Button
          variant='outline'
          size='compact'
          className='px-4'
          disabled={!versions.canPublish}
          focusableWhenDisabled
          onClick={versions.onPublish}
        >
          {versions.publish}
        </Button>
      ) : null}
      <Button
        className='px-4 sm:px-5'
        disabled={!canRun}
        focusableWhenDisabled
        onClick={onRun}
      >
        {pick(PROMPT_TESTS_TEXT.run, locale)}
      </Button>
    </div>
  </div>
)
