// @vitest-environment jsdom
import { act, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createAgent } from '@ui-sdk/react/agent'
import { renderToString } from 'react-dom/server'
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'

import { AgentLoopLab } from '@/components/labs/agent-loop-lab'
import { formatMoney } from '@/lib/format/utils'
import { LOCALES } from '@/lib/i18n/constants'
import type { Locale } from '@/lib/i18n/types'
import { fillText } from '@/lib/i18n/utils'
import { AGENT_LOOP_TEXT, LETTERS } from '@/lib/labs/agent-loop/constants'
import { LAB_TEXT } from '@/lib/labs/constants'
import type { AgentLoopSpec } from '@/lib/labs/schema'
import { stubBrowser } from '@/lib/testing/browser-stubs'
import { labSample } from '@/lib/testing/lab-sample'

type Moving = { onUpdate: (at: number) => void; onComplete: () => void }

/** A lap on its way, which a test moves by hand instead of waiting for it. */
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

const avocados = labSample('agent-loop', 'agentic-ai')
const wedding = labSample('agent-loop', 'agents-in-practice')

type Action =
  'start' | 'startAgain' | 'change' | 'next' | 'previous' | 'reject' | 'approve'

const open = (spec: AgentLoopSpec, locale: Locale) => {
  render(<AgentLoopLab spec={spec} locale={locale} />)
  const user = userEvent.setup()
  const say = AGENT_LOOP_TEXT
  const cost = spec.tools.find((tool) => tool.cost)?.cost ?? 0
  const button = (action: Action) =>
    screen.queryByRole('button', {
      name: fillText(say[action][locale], {
        cost: formatMoney(cost, locale, 0),
      }),
    })
  const press = async (action: Action) => {
    const target = button(action)
    if (!target) throw new Error(`There is no button to ${action}`)
    await user.click(target)
  }
  const toolName = (id: string) => {
    const index = spec.tools.findIndex((tool) => tool.id === id)
    return fillText(say.toolName[locale], {
      letter: LETTERS[index] ?? '',
      name: spec.tools[index]?.name[locale] ?? '',
    })
  }
  return {
    user,
    button,
    press,
    toolName,
    /** Takes the limit of laps to its end. */
    allowAll: async () => {
      screen.getByRole('slider', { name: say.laps[locale] }).focus()
      await user.keyboard('{End}')
    },
    spend: (limit: number) =>
      user.click(
        within(
          screen.getByRole('radiogroup', { name: say.spend[locale] }),
        ).getByRole('radio', {
          name:
            limit === 0 ? say.nothing[locale] : formatMoney(limit, locale, 0),
        }),
      ),
    flip: (id: string) =>
      user.click(screen.getByRole('switch', { name: toolName(id) })),
    /** Goes on until the button forward has nowhere to go. */
    goOn: async () => {
      for (let lap = 0; lap < 12; lap += 1) {
        if (button('next')?.hasAttribute('data-disabled')) return
        await press('next')
      }
    },
  }
}

/** The two sizes of the drawing, of which a page shows one. */
const pictures = () =>
  screen.getAllByRole('img').map((image) => image.getAttribute('aria-label'))

const reading = (locale: Locale) =>
  screen
    .getByText(LAB_TEXT.reading[locale])
    .nextElementSibling?.textContent?.replaceAll('\u00a0', ' ')

const isMet = (locale: Locale) =>
  screen.queryByText(`${LAB_TEXT.goalReached[locale]}.`) !== null

const record = (locale: Locale) =>
  within(
    screen.getByRole('list', { name: AGENT_LOOP_TEXT.record[locale] }),
  ).getAllByRole('listitem')

