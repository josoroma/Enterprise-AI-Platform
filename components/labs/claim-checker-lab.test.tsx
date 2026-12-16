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

import { ClaimCheckerLab } from '@/components/labs/claim-checker-lab'
import { useClaimCheckerLab } from '@/hooks/use-claim-checker-lab'
import { LOCALES } from '@/lib/i18n/constants'
import type { Locale } from '@/lib/i18n/types'
import { CLAIM_CHECKER_TEXT } from '@/lib/labs/claim-checker/constants'
import { LAB_TEXT } from '@/lib/labs/constants'
import { stubLessMotion, stubPopover } from '@/lib/testing/browser-stubs'
import { labSample } from '@/lib/testing/lab-sample'

const trip = labSample('claim-checker', 'strengths-and-limits')
const bus = labSample('claim-checker', 'ai-threats-and-grounding')

const show = (spec = trip, locale: Locale = 'en') => {
  const { container } = render(<ClaimCheckerLab spec={spec} locale={locale} />)
  const text = (id: keyof typeof CLAIM_CHECKER_TEXT) =>
    CLAIM_CHECKER_TEXT[id][locale]
  const user = userEvent.setup()
  // jsdom has no container queries, so with scores the line over the buttons
  // is there twice: for a phone and for a wide lab. Either one works.
  const button = (name: string) => {
    const [first] = screen.getAllByRole('button', { name })
    if (!first) throw new Error(`No button named ${name}`)
    return first
  }
  const edit = (name: string) => {
    const [first] = screen.getAllByRole('radio', { name })
    if (!first) throw new Error(`No option named ${name}`)
    return first
  }
  const note = (letter: string) =>
    screen.getByRole('button', {
      name: new RegExp(`^(Note|Nota) ${letter}\\.`),
    })
  const claims = () => screen.getByRole('radiogroup', { name: text('claims') })
  const view = {
    container,
    user,
    button,
    note,
    edit,
    claim: (n: number) => {
      const radio = within(claims()).getAllByRole('radio')[n - 1]
      if (!radio) throw new Error(`No claim ${n}`)
      return radio
    },
    states: () =>
      [...claims().querySelectorAll('label')].map(
        (label) => label.querySelector('.text-sm')?.textContent,
      ),
    prompt: () => container.querySelector('[data-prompt]')?.textContent,
    reading: () =>
      screen.getByText(LAB_TEXT.reading[locale]).nextElementSibling
        ?.textContent ?? '',
    goal: () =>
      screen.getByText(/^(Challenge|Reto)( [a-z]+)?\.$/).closest('[aria-live]')
        ?.textContent ?? '',
    pictures: () =>
      screen
        .getAllByRole('img')
        .map((picture) => picture.getAttribute('aria-label')),
    /** Checks every claim, as a reader who never misses. */
    solve: async () => {
      for (const [index, { verdict, passage }] of spec.claims.entries()) {
        if (index > 0) await user.click(button(text('next')))
        await user.click(button(text(verdict)))
        const at = spec.passages.findIndex(({ id }) => id === passage)
        if (at >= 0) await user.click(note(String.fromCharCode(65 + at)))
      }
    },
  }
  return view
}

/** Where things would be, for jsdom, which has no layout. */
const stubLayout = () => {
  vi.stubGlobal(
    'ResizeObserver',
    class {
      private isTold = false
      constructor(private readonly report: () => void) {}
      // Once for all it watches, like the real one.
      observe() {
        if (this.isTold) return
        this.isTold = true
        queueMicrotask(() => act(this.report))
      }
      unobserve() {}
      disconnect() {}
    },
  )
  vi.spyOn(Element.prototype, 'getBoundingClientRect').mockReturnValue(
    new DOMRect(10, 20, 28, 28),
  )
}

