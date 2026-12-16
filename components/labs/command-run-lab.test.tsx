// @vitest-environment jsdom
import { cleanup, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderToString } from 'react-dom/server'
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'

import { CommandRunLab } from '@/components/labs/command-run-lab'
import { LOCALES } from '@/lib/i18n/constants'
import type { Locale } from '@/lib/i18n/types'
import { COMMAND_RUN_TEXT, STRIPS } from '@/lib/labs/command-run/constants'
import type { CommandRunSpec } from '@/lib/labs/command-run/schema'
import { findSolutions } from '@/lib/labs/command-run/utils'
import { LAB_TEXT } from '@/lib/labs/constants'
import { stubBrowser } from '@/lib/testing/browser-stubs'
import { labSample } from '@/lib/testing/lab-sample'

const map = labSample('command-run', 'claude-code-in-ci')
const fares = labSample('command-run', 'coding-team-case')

const SAMPLES: [string, CommandRunSpec][] = [
  ['claude-code-in-ci', map],
  ['coding-team-case', fares],
]

const show = (spec: CommandRunSpec, locale: Locale = 'en') => {
  render(<CommandRunLab spec={spec} locale={locale} />)
  const options = () =>
    within(
      screen.getByRole('radiogroup', {
        name: COMMAND_RUN_TEXT.question[locale],
      }),
    ).getAllByRole('radio')
  return {
    user: userEvent.setup(),
    options,
    /** The place of an option among those of its problem. */
    option: (problem: string, id: string) => {
      const at = spec.problems
        .find((item) => item.id === problem)
        ?.options.findIndex((item) => item.id === id)
      const radio = options()[at ?? -1]
      if (!radio) throw new Error(`There is no ${id} in ${problem}`)
      return radio
    },
    next: () =>
      screen.queryByRole('button', { name: COMMAND_RUN_TEXT.next[locale] }),
    restart: () =>
      screen.queryByRole('button', { name: LAB_TEXT.restart[locale] }),
    command: () => screen.getByRole('figure').querySelector('pre')?.textContent,
    runs: () =>
      within(screen.getByRole('list', { name: COMMAND_RUN_TEXT.runs[locale] }))
        .getAllByRole('listitem')
        .map((run) => run.textContent),
    reading: () =>
      screen.getByText(LAB_TEXT.reading[locale]).nextElementSibling
        ?.textContent,
  }
}

beforeAll(() => {
  stubBrowser()
  vi.stubGlobal('scrollBy', () => {})
})
afterEach(cleanup)

