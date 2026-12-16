// @vitest-environment jsdom
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { Switch } from '@/components/ui/switch'

const show = (props: { checked: boolean; disabled?: boolean }) => {
  const onCheckedChange = vi.fn()
  render(
    <Switch
      label='Keep a record'
      {...props}
      onCheckedChange={onCheckedChange}
    />,
  )
  return { onCheckedChange, user: userEvent.setup() }
}
const control = () => screen.getByRole('switch', { name: 'Keep a record' })

describe('Switch', () => {
  it('says its name and its state', () => {
    show({ checked: true })
    expect(control().getAttribute('aria-checked')).toBe('true')
  })

  it('changes once from its label, the mouse and the keyboard', async () => {
    const { onCheckedChange, user } = show({ checked: false })
    await user.click(screen.getByText('Keep a record'))
    await user.click(control())
    await user.keyboard(' ')
    expect(onCheckedChange.mock.calls).toEqual([[true], [true], [true]])
  })

  it('does nothing while it is disabled', async () => {
    const { onCheckedChange, user } = show({ checked: false, disabled: true })
    await user.click(screen.getByText('Keep a record'))
    expect(onCheckedChange).not.toHaveBeenCalled()
  })
})
