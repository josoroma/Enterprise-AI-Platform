// @vitest-environment jsdom
import { render, renderHook, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createAgent } from '@ui-sdk/react/agent'
import { renderToString } from 'react-dom/server'
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'

import { TokenSplitterLab } from '@/components/labs/token-splitter-lab'
import { useTokenSplitterLab } from '@/hooks/use-token-splitter-lab'
import type { Locale } from '@/lib/i18n/types'
import { LAB_TEXT } from '@/lib/labs/constants'
import {
  MERGE_TRANSITION,
  STILL_TRANSITION,
  TOKEN_SPLITTER_TEXT,
} from '@/lib/labs/token-splitter/constants'
import { stubBrowser, stubLessMotion } from '@/lib/testing/browser-stubs'
import { labSample } from '@/lib/testing/lab-sample'

const spec = labSample('token-splitter', 'tokens-and-embeddings')

const show = (locale: Locale = 'en') => {
  render(<TokenSplitterLab spec={spec} locale={locale} />)
  return {
    user: userEvent.setup(),
    drawing: () => screen.getByRole('img').getAttribute('aria-label'),
    slider: () => screen.getByRole<HTMLInputElement>('slider'),
    next: () => screen.getByRole('button', { name: 'Apply the next merge' }),
    previous: () => screen.getByRole('button', { name: 'Undo the last merge' }),
    field: () => screen.getByRole<HTMLInputElement>('textbox'),
    value: (label: string) =>
      screen.getByText(label, { selector: 'dt' }).nextElementSibling
        ?.textContent,
  }
}

beforeAll(stubBrowser)
afterEach(() => vi.unstubAllGlobals())

describe('TokenSplitterLab', () => {
  it.each(['es', 'en'] as const)(
    'is complete before scripts run: %s',
    (lang) => {
      const html = renderToString(
        <TokenSplitterLab spec={spec} locale={lang} />,
      )
      const page = new DOMParser().parseFromString(html, 'text/html')
      for (const key of [
        'title',
        'task',
        'field',
        'samples',
        'start',
        'goal',
      ] as const)
        expect(page.body.textContent).toContain(TOKEN_SPLITTER_TEXT[key][lang])
      const letters = page.querySelectorAll('svg[viewBox^="0 0 310"] text')
      expect([...letters].map((letter) => letter.textContent).join('')).toBe(
        spec.samples[0]?.text[lang].replaceAll(' ', ''),
      )
      expect(html).not.toMatch(/undefined|NaN|\{\w+\}/)
    },
  )

  it('steps through the merges with the buttons and the keyboard', async () => {
    const { user, slider, next, previous, value } = show()
    expect(value('Tokens')).toBe('24')

    await user.click(next())
    expect(slider()).toHaveProperty('value', '1')
    screen.getByText('This step joined “h” with “e” and made “he”.')
    expect(value('Tokens')).toBe('23')

    slider().focus()
    await user.keyboard('{End}')
    expect(value('Tokens')).toBe('4')
    expect(value('Characters per token')).toBe('6.0')
    expect(slider().getAttribute('aria-valuetext')).toBe('19 of 19')

    await user.click(previous())
    expect(value('Tokens')).toBe('5')
  })

  it('keeps focus on a button that has nothing left to do', async () => {
    const { user, previous, next } = show()
    await user.click(next())
    previous().focus()
    await user.keyboard('{Enter}')
    expect(document.activeElement).toBe(previous())
    expect(previous().getAttribute('aria-disabled')).toBe('true')
    await user.keyboard('{Enter}')
    screen.getByText(TOKEN_SPLITTER_TEXT.start.en)
  })

  it('starts each sample from its letters until the end has been seen', async () => {
    const { user, slider, field, drawing, value } = show()
    expect(field().hasAttribute('lang')).toBe(false)
    await user.click(screen.getByRole('radio', { name: 'Spanish' }))
    expect(field().value).toBe('La tienda abre mañana')
    expect(field().lang).toBe('es')
    expect(slider().value).toBe('0')

    slider().focus()
    await user.keyboard('{End}')
    await user.click(screen.getByRole('radio', { name: 'English' }))
    expect(value('Tokens')).toBe('4')
    expect(drawing()).toMatch(
      /^Text split into tokens \(4\): “The” with id \d+/,
    )
  })

  it('starts what the reader types from its letters too', async () => {
    const { user, field, slider } = show()
    const steps = () => slider().getAttribute('aria-valuetext')
    // The first letter has no merges, which is not the same as seeing the end.
    await user.clear(field())
    await user.type(field(), 'hola')
    expect(steps()).toBe('0 of 2')

    slider().focus()
    await user.keyboard('{End}')
    await user.clear(field())
    await user.type(field(), 'tienda')
    expect(steps()).toBe('5 of 5')

    slider().focus()
    await user.keyboard('{ArrowLeft}')
    await user.clear(field())
    await user.type(field(), 'hola')
    expect(steps()).toBe('0 of 2')
  })

  it('splits what the reader types and says when the goal is met', async () => {
    const { user, field, drawing } = show()
    await user.clear(field())
    expect(drawing()).toBe('No text to split.')
    screen.getByText(TOKEN_SPLITTER_TEXT.empty.en)

    await user.type(field(), 'hola')
    expect(screen.queryByRole('radio', { checked: true })).toBeNull()
    screen.getByText(`${LAB_TEXT.goal.en}.`)
    screen.getByText(TOKEN_SPLITTER_TEXT.goalHint.en)

    await user.clear(field())
    await user.type(field(), 'kiwi')
    const met = screen.getByText(`${LAB_TEXT.goalReached.en}.`)
    const line = met.closest('[aria-live=polite]')
    expect(line?.textContent).toContain('“kiwi” uses one token per letter')
    expect(screen.queryByText(TOKEN_SPLITTER_TEXT.goalHint.en)).toBeNull()
  })

  it('moves the tiles at once when motion is reduced', () => {
    const transition = () =>
      renderHook(() => useTokenSplitterLab({ spec, locale: 'en' })).result
        .current.drawing.transition
    expect(transition()).toEqual(MERGE_TRANSITION)
    stubLessMotion()
    expect(transition()).toEqual(STILL_TRANSITION)
  })

  it('gives every control a name an agent can use', async () => {
    const agent = createAgent()
    const { field } = show()
    for (const { label, component, ref } of agent.snapshot())
      expect(label, `${component} ${ref}`).toBeTruthy()

    const { ok, error } = await agent.act({
      steps: [
        { ref: 'Sample phrases', action: 'setValue', args: ['Spanish'] },
        { ref: 'Merges', action: 'setValue', args: [3] },
        { ref: 'Your text', action: 'setValue', args: ['kiwi'] },
      ],
    })
    expect(ok, error?.message).toBe(true)
    expect(field().value).toBe('kiwi')
  })
})
