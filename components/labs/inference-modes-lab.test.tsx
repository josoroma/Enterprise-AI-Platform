// @vitest-environment jsdom
import { act, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createAgent } from '@ui-sdk/react/agent'
import { renderToString } from 'react-dom/server'
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'

import { InferenceModesLab } from '@/components/labs/inference-modes-lab'
import { LOCALES } from '@/lib/i18n/constants'
import type { Locale } from '@/lib/i18n/types'
import { LAB_TEXT } from '@/lib/labs/constants'
import {
  CLOSER,
  INFERENCE_MODES_TEXT,
  MODE_TEXT,
  MODES,
  STRIP,
  WEDGES,
} from '@/lib/labs/inference-modes/constants'
import type { Mode } from '@/lib/labs/inference-modes/types'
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

const spec = labSample('inference-modes', 'running-a-model')

const open = (locale: Locale) => {
  render(<InferenceModesLab spec={spec} locale={locale} />)
  const user = userEvent.setup()
  const jobs = () =>
    within(
      screen.getByRole('radiogroup', {
        name: INFERENCE_MODES_TEXT.jobs[locale],
      }),
    ).getAllByRole('radio')
  const ways = () =>
    within(
      screen.getByRole('radiogroup', {
        name: INFERENCE_MODES_TEXT.modes[locale],
      }),
    ).getAllByRole('radio')
  const at = <Item,>(items: Item[], index: number): Item => {
    const item = items[index]
    if (!item) throw new Error(`There is no option ${index}`)
    return item
  }
  return {
    user,
    way: (mode: Mode) => at(ways(), MODES.indexOf(mode)),
    chooseJob: (index: number) => user.click(at(jobs(), index)),
    choose: (mode: Mode) => user.click(at(ways(), MODES.indexOf(mode))),
    /** The bar of the wait, which describes the whole day. */
    closer: () => screen.getAllByRole('img').at(-1),
    reading: () =>
      screen.getByText(LAB_TEXT.reading[locale]).nextElementSibling
        ?.textContent,
    goal: () => screen.queryByText(`${LAB_TEXT.goalReached[locale]}.`),
  }
}

const strip = (radio: HTMLElement) => {
  const svg = radio
    .closest('label')
    ?.querySelector(`svg[viewBox="0 0 ${STRIP.width} ${STRIP.height}"]`)
  if (!svg) throw new Error('This way has no day')
  return svg
}

/** When the machine is on, which has a border, and when it works. */
const bars = (radio: HTMLElement) => [
  ...strip(radio).querySelectorAll('g[clip-path] > rect[rx]'),
]
const work = (radio: HTMLElement) => [
  ...strip(radio).querySelectorAll('g[clip-path] > rect:not([rx])'),
]

describe.each(LOCALES)('InferenceModesLab in %s', (locale) => {
  it('is complete before any script runs', () => {
    const html = renderToString(
      <InferenceModesLab spec={spec} locale={locale} />,
    )
    const page = new DOMParser().parseFromString(html, 'text/html')
    const text = page.body.textContent
    for (const key of [
      'title',
      'task',
      'working',
      'idle',
      'legend',
      'goal',
      'simulated',
    ] as const)
      expect(text).toContain(INFERENCE_MODES_TEXT[key][locale])
    for (const mode of MODES) expect(text).toContain(MODE_TEXT[mode][locale])
    for (const job of spec.jobs) expect(text).toContain(job.label[locale])
    expect(html).not.toMatch(/undefined|NaN|\{\w+\}/)
  })

  it('opens with nothing chosen and nothing solved', () => {
    const { way, goal } = open(locale)
    for (const mode of MODES) {
      expect(way(mode).getAttribute('aria-checked')).toBe('false')
      expect(bars(way(mode))).toHaveLength(0)
    }
    expect(goal()).toBeNull()
  })

  it('turns the machine on for the day of the way a reader chooses', async () => {
    const { way, choose, reading } = open(locale)
    await choose('real-time')
    const [bar] = bars(way('real-time'))
    // Its border is inside.
    expect(bar?.getAttribute('width')).toBe(String(STRIP.width - 1))
    expect(work(way('real-time'))).toHaveLength(48)
    expect(reading()).toContain(spec.jobs[0]?.why[locale])

    await choose('serverless')
    expect(bars(way('serverless'))).toHaveLength(48)
    // What was tried before stays, to compare.
    expect(bars(way('real-time'))).toHaveLength(1)
    expect(reading()).toContain('5.4')
  })

  it('describes the day for who cannot see it', async () => {
    const { closer, choose, chooseJob } = open(locale)
    await chooseJob(2)
    await choose('serverless')
    const text = closer()?.getAttribute('aria-label') ?? ''
    expect(text).toContain(MODE_TEXT.serverless[locale])
    expect(text).toContain('10:40')
    expect(text).toMatch(/: 3\..*: 21\sse.*: 6\sse/)
    // Why it waited is text of its own, outside the picture.
    const start = locale === 'es' ? /^Arranque: 5/ : /^Start-up: 5/
    expect(screen.getByText(start).closest('[role=img]')).toBeNull()
  })

  it('works with the keyboard alone', async () => {
    const { user, way, reading } = open(locale)
    act(() => way('real-time').focus())
    await user.keyboard(' ')
    expect(way('real-time').getAttribute('aria-checked')).toBe('true')
    await user.keyboard('{ArrowDown}')
    expect(document.activeElement).toBe(way('serverless'))
    expect(way('serverless').getAttribute('aria-checked')).toBe('true')
    expect(reading()).toContain('5.4')
  })

  it('meets the challenge once each job has its best way', async () => {
    const { chooseJob, choose, goal, reading } = open(locale)
    const best: Mode[] = ['real-time', 'batch', 'serverless', 'asynchronous']
    for (const [index, mode] of best.entries()) {
      expect(goal()).toBeNull()
      await chooseJob(index)
      await choose(mode)
      expect(reading()).toContain(spec.jobs[index]?.why[locale])
    }
    expect(goal()).toBeTruthy()
    // Trying another way afterwards takes nothing back.
    await choose('batch')
    expect(goal()).toBeTruthy()
  })
})

