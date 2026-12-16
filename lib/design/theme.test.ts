import { readFileSync } from 'node:fs'

import { describe, expect, it } from 'vitest'

import { contrastRatio, readTokens, splitSchemes } from '@/lib/design/utils'

const read = (path: string) => readFileSync(path, 'utf8')
const block = (css: string, start: string) => {
  const from = css.indexOf(start)
  return css.slice(from, css.indexOf('\n}', from))
}

const document = read('docs/design/design-common.md')
const light = readTokens(block(document, ':root {'))
const dark = { ...light, ...readTokens(block(document, '.dark {')) }
const theme = readTokens(read('app/theme.css'))

const color = (name: string, scheme: 'light' | 'dark') =>
  splitSchemes(theme[name] ?? '')[scheme]

describe('theme tokens', () => {
  it.each(Object.keys(light))('--%s matches the design document', (name) => {
    expect(color(name, 'light')).toBe(light[name])
    expect(color(name, 'dark')).toBe(dark[name])
  })

  it('are the only place that reads the color scheme', () => {
    expect(read('app/globals.css')).not.toContain('color-scheme')
  })

  it('follow a contrast theme over the choice saved on the site', () => {
    const css = read('app/theme.css')
    const forced = css.indexOf('@media (forced-colors: active)')
    expect(block(css.slice(forced), '[data-color-scheme]')).toContain(
      'color-scheme: light dark',
    )
    expect(forced).toBeGreaterThan(css.indexOf('color-scheme: dark;'))
  })

  it('aliases reuse Luma colors', () => {
    expect(color('signal', 'light')).toBe(light.primary)
    expect(color('signal', 'dark')).toBe(dark['sidebar-primary'])
    expect(color('success', 'light')).toBe(light['chart-4'])
    expect(color('success', 'dark')).toBe(dark['chart-2'])
  })
})

/** Every text color on every surface the design rule allows it on. */
const TEXT_PAIRS: [string, string[]][] = [
  ['foreground', ['background', 'card', 'popover', 'muted', 'sidebar']],
  ['muted-foreground', ['background', 'card', 'popover']],
  ['signal', ['background', 'card', 'popover']],
  ['success', ['background', 'card', 'popover']],
  ['destructive', ['background', 'card', 'popover']],
  ['primary-foreground', ['primary']],
  ['secondary-foreground', ['secondary']],
  ['accent-foreground', ['accent']],
]

describe.each(['light', 'dark'] as const)('contrast in %s', (scheme) => {
  it.each(
    TEXT_PAIRS.flatMap(([text, surfaces]) =>
      surfaces.map((surface) => [text, surface] as const),
    ),
  )('%s text on %s meets 4.5:1', (text, surface) => {
    expect(
      contrastRatio(color(text, scheme), color(surface, scheme)),
    ).toBeGreaterThanOrEqual(4.5)
  })

  it.each(['background', 'card', 'muted'])(
    'signal marks on %s meet 3:1',
    (surface) => {
      expect(
        contrastRatio(color('signal', scheme), color(surface, scheme)),
      ).toBeGreaterThanOrEqual(3)
    },
  )
})