describe.each(LOCALES)('AgentLoopLab in %s', (locale) => {
  const say = AGENT_LOOP_TEXT

  it.each([avocados, wedding])(
    'has the goal, the tools and the limits before any script runs',
    (spec) => {
      const html = renderToString(<AgentLoopLab spec={spec} locale={locale} />)
      const page = new DOMParser().parseFromString(html, 'text/html').body
      expect(page.textContent).toContain(spec.goal[locale])
      expect(page.textContent).toContain(say.start[locale])
      for (const { name } of spec.tools)
        expect(page.textContent).toContain(name[locale])
    },
  )

  it.each([
    ['avocados', avocados, 4],
    ['wedding', wedding, 6],
  ] as const)('takes the %s from start to goal', async (_, spec, laps) => {
    const { press, allowAll, spend, goOn } = open(spec, locale)
    await allowAll()
    await spend(0)
    await press('start')
    await goOn()
    expect(screen.queryByText(say.good[locale])).toBeNull()
    await press('approve')
    expect(isMet(locale)).toBe(false)
    await goOn()
    expect(screen.getByText(say.good[locale])).toBeTruthy()
    expect(isMet(locale)).toBe(true)
    // Every lap and the ending, the latest first.
    expect(record(locale)).toHaveLength(laps + 1)
    expect(record(locale).at(-1)?.textContent).toMatch(/^1/)
    expect(reading(locale)).toContain(spec.endings.at(-1)?.text[locale])
    expect(reading(locale)).toContain(
      fillText(say.readUsed[locale], {
        at: laps,
        max: spec.laps.max,
      }).replaceAll('\u00a0', ' '),
    )
  })

  it('spends alone under the limit, and says so', async () => {
    const { press, allowAll, goOn, button } = open(wedding, locale)
    await allowAll()
    await press('start')
    for (let lap = 1; lap < 4; lap += 1) await press('next')
    expect(button('approve')).toBeNull()
    expect(reading(locale)).toContain(
      fillText(say.byNobody[locale], {
        cost: formatMoney(65, locale, 0),
        limit: formatMoney(100, locale, 0),
      }),
    )
    await goOn()
    expect(screen.getByText(say.bad[locale])).toBeTruthy()
    expect(isMet(locale)).toBe(false)
  })

  it('makes a wrong promise without the road', async () => {
    const { press, flip, goOn } = open(avocados, locale)
    await flip('road')
    await press('start')
    await goOn()
    expect(screen.getByText(say.bad[locale])).toBeTruthy()
    expect(reading(locale)).toContain('17:00')
    expect(reading(locale)).toContain(avocados.tools[1]?.name[locale])
    expect(pictures()[0]).toContain(say.isSkipped[locale])
  })

  it('tries a tool that fails twice', async () => {
    const { user, press, allowAll, spend, goOn, toolName } = open(
      wedding,
      locale,
    )
    await allowAll()
    await spend(0)
    await user.click(
      within(
        screen.getByRole('radiogroup', { name: toolName('trucks') }),
      ).getByRole('radio', { name: say.fails[locale] }),
    )
    await press('start')
    await press('next')
    await press('next')
    expect(reading(locale)).toContain(say.once[locale])
    await press('next')
    expect(reading(locale)).toContain(say.twice[locale])
    await goOn()
    await press('reject')
    expect(reading(locale)).toContain(wedding.tools[3]?.name[locale])
    await goOn()
    expect(screen.getByText(say.limited[locale])).toBeTruthy()
  })
})

it('draws the same loop at both sizes', async () => {
  const { press } = open(avocados, 'en')
  await press('start')
  const [phone, wide] = pictures()
  expect(phone).toBeTruthy()
  expect(wide).toBe(phone)
})

it('goes back through the laps without losing the answer', async () => {
  const { press, spend, allowAll, goOn, button } = open(avocados, 'en')
  await allowAll()
  await spend(0)
  await press('start')
  await goOn()
  await press('approve')
  await press('previous')
  expect(record('en')).toHaveLength(2)
  await press('next')
  expect(button('approve')).toBeNull()
  expect(reading('en')).toContain('You approved $180.')
})

it('starts again from the first lap and asks again', async () => {
  const { press, spend, allowAll, goOn, button } = open(avocados, 'en')
  await allowAll()
  await spend(0)
  await press('start')
  await goOn()
  await press('approve')
  await goOn()
  await press('startAgain')
  expect(record('en')).toHaveLength(1)
  await goOn()
  expect(button('approve')).toBeTruthy()
  expect(isMet('en')).toBe(true)
})

it('goes back to before the start when a setting changes', async () => {
  const { press, spend, flip, goOn, button } = open(avocados, 'en')
  await press('start')
  await goOn()
  expect(screen.getByText('Endings seen: 1 of 8')).toBeTruthy()
  await flip('message')
  expect(button('start')).toBeTruthy()
  expect(reading('en')).toBe(
    'The agent’s tools: 3. Rounds at most: 2. It may spend up to $500 without asking.',
  )
  await spend(0)
  expect(reading('en')).toContain('It must ask before it spends anything.')
  expect(screen.getByText('Endings seen: 1 of 8')).toBeTruthy()
})

it('ends at once, with no laps, when the agent has no tools', async () => {
  const { press, flip, button } = open(avocados, 'en')
  for (const { id } of avocados.tools) await flip(id)
  await press('start')
  expect(record('en')).toHaveLength(1)
  expect(screen.getByText('It ended badly.')).toBeTruthy()
  expect(button('next')?.hasAttribute('data-disabled')).toBe(true)
  expect(document.body.innerHTML).not.toContain('NaN')
})

