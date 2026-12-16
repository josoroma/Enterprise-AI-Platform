// @vitest-environment jsdom
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { LabFrame } from '@/components/labs/lab-frame'

describe('LabFrame', () => {
  it('keeps the order a phone needs', () => {
    render(
      <LabFrame
        locale='en'
        title='One question at a time'
        task='Choose a case.'
        question='Is there a rule?'
        controls='Start over'
        reading='The case has no answer yet.'
        simulated='The cases are invented.'
      >
        The drawing
      </LabFrame>,
    )
    const text =
      screen.getByRole('group', { name: 'Lab: One question at a time' })
        .textContent ?? ''
    const places = [
      'One question',
      'Choose a case.',
      'Is there a rule?',
      'The drawing',
      'Start over',
      'The case has no answer yet.',
      'The cases are invented.',
    ].map((part) => text.indexOf(part))
    expect(places).not.toContain(-1)
    expect(places).toEqual(places.toSorted((a, b) => a - b))
  })
})
