// @vitest-environment jsdom
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createAgent } from '@ui-sdk/react/agent'
import { renderToString } from 'react-dom/server'
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'

import { CodeExplorerLab } from '@/components/labs/code-explorer-lab'
import { LOCALES } from '@/lib/i18n/constants'
import type { Locale } from '@/lib/i18n/types'
import { CODE_EXPLORER_TEXT } from '@/lib/labs/code-explorer/constants'
import type { CodeExplorerSpec } from '@/lib/labs/code-explorer/schema'
import { LAB_TEXT } from '@/lib/labs/constants'
import { stubBrowser } from '@/lib/testing/browser-stubs'
import { labSample } from '@/lib/testing/lab-sample'

const motion = vi.hoisted(() => ({ still: true }))

vi.mock('@/hooks/use-less-motion', () => ({
  useLessMotion: () => motion.still,
}))

beforeAll(stubBrowser)
afterEach(() => {
  motion.still = true
})

const spec = labSample('code-explorer', 'built-in-tools')

const open = (locale: Locale, settings: CodeExplorerSpec = spec) => {
  const { container } = render(
    <CodeExplorerLab spec={settings} locale={locale} />,
  )
  const user = userEvent.setup()
  const button = (name: string | RegExp) => screen.getByRole('button', { name })
  return {
    user,
    container,
    button,
    press: (name: string | RegExp) => user.click(button(name)),
    use: (tool: string) =>
      user.click(screen.getByRole('radio', { name: tool })),
    next: () => button(LAB_TEXT.forward[locale]),
    drawing: () => screen.getByRole('img').getAttribute('aria-label') ?? '',
    said: () =>
      [...container.querySelectorAll('[aria-live=polite]')]
        .map(({ textContent }) => textContent)
        .join(' '),
    result: () =>
      screen.getByRole('group', { name: CODE_EXPLORER_TEXT.result[locale] }),
  }
}

describe.each(LOCALES)('the lab in %s', (locale) => {
  it('takes the job from start to goal', async () => {
    const lab = open(locale)
    const label = (id: string) =>
      spec.steps
        .flatMap((step) => (step.kind === 'edit' ? step.edits : []))
        .find((edit) => edit.id === id)?.label[locale] ?? ''
    expect(lab.next().getAttribute('aria-disabled')).toBe('true')
    await lab.use('Grep')
    await lab.press('serviceFee')
    await lab.user.click(lab.next())
    await lab.press('bookingFee')
    await lab.press(/4/)
    await lab.user.click(lab.next())
    await lab.use('Read')
    await lab.press('amounts.ts')
    await lab.use('Edit')
    await lab.press(label('function'))
    await lab.user.click(lab.next())
    await lab.use('Glob')
    expect(lab.said()).not.toContain(LAB_TEXT.goalReached[locale])
    await lab.press('**/*.test.ts')
    expect(lab.said()).toContain(LAB_TEXT.goalReached[locale])
    expect(lab.said()).toContain('395')
    await lab.press(LAB_TEXT.restart[locale])
    expect(lab.said()).not.toContain(LAB_TEXT.goalReached[locale])
    expect(lab.drawing()).toContain(CODE_EXPLORER_TEXT.drawingEmpty[locale])
  })

  it('arrives as the page the reader gets', () => {
    const html = renderToString(<CodeExplorerLab spec={spec} locale={locale} />)
    expect(html).toContain('pricing/')
    expect(html).not.toContain('undefined')
  })
})

