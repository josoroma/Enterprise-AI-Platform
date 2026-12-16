// @vitest-environment jsdom
import { act, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createAgent } from '@ui-sdk/react/agent'
import { renderToString } from 'react-dom/server'
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'

import { DriftMonitorLab } from '@/components/labs/drift-monitor-lab'
import { LOCALES } from '@/lib/i18n/constants'
import type { Locale } from '@/lib/i18n/types'
import { LAB_TEXT } from '@/lib/labs/constants'
import { DRIFT_MONITOR_TEXT, FRAMES } from '@/lib/labs/drift-monitor/constants'
import { placeCount } from '@/lib/labs/drift-monitor/utils'
import { stubBrowser } from '@/lib/testing/browser-stubs'
import { labSample } from '@/lib/testing/lab-sample'

const motion = vi.hoisted(() => ({ still: true }))

vi.mock('@/hooks/use-less-motion', () => ({
  useLessMotion: () => motion.still,
}))

beforeAll(stubBrowser)
afterEach(() => {
  motion.still = true
})

const spec = labSample('drift-monitor', 'ml-lifecycle')

const open = (locale: Locale) => {
  render(<DriftMonitorLab spec={spec} locale={locale} />)
  return userEvent.setup()
}

/** jsdom has no container queries, so both layouts are there. */
const drawings = (): HTMLElement[] => screen.getAllByRole('img')

const picture = (): string => drawings()[0]?.getAttribute('aria-label') ?? ''

/** UI SDK's slider is a native range input. */
const valueOf = (slider: HTMLElement): string =>
  slider instanceof HTMLInputElement ? slider.value : ''

const goalMet = (locale: Locale): HTMLElement | null =>
  screen.queryByText(`${LAB_TEXT.goalReached[locale]}.`)

const rows = (): string[][] =>
  within(screen.getByRole('table'))
    .getAllByRole('row')
    .slice(1)
    .map((row) => [...row.children].map((cell) => cell.textContent ?? ''))

describe.each(LOCALES)('DriftMonitorLab in %s', (locale) => {
  const text = (id: keyof typeof DRIFT_MONITOR_TEXT) =>
    DRIFT_MONITOR_TEXT[id][locale]
  const play = () => screen.getByRole('button', { name: text('play') })
  const rule = (id: 'never' | 'every' | 'onAlert') =>
    screen.getByRole('radio', { name: text(id) })
  const week = () => screen.getByRole('slider', { name: text('week') })
  const level = () => screen.getByRole('slider', { name: text('level') })

  it('is complete before any script runs', () => {
    const html = renderToString(<DriftMonitorLab spec={spec} locale={locale} />)
    for (const part of [
      spec.forecast[locale],
      spec.change.label[locale],
      text('simulated'),
      text('pictureEmpty'),
      '795',
    ])
      expect(html).toContain(part)
  })

  it('opens before the season, and nothing is met or listed yet', () => {
    open(locale)
    expect(valueOf(week())).toBe('0')
    expect(rule('never').getAttribute('aria-checked')).toBe('true')
    expect(goalMet(locale)).toBeNull()
    expect(screen.queryByRole('table')).toBeNull()
    expect(screen.queryByRole('slider', { name: text('level') })).toBeNull()
    expect(drawings()).toHaveLength(2)
  })

  it('goes one week at a time and says what changed', async () => {
    const user = open(locale)
    const next = screen.getByRole('button', { name: text('next') })
    for (let step = 0; step < 14; step += 1) await user.click(next)
    expect(valueOf(week())).toBe('14')
    expect(screen.getByText(new RegExp(text('readFalling')))).toBeTruthy()
    expect(picture()).toContain('38, 38, 35, 33, 38, 38, 34, 36, 35, 34, 27')
    await user.click(screen.getByRole('button', { name: text('previous') }))
    expect(valueOf(week())).toBe('13')
  })

  it('plays the season and keeps its total', async () => {
    const user = open(locale)
    await user.click(play())
    expect(valueOf(week())).toBe('24')
    expect(rows()).toEqual([[text('never'), '0', '624']])
    expect(goalMet(locale)).toBeNull()
  })

  it('starts over with each rule, and shows the dates that are known', async () => {
    const user = open(locale)
    await user.click(play())
    await user.click(rule('every'))
    expect(valueOf(week())).toBe('0')
    expect(picture()).toContain(text('picturePlanned').split('{')[0])
    await user.click(screen.getByRole('radio', { name: '4' }))
    await user.click(play())
    expect(rows().map((row) => row.slice(1))).toEqual([
      ['0', '624'],
      ['5', '785'],
    ])
    expect(goalMet(locale)).toBeNull()
  })

  it('meets the challenge with the keyboard alone', async () => {
    const user = open(locale)
    act(() => rule('never').focus())
    await user.keyboard('{ArrowRight}{ArrowRight}')
    expect(rule('onAlert').getAttribute('aria-checked')).toBe('true')
    await user.tab()
    expect(document.activeElement?.getAttribute('aria-label')).toBe(
      text('level'),
    )
    await user.keyboard('{ArrowRight>8/}')
    expect(valueOf(level())).toBe('28')
    // Choosing the level is not enough: the season has to be seen to the end.
    expect(goalMet(locale)).toBeNull()
    await user.tab()
    expect(document.activeElement).toBe(play())
    await user.keyboard('{Enter}')
    expect(goalMet(locale)).toBeTruthy()
    expect(document.activeElement).toBe(play())
    expect(rows()[0]?.[2]).toContain(text('totalsMet'))
  })

  it('keeps the challenge met afterwards', async () => {
    const user = open(locale)
    await user.click(rule('onAlert'))
    act(() => level().focus())
    await user.keyboard('{ArrowRight>8/}')
    await user.click(play())
    const before = goalMet(locale)?.parentElement?.textContent
    await user.click(rule('never'))
    await user.click(play())
    expect(goalMet(locale)?.parentElement?.textContent).toBe(before)
  })

  it('moves the line and the slider together', async () => {
    const user = open(locale)
    await user.click(rule('onAlert'))
    const [grip] = screen.getAllByRole('slider', { name: text('line') })
    act(() => grip?.focus())
    await user.keyboard('{ArrowUp}{PageUp}')
    expect(grip?.getAttribute('aria-valuenow')).toBe('26')
    expect(valueOf(level())).toBe('26')
    await user.keyboard('{End}{ArrowUp}')
    expect(valueOf(level())).toBe('38')
    await user.keyboard('{Tab}')
    expect(document.activeElement).not.toBe(grip)
  })
})

