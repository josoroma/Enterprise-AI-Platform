// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createAgent } from '@ui-sdk/react/agent'
import { renderToString } from 'react-dom/server'
import { beforeAll, describe, expect, it } from 'vitest'

import { DecisionExplainerLab } from '@/components/labs/decision-explainer-lab'
import { LOCALES } from '@/lib/i18n/constants'
import type { Locale } from '@/lib/i18n/types'
import { LAB_TEXT } from '@/lib/labs/constants'
import {
  DECISION_EXPLAINER_TEXT,
  FRAMES,
} from '@/lib/labs/decision-explainer/constants'
import { stubBrowser } from '@/lib/testing/browser-stubs'
import { labSample } from '@/lib/testing/lab-sample'

const spec = labSample('decision-explainer', 'transparency-and-explainability')

const show = (locale: Locale = 'en') => {
  const { container } = render(
    <DecisionExplainerLab spec={spec} locale={locale} />,
  )
  const user = userEvent.setup()
  const label = (id: string) => {
    const input = spec.inputs.find((one) => one.id === id)
    if (!input) throw new Error(`No input is called ${id}`)
    return input.label[locale]
  }
  const toggle = (id: string) => screen.getByRole('switch', { name: label(id) })
  const slider = (id: string) => screen.getByRole('slider', { name: label(id) })
  return {
    user,
    container,
    toggle,
    slider,
    reasons: (name: string) => user.click(screen.getByRole('radio', { name })),
    flip: (id: string) => user.click(toggle(id)),
    /** Moves a slider with the keyboard. */
    press: async (id: string, keys: string) => {
      slider(id).focus()
      await user.keyboard(keys)
    },
    back: () =>
      screen.getByRole('button', {
        name: DECISION_EXPLAINER_TEXT.back[locale],
      }),
    picture: () => screen.getByRole('img').getAttribute('aria-label') ?? '',
    /** The wide drawing. jsdom has no container queries, so all are there. */
    drawing: () =>
      container.querySelector(`svg[viewBox^="0 0 ${FRAMES.wide.width} "]`)
        ?.textContent ?? '',
    reading: () =>
      screen.getByText(LAB_TEXT.reading[locale]).nextElementSibling
        ?.textContent,
    isMet: () =>
      screen.queryByText(`${LAB_TEXT.goalReached[locale]}.`) !== null,
  }
}

/** Everything a reader, or a screen reader, can find in the lab. */
const everything = (container: HTMLElement) =>
  [
    container.textContent,
    ...[...container.querySelectorAll('*')].flatMap((element) =>
      ['aria-label', 'aria-valuetext', 'aria-description', 'title'].map(
        (name) => element.getAttribute(name) ?? '',
      ),
    ),
  ].join('\n')

beforeAll(stubBrowser)

