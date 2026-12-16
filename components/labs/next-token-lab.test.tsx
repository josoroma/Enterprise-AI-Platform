// @vitest-environment jsdom
import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createAgent } from '@ui-sdk/react/agent'
import { renderToString } from 'react-dom/server'
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'

import { NextTokenLab } from '@/components/labs/next-token-lab'
import { LOCALES } from '@/lib/i18n/constants'
import type { Locale } from '@/lib/i18n/types'
import { LAB_TEXT } from '@/lib/labs/constants'
import { NEXT_TOKEN_TEXT, REST_MS } from '@/lib/labs/next-token/constants'
import type { NextTokenSpec } from '@/lib/labs/schema'
import { stubBrowser, stubLessMotion } from '@/lib/testing/browser-stubs'
import { labSample } from '@/lib/testing/lab-sample'

const repeat = labSample('next-token', 'strengths-and-limits')
const odds = labSample('next-token', 'inference-parameters', 'temperature')
const length = labSample('next-token', 'inference-parameters', 'length')

const show = (spec: NextTokenSpec, locale: Locale = 'en') => {
  const { container } = render(<NextTokenLab spec={spec} locale={locale} />)
  const user = userEvent.setup(
    vi.isFakeTimers() ? { advanceTimers: vi.advanceTimersByTime } : {},
  )
  const drawings = () => screen.getAllByRole('img')
  const slider = (name: keyof typeof NEXT_TOKEN_TEXT & string) =>
    screen.getByRole<HTMLInputElement>('slider', {
      name: (NEXT_TOKEN_TEXT[name] as Record<Locale, string>)[locale],
    })
  return {
    user,
    slider,
    drawing: (index = 0) => drawings()[index]?.getAttribute('aria-label') ?? '',
    balls: () =>
      drawings()[0]
        ?.querySelector('svg')
        ?.querySelectorAll('g > circle:first-child').length,
    text: () => container.textContent ?? '',
    once: () =>
      screen.getByRole('button', { name: NEXT_TOKEN_TEXT.once[locale] }),
    batch: () =>
      screen.getByRole('button', { name: NEXT_TOKEN_TEXT.batch[locale] }),
    answer: () => screen.getByRole('button', { name: LAB_TEXT.guess[locale] }),
    isSolved: () =>
      screen.queryByText(`${LAB_TEXT.goalReached[locale]}.`) !== null,
    reading: () =>
      [...container.querySelectorAll('[aria-live=polite]')].at(-1)
        ?.textContent ?? '',
    press: async (
      name: keyof typeof NEXT_TOKEN_TEXT & string,
      keys: string,
    ) => {
      act(() => slider(name).focus())
      await user.keyboard(keys)
    },
    rest: () => act(() => vi.advanceTimersByTime(REST_MS)),
  }
}

beforeAll(stubBrowser)
afterEach(() => {
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

// First, because the bridge waits on timers that the tests below replace.
it('lets an agent find and use every control', async () => {
  const agent = createAgent()
  const lab = show(odds)
  for (const { label, component, ref } of agent.snapshot())
    expect(label, `${component} ${ref}`).toBeTruthy()
  const { ok, error } = await agent.act({
    steps: [
      {
        ref: 'What the model is asked for',
        action: 'setValue',
        args: ['Type of a message'],
      },
      { ref: 'Ask 20 times', action: 'press' },
      { ref: 'Top K', action: 'setValue', args: [1] },
    ],
  })
  expect(ok, error?.message).toBe(true)
  expect(lab.drawing()).toContain('“question”, 100%, answers: 20 of 20')
})

describe.each(LOCALES)('NextTokenLab in %s', (locale) => {
  it.each([repeat, odds, length])(
    'is complete before scripts run ($mode)',
    (spec) => {
      const html = renderToString(<NextTokenLab spec={spec} locale={locale} />)
      const page = new DOMParser().parseFromString(html, 'text/html')
      expect(page.body.textContent).toContain(
        NEXT_TOKEN_TEXT.simulated[spec.mode][locale],
      )
      const [text] = spec.texts
      expect(page.body.textContent).toContain(text?.prompt[locale])
      expect(page.querySelector('svg')?.textContent).not.toBeNull()
      expect(html).not.toMatch(/undefined|NaN|\\{\\w+\\}/)
    },
  )

  it('goes from the start to the goal with the dials', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true })
    const lab = show(odds, locale)
    await lab.user.click(lab.batch())
    lab.rest()
    expect(lab.isSolved()).toBe(false)
    await lab.press('temperature', '{End}')
    lab.rest()
    await lab.user.click(
      screen.getByRole('radio', { name: odds.texts[1]?.label[locale] }),
    )
    await lab.user.click(lab.batch())
    lab.rest()
    expect(lab.isSolved()).toBe(false)
    await lab.press('temperature', '{Home}{ArrowRight}{ArrowRight}')
    expect(lab.isSolved()).toBe(false)
    lab.rest()
    expect(lab.isSolved()).toBe(true)
    // It stays met.
    await lab.press('temperature', '{End}')
    lab.rest()
    expect(lab.isSolved()).toBe(true)
  })

  it('goes from the start to the goal with the limit', async () => {
    const lab = show(length, locale)
    await lab.user.click(lab.answer())
    expect(lab.isSolved()).toBe(false)
    const right = locale === 'es' ? 20 : 21
    const presses = right - Number(lab.slider('limit').value)
    await lab.press('limit', `{ArrowRight>${presses}/}`)
    expect(lab.slider('limit').value).toBe(String(right))
    // Passing over the answer is not giving it.
    expect(lab.isSolved()).toBe(false)
    await lab.user.click(lab.answer())
    expect(lab.isSolved()).toBe(true)
    expect(document.activeElement).toBe(lab.answer())
    expect(lab.answer().getAttribute('aria-disabled')).toBe('true')
    await lab.press('limit', '{Home}')
    expect(lab.isSolved()).toBe(true)
  })
})

