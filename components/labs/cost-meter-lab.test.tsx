// @vitest-environment jsdom
import { act, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createAgent } from '@ui-sdk/react/agent'
import { renderToString } from 'react-dom/server'
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'

import { CostMeterLab } from '@/components/labs/cost-meter-lab'
import { LOCALES } from '@/lib/i18n/constants'
import type { Locale } from '@/lib/i18n/types'
import { fillText } from '@/lib/i18n/utils'
import { LAB_TEXT } from '@/lib/labs/constants'
import { drawChart, topOf } from '@/lib/labs/cost-meter/chart'
import {
  COST_METER_TEXT as TEXT,
  FRAMES,
  WAYS,
} from '@/lib/labs/cost-meter/constants'
import { poseOf, startMeter } from '@/lib/labs/cost-meter/utils'
import type { CostMeterSpec } from '@/lib/labs/schema'
import { stubBrowser, stubLessMotion } from '@/lib/testing/browser-stubs'
import { labSample } from '@/lib/testing/lab-sample'

const bill = labSample('cost-meter', 'genai-costs')
const custom = labSample('cost-meter', 'customization-tradeoffs')

beforeAll(stubBrowser)
afterEach(() => vi.unstubAllGlobals())

/** Still unless a test is about the motion, so the lines are at their end. */
const open = (
  locale: Locale = 'en',
  spec: CostMeterSpec = bill,
  motion: 'still' | 'moving' = 'still',
) => {
  if (motion === 'still') stubLessMotion()
  const { container } = render(<CostMeterLab spec={spec} locale={locale} />)
  const slider = (name: string) => screen.getByRole('slider', { name })
  return {
    user: userEvent.setup(),
    container,
    volume: () => slider(TEXT.volume[locale]),
    line: () => slider(TEXT.line[locale]),
    fresh: () => slider(TEXT.fresh[locale]),
    answerLength: () => slider(TEXT.answer[locale]),
    months: () => slider(TEXT.months[locale]),
    cache: () => screen.getByRole('switch', { name: TEXT.cache[locale] }),
    job: (id: string) =>
      screen.getByRole('radio', {
        name: spec.jobs.find((job) => job.id === id)?.label[locale],
      }),
    answer: () => screen.getByRole('button', { name: LAB_TEXT.guess[locale] }),
    reading: () =>
      screen.getByText(LAB_TEXT.reading[locale]).nextElementSibling
        ?.textContent,
    pictures: () => {
      const [chart, request] = screen
        .getAllByRole('img')
        .map((img) => img.getAttribute('aria-label'))
      return { chart, request }
    },
    goalMet: () => screen.queryByText(`${LAB_TEXT.goalReached[locale]}.`),
  }
}

/** The plans of the list, from the top, with what each one costs. */
const order = (spec: CostMeterSpec = bill): string[] =>
  within(screen.getByRole('list'))
    .getAllByRole('listitem')
    .map((row) => {
      const text = row.textContent ?? ''
      const plan = spec.plans.find(({ name }) => text.includes(name.en))
      return `${plan?.id} ${/\$[\d,.]*\d/.exec(text)?.[0]}`
    })

describe.each(LOCALES)('CostMeterLab in %s', (locale) => {
  it.each([
    ['genai-costs', bill],
    ['customization-tradeoffs', custom],
  ])('is complete before any script runs, in %s', (_, spec) => {
    const html = renderToString(<CostMeterLab spec={spec} locale={locale} />)
    const page = new DOMParser().parseFromString(html, 'text/html').body
    for (const { name, note } of spec.plans) {
      expect(page.textContent).toContain(name[locale])
      expect(page.textContent).toContain(note[locale])
    }
    expect(page.querySelectorAll('[role=img] polyline').length).toBeGreaterThan(
      2 * spec.plans.length,
    )
    expect(html).not.toMatch(/undefined|NaN|\{\w+\}/)
  })

  it.each([
    ['genai-costs', bill],
    ['customization-tradeoffs', custom],
  ])('starts every row with its line, as in the chart, in %s', (_, spec) => {
    open(locale, spec)
    const rows = within(screen.getByRole('list')).getAllByRole('listitem')
    expect(rows).toHaveLength(spec.plans.length)
    for (const row of rows) {
      const plan = spec.plans.findIndex(({ name }) =>
        row.textContent?.includes(name[locale]),
      )
      const sample = row.firstElementChild
      expect(sample?.querySelector('text')?.textContent).toBe(
        WAYS[plan]?.letter,
      )
      expect(
        sample?.querySelector('line')?.getAttribute('stroke-dasharray') ?? '',
      ).toBe(WAYS[plan]?.dash)
    }
  })

  it('meets the challenge only with the right answer', async () => {
    const { user, volume, answer, reading, goalMet } = open(locale)
    const [standard] = bill.plans
    expect(goalMet()).toBeNull()
    await user.click(answer())
    expect(goalMet()).toBeNull()
    expect(reading()).toContain(standard?.name[locale])

    act(() => volume().focus())
    await user.keyboard('{ArrowRight>10/}')
    expect(volume().getAttribute('aria-valuetext')).toBe('300,000')
    // On a phone the chart is off the screen when the reader answers.
    expect(
      screen.getByText(fillText(TEXT.goalHint[locale], { n: '300,000' })),
    ).toBeTruthy()
    // Passing over the answer is not giving it.
    expect(goalMet()).toBeNull()
    await user.click(answer())
    expect(goalMet()?.parentElement?.textContent).toContain(
      bill.finding[locale],
    )
    expect(answer().getAttribute('aria-disabled')).toBe('true')
    expect(document.activeElement).toBe(answer())

    act(() => volume().focus())
    await user.keyboard('{End}')
    expect(goalMet()).not.toBeNull()
  })
})