describe('DecisionExplainerLab', () => {
  it.each(LOCALES)('is complete before scripts run: %s', (locale) => {
    const html = renderToString(
      <DecisionExplainerLab spec={spec} locale={locale} />,
    )
    const page = new DOMParser().parseFromString(html, 'text/html')
    for (const { width } of Object.values(FRAMES)) {
      const svg = page.querySelector(`svg[viewBox^="0 0 ${width} "]`)
      expect(svg?.textContent).toContain(spec.outcomes.no[locale])
    }
    expect(html).not.toMatch(/undefined|NaN|\{[a-z]\w*\}/)
  })

  it.each(LOCALES)(
    'says nothing about points or notes while the reasons are closed: %s',
    async (locale) => {
      const { container, flip, press } = show(locale)
      const isClosed = () => {
        const page = everything(container)
        for (const { note } of spec.inputs)
          expect(page).not.toContain(note[locale])
        // No signed number, no score and no threshold.
        expect(page).not.toMatch(/[+−]\d/)
        expect(page).not.toMatch(/\b(?:32|38|42|45|48)\b/)
        expect(page).not.toContain(DECISION_EXPLAINER_TEXT.sum[locale])
      }
      isClosed()
      await flip('certificate')
      isClosed()
      await press('photos', '{End}')
      isClosed()
      await flip('season')
      isClosed()
    },
  )

  it('has a control only for what can change', () => {
    show()
    expect(screen.getAllByRole('slider')).toHaveLength(2)
    expect(screen.getAllByRole('switch')).toHaveLength(2)
    const fixed = screen
      .getAllByRole('term')
      .map((term) => [term.textContent, term.nextElementSibling?.textContent])
    expect(fixed).toEqual([
      ['Days without rain while flowering', '22'],
      ['Days until she reported it', '9'],
      ['Municipality', 'Chiquimula'],
    ])
  })

  it('answers with one word while the reader can only guess', async () => {
    const { flip, press, reading, picture, isMet } = show()
    expect(picture()).toContain('Only the answer comes out: Rejected.')
    await flip('certificate')
    expect(reading()).toMatch(/^The answer is still “Rejected”\. Without/)
    await flip('certificate')
    await press('plot', '{End}')
    expect(reading()).toContain('That makes 3 changes, and nobody has told')
    await press('photos', '{End}')
    expect(picture()).toContain('Only the answer comes out: Paid.')
    expect(reading()).toBe(
      'Now the answer is “Paid”. You changed 2 facts, and without reasons there is no way to know whether any of them was wrong.',
    )
    expect(isMet()).toBe(false)
  })

  it('opens the box and shows the points of each fact', async () => {
    const { reasons, drawing, picture, reading } = show()
    await reasons('Exact')
    for (const text of ['+33', '+10', '−9', '0 of 6', '0 of 20', '+4', '−6'])
      expect(drawing()).toContain(text)
    expect(drawing()).toContain('45 or more: Paid')
    expect(drawing()).toContain('13 short')
    expect(picture()).toContain(
      'Total: 32. 45 or more: Paid. Decision: Rejected.',
    )
    expect(reading()).toBe(
      'The total is 32 points, short of the 45 needed. The most points are lost on “Planted within the season”.',
    )
    for (const { note } of spec.inputs) screen.getByText(note.en)
  })

  it('reaches the challenge by correcting the date alone', async () => {
    const { reasons, flip, reading, drawing, isMet } = show()
    await reasons('Exact')
    expect(isMet()).toBe(false)
    await flip('season')
    expect(isMet()).toBe(true)
    screen.getByText(spec.finding.en)
    expect(drawing()).toContain('No → Yes')
    expect(reading()).toBe(
      'With 52 points, the answer is “Paid”. You changed a single fact: “Planted within the season”.',
    )
  })

  it('does not count two changes, and says why', async () => {
    const { reasons, flip, press, reading, isMet } = show()
    await reasons('Exact')
    await press('photos', '{End}')
    expect(reading()).toContain('The total is 42 points')
    await flip('certificate')
    expect(isMet()).toBe(false)
    expect(reading()).toBe(
      'With 48 points, the answer is “Paid”. You changed 2 facts, but the challenge asks for only one.',
    )
  })

  it('judges a drag when the finger lifts, not on its way', async () => {
    const agent = createAgent()
    const { reasons, flip, press, slider, isMet } = show()
    const hold = { isPrimary: true, button: 0 }
    // The agent moves a slider without a key, as a finger does on its way.
    const pass = async (value: number) => {
      const label = slider('photos').getAttribute('aria-label')
      const ref = agent.snapshot().find((item) => item.label === label)?.ref
      const { ok, error } = await agent.act({
        steps: [{ ref: ref ?? '', action: 'setValue', args: [value] }],
      })
      expect(ok, error?.message).toBe(true)
    }
    await reasons('Approximate')
    await press('photos', '{End}')
    await flip('season')

    fireEvent.pointerDown(slider('photos'), hold)
    await pass(2)
    await pass(0)
    fireEvent.pointerUp(slider('photos'), hold)
    expect(isMet()).toBe(false)

    fireEvent.pointerDown(slider('photos'), hold)
    await pass(2)
    expect(isMet()).toBe(false)
    fireEvent.pointerUp(slider('photos'), hold)
    expect(isMet()).toBe(true)
  })

  it('shows ranges and no total from outside', async () => {
    const { reasons, drawing, picture, reading, flip } = show()
    await reasons('Approximate')
    for (const text of ['+20 to +46', '−13 to −5', '0 of 12 to 28'])
      expect(drawing()).toContain(text)
    expect(drawing()).toContain('Cannot be known')
    expect(drawing()).not.toMatch(/\b(?:32|45)\b/)
    expect(picture()).not.toMatch(/\b(?:32|45)\b/)
    expect(reading()).toBe(
      'The answer is “Rejected”. From outside, a tool can tell which facts weighed more and which less, but not the exact points for each one.',
    )
    await flip('season')
    expect(reading()).toBe(
      'The answer is “Paid”. From outside, a tool can tell that “Planted within the season” adds between 12 and 28 points, but not the exact number.',
    )
  })

  it('says from outside, too, why two changes do not count', async () => {
    const { reasons, flip, press, reading, isMet } = show()
    await reasons('Approximate')
    await press('photos', '{End}')
    await flip('certificate')
    expect(isMet()).toBe(false)
    expect(reading()).toBe(
      'The answer is “Paid”. You changed 2 facts, but the challenge asks for only one.',
    )
  })

  it('stops asking for a single change once the challenge is met', async () => {
    const { reasons, flip, reading, isMet } = show()
    await reasons('Approximate')
    await flip('season')
    await flip('certificate')
    expect(isMet()).toBe(true)
    expect(reading()).toContain(
      '“Attached the land certificate” adds between 4 and 8 points',
    )
    await reasons('Exact')
    expect(reading()).toBe(
      'With 58 points, the answer is “Paid”. You changed 2 facts.',
    )
  })

  it('goes back to the case and keeps the reasons and the challenge', async () => {
    const { user, reasons, flip, press, back, slider, drawing, isMet } = show()
    expect(back().getAttribute('aria-disabled')).toBe('true')
    await reasons('Exact')
    await flip('season')
    await press('plot', '{Home}')
    await user.click(back())
    expect(slider('plot').getAttribute('aria-valuetext')).toBe('4')
    expect(drawing()).toContain('13 short')
    expect(isMet()).toBe(true)
    expect(document.activeElement).toBe(back())
  })

  it.each(LOCALES)('reads well in every state: %s', async (locale) => {
    const { reasons, flip, press, container } = show(locale)
    for (const name of [
      { es: 'Exactas', en: 'Exact' },
      { es: 'Aproximadas', en: 'Approximate' },
      { es: 'Ninguna', en: 'None' },
    ]) {
      await reasons(name[locale])
      await flip('certificate')
      await press('photos', '{Home}')
      await press('plot', '{Home}')
      expect(container.innerHTML).not.toMatch(
        /undefined|NaN|\{[a-z]\w*\}|[+−]0\b|-\d+ (?:a|to) /,
      )
    }
  })

  it('gives every control a name an agent can use', () => {
    const agent = createAgent()
    show()
    const controls = agent.snapshot()
    expect(controls.length).toBeGreaterThan(0)
    for (const { label, component, ref } of controls)
      expect(label, `${component} ${ref}`).toBeTruthy()
    cleanup()
  })
})
