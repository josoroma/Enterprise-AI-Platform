// @vitest-environment jsdom
import {
  act,
  render,
  renderHook,
  screen,
  waitFor,
  within,
} from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createAgent } from '@ui-sdk/react/agent'
import { renderToString } from 'react-dom/server'
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'

import { ModelPickerLab } from '@/components/labs/model-picker-lab'
import { useModelPickerLab } from '@/hooks/use-model-picker-lab'
import { LOCALES } from '@/lib/i18n/constants'
import type { Locale } from '@/lib/i18n/types'
import { LAB_TEXT, STILL_TRANSITION } from '@/lib/labs/constants'
import {
  BAR_FRAMES,
  FALL_TRANSITION,
  LIMIT_TEXT,
  MEASURE_TEXT,
  MODEL_PICKER_TEXT as TEXT,
} from '@/lib/labs/model-picker/constants'
import { stubBrowser, stubLessMotion } from '@/lib/testing/browser-stubs'
import { labSample } from '@/lib/testing/lab-sample'

const cars = labSample('model-picker', 'choosing-a-model')
const toys = labSample('model-picker', 'legal-risks-and-model-choice')
const { narrow } = BAR_FRAMES

beforeAll(stubBrowser)
afterEach(() => vi.unstubAllGlobals())

const open = (locale: Locale, spec = cars) => {
  stubLessMotion()
  render(<ModelPickerLab spec={spec} locale={locale} />)
  const user = userEvent.setup()
  const rows = within(
    screen.getByRole('radiogroup', { name: TEXT.candidates[locale] }),
  )
  /** The name of a row starts with its candidate. */
  const row = (name: string) =>
    rows.getByRole('radio', { name: new RegExp(`^${name}\\b|^${name}`) })
  const button = (name: string) => screen.getByRole('button', { name })
  return {
    user,
    rows,
    row,
    need: (name: string) => screen.getByRole('checkbox', { name }),
    quality: () =>
      screen.getByRole<HTMLInputElement>('slider', {
        name: TEXT.minimum[locale],
      }),
    choose: () => button(TEXT.choose[locale]),
    next: () => button(TEXT.nextJob[locale]),
    answer: async (name: string) => {
      await user.click(row(name))
      await user.click(button(TEXT.choose[locale]))
    },
    reading: () =>
      screen.getByText(LAB_TEXT.reading[locale]).nextElementSibling
        ?.textContent,
    isOver: () =>
      screen.queryByText(`${LAB_TEXT.goalReached[locale]}.`) !== null,
  }
}

/** The full bar of a row, and the outline that stays when it empties. */
const bars = (radio: HTMLElement) => {
  const rects = radio
    .closest('label')
    ?.querySelectorAll<SVGRectElement>(
      `svg[viewBox="0 0 ${narrow.width} ${narrow.height}"] rect`,
    )
  // Motion starts with the attribute and moves the style.
  return [...(rects ?? [])].map((rect) =>
    parseFloat(rect.style.width || (rect.getAttribute('width') ?? '')),
  )
}

