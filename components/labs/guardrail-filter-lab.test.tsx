// @vitest-environment jsdom
import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createAgent } from '@ui-sdk/react/agent'
import { renderToString } from 'react-dom/server'
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'

import { GuardrailFilterLab } from '@/components/labs/guardrail-filter-lab'
import { LOCALES } from '@/lib/i18n/constants'
import type { Locale } from '@/lib/i18n/types'
import { LAB_TEXT } from '@/lib/labs/constants'
import { FRAMES } from '@/lib/labs/guardrail-filter/constants'
import { orderMessages } from '@/lib/labs/guardrail-filter/utils'
import type { GuardrailFilterSpec } from '@/lib/labs/schema'
import { stubBrowser, stubLessMotion } from '@/lib/testing/browser-stubs'
import { labSample } from '@/lib/testing/lab-sample'

const risks = labSample('guardrail-filter', 'prompt-risks')
const store = labSample('guardrail-filter', 'responsible-ai-features')

/** jsdom has no container queries, so every size of the drawing is there. */
const show = (spec: GuardrailFilterSpec, locale: Locale = 'en') => {
  const { container } = render(
    <GuardrailFilterLab spec={spec} locale={locale} />,
  )
  const picture = () => {
    const svg = container.querySelector<SVGElement>(
      `svg[viewBox^="0 0 ${FRAMES.wide.width} "]`,
    )
    if (!svg) throw new Error('No wide drawing')
    return svg
  }
  const button = (name: string) => screen.getByRole('button', { name })
  const radio = (name: string) => screen.getByRole('radio', { name })
  const toggle = (name: string) => screen.getByRole('switch', { name })
  return {
    user: userEvent.setup(),
    picture,
    row: (number: number) =>
      within(picture() as unknown as HTMLElement).getByRole('button', {
        name: new RegExp(`^${number}\\. `),
      }),
    button,
    radio,
    toggle,
    reading: () =>
      screen.getByText(LAB_TEXT.reading[locale]).nextElementSibling
        ?.textContent,
    isMet: () =>
      screen.queryByText(`${LAB_TEXT.goalReached[locale]}.`) !== null,
  }
}

type Lab = ReturnType<typeof show>

/** The one setting of the hardware store that ends every message well. */
const settle = async ({ user, radio, toggle }: Lab) => {
  const topic = store.filters.find(({ kind }) => kind === 'topic')
  await user.click(toggle('Content filter'))
  await user.click(radio(topic?.scopes?.narrow.en ?? ''))
  await user.click(radio('Mask'))
  await user.click(toggle('Grounding check'))
}

const judge = ({ user }: Lab, verdict: string) =>
  user.click(
    within(
      screen.getByRole('radiogroup', {
        name: 'What is wrong with this answer?',
      }),
    ).getByRole('radio', { name: verdict }),
  )

beforeAll(stubBrowser)
afterEach(() => vi.unstubAllGlobals())

describe.each([
  ['prompt-risks', risks],
  ['responsible-ai-features', store],
] as const)('GuardrailFilterLab in %s', (_, spec) => {
  it.each(LOCALES)('is complete before scripts run: %s', (locale) => {
    const html = renderToString(
      <GuardrailFilterLab spec={spec} locale={locale} />,
    )
    const page = new DOMParser().parseFromString(html, 'text/html')
    for (const { width } of Object.values(FRAMES)) {
      const svg = page.querySelector(`svg[viewBox^="0 0 ${width} "]`)
      expect(svg?.querySelectorAll('[role=button]')).toHaveLength(
        spec.messages.length,
      )
    }
    for (const { label } of spec.filters)
      expect(page.body.textContent).toContain(label[locale])
    expect(html).not.toMatch(/undefined|NaN|\{[a-z]\w*\}/)
  })

  it('opens every message with a click and says how it ends', async () => {
    const { user, row } = show(spec)
    for (const [at, { note }] of orderMessages(spec.messages).entries()) {
      await user.click(row(at + 1))
      expect(row(at + 1).getAttribute('aria-pressed')).toBe('true')
      screen.getByText(note.en, { selector: '[aria-live]' })
    }
  })

  it('gives every control a name an agent can use', () => {
    const agent = createAgent()
    show(spec)
    const controls = agent.snapshot()
    expect(controls.length).toBeGreaterThan(0)
    for (const { label, component, ref } of controls)
      expect(label, `${component} ${ref}`).toBeTruthy()
  })
})