describe('CommandRunLab', () => {
  describe.each(SAMPLES)('in %s', (_, spec) => {
    it.each(LOCALES)('is complete before scripts run: %s', (locale) => {
      const html = renderToString(<CommandRunLab spec={spec} locale={locale} />)
      const page = new DOMParser().parseFromString(html, 'text/html')
      const text = page.body.textContent
      expect(text).toContain(spec.story[locale])
      expect(text).toContain(COMMAND_RUN_TEXT.simulated[locale])
      expect(text).toContain(spec.file)
      for (const run of spec.runs) expect(text).toContain(run.name[locale])
      for (const { width, height } of Object.values(STRIPS))
        expect(
          page.querySelectorAll(`svg[viewBox="0 0 ${width} ${height}"]`),
        ).toHaveLength(spec.runs.length)
      expect(html).not.toMatch(/undefined|NaN/)
    })

    it('opens with the challenge to do', () => {
      const { next, restart } = show(spec)
      screen.getByText(`${LAB_TEXT.goal.en}.`)
      expect(next()).toBeNull()
      expect(restart()).toBeNull()
    })

    it('goes from start to goal', async () => {
      const { user, option, next, restart, runs } = show(spec)
      const [solution = {}] = findSolutions(spec)
      for (const [index, { id }] of spec.problems.entries()) {
        expect(screen.queryByText(`${LAB_TEXT.goalReached.en}.`)).toBeNull()
        await user.click(option(id, solution[id] ?? ''))
        const button = next()
        if (index < spec.problems.length - 1) {
          if (!button) throw new Error('There is no way to the next problem')
          await user.click(button)
        }
      }
      screen.getByText(`${LAB_TEXT.goalReached.en}.`)
      expect(screen.getByText(spec.finding.en, { exact: false })).toBeTruthy()
      expect(runs()[2]).toMatch(/Stopped (by the cap )?at turn \d+/)

      const again = restart()
      if (!again) throw new Error('There is no way to start over')
      await user.click(again)
      screen.getByText(`${LAB_TEXT.goal.en}.`)
    }, 20_000)
  })

  it('answers a wrong choice in the runs, in the command and in words', async () => {
    const { user, option, next, command, runs, reading } = show(map)
    await user.click(option('start', 'ask'))
    expect(command()).toContain('"Review this change. Do not ask questions."')
    expect(runs()).toEqual(
      map.runs.map(({ name }) => `${name.en}40 minutes waiting for a person.`),
    )
    const why = map.problems[0]?.options[0]?.why.en ?? ''
    // Next to the options, where its room was, and in the reading.
    expect(screen.getAllByText(why, { exact: false }).length).toBeGreaterThan(1)
    expect(reading()).toContain(`${COMMAND_RUN_TEXT.wrong.en} ${why}`)
    expect(next()).toBeNull()
  })

  it('answers a right one too, and offers the next problem', async () => {
    const { user, option, next, command, runs, reading } = show(map, 'es')
    await user.click(option('start', 'print'))
    expect(command()).toContain('claude -p "Revise este cambio."')
    expect(runs()[0]).toContain('El script recibe frases')
    expect(runs()[2]).toContain('200 vueltas')
    expect(reading()).toContain(COMMAND_RUN_TEXT.right.es)
    const button = next()
    if (!button) throw new Error('There is no way to the next problem')
    await user.click(button)
    expect(document.activeElement?.textContent).toBe(
      COMMAND_RUN_TEXT.question.es,
    )
    // The next problem has options of its own, and none is chosen yet.
    for (const radio of screen
      .getByRole('radiogroup', { name: COMMAND_RUN_TEXT.question.es })
      .querySelectorAll('[role=radio]'))
      expect(radio.getAttribute('aria-checked')).toBe('false')
  })

  it('says that nothing else counts while the command waits', async () => {
    const { user, option, runs, reading } = show(map)
    await user.click(screen.getByRole('button', { name: LAB_TEXT.nextCase.en }))
    await user.click(option('output', 'schema'))
    expect(runs()[0]).toContain('waiting for a person')
    expect(reading()).toContain(COMMAND_RUN_TEXT.allWait.en)
  })

  it('opens the second use with the choices somebody made', () => {
    const { options, command } = show(fares)
    expect(options()[0]?.getAttribute('aria-checked')).toBe('true')
    expect(command()).toContain('--permission-mode dontAsk')
    expect(command()).toContain('--max-turns 4')
  })

  it('works with the keyboard alone', async () => {
    const { user, options, command } = show(map)
    options()[0]?.focus()
    await user.keyboard(' ')
    expect(command()).toContain('Do not ask questions.')
    await user.keyboard('{ArrowDown}')
    expect(command()).toContain('claude -p')
    await user.tab()
    expect(document.activeElement?.textContent).toBe(COMMAND_RUN_TEXT.next.en)
    await user.keyboard('{Enter}')
    expect(document.activeElement?.textContent).toBe(
      COMMAND_RUN_TEXT.question.en,
    )
  })

  it('describes each drawing with what it shows now', async () => {
    const { user, option } = show(map)
    const ways = () =>
      screen
        .getAllByRole('img')
        .map((drawing) => drawing.getAttribute('aria-label'))
    expect(ways()).toContain('First push: a new route. It goes through: Start.')
    await user.click(option('start', 'print'))
    expect(ways()).toContain(
      'First push: a new route. It goes through: Start, Claude (7 turns) and Script.',
    )
  })
})
