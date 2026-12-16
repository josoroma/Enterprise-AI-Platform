// @vitest-environment jsdom
import { act, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createAgent } from '@ui-sdk/react/agent'
import { renderToString } from 'react-dom/server'
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'

import { ErrorReportLab } from '@/components/labs/error-report-lab'
import { LOCALES } from '@/lib/i18n/constants'
import type { Locale } from '@/lib/i18n/types'
import { LAB_TEXT, OFF } from '@/lib/labs/constants'
import { ERROR_REPORT_TEXT } from '@/lib/labs/error-report/constants'
import { honestSheet } from '@/lib/labs/error-report/issues'
import type { ErrorReportSpec } from '@/lib/labs/error-report/schema'
import { keepDates } from '@/lib/labs/error-report/view'
import { stubBrowser } from '@/lib/testing/browser-stubs'
import { labSample } from '@/lib/testing/lab-sample'

type Moving = { onUpdate: (at: number) => void; onComplete: () => void }

/** A trip on its way, which a test moves by hand instead of waiting for it. */
const motion = vi.hoisted(() => ({
  still: true,
  moving: null as Moving | null,
}))

vi.mock('motion/react', () => ({
  animate: (_from: number, _to: number, moving: Moving) => {
    motion.moving = moving
    return {
      stop: () => {
        motion.moving = null
      },
    }
  },
}))

vi.mock('@/hooks/use-less-motion', () => ({
  useLessMotion: () => motion.still,
}))

beforeAll(stubBrowser)
afterEach(() => {
  motion.still = true
  motion.moving = null
})

const hotels = labSample('error-report', 'tool-errors')
const drought = labSample('error-report', 'error-propagation')
const SAY = ERROR_REPORT_TEXT

const open = (spec: ErrorReportSpec, locale: Locale) => {
  render(<ErrorReportLab spec={spec} locale={locale} />)
  const user = userEvent.setup()
  const flip = (name: string) =>
    user.click(screen.getByRole('switch', { name }))
  const choose = (field: string, option: string) =>
    user.click(
      within(screen.getByRole('radiogroup', { name: field })).getByRole(
        'radio',
        { name: option },
      ),
    )
  return {
    user,
    flip,
    choose,
    flipFlag: () => flip(`${spec.flag.name}: ${spec.flag.on}`),
    /** Writes the whole result of a case: every field, and all true. */
    solve: async (id: string) => {
      const item = spec.cases.find((one) => one.id === id)
      if (!item) throw new Error(`There is no case ${id}`)
      const { isFlagged, values } = honestSheet(spec, item)
      if (!isFlagged) return flip(`${spec.flag.name}: ${spec.flag.on}`)
      for (const field of spec.fields) {
        const value = values[field.id] ?? OFF
        if (field.kind === 'text') await flip(field.name)
        else
          await choose(
            field.name,
            field.options.find((option) => option.id === value)?.code ?? '',
          )
      }
    },
  }
}

/** The two sizes of the drawing, of which a page shows one. */
const pictures = () =>
  screen.getAllByRole('img').map((image) => image.getAttribute('aria-label'))

const reading = (locale: Locale) =>
  screen.getByText(LAB_TEXT.reading[locale]).nextElementSibling?.textContent

const isMet = (locale: Locale) =>
  screen.queryByText(`${LAB_TEXT.goalReached[locale]}.`) !== null

describe.each(LOCALES)('ErrorReportLab in %s', (locale) => {
  it.each([hotels, drought])(
    'has the case, the result and the roads before any script runs',
    (spec) => {
      const html = renderToString(
        <ErrorReportLab spec={spec} locale={locale} />,
      )
      const page = new DOMParser().parseFromString(html, 'text/html').body
      expect(page.textContent).toContain(
        keepDates(spec.cases[0]?.happened[locale] ?? ''),
      )
      expect(page.textContent).toContain(spec.sender)
      for (const { name } of spec.fields)
        expect(page.textContent).toContain(name)
      for (const { label } of spec.moves)
        expect(page.textContent).toContain(label[locale])
    },
  )

  it.each([
    ['hotels', hotels],
    ['drought', drought],
  ] as const)('takes %s from start to goal', async (_, spec) => {
    const { user, solve } = open(spec, locale)
    const another = () =>
      screen.queryByRole('button', { name: SAY.another[locale] })
    for (const [index, item] of spec.cases.entries()) {
      expect(isMet(locale)).toBe(false)
      expect(another()).toBeNull()
      await solve(item.id)
      expect(reading(locale)).toContain(item.ends[item.right]?.says[locale])
      expect(reading(locale)).toContain(SAY.good[locale])
      const button = another()
      expect(button === null).toBe(index === spec.cases.length - 1)
      if (button) await user.click(button)
    }
    expect(isMet(locale)).toBe(true)
    expect(
      screen.getByText(spec.finding[locale], { exact: false }),
    ).toBeTruthy()

    await user.click(
      screen.getByRole('button', { name: LAB_TEXT.restart[locale] }),
    )
    expect(isMet(locale)).toBe(false)
    expect(reading(locale)).toContain(
      spec.cases[0]?.ends[spec.moves[1]?.id ?? '']?.says[locale],
    )
  })
})

