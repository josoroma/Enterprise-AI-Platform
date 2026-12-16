// @vitest-environment jsdom
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { LabGoal } from '@/components/labs/lab-goal'
import { LAB_TEXT } from '@/lib/labs/constants'

const goal = (reached: boolean, onGuess?: () => void) => (
  <LabGoal
    locale='en'
    reached={reached}
    text='Find the threshold that costs least.'
    hint='Look at the two bars.'
    onGuess={onGuess}
  />
)
const button = () => screen.queryByRole('button', { name: LAB_TEXT.guess.en })

describe('LabGoal', () => {
  it('shows its hint until it is reached, and has no button by default', () => {
    const { rerender } = render(goal(false))
    screen.getByText('Look at the two bars.')
    expect(button()).toBeNull()
    rerender(goal(true))
    expect(screen.queryByText('Look at the two bars.')).toBeNull()
    screen.getByText(`${LAB_TEXT.goalReached.en}.`)
  })

  it('takes an answer with a button that comes after the challenge', async () => {
    const onGuess = vi.fn()
    const { container } = render(goal(false, onGuess))
    await userEvent.click(screen.getByRole('button'))
    expect(onGuess).toHaveBeenCalledOnce()
    expect(container.textContent).toMatch(
      new RegExp(`costs least\\..*${LAB_TEXT.guess.en}$`),
    )
  })

  it('keeps focus on its button after the right answer', async () => {
    const onGuess = vi.fn()
    const { rerender } = render(goal(false, onGuess))
    await userEvent.click(screen.getByRole('button'))
    rerender(goal(true, onGuess))
    expect(document.activeElement).toBe(button())
    expect(button()?.getAttribute('aria-disabled')).toBe('true')
    await userEvent.keyboard('{Enter}')
    expect(onGuess).toHaveBeenCalledOnce()
  })
})
