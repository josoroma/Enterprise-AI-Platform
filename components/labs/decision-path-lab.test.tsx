// @vitest-environment jsdom
import {
  cleanup,
  render,
  renderHook,
  screen,
  within,
} from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createAgent } from '@ui-sdk/react/agent'
import { renderToString } from 'react-dom/server'
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'

import { DecisionPathLab } from '@/components/labs/decision-path-lab'
import { useDecisionPathLab } from '@/hooks/use-decision-path-lab'
import { LOCALES } from '@/lib/i18n/constants'
import type { Locale } from '@/lib/i18n/types'
import { LAB_TEXT, STILL_TRANSITION } from '@/lib/labs/constants'
import {
  BRANCH_TRANSITION,
  DECISION_PATH_TEXT as TEXT,
} from '@/lib/labs/decision-path/constants'
import type { Spec } from '@/lib/labs/decision-path/types'
import { stubBrowser, stubLessMotion } from '@/lib/testing/browser-stubs'
import { labSample } from '@/lib/testing/lab-sample'

const water = labSample('decision-path', 'when-to-use-ai')
const scopes = labSample('decision-path', 'compliance-on-aws')

const USES = [
  'when-to-use-ai',
  'aws-genai-services',
  'customization-tradeoffs',
  'compliance-on-aws',
].flatMap((lesson) => LOCALES.map((locale) => ({ lesson, locale })))

beforeAll(stubBrowser)
afterEach(() => {
  vi.unstubAllGlobals()
})

const promptGroup = (spec: Spec, locale: Locale): HTMLElement => {
  const names = spec.cases.map(({ text }) => text[locale])
  const group = [...document.querySelectorAll<HTMLElement>('[role=group]')]
  const found = group.find((item) =>
    names.includes(item.getAttribute('aria-label') ?? ''),
  )
  if (!found) throw new Error('No question on screen')
  return found
}

const open = (spec: Spec, locale: Locale = 'en') => {
  render(<DecisionPathLab spec={spec} locale={locale} />)
  const user = userEvent.setup()
  // Looked up inside the question, because a search of the whole lab is slow.
  const button = (name: string | RegExp) =>
    within(promptGroup(spec, locale)).getByRole('button', { name })
  const press = (name: string) => user.click(button(name))
  const pick = (text: string) =>
    user.click(
      within(screen.getByRole('radiogroup')).getByText(text, { exact: false }),
    )
  return { user, button, press, pick }
}

const reading = (locale: Locale = 'en'): string =>
  screen.getByText(LAB_TEXT.reading[locale]).nextElementSibling?.textContent ??
  ''

const picture = (): string =>
  screen.getByRole('img').getAttribute('aria-label') ?? ''

/** The question, or what replaces it at an end. */
const promptText = () => document.querySelector('p[tabindex="-1"]')
const prompt = (): string => promptText()?.lastElementChild?.textContent ?? ''

/** The answers a case needs, in words. */
const answersOf = (spec: Spec, index: number, locale: Locale = 'en') =>
  (spec.cases[index]?.path ?? []).map(({ question, answer }) => {
    const answers = spec.questions.find(({ id }) => id === question)?.answers
    return answers?.find(({ id }) => id === answer)?.label[locale] ?? ''
  })

describe.each(USES)('the lab in $lesson, $locale', ({ lesson, locale }) => {
  const spec = labSample('decision-path', lesson)

  it('is complete before any script runs', () => {
    const html = renderToString(<DecisionPathLab spec={spec} locale={locale} />)
    const page = new DOMParser().parseFromString(html, 'text/html')
    const text = page.body.textContent
    for (const item of spec.cases) expect(text).toContain(item.text[locale])
    expect(text).toContain(spec.questions[0]?.text[locale])
    expect(text).toContain(TEXT.simulated[locale])
  })

  it('reaches the challenge by taking each case to its end', async () => {
    const { press } = open(spec, locale)
    const last = spec.cases.length - 1
    for (const index of spec.cases.keys()) {
      expect(screen.queryByText(spec.finding[locale])).toBeNull()
      for (const answer of answersOf(spec, index, locale)) await press(answer)
      if (index < last) await press(TEXT.another[locale])
    }
    screen.getByText(`${LAB_TEXT.goalReached[locale]}.`)
    screen.getByText(spec.finding[locale])
    screen.getByRole('button', { name: LAB_TEXT.restart[locale] })
  }, 20_000)
})

describe('answering', () => {
  it('moves the case, with the reason, and takes focus to the question', async () => {
    const { pick, press } = open(water)
    await pick('Say whether a meter reading')
    await press('No')
    expect(prompt()).toBe(
      'Question 2: Are there reliable examples, or an already trained model that would do?',
    )
    expect(document.activeElement).toBe(promptText())
    expect(reading()).toContain('A high reading can be a pool too.')
    expect(picture()).toContain('question 1, “No”')
  })

  it('stays where it is when the case says something else', async () => {
    const { press, button } = open(water)
    await press('No')
    expect(prompt()).toContain('Question 1:')
    expect(reading()).toBe(
      'The answer “No” doesn’t fit this case. The table already says how much to charge in each case.',
    )
    expect(picture()).toContain('Answers ruled out: “No”.')
    const wrong = button(/^No ?\(ruled out\)$/)
    expect(wrong.getAttribute('aria-disabled')).toBe('true')
    expect(document.activeElement).toBe(wrong)
    await press('Yes')
    expect(reading()).toContain('The case ends at “Ordinary program”.')
  })

  it('works with the keyboard alone', async () => {
    const { user } = open(scopes)
    const list = screen.getByRole('radiogroup')
    within(list).getAllByRole('radio')[0]?.focus()
    await user.keyboard('{ArrowDown}')
    expect(prompt()).toContain('Question 1:')
    await user.tab()
    expect(document.activeElement?.textContent).toBe('Yes')
    await user.keyboard('{Enter}')
    expect(prompt()).toContain('Question 2:')
    await user.tab()
    await user.keyboard(' ')
    expect(prompt()).toBe(
      'Scope 2: enterprise application Questions answered: 2 of 4.',
    )
    await user.tab()
    expect(document.activeElement?.textContent).toBe(TEXT.another.en)
  })
})

