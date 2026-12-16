// @vitest-environment jsdom
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createAgent } from '@ui-sdk/react/agent'
import { renderToString } from 'react-dom/server'
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'

import { ToolRouterLab } from '@/components/labs/tool-router-lab'
import type { Locale } from '@/lib/i18n/types'
import { LAB_TEXT } from '@/lib/labs/constants'
import type { ToolRouterSpec } from '@/lib/labs/tool-router/schema'
import { stubBrowser, stubLessMotion } from '@/lib/testing/browser-stubs'
import { labSample } from '@/lib/testing/lab-sample'

const library = labSample('tool-router', 'describing-tools')
const newspaper = labSample('tool-router', 'sharing-out-tools')

const SAMPLES: [string, ToolRouterSpec][] = [
  ['describing-tools', library],
  ['sharing-out-tools', newspaper],
]

/**
 * The drawing comes in three sizes, of which a page shows one. jsdom applies no
 * styles, so a test looks only at the widest.
 */
const show = (spec: ToolRouterSpec, locale: Locale = 'es') => {
  const { container } = render(<ToolRouterLab spec={spec} locale={locale} />)
  const board = () => {
    const boards = container.querySelectorAll<SVGSVGElement>('svg[role=group]')
    const wide = boards[boards.length - 1]
    if (!wide) throw new Error('There is no drawing')
    return within(wide as unknown as HTMLElement)
  }
  return {
    user: userEvent.setup(),
    container,
    messages: () => board().getAllByRole('button'),
    message: (number: number) => {
      const found = board().getAllByRole('button')[number - 1]
      if (!found) throw new Error(`There is no message ${number}`)
      return found
    },
    open: () => board().getByRole('button', { pressed: true }),
    button: (name: string) => screen.getByRole('button', { name }),
    option: (name: string) => screen.getByRole('radio', { name }),
    reading: () =>
      screen.getByText(LAB_TEXT.reading[locale]).nextElementSibling
        ?.textContent ?? '',
    hasWon: () => screen.queryByText(`${LAB_TEXT.goalReached[locale]}.`),
  }
}

beforeAll(stubBrowser)
afterEach(() => vi.unstubAllGlobals())

describe('ToolRouterLab', () => {
  describe.each(SAMPLES)('in %s', (_, spec) => {
    it.each(['es', 'en'] as const)(
      'is complete before scripts run: %s',
      (locale) => {
        const html = renderToString(
          <ToolRouterLab spec={spec} locale={locale} />,
        )
        const page = new DOMParser().parseFromString(html, 'text/html')
        const text = page.body.textContent ?? ''
        expect(text).toContain(spec.story[locale])
        expect(text).toContain(spec.goal[locale])
        const cables = [...page.querySelectorAll('svg[role=group] path')]
        expect(cables.every((path) => path.hasAttribute('d'))).toBe(true)
        expect(text).not.toMatch(/undefined|NaN|\{\w+\}/)
        expect(html).not.toContain('NaN')
      },
    )

    it('opens on a message that goes wrong and says why', () => {
      const { open, reading, hasWon, button } = show(spec)
      expect(open().getAttribute('aria-label')).toMatch(/: mal\.$/)
      expect(reading()).toMatch(/: mal\. \S/)
      expect(hasWon()).toBeNull()
      expect(button(LAB_TEXT.restart.es).getAttribute('aria-disabled')).toBe(
        'true',
      )
    })

    it('says why for each message the reader opens', async () => {
      const { user, message, open, reading } = show(spec)
      const heard = new Set<string>()
      for (const number of [1, 2, 3, 4, 5, 6]) {
        await user.click(message(number))
        expect(open()).toBe(message(number))
        heard.add(reading())
      }
      expect(heard.size).toBe(6)
    })

    it('names every control for people and for agents', () => {
      const agent = createAgent()
      const { messages } = show(spec)
      for (const { label, component, ref } of agent.snapshot())
        expect(label, `${component} ${ref}`).toBeTruthy()
      for (const message of messages())
        expect(message.getAttribute('aria-label')).toBeTruthy()
    })
  })

  it('moves the messages at once and says which ones', async () => {
    const { user, button, message, reading } = show(library)
    await user.click(button('Describir A'))
    expect(button('Describir A').getAttribute('aria-pressed')).toBe('true')
    expect(message(2).getAttribute('aria-label')).toBe(
      'Mensaje 2: ¿Tienen películas para niños? Va a search_items: bien.',
    )
    expect(reading()).toContain('Mejoró el mensaje 2.')
    expect(reading()).toContain('Llegan bien 2 de los 6 mensajes.')
  })

  it('reaches the goal in the libraries, keeps it and starts over', async () => {
    const { user, button, hasWon, reading } = show(library)
    for (const name of ['Describir A', 'Describir B', 'Dividir C']) {
      await user.click(button(name))
      expect(hasWon()).toBeNull()
    }
    await user.click(button('Quitar la regla'))
    expect(hasWon()).not.toBeNull()
    expect(screen.getByText(library.finding.es, { exact: false })).toBeTruthy()
    await user.click(button('Dividir C'))
    expect(hasWon()).not.toBeNull()
    await user.click(button(LAB_TEXT.restart.es))
    expect(hasWon()).toBeNull()
    expect(reading()).toContain('Llega bien 1 de los 6 mensajes.')
    expect(button('Dividir C').getAttribute('aria-pressed')).toBe('false')
  })

  it('reaches the goal in the newspaper with the keyboard alone', async () => {
    const { user, option, hasWon, message, open } = show(newspaper, 'en')
    await user.tab()
    expect(document.activeElement).toBe(option('All 12'))
    await user.keyboard('{ArrowRight}{ArrowRight}')
    await user.tab()
    await user.keyboard('{ArrowRight}')
    expect(option('any').getAttribute('aria-checked')).toBe('true')
    expect(hasWon()).not.toBeNull()
    message(4).focus()
    await user.keyboard('{Enter}')
    expect(open()).toBe(message(4))
    message(5).focus()
    await user.keyboard(' ')
    expect(open()).toBe(message(5))
  })

  it('sends every step to a forced tool', async () => {
    const { user, option, messages } = show(newspaper)
    await user.click(option('tool: submit_article'))
    for (const message of messages())
      expect(message.getAttribute('aria-label')).toContain('submit_article')
  })

  it('shows the new description and marks it', async () => {
    const { user, button } = show(library)
    const full = library.tools[0]?.rewritten?.about.es ?? ''
    expect(screen.queryByText(full)).toBeNull()
    await user.click(button('Describir A'))
    expect(screen.getByText(full)).toBeTruthy()
    expect(screen.getAllByText('cambió')).toHaveLength(1)
  })

  it('is at its end at once for a reader who wants less motion', async () => {
    stubLessMotion()
    const { user, button, container } = show(library)
    const cable = () =>
      [...container.querySelectorAll('svg[role=group]')]
        .at(-1)
        ?.querySelector('path[stroke-dasharray="7 4"]')
        ?.getAttribute('d')
    const before = cable()
    await user.click(button('Dividir C'))
    await user.click(button('Quitar la regla'))
    await vi.waitFor(() => expect(cable()).not.toBe(before))
  })
})