beforeAll(stubPopover)
afterEach(() => {
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

// Some of these answer every claim, which takes a while on a busy computer.
describe('ClaimCheckerLab', { timeout: 20_000 }, () => {
  it.each(LOCALES)('is complete before scripts run: %s', (locale) => {
    for (const spec of [trip, bus]) {
      const html = renderToString(
        <ClaimCheckerLab spec={spec} locale={locale} />,
      )
      const page = new DOMParser().parseFromString(html, 'text/html')
      for (const { text } of [...spec.claims, ...spec.passages])
        expect(page.body.textContent).toContain(text[locale])
      expect(page.body.textContent).toContain(spec.question[locale])
      expect(html).not.toMatch(/undefined|NaN|\{\w+\}/)
      // No note waits for scripts to come in. The server writes one that does
      // as 0.001.
      expect(html).not.toContain('opacity:0.001')
      // Nothing gives an answer away, and the old source is a surprise.
      for (const { why } of spec.claims)
        expect(page.body.textContent).not.toContain(why[locale])
      if (spec.scores)
        expect(page.body.textContent).not.toContain(
          spec.scores.outdated.title[locale],
        )
    }
  })

  it('opens with every claim looking the same', () => {
    const { states, goal } = show()
    expect(new Set(states())).toEqual(new Set(['Not checked']))
    expect(goal()).toBe('Challenge. Check the 6 claims.')
  })

  it('checks a claim against its note', async () => {
    const { user, button, note, prompt, reading, states, pictures } = show()
    await user.click(button('They support it'))
    expect(prompt()).toContain('Which note supports it?')
    expect(button('They support it').getAttribute('aria-pressed')).toBe('true')
    await user.click(note('A'))

    expect(prompt()).toContain('Note A supports it.')
    expect(reading()).toBe(trip.claims[0]?.why.en)
    expect(states()[0]).toBe('Supported')
    expect(pictures()).toEqual([
      'Threads between the claims in the answer and the notes. Claim 1: a whole thread to note A, which supports it. Claims with no thread: 2, 3, 4, 5, 6.',
    ])
    // The answer is in: the notes stop being buttons and focus has a place.
    expect(screen.queryByRole('button', { name: /^Note A/ })).toBeNull()
    expect(document.activeElement?.textContent).toContain('Note A supports it.')
  })

  it('brings the answer into view for a reader down at the notes', async () => {
    const scroll = vi.spyOn(Element.prototype, 'scrollIntoView')
    const { user, button, note, container } = show()
    await user.click(button('They support it'))
    expect(scroll).not.toHaveBeenCalled()
    await user.click(note('A'))
    expect(scroll.mock.contexts).toEqual([
      container.querySelector('[data-prompt]'),
    ])
  })

  it('helps after a wrong answer and lets the reader try again', async () => {
    const { user, claim, button, note, prompt, reading, states } = show()
    await user.click(claim(2))
    await user.click(button('They support it'))
    await user.click(note('B'))
    expect(prompt()).toContain('Not a match. Check the details.')
    expect(reading()).toBe(
      'Note B does talk about that. Check the exact details.',
    )
    expect(states()[1]).toBe('Not checked')
    // The note stays, so one press is enough.
    expect(note('B').getAttribute('aria-pressed')).toBe('true')
    await user.click(button('They contradict it'))
    expect(states()[1]).toBe('Contradicted')
  })

  it.each(LOCALES)('reaches the goal without scores: %s', async (locale) => {
    const { solve, goal, button, states, user } = show(trip, locale)
    await solve()
    expect(goal()).toBe(
      `${LAB_TEXT.goalReached[locale]}. ${trip.finding[locale]}`,
    )
    expect(screen.queryByRole('slider')).toBeNull()

    await user.click(button(LAB_TEXT.restart[locale]))
    expect(goal()).toMatch(/^(Challenge|Reto)\. /)
    expect(new Set(states()).size).toBe(1)
  })

  it('shows what each edit does to both scores', async () => {
    const wrong = bus.claims[1]
    if (!wrong?.correction) throw new Error('The sample changed')
    const { solve, user, button, edit, claim, reading, goal, pictures } =
      show(bus)
    await solve()
    expect(goal()).toBe('Challenge. Get 0.90 or more on both scores.')
    await user.click(button('See the scores'))
    expect(pictures()[0]).toMatch(/^Grounding: 0\.60\..*Relevance: 0\.80\./)
    screen.getByText('The answer is not sent')

    await user.click(edit('Correct'))
    expect(reading()).toBe(
      'Grounding 0.80 and relevance 0.80. With a threshold of 0.70, the answer is sent. Claim 2, corrected, now counts toward grounding.',
    )
    expect(screen.getAllByText(wrong.correction.en).length).toBeGreaterThan(0)
    expect(screen.queryByText(wrong.text.en)).toBeNull()

    await user.click(claim(4))
    await user.click(edit('Remove'))
    expect(goal()).toMatch(/^Challenge\. /)
    await user.click(claim(5))
    // Nothing to correct in a claim that is true.
    expect(screen.queryByRole('radio', { name: 'Correct' })).toBeNull()
    await user.click(edit('Remove'))
    expect(goal()).toMatch(/^Challenge complete\. .*change the source\.$/)

    await user.click(edit('Keep'))
    expect(reading()).toContain('Claim 5 is true and lowers relevance')
    expect(goal()).toMatch(/^Challenge complete\./)
  })

  it('gives a wrong answer two perfect scores', async () => {
    const old = bus.scores?.outdated
    if (!old) throw new Error('The sample changed')
    const { solve, user, button, edit, claim, reading, goal, states } =
      show(bus)
    await solve()
    await user.click(button('See the scores'))
    for (const n of [2, 4, 5]) {
      await user.click(claim(n))
      await user.click(edit('Remove'))
    }
    expect(screen.queryByText('Out of date')).toBeNull()
    await user.click(button('Change the source'))
    expect(reading()).toMatch(
      /^Grounding 1\.00 and relevance 1\.00\..*the answer is sent\./,
    )
    screen.getByText(old.title.en)
    screen.getByText('Out of date')
    expect(states()).toEqual(['Supported'])
    expect(goal()).toBe(`Challenge complete. ${bus.finding.en}`)
    expect(document.activeElement?.textContent).toBe(
      'Back to the current source',
    )

    await user.click(button('Back to the current source'))
    expect(states()).toEqual([
      'Supported',
      'Removed',
      'Supported',
      'Removed',
      'Removed',
    ])
  })

  it('moves the threshold with the keyboard, and not the goal', async () => {
    const { solve, user, button, goal } = show(bus)
    await solve()
    await user.click(button('See the scores'))
    const slider = screen.getByRole('slider', { name: 'Threshold' })
    act(() => slider.focus())
    await user.keyboard('{Home}')
    screen.getByText('The answer is sent')
    expect(goal()).toMatch(/^Challenge\. /)
    await user.keyboard('{End}')
    screen.getByText('The answer is not sent')
    expect(slider.getAttribute('aria-valuetext')).toBe('0.99')
  })

  it('can be solved with the keyboard alone', async () => {
    const { user, note, button, goal } = show()
    const reach = async (target: () => HTMLElement, key: string) => {
      for (let i = 0; i < 30 && document.activeElement !== target(); i++)
        await user.tab()
      expect(document.activeElement).toBe(target())
      await user.keyboard(key)
    }
    for (const [index, { verdict, passage }] of trip.claims.entries()) {
      if (index > 0) await reach(() => button('Check another claim'), '{Enter}')
      await reach(() => button(CLAIM_CHECKER_TEXT[verdict].en), ' ')
      const at = trip.passages.findIndex(({ id }) => id === passage)
      const letter = String.fromCharCode(65 + at)
      if (at >= 0) await reach(() => note(letter), '{Enter}')
    }
    expect(goal()).toMatch(/^Challenge complete\./)
  })

  it('goes through the claims with the arrows of a phone', async () => {
    const { user, button, prompt } = show()
    const back = button('See the previous claim')
    expect(back.getAttribute('aria-disabled')).toBe('true')
    await user.click(button('See the next claim'))
    screen.getByText('Claim 2 of 6, checked: 0')
    expect(prompt()).toContain('Claim 2.')
    await user.click(back)
    screen.getByText('Claim 1 of 6, checked: 0')
  })

  it('draws a thread for each kind of answer', async () => {
    stubLayout()
    const { solve, container } = show()
    await solve()
    const looks = () =>
      [...container.querySelectorAll('svg[role=img] > g')]
        .map((thread) => thread.querySelector('path'))
        .map((path) =>
          ['signal', 'destructive', 'foreground'].find((color) =>
            path?.getAttribute('class')?.includes(`stroke-${color}`),
          ),
        )
        .toSorted()
    // Three claims with support, one against a note and two in no note, once the
    // half answers on the way there have faded out.
    await waitFor(
      () =>
        expect(looks()).toEqual([
          'destructive',
          'foreground',
          'foreground',
          'signal',
          'signal',
          'signal',
        ]),
      { timeout: 3000 },
    )
    expect(
      container.querySelector('svg[role=img] path')?.getAttribute('d'),
    ).toMatch(/^M28 14C/)
  })

  it('does not draw half an answer like one a note supports', async () => {
    stubLayout()
    const { user, button, note, container } = show()
    const look = () =>
      container.querySelector('svg[role=img] path')?.getAttribute('class') ?? ''
    await user.click(note('A'))
    expect(look()).not.toContain('stroke-signal')
    expect(look()).toContain('stroke-dasharray')
    await user.click(button('They support it'))
    expect(
      container.querySelector('svg[role=img] path.stroke-signal'),
    ).not.toBeNull()
  })

  it('shows the result at once when motion is reduced', () => {
    const isStill = () =>
      renderHook(() => useClaimCheckerLab({ spec: trip, locale: 'en' })).result
        .current.isStill
    expect(isStill()).toBe(false)
    stubLessMotion()
    expect(isStill()).toBe(true)
  })

  it('gives every control a name an agent can use', async () => {
    const agent = createAgent()
    const { solve, user, button } = show(bus, 'es')
    await solve()
    await user.click(button('Ver los puntajes'))
    for (const { label, component, ref } of agent.snapshot())
      expect(label, `${component} ${ref}`).toBeTruthy()
  })
})
