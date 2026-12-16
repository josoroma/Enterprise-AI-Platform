// @vitest-environment jsdom
import { fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createAgent } from '@ui-sdk/react/agent'
import { renderToString } from 'react-dom/server'
import { beforeAll, describe, expect, it, vi } from 'vitest'

import { MessageLoopLab } from '@/components/labs/message-loop-lab'
import { LOCALES } from '@/lib/i18n/constants'
import type { Locale } from '@/lib/i18n/types'
import { fillText, pick } from '@/lib/i18n/utils'
import { LAB_TEXT } from '@/lib/labs/constants'
import {
  MESSAGE_LOOP_TEXT,
  MOVE_TEXT,
  SHEETS,
} from '@/lib/labs/message-loop/constants'
import type { Move } from '@/lib/labs/message-loop/types'
import { stubBrowser } from '@/lib/testing/browser-stubs'
import { labSample } from '@/lib/testing/lab-sample'

vi.mock('@/hooks/use-less-motion', () => ({ useLessMotion: () => true }))

beforeAll(stubBrowser)

const spec = labSample('message-loop', 'agentic-loop')

const open = (locale: Locale) => {
  const { container } = render(<MessageLoopLab spec={spec} locale={locale} />)
  const button = (move: Move) =>
    screen.getByRole('button', {
      name: (name) =>
        name.startsWith(fillText(pick(MOVE_TEXT[move], locale), { n: 3 })),
    })
  return {
    button,
    press: (...moves: Move[]) => {
      for (const move of moves) fireEvent.click(button(move))
    },
    drawings: () => screen.getAllByRole('img'),
    drawing: () =>
      screen.getAllByRole('img')[0]?.getAttribute('aria-label') ?? '',
    reading: () =>
      [...container.querySelectorAll('[aria-live]')].at(-1)?.textContent ?? '',
    goal: () => screen.queryByText(`${pick(LAB_TEXT.goalReached, locale)}.`),
  }
}

describe.each(LOCALES)('the lab in %s', (locale) => {
  it('takes the answer to the customer by following `stop_reason`', () => {
    const { press, drawing, reading, goal, drawings } = open(locale)
    expect(drawings()).toHaveLength(Object.keys(SHEETS).length)
    expect(goal()).toBeNull()
    press('run')
    expect(reading()).toContain(pick(MESSAGE_LOOP_TEXT.right, locale))
    expect(reading()).toContain('find_part')
    press('run', 'run')
    expect(goal()).toBeNull()
    press('end')
    expect(goal()).not.toBeNull()
    expect(
      screen.getByText(spec.finding[locale], { exact: false }),
    ).toBeTruthy()
    expect(drawing()).toContain(
      fillText(pick(MESSAGE_LOOP_TEXT.sees, locale), {
        text: spec.responses[3]?.text[locale] ?? '',
      }),
    )
  })

  it('shows what the customer would read after ending too early', () => {
    const { press, button, drawing, reading, goal } = open(locale)
    press('run', 'run', 'end')
    const third = spec.responses[2]
    expect(reading()).toContain(pick(MESSAGE_LOOP_TEXT.wrong, locale))
    expect(reading()).toContain(third?.early?.[locale])
    expect(drawing()).toContain(
      fillText(pick(MESSAGE_LOOP_TEXT.sees, locale), {
        text: third?.text[locale] ?? '',
      }),
    )
    expect(goal()).toBeNull()
    // It can be tried again, and the mark says it was.
    const tried = pick(MESSAGE_LOOP_TEXT.tried, locale)
    expect(button('end').textContent).toContain(tried)
    expect(button('run').textContent).not.toContain(tried)
    press('run')
    expect(button('end').textContent).not.toContain(tried)
    expect(reading()).toContain(pick(MESSAGE_LOOP_TEXT.right, locale))
  })

  it.each<[Move, Move[]]>([
    ['continue', []],
    ['partial', ['run']],
    ['cap', ['run', 'run']],
    ['run', ['run', 'run', 'run']],
  ])('answers the mistake "%s" at once and in words', (move, before) => {
    const { press, reading, goal } = open(locale)
    press(...before)
    const read = reading()
    press(move)
    expect(reading()).not.toBe(read)
    expect(reading()).toContain(pick(MESSAGE_LOOP_TEXT.wrong, locale))
    expect(goal()).toBeNull()
  })
})

it('draws the list, with a result at the end of every wire', () => {
  const { press, drawings } = open('es')
  press('run', 'run')
  const wide = drawings().at(-1)
  if (!wide) throw new Error('There is no drawing')
  expect(within(wide).getAllByText('tool_result')).toHaveLength(3)
  expect(within(wide).getAllByText('check_stock')).toHaveLength(2)
  for (const { result } of spec.responses[1]?.calls ?? [])
    expect(within(wide).getByText(result.es)).toBeTruthy()
  expect(within(wide).getByText('stop_reason: "tool_use"')).toBeTruthy()
  expect(within(wide).getByText('5 mensajes')).toBeTruthy()
})

it('works with the keyboard, from start to goal and back', async () => {
  const user = userEvent.setup()
  const { button, goal, drawing } = open('en')
  const start = drawing()
  await user.tab()
  expect(document.activeElement).toBe(button('run'))
  // The right button keeps the focus while the responses go by.
  await user.keyboard('{Enter}{Enter}{Enter}')
  expect(document.activeElement).toBe(button('run'))
  await user.tab()
  await user.keyboard(' ')
  expect(goal()).not.toBeNull()
  const restart = screen.getByRole('button', { name: LAB_TEXT.restart.en })
  expect(document.activeElement).toBe(restart)
  await user.keyboard('{Enter}')
  expect(goal()).toBeNull()
  expect(drawing()).toBe(start)
  expect(document.activeElement).toBe(button('run'))
})

it('takes a double click as one choice', async () => {
  const user = userEvent.setup()
  const { button, drawing } = open('en')
  await user.dblClick(button('run'))
  expect(drawing()).toContain('3 messages')
})

it('is whole in the static page, with nothing hidden until it moves', () => {
  const page = new DOMParser().parseFromString(
    renderToString(<MessageLoopLab spec={spec} locale='es' />),
    'text/html',
  )
  expect(page.querySelectorAll('svg[role=img]')).toHaveLength(3)
  expect(page.body.innerHTML).not.toMatch(/opacity[:=]"?\s*0[;"]|undefined|NaN/)
})

it('can be used by an agent', async () => {
  const agent = createAgent()
  const { goal } = open('en')
  for (const { label, component, offPage } of agent.snapshot())
    if (!offPage && component !== 'more') expect(label).toBeTruthy()
  for (const move of ['run', 'run', 'run', 'end'] as const) {
    const result = await agent.act({
      steps: [{ ref: MOVE_TEXT[move].en, action: 'press' }],
    })
    expect(result.ok, result.error?.message).toBe(true)
  }
  expect(goal()).not.toBeNull()
})
