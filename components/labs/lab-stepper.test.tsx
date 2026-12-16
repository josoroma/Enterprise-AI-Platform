// @vitest-environment jsdom
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeAll, describe, expect, it, vi } from 'vitest'

import { LabStepper } from '@/components/labs/lab-stepper'
import { LAB_TEXT } from '@/lib/labs/constants'
import { stubBrowser } from '@/lib/testing/browser-stubs'

beforeAll(stubBrowser)

const show = (step: number) => {
  const onStepChange = vi.fn()
  render(
    <LabStepper
      locale='en'
      label='Week'
      display={`${step} of 24`}
      step={step}
      min={1}
      max={24}
      onStepChange={onStepChange}
    />,
  )
  return { onStepChange, user: userEvent.setup() }
}
const back = () => screen.getByRole('button', { name: LAB_TEXT.back.en })
const forward = () => screen.getByRole('button', { name: LAB_TEXT.forward.en })

describe('LabStepper', () => {
  it('moves one step with the buttons and anywhere with the slider', async () => {
    const { onStepChange, user } = show(5)
    await user.click(back())
    await user.click(forward())
    screen.getByRole('slider', { name: 'Week' }).focus()
    await user.keyboard('{End}')
    expect(onStepChange.mock.calls).toEqual([[4], [6], [24]])
  })

  it.each([
    [1, back],
    [24, forward],
  ])('keeps focus on a button with nowhere to go: %i', async (step, button) => {
    const { onStepChange, user } = show(step)
    button().focus()
    await user.keyboard('{Enter}')
    expect(onStepChange).not.toHaveBeenCalled()
    expect(document.activeElement).toBe(button())
    expect(button().getAttribute('aria-disabled')).toBe('true')
  })

  it('can say what its buttons do', () => {
    render(
      <LabStepper
        locale='en'
        label='Merges'
        display='0 of 3'
        step={0}
        max={3}
        back='Undo the last merge'
        forward='Apply the next merge'
        onStepChange={() => {}}
      />,
    )
    screen.getByRole('button', { name: 'Undo the last merge' })
    screen.getByRole('button', { name: 'Apply the next merge' })
  })
})
