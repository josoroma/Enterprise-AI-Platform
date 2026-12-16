// @vitest-environment jsdom
import { act, fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createAgent } from '@ui-sdk/react/agent'
import { renderToString } from 'react-dom/server'
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'

import { DiffusionStepsLab } from '@/components/labs/diffusion-steps-lab'
import type { Locale } from '@/lib/i18n/types'
import { LAB_TEXT } from '@/lib/labs/constants'
import {
  DIFFUSION_STEPS_TEXT,
  MAX_STEPS,
  SIDE,
  STEP_MS,
} from '@/lib/labs/diffusion-steps/constants'
import { stubBrowser, stubLessMotion } from '@/lib/testing/browser-stubs'
import { labSample } from '@/lib/testing/lab-sample'

const spec = labSample('diffusion-steps', 'foundation-models')

const show = (locale: Locale = 'en') => {
  const { container } = render(
    <DiffusionStepsLab spec={spec} locale={locale} />,
  )
  const pictures = (at: 0 | 1) =>
    [...(screen.getAllByRole('img')[at]?.querySelectorAll('svg') ?? [])].map(
      (svg) => svg.innerHTML,
    )
  return {
    user: userEvent.setup(),
    lab: container,
    slider: () => screen.getByRole<HTMLInputElement>('slider'),
    press: (name: string) => screen.getByRole('button', { name }),
    choose: (name: string) => screen.getByRole('radio', { name }),
    says: (at: 0 | 1) =>
      screen.getAllByRole('img')[at]?.getAttribute('aria-label'),
    /** The picture on top, then the strip. */
    process: () => pictures(0),
    gallery: () => pictures(1),
  }
}

