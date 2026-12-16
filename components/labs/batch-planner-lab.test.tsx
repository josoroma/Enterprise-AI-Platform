// @vitest-environment jsdom
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderToString } from 'react-dom/server'
import { beforeAll, describe, expect, it } from 'vitest'

import { BatchPlannerLab } from '@/components/labs/batch-planner-lab'
import { LOCALES } from '@/lib/i18n/constants'
import type { Locale } from '@/lib/i18n/types'
import { BATCH_PLANNER_TEXT } from '@/lib/labs/batch-planner/constants'
import { LAB_TEXT } from '@/lib/labs/constants'
import { stubBrowser } from '@/lib/testing/browser-stubs'
import { labSample } from '@/lib/testing/lab-sample'

beforeAll(stubBrowser)

const spec = labSample('batch-planner', 'batch-processing')
const SAY = BATCH_PLANNER_TEXT

const open = (locale: Locale) => {
  render(<BatchPlannerLab spec={spec} locale={locale} />)
  const user = userEvent.setup()
  const choose = (group: string, option: string) =>
    user.click(
      within(screen.getByRole('radiogroup', { name: group })).getByRole(
        'radio',
        { name: option },
      ),
    )
  return {
    user,
    every: (hours: number) => choose(SAY.interval[locale], `${hours} h`),
    send: (way: 'batch' | 'direct') =>
      choose(SAY.question[locale], SAY[way][locale]),
    another: () =>
      user.click(screen.getByRole('button', { name: SAY.another[locale] })),
  }
}

/** The drawing is there at two widths, and CSS shows one. */
const drawing = () => screen.getAllByRole('img')[0]?.getAttribute('aria-label')

const reading = (locale: Locale) =>
  screen.getByText(LAB_TEXT.reading[locale]).nextElementSibling?.textContent

describe('BatchPlannerLab', () => {
  it.each(LOCALES)('shows its drawing before scripts run, in %s', (locale) => {
    const html = renderToString(<BatchPlannerLab spec={spec} locale={locale} />)
    expect(html).toContain(SAY.title[locale])
    expect(html.match(/role="img"/g)).toHaveLength(2)
  })

  it.each(LOCALES)('goes from a wrong answer to the goal, in %s', async (l) => {
    const { every, send, another } = open(l)
    await every(24)
    expect(reading(l)).toContain(SAY.late[l])
    expect(screen.queryByRole('button', { name: SAY.another[l] })).toBeNull()
    await every(4)
    expect(reading(l)).toContain(SAY.tooOften[l])
    await every(12)
    expect(reading(l)).toContain(SAY.good[l])
    await another()
    await send('direct')
    await another()
    await every(24)
    await another()
    await every(4)
    expect(reading(l)).toContain(SAY.late[l])
    await send('direct')
    expect(screen.getByText(`${LAB_TEXT.goalReached[l]}.`)).toBeDefined()
    expect(screen.getByText(spec.finding[l], { exact: false })).toBeDefined()
    expect(screen.queryByRole('button', { name: SAY.another[l] })).toBeNull()
  })

  it('changes the drawing with the interval', async () => {
    const { every } = open('en')
    expect(drawing()).toContain('A batch leaves every 48 hours')
    await every(8)
    expect(drawing()).toContain('comes back 32 hours after it arrives')
  })

  it('takes the interval away when there are no batches', async () => {
    const { send } = open('en')
    await send('direct')
    expect(
      screen.queryByRole('radiogroup', { name: SAY.interval.en }),
    ).toBeNull()
    expect(screen.getByText(SAY.noInterval.en)).toBeDefined()
    expect(reading('en')).toContain(SAY.tooDear.en)
  })

  it('moves focus to the question with the next job and a new start', async () => {
    const { user, every, another } = open('en')
    await every(12)
    await another()
    expect(document.activeElement?.textContent).toBe(SAY.question.en)
    await user.click(screen.getByRole('button', { name: LAB_TEXT.restart.en }))
    expect(document.activeElement?.textContent).toBe(SAY.question.en)
    expect(drawing()).toContain('A batch leaves every 48 hours')
    expect(screen.queryByText(`(${LAB_TEXT.done.en})`)).toBeNull()
  })
})