it('asks the same thing again and gets another ending', async () => {
  const lab = show(repeat)
  expect(lab.text()).toContain('no answer yet')
  expect(lab.balls()).toBe(0)
  for (let turn = 0; turn < 10; turn += 1) await lab.user.click(lab.once())
  expect(lab.balls()).toBe(10)
  expect(lab.drawing()).toContain('“in the morning”, 48%, answers: 7 of 10')
  expect(lab.drawing()).toContain('“at sunset”, 8%, answers: 0 of 10')
  expect(lab.reading()).toContain('in 3 different ways')
  expect(screen.queryByRole('slider')).toBeNull()
  expect(screen.queryByText(`${LAB_TEXT.goal.en}.`)).toBeNull()
})

it('changes the bars and the answers as soon as a dial moves', async () => {
  const lab = show(odds)
  await lab.user.click(lab.batch())
  expect(lab.balls()).toBe(20)
  expect(lab.drawing()).toContain('“honey”, 67%, answers: 13 of 20')
  await lab.press('temperature', '{End}')
  expect(lab.drawing()).toContain('“honey”, 41%, answers: 9 of 20')
  await lab.press('temperature', '{Home}')
  expect(lab.drawing()).toContain('“honey”, 100%, answers: 20 of 20')
  expect(lab.drawing()).toContain('“lemon”, can’t come out; “rosemary”')
  await lab.press('temperature', '{ArrowRight>4/}')
  expect(lab.drawing()).toContain('“honey”, 67%, answers: 13 of 20')
  expect(lab.slider('temperature').getAttribute('aria-valuetext')).toBe('0.4')
})

it('does not meet the challenge while a dial only passes by', async () => {
  vi.useFakeTimers({ shouldAdvanceTime: true })
  const lab = show(odds)
  await lab.user.click(lab.batch())
  await lab.press('temperature', '{End}')
  await lab.press('temperature', '{Home}')
  lab.rest()
  expect(lab.text()).not.toContain('Done:')
})

it('counts what is there when the reader leaves a text at once', async () => {
  const lab = show(odds)
  await lab.user.click(lab.batch())
  await lab.press('temperature', '{End}')
  await lab.user.click(screen.getByRole('radio', { name: 'Type of a message' }))
  expect(lab.text()).toContain('Done: at least four different words')
})

it('shows every answer under the same limit', async () => {
  const lab = show(length)
  await lab.press('limit', '{Home}{ArrowRight>3/}')
  expect(lab.drawing(0)).toMatch(/^The answer gets this far: “Keep it in a”/)
  expect(lab.drawing(1)).toMatch(/^The answer gets this far: “Keep it dry,”/)
  await lab.press('limit', '{End}')
  expect(lab.drawing(0)).toMatch(/tokens left over: 8$/)
  expect(lab.drawing(1)).toMatch(/tokens left over: 18$/)
})

it('puts the balls in their place at once when motion is reduced', async () => {
  vi.useFakeTimers({ shouldAdvanceTime: true })
  stubLessMotion()
  const lab = show(odds)
  await lab.user.click(lab.batch())
  const places = () =>
    [...document.querySelectorAll('svg g[style]')].map((ball) =>
      ball.getAttribute('style'),
    )
  const first = places()
  expect(first.length).toBeGreaterThan(0)
  act(() => vi.advanceTimersByTime(800))
  expect(places()).toEqual(first)
})