beforeAll(stubBrowser)
afterEach(() => {
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

describe('DiffusionStepsLab', () => {
  it.each(['es', 'en'] as const)(
    'is complete before scripts run: %s',
    (locale) => {
      const html = renderToString(
        <DiffusionStepsLab spec={spec} locale={locale} />,
      )
      const page = new DOMParser().parseFromString(html, 'text/html')
      const text = page.body.textContent
      for (const key of ['title', 'task', 'noise', 'remove', 'goal'] as const)
        expect(text).toContain(DIFFUSION_STEPS_TEXT[key][locale])
      for (const prompt of Object.values(spec.prompts))
        expect(text).toContain(prompt[locale])
      expect(page.querySelector('[role=img] svg path')).not.toBeNull()
      expect(html).not.toMatch(/undefined|NaN|\{\w+\}/)
    },
  )

  it('takes the noise away with the buttons and the keyboard', async () => {
    const { user, slider, press, process, says } = show()
    const noise = process()[0]
    screen.getByText(/^This is pure noise\./)
    expect(says(0)).toBe('Random gray squares: noise A, with no shape in it.')

    await user.click(press('Next step'))
    expect(slider().getAttribute('aria-valuetext')).toBe('1 of 30')
    expect(process()[0]).not.toBe(noise)
    screen.getByText(/^Step 1: 85% of the noise is left\./)

    slider().focus()
    await user.keyboard('{End}')
    screen.getByText(/^Step 30: 0\.8% of the noise is left\./)
    expect(says(0)).toMatch(/^Step 30 of 30: a steam train .* heading right/)

    await user.keyboard('{Home}')
    expect(process()[0]).toBe(noise)
  })

  it('fills the strip as the steps go by', () => {
    const { slider, process } = show()
    const filled = () => process().slice(1).filter(Boolean).length
    expect(process()).toHaveLength(6)
    expect(filled()).toBe(1)
    for (const [step, count] of [
      [4, 1],
      [5, 2],
      [12, 3],
      [15, 4],
      [MAX_STEPS, 5],
      [9, 2],
    ] as const) {
      fireEvent.change(slider(), { target: { value: String(step) } })
      expect(filled(), `step ${step}`).toBe(count)
    }
  })

  it('reaches the goal with two noises of one prompt', async () => {
    const { user, slider, choose, gallery, says } = show()
    const end = async () => {
      slider().focus()
      await user.keyboard('{End}')
    }
    expect(gallery().filter(Boolean)).toHaveLength(0)
    await end()
    expect(gallery().map(Boolean)).toEqual([
      true,
      false,
      false,
      false,
      false,
      false,
    ])
    screen.getByText(`${LAB_TEXT.goal.en}.`)

    await user.click(choose('A station at night'))
    expect(slider().value).toBe('0')
    await end()
    screen.getByText(/The same noise gave another picture/)
    screen.getByText(`${LAB_TEXT.goal.en}.`)

    await user.click(choose('C'))
    expect(slider().value).toBe('0')
    screen.getByText(/noise C is the same for both prompts/)
    await end()
    screen.getByText(/this one started from another noise\./)
    const goal = screen
      .getByText(`${LAB_TEXT.goalReached.en}.`)
      .closest('[aria-live=polite]')
    expect(goal?.textContent).toContain(
      'Compare the two pictures of “A station at night”: one started from noise A and the other from noise C.',
    )
    expect(says(1)).toMatch(/^Finished pictures: 3\./)
    const copies = gallery().filter(Boolean)
    expect(new Set(copies).size).toBe(3)

    await user.keyboard('{Home}')
    screen.getByText(`${LAB_TEXT.goalReached.en}.`)
  })

  it('shows the same noise for both prompts', async () => {
    const { user, choose, process } = show()
    const noise = process()[0]
    await user.click(choose('A station at night'))
    expect(process()[0]).toBe(noise)
    await user.click(choose('B'))
    expect(process()[0]).not.toBe(noise)
  })

  it('plays in three seconds, stops when asked and goes back', () => {
    vi.useFakeTimers()
    const { slider, press } = show()
    const wait = (ms: number) => act(() => vi.advanceTimersByTime(ms))
    press('Remove noise').focus()
    fireEvent.click(press('Remove noise'))
    screen.getByText(
      'Here, each step takes away 15% of the noise that is left.',
    )
    wait(STEP_MS * 10)
    expect(slider().value).toBe('10')

    fireEvent.click(press('Stop'))
    wait(1000)
    expect(slider().value).toBe('10')

    fireEvent.click(press('Remove noise'))
    wait(STEP_MS * 20)
    expect(slider().value).toBe(String(MAX_STEPS))
    expect(document.activeElement).toBe(press('Back to the noise'))
    expect(MAX_STEPS * STEP_MS).toBe(3000)

    fireEvent.click(press('Back to the noise'))
    wait(1000)
    expect(slider().value).toBe('0')
    press('Remove noise')
  })

  it('lets the reader take over while it plays', () => {
    vi.useFakeTimers()
    const { slider, press, choose } = show()
    const wait = (ms: number) => act(() => vi.advanceTimersByTime(ms))
    fireEvent.click(press('Remove noise'))
    wait(STEP_MS * 4)
    fireEvent.click(press('Previous step'))
    wait(1000)
    expect(slider().value).toBe('3')

    fireEvent.click(press('Remove noise'))
    wait(STEP_MS * 4)
    fireEvent.click(choose('B'))
    wait(1000)
    expect(slider().value).toBe('0')
  })

  it('goes straight to the picture when motion is reduced', async () => {
    stubLessMotion()
    const { user, slider, press, process } = show('es')
    await user.click(press('Quitar ruido'))
    expect(slider().value).toBe(String(MAX_STEPS))
    expect(process().filter(Boolean)).toHaveLength(6)
  })

  it('draws every picture whole, with its own light and dark', async () => {
    const { user, press, lab } = show()
    stubLessMotion()
    await user.click(press('Next step'))
    const drawings = lab.querySelectorAll('[role=img] svg')
    expect(drawings).toHaveLength(12)
    for (const drawing of drawings) {
      expect(drawing.getAttribute('viewBox')).toBe(`0 0 ${SIDE} ${SIDE}`)
      expect(drawing.getAttribute('data-color-scheme')).toBe('light')
    }
  })

  it('gives every control a name an agent can use', async () => {
    const agent = createAgent()
    const { slider, choose } = show()
    for (const { label, component, ref } of agent.snapshot())
      expect(label, `${component} ${ref}`).toBeTruthy()
    const { ok, error } = await agent.act({
      steps: [
        { ref: 'Starting noise', action: 'setValue', args: ['C'] },
        { ref: 'Step', action: 'setValue', args: [15] },
      ],
    })
    expect(ok, error?.message).toBe(true)
    expect(slider().value).toBe('15')
    expect(choose('C').getAttribute('aria-checked')).toBe('true')
  })
})
