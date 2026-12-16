// @vitest-environment jsdom
import {
  act,
  fireEvent,
  render,
  renderHook,
  screen,
} from '@testing-library/react'
import userEvent, { PointerEventsCheckLevel } from '@testing-library/user-event'
import { createAgent } from '@ui-sdk/react/agent'
import { renderToString } from 'react-dom/server'
import {
  afterEach,
  beforeAll,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest'

import { RagPathLab } from '@/components/labs/rag-path-lab'
import { useRagPathLab } from '@/hooks/use-rag-path-lab'
import type { Locale } from '@/lib/i18n/types'
import { LAB_TEXT } from '@/lib/labs/constants'
import {
  MOTIONS,
  RAG_PATH_TEXT,
  REST_MS,
  STILL,
} from '@/lib/labs/rag-path/constants'
import { stubBrowser, stubLessMotion } from '@/lib/testing/browser-stubs'
import { labSample } from '@/lib/testing/lab-sample'

const spec = labSample('rag-path', 'rag-and-vector-stores')

const REACHED = `${LAB_TEXT.goalReached.en}.`

/** A control stays the same element, and looking one up by role is slow. */
const once = <Item,>(find: () => Item) => {
  let found: Item | undefined
  return () => (found ??= find())
}

const show = (locale: Locale = 'en') => {
  const { container } = render(<RagPathLab spec={spec} locale={locale} />)
  return {
    user: userEvent.setup({
      advanceTimers: vi.advanceTimersByTime,
      pointerEventsCheck: PointerEventsCheckLevel.Never,
    }),
    container,
    drawing: () => screen.getByRole('img').getAttribute('aria-label'),
    step: once(() =>
      screen.getByRole<HTMLInputElement>('slider', { name: 'Step' }),
    ),
    count: once(() =>
      screen.getByRole<HTMLInputElement>('slider', {
        name: RAG_PATH_TEXT.count.en,
      }),
    ),
    forward: once(() =>
      screen.getByRole('button', { name: LAB_TEXT.forward.en }),
    ),
    back: once(() => screen.getByRole('button', { name: LAB_TEXT.back.en })),
    radio: (name: string) => screen.getByRole('radio', { name }),
    load: once(() =>
      screen.getByRole('switch', {
        name: 'Load “Assembly minutes, March 2026”',
      }),
    ),
    reading: () =>
      [...container.querySelectorAll('[aria-live]')].at(-1)?.textContent,
  }
}

/** The goal counts a setup once the reader has stayed on it. */
const rest = () => act(() => vi.advanceTimersByTime(REST_MS))

beforeAll(stubBrowser)
// A fake clock, so no test waits for the rest.
beforeEach(() => {
  vi.useFakeTimers({ shouldAdvanceTime: true })
})
afterEach(() => {
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

// Many authors test at once, and these draw the whole lab again and again.
describe('RagPathLab', { timeout: 20_000 }, () => {
  it.each(['es', 'en'] as const)(
    'is complete before scripts run: %s',
    (lang) => {
      const html = renderToString(<RagPathLab spec={spec} locale={lang} />)
      const page = new DOMParser().parseFromString(html, 'text/html')
      for (const key of ['title', 'task', 'goal', 'noAnswer'] as const)
        expect(page.body.textContent).toContain(RAG_PATH_TEXT[key][lang])
      for (const { text } of spec.questions)
        expect(page.body.textContent).toContain(text[lang])
      expect(page.querySelectorAll('svg[viewBox^="0 0 310"]')).toHaveLength(1)
      const wide = page.querySelectorAll('svg[viewBox^="0 0 640"]')
      expect(wide).toHaveLength(1)
      for (const key of ['documents', 'topics', 'similarity'] as const)
        expect(wide[0]?.textContent).toContain(RAG_PATH_TEXT[key][lang])
      expect(html).not.toMatch(/undefined|NaN|\{\w+\}/)
    },
  )

  it('takes the question to its answer one step at a time', async () => {
    const { user, forward, back, step, drawing, reading } = show()
    screen.getByText('No answer yet.')
    expect(back().getAttribute('aria-disabled')).toBe('true')

    for (let at = 1; at <= 4; at += 1) await user.click(forward())
    expect(step().getAttribute('aria-valuetext')).toBe('4 of 5')
    expect(drawing()).toContain('In the prompt, with the question: A.')
    screen.getByText('No answer yet.')

    await user.click(forward())
    screen.getByText('Outdated')
    expect(reading()).toContain('Until 20:00, the same as every day.')
    expect(document.activeElement).toBe(forward())
    expect(forward().getAttribute('aria-disabled')).toBe('true')
  })

  it('answers at once when the search changes', async () => {
    const { user, load, step, radio, reading } = show()
    await user.click(load())
    expect(step().value).toBe('5')
    screen.getByText('Right')
    screen.getByText('Cites B, “Assembly minutes, March 2026”')

    await user.click(radio('1 sentence'))
    screen.getByText('Outdated')
    expect(reading()).toContain('Chunk A1 (0.97) came ahead of B1 (0.93)')
  })

  it('keeps the search while the question changes', async () => {
    const { user, load, radio } = show()
    await user.click(load())
    await user.click(
      radio('Can my 10-year-old daughter swim alone on Sunday at 21:00?'),
    )
    screen.getByText('Incomplete')
    await user.click(radio('Where do I charge my electric bike?'))
    screen.getByText('Not found')
  })

  it('shows the text of what went to the prompt, and of the rest', async () => {
    const { user, load, radio, container } = show()
    const details = container.querySelector('details')
    expect(details?.querySelector('summary')?.textContent).toBe(
      'All the chunks: 3',
    )
    await user.click(load())
    await user.click(radio('1 sentence'))
    expect(details?.querySelector('summary')?.textContent).toBe(
      'Chunks left out of the prompt: 9',
    )
    expect(details?.textContent).toContain(
      spec.documents[1]?.sentences[0]?.text.en,
    )
  })

  it('underlines what the answer uses in the text of the chunks', async () => {
    const { user, load, container } = show()
    const marked = () =>
      [...container.querySelectorAll('mark')].map((mark) => mark.textContent)
    expect(marked()).toEqual([])
    expect(screen.queryByText(RAG_PATH_TEXT.underlined.en)).toBeNull()

    await user.click(load())
    expect(marked()).toEqual([spec.documents[1]?.sentences[0]?.text.en])
    screen.getByText(RAG_PATH_TEXT.underlined.en)
  })

  it('reaches the goal by keyboard, and keeps it', async () => {
    const { user, load, radio, count } = show()
    load().focus()
    await user.keyboard(' ')
    rest()
    screen.getByText(/You already got the right answer/)

    radio('Whole document').focus()
    await user.keyboard('{ArrowLeft}{ArrowLeft}')
    expect(radio('1 sentence').getAttribute('aria-checked')).toBe('true')
    count().focus()
    await user.keyboard('{ArrowRight}')
    rest()
    const met = screen.getByText(REACHED)
    expect(met.closest('[aria-live=polite]')?.textContent).toContain(
      'Sentences in the prompt: 2, the fewest',
    )

    await user.keyboard('{End}')
    rest()
    screen.getByText(REACHED)
  })

  it('does not count a setup the reader only passes over', async () => {
    const { user, load, radio, count } = show()
    await user.click(load())
    await user.click(radio('1 sentence'))
    fireEvent.change(count(), { target: { value: '4' } })
    rest()
    // Over 2, which meets the goal, on the way to 1. In one go: the clock also
    // moves with real time, and a slow machine would rest on 2.
    for (const value of ['3', '2', '1'])
      fireEvent.change(count(), { target: { value } })
    rest()
    expect(count().value).toBe('1')
    expect(screen.queryByText(REACHED)).toBeNull()
  })

  it('starts the wait again with each change', () => {
    // Without real time, so a slow machine rests nowhere.
    vi.useFakeTimers()
    const { load, radio, count } = show()
    fireEvent.click(load())
    fireEvent.click(radio('1 sentence'))
    for (const value of ['4', '2', '1']) {
      fireEvent.change(count(), { target: { value } })
      act(() => vi.advanceTimersByTime(REST_MS - 100))
    }
    expect(screen.queryByText(REACHED)).toBeNull()
  })

  it('starts over', async () => {
    const { user, load, step, count, radio } = show()
    const restart = screen.getByRole('button', { name: LAB_TEXT.restart.en })
    expect(restart.getAttribute('aria-disabled')).toBe('true')
    await user.click(load())
    await user.click(radio('1 sentence'))
    fireEvent.change(count(), { target: { value: '2' } })
    rest()
    screen.getByText(REACHED)

    await user.click(restart)
    expect(step().value).toBe('0')
    expect(load().getAttribute('aria-checked')).toBe('false')
    expect(radio('Whole document').getAttribute('aria-checked')).toBe('true')
    screen.getByText(`${LAB_TEXT.goal.en}.`)
  })

  it('moves the chunks at once when motion is reduced', () => {
    const motions = () =>
      renderHook(() => useRagPathLab({ spec, locale: 'en' })).result.current
        .motions
    expect(motions()).toEqual(MOTIONS)
    stubLessMotion()
    expect(motions()).toEqual(STILL)
  })

  it('gives every control a name an agent can use', async () => {
    const agent = createAgent()
    const { step } = show()
    for (const { label, component, ref } of agent.snapshot())
      expect(label, `${component} ${ref}`).toBeTruthy()

    const { ok, error } = await agent.act({
      steps: [
        {
          ref: 'Question',
          action: 'setValue',
          args: ['hall'],
        },
        { ref: 'Cut into', action: 'setValue', args: ['1'] },
        { ref: RAG_PATH_TEXT.count.en, action: 'setValue', args: [2] },
      ],
    })
    expect(ok, error?.message).toBe(true)
    expect(step().value).toBe('5')
    screen.getByText('Ten days ahead.', { selector: 'p' })
  })
})
