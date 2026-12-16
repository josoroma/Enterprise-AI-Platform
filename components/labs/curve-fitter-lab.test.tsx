// @vitest-environment jsdom
import { act, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createAgent } from '@ui-sdk/react/agent'
import { renderToString } from 'react-dom/server'
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'

import { CurveFitterLab } from '@/components/labs/curve-fitter-lab'
import { LOCALES } from '@/lib/i18n/constants'
import type { Locale } from '@/lib/i18n/types'
import { LAB_TEXT } from '@/lib/labs/constants'
import { CURVE_FITTER_TEXT } from '@/lib/labs/curve-fitter/constants'
import { stubBrowser, stubLessMotion } from '@/lib/testing/browser-stubs'
import { labSample } from '@/lib/testing/lab-sample'

const spec = labSample('curve-fitter', 'training-inference-and-fit')

const REVEAL = {
  es: 'Mostrar los días que no vio',
  en: 'Show the days it has not seen',
}

const show = (locale: Locale = 'en') => {
  const { container } = render(<CurveFitterLab spec={spec} locale={locale} />)
  const user = userEvent.setup()
  const [plot, errors] = screen.getAllByRole('img')
  if (!plot || !errors) throw new Error('A drawing is missing')
  const slider = screen.getByRole('slider', {
    name: CURVE_FITTER_TEXT.complexity[locale],
  })
  const narrow = plot.querySelector('svg')
  return {
    user,
    slider,
    plot: () => plot.getAttribute('aria-label') ?? '',
    errors: () => errors.getAttribute('aria-label') ?? '',
    curve: () => narrow?.querySelector('path')?.getAttribute('d'),
    dots: () => narrow?.querySelectorAll('circle').length,
    value: (name: string) =>
      screen.getByText(name).closest('dt')?.nextElementSibling?.textContent,
    reveal: () => screen.getByRole('button', { name: REVEAL[locale] }),
    answer: () =>
      screen.queryByRole('button', { name: LAB_TEXT.guess[locale] }),
    isSolved: () =>
      screen.queryByText(`${LAB_TEXT.goalReached[locale]}.`) !== null,
    reading: () =>
      container.querySelector('section > div p[aria-live]:last-child')
        ?.textContent ?? '',
    press: async (keys: string) => {
      act(() => slider.focus())
      await user.keyboard(keys)
    },
  }
}

beforeAll(stubBrowser)
afterEach(() => vi.unstubAllGlobals())

describe.each(LOCALES)('CurveFitterLab in %s', (locale) => {
  it('is complete before scripts run', () => {
    const html = renderToString(<CurveFitterLab spec={spec} locale={locale} />)
    const page = new DOMParser().parseFromString(html, 'text/html')
    expect(page.body.textContent).toContain('32.3')
    expect(page.body.textContent).not.toContain('38.8')
    expect(page.querySelectorAll('path[d^="M0 "]')).toHaveLength(2)
    expect(html).not.toMatch(/NaN|undefined/)
  })

  it('goes from the start to the goal', async () => {
    const lab = show(locale)
    expect(lab.answer()).toBeNull()
    await lab.press('{ArrowRight}{ArrowRight}{ArrowRight}')
    expect(lab.reading()).toContain('11.5')
    await lab.user.click(lab.reveal())
    expect(lab.reading()).toContain('15.8')

    const answer = lab.answer()
    if (!answer) throw new Error('There is no way to answer')
    await lab.user.click(answer)
    expect(lab.isSolved()).toBe(false)
    expect(lab.reading()).toBe(
      CURVE_FITTER_TEXT.wrongTried[locale]
        .replace('{fresh}', '15.8')
        .replace('{unit}', spec.unit[locale])
        .replace('{things}', spec.things[locale]),
    )

    await lab.press('{ArrowLeft}')
    expect(lab.isSolved()).toBe(false)
    await lab.user.click(answer)
    expect(lab.isSolved()).toBe(true)
    expect(answer.getAttribute('aria-disabled')).toBe('true')

    // It stays met, and the chart now has all nine.
    await lab.press('{End}')
    expect(lab.isSolved()).toBe(true)
    expect(lab.errors()).toContain('30.7')
    expect(lab.reading()).toContain('65.7')
  })
})

it('bends the curve as soon as the slider moves', async () => {
  const lab = show()
  expect(lab.slider.getAttribute('aria-valuetext')).toBe('1: straight line')
  expect(lab.plot()).toContain('1: straight line')
  const line = lab.curve()
  await lab.press('{ArrowRight}')
  expect(lab.plot()).toContain('2: up to 1 bend')
  expect(lab.value('known days')).toBe('31.5')
  await waitFor(() => expect(lab.curve()).not.toBe(line))
})

it('keeps the new days hidden until the reader asks, and then shown', async () => {
  const lab = show()
  expect(lab.dots()).toBe(10)
  expect(lab.value('new days')).toContain('not shown yet')
  await lab.user.click(lab.reveal())
  expect(lab.dots()).toBe(20)
  expect(lab.value('new days')).toBe('38.8')
  expect(lab.plot()).toContain('10 new ones')
  expect(lab.reveal().getAttribute('aria-disabled')).toBe('true')
  expect(document.activeElement).toBe(lab.reveal())
})

it('does not take passing over the answer as one', async () => {
  const lab = show()
  await lab.user.click(lab.reveal())
  await lab.press('{End}')
  await lab.press('{Home}{ArrowRight}{ArrowRight}')
  expect(lab.slider.getAttribute('aria-valuetext')).toBe('3: up to 2 bends')
  expect(lab.isSolved()).toBe(false)
})

it('puts the slider under the chart it is the axis of', () => {
  const { slider } = show()
  const [plot, errors] = screen.getAllByRole('img')
  for (const [before, after] of [
    [plot, errors],
    [errors, slider],
  ])
    expect(before?.compareDocumentPosition(after as Node)).toBe(
      Node.DOCUMENT_POSITION_FOLLOWING,
    )
})

it('shows the final curve at once when motion is reduced', async () => {
  stubLessMotion()
  const lab = show()
  const line = lab.curve()
  await lab.press('{End}')
  await waitFor(() => expect(lab.curve()).not.toBe(line))
  const bent = lab.curve()
  await new Promise((resolve) => setTimeout(resolve, 60))
  expect(lab.curve()).toBe(bent)
})

it('lets an agent find and use every control', async () => {
  const agent = createAgent()
  const lab = show()
  const result = await agent.act({
    steps: [
      { ref: REVEAL.en, action: 'press' },
      {
        ref: CURVE_FITTER_TEXT.complexity.en,
        action: 'setValue',
        args: [3],
      },
    ],
  })
  expect(result.ok, result.error?.message).toBe(true)
  const answered = await agent.act({
    steps: [{ ref: LAB_TEXT.guess.en, action: 'press' }],
  })
  expect(answered.ok, answered.error?.message).toBe(true)
  expect(lab.isSolved()).toBe(true)
})
