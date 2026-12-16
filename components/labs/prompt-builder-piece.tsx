import { PromptBuilderPort } from '@/components/labs/prompt-builder-port'
import { PromptBuilderText } from '@/components/labs/prompt-builder-text'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { Switch } from '@/components/ui/switch'
import { cn } from '@/lib/design/cn'
import type { Locale } from '@/lib/i18n/types'
import { fillText, pick } from '@/lib/i18n/utils'
import { PROMPT_BUILDER_TEXT } from '@/lib/labs/prompt-builder/constants'
import type { PieceView } from '@/lib/labs/prompt-builder/types'

type PromptBuilderPieceProps = { locale: Locale; piece: PieceView }

/** One block of the request: full when it goes along, an outline when not. */
export const PromptBuilderPiece = ({
  locale,
  piece: {
    id,
    letter,
    label,
    size,
    isOn,
    versions,
    version,
    onToggle,
    onVersionChange,
  },
}: PromptBuilderPieceProps) => (
  <li
    className={cn(
      'relative rounded-2xl border py-0.5 pl-4 transition-colors duration-300 @max-2xs:pb-2 @2xl:pr-3.5 @2xl:pl-3',
      isOn ? 'border-signal bg-signal/8' : 'border-dashed border-foreground/50',
    )}
  >
    <PromptBuilderPort id={id} letter={letter} look={isOn ? 'on' : 'off'} />
    <div className='flex flex-wrap items-center gap-x-2'>
      <div className='min-w-0 flex-1 basis-40'>
        <Switch
          label={fillText(pick(PROMPT_BUILDER_TEXT.withTokens, locale), {
            piece: label,
            tokens: size,
          })}
          checked={isOn}
          onCheckedChange={onToggle}
        />
      </div>
      <PromptBuilderText locale={locale} label={label} versions={versions} />
    </div>
    {versions.length > 1 ? (
      <div className='pt-1 pr-1.5 pb-1.5 @2xl:pr-0'>
        <SegmentedControl
          isBar
          label={fillText(pick(PROMPT_BUILDER_TEXT.version, locale), {
            piece: label,
          })}
          value={version}
          options={versions.map((one) => ({ value: one.id, label: one.label }))}
          onValueChange={onVersionChange}
        />
      </div>
    ) : null}
  </li>
)
