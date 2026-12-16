// @vitest-environment jsdom
import { act, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createAgent } from '@ui-sdk/react/agent'
import { renderToString } from 'react-dom/server'
import { beforeAll, describe, expect, it } from 'vitest'

import { ValueCalculatorLab } from '@/components/labs/value-calculator-lab'
import { LOCALES } from '@/lib/i18n/constants'
import type { Locale } from '@/lib/i18n/types'
import { fillText } from '@/lib/i18n/utils'
import { LAB_TEXT } from '@/lib/labs/constants'
import { VALUE_CALCULATOR_TEXT as TEXT } from '@/lib/labs/value-calculator/constants'
import { stubBrowser } from '@/lib/testing/browser-stubs'
import { labSample } from '@/lib/testing/lab-sample'

const spec = labSample('value-calculator', 'genai-for-business')

beforeAll(stubBrowser)

const open = (locale: Locale = 'en') => {
  const { container } = render(
    <ValueCalculatorLab spec={spec} locale={locale} />,
  )
  const user = userEvent.setup()
  const sliders = screen.getAllByRole<HTMLInputElement>('slider')
  return {
    user,
    container,
    sliders,
    press: async (slider: number, key: string, times = 1) => {
      act(() => sliders[slider]?.focus())
      await user.keyboard(`{${key}>${times}/}`)
    },
    /** The numbers of a row, from the first option to the last. */
    row: (name: string) =>
      within(screen.getByRole('row', { name: new RegExp(`^${name}`) }))
        .getAllByRole('cell')
        .map((cell) => cell.textContent),
    answer: () => screen.getByRole('button', { name: LAB_TEXT.guess[locale] }),
    reset: () => screen.getByRole('button', { name: TEXT.reset[locale] }),
    picture: () => screen.getByRole('img').getAttribute('aria-label'),
    reading: () =>
      screen.getByText(LAB_TEXT.reading[locale]).nextElementSibling
        ?.textContent,
    goalMet: () => screen.queryByText(`${LAB_TEXT.goalReached[locale]}.`),
    /** The part of the person in the last option, in the phone drawing. */
    tower: () =>
      [...container.querySelectorAll('[role=img] svg:first-child rect')]
        .filter((rect) => rect.classList.contains('fill-signal'))
        .at(-1),
  }
}

describe.each(LOCALES)('ValueCalculatorLab in %s', (locale) => {
  it('is complete before any script runs', () => {
    const html = renderToString(
      <ValueCalculatorLab spec={spec} locale={locale} />,
    )
    const page = new DOMParser().parseFromString(html, 'text/html').body
    for (const { name } of spec.options)
      expect(page.textContent).toContain(name[locale])
    for (const total of ['3,600', '1,852', '1,180'])
      expect(page.textContent).toContain(total)
    expect(page.querySelectorAll('[role=img] svg')).toHaveLength(2)
    expect(html).not.toMatch(/undefined|NaN|\{\w+\}/)
  })

  it('changes the drawing, the table and the reading with each slider', async () => {
    const { press, row, reading, picture, tower, sliders } = open(locale)
    const total = TEXT.total[locale]
    expect(sliders).toHaveLength(4)
    const width = Number(tower()?.getAttribute('width'))

    await press(0, 'PageDown')
    expect(row(total)).toEqual(['3,600', '1,852', '1,540'])
    expect(Number(tower()?.getAttribute('width'))).toBeCloseTo(width * 1.5)
    expect(picture()).toContain('70%')
    expect(reading()).toContain('1,540')

    await press(0, 'PageUp')
    await press(1, 'ArrowRight', 5)
    expect(row(total)).toEqual(['3,600', '1,852', '1,240'])
    expect(row(TEXT.attempts[locale])).toEqual(['0', '12', '120'])
    expect(Number(tower()?.getAttribute('width'))).toBeCloseTo(width)

    await press(2, 'ArrowRight', 4)
    expect(row(total)[0]).toBe('4,800')
    await press(3, 'End')
    expect(row(total)[0]).toBe('12,000')
  })

  it('meets the challenge only with the first share that wins', async () => {
    const { user, press, answer, reading, goalMet, sliders } = open(locale)
    expect(goalMet()).toBeNull()
    await user.click(answer())
    expect(goalMet()).toBeNull()
    expect(reading()).toContain('79%')
    const option = spec.options[2]?.name[locale] ?? ''
    const lower = fillText(TEXT.goalLower[locale], { option, share: '80%' })
    screen.getByText(lower)

    await press(0, 'PageDown', 2)
    await press(0, 'ArrowRight', 2)
    expect(sliders[0]?.value).toBe('62')
    // Passing over the answer is not giving it.
    expect(goalMet()).toBeNull()
    expect(reading()).not.toContain('79%')
    expect(screen.queryByText(lower)).toBeNull()

    await user.click(answer())
    const text = goalMet()?.parentElement?.textContent
    expect(text).toContain('62%')
    expect(text).toContain(spec.finding[locale])
    expect(answer().getAttribute('aria-disabled')).toBe('true')
    expect(document.activeElement).toBe(answer())
  })

  it('goes back to the first values and keeps the challenge met', async () => {
    const { user, press, answer, reset, row, goalMet, sliders } = open(locale)
    expect(reset().getAttribute('aria-disabled')).toBe('true')
    await press(0, 'PageDown', 2)
    await press(0, 'ArrowRight', 2)
    await user.click(answer())
    await press(3, 'Home')
    await user.click(reset())
    expect(sliders.map(({ value }) => value)).toEqual([
      '80',
      '5',
      '300',
      '1200',
    ])
    expect(row(TEXT.total[locale])).toEqual(['3,600', '1,852', '1,180'])
    expect(goalMet()).not.toBeNull()
    expect(document.activeElement).toBe(reset())
  })

  it('says when the option can never win', async () => {
    const { user, press, answer, reading } = open(locale)
    await press(1, 'End')
    await press(2, 'Home')
    await press(3, 'Home')
    const never = fillText(TEXT.goalNever[locale], {
      option: spec.options[2]?.name[locale] ?? '',
    })
    screen.getByText(never)
    await user.click(answer())
    expect(reading()).toBe(never)
  })
})

describe('ValueCalculatorLab', () => {
  it('moves the mark of the cheapest to its option', async () => {
    const { press, container } = open()
    const at = () =>
      container
        .querySelector<HTMLElement>('[style*="--at"]')
        ?.style.getPropertyValue('--at')
    expect(at()).toBe('2')
    await press(0, 'PageDown', 2)
    expect(at()).toBe('1')
    await press(0, 'ArrowRight', 2)
    expect(at()).toBe('2')
    await press(0, 'ArrowLeft')
    expect(at()).toBe('1')
  })

  it('gives every control a name an agent can use', async () => {
    const agent = createAgent()
    const { row } = open()
    for (const { label, component, ref } of agent.snapshot())
      expect(label, `${component} ${ref}`).toBeTruthy()
    const { ok, error } = await agent.act({
      steps: [
        { ref: 'Model B solves', action: 'setValue', args: [62] },
        { ref: 'Questions a month', action: 'setValue', args: [2000] },
      ],
    })
    expect(ok, error?.message).toBe(true)
    expect(row(TEXT.total.en)).toEqual(['6,000', '2,820', '2,780'])
  })
})
