// @vitest-environment jsdom
import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createAgent } from '@ui-sdk/react/agent'
import { renderToString } from 'react-dom/server'
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'

import { RetentionTimelineLab } from '@/components/labs/retention-timeline-lab'
import { LOCALES } from '@/lib/i18n/constants'
import type { Locale } from '@/lib/i18n/types'
import { LAB_TEXT } from '@/lib/labs/constants'
import { RETENTION_TIMELINE_TEXT as TEXT } from '@/lib/labs/retention-timeline/constants'
import { stubBrowser, stubLessMotion } from '@/lib/testing/browser-stubs'
import { labSample } from '@/lib/testing/lab-sample'

const spec = labSample('retention-timeline', 'data-governance')

beforeAll(stubBrowser)
afterEach(() => vi.unstubAllGlobals())

/** Still unless a test is about the motion, so the band is at its end. */
const open = (locale: Locale = 'en', motion: 'still' | 'moving' = 'still') => {
  if (motion === 'still') stubLessMotion()
  const { container } = render(
    <RetentionTimelineLab spec={spec} locale={locale} />,
  )
  const user = userEvent.setup()
  // Two sliders delete, so each one is looked for in its group.
  const track = (index: number) =>
    within(
      screen.getByRole('group', { name: spec.tracks[index]?.name[locale] }),
    )
  const choice = (list: typeof spec.places | typeof spec.routes, id: string) =>
    list.find((item) => item.id === id)?.name[locale]
  return {
    user,
    container,
    archive: () =>
      track(0).getByRole('slider', { name: TEXT.archiveAfter[locale] }),
    erase: () =>
      track(0).getByRole('slider', { name: TEXT.deleteAfter[locale] }),
    forget: () =>
      track(1).getByRole('slider', { name: TEXT.deleteAfter[locale] }),
    record: () =>
      screen.getByRole('switch', { name: spec.record.label[locale] }),
    place: (id: string) =>
      screen.getByRole('radio', { name: choice(spec.places, id) }),
    route: (id: string) =>
      screen.queryByRole('radio', { name: choice(spec.routes, id) }),
    press: async (control: HTMLElement, keys: string) => {
      act(() => control.focus())
      await user.keyboard(keys)
    },
    picture: (index: number) =>
      screen.getAllByRole('img')[index]?.getAttribute('aria-label'),
    reading: () =>
      screen.getByText(LAB_TEXT.reading[locale]).nextElementSibling
        ?.textContent,
    goalMet: () => screen.queryByText(`${LAB_TEXT.goalReached[locale]}.`),
    restart: () =>
      screen.getByRole('button', { name: LAB_TEXT.restart[locale] }),
  }
}

const said = (control: HTMLElement) => control.getAttribute('aria-valuetext')

describe.each(LOCALES)('RetentionTimelineLab in %s', (locale) => {
  it('is complete before any script runs', () => {
    const html = renderToString(
      <RetentionTimelineLab spec={spec} locale={locale} />,
    )
    const page = new DOMParser().parseFromString(html, 'text/html').body
    for (const { text, why } of spec.rules) {
      expect(page.textContent).toContain(text[locale])
      expect(page.textContent).toContain(why[locale])
    }
    expect(page.querySelectorAll('[role=img]')).toHaveLength(3)
    const lines = [...page.querySelectorAll('path[pathLength]')]
    expect(lines.length).toBeGreaterThan(0)
    for (const line of lines)
      expect(line.getAttribute('stroke-dasharray')).not.toMatch(/^0/)
    expect(html).not.toMatch(/undefined|NaN|\{\w+\}/)
  })

  it('gets from the start to the goal by keyboard, and starts over', async () => {
    const lab = open(locale)
    const { press, goalMet, reading, restart } = lab
    expect(goalMet()).toBeNull()
    expect(restart().getAttribute('aria-disabled')).toBe('true')

    await press(lab.archive(), '{ArrowLeft>2/}')
    await press(lab.erase(), '{ArrowLeft>2/}')
    await press(lab.record(), ' ')
    await press(lab.forget(), '{Home}{ArrowRight}')
    expect(goalMet()).toBeNull()
    await press(lab.place('frankfurt'), '{Tab}{ArrowDown}')
    expect(goalMet()?.parentElement?.textContent).toContain(
      spec.finding[locale],
    )
    expect(reading()).toContain(spec.routes[1]?.name[locale])

    await press(restart(), '{Enter}')
    expect(goalMet()).toBeNull()
    expect(document.activeElement).toBe(restart())
    expect(said(lab.archive())).toBe(TEXT.never[locale])
  })
})