describe('with motion', () => {
  const week = () =>
    Number(valueOf(screen.getByRole('slider', { name: 'Week' })))

  it('goes through the weeks and gives the total at the end', async () => {
    motion.still = false
    const user = open('en')
    await user.click(screen.getByRole('button', { name: 'Show all 24 weeks' }))
    expect(screen.getByText(DRIFT_MONITOR_TEXT.readPlaying.en)).toBeTruthy()
    await waitFor(() => expect(week()).toBeGreaterThan(3), { timeout: 3000 })
    expect(week()).toBeLessThan(24)
    expect(screen.queryByRole('table')).toBeNull()
    await waitFor(() => expect(screen.getByRole('table')).toBeTruthy(), {
      timeout: 8000,
    })
    expect(week()).toBe(24)
  }, 12_000)

  it('lets any control interrupt the season', async () => {
    motion.still = false
    const user = open('en')
    await user.click(screen.getByRole('button', { name: 'Show all 24 weeks' }))
    await waitFor(() => expect(week()).toBeGreaterThan(2), { timeout: 3000 })
    await user.click(screen.getByRole('button', { name: 'Previous week' }))
    const stopped = week()
    expect(screen.queryByText(DRIFT_MONITOR_TEXT.readPlaying.en)).toBeNull()
    await new Promise((resolve) => setTimeout(resolve, 500))
    expect(week()).toBe(stopped)
    await user.click(screen.getByRole('button', { name: 'Show all 24 weeks' }))
    await user.click(screen.getByRole('radio', { name: 'On an alert' }))
    expect(week()).toBe(0)
  }, 12_000)

  it('goes on when a key cannot move the line any further', async () => {
    motion.still = false
    const user = open('en')
    await user.click(screen.getByRole('radio', { name: 'On an alert' }))
    await user.click(screen.getByRole('button', { name: 'Show all 24 weeks' }))
    await waitFor(() => expect(week()).toBeGreaterThan(2), { timeout: 3000 })
    const [grip] = screen.getAllByRole('slider', { name: 'Alert line' })
    act(() => grip?.focus())
    await user.keyboard('{ArrowDown}')
    expect(week()).toBeGreaterThan(2)
    expect(screen.getByText(DRIFT_MONITOR_TEXT.readPlaying.en)).toBeTruthy()
    await user.keyboard('{ArrowUp}')
    expect(week()).toBe(0)
  }, 12_000)
})

it('follows a finger that drags the line, and puts it back with Escape', async () => {
  const user = open('en')
  await user.click(screen.getByRole('radio', { name: 'On an alert' }))
  const [grip] = screen.getAllByRole('slider', { name: 'Alert line' })
  const plane = grip?.parentElement
  if (!grip || !plane) throw new Error('The alert line has no grip')
  const { narrow } = FRAMES
  const y = placeCount(narrow, 20)
  plane.getBoundingClientRect = () =>
    new DOMRect(0, 0, narrow.width, narrow.height)
  grip.getBoundingClientRect = () => new DOMRect(268, y - 22, 44, 44)
  const at = () => grip.getAttribute('aria-valuenow')

  const point = (type: string, clientY: number) =>
    act(async () => {
      grip.dispatchEvent(
        new PointerEvent(type, {
          bubbles: true,
          cancelable: true,
          button: type === 'pointermove' ? -1 : 0,
          buttons: type === 'pointerup' ? 0 : 1,
          pointerId: 1,
          isPrimary: true,
          clientX: 290,
          clientY,
        }),
      )
      await new Promise((resolve) => setTimeout(resolve, 40))
    })

  // 8 px off the center of the grip: the line must not jump to the pointer.
  await point('pointerdown', y + 8)
  expect(at()).toBe('20')
  await point('pointermove', placeCount(narrow, 30) + 8)
  expect(at()).toBe('30')
  await act(async () => {
    document.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }),
    )
  })
  expect(at()).toBe('20')
  await point('pointerup', placeCount(narrow, 30))

  await point('pointerdown', y)
  await point('pointermove', placeCount(narrow, 28))
  await point('pointerup', placeCount(narrow, 28))
  expect(at()).toBe('28')
})

it('lets an agent find and use every control', async () => {
  const agent = createAgent()
  open('en')
  const controls = agent
    .snapshot()
    .filter((entry) => !entry.offPage && entry.component !== 'more')
  for (const { component, ref, label } of controls)
    expect(label, `${component} ${ref} has no name`).toBeTruthy()

  const { policy, level, onAlert, week } = DRIFT_MONITOR_TEXT
  const result = await agent.act({
    steps: [
      { ref: policy.en, action: 'setValue', args: [onAlert.en] },
      { ref: level.en, action: 'setValue', args: [30] },
      { ref: week.en, action: 'setValue', args: [24] },
    ],
  })
  expect(result.ok, result.error?.message).toBe(true)
  expect(goalMet('en')).toBeTruthy()
  expect(rows()).toHaveLength(1)
})
