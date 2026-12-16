// @vitest-environment jsdom
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderToString } from 'react-dom/server'
import {
  afterEach,
  beforeAll,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest'

import { TraceInspectorLab } from '@/components/labs/trace-inspector-lab'
import { LOCALES } from '@/lib/i18n/constants'
import type { Locale } from '@/lib/i18n/types'
import { LAB_TEXT } from '@/lib/labs/constants'
import { TRACE_INSPECTOR_TEXT as TEXT } from '@/lib/labs/trace-inspector/constants'
import { stubBrowser, stubLessMotion } from '@/lib/testing/browser-stubs'
import { LAB_USES, labSample } from '@/lib/testing/lab-sample'

const spec = labSample('trace-inspector', 'evaluating-applications')

const USES = LAB_USES.flatMap(({ lesson, spec: use }) =>
  use.id === 'trace-inspector'
    ? LOCALES.map((locale) => ({ lesson, locale, use }))
    : [],
)

beforeAll(stubBrowser)
beforeEach(() => {
  // jsdom only says that it cannot scroll.
  vi.stubGlobal('scrollBy', () => {})
})
afterEach(() => {
  vi.unstubAllGlobals()
})

const open = (locale: Locale = 'en', use = spec) => {
  render(<TraceInspectorLab spec={use} locale={locale} />)
  const user = userEvent.setup()
  const steps = () =>
    within(screen.getByRole('list', { name: TEXT.steps[locale] })).getAllByRole(
      'button',
    )
  const step = (index: number): HTMLElement => {
    const found = steps()[index]
    if (!found) throw new Error(`No step ${index}`)
    return found
  }
  const parts = () =>
    screen.queryByRole('group', { name: TEXT.partQuestion[locale] })
  const part = (name: string | RegExp) => {
    const group = parts()
    if (!group) throw new Error('No parts on screen')
    return within(group).getByRole('button', { name })
  }
  const openCase = (id: string) => {
    const at = use.conversations.findIndex((item) => item.id === id)
    const radio = within(screen.getByRole('radiogroup')).getAllByRole('radio')
    return user.click(radio[at] ?? document.body)
  }
  const press = (name: string) =>
    user.click(screen.getByRole('button', { name }))
  return { user, steps, step, parts, part, openCase, press }
}

const reading = (locale: Locale = 'en'): string =>
  screen.getByText(LAB_TEXT.reading[locale]).nextElementSibling?.textContent ??
  ''

/** What the track and the month say to a reader who does not see them. */
const pictures = (): string[] =>
  [...document.querySelectorAll('[role=img]')].map(
    (item) => item.getAttribute('aria-label') ?? '',
  )

describe.each(USES)('the lab in $lesson, $locale', ({ locale, use }) => {
  it('is complete before any script runs', () => {
    const html = renderToString(
      <TraceInspectorLab spec={use} locale={locale} />,
    )
    const page = new DOMParser().parseFromString(html, 'text/html')
    const text = page.body.textContent
    for (const { request } of use.conversations)
      expect(text).toContain(request[locale])
    for (const { name, shows } of use.conversations[0]?.steps ?? []) {
      expect(text).toContain(name[locale])
      expect(text).toContain(shows[locale])
    }
    expect(text).toContain(TEXT.simulated[locale])
  })

  it('reaches the challenge one conversation after another', async () => {
    const { user, step, part, press } = open(locale, use)
    const atFirst = reading(locale)
    for (const [index, { broken }] of use.conversations.entries()) {
      expect(screen.queryByText(use.finding[locale])).toBeNull()
      if (broken) {
        await user.click(step(broken.step))
        const right = use.parts.find(({ id }) => id === broken.part)
        await user.click(part(right?.label[locale] ?? ''))
      } else await press(TEXT.allWell[locale])
      if (index < use.conversations.length - 1)
        await press(TEXT.another[locale])
    }
    screen.getByText(`${LAB_TEXT.goalReached[locale]}.`)
    screen.getByText(use.finding[locale])
    await press(LAB_TEXT.restart[locale])
    expect(screen.queryByText(use.finding[locale])).toBeNull()
    expect(reading(locale)).toBe(atFirst)
  }, 20_000)
})

describe('marking a step', () => {
  it('points back from a consequence, then asks what to repair', async () => {
    const { user, step, parts, openCase } = open()
    await openCase('move')
    expect(parts()).toBeNull()
    await user.click(step(2))
    expect(reading()).toBe(TEXT.cameLater.en)
    expect(step(2).textContent).toContain('Consequence')
    expect(step(2).getAttribute('aria-disabled')).toBe('true')
    expect(parts()).toBeNull()
    await user.click(step(1))
    expect(step(1).textContent).toContain('Failed here')
    expect(pictures()[0]).toBe(
      'The track is broken at stop 2, and the train came off it there.',
    )
    expect(parts()).not.toBeNull()
    expect(screen.queryByRole('button', { name: TEXT.allWell.en })).toBeNull()
  })

  it('leaves the track at stop 1 when only a later step was marked', async () => {
    const { user, step, openCase } = open()
    await openCase('child')
    await user.click(step(2))
    expect(pictures()[0]).toContain('The train is at stop 1.')
  })

  it('rules out "Everything went well" where something failed', async () => {
    const { user, openCase } = open()
    await openCase('child')
    await user.click(screen.getByRole('button', { name: TEXT.allWell.en }))
    expect(reading()).toBe(TEXT.notAllWell.en)
    const ruled = screen.getByRole('button', {
      name: /^Everything went well ?\(not the answer\)$/,
    })
    expect(ruled.getAttribute('aria-disabled')).toBe('true')
    expect(document.activeElement).toBe(ruled)
  })

  it('writes the name of a tool as code', () => {
    const { step } = open('es')
    const code = step(1).querySelector('code')
    expect(code?.textContent).toBe('confirm_appointment')
    expect(code?.getAttribute('translate')).toBe('no')
  })
})

describe('choosing a part', () => {
  it('changes the month only with the right one', async () => {
    const { user, step, part, openCase } = open()
    await openCase('child')
    await user.click(step(1))
    await user.click(part('The prompt'))
    expect(reading()).toMatch(
      /^With that change, this conversation turns out the same\. The answer was/,
    )
    screen.getByText('640 of 1,000 (64%)')
    part(/^The prompt ?\(not the answer\)$/)
    await user.click(part('The search'))
    screen.getByText('750 of 1,000 (75%)')
    screen.getByText('$375 a month')
    expect(pictures()).toEqual([
      'The track is repaired at stop 2, and the train reached the end.',
      'The month as 100 marks. The 75 filled ones are the conversations that finish. 110 like this one.',
    ])
    screen.getByText('110 like this one')
  })

  it('brings the month into view when it fills, and not before', async () => {
    const shown = vi.spyOn(Element.prototype, 'scrollIntoView')
    const { user, step, part, openCase } = open()
    await openCase('child')
    await user.click(step(1))
    await user.click(part('The prompt'))
    expect(shown).not.toHaveBeenCalled()
    await user.click(part('The search'))
    expect(shown).toHaveBeenCalledOnce()
    const [month] = shown.mock.contexts
    expect(month).toBeInstanceOf(HTMLElement)
    expect((month as HTMLElement).textContent).toContain('750 of 1,000 (75%)')
    // Opening it again, already solved, leaves the page where it is.
    await openCase('move')
    await openCase('child')
    expect(shown).toHaveBeenCalledOnce()
    shown.mockRestore()
  })

  it('does nothing when the right one is pressed again', async () => {
    const { user, step, part, openCase } = open()
    await openCase('child')
    await user.click(step(1))
    await user.click(part('The search'))
    const right = part(/^The search ?\(right answer\)$/)
    expect(right.getAttribute('aria-disabled')).toBe('true')
    await user.click(right)
    screen.getByText('750 of 1,000 (75%)')
  })
})

describe('moving between conversations', () => {
  it('keeps what was found in each one', async () => {
    const { user, step, parts, openCase } = open()
    await openCase('cancel')
    await user.click(step(2))
    await openCase('nine')
    expect(step(2).textContent).not.toContain('Failed here')
    expect(parts()).toBeNull()
    await openCase('cancel')
    expect(step(2).textContent).toContain('Failed here')
    expect(parts()).not.toBeNull()
  })

  it('takes focus to the question of the next one', async () => {
    const { press } = open()
    await press(TEXT.allWell.en)
    await press(TEXT.another.en)
    expect(document.activeElement?.textContent).toBe(TEXT.stepQuestion.en)
    const checked = document.querySelector('[role=radio][aria-checked=true]')
    expect(checked?.closest('label')?.textContent).toContain(
      'Do you cut the hair of a three-year-old?',
    )
  })
})

describe('with the keyboard alone', () => {
  it('goes from a step to its repair and to the next conversation', async () => {
    const { user, step, parts, openCase } = open()
    await openCase('child')
    await user.tab()
    expect(document.activeElement).toBe(step(0))
    await user.tab()
    await user.keyboard('{Enter}')
    // The other steps leave the order, so the parts come next.
    expect(document.activeElement).toBe(step(1))
    while (document.activeElement?.textContent !== 'The search') {
      await user.tab()
      expect(parts()?.contains(document.activeElement)).toBe(true)
    }
    await user.keyboard(' ')
    expect(reading()).toContain('With that change, 750 of 1,000 now finish.')
    await user.tab()
    expect(document.activeElement?.textContent).toBe(TEXT.another.en)
    await user.keyboard('{Enter}')
    expect(document.activeElement?.textContent).toBe(TEXT.stepQuestion.en)
    await user.tab()
    expect(document.activeElement).toBe(step(0))
  })
})

describe('with less motion', () => {
  it('shows the failure at once', async () => {
    stubLessMotion()
    const { user, step, openCase } = open()
    await openCase('child')
    await user.click(step(1))
    await vi.waitFor(() => {
      const runs = [
        ...document.querySelectorAll<HTMLElement>('[style*="--at"]'),
      ]
      const places = runs
        .filter((item) => item.querySelector('[style*="--at"]'))
        .map((item) => Number(item.style.getPropertyValue('--at')))
      expect(places).toHaveLength(2)
      for (const place of places) expect(place).toBeCloseTo(100 / 3)
    })
  })
})
