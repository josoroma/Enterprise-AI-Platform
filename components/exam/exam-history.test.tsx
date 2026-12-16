// @vitest-environment jsdom
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { ExamHistory } from '@/components/exam/exam-history'
import type { ExamRecord } from '@/lib/progress/schema'

const record = (number: number, right: number): ExamRecord => ({
  number,
  day: '2026-12-15',
  right,
  total: 5,
  areas: {},
})

describe('ExamHistory', () => {
  it('reads the best attempt and its mark as separate words', () => {
    render(<ExamHistory history={[record(1, 4), record(2, 2)]} locale='en' />)
    const [latest, best] = screen.getAllByRole('listitem')
    expect(best?.textContent).toContain('Attempt 1 Best')
    expect(latest?.textContent).not.toContain('Best')
  })
})