describe('each tool', () => {
  it('Glob answers about names, and says why it found none', async () => {
    const lab = open('en')
    await lab.press('**/*serviceFee*')
    expect(lab.said()).toContain('Wrong. Glob compares file paths')
    expect(lab.result().textContent).toContain('No files found')
    await lab.press('src/pricing/*')
    expect(lab.drawing()).toContain(
      'Only the name: amounts.ts, coupons.ts and index.ts.',
    )
  })

  it('Grep shows each line and marks the text', async () => {
    const lab = open('en')
    await lab.use('Grep')
    await lab.press('serviceFee')
    expect(lab.said()).toContain('Right. It is in amounts.ts, line 6.')
    expect(lab.result().textContent).toContain(
      'src/pricing/amounts.ts:6:export',
    )
    expect(lab.result().querySelectorAll('mark')).toHaveLength(4)
    expect(lab.drawing()).toContain('1 line of amounts.ts')
    expect(lab.drawing()).toContain('Context: 80 tokens.')
  })

  it('Read offers what the searches found, and everything', async () => {
    const lab = open('en')
    await lab.use('Read')
    const offered = () =>
      within(screen.getByRole('group', { name: CODE_EXPLORER_TEXT.read.en }))
        .getAllByRole('button')
        .map(({ textContent }) => textContent)
    expect(offered()).toEqual(['All 12 files'])
    await lab.use('Grep')
    await lab.press('serviceFee')
    await lab.use('Read')
    expect(offered()).toEqual([
      'amounts.ts',
      'index.ts',
      'refunds.ts',
      'All 12 files',
    ])
    await lab.press('All 12 files')
    expect(offered()).toHaveLength(4)
    expect(lab.said()).toContain('The call added 2,223 tokens.')
    expect(screen.getByText(/There are already more than 550\./)).toBeTruthy()
  })

  it('Edit fails when its text is there twice, and says so', async () => {
    const lab = open('en')
    await lab.use('Read')
    await lab.press('All 12 files')
    await lab.user.click(lab.next())
    await lab.press('Answer: 4 files')
    await lab.user.click(lab.next())
    await lab.use('Edit')
    await lab.press('Only the 0.08 line')
    expect(lab.said()).toContain('Wrong. That text appears 2 times.')
    expect(lab.result().textContent).toContain('Found 2 matches')
    expect(lab.drawing()).toContain('Crossed: amounts.ts.')
    expect(lab.next().getAttribute('aria-disabled')).toBe('true')
  })
})

describe('the answer about the callers', () => {
  it('can be wrong, and tried again', async () => {
    const lab = open('en')
    await lab.use('Grep')
    await lab.press('serviceFee')
    await lab.user.click(lab.next())
    await lab.press('Answer: 1 file')
    expect(lab.said()).toContain('Wrong. 3 files are missing')
    expect(lab.drawing()).toContain(
      'Crossed: receipt.ts, cart.ts and groups.ts.',
    )
    await lab.press('bookingFee')
    await lab.press('Answer: 4 files')
    expect(lab.said()).toContain('Right. There are 4')
  })
})

describe('the keyboard', () => {
  it('makes a call and goes on without losing the focus', async () => {
    const lab = open('en')
    await lab.user.tab()
    expect(document.activeElement).toBe(lab.next())
    await lab.user.tab()
    await lab.user.keyboard('{ArrowRight}')
    expect(
      screen.getByRole('radio', { name: 'Grep' }).getAttribute('aria-checked'),
    ).toBe('true')
    await lab.user.tab()
    expect(document.activeElement).toBe(lab.button('serviceFee'))
    await lab.user.keyboard('{Enter}')
    lab.next().focus()
    await lab.user.keyboard('{Enter}')
    // The same button now gives the answer of the second step.
    expect(document.activeElement).toBe(lab.button('Answer: 1 file'))
  })
})

describe('an agent', () => {
  it('finds every control by its name', async () => {
    const lab = open('en')
    const agent = createAgent()
    for (const { label, component, ref } of agent.snapshot())
      expect(label, `${component} ${ref}`).toBeTruthy()
    await lab.use('Grep')
    const { ok, error } = await agent.act({
      steps: [{ ref: 'serviceFee', action: 'press', args: [] }],
    })
    expect(ok, error?.message).toBe(true)
    expect(lab.said()).toContain('It is in amounts.ts, line 6.')
  })
})

describe('motion', () => {
  it('crosses the program after a call, unless the reader wants less', async () => {
    motion.still = false
    const lab = open('en')
    const shapes = () => lab.container.querySelectorAll('svg path').length
    await lab.use('Grep')
    const before = shapes()
    await lab.press('serviceFee')
    // Three pieces on their way in each drawing, besides checks and segments.
    expect(shapes() - before).toBeGreaterThanOrEqual(10)
  })
})
