// @vitest-environment jsdom
import { cleanup, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderToString } from 'react-dom/server'
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'

import { ConfigScopeLab } from '@/components/labs/config-scope-lab'
import type { Locale } from '@/lib/i18n/types'
import { CONFIG_SCOPE_TEXT } from '@/lib/labs/config-scope/constants'
import type { ConfigScopeSpec } from '@/lib/labs/config-scope/schema'
import { LAB_TEXT } from '@/lib/labs/constants'
import { stubBrowser, stubLessMotion } from '@/lib/testing/browser-stubs'
import { labSample } from '@/lib/testing/lab-sample'

const team = labSample('config-scope', 'claude-md-and-permissions')
const servers = labSample('config-scope', 'mcp-servers')
const rules = labSample('config-scope', 'path-rules')

const USES: [string, ConfigScopeSpec][] = [
  ['claude-md-and-permissions', team],
  ['mcp-servers', servers],
  ['path-rules', rules],
]

const show = (spec: ConfigScopeSpec, locale: Locale = 'en') => {
  render(<ConfigScopeLab spec={spec} locale={locale} />)
  // jsdom shows the three drawings that CSS chooses from. The last is the wide.
  const drawing = () =>
    screen
      .getAllByRole('group')
      .filter((group) => group.tagName.toLowerCase() === 'svg')
      .at(-1) ?? document.body
  return {
    user: userEvent.setup(),
    described: () => drawing().getAttribute('aria-label'),
    file: (path: string) =>
      within(drawing()).getByRole('button', {
        name: (name) => name.startsWith(`${path}. `),
      }),
    card: (n: number) =>
      within(
        screen.getByRole('radiogroup', {
          name: CONFIG_SCOPE_TEXT.cards[locale],
        }),
      ).getByRole('radio', { name: (name) => name.startsWith(`${n}. `) }),
    pattern: (glob: string) => screen.getByRole('radio', { name: glob }),
    restart: () =>
      screen.getByRole('button', { name: LAB_TEXT.restart[locale] }),
    reading: () =>
      screen.getByText(LAB_TEXT.reading[locale]).nextElementSibling
        ?.textContent,
  }
}

beforeAll(stubBrowser)
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

describe('ConfigScopeLab', () => {
  describe.each(USES)('in %s', (_, spec) => {
    it.each(['es', 'en'] as const)(
      'is complete before scripts run: %s',
      (locale) => {
        const html = renderToString(
          <ConfigScopeLab spec={spec} locale={locale} />,
        )
        const page = new DOMParser().parseFromString(html, 'text/html')
        const text = page.body.textContent
        expect(text).toContain(spec.opening[locale])
        expect(text).toContain(spec.simplified[locale])
        for (const { text: card } of spec.cards)
          expect(text).toContain(card[locale])
        for (const { path } of spec.places) expect(text).toContain(path)
        expect(html).not.toMatch(/undefined|NaN/)
        // Nothing in the drawings waits for a script to appear.
        const drawn = [...page.querySelectorAll('svg[role=group]')]
        expect(drawn).toHaveLength(3)
        for (const { outerHTML } of drawn)
          expect(outerHTML).not.toMatch(/opacity: ?0(\.001)?(?![.\d])/)
      },
    )

    it('opens unsolved, with nothing to start over', () => {
      const { restart } = show(spec)
      screen.getByText(`${LAB_TEXT.goal.en}.`)
      expect(restart().getAttribute('aria-disabled')).toBe('true')
    })
  })

  it('goes from start to goal in Irene’s team', async () => {
    const { user, file, card, described, reading } = show(team)
    expect(described()).toContain(
      'Ismael: needs but doesn’t have 1 and 3. The CI job: needs but doesn’t have 1 and 3.',
    )
    await user.click(file('CLAUDE.md'))
    expect(reading()).toContain(
      'Card 1 reaches the ones who need it: Irene, Ismael and the CI job.',
    )
    expect(described()).toContain('Ismael: has 1, needs but doesn’t have 3.')

    await user.click(card(3))
    await user.click(file('CLAUDE.md'))
    expect(reading()).toContain('Irene gets card 3 without needing it.')
    screen.getByText('Challenge.')

    await user.click(file('map/CLAUDE.md'))
    screen.getByText('Challenge complete.')
    screen.getByText(team.finding.en)
  })

  it('shows the token in the shared file until each computer has its own', async () => {
    const { user, file, card, described, reading } = show(servers, 'es')
    const shared = () => file('.mcp.json').getAttribute('aria-label')
    expect(shared()).toContain('demo-7f3c-90ab')
    await user.click(card(4))
    expect(reading()).toContain('Git lo copia en todas las computadoras')
    expect(described()).toContain('Dora: ')
    expect(described()).toContain('recibe por git el secreto 4')

    await user.click(file('CLINIC_API_KEY'))
    expect(shared()).not.toContain('demo-7f3c-90ab')
    expect(shared()).toContain('${CLINIC_API_KEY}')
    expect(described()).not.toContain('secreto')

    await user.click(card(1))
    await user.click(file('.mcp.json'))
    await user.click(card(2))
    await user.click(file('.mcp.json'))
    await user.click(card(3))
    await user.click(file('~/.claude.json'))
    screen.getByText('Reto logrado.')
  })

  it('asks for a pattern, with the keyboard alone', async () => {
    const { user, file, card, pattern, described, reading } = show(rules)
    expect(screen.queryByRole('radio', { name: 'No paths' })).toBeNull()
    file('.claude/rules/').focus()
    await user.keyboard('{Enter}')
    expect(document.activeElement).toBe(file('.claude/rules/'))
    expect(file('.claude/rules/').getAttribute('aria-pressed')).toBe('true')
    expect(reading()).toContain('the rule loads in every session')
    expect(described()).toContain(
      'total.ts: has 3, has but doesn’t need 1 and 2.',
    )

    pattern('No paths').focus()
    await user.keyboard('{ArrowRight}')
    expect(reading()).toContain('This repository has no tests/ folder.')
    expect(described()).toContain(
      'form.test.ts: has 3, needs but doesn’t have 1',
    )
    await user.keyboard('{ArrowRight}{ArrowRight}')
    expect(reading()).toContain('they all end in .test.ts')

    card(1).focus()
    await user.keyboard('{ArrowDown}')
    expect(card(2).getAttribute('aria-checked')).toBe('true')
    file('terraform/CLAUDE.md').focus()
    await user.keyboard(' ')
    screen.getByText('Challenge complete.')
    expect(screen.getAllByText('90 tokens').length).toBeGreaterThan(0)
  })

  it('answers when the card is already in that file', async () => {
    const { user, file, reading } = show(team)
    expect(reading()?.trim()).toBe(team.opening.en)
    await user.click(file('~/.claude/CLAUDE.md'))
    expect(reading()).toContain(team.cards[0]?.why.home?.en)
  })

  it('starts over, and works with less motion', async () => {
    stubLessMotion()
    const { user, file, restart, described, reading } = show(team)
    const opening = described()
    await user.click(file('CLAUDE.md'))
    expect(described()).not.toBe(opening)
    await user.click(restart())
    expect(described()).toBe(opening)
    expect(reading()?.trim()).toBe(team.opening.en)
  })
})
