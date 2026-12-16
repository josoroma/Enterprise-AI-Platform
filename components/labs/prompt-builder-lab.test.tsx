// @vitest-environment jsdom
import { act, render, renderHook, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createAgent } from '@ui-sdk/react/agent'
import { renderToString } from 'react-dom/server'
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'

import { PromptBuilderLab } from '@/components/labs/prompt-builder-lab'
import { usePromptBuilderLab } from '@/hooks/use-prompt-builder-lab'
import { LOCALES } from '@/lib/i18n/constants'
import type { Locale } from '@/lib/i18n/types'
import { LAB_TEXT, STILL_TRANSITION } from '@/lib/labs/constants'
import {
  GLOW_TRANSITION,
  MOVE_TRANSITION,
} from '@/lib/labs/prompt-builder/constants'
import { stubLessMotion, stubPopover } from '@/lib/testing/browser-stubs'
import { labSample } from '@/lib/testing/lab-sample'

const notice = labSample('prompt-builder', 'your-first-prompt')
const cakes = labSample('prompt-builder', 'context-engineering')

/** As it reads, whichever spaces keep a number beside its word. */
const plain = (text: string | null | undefined) =>
  (text ?? '').replaceAll('\u00a0', ' ')

const show = (spec = notice, locale: Locale = 'en') => {
  const { container } = render(<PromptBuilderLab spec={spec} locale={locale} />)
  const answer = () => container.querySelector('ol')
  return {
    container,
    user: userEvent.setup(),
    piece: (name: RegExp) => screen.getByRole('switch', { name }),
    version: (name: string) => screen.getByRole('radio', { name }),
    button: (name: string) => screen.getByRole('button', { name }),
    /** "Line 2 · Made up changed", without the letters, which are hidden. */
    lines: () =>
      [...(answer()?.querySelectorAll('li') ?? [])].map((line) =>
        [...line.querySelectorAll('p')].map(({ textContent }) =>
          plain(textContent),
        ),
      ),
    met: () => screen.getAllByText(': met').length,
    reading: () =>
      plain(
        screen.getByText(LAB_TEXT.reading[locale]).nextElementSibling
          ?.textContent,
      ),
    picture: () => screen.getByRole('img').getAttribute('aria-label'),
    goal: () =>
      screen.getByText(/^Challenge/).closest('[aria-live]')?.textContent ?? '',
  }
}

/** Where things would be, for jsdom, which has no layout. */
const stubLayout = () => {
  vi.stubGlobal(
    'ResizeObserver',
    class {
      constructor(private readonly report: () => void) {}
      observe() {
        queueMicrotask(() => act(this.report))
      }
      unobserve() {}
      disconnect() {}
    },
  )
  vi.spyOn(Element.prototype, 'getBoundingClientRect').mockReturnValue(
    new DOMRect(10, 20, 24, 24),
  )
}

