// @vitest-environment jsdom
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { LabPicker } from '@/components/labs/lab-picker'

const options = [
  { id: 'pool', text: 'Can we swim on Sunday?', isDone: true },
  { id: 'hall', text: 'How early do I book the hall?' },
]

const show = (value: string | null) => {
  const onValueChange = vi.fn()
  render(
    <LabPicker
      locale='en'
      label='The question'
      options={options}
      value={value}
      onValueChange={onValueChange}
    />,
  )
  return { onValueChange, user: userEvent.setup() }
}

describe('LabPicker', () => {
  it('chooses a sentence by its text', async () => {
    const { onValueChange, user } = show('pool')
    await user.click(screen.getByText('How early do I book the hall?'))
    expect(onValueChange.mock.calls).toEqual([['hall']])
  })

  it('moves with the arrow keys', async () => {
    const { onValueChange, user } = show('pool')
    await user.tab()
    await user.keyboard('{ArrowDown}')
    expect(onValueChange.mock.calls).toEqual([['hall']])
  })

  it('can have nothing chosen', () => {
    show(null)
    screen.getByRole('radiogroup', { name: 'The question' })
    expect(screen.queryByRole('radio', { checked: true })).toBeNull()
  })

  it('says which ones are solved, besides the check', () => {
    show('hall')
    screen.getByRole('radio', {
      name: /^Can we swim on Sunday\?\s?\(solved\)$/,
    })
    screen.getByRole('radio', { name: 'How early do I book the hall?' })
  })

  it('keeps the check’s room in a list to solve, and only there', () => {
    const { container, rerender } = render(
      <LabPicker
        locale='en'
        label='To solve'
        options={options.map((option) => ({ ...option, isDone: false }))}
        value={null}
        onValueChange={vi.fn()}
      />,
    )
    expect(container.querySelectorAll('svg.invisible')).toHaveLength(2)
    rerender(
      <LabPicker
        locale='en'
        label='To choose'
        options={options.map(({ id, text }) => ({ id, text }))}
        value={null}
        onValueChange={vi.fn()}
      />,
    )
    expect(container.querySelectorAll('svg')).toHaveLength(0)
  })
})