it('shows the last way tried when a reader goes back to a job', async () => {
  const { chooseJob, choose, way } = open('en')
  await choose('batch')
  await chooseJob(1)
  expect(way('batch').getAttribute('aria-checked')).toBe('false')
  await chooseJob(0)
  expect(way('batch').getAttribute('aria-checked')).toBe('true')
})

it('crosses out the requests that do not fit', async () => {
  const { chooseJob, choose, way } = open('en')
  await chooseJob(3)
  await choose('real-time')
  expect(bars(way('real-time'))).toHaveLength(0)
  expect(
    strip(way('real-time')).querySelectorAll('g[clip-path] > path'),
  ).toHaveLength(5)
  screen.getByText('800 MB')
  screen.getByText('Accepts 25 MB')
})

it('draws the closer look at both widths', async () => {
  const { choose } = open('en')
  await choose('serverless')
  for (const layout of ['narrow', 'wide'] as const) {
    const { width, height } = WEDGES[layout]
    expect(
      document.querySelectorAll(`svg[viewBox="0 0 ${width} ${height}"]`),
    ).toHaveLength(1)
    const bar = document.querySelector(
      `svg[viewBox="0 0 ${CLOSER[layout].width} ${CLOSER[layout].height + 6}"]`,
    )
    // The track, the zone past the limit, the ground of the wait and its parts.
    expect(bar?.querySelectorAll('rect')).toHaveLength(5)
  }
})

describe('the day passing', () => {
  const lines = () => document.querySelectorAll('line.stroke-foreground')
  const limits = 2

  it('runs after a choice, and not when the job changes', async () => {
    motion.still = false
    const { choose, chooseJob, way } = open('en')
    expect(lines()).toHaveLength(limits)
    await choose('real-time')
    // One over the requests and one over the way that was chosen.
    expect(lines()).toHaveLength(limits + 2)
    expect(strip(way('real-time')).querySelectorAll('line')).toHaveLength(1)

    // Another choice cuts it short: the day before is whole again.
    await choose('batch')
    expect(strip(way('real-time')).querySelectorAll('line')).toHaveLength(0)
    expect(
      strip(way('real-time'))
        .querySelector('clipPath rect')
        ?.getAttribute('width'),
    ).toBe(String(STRIP.width))
    expect(lines()).toHaveLength(limits + 2)

    await chooseJob(1)
    expect(lines()).toHaveLength(limits)
  })

  it('shows the whole day at once when motion is reduced', async () => {
    const { choose, way } = open('en')
    await choose('real-time')
    expect(lines()).toHaveLength(limits)
    expect(
      strip(way('real-time'))
        .querySelector('clipPath rect')
        ?.getAttribute('width'),
    ).toBe(String(STRIP.width))
  })
})

it('moves through the jobs with the arrows of a phone', async () => {
  const { user } = open('en')
  const phone = within(screen.getByRole('group', { name: 'The job' }))
  await user.click(phone.getByRole('button', { name: 'Next case' }))
  phone.getByText(/^The nightly order\./)
  screen.getByText('Requests: 40')
})

it('lets an agent find and use every control', async () => {
  const agent = createAgent()
  const { goal } = open('en')
  for (const { component, ref, label } of agent
    .snapshot()
    .filter((entry) => !entry.offPage && entry.component !== 'more'))
    expect(label, `${component} ${ref} has no name`).toBeTruthy()

  const result = await agent.act({
    steps: [
      {
        ref: 'How to answer',
        action: 'setValue',
        args: ['Batch (Not tried)'],
      },
    ],
  })
  expect(result.ok, result.error?.message).toBe(true)
  screen.getByText(/^The longest wait was 12 hours and 9 minutes/)
  expect(goal()).toBeNull()
})