beforeAll(stubPopover)
afterEach(() => {
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

describe('PromptBuilderLab', () => {
  it.each(LOCALES)('is complete before scripts run: %s', (locale) => {
    for (const spec of [notice, cakes]) {
      const html = renderToString(
        <PromptBuilderLab spec={spec} locale={locale} />,
      )
      const page = new DOMParser().parseFromString(html, 'text/html')
      const text = page.body.textContent
      expect(text).toContain(spec.request.text[locale])
      for (const { label } of [...spec.pieces, ...spec.needs])
        expect(text).toContain(label[locale])
      expect(html).not.toMatch(/undefined|NaN|\{\w+\}/)
      // Nothing waits for an animation to be seen.
      expect(page.querySelector('p[style*="opacity:0"]')).toBeNull()
    }
  })

  it('shows which line each piece changes and where it comes from', async () => {
    const { user, piece, lines, reading } = show()
    expect(lines()[1]).toEqual([
      'Line 2 · Made up',
      'On Tuesday there will be no water in the building from 9 a.m. to noon.',
    ])

    await user.click(piece(/^Example/))
    expect(lines().map(([origin]) => origin)).toEqual([
      'Line 1 · Copied from CCopied from Example: an earlier noticechanged',
      'Line 2 · Copied from CCopied from Example: an earlier noticechanged',
      'Line 3 · Copied from CCopied from Example: an earlier noticechanged',
      'Line 4 · No facts',
    ])

    await user.click(piece(/^What the plumber said/))
    expect(lines()[0]?.[0]).toContain('From B and C')
    expect(lines()[3]?.[0]).toBe(
      'Line 4 · Made up, with facts from BMade up, with facts from What the plumber saidnew',
    )
    expect(reading()).toContain('line 4 appeared')

    await user.click(piece(/^Example/))
    expect(reading()).toMatch(/^Without “Example: an earlier notice”, line 1/)
  })

  it('shows what each of the other pieces does', async () => {
    const { user, piece, lines, container } = show()
    const gone = () => container.querySelector('del')?.parentElement
    await user.click(piece(/^What the plumber said/))
    expect(gone()).toBeUndefined()

    // This one only takes text away, so the text it took says so.
    await user.click(piece(/^Form/))
    expect(gone()?.textContent).toMatch(/^We know this situation.*gone$/)

    await user.click(piece(/^If a fact/))
    expect(gone()).toBeUndefined()
    expect(lines()[3]?.[0]).toContain('Says what’s missing (B and E)')
  })

  it('changes only what is made up when the reader asks again', async () => {
    const { user, button, lines } = show()
    const before = lines()
    await user.click(button('Ask again'))
    const after = lines()
    expect(after[1]?.[1]).toBe(
      'Next Monday there will be no water from 2 to 5 p.m.',
    )
    expect([after[0], after[2], after[3]]).toEqual([
      before[0],
      before[2],
      before[3],
    ])
  })

  it('meets the challenge with the keyboard and keeps it met', async () => {
    const { user, piece, met, goal, button } = show()
    expect(goal()).toBe(
      'Challenge. Get an answer that meets the 4 requirements.',
    )
    for (const name of [/^What the plumber said/, /^Form/, /^If a fact/]) {
      while (document.activeElement !== piece(name)) await user.tab()
      await user.keyboard(' ')
    }
    expect(met()).toBe(4)
    expect(goal()).toMatch(/^Challenge complete\. Each mistake went away/)
    expect(goal()).toMatch(/used 130.tokens\. With fewer/)

    await user.keyboard(' ')
    expect(met()).toBe(3)
    expect(goal()).toMatch(/^Challenge complete\./)

    await user.click(button('Start over'))
    expect(goal()).toMatch(/^Challenge\. /)
    expect(piece(/^Form/).getAttribute('aria-checked')).toBe('false')
    expect(button('Start over').getAttribute('aria-disabled')).toBe('true')
  })

  it('answers only once the request fits in the window', async () => {
    const { user, piece, version, lines, picture, button, goal, reading } =
      show(cakes)
    expect(lines()).toEqual([])
    screen.getByText(/^No answer yet\. There are 1,470.tokens too many\.$/)
    expect(button('Ask again').getAttribute('aria-disabled')).toBe('true')
    expect(picture()).toMatch(
      /leaves 800 for the request, which has 2,270: .*1,470 too many\.$/,
    )

    await user.click(piece(/^Prices/))
    expect(picture()).toContain('570 too many')
    await user.click(version('A summary'))
    await user.click(version('Only the calendar'))
    expect(reading()).toBe(
      'The request fits now. Free tokens: 260. No line is made up.',
    )
    expect(lines().map(([, text]) => text)).toEqual([
      'Last time’s cake has nuts in it, and Nico is allergic. Shall we make it without nuts?',
      'There is a delivery on Saturday at 10:00. Shall I book it?',
    ])
    expect(goal()).toMatch(/used 540.tokens\. It can be done with fewer\.$/)

    await user.click(piece(/^The customer’s record/))
    expect(lines()[0]?.[1]).toBe(
      'Of course, another walnut cake. Children love it.',
    )
  })

  it('puts a piece back with its version, or with the one chosen', async () => {
    const { user, piece, version } = show(cakes)
    const isChosen = (name: string) =>
      version(name).getAttribute('aria-checked') === 'true'
    await user.click(version('A summary'))
    await user.click(piece(/^What was said before/))
    expect(isChosen('A summary') || isChosen('Whole conversation')).toBe(false)
    await user.click(piece(/^What was said before/))
    expect(isChosen('A summary')).toBe(true)

    await user.click(piece(/^Prices/))
    await user.click(version('Only the cakes'))
    expect(piece(/^Prices \(120/).getAttribute('aria-checked')).toBe('true')
  })

  it('lets the reader read a piece before choosing', async () => {
    const { user, button } = show(cakes)
    await user.click(button('Read: What was said before'))
    const text = within(screen.getByRole('dialog'))
    text.getByText(/^Last week’s 34 messages/)
    text.getByText(/^A summary \(90.tokens\)$/)
    await user.keyboard('{Escape}')
    expect(screen.queryByRole('dialog')).toBeNull()
  })

  it('ties each line to its pieces with a thread', async () => {
    stubLayout()
    const { user, piece, container } = show()
    const threads = () =>
      container.querySelectorAll('svg[aria-hidden] > g > path:first-child')
    await user.click(piece(/^Example/))
    expect(threads()).toHaveLength(3)
    expect(threads()[0]?.getAttribute('class')).toContain('stroke-destructive')
    await user.click(piece(/^What the plumber said/))
    // Two pieces for the first line and one for each of the next three. The last
    // one is made up, and only the parking lot to use comes from the plumber.
    expect(threads()).toHaveLength(5)
    expect(threads()[0]?.getAttribute('d')).toMatch(/^M0 12Q/)
    await user.click(piece(/^If a fact/))
    // The line that says what is missing now has two, dotted and behind.
    expect(threads()).toHaveLength(6)
    expect(threads()[1]?.getAttribute('class')).toContain('dasharray')
    expect(threads()[2]?.getAttribute('class')).not.toContain('dasharray')
  })

  it('shows the result at once when motion is reduced', () => {
    const transitions = () => {
      const { transition, glow } = renderHook(() =>
        usePromptBuilderLab({ spec: notice, locale: 'en' }),
      ).result.current
      return [transition, glow]
    }
    expect(transitions()).toEqual([MOVE_TRANSITION, GLOW_TRANSITION])
    stubLessMotion()
    expect(transitions()).toEqual([STILL_TRANSITION, STILL_TRANSITION])
  })

  it('gives every control a name an agent can use', async () => {
    const agent = createAgent()
    const { lines } = show(cakes, 'es')
    for (const { label, component, ref } of agent.snapshot())
      expect(label, `${component} ${ref}`).toBeTruthy()
    const { ok, error } = await agent.act({
      steps: [
        {
          ref: 'Lo que se habló antes: versión',
          action: 'setValue',
          args: ['Un resumen'],
        },
        {
          ref: 'Herramientas: versión',
          action: 'setValue',
          args: ['Solo la agenda'],
        },
        {
          ref: 'Precios: versión',
          action: 'setValue',
          args: ['Solo las tortas'],
        },
      ],
    })
    expect(ok, error?.message).toBe(true)
    expect(lines()).toHaveLength(2)
  })
})
