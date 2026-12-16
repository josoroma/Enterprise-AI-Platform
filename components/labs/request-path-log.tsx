import { RequestPathNotebook } from '@/components/labs/request-path-notebook'
import { Switch } from '@/components/ui/switch'
import { NOTEBOOK } from '@/lib/labs/request-path/constants'
import type { Notebook } from '@/lib/labs/request-path/types'
import { measureNotebook } from '@/lib/labs/request-path/utils'

type RequestPathLogProps = {
  notebook: Notebook
  requests: number
  onRecordingChange: (isRecording: boolean) => void
}

/** The switch of the log and, on a phone, the notebook it fills. */
export const RequestPathLog = ({
  notebook,
  requests,
  onRecordingChange,
}: RequestPathLogProps) => {
  const height = measureNotebook(requests)
  return (
    // In a wide lab it is as wide as its words, like the controls beside it. On a
    // phone its height is a whole number of pixels, or the lanes show a gap.
    <div className='flex min-h-16 flex-wrap items-start gap-3 pb-3 @[37.5rem]:min-h-0 @[37.5rem]:w-fit @[37.5rem]:pb-1 @[37.5rem]:[&_label]:flex-nowrap'>
      <div className='min-w-0 flex-[1_1_4rem] @[37.5rem]:flex-auto'>
        <Switch
          label={notebook.name}
          checked={notebook.isRecording}
          onCheckedChange={onRecordingChange}
        />
      </div>
      <svg
        aria-hidden
        viewBox={`-1 -1 ${NOTEBOOK.width + 2} ${height + 2}`}
        width={NOTEBOOK.width + 2}
        height={height + 2}
        className='shrink-0 @[37.5rem]:hidden'
      >
        <RequestPathNotebook {...notebook} requests={requests} />
      </svg>
    </div>
  )
}
