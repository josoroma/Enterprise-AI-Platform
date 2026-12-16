'use client'

import { SegmentedControl } from '@/components/ui/segmented-control'
import { useColorScheme } from '@/hooks/use-color-scheme'
import type { Locale } from '@/lib/i18n/types'
import { SITE_TEXT } from '@/lib/site/constants'

type ColorSchemeControlProps = { locale: Locale }

export const ColorSchemeControl = ({ locale }: ColorSchemeControlProps) => {
  const { value, values, onValueChange } = useColorScheme()
  return (
    <SegmentedControl
      label={SITE_TEXT.appearance[locale]}
      value={value}
      options={values.map((option) => ({
        value: option,
        label: SITE_TEXT[option][locale],
      }))}
      onValueChange={onValueChange}
    />
  )
}
