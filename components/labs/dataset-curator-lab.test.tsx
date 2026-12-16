// @vitest-environment jsdom
import { fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createAgent } from '@ui-sdk/react/agent'
import { renderToString } from 'react-dom/server'
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'

import { DatasetCuratorLab } from '@/components/labs/dataset-curator-lab'
import { LOCALES } from '@/lib/i18n/constants'
import type { Locale } from '@/lib/i18n/types'
import { LAB_TEXT } from '@/lib/labs/constants'
import { DATASET_CURATOR_TEXT } from '@/lib/labs/dataset-curator/constants'
import type { Action } from '@/lib/labs/dataset-curator/types'
import { bestActions } from '@/lib/labs/dataset-curator/utils'
import { stubBrowser, stubLessMotion } from '@/lib/testing/browser-stubs'
import { labSample } from '@/lib/testing/lab-sample'

const spec = labSample('dataset-curator', 'training-and-fine-tuning')
const best = bestActions(spec.examples)

beforeAll(stubBrowser)
afterEach(() => vi.unstubAllGlobals())

const show = (locale: Locale = 'en') => {
  const { container } = render(
    <DatasetCuratorLab spec={spec} locale={locale} />,
  )
  // jsdom has no container queries, so both drawings are there. A phone's is
  // the first one.
  const [toolbar] = screen.getAllByRole('toolbar')
  if (!toolbar) throw new Error('There is no drawing')
  const button = (name: keyof typeof DATASET_CURATOR_TEXT) =>
    screen.getByRole('button', { name: DATASET_CURATOR_TEXT[name][locale] })
  return {
    container,
    user: userEvent.setup(),
    button,
    tiles: () => within(toolbar).getAllByRole('button'),
    choice: (action: Action) =>
      screen.getByRole('radio', { name: DATASET_CURATOR_TEXT[action][locale] }),
    answers: () =>
      screen
        .getAllByRole('listitem')
        .map((item) => item.querySelector('p:last-of-type')?.textContent),
    reading: () =>
      screen
        .getByText(LAB_TEXT.reading[locale])
        .parentElement?.querySelector('[aria-live=polite]')?.textContent,
    goal: () =>
      screen.getByText(
        (_, element) =>
          element?.tagName === 'STRONG' &&
          /^(Reto|Challenge)/.test(element.textContent ?? ''),
      ).parentElement?.textContent,
  }
}