it('draws the same roads at both sizes, and what closed each one', async () => {
  const { choose } = open(hotels, 'en')
  await choose('errorCategory', 'validation')
  await choose('isRetryable', 'false')
  const [narrow, wide] = pictures()
  expect(narrow).toBe(wide)
  expect(narrow).toContain('Repeats the same call (isRetryable)')
  expect(narrow).toContain('Open: Corrects the input.')
})

it('answers a wrong value at once, and lets the reader change it', async () => {
  const { choose } = open(hotels, 'en')
  await choose('errorCategory', 'business')
  expect(screen.getByText('Not what happened')).toBeTruthy()
  expect(reading('en')).toContain('that is not what happened')
  await choose('errorCategory', 'validation')
  expect(screen.queryByText('Not what happened')).toBeNull()
  await choose('errorCategory', 'Left out')
  expect(screen.getByText('What kind of problem is it?')).toBeTruthy()
})

it('shows a hidden failure as the empty answer it looks like', async () => {
  const { flipFlag } = open(hotels, 'en')
  await flipFlag()
  expect(screen.getByText('{"rooms": []}')).toBeTruthy()
  expect(screen.queryByRole('radiogroup', { name: 'errorCategory' })).toBeNull()
  expect(reading('en')).toContain('There are no rooms on March 7.')
  await flipFlag()
  expect(screen.getByRole('radiogroup', { name: 'errorCategory' })).toBeTruthy()
})

it('sends the result down the road before it shows the end', async () => {
  motion.still = false
  const { choose } = open(hotels, 'en')
  const end = () =>
    screen.getByText('The guest reads').closest('div')?.className ?? ''
  expect(end()).not.toContain('invisible')
  await choose('errorCategory', 'validation')
  expect(end()).toContain('invisible')
  act(() => motion.moving?.onUpdate(0.5))
  expect(end()).toContain('invisible')
  act(() => motion.moving?.onComplete())
  expect(end()).not.toContain('invisible')
})

it('does not wait for a trip before the next change', async () => {
  motion.still = false
  const { choose } = open(hotels, 'en')
  await choose('errorCategory', 'validation')
  act(() => motion.moving?.onUpdate(0.3))
  const first = motion.moving
  await choose('isRetryable', 'false')
  expect(motion.moving).not.toBe(first)
  expect(pictures()[0]).toContain('It takes this one: Corrects the input')
})

it('works with the keyboard alone, and the focus never gets lost', async () => {
  const { user } = open(hotels, 'en')
  const tabTo = async (name: string) => {
    for (let step = 0; step < 20; step += 1) {
      await user.tab()
      const here = document.activeElement
      const label =
        here?.closest('[role=radiogroup]')?.getAttribute('aria-label') ??
        here?.closest('label')?.textContent ??
        here?.textContent
      if (label === name) return
    }
    throw new Error(`Nothing called ${name} takes focus`)
  }
  await tabTo('errorCategory')
  await user.keyboard('{ArrowRight}{ArrowRight}')
  await tabTo('isRetryable')
  await user.keyboard('{ArrowRight}{ArrowRight}')
  await tabTo('message')
  await user.keyboard(' ')
  expect(reading('en')).toContain('A good move.')
  await tabTo('Solve another case')
  await user.keyboard('{Enter}')
  // The next thing to write comes right after it.
  expect(document.activeElement?.textContent).toContain('search_rooms')
  await user.tab()
  expect(document.activeElement?.getAttribute('role')).toBe('switch')
})

it('lets an agent find and use every control', async () => {
  const agent = createAgent()
  open(hotels, 'en')
  for (const { component, ref, label } of agent
    .snapshot()
    .filter((entry) => !entry.offPage && entry.component !== 'more'))
    expect(label, `${component} ${ref} has no name`).toBeTruthy()
  const result = await agent.act({
    steps: [
      { ref: 'errorCategory', action: 'setValue', args: ['validation'] },
      { ref: 'isRetryable', action: 'setValue', args: ['false'] },
      { ref: 'message', action: 'setChecked', args: [true] },
    ],
  })
  expect(result.ok, result.error?.message).toBe(true)
  expect(reading('en')).toContain('Two rooms are free on March 7.')
})