it('moves a date only to the stops of its slider', async () => {
  const { press, archive } = open()
  const seen: (string | null)[] = []
  act(() => archive().focus())
  for (const key of ['ArrowLeft', 'ArrowLeft', 'Home', 'ArrowLeft', 'End']) {
    await press(archive(), `{${key}}`)
    seen.push(said(archive()))
  }
  expect(seen).toEqual(['5 years', '2 years', '90 days', '90 days', 'never'])
})

it('takes the other date along and says so', async () => {
  const { press, archive, erase, reading, picture } = open()
  await press(archive(), '{ArrowLeft>2/}')
  await press(erase(), '{Home}')
  expect(said(erase())).toBe('1 year')
  expect(said(archive())).toBe('90 days')
  expect(reading()).toContain('“Archive after” moved to 90 days')
  expect(picture(0)).toContain(
    'at hand until 90 days; in the archive until 1 year; then deleted',
  )
})

it('gives the other date back when the same keys make room again', async () => {
  const { press, archive, erase, reading } = open()
  await press(erase(), '{ArrowLeft>2/}')
  await press(archive(), '{ArrowLeft}')
  expect([said(archive()), said(erase())]).toEqual(['5 years', '6 years'])
  expect(reading()).toContain('so “Delete after” moved to 6 years')
  await press(archive(), '{ArrowLeft}')
  expect([said(archive()), said(erase())]).toEqual(['2 years', '5 years'])
  expect(reading()).toContain('“Delete after” went back to 5 years')
})

it('names what the band draws, also where the band has no room', async () => {
  const { press, erase } = open('es')
  await press(erase(), '{ArrowLeft}')
  const key = screen
    .getByText(TEXT.legend.es)
    .parentElement?.querySelectorAll('li')
  expect([...(key ?? [])].map((item) => item.textContent)).toEqual([
    'a mano',
    'archivo',
    'borrado',
  ])
})

it('needs the record on before any date of the conversations helps', async () => {
  const { user, press, forget, record, reading, picture } = open()
  await press(forget(), '{Home}{ArrowRight}')
  expect(said(forget())).toBe('60 days')
  expect(reading()).toContain('So no date meets rule 4.')
  expect(picture(1)).toContain('nothing is kept, because logging is off')
  await user.click(record())
  expect(reading()).toMatch(/^Rule 4 is now met/)
  await user.click(record())
  expect(reading()).toMatch(/^Rule 4 is no longer met/)
})

it('breaks the rule about the place in two ways', async () => {
  const { user, place, route, reading, picture } = open()
  const click = async (control: HTMLElement | null) => {
    if (!control) throw new Error('The choice is not there')
    await user.click(control)
  }
  await click(route('geographic'))
  expect(reading()).toMatch(/^Rule 5 is now met/)
  await click(place('sao-paulo'))
  expect(route('geographic')).toBeNull()
  expect(reading()).toContain('is not offered in South America (São Paulo)')
  await click(route('same'))
  expect(reading()).toContain('Rule 5 is still not met')
  expect(picture(2)).toContain('outside the “European Union” area')
  await click(place('ireland'))
  expect(reading()).toMatch(/^Rule 5 is now met/)
})

it('keeps the goal after a later change', async () => {
  const lab = open()
  await lab.press(lab.archive(), '{ArrowLeft>2/}')
  await lab.press(lab.erase(), '{ArrowLeft}')
  await lab.press(lab.record(), ' ')
  await lab.press(lab.forget(), '{ArrowLeft>2/}')
  await lab.press(lab.place('frankfurt'), '{Tab}{ArrowDown}')
  expect(lab.goalMet()).toBeTruthy()
  await lab.press(lab.forget(), '{End}')
  expect(lab.reading()).toMatch(/^Rule 4 is no longer met/)
  expect(lab.goalMet()).toBeTruthy()
})

