// @vitest-environment jsdom
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderToString } from 'react-dom/server'
import { beforeAll, describe, expect, it } from 'vitest'

import { ReviewFindingsLab } from '@/components/labs/review-findings-lab'
import { LOCALES } from '@/lib/i18n/constants'
import type { Locale } from '@/lib/i18n/types'
import { LAB_TEXT } from '@/lib/labs/constants'
import { REVIEW_FINDINGS_TEXT as SAY } from '@/lib/labs/review-findings/constants'
import { stubBrowser } from '@/lib/testing/browser-stubs'
import { labSample } from '@/lib/testing/lab-sample'

beforeAll(stubBrowser)

const spec = labSample('review-findings', 'explicit-criteria')
const wordingOf = (id: string, locale: Locale) =>
  spec.wordings.find((one) => one.id === id)?.text[locale] ?? ''

const open = (locale: Locale) => {
  render(<ReviewFindingsLab spec={spec} locale={locale} />)
  const user = userEvent.setup()
  return {
    flip: (id: string) =>
      user.click(
        screen.getByRole('switch', {
          name: spec.categories.find((one) => one.id === id)?.name[locale],
        }),
      ),
    choose: (name: string) => user.click(screen.getByRole('radio', { name })),
    press: (name: string) => user.click(screen.getByRole('button', { name })),
  }
}

describe('ReviewFindingsLab', () => {
  it.each(LOCALES)('draws the week before any script runs in %s', (locale) => {
    const html = renderToString(
      <ReviewFindingsLab spec={spec} locale={locale} />,
    )
    expect(html).toContain('48%')
    for (const { name } of spec.categories) expect(html).toContain(name[locale])
  })

  it('goes from a team that stops to both cases solved', async () => {
    const { flip, choose, press } = open('en')
    expect(screen.getByText(SAY.stopsHere.en)).toBeDefined()
    await choose('Be conservative')
    expect(screen.getByText(SAY.stopsHere.en)).toBeDefined()
    expect(screen.getAllByText(/also silences a serious bug/)).toHaveLength(2)
    await choose(SAY.noLine.en)
    await flip('comments')
    expect(screen.getByText(SAY.readsOn.en)).toBeDefined()
    expect(screen.getByText(SAY.goalNext.en)).toBeDefined()

    await press(SAY.another.en)
    expect(screen.queryByRole('switch')).toBeNull()
    expect(document.activeElement?.getAttribute('aria-label')).toBe(SAY.week.en)
    await choose(wordingOf('sure', 'en'))
    expect(screen.getByText(SAY.stopsHere.en)).toBeDefined()
    await choose(wordingOf('contradicts', 'en'))
    expect(screen.getByText(SAY.readsOn.en)).toBeDefined()
    expect(screen.getByText(spec.finding.en)).toBeDefined()

    // Once met, the challenge stays met until starting over.
    await choose(wordingOf('accurate', 'en'))
    expect(screen.getByText(spec.finding.en)).toBeDefined()
    await press(LAB_TEXT.restart.en)
    expect(screen.queryByText(spec.finding.en)).toBeNull()
    expect(screen.getAllByRole('switch')).toHaveLength(4)
  })

  it('tells what each lane shows now', async () => {
    const { flip } = open('es')
    const lane = (name: RegExp) =>
      screen.getByRole('img', { name }).getAttribute('aria-label')
    expect(lane(/^Seguridad/)).toContain('Errores graves leídos: 1 de 2')
    await flip('comments')
    expect(lane(/^Seguridad/)).toContain('Errores graves leídos: 2 de 2')
    expect(lane(/^Comentarios/)).toContain('Hallazgos informados: 0 de 11')
  })
})
