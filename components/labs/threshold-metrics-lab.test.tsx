// @vitest-environment jsdom
import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createAgent } from '@ui-sdk/react/agent'
import { renderToString } from 'react-dom/server'
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'

import { ThresholdMetricsLab } from '@/components/labs/threshold-metrics-lab'
import { LOCALES } from '@/lib/i18n/constants'
import type { Locale } from '@/lib/i18n/types'
import { LAB_TEXT } from '@/lib/labs/constants'
import {
  BOXES,
  FRAMES,
  THRESHOLD_METRICS_TEXT as TEXT,
} from '@/lib/labs/threshold-metrics/constants'
import { drawLine, planSeason } from '@/lib/labs/threshold-metrics/utils'
import { stubBrowser, stubLessMotion } from '@/lib/testing/browser-stubs'
import { labSample } from '@/lib/testing/lab-sample'

const spec = labSample('threshold-metrics', 'model-metrics')

beforeAll(stubBrowser)
afterEach(() => vi.unstubAllGlobals())

const open = (locale: Locale = 'en') => {
  const { container } = render(
    <ThresholdMetricsLab spec={spec} locale={locale} />,
  )
  return {
    user: userEvent.setup(),
    container,
    slider: () => screen.getByRole('slider', { name: TEXT.threshold[locale] }),
    line: () => screen.getByRole('slider', { name: TEXT.line[locale] }),
    paper: () => screen.getByRole('switch', { name: spec.words.paper[locale] }),
    answer: () => screen.getByRole('button', { name: LAB_TEXT.guess[locale] }),
    picture: () => screen.getByRole('img').getAttribute('aria-label'),
    reading: () =>
      screen.getByText(LAB_TEXT.reading[locale]).nextElementSibling
        ?.textContent,
    metric: (id: 'accuracy' | 'precision' | 'recall' | 'f1') =>
      screen.getByText(TEXT[id][locale], { selector: 'dt' }).parentElement
        ?.textContent,
    goalMet: () => screen.queryByText(`${LAB_TEXT.goalReached[locale]}.`),
  }
}

/** The counts in one of the two drawings, in the order of `BOXES`. */
const counts = (container: HTMLElement, layout = 0): string[] =>
  [
    ...(container
      .querySelectorAll('[role=img] svg')
      [layout]?.querySelectorAll('text.font-mono') ?? []),
  ].map((text) => text.textContent ?? '')

const key = async (name: string) => {
  const user = userEvent.setup()
  await user.keyboard(`{${name}}`)
}

describe.each(LOCALES)('ThresholdMetricsLab in %s', (locale) => {
  it('is complete before any script runs', () => {
    const html = renderToString(
      <ThresholdMetricsLab spec={spec} locale={locale} />,
    )
    const page = new DOMParser().parseFromString(html, 'text/html').body
    for (const { id } of BOXES)
      expect(page.textContent).toContain(TEXT[id][locale])
    expect(page.textContent).toContain(TEXT.goal[locale])
    expect(counts(page)).toEqual(['4', '6', '184', '6'])
    expect(counts(page, 1)).toEqual(['4', '6', '184', '6'])
    // The line is in its place, not on its way there.
    const { path } = drawLine(planSeason(FRAMES.narrow, spec, locale), 6)
    expect(html).toContain(path)
    expect(html).not.toMatch(/undefined|NaN|\{\w+\}/)
  })

  it('changes the boxes, the metrics and the cost with the slider', async () => {
    const { container, slider, picture, reading, metric } = open(locale)
    act(() => slider().focus())
    await key('ArrowLeft')
    expect(counts(container)).toEqual(['3', '7', '180', '10'])
    expect(picture()).toContain('0.5')
    expect(reading()).toContain('0.5')
    expect(metric('accuracy')).toContain('93.5%')
    expect(metric('precision')).toContain('41.2%')
    expect(metric('recall')).toContain('70%')
    expect(metric('f1')).toContain('0.52')
    expect(reading()).toContain('23,100')
  })

  it('meets the challenge only with the right answer', async () => {
    const { user, slider, answer, reading, goalMet } = open(locale)
    expect(goalMet()).toBeNull()
    await user.click(answer())
    expect(goalMet()).toBeNull()
    expect(reading()).toContain('24,000')

    act(() => slider().focus())
    for (const name of ['ArrowLeft', 'ArrowLeft', 'ArrowLeft']) await key(name)
    // Passing over the answer is not giving it.
    expect(goalMet()).toBeNull()
    expect(reading()).not.toContain('24,000')
    await user.click(answer())
    expect(goalMet()?.parentElement?.textContent).toContain('18,300')
    expect(answer().getAttribute('aria-disabled')).toBe('true')
    expect(document.activeElement).toBe(answer())

    act(() => slider().focus())
    await key('End')
    expect(goalMet()?.parentElement?.textContent).toContain('18,300')
  })

  it('puts the paper beside the model', async () => {
    const { user, container, paper, metric, picture, reading } = open(locale)
    const before = container.textContent
    act(() => paper().focus())
    await user.keyboard(' ')
    expect(paper().getAttribute('aria-checked')).toBe('true')
    // The paper's value comes after the fraction, which is the model's.
    expect(metric('accuracy')).toMatch(/95%190 .*200.*: 95%$/)
    expect(metric('recall')).toMatch(/60%6 .*10.*: 0%$/)
    expect(
      screen
        .getByRole('group', { name: TEXT.compare[locale] })
        .contains(paper()),
    ).toBe(true)
    expect(container.textContent).toContain('10 × ')
    expect(picture()).toContain('190')
    expect(reading()).toContain('95%')
    // The model is still there, with its own counts.
    expect(counts(container)).toEqual(['4', '6', '184', '6'])
    await user.click(paper())
    expect(container.textContent).toBe(before)
  })
})