describe('moving around', () => {
  it('goes back a question, and has nowhere to go from the first', async () => {
    const { press, button } = open(scopes)
    const back = { name: TEXT.back.en }
    expect(screen.queryByRole('button', back)).toBeNull()
    await press('Yes')
    await press('No')
    await press(TEXT.back.en)
    expect(prompt()).toContain('Question 2:')
    expect(document.activeElement).toBe(button(TEXT.back.en))
    await press(TEXT.back.en)
    expect(prompt()).toContain('Question 1:')
    expect(screen.queryByRole('button', back)).toBeNull()
    expect(document.activeElement).toBe(promptText())
  })

  it('keeps the place of a case left halfway', async () => {
    const { pick, press } = open(water)
    await pick('Draft replies to 900')
    await press('No')
    await press('Yes')
    await pick('Work out the bill')
    expect(prompt()).toContain('Question 1:')
    await pick('Draft replies to 900')
    expect(prompt()).toContain('Question 3:')
  })

  it('offers only cases without an end, and then all of them again', async () => {
    const { pick, press } = open(water)
    const solve = async (index: number) => {
      for (const answer of answersOf(water, index)) await press(answer)
    }
    await pick('Read 12 photos')
    await solve(4)
    await press(TEXT.another.en)
    await solve(0)
    await press(TEXT.another.en)
    await solve(1)
    await press(TEXT.another.en)
    await solve(2)
    await press(TEXT.another.en)
    await solve(3)
    await press(LAB_TEXT.restart.en)
    expect(prompt()).toContain('Question 1:')
    screen.getByText('Case 1 of 5, solved: 0')
    expect(screen.queryByText(water.finding.en)).toBeNull()
  })
})

describe('what depends on the lesson or the moment', () => {
  it('gives the reason beside the answers too, once, for screen readers', async () => {
    const { press } = open(water)
    await press('No')
    const why = water.cases[0]?.path[0]?.why.en ?? ''
    const beside = within(promptGroup(water, 'en')).getByText(why, {
      exact: false,
    })
    expect(beside.getAttribute('aria-hidden')).toBe('true')
    await press('Yes')
    expect(promptGroup(water, 'en').textContent).not.toContain(why)
  })

  it('explains the gray line once there are two cases to compare', async () => {
    const { press } = open(water)
    await press('Yes')
    expect(screen.queryByText(TEXT.legend.en)).toBeNull()
    await press(TEXT.another.en)
    for (const answer of answersOf(water, 1)) await press(answer)
    screen.getByText(TEXT.legend.en)
  })

  it('says that the pile of duties is simplified only where there is one', () => {
    const note = { name: TEXT.simulatedDuties.en }
    open(scopes)
    expect(document.body.textContent).toContain(note.name)
    cleanup()
    open(water)
    expect(document.body.textContent).not.toContain(note.name)
  })
})

describe('duties', () => {
  const duties = () =>
    screen.queryAllByRole('listitem').map(({ textContent }) => textContent)

  it('pile up from one scope to the next', async () => {
    const { pick, press } = open(scopes)
    await pick('The same reader')
    expect(duties()).toEqual([])
    for (const answer of answersOf(scopes, 3)) await press(answer)
    screen.getByText('Duties so far: 4')
    expect(duties()).toEqual(
      scopes.ends.slice(0, 4).map(({ label, note }) => `${label.en}${note.en}`),
    )
  })

  it('are not in a lesson that does not ask for them', async () => {
    const { press } = open(water)
    await press('Yes')
    expect(duties()).toEqual([])
  })
})

it('moves at once for a reader who asked for less motion', () => {
  const transition = () =>
    renderHook(() => useDecisionPathLab({ spec: water, locale: 'en' })).result
      .current.drawing.transition
  expect(transition()).toEqual(BRANCH_TRANSITION)
  stubLessMotion()
  expect(transition()).toEqual(STILL_TRANSITION)
})

it('lets an agent find and use every control', async () => {
  const agent = createAgent()
  open(water)
  for (const { label, component, ref } of agent.snapshot())
    expect(label, `${component} ${ref} has no name`).toBeTruthy()
  const { ok, error } = await agent.act({
    steps: [
      {
        ref: 'Cases',
        action: 'setValue',
        args: [water.cases[3]?.text.en],
      },
      { ref: 'No', action: 'press' },
    ],
  })
  expect(ok, error?.message).toBe(true)
  expect(prompt()).toContain('Question 2:')
})
