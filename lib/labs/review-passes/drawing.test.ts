import { describe, expect, it } from 'vitest'

import { CODE, LIT, SIZE } from '@/lib/labs/review-passes/constants'
import { codeOf, fileY, layOut } from '@/lib/labs/review-passes/drawing'
import type { Choice } from '@/lib/labs/review-passes/types'
import { review } from '@/lib/labs/review-passes/utils'
import { labSample } from '@/lib/testing/lab-sample'

const spec = labSample('review-passes', 'breaking-down-work')
const draw = (choice: Choice, runs = 1) =>
  layOut(spec, { ...choice, runs, isMet: false }, review(spec, choice))

describe('codeOf', () => {
  it.each(['close', 'partial', 'skimmed'] as const)(
    'lights a %s file as far as it was read',
    (attention) => {
      const code = codeOf('salary.py', attention)
      expect(code.filter(({ isLit }) => isLit)).toHaveLength(LIT[attention])
      for (const { x, width } of code) {
        expect(x).toBeGreaterThanOrEqual(CODE.from)
        expect(x + width).toBeLessThanOrEqual(CODE.to + 0.01)
      }
    },
  )
})

describe('layOut', () => {
  it('draws one tall pass, or one for each file and one across', () => {
    const one = draw({ way: 'all', reviewer: 'author' })
    expect(one.passes).toHaveLength(1)
    expect(one.passes[0]?.height).toBe(one.height - 2)
    const many = draw({ way: 'both', reviewer: 'author' })
    expect(many.passes.map(({ side }) => side)).toEqual([
      ...spec.files.map(() => 'left'),
      'right',
    ])
    expect(many.passes.at(-1)).toMatchObject({
      number: spec.files.length + 1,
    })
  })

  it('puts a problem between two files halfway, in the lane', () => {
    const { badges } = draw({ way: 'files', reviewer: 'author' })
    const [from, to] = ['time_clock.py', 'payslip.py'].map((file) =>
      fileY(spec.files.indexOf(file)),
    )
    expect(badges.at(-1)).toMatchObject({
      number: 4,
      isFound: false,
      x: SIZE.lane,
      y: ((from ?? 0) + (to ?? 0)) / 2,
    })
  })

  it('joins the two answers of a review that contradicts itself', () => {
    const { links, badges } = draw({ way: 'all', reviewer: 'author' })
    expect(links[0]?.clash).not.toBeNull()
    expect(
      badges.filter(({ number }) => number === 2).map(({ isFound }) => isFound),
    ).toEqual([true, false])
    const better = draw({ way: 'files', reviewer: 'author' })
    expect(better.links.every(({ clash }) => clash === null)).toBe(true)
  })

  it('moves only after the reader has chosen', () => {
    const times = (runs: number) => {
      const { passes, files, links, badges } = draw(
        { way: 'both', reviewer: 'author' },
        runs,
      )
      return [...passes, ...files, ...links, ...badges].map(({ at }) => at)
    }
    expect(times(0).every((at) => at === null)).toBe(true)
    expect(times(1).every((at) => at !== null && at < 2.5)).toBe(true)
  })
})
