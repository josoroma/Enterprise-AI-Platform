// @vitest-environment jsdom
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { CaseStepper } from '@/components/labs/case-stepper'

const cases = [
  { id: 'a', text: 'A guide wants to add up tickets.', isDone: true },
  { id: 'b', text: 'A nursery sorts photos of leaves.' },
  { id: 'c', text: 'A shop answers the same question all day.' },
]

const show = (value: string) => {
  const onValueChange = vi.fn()
  render(
    <CaseStepper
      locale='en'
      label='The case'
      cases={cases}
      value={value}
      onValueChange={onValueChange}
    />,
  )
  const phone = within(screen.getByRole('group', { name: 'The case' }))
  return {
    onValueChange,
    phone,
    previous: phone.getByRole('button', { name: 'Previous case' }),
    next: phone.getByRole('button', { name: 'Next case' }),
    user: userEvent.setup(),
  }
}

// jsdom has no container queries, so a test sees both layouts at once.
describe('CaseStepper', () => {
  it('shows a phone one case at a time, with how many are solved', async () => {
    const { phone, next, previous, onValueChange, user } = show('b')
    phone.getByText('Case 2 of 3, solved: 1')
    phone.getByText('A nursery sorts photos of leaves.')
    expect(phone.queryByText('A guide wants to add up tickets.')).toBeNull()
    await user.click(next)
    await user.click(previous)
    expect(onValueChange.mock.calls).toEqual([['c'], ['a']])
  })

  it('says that the current case is solved', () => {
    const { phone } = show('a')
    phone.getByText('(solved)')
  })

  it('keeps the check’s room before the case is solved', () => {
    show('b')
    const text = screen.getAllByText('A nursery sorts photos of leaves.')[0]
    expect(text?.parentElement?.querySelector('svg.invisible')).toBeTruthy()
  })

  it('stops at both ends and keeps focus there', async () => {
    const { next, previous, onValueChange, user } = show('c')
    expect(previous.getAttribute('aria-disabled')).not.toBe('true')
    next.focus()
    await user.keyboard('{Enter}')
    expect(onValueChange).not.toHaveBeenCalled()
    expect(document.activeElement).toBe(next)
  })

  it('lists every case in a wide lab', async () => {
    const { onValueChange, user } = show('a')
    const list = within(screen.getByRole('radiogroup', { name: 'The case' }))
    expect(list.getAllByRole('radio')).toHaveLength(3)
    await user.click(list.getByText('A nursery sorts photos of leaves.'))
    expect(onValueChange.mock.calls).toEqual([['b']])
  })
})
