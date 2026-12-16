// @vitest-environment jsdom
import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { usePathname } from 'next/navigation'
import { afterEach, beforeAll, beforeEach, expect, test, vi } from 'vitest'

import { SiteFrame } from '@/components/layout/site-frame'
import { SitePreferences } from '@/components/layout/site-preferences'
import { colorScheme } from '@/lib/design/color-scheme'
import { stubPopover } from '@/lib/testing/browser-stubs'

vi.mock('next/navigation', () => ({ usePathname: vi.fn() }))

const at = (pathname: string) => {
  vi.mocked(usePathname).mockReturnValue(pathname)
}

beforeAll(stubPopover)

beforeEach(() => {
  vi.stubEnv('__NEXT_TRAILING_SLASH', 'true')
})

afterEach(() => {
  vi.unstubAllEnvs()
  colorScheme.set('system')
})

test('the language link opens this same page in the other edition', () => {
  at('/garden-basics/soil/')
  const { unmount } = render(<SiteFrame locale='es'>x</SiteFrame>)
  const english = screen.getByRole('link', { name: 'English' })
  expect(english).toHaveProperty('pathname', '/en/garden-basics/soil/')
  expect(english).toHaveProperty('lang', 'en')
  expect(english).toHaveProperty('hreflang', 'en')
  unmount()

  at('/en/garden-basics/soil/')
  render(<SiteFrame locale='en'>x</SiteFrame>)
  const spanish = screen.getByRole('link', { name: 'Español' })
  expect(spanish).toHaveProperty('pathname', '/garden-basics/soil/')
  expect(spanish).toHaveProperty('lang', 'es')
})

test('the skip link comes first and points at the content', async () => {
  at('/')
  render(<SiteFrame locale='es'>Contenido</SiteFrame>)
  await userEvent.tab()
  const skip = screen.getByRole('link', { name: 'Saltar al contenido' })
  expect(document.activeElement).toBe(skip)
  const target = document.getElementById(
    skip.getAttribute('href')?.slice(1) ?? '',
  )
  expect(target).toBe(screen.getByRole('main'))
  expect(target?.textContent).toBe('Contenido')
})

test('the logo appears once and links home', () => {
  at('/en/about/')
  render(<SiteFrame locale='en'>x</SiteFrame>)
  expect(document.querySelectorAll('#author-logo-title')).toHaveLength(1)
  expect(
    screen.getByRole('link', { name: 'Enterprise AI Platform, home' }),
  ).toHaveProperty('pathname', '/en/')
})

test('the header marks where the reader is', () => {
  at('/en/about/')
  render(<SiteFrame locale='en'>x</SiteFrame>)
  const nav = within(screen.getByRole('navigation', { name: 'Main' }))
  const current = (name: string) =>
    nav.getByRole('link', { name }).getAttribute('aria-current')
  expect(current('About')).toBe('page')
  expect(current('Courses')).toBeNull()
})

test('the menu holds the links and the appearance, and gives focus back', async () => {
  at('/')
  render(
    <SitePreferences>
      <SiteFrame locale='en'>x</SiteFrame>
    </SitePreferences>,
  )
  const trigger = screen.getByRole('button', { name: 'Open the menu' })
  await userEvent.click(trigger)
  const menu = within(await screen.findByRole('dialog', { name: 'Menu' }))
  expect(menu.getByRole('link', { name: 'About' })).toHaveProperty(
    'pathname',
    '/en/about/',
  )
  await userEvent.click(menu.getByRole('radio', { name: 'Dark' }))
  expect(colorScheme.get().value).toBe('dark')
  expect(document.documentElement.dataset.colorScheme).toBe('dark')
  await userEvent.click(menu.getByRole('button', { name: 'Close the menu' }))
  await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
  expect(document.activeElement).toBe(trigger)
})