it('works with the keyboard alone, and the focus never gets lost', async () => {
  const { user } = open(wedding, 'en')
  const focused = () =>
    document.activeElement?.getAttribute('aria-label') ??
    document.activeElement?.textContent
  const tabTo = async (name: string) => {
    for (let step = 0; step < 20; step += 1) {
      await user.tab()
      const group = document.activeElement
        ?.closest('[role=radiogroup]')
        ?.getAttribute('aria-label')
      if (focused() === name || group === name) return
    }
    throw new Error(`Nothing called ${name} takes focus`)
  }
  await tabTo('Rounds at most')
  await user.keyboard('{End}')
  await tabTo('May spend without asking')
  await user.keyboard('{ArrowLeft}{ArrowLeft}')
  screen.getByRole('button', { name: 'Start' }).focus()
  await user.keyboard('{Enter}')
  expect(focused()).toBe('Next round')
  await user.keyboard('{Enter}{Enter}{Enter}')
  expect(reading('en')).toContain('is waiting for your answer')
  // The two answers come right after the stepper.
  expect(focused()).toBe('Next round')
  await user.tab()
  expect(focused()).toBe('Approve $65')
  await user.tab()
  expect(focused()).toBe('Reject')
  await user.tab({ shift: true })
  await user.keyboard('{Enter}')
  expect(focused()).toBe('Next round')
  await user.keyboard('{Enter}{Enter}{Enter}')
  expect(isMet('en')).toBe(true)
  await user.tab()
  expect(focused()).toBe('Start again')
  await user.tab()
  expect(focused()).toBe('Change tools and limits')
  await user.keyboard('{Enter}')
  expect(focused()).toBe('Start')
})

it('goes through the laps with the arrow keys on their slider', async () => {
  const { user, press, flip } = open(avocados, 'en')
  await flip('road')
  await press('start')
  screen.getByRole('slider', { name: 'Round' }).focus()
  await user.keyboard('{ArrowRight}')
  expect(screen.getByText('It ended badly.')).toBeTruthy()
  await user.keyboard('{ArrowLeft}')
  expect(screen.queryByText('It ended badly.')).toBeNull()
  expect(reading('en')).toContain('Round 1.')
})

it('takes the call round before it shows what came back', async () => {
  motion.still = false
  const { press } = open(avocados, 'en')
  await press('start')
  const tool = () => pictures()[0]?.match(/A\. Road status: ([^.]+)/)?.[1]
  const moveTo = (at: number) => act(() => motion.moving?.onUpdate(at))
  const reply = avocados.tools[0]?.result.en ?? ''
  const isHidden = () =>
    within(record('en')[0] ?? document.body)
      .getByText(reply)
      .parentElement?.className.includes('opacity-0')
  expect(tool()).toBe('available')
  expect(isHidden()).toBe(true)
  moveTo(0.5)
  expect(tool()).toBe('in use')
  moveTo(0.9)
  expect(tool()).toBe('used')
  expect(isHidden()).toBe(true)
  act(() => motion.moving?.onComplete())
  expect(isHidden()).toBe(false)
})

it('goes straight to the next lap when the reader does not wait', async () => {
  motion.still = false
  const { press } = open(avocados, 'en')
  await press('start')
  act(() => motion.moving?.onUpdate(0.5))
  await press('next')
  expect(pictures()[0]).toContain('A. Road status: used')
  act(() => motion.moving?.onUpdate(0.5))
  expect(pictures()[0]).toContain('B. Port schedule: in use')
})

it('shows a lap already done at once when the reader goes back', async () => {
  motion.still = false
  const { press } = open(avocados, 'en')
  await press('start')
  await press('next')
  expect(motion.moving).not.toBeNull()
  await press('previous')
  expect(motion.moving).toBeNull()
  expect(pictures()[0]).toContain('A. Road status: used')
})

it('stops a call on its way when the reader changes a setting', async () => {
  motion.still = false
  const { press, flip, button } = open(avocados, 'en')
  await press('start')
  act(() => motion.moving?.onUpdate(0.5))
  await flip('road')
  expect(motion.moving).toBeNull()
  expect(button('start')).toBeTruthy()
  expect(pictures()[0]).toContain('A. Road status: not available')
  expect(pictures()[0]).toContain('Rounds: 2.')
})

it(
  'lets an agent find and use every control',
  { timeout: 15_000 },
  async () => {
    const agent = createAgent()
    open(avocados, 'en')
    const named = () => {
      for (const { component, ref, label } of agent
        .snapshot()
        .filter((entry) => !entry.offPage && entry.component !== 'more'))
        expect(label, `${component} ${ref} has no name`).toBeTruthy()
    }
    named()
    const start = await agent.act({
      steps: [
        { ref: 'Rounds at most', action: 'setValue', args: [6] },
        {
          ref: 'May spend without asking',
          action: 'setValue',
          args: ['Nothing'],
        },
        { ref: 'Start', action: 'press' },
      ],
    })
    expect(start.ok, start.error?.message).toBe(true)
    for (const ref of [
      'Next round',
      'Next round',
      'Approve $180',
      'Next round',
      'Next round',
    ]) {
      const result = await agent.act({ steps: [{ ref, action: 'press' }] })
      expect(result.ok, result.error?.message).toBe(true)
    }
    named()
    await waitFor(() => expect(isMet('en')).toBe(true))
  },
)
