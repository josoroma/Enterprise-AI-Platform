// @vitest-environment jsdom
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createAgent } from '@ui-sdk/react/agent'
import { renderToString } from 'react-dom/server'
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'

import { ContextWindowLab } from '@/components/labs/context-window-lab'
import { LOCALES } from '@/lib/i18n/constants'
import type { Locale } from '@/lib/i18n/types'
import { LAB_TEXT } from '@/lib/labs/constants'
import { stubBrowser, stubLessMotion } from '@/lib/testing/browser-stubs'
import { labSample } from '@/lib/testing/lab-sample'

const store = labSample('context-window', 'long-conversations')
const release = labSample('context-window', 'commands-and-skills')
const insurer = labSample('context-window', 'large-codebases')

beforeAll(stubBrowser)
afterEach(() => {
  vi.unstubAllGlobals()
})

const isChosen = (name: string) =>
  screen.getByRole('radio', { name }).getAttribute('aria-checked') === 'true'

const open = (spec = store, locale: Locale = 'en') => {
  render(<ContextWindowLab spec={spec} locale={locale} />)
  const user = userEvent.setup()
  const next = () => screen.getByRole('button', { name: 'Next turn' })
  return {
    user,
    next,
    flip: (name: RegExp) => user.click(screen.getByRole('switch', { name })),
    send: (name: string) => user.click(screen.getByRole('radio', { name })),
    goOn: async (turns: number) => {
      for (let turn = 0; turn < turns; turn += 1) await user.click(next())
    },
    reading: () =>
      screen.getByText(LAB_TEXT.reading[locale]).nextElementSibling
        ?.textContent ?? '',
    picture: () => screen.getByRole('img').getAttribute('aria-label') ?? '',
    fact: (name: string) =>
      screen.getByText(name, { selector: 'li span' }).closest('li')
        ?.textContent ?? '',
    isMet: () => screen.queryByText('Challenge complete.') !== null,
  }
}

describe('ContextWindowLab', () => {
  it.each(LOCALES)('is complete before scripts run: %s', (locale) => {
    for (const spec of [store, release, insurer]) {
      const html = renderToString(
        <ContextWindowLab spec={spec} locale={locale} />,
      )
      expect(html).toContain(spec.story[locale])
      expect(html).not.toMatch(/undefined|NaN/)
    }
  })

  it('fills the window turn by turn until a request does not fit', async () => {
    const lab = open()
    expect(lab.picture()).toContain('Turn 1: 3,480 tokens.')
    await lab.goOn(2)
    expect(
      screen.getByText('Doesn’t fit').nextElementSibling?.textContent,
    ).toBe('6,740 of 6,000 tokens')
    expect(lab.reading()).toContain('The API rejects the request')
    expect(lab.fact('The refund')).toContain('No answer')
  })

  it('shows a fact exact, vague and lost', async () => {
    const lab = open()
    await lab.flip(/Trim the results/)
    await lab.goOn(6)
    expect(lab.fact('The refund')).toContain('$1,284.50, sent on March 3')
    await lab.send('Summary')
    expect(lab.fact('The refund')).toContain('A refund from March')
    expect(lab.picture()).toContain('A, The refund: Vague')
    await lab.send('Sliding')
    expect(lab.fact('The refund')).toContain('no record of a refund')
    expect(lab.fact('The hinges')).toContain('adjust them again')
    await lab.flip(/case facts/)
    expect(lab.fact('The refund')).toContain('Exact')
    expect(lab.isMet()).toBe(false)
  })

  it('reaches the goal of the store, keeps it and starts over', async () => {
    const lab = open()
    await lab.goOn(7)
    expect(lab.next().getAttribute('aria-disabled')).toBe('true')
    await lab.flip(/Trim the results/)
    await lab.flip(/case facts/)
    expect(lab.isMet()).toBe(false)
    await lab.send('Summary')
    expect(lab.isMet()).toBe(true)
    await lab.send('All')
    expect(lab.isMet()).toBe(true)
    await lab.user.click(screen.getByRole('button', { name: 'Start over' }))
    expect(lab.isMet()).toBe(false)
    expect(lab.picture()).toContain('Turn 1: 3,480 tokens.')
    expect(isChosen('All')).toBe(true)
  })

  it('reads the changes in the skill’s window, with and without its argument', async () => {
    const lab = open(release)
    await lab.goOn(5)
    expect(lab.reading()).toContain('Claude Code compacted on its own')
    expect(lab.fact('The cause of the bug')).toContain('Vague')
    await lab.flip(/context: fork/)
    expect(lab.fact('The cause of the bug')).toContain('line 88')
    expect(lab.fact('Installments')).toContain('the draft announces them')
    expect(lab.picture()).toContain(
      'The skill’s window reads 28,100 tokens and returns 900.',
    )
    await lab.flip(/in the argument/)
    expect(lab.isMet()).toBe(true)
  })

  it('needs the subagent, the notes and /compact', async () => {
    const lab = open(insurer)
    await lab.goOn(6)
    await lab.flip(/subagent/)
    expect(lab.reading()).toContain('In turn 6, Claude Code compacted')
    await lab.flip(/Run \/compact/)
    expect(lab.fact('The rounding')).toContain('Vague')
    await lab.flip(/notes file/)
    expect(lab.fact('The rounding')).toContain('DiscountAdapter rounds twice')
    expect(lab.isMet()).toBe(true)
  })

  it('works by keyboard alone', async () => {
    stubLessMotion()
    const lab = open()
    await lab.user.tab()
    expect(document.activeElement).toBe(
      screen.getByRole('slider', { name: 'Turn' }),
    )
    await lab.user.keyboard('{End}')
    expect(lab.picture()).toContain('Turn 8:')
    const trim = screen.getByRole('switch', { name: /Trim the results/ })
    while (document.activeElement !== trim) await lab.user.tab()
    await lab.user.keyboard(' ')
    await lab.user.tab()
    await lab.user.keyboard(' ')
    await lab.user.tab()
    await lab.user.keyboard('{ArrowRight}')
    expect(isChosen('Summary')).toBe(true)
    expect(lab.isMet()).toBe(true)
  })

  it('gives an agent a name for every control', () => {
    const agent = createAgent()
    open()
    const controls = agent
      .snapshot()
      .filter((entry) => !entry.offPage && entry.component !== 'more')
    expect(controls.length).toBeGreaterThan(4)
    for (const { component, ref, label } of controls)
      expect(label, `${component} ${ref} has no name`).toBeTruthy()
  })
})
