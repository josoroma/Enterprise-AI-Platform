// @vitest-environment jsdom
import {
  act,
  fireEvent,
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

import { OverlapScoreLab } from '@/components/labs/overlap-score-lab'
import { useOverlapScoreLab } from '@/hooks/use-overlap-score-lab'
import type { Locale } from '@/lib/i18n/types'
import { LAB_TEXT } from '@/lib/labs/constants'
import { OVERLAP_SCORE_TEXT } from '@/lib/labs/overlap-score/constants'
import { stubBrowser, stubLessMotion } from '@/lib/testing/browser-stubs'
import { labSample } from '@/lib/testing/lab-sample'

const spec = labSample('overlap-score', 'evaluating-models')

const show = (locale: Locale = 'en') => {
  render(<OverlapScoreLab spec={spec} locale={locale} />)
  // jsdom has no container queries, so the bar and the list are both there.
  const [bar, list] = screen.getAllByRole('radiogroup')
  const reading = screen.getByText(LAB_TEXT.reading[locale]).nextElementSibling
  return {
    user: userEvent.setup(),
    reading: () => reading?.textContent,
    drawing: (at: 0 | 1) =>
      screen.getAllByRole('img')[at]?.getAttribute('aria-label') ?? '',
    inBar: (number: number) =>
      within(bar ?? document.body).getByRole('radio', { name: `${number}` }),
    inList: (number: number) =>
      within(list ?? document.body).getByRole('radio', {
        name: new RegExp(`^${number}\\.`),
      }),
    mark: (name: RegExp) => screen.getByRole('button', { name }),
  }
}

const REWARDED = /rewards a bad/
const PUNISHED = /punishes a good/

beforeAll(stubBrowser)
afterEach(() => vi.unstubAllGlobals())

describe('OverlapScoreLab', () => {
  it.each(['es', 'en'] as const)(
    'is complete before scripts run: %s',
    (locale) => {
      const html = renderToString(
        <OverlapScoreLab spec={spec} locale={locale} />,
      )
      const page = new DOMParser().parseFromString(html, 'text/html')
      for (const key of [
        'title',
        'task',
        'ladderNote',
        'boardNote',
        'showJudge',
        'trap',
        'punished',
        'words',
        'sense',
        'invented',
        'simulated',
      ] as const)
        expect(page.body.textContent).toContain(OVERLAP_SCORE_TEXT[key][locale])
      for (const { text } of spec.candidates)
        expect(page.body.textContent).toContain(text[locale])
      expect(page.body.textContent).toContain(spec.reference[locale])
      expect(page.body.textContent).not.toContain(spec.finding[locale])
      expect(html).not.toMatch(/undefined|NaN|\{\w+\}/)
    },
  )

  it('opens a summary from the bar, the list and the keyboard', async () => {
    const { user, inBar, inList, reading, drawing } = show()
    expect(reading()).toContain('Summary 1 has 9 of the reference’s 10 words')
    await user.click(inBar(5))
    expect(reading()).toContain('Summary 5 has 3 of')
    expect(drawing(0)).toContain('Only in summary 5: was, finished, yesterday.')
    expect(drawing(1)).toContain('Open: summary 5.')
    expect(inList(5).getAttribute('aria-checked')).toBe('true')

    await user.click(inList(4))
    expect(reading()).toContain('Summary 4 has 5 of')
    await user.keyboard('{ArrowUp}')
    expect(reading()).toContain('Summary 3 has 8 of')
    inBar(3).focus()
    await user.keyboard('{ArrowLeft}')
    expect(reading()).toContain('Summary 2 has 5 of')
  })

  it('answers each wrong mark with what to look for', async () => {
    const { user, inBar, mark, reading } = show()
    await user.click(inBar(3))
    await user.click(mark(REWARDED))
    expect(reading()).toBe(
      'Summary 3 is correct. Look for one you wouldn’t publish that ROUGE puts at the top.',
    )
    await user.click(mark(PUNISHED))
    expect(reading()).toContain('ROUGE gives it 0.80')
    screen.getByText(/Found: 0 of 2/)
    await user.click(inBar(4))
    expect(reading()).toContain('Summary 4 has 5 of')
  })

  it('is solved with the two summaries ROUGE gets wrong', async () => {
    const { user, inBar, mark, reading } = show()
    await user.click(mark(REWARDED))
    expect(reading()).toBe(spec.trapWhy.en)
    screen.getByText(/Found: 1 of 2/)

    // The button keeps focus, says which one it was and answers no more.
    expect(document.activeElement).toBe(mark(/rewards a bad.one:.1$/))
    expect(mark(REWARDED).getAttribute('aria-disabled')).toBe('true')
    await user.keyboard('{Enter}')
    screen.getByText(/Found: 1 of 2/)

    await user.click(inBar(2))
    mark(PUNISHED).focus()
    await user.keyboard('{Enter}')
    expect(reading()).toBe(spec.punishedWhy.en)
    const met = screen.getByText(`${LAB_TEXT.goalReached.en}.`)
    expect(met.closest('[aria-live=polite]')?.textContent).toContain(
      spec.finding.en,
    )

    await user.click(inBar(5))
    screen.getByText(`${LAB_TEXT.goalReached.en}.`)
  })

  it('shows and hides the invented scores', async () => {
    const { user, drawing, reading } = show()
    const judge = screen.getByRole('switch', { name: 'Show meaning and judge' })
    expect(drawing(1)).toContain('Judge (invented): hidden.')
    await user.click(judge)
    expect(drawing(1)).toContain('Judge (invented): 2 with 5/5')
    expect(reading()).toContain('The judge gives it 1 out of 5.')
    judge.focus()
    await user.keyboard(' ')
    expect(drawing(1)).toContain('Judge (invented): hidden.')
    expect(reading()).not.toContain('judge')
  })

  it('starts over', async () => {
    const { user, inBar, mark, reading } = show()
    const restart = screen.getByRole('button', { name: LAB_TEXT.restart.en })
    expect(restart.getAttribute('aria-disabled')).toBe('true')
    await user.click(mark(REWARDED))
    await user.click(inBar(2))
    await user.click(screen.getByRole('switch'))
    await user.click(restart)
    expect(document.activeElement).toBe(restart)
    expect(inBar(1).getAttribute('aria-checked')).toBe('true')
    expect(screen.getByRole('switch').getAttribute('aria-checked')).toBe(
      'false',
    )
    expect(reading()).toContain('Summary 1 has 9')
    screen.getByText(/Found: 0 of 2/)
    mark(/rewards a bad one$/)
    expect(restart.getAttribute('aria-disabled')).toBe('true')
  })

  it('draws the threads one by one, and never holds the reader up', async () => {
    const { result } = renderHook(() =>
      useOverlapScoreLab({ spec, locale: 'en' }),
    )
    const count = () => result.current.view.ladder.sum.count
    expect(count()).toBe('9 of 10')
    act(() => result.current.onSummaryChange('rephrased'))
    expect(count()).toBe('0 of 10')
    act(() => result.current.onSummaryChange('close-copy'))
    expect(result.current.view.reading).toContain('Summary 3 has 8')
    await waitFor(() => expect(count()).toBe('8 of 10'), { timeout: 3000 })
  })

  it('draws them all at once when motion is reduced', () => {
    stubLessMotion()
    const { result } = renderHook(() =>
      useOverlapScoreLab({ spec, locale: 'en' }),
    )
    expect(result.current.isStill).toBe(true)
    act(() => result.current.onSummaryChange('rephrased'))
    expect(result.current.view.ladder.sum.count).toBe('5 of 10')
  })

  it('gives every control a name an agent can use', async () => {
    const agent = createAgent()
    const { reading } = show()
    for (const { label, component, ref } of agent.snapshot())
      expect(label, `${component} ${ref}`).toBeTruthy()
    const judge = screen.getByRole('switch')
    fireEvent.click(judge)
    expect(reading()).toContain('The judge')
  })
})
