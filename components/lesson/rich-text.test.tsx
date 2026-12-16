// @vitest-environment jsdom
import { act, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { hydrateRoot } from 'react-dom/client'
import { renderToString } from 'react-dom/server'
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'

import { RichText } from '@/components/lesson/rich-text'
import type { Source, Term } from '@/lib/content/schema'
import { stubPopover } from '@/lib/testing/browser-stubs'

const terms: Term[] = [
  {
    id: 'root',
    term: { es: 'raíz', en: 'root' },
    definition: { es: 'Parte **bajo** tierra.', en: 'Part **underground**.' },
  },
]

const source = (id: string): Source => ({
  id,
  title: `Title of ${id}`,
  publisher: 'Test press',
  url: 'https://example.com/',
  accessed: '2026-12-15',
})

const sources = [source('first'), source('second')]
const text = 'La [[root|raíz]] toma **mucha** `agua`.[^second][^missing]'

const paragraph = (
  <p>
    <RichText text={text} terms={terms} sources={sources} locale='es' />
  </p>
)

describe('RichText', () => {
  beforeAll(() => {
    stubPopover()
    document.elementsFromPoint = () => []
  })

  afterEach(() => vi.restoreAllMocks())

  it('numbers a citation by its place in the list of sources', () => {
    render(paragraph)
    const link = screen.getByRole('link', { name: 'Fuente 2' })
    expect(link.textContent).toBe('2')
    expect(link.getAttribute('href')).toBe('#source-second')
    expect(screen.getAllByRole('link')).toHaveLength(1)
  })

  it('keeps the digits of a citation together in a narrow column', () => {
    render(paragraph)
    const link = screen.getByRole('link', { name: 'Fuente 2' })
    expect(link.className).toContain('whitespace-nowrap')
  })

  it('opens a term by keyboard, in both languages, and gives focus back', async () => {
    const user = userEvent.setup()
    render(paragraph)
    await user.tab()
    const word = screen.getByRole('button', { name: 'raíz' })
    expect(document.activeElement).toBe(word)

    await user.keyboard('{Enter}')
    const panel = await screen.findByRole('dialog', { name: 'raíz' })
    expect(panel.textContent).toContain('En inglés: root')
    expect(panel.querySelector('[lang="en"]')?.textContent).toBe('root')
    expect(panel.textContent).toContain('Parte bajo tierra.')
    await waitFor(() =>
      expect(panel.contains(document.activeElement)).toBe(true),
    )

    await user.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
    expect(document.activeElement).toBe(word)
  })

  it('closes a term with its button', async () => {
    const user = userEvent.setup()
    render(paragraph)
    await user.click(screen.getByRole('button', { name: 'raíz' }))
    await user.click(await screen.findByRole('button', { name: 'Cerrar' }))
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
  })

  it('stays valid inside a paragraph, open or closed, and hydrates cleanly', async () => {
    const problems = vi.spyOn(console, 'error').mockImplementation(() => {})
    const container = document.createElement('div')
    document.body.append(container)
    // The parser closes a <p> early when it meets a block inside it.
    container.innerHTML = renderToString(paragraph)
    expect(container.children).toHaveLength(1)

    const onRecoverableError = vi.fn()
    const root = await act(async () =>
      hydrateRoot(container, paragraph, { onRecoverableError }),
    )
    await userEvent.setup().click(screen.getByRole('button', { name: 'raíz' }))
    const panel = await screen.findByRole('dialog')
    expect(panel.querySelector('div, p, h2')).toBeNull()
    expect(panel.tagName).toBe('SPAN')
    expect(onRecoverableError).not.toHaveBeenCalled()
    expect(problems).not.toHaveBeenCalled()
    await act(async () => root.unmount())
    container.remove()
  })

  it('has nothing to press when it gets no terms or sources', () => {
    render(
      <p>
        <RichText text={text} terms={[]} sources={[]} locale='es' />
      </p>,
    )
    expect(screen.queryByRole('button')).toBeNull()
    expect(screen.queryByRole('link')).toBeNull()
    expect(document.querySelector('p')?.textContent).toBe(
      'La raíz toma mucha agua.',
    )
  })
})

it('keeps a flag in one line, and copies as it was typed', () => {
  const typed = 'claude -p --max-turns 5'
  const { container } = render(
    <RichText text={`Use \`${typed}\`.`} terms={[]} sources={[]} locale='en' />,
  )
  const whole = container.querySelectorAll('code .whitespace-nowrap')
  expect([...whole].map((word) => word.textContent)).toEqual([
    '-p',
    '--max-turns',
  ])
  expect(container.querySelector('code')?.textContent).toBe(typed)
})
