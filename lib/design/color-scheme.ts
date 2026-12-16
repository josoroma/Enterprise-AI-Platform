import { createColorScheme, createLocalStorage } from '@ui-sdk/core'

/** The reader's choice of light, dark or system, kept on `<html>`. */
export const colorScheme = createColorScheme({
  storage: createLocalStorage('enterprise-ai-platform:color-scheme'),
  global: true,
})