it('takes a drag as one change, judged when the finger lifts', async () => {
  const agent = createAgent()
  const lab = open()
  const hold = { isPrimary: true, button: 0 }
  // The agent moves a slider without a key, as a finger does between two events.
  const pass = async (control: HTMLElement, value: number) => {
    const [of, label] = [
      control.closest('[role=group]')?.querySelector('h4')?.textContent,
      control.getAttribute('aria-label'),
    ]
    const refs = agent.snapshot().filter((item) => item.label === label)
    const ref = refs[of === spec.tracks[1]?.name.en ? 1 : 0]?.ref ?? ''
    const { ok, error } = await agent.act({
      steps: [{ ref, action: 'setValue', args: [value] }],
    })
    expect(ok, error?.message).toBe(true)
  }
  await lab.press(lab.archive(), '{ArrowLeft>2/}')
  await lab.press(lab.record(), ' ')
  await lab.press(lab.forget(), '{ArrowLeft>2/}')
  await lab.press(lab.place('frankfurt'), '{Tab}{ArrowDown}')

  fireEvent.pointerDown(lab.erase(), hold)
  await pass(lab.erase(), 6)
  expect(lab.goalMet()).toBeNull()
  await pass(lab.erase(), 4)
  expect(said(lab.archive())).toBe('90 days')
  expect(lab.reading()).toContain('Rule 1 is no longer met')
  await pass(lab.erase(), 6)
  // Back over 5 years, the archive is where it was when the drag began.
  expect(said(lab.archive())).toBe('2 years')
  expect(lab.reading()).toMatch(/^All 5 rules/)
  expect(lab.goalMet()).toBeNull()
  fireEvent.pointerUp(lab.erase(), hold)
  expect(lab.goalMet()).toBeTruthy()
})

it('keeps the room of both words, so no line breaks under a finger', async () => {
  const { press, archive } = open()
  const room = () =>
    [...document.querySelectorAll('summary')].map(
      (summary) => summary.textContent,
    )
  const said = (word: 'met' | 'missing') =>
    screen.queryAllByText(TEXT[word].en, {
      ignore: '[aria-hidden=true], .invisible',
    }).length
  const before = room()
  expect([said('met'), said('missing')]).toEqual([1, 4])
  await press(archive(), '{ArrowLeft>2/}')
  expect(room()).toEqual(before)
  expect([said('met'), said('missing')]).toEqual([2, 3])
})

it('opens the reason of a rule', async () => {
  const { user } = open()
  const [first] = spec.rules
  const summary = screen
    .getByText(first?.text.en ?? '', { exact: false })
    .closest('summary')
  if (!summary) throw new Error('The rule has no reason to open')
  expect(summary.closest('details')?.open).toBe(false)
  await user.click(summary)
  expect(summary.closest('details')?.open).toBe(true)
})

describe('the band, when a date moves', () => {
  const lineOf = (container: HTMLElement) =>
    container.querySelector<SVGElement>('[role=img] .stroke-signal.stroke-2')
      ?.style.transform

  it('slides there, and the words do not wait', async () => {
    const { container, press, archive, reading } = open('en', 'moving')
    const before = lineOf(container)
    await press(archive(), '{ArrowLeft>2/}')
    expect(reading()).toMatch(/^Rule 2 is now met/)
    await waitFor(() => expect(lineOf(container)).not.toBe(before))
  })

  it('is there at once when motion is reduced', async () => {
    const { container, press, archive } = open()
    const before = lineOf(container)
    await press(archive(), '{ArrowLeft>2/}')
    await waitFor(() => expect(lineOf(container)).not.toBe(before))
    const at = lineOf(container)
    await act(() => new Promise((resolve) => setTimeout(resolve, 100)))
    expect(lineOf(container)).toBe(at)
  })
})

it('lets an agent find and use every control', async () => {
  const agent = createAgent()
  const { route, reading } = open()
  for (const { label, component, ref } of agent.snapshot())
    expect(label, `${component} ${ref}`).toBeTruthy()
  const { ok, error } = await agent.act({
    steps: [{ ref: TEXT.archiveAfter.en, action: 'setValue', args: [5] }],
  })
  expect(ok, error?.message).toBe(true)
  expect(reading()).toMatch(/^Rule 2 is now met/)
  expect(route('global')).toBeTruthy()
})