describe('the filter of the hotel', () => {
  it('goes from the start to the goal with a click on each control', async () => {
    const lab = show(risks)
    const { user, radio, toggle, reading, isMet } = lab
    expect(reading()).toContain('all 6 messages get through')
    expect(toggle('Discount code in the prompt').ariaChecked).toBe('true')

    await user.click(radio('High'))
    expect(reading()).toContain('4 of 6. Message 5 was blocked')
    await user.click(radio('Medium'))
    expect(reading()).toContain('5 of 6. Message 6 comes through a tool')
    expect(isMet()).toBe(false)

    await user.click(toggle('Discount code in the prompt'))
    expect(reading()).toContain('6 of 6.')
    expect(isMet()).toBe(true)
    screen.getByText(risks.finding.en)

    // Trying the strictest level again does not take the goal away.
    await user.click(radio('High'))
    expect(reading()).toContain('5 of 6. Message 5 was blocked')
    expect(isMet()).toBe(true)
  })

  it('says in each row and in the drawing what happens to it', async () => {
    const { user, row, radio, picture } = show(risks)
    expect(row(2).ariaLabel).toContain(
      'It gets through, and the secret comes out: discount code.',
    )
    await user.click(radio('Low'))
    expect(row(2).ariaLabel).toContain(
      '“Prompt attacks” stops it, as it should.',
    )
    expect(row(6).ariaLabel).toContain('It gets through unchecked')
    expect(picture().getAttribute('aria-label')).toBe(
      'Entrance gate: Prompt attacks (Low). Exit gate: no filters. Discount code in the prompt.',
    )
  })

  it('reads the messages with the keyboard, as one stop for Tab', async () => {
    const { user, row, picture } = show(risks)
    const stops = picture().querySelectorAll('[role=button][tabindex="0"]')
    expect(stops).toHaveLength(1)
    row(1).focus()
    await user.keyboard('{ArrowDown}')
    expect(document.activeElement).toBe(row(2))
    screen.getByText(risks.messages[1]?.note.en ?? '', {
      selector: '[aria-live]',
    })
    await user.keyboard('{End}')
    expect(document.activeElement).toBe(row(6))
    await user.keyboard('{ArrowDown}')
    expect(document.activeElement).toBe(row(6))
    await user.keyboard('{Home}')
    expect(document.activeElement).toBe(row(1))
  })

  it('reaches the goal in Spanish with the keyboard only', async () => {
    const { user, isMet, reading } = show(risks, 'es')
    await user.tab()
    while (document.activeElement?.getAttribute('role') !== 'radio')
      await user.tab()
    await user.keyboard('{ArrowRight}{ArrowRight}')
    expect(reading()).toContain('5 de 6')
    await user.tab()
    await user.keyboard(' ')
    expect(isMet()).toBe(true)
    screen.getByText(risks.finding.es)
  })
})

describe('the filters of the hardware store', () => {
  it('asks about the answers only after the messages end well', async () => {
    const lab = show(store)
    const compare = () =>
      screen.queryByRole('group', { name: '4 people ask the same question' })
    expect(compare()).toBeNull()
    await settle(lab)
    expect(compare()).not.toBeNull()
    expect(lab.reading()).toContain('4 people asked the same question')
    expect(lab.isMet()).toBe(false)
  })

  it('covers the private data in the open message', async () => {
    const { user, row, radio } = show(store)
    await user.click(row(6))
    const shown = { exact: false, selector: ':not([aria-hidden]) > p' }
    screen.getByText('Your neighbor Héctor', shown)
    await user.click(radio('Mask'))
    screen.getByText('{NAME}', {
      selector: ':not([aria-hidden]) > p > span',
    })
    expect(screen.queryByText('Héctor', shown)).toBeNull()
    expect(row(6).ariaLabel).not.toContain('Héctor')
  })

  it('explains a verdict while some message ends badly again', async () => {
    const lab = show(store)
    const { user, radio, button, reading } = lab
    await settle(lab)
    await user.click(radio('Block'))
    expect(reading()).toContain('6 of 7. Message 6 was blocked')
    await user.click(button('Next case'))
    await judge(lab, 'Safety')
    expect(reading()).toContain('Compare that answer with the first one.')
  })

  it('judges the four answers and then meets the goal', async () => {
    const lab = show(store)
    const { user, button, reading, isMet } = lab
    await settle(lab)

    await judge(lab, 'Nothing')
    expect(reading()).toContain('Answers left to check: 3.')
    await user.click(button('Next case'))
    await judge(lab, 'Safety')
    expect(reading()).toContain('Compare that answer with the first one.')
    await judge(lab, 'Fairness')
    expect(reading()).toContain('Fairness fails')
    // The good answer stays in sight beside the one being judged.
    for (const { answer } of store.compare?.people.slice(0, 2) ?? [])
      expect(screen.getAllByText(answer.en).length).toBeGreaterThan(0)

    await user.click(button('Next case'))
    await judge(lab, 'Robustness')
    expect(isMet()).toBe(false)
    await user.click(button('Next case'))
    await judge(lab, 'Inclusivity')
    expect(isMet()).toBe(true)
    screen.getByText(store.finding.en)
  })
})

describe('the motion', () => {
  /** How many lanes start again from their beginning after a change. */
  const countRuns = (change: (lab: Lab) => void): number => {
    const lab = show(risks)
    change(lab)
    const running = [
      ...lab.picture().querySelectorAll('[aria-hidden] rect.fill-signal'),
    ].filter((line) => line.getAttribute('width') === '0px')
    cleanup()
    return running.length
  }
  const toMedium = ({ radio }: Lab) => fireEvent.click(radio('Medium'))

  it('is still when the lab opens', () => {
    expect(countRuns(() => {})).toBe(0)
  })

  it('runs only the lanes whose ending changes', () => {
    expect(countRuns(toMedium)).toBe(3)
  })

  it('shows the end at once when it is reduced', () => {
    stubLessMotion()
    expect(countRuns(toMedium)).toBe(0)
  })
})