it('moves the line in the drawing with the keyboard', async () => {
  const { user, container, line, slider } = open()
  act(() => line().focus())
  await user.keyboard('{Home}')
  expect(line().getAttribute('aria-valuetext')).toBe('0.1')
  expect(slider().getAttribute('aria-valuetext')).toBe('0.1')
  expect(counts(container)).toEqual(['0', '10', '85', '105'])
  await user.keyboard('{ArrowRight}{ArrowUp}')
  expect(line().getAttribute('aria-valuenow')).toBe('3')
  await user.keyboard('{Tab}')
  expect(document.activeElement).toBe(slider())
})

it('says in each box what the last move changed', async () => {
  const { container, slider } = open()
  act(() => slider().focus())
  await key('ArrowLeft')
  const notes = [
    ...(container
      .querySelectorAll('[role=img] svg')[0]
      ?.querySelectorAll('text.font-mono + text') ?? []),
  ].map((text) => text.textContent)
  expect(notes).toEqual(['−1', '+1', '−4', '+4'])
})

describe('the line under a finger', () => {
  const plotOf = (line: HTMLElement): HTMLElement => {
    const plot = line.parentElement
    if (!plot) throw new Error('The line is not on the plot')
    plot.getBoundingClientRect = () => new DOMRect(0, 0, 200, 150)
    return plot
  }

  it('goes to the place a reader taps', async () => {
    const { user, line } = open()
    await user.pointer({
      target: plotOf(line()),
      keys: '[MouseLeft]',
      coords: { clientX: 57, clientY: 20 },
    })
    expect(line().getAttribute('aria-valuetext')).toBe('0.3')
  })

  it('stays where it is when a reader only taps its label', async () => {
    const { user, line } = open()
    plotOf(line())
    const label = line().lastElementChild
    if (!label) throw new Error('The line has no label to hold')
    await user.pointer({
      target: label,
      keys: '[MouseLeft]',
      coords: { clientX: 75, clientY: 20 },
    })
    expect(line().getAttribute('aria-valuetext')).toBe('0.6')
  })

  it('follows a drag, and goes back with Escape', async () => {
    const { line } = open()
    const handle = line()
    plotOf(handle)
    handle.getBoundingClientRect = () => new DOMRect(98, 0, 44, 150)
    const value = () => handle.getAttribute('aria-valuetext')
    const label = handle.lastElementChild
    const point = (type: string, clientX: number, on: Element = handle) =>
      act(async () => {
        on.dispatchEvent(
          new PointerEvent(type, {
            bubbles: true,
            cancelable: true,
            button: type === 'pointermove' ? -1 : 0,
            buttons: type === 'pointerup' ? 0 : 1,
            pointerId: 1,
            isPrimary: true,
            clientX,
            clientY: 20,
          }),
        )
        await new Promise((resolve) => setTimeout(resolve, 40))
      })

    // 15px off the center of the line: it must not jump to the pointer. The
    // label on the line is another part of it.
    await point('pointerdown', 135, label ?? undefined)
    expect(value()).toBe('0.6')
    await point('pointermove', 75)
    expect(value()).toBe('0.3')
    await point('pointerup', 75)
    expect(value()).toBe('0.3')

    await point('pointerdown', 135)
    await point('pointermove', 195)
    expect(value()).toBe('0.9')
    await act(async () => {
      document.dispatchEvent(
        new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }),
      )
    })
    expect(value()).toBe('0.3')
    await point('pointerup', 195)
    expect(value()).toBe('0.3')
  })
})

describe('when the line jumps past several tenths', () => {
  const waits = (container: HTMLElement): string[] =>
    [
      ...container.querySelectorAll<SVGElement>(
        '[role=img] svg:first-of-type path[style]',
      ),
    ].map((mark) => mark.style.transitionDelay)

  it('turns the marks one after another', async () => {
    const { container, slider } = open()
    act(() => slider().focus())
    await key('Home')
    expect(new Set(waits(container)).size).toBeGreaterThan(3)
  })

  it('turns them at once when motion is reduced', async () => {
    stubLessMotion()
    const { container, slider } = open()
    act(() => slider().focus())
    await key('Home')
    expect(new Set(waits(container))).toEqual(new Set(['0s']))
    const { path } = drawLine(planSeason(FRAMES.narrow, spec, 'en'), 1)
    await vi.waitFor(
      () => expect(container.querySelector(`path[d="${path}"]`)).toBeTruthy(),
      // The move takes 300 ms with motion.
      { timeout: 150, interval: 10 },
    )
  })
})

it('lets an agent find and use every control', async () => {
  const agent = createAgent()
  const { goalMet } = open()
  for (const { label, component, ref } of agent.snapshot())
    expect(label, `${component} ${ref}`).toBeTruthy()
  const { ok, error } = await agent.act({
    steps: [
      { ref: TEXT.threshold.en, action: 'setValue', args: [3] },
      { ref: LAB_TEXT.guess.en, action: 'press' },
    ],
  })
  expect(ok, error?.message).toBe(true)
  expect(goalMet()).toBeTruthy()
})