describe('DatasetCuratorLab', () => {
  it.each(LOCALES)('is complete before scripts run, %s', (locale) => {
    const html = renderToString(
      <DatasetCuratorLab spec={spec} locale={locale} />,
    )
    const page = new DOMParser().parseFromString(html, 'text/html')
    const text = page.body.textContent
    for (const key of ['title', 'task', 'ask', 'legend', 'train'] as const)
      expect(text).toContain(DATASET_CURATOR_TEXT[key][locale])
    for (const { question } of spec.tests)
      expect(text).toContain(question[locale])
    const drawings = page.querySelectorAll('svg[role=group]')
    expect(
      [...drawings].map((svg) => svg.getAttribute('viewBox')?.split(' ')[2]),
    ).toEqual(['310', '640'])
    expect(html).not.toMatch(/undefined|NaN|\{\w+\}/)
  })

  it.each(LOCALES)(
    'goes from start to goal by mouse, %s',
    async (locale) => {
      const { user, tiles, choice, button, goal, answers } = show(locale)
      expect(goal()).toContain(LAB_TEXT.goal[locale])
      expect(button('train').getAttribute('aria-disabled')).toBe('true')
      const own = tiles()
      for (const [at, { id, problem }] of spec.examples.entries()) {
        const tile = own[at]
        if (!tile) throw new Error(`There is no tile for ${id}`)
        if (!problem) continue
        await user.click(tile)
        await user.click(choice(best[id] ?? 'keep'))
      }
      expect(goal()).not.toContain(LAB_TEXT.goalReached[locale])
      await user.click(button('train'))
      expect(goal()).toBe(
        `${LAB_TEXT.goalReached[locale]}. ${spec.finding[locale]}`,
      )
      expect(answers()).toEqual(
        spec.tests.map(
          (test) => test.answers.find(({ isRight }) => isRight)?.text[locale],
        ),
      )
    },
    20_000,
  )

  it('goes from start to goal with the keyboard alone', async () => {
    const { user, button, goal, reading } = show()
    button('next').focus()
    for (const [at, { id, fixed }] of spec.examples.entries()) {
      // Nothing is chosen yet, so Tab lands on the first option.
      button('next').focus()
      await user.tab()
      const action = best[id] ?? 'keep'
      if (action === 'keep') await user.keyboard(' ')
      else await user.keyboard('{ArrowRight}')
      expect(reading()).toContain(
        fixed ? 'Fixed.' : action === 'keep' ? 'Kept.' : 'Removed.',
      )
      if (at === spec.examples.length - 1) break
      button('next').focus()
      await user.keyboard('{Enter}')
    }
    button('train').focus()
    await user.keyboard('{Enter}')
    expect(goal()).toContain(LAB_TEXT.goalReached.en)
    // The button has nothing left to do and keeps the focus.
    expect(document.activeElement).toBe(button('train'))
  }, 20_000)

  it('gives the examples one tab stop, and the arrows open them', async () => {
    const { user, tiles, reading } = show()
    expect(tiles().map((tile) => tile.getAttribute('tabindex'))).toEqual([
      '0',
      ...Array.from({ length: 9 }, () => '-1'),
    ])
    const at = () =>
      tiles().findIndex((tile) => tile.getAttribute('aria-pressed') === 'true')
    tiles()[0]?.focus()
    await user.keyboard('{ArrowRight}{ArrowDown}{ArrowRight}')
    expect(at()).toBe(3)
    expect(document.activeElement).toBe(tiles()[3])
    expect(reading()).toBe('Example 4. It teaches the same thing as example 5.')
    await user.keyboard('{End}{ArrowRight}')
    expect(at()).toBe(9)
    await user.keyboard('{ArrowLeft}{Home}{ArrowLeft}')
    expect(at()).toBe(0)
  })

  it('opens an example by tapping it or with the arrows beside it', () => {
    const { tiles, button } = show()
    const open = () =>
      screen.getByText(/^Example \d+ of 10$/, {
        ignore: '[aria-hidden] *',
      }).textContent
    expect(button('previous').getAttribute('aria-disabled')).toBe('true')
    fireEvent.click(button('next'))
    expect(open()).toBe('Example 2 of 10')
    const tile = tiles()[9]
    if (!tile) throw new Error('There is no tile 10')
    fireEvent.click(tile)
    expect(open()).toBe('Example 10 of 10')
    expect(button('next').getAttribute('aria-disabled')).toBe('true')
  })

  it('leaves a space after a name, so no word breaks in large text', () => {
    show('es')
    const name = screen.getAllByText('Respuesta')[0]
    expect(name?.parentElement?.textContent).toBe(
      'Respuesta: Cada ocho horas de costura.',
    )
  })

  it('says why only once the reader has decided', async () => {
    const { user, button, choice } = show()
    await user.click(button('next'))
    const seen = (text: string) =>
      screen.getAllByText(text).filter((item) => !item.closest('[aria-hidden]'))
    const why = spec.examples[1]?.why.en ?? ''
    expect(screen.queryByText(DATASET_CURATOR_TEXT.later.en)).not.toBeNull()
    expect(seen(why)).toHaveLength(0)
    await user.click(choice('keep'))
    expect(seen(why)).toHaveLength(1)
    expect(screen.queryByText(DATASET_CURATOR_TEXT.later.en)).toBeNull()
  })

  it('changes the answers with the button, not with a decision', async () => {
    const { user, button, choice, answers } = show()
    await user.click(button('next'))
    await user.click(choice('fix'))
    expect(answers()[0]).toBe('You need a new motor.')
    screen.getByText('Pending changes: 1')
    await user.click(button('train'))
    expect(answers()[0]).toBe('Change the needle and try again.')
    screen.getByText('Examples it has seen: 10')
    expect(screen.getAllByText('changed')).toHaveLength(1)
  }, 12_000)

  it('starts over', async () => {
    const { user, button, choice, goal, reading, answers } = show()
    const restart = screen.getByRole('button', { name: LAB_TEXT.restart.en })
    expect(restart.getAttribute('aria-disabled')).toBe('true')
    const first = reading()
    await user.click(button('next'))
    await user.click(choice('fix'))
    await user.click(button('train'))
    await user.click(restart)
    expect(reading()).toBe(first)
    expect(goal()).toContain('answer the 4 tests correctly')
    expect(answers()[0]).toBe('You need a new motor.')
    expect(choice('keep').getAttribute('aria-checked')).toBe('false')
  }, 12_000)

  it('drops nothing into the model when motion is reduced', async () => {
    const fallen = (container: HTMLElement) =>
      container.querySelectorAll('svg[role=group] > g[aria-hidden] rect').length
    const moving = show()
    await moving.user.click(moving.choice('remove'))
    await moving.user.click(moving.button('train'))
    expect(fallen(moving.container)).toBe(2 * (spec.examples.length - 1))
    moving.container.remove()

    stubLessMotion()
    const still = show()
    await still.user.click(still.choice('remove'))
    await still.user.click(still.button('train'))
    expect(fallen(still.container)).toBe(0)
  }, 12_000)

  it('gives every control a name an agent can use', async () => {
    const agent = createAgent()
    const { reading } = show()
    for (const { label, component, ref } of agent.snapshot())
      expect(label, `${component} ${ref}`).toBeTruthy()
    const { ok, error } = await agent.act({
      steps: [
        {
          ref: DATASET_CURATOR_TEXT.ask.en,
          action: 'setValue',
          args: ['remove'],
        },
      ],
    })
    expect(ok, error?.message).toBe(true)
    expect(reading()).toContain('Example 1. Removed.')
  })
})
