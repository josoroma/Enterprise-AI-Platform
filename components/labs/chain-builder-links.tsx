import { Button } from '@/components/ui/button'
import type { Locale } from '@/lib/i18n/types'
import { CHAIN_BUILDER_TEXT } from '@/lib/labs/chain-builder/constants'
import type { ChainBuilderView } from '@/lib/labs/chain-builder/types'

type ChainBuilderLinksProps = ChainBuilderView['links'] & { locale: Locale }

/** The buttons keep focus when they turn off, so a keyboard stays in place. */
export const ChainBuilderLinks = ({
  locale,
  label,
  options,
  isFull,
  isEmpty,
  onAdd,
  onRemove,
  onClear,
}: ChainBuilderLinksProps) => (
  <div
    role='group'
    aria-label={label}
    className='grid grid-cols-[minmax(0,1fr)] gap-2'
  >
    <span aria-hidden className='text-sm font-medium'>
      {label}
    </span>
    <div className='flex flex-wrap gap-2'>
      {options.map(({ id, name }) => (
        <Button
          key={id}
          variant='secondary'
          size='compact'
          disabled={isFull}
          focusableWhenDisabled
          onClick={() => onAdd(id)}
        >
          {name}
        </Button>
      ))}
    </div>
    <div className='flex flex-wrap gap-2 pt-1'>
      <Button
        variant='outline'
        disabled={isEmpty}
        focusableWhenDisabled
        onClick={onRemove}
      >
        {CHAIN_BUILDER_TEXT.remove[locale]}
      </Button>
      <Button
        variant='ghost'
        disabled={isEmpty}
        focusableWhenDisabled
        onClick={onClear}
      >
        {CHAIN_BUILDER_TEXT.clear[locale]}
      </Button>
    </div>
  </div>
)
