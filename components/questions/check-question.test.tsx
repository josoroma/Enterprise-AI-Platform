// @vitest-environment jsdom
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeAll, describe, expect, it, vi } from 'vitest'

import { CheckQuestion } from '@/components/questions/check-question'
import type { Question } from '@/lib/content/schema'
import { stubBrowser } from '@/lib/testing/browser-stubs'

beforeAll(stubBrowser)

const option = (id: string, correct: boolean) => ({
  id,
  text: { es: `Opción ${id}`, en: `Choice ${id}` },
  correct,
  why: { es: `Motivo ${id}`, en: `Reason ${id}` },
})

const single: Question = {
  id: 'one-answer',
  type: 'single',
  objective: 'any',
  prompt: { es: '¿Cuál?', en: 'Which one?' },
  options: [
    option('a', true),
    option('b', false),
    option('c', false),
    option('d', false),
  ],
}

const multiple: Question = {
  ...single,
  id: 'two-answers',
  type: 'multiple',
  prompt: { es: '¿Cuáles dos?', en: 'Which two?' },
  options: [
    option('a', true),
    option('b', false),
    option('c', true),
    option('d', false),
    option('e', false),
  ],
}

const show = (question: Question) => {
  render(
    <CheckQuestion question={question} terms={[]} sources={[]} locale='en' />,
  )
  return userEvent.setup()
}

const review = () =>
  screen.getByRole('group', { name: 'Why, option by option' })

const row = (id: string) => {
  const item = within(review())
    .getAllByRole('listitem')
    .find((entry) => entry.textContent?.includes(`Choice ${id}`))
  if (!item) throw new Error(`No row for ${id}`)
  return item
}

describe('a question with one right answer', () => {
  it('explains every option after a right answer and takes focus there', async () => {
    const user = show(single)
    expect(screen.getByRole('radiogroup', { name: 'Which one?' })).toBeDefined()
    await user.click(screen.getByText('Choice a'))
    await user.click(screen.getByRole('button', { name: 'Check answer' }))

    expect(screen.getByText('Correct').closest('[aria-live]')).not.toBeNull()
    expect(document.activeElement).toBe(review())
    expect(row('a').textContent).toContain('Right option, your answer')
    for (const id of ['a', 'b', 'c', 'd'])
      expect(row(id).textContent).toContain(`Reason ${id}`)
    expect(screen.queryByRole('radio')).toBeNull()
  })

  it('brings a result taller than the window into view from its first line', async () => {
    const scroll = vi.spyOn(Element.prototype, 'scrollIntoView')
    const height = vi.spyOn(HTMLElement.prototype, 'offsetHeight', 'get')
    height.mockReturnValue(window.innerHeight * 2)
    const user = show(single)
    await user.click(screen.getByText('Choice a'))
    await user.click(screen.getByRole('button', { name: 'Check answer' }))
    expect(scroll).toHaveBeenCalledExactlyOnceWith({ block: 'start' })
    expect(scroll.mock.contexts).toEqual([review()])
    vi.restoreAllMocks()
  })

  it('shows which option was right after a wrong answer', async () => {
    const user = show(single)
    await user.click(screen.getByText('Choice b'))
    await user.click(screen.getByRole('button', { name: 'Check answer' }))

    expect(screen.getByText('Not correct')).toBeDefined()
    expect(row('b').textContent).toContain('Wrong option, your answer')
    expect(row('a').textContent).toContain('Right option')
    expect(row('a').textContent).not.toContain('your answer')
  })

  it('clears the answer on a retry and goes back to the question', async () => {
    const user = show(single)
    await user.click(screen.getByText('Choice b'))
    await user.click(screen.getByRole('button', { name: 'Check answer' }))
    await user.click(screen.getByRole('button', { name: 'Try again' }))

    expect(document.activeElement).toBe(
      screen.getByRole('heading', { name: 'Which one?' }),
    )
    expect(screen.queryByText('Not correct')).toBeNull()
    for (const radio of screen.getAllByRole('radio'))
      expect(radio.getAttribute('aria-checked')).toBe('false')
  })

  it('asks for a choice before giving a result', async () => {
    const user = show(single)
    await user.click(screen.getByRole('button', { name: 'Check answer' }))
    const message = screen.getByText('Choose an option to see the result.')
    expect(message.closest('[aria-live="polite"]')).not.toBeNull()
    await user.click(screen.getByText('Choice a'))
    expect(screen.queryByText('Choose an option to see the result.')).toBeNull()
  })

  it('works with the keyboard alone', async () => {
    const user = show(single)
    await user.tab()
    await user.keyboard(' ')
    const [first, second] = screen.getAllByRole('radio')
    expect(first?.getAttribute('aria-checked')).toBe('true')
    await user.keyboard('{ArrowDown}')
    expect(second?.getAttribute('aria-checked')).toBe('true')
    await user.keyboard('{Enter}')
    expect(document.activeElement).toBe(review())
    await user.tab()
    await user.keyboard('{Enter}')
    expect(screen.getAllByRole('radio')).toHaveLength(4)
  })
})

describe('a question with several right answers', () => {
  it('says how many to choose and keeps count', async () => {
    const user = show(multiple)
    const group = screen.getByRole('group', { name: 'Which two?' })
    const help = document.getElementById(
      group.getAttribute('aria-describedby') ?? '',
    )
    expect(help?.textContent).toBe('Options chosen: 0 of 2')
    await user.click(screen.getByText('Choice a'))
    expect(help?.textContent).toBe('Options chosen: 1 of 2')

    await user.click(screen.getByRole('button', { name: 'Check answer' }))
    expect(
      screen.getByText('Choose 2 options to see the result. You have 1 now.'),
    ).toBeDefined()
  })

  it('says it out loud when the reader chose too many', async () => {
    const user = show(multiple)
    for (const id of ['a', 'b', 'c'])
      await user.click(screen.getByText(`Choice ${id}`))
    await user.click(screen.getByRole('button', { name: 'Check answer' }))
    const message = screen.getByText(/You have 3 now/)
    expect(message.closest('[aria-live="polite"]')).not.toBeNull()
  })

  it('needs the exact set', async () => {
    const user = show(multiple)
    await user.click(screen.getByText('Choice a'))
    await user.click(screen.getByText('Choice b'))
    await user.click(screen.getByRole('button', { name: 'Check answer' }))
    expect(screen.getByText('Not correct')).toBeDefined()
    expect(row('c').textContent).toContain('Right option')

    await user.click(screen.getByRole('button', { name: 'Try again' }))
    await user.click(screen.getByText('Choice a'))
    await user.click(screen.getByText('Choice c'))
    await user.click(screen.getByRole('button', { name: 'Check answer' }))
    expect(screen.getByText('Correct')).toBeDefined()
  })

  it('works with the keyboard alone', async () => {
    const user = show(multiple)
    const right = screen
      .getAllByRole('checkbox')
      .filter((box) =>
        /Choice [ac]/.test(box.closest('label')?.textContent ?? ''),
      )
    for (const box of right) {
      box.focus()
      await user.keyboard(' ')
      expect(box.getAttribute('aria-checked')).toBe('true')
    }
    await user.keyboard('{Enter}')
    expect(screen.getByText('Correct')).toBeDefined()
    expect(document.activeElement).toBe(review())
  })
})
