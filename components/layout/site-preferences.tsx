'use client'

import { Preferences } from '@ui-sdk/react/preferences'
import type { ReactNode } from 'react'

import { colorScheme } from '@/lib/design/color-scheme'

type SitePreferencesProps = { children: ReactNode }

/** Puts the saved color scheme on `<html>` before the first paint. */
export const SitePreferences = ({ children }: SitePreferencesProps) => (
  <Preferences preferences={[colorScheme]}>{children}</Preferences>
)
