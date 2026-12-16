import { usePreference } from '@ui-sdk/react/preferences'

import { colorScheme } from '@/lib/design/color-scheme'

/**
 * The reader's choice of color scheme. It reads `system` until hydration ends,
 * so use it for the control only: CSS follows the attribute on `<html>`.
 */
export const useColorScheme = () => {
  const { value } = usePreference(colorScheme)
  return {
    value,
    values: colorScheme.values,
    onValueChange: (next: typeof value) => {
      colorScheme.set(next)
    },
  }
}