describe.each(LOCALES)('ModelPickerLab in %s', (locale) => {
  it.each([cars, toys])('is complete before any script runs', (spec) => {
    const html = renderToString(<ModelPickerLab spec={spec} locale={locale} />)
    const page = new DOMParser().parseFromString(html, 'text/html')
    const text = page.body.textContent
    expect(text).toContain(TEXT.title[locale])
    expect(text).toContain(MEASURE_TEXT[spec.measure].simulated[locale])
    for (const { name } of spec.candidates) expect(text).toContain(name[locale])
    for (const { label } of spec.features) expect(text).toContain(label[locale])
    for (const job of spec.jobs) expect(text).toContain(job.text[locale])
    expect(html).not.toMatch(/undefined|NaN|\{\w+\}/)
  })

  it('opens with nothing asked for and nobody chosen', () => {
    const { rows, quality, choose, isOver } = open(locale)
    for (const box of screen.getAllByRole('checkbox'))
      expect(box.getAttribute('aria-checked')).toBe('false')
    for (const radio of rows.getAllByRole('radio'))
      expect(radio.getAttribute('aria-checked')).toBe('false')
    expect(quality().value).toBe('0')
    expect(choose().getAttribute('aria-disabled')).toBe('true')
    expect(isOver()).toBe(false)
  })

  it('empties a bar with its reason when a need is turned on', async () => {
    const { user, need, row, reading } = open(locale)
    const portuguese = cars.features[2]
    if (!portuguese) throw new Error('There is no third need')
    expect(bars(row('Puma'))[0]).toBeGreaterThan(0)
    const outline = bars(row('Puma'))[1]
    await user.click(need(portuguese.label[locale]))
    expect(row('Puma')).toBe(
      screen.getByRole('radio', {
        name: new RegExp(
          `^Puma.*${TEXT.out[locale]}:\\s*${portuguese.missing[locale]}$`,
        ),
      }),
    )
    expect(reading()).toMatch(/3 (de|of) 4/)
    expect(reading()).not.toContain('Puma')
    await waitFor(() => expect(bars(row('Puma'))[0]).toBe(0))
    expect(bars(row('Puma'))[1]).toBe(outline)
    await user.click(need(portuguese.label[locale]))
    expect(reading()).not.toMatch(/3 (de|of) 4/)
  })

  it('works with the keyboard alone, from the needs to the next job', async () => {
    const { user, need, quality, row, choose, next, reading } = open(locale)
    const last = need(LIMIT_TEXT.seconds.need[locale])
    act(() => last.focus())
    await user.keyboard(' ')
    expect(last.getAttribute('aria-checked')).toBe('true')
    await user.tab()
    expect(document.activeElement).toBe(quality())
    await user.tab()
    expect(document.activeElement).toBe(row('Cóndor'))
    await user.keyboard('{ArrowDown}{ArrowDown}{ArrowDown}')
    expect(row('Colibrí').getAttribute('aria-checked')).toBe('true')
    await user.tab()
    expect(document.activeElement).toBe(choose())
    await user.keyboard('{Enter}')
    expect(reading()).toContain(cars.jobs[0]?.why[locale])
    expect(document.activeElement).toBe(choose())
    await user.tab()
    expect(document.activeElement).toBe(next())
    await user.keyboard('{Enter}')
    expect(document.activeElement?.textContent).toBe(TEXT.needs[locale])
    expect(screen.queryByRole('switch')).toBeNull()
  })

  it('says what was wrong, and takes it back with the next change', async () => {
    const { answer, next, row, reading, user } = open(locale)
    await answer('Colibrí')
    await user.click(next())
    await answer('Colibrí')
    await user.click(next())
    await answer('Colibrí')
    const reason = cars.features[0]?.missing[locale] ?? ''
    expect(reading()?.toLowerCase()).toContain(reason.toLowerCase())
    expect(row('Colibrí').closest('label')?.dataset.verdict).toBe('wrong')
    await user.click(row('Vicuña'))
    expect(row('Colibrí').closest('label')?.hasAttribute('data-verdict')).toBe(
      false,
    )
    expect(reading()).not.toContain(reason)
  })

  it('shortens the bars with the cache and keeps the winner', async () => {
    const { user, row, reading, answer } = open(locale)
    const [before = 0] = bars(row('Vicuña'))
    await user.click(screen.getByRole('switch', { name: TEXT.cache[locale] }))
    expect(reading()).toContain('170.40')
    expect(row('Vicuña').closest('label')?.textContent).toContain('34.08')
    await waitFor(() => expect(bars(row('Vicuña'))[0]).toBeLessThan(before))
    await answer('Colibrí')
    expect(reading()).toContain(cars.jobs[0]?.why[locale])
  })

  it('meets the challenge once every job has its candidate', async () => {
    const { answer, next, isOver, user, quality } = open(locale)
    for (const name of ['Colibrí', 'Colibrí', 'Vicuña']) {
      await answer(name)
      expect(isOver()).toBe(false)
      await user.click(next())
    }
    await answer('Cóndor')
    expect(isOver()).toBe(true)
    expect(screen.getByText(cars.finding[locale])).toBeTruthy()

    // It stays met while the reader goes on trying.
    act(() => quality().focus())
    await user.keyboard('{ArrowRight}')
    expect(isOver()).toBe(true)

    await user.click(
      screen.getByRole('button', { name: LAB_TEXT.restart[locale] }),
    )
    expect(isOver()).toBe(false)
    expect(quality().value).toBe('0')
  })

  it('has one job without a list, by energy', async () => {
    const { answer, isOver, reading, rows } = open(locale, toys)
    expect(
      screen.queryByRole('radiogroup', { name: TEXT.jobs[locale] }),
    ).toBeNull()
    expect(screen.queryByRole('switch')).toBeNull()
    expect(rows.getAllByRole('radio')).toHaveLength(5)
    const at = (id: string) =>
      toys.candidates.find((item) => item.id === id)?.name[locale] ?? ''
    await answer(at('research'))
    expect(isOver()).toBe(false)
    expect(reading()?.toLowerCase()).toContain(
      toys.features[0]?.missing[locale].toLowerCase(),
    )
    await answer(at('specialist'))
    expect(isOver()).toBe(true)
    expect(reading()).toContain('1,600')
  })

  it('lets an agent find and use every control', async () => {
    const agent = createAgent()
    const { isOver } = open(locale, toys)
    for (const { label, component, ref } of agent.snapshot())
      expect(label, `${component} ${ref} has no name`).toBeTruthy()
    const found = (start: string | undefined) => {
      const ref = agent
        .snapshot()
        .find(({ label }) => start && label?.startsWith(start))?.ref
      if (!ref) throw new Error(`Nothing starts with ${start}`)
      return ref
    }
    const { ok, error } = await agent.act({
      steps: [
        {
          ref: found(toys.features[0]?.label[locale]),
          action: 'setChecked',
          args: [true],
        },
        { ref: TEXT.minimum[locale], action: 'setValue', args: [90] },
      ],
    })
    expect(ok, error?.message).toBe(true)
    expect(isOver()).toBe(false)
  })
})

it('moves only for who did not ask for less motion', () => {
  const transition = () =>
    renderHook(() => useModelPickerLab({ spec: cars, locale: 'es' })).result
      .current.transition
  expect(transition()).toBe(FALL_TRANSITION)
  stubLessMotion()
  expect(transition()).toBe(STILL_TRANSITION)
})
