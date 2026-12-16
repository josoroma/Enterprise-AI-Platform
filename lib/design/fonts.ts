import { Figtree, JetBrains_Mono } from 'next/font/google'

const body = Figtree({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-body',
})

// Lessons use it only for code, numbers and small labels, so the reading font
// goes first and this one loads where the page needs it.
const code = JetBrains_Mono({
  subsets: ['latin', 'latin-ext'],
  preload: false,
  variable: '--font-code',
})

/** Sets both font variables. Goes on `<html>`, where globals.css reads them. */
export const FONT_VARIABLES = `${body.variable} ${code.variable}`