it('moves the reading, the picture and the order with the volume', async () => {
  const { user, volume, pictures, reading } = open()
  expect(order()).toEqual([
    'priority $1,050',
    'reserved $900',
    'standard $600',
    'batch $300',
  ])
  act(() => volume().focus())
  await user.keyboard('{End}')
  expect(order()).toEqual([
    'priority $4,200',
    'standard $2,400',
    'reserved $900',
    'batch $1,200',
  ])
  expect(pictures().chart).toContain('The vertical line is at 800,000.')
  expect(reading()).toContain('“Reserved capacity” wins: $900')
  expect(reading()).not.toContain('Batch')
})

it('moves the volume one step with the buttons, up to the ends', async () => {
  const { user, volume } = open()
  const more = screen.getByRole('button', { name: TEXT.more.en })
  const fewer = screen.getByRole('button', { name: TEXT.fewer.en })
  await user.click(more)
  expect(volume().getAttribute('aria-valuetext')).toBe('210,000')
  await user.click(fewer)
  await user.click(fewer)
  expect(volume().getAttribute('aria-valuetext')).toBe('190,000')
  act(() => volume().focus())
  await user.keyboard('{Home}')
  expect(fewer.getAttribute('aria-disabled')).toBe('true')
})

it('lowers the bill with the cache, except for the plan that waits', async () => {
  const { user, cache, reading, pictures, container } = open()
  act(() => cache().focus())
  await user.keyboard(' ')
  expect(cache().getAttribute('aria-checked')).toBe('true')
  expect(order()).toEqual([
    'reserved $900',
    'priority $578',
    'standard $330',
    'batch $300',
  ])
  expect(pictures().request).toContain('One request costs $0.00165.')
  expect(reading()).toContain('from $0.003 to $0.00165')
  expect(container.textContent).toContain(TEXT.noCache.en)
})

it('loads a job and keeps the cache as it was', async () => {
  const { user, job, cache, volume, fresh, reading, container } = open()
  await user.click(job('election'))
  expect(volume().getAttribute('aria-valuetext')).toBe('400,000')
  expect(order()).toContain('standard $1,200')
  await user.click(cache())
  expect(order()).toContain('standard $660')
  expect(reading()).toContain('now “Standard” wins here: $660')

  await user.click(job('nightly'))
  expect(cache().getAttribute('aria-checked')).toBe('true')
  expect(fresh().getAttribute('aria-valuetext')).toBe('3,000 tokens')
  expect(container.textContent).toContain(TEXT.canWait.en)
  expect(order()).toEqual([
    'reserved $900',
    'priority $73.50',
    'standard $42',
    'batch $21',
  ])
})

it('charges for longer texts and answers', async () => {
  const { user, fresh, answerLength, pictures, reading } = open()
  act(() => fresh().focus())
  await user.keyboard('{ArrowRight>2/}')
  expect(fresh().getAttribute('aria-valuetext')).toBe('600 tokens')
  expect(reading()).toContain('Each request now costs $0.0031.')
  act(() => answerLength().focus())
  await user.keyboard('{End}')
  expect(pictures().request).toContain('Answer: 1,000 tokens, $0.004')
})

it('puts what the task asks for before the price of a request', () => {
  const { line, volume, cache } = open()
  const isBefore = (first: Element, next: Element) =>
    Boolean(
      first.compareDocumentPosition(next) & Node.DOCUMENT_POSITION_FOLLOWING,
    )
  expect(isBefore(line(), volume())).toBe(true)
  expect(isBefore(volume(), screen.getByRole('list'))).toBe(true)
  expect(isBefore(screen.getByRole('list'), cache())).toBe(true)
})

it('adds up the months, with no request to open', async () => {
  const { user, months, reading } = open('en', custom)
  expect(screen.queryByRole('switch')).toBeNull()
  expect(screen.getAllByRole('img')).toHaveLength(1)
  expect(order(custom)).toEqual([
    'distilled $5,520',
    'tuned $4,440',
    'prompt $1,440',
  ])
  act(() => months().focus())
  await user.keyboard('{End}')
  expect(reading()).toMatch(/^Over 12 months, with 20,000 requests a month/)
  expect(reading()).toContain('the farther left the thick line bends')
  expect(screen.getByText('Cost over 12 months, in dollars')).toBeTruthy()
})

