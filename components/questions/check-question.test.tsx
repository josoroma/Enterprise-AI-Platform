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
  it('explains every option as soon as one is chosen, and takes focus there', async () => {
    const user = show(single)
    expect(screen.getByRole('group', { name: 'Which one?' })).toBeDefined()
    expect(document.body.textContent).not.toMatch(/Reason|Correct/)
    await user.click(screen.getByText('Choice a'))

    expect(screen.getByText('Correct').closest('[aria-live]')).not.toBeNull()
    expect(document.activeElement).toBe(review())
    expect(row('a').textContent).toContain('Right option, your answer')
    for (const id of ['a', 'b', 'c', 'd'])
      expect(row(id).textContent).toContain(`Reason ${id}`)
    expect(screen.queryByRole('button', { name: /^Choice/ })).toBeNull()
  })

  it('brings a result taller than the window into view from its first line', async () => {
    const scroll = vi.spyOn(Element.prototype, 'scrollIntoView')
    const height = vi.spyOn(HTMLElement.prototype, 'offsetHeight', 'get')
    height.mockReturnValue(window.innerHeight * 2)
    const user = show(single)
    await user.click(screen.getByText('Choice a'))
    expect(scroll).toHaveBeenCalledExactlyOnceWith({ block: 'start' })
    expect(scroll.mock.contexts).toEqual([review()])
    vi.restoreAllMocks()
  })

  it('says why the choice was wrong first, and then which one was right', async () => {
    const user = show(single)
    await user.click(screen.getByText('Choice c'))

    expect(screen.getByText('Not correct')).toBeDefined()
    const [mine, right] = within(review()).getAllByRole('listitem')
    expect(mine?.textContent).toBe('Wrong option, your answerChoice cReason c')
    expect(right?.textContent).toBe('Right optionChoice aReason a')
  })

  it('clears the answer on a retry and goes back to the question', async () => {
    const user = show(single)
    await user.click(screen.getByText('Choice b'))
    await user.click(screen.getByRole('button', { name: 'Try again' }))

    expect(document.activeElement).toBe(
      screen.getByRole('heading', { name: 'Which one?' }),
    )
    expect(screen.queryByText('Not correct')).toBeNull()
    expect(screen.getAllByRole('button', { name: /^Choice/ })).toHaveLength(4)
  })

  it('gives nothing away to a reader who moves by keyboard', async () => {
    const user = show(single)
    await user.tab()
    await user.keyboard('{ArrowDown}{ArrowDown}')
    await user.tab()
    expect(document.body.textContent).not.toMatch(/Reason|Correct/)
    const [, second] = screen.getAllByRole('button')
    expect(document.activeElement).toBe(second)

    await user.keyboard('{Enter}')
    expect(document.activeElement).toBe(review())
    await user.tab()
    await user.keyboard('{Enter}')
    expect(screen.getAllByRole('button', { name: /^Choice/ })).toHaveLength(4)
  })
})

describe('a question with several right answers', () => {
  it('says how many to choose and answers with the last one', async () => {
    const user = show(multiple)
    const group = screen.getByRole('group', { name: 'Which two?' })
    const help = document.getElementById(
      group.getAttribute('aria-describedby') ?? '',
    )
    expect(help?.textContent).toBe(
      'The result appears with the last option. Options chosen: 0 of 2',
    )
    await user.click(screen.getByText('Choice a'))
    expect(help?.textContent).toContain('Options chosen: 1 of 2')
    expect(document.body.textContent).not.toMatch(/Reason|Correct/)

    await user.click(screen.getByText('Choice c'))
    expect(screen.getByText('Correct')).toBeDefined()
  })

  it('lets the reader change their mind before the last one', async () => {
    const user = show(multiple)
    await user.click(screen.getByText('Choice b'))
    await user.click(screen.getByText('Choice b'))
    await user.click(screen.getByText('Choice a'))
    expect(document.body.textContent).not.toMatch(/Reason/)
    await user.click(screen.getByText('Choice c'))
    expect(screen.getByText('Correct')).toBeDefined()
  })

  it('needs the exact set', async () => {
    const user = show(multiple)
    await user.click(screen.getByText('Choice a'))
    await user.click(screen.getByText('Choice b'))
    expect(screen.getByText('Not correct')).toBeDefined()
    expect(row('c').textContent).toContain('Right option')
    // What was chosen, what was missed, then the rest.
    const marks = within(review())
      .getAllByRole('listitem')
      .map((item) => item.textContent?.includes('your answer'))
    expect(marks).toEqual([true, true, false, false, false])

    await user.click(screen.getByRole('button', { name: 'Try again' }))
    await user.click(screen.getByText('Choice a'))
    await user.click(screen.getByText('Choice c'))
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
    }
    expect(screen.getByText('Correct')).toBeDefined()
    expect(document.activeElement).toBe(review())
  })
})