it('asks for another volume once the cache moved the crossing', async () => {
  const { user, cache, line, answer, goalMet } = open()
  await user.click(cache())
  act(() => line().focus())
  await user.keyboard('{PageUp}{ArrowRight>2/}')
  expect(line().getAttribute('aria-valuetext')).toBe('300,000')
  await user.click(answer())
  expect(goalMet()).toBeNull()
  act(() => line().focus())
  await user.keyboard('{PageUp>3/}{ArrowRight}')
  expect(line().getAttribute('aria-valuetext')).toBe('550,000')
  await user.click(answer())
  expect(goalMet()?.parentElement?.textContent).toContain(
    'pays off from 550,000 requests a month',
  )
})

it('moves the line in the drawing with the keyboard', async () => {
  const { user, line, volume } = open()
  act(() => line().focus())
  await user.keyboard('{ArrowRight}{PageUp}')
  expect(line().getAttribute('aria-valuetext')).toBe('290,000')
  expect(volume().getAttribute('aria-valuetext')).toBe('290,000')
  await user.keyboard('{Home}')
  expect(line().getAttribute('aria-valuenow')).toBe('0')
})

describe('the line under a finger', () => {
  const plotOf = (line: HTMLElement): HTMLElement => {
    const plot = line.parentElement
    if (!plot) throw new Error('The line is not on the plot')
    plot.getBoundingClientRect = () => new DOMRect(0, 0, 400, 150)
    return plot
  }

  it('goes to the place a reader taps', async () => {
    const { user, line } = open()
    await user.pointer({
      target: plotOf(line()),
      keys: '[MouseLeft]',
      coords: { clientX: 151, clientY: 20 },
    })
    expect(line().getAttribute('aria-valuetext')).toBe('300,000')
  })

  it('follows a drag, and goes back with Escape', async () => {
    const { line } = open()
    const handle = line()
    plotOf(handle)
    handle.getBoundingClientRect = () => new DOMRect(78, 0, 44, 150)
    const value = () => handle.getAttribute('aria-valuetext')
    const point = (type: string, clientX: number) =>
      act(async () => {
        handle.dispatchEvent(
          new PointerEvent(type, {
            bubbles: true,
            cancelable: true,
            button: type === 'pointermove' ? -1 : 0,
            buttons: type === 'pointerup' ? 0 : 1,
            pointerId: 1,
            isPrimary: true,
            clientX,
            clientY: 50,
          }),
        )
        await new Promise((resolve) => setTimeout(resolve, 40))
      })
    await point('pointerdown', 110)
    expect(value()).toBe('200,000')
    // It was held 10px off its center, and stays so.
    await point('pointermove', 160)
    expect(value()).toBe('300,000')
    await point('pointerup', 160)
    expect(value()).toBe('300,000')

    handle.getBoundingClientRect = () => new DOMRect(128, 0, 44, 150)
    await point('pointerdown', 150)
    await point('pointermove', 350)
    expect(value()).toBe('700,000')
    await act(async () => {
      document.dispatchEvent(
        new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }),
      )
    })
    expect(value()).toBe('300,000')
  })
})

describe('the lines, when the cache goes on', () => {
  const pose = { ...poseOf(bill, startMeter(bill)), cache: 1 }
  const chart = { spec: bill, jobId: 'chat', pose, top: topOf(bill) }
  const [cached] = drawChart({ ...chart, locale: 'en' }, FRAMES.narrow).lines
  const firstLine = (container: HTMLElement) =>
    container.querySelector('[role=img] polyline')?.getAttribute('points')

  it('turn to their new place, and the words do not wait', async () => {
    const { container, user, cache, reading } = open('en', bill, 'moving')
    await user.click(cache())
    expect(reading()).toContain('$0.00165')
    expect(firstLine(container)).not.toBe(cached?.points)
    await waitFor(() => expect(firstLine(container)).toBe(cached?.points))
  })

  it('are in their place at once when motion is reduced', async () => {
    const { container, user, cache } = open()
    expect(firstLine(container)).not.toBe(cached?.points)
    await user.click(cache())
    expect(firstLine(container)).toBe(cached?.points)
  })
})

it('lets an agent find and use every control', async () => {
  const agent = createAgent()
  const { goalMet } = open()
  for (const { label, component, ref } of agent.snapshot())
    expect(label, `${component} ${ref}`).toBeTruthy()
  const { ok, error } = await agent.act({
    steps: [
      { ref: TEXT.volume.en, action: 'setValue', args: [30] },
      { ref: LAB_TEXT.guess.en, action: 'press' },
    ],
  })
  expect(ok, error?.message).toBe(true)
  expect(goalMet()).toBeTruthy()
})
