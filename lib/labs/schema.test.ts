import { describe, expect, it } from 'vitest'

import { LabSpecSchema } from '@/lib/labs/schema'
import { LAB_USES, labSample } from '@/lib/testing/lab-sample'

const problems = (spec: unknown): string =>
  LabSpecSchema.safeParse(spec).error?.message ?? ''

/** Every text in the settings that has both editions. */
const texts = (value: unknown): { es: unknown; en?: unknown }[] => {
  if (typeof value !== 'object' || value === null) return []
  return 'es' in value && 'en' in value
    ? [value]
    : Object.values(value).flatMap(texts)
}

describe('LabSpecSchema', () => {
  it('has a use of every lab to try', () => {
    const ids = LabSpecSchema.options.map(({ shape }) => shape.id.value)
    expect(new Set(LAB_USES.map(({ spec }) => spec.id))).toEqual(new Set(ids))
  })

  it.each(LAB_USES.map((use) => [`${use.spec.id} in ${use.lesson}`, use.spec]))(
    'refuses a text with no English: %s',
    (_, spec) => {
      const copy = structuredClone(spec)
      const [first] = texts(copy)
      if (!first) return
      delete first.en
      expect(problems(copy)).not.toBe('')
    },
  )

  it('refuses a lab that does not exist and a setting nobody reads', () => {
    const spec = labSample('drift-monitor', 'ml-lifecycle')
    expect(problems({ ...spec, id: 'nope' })).not.toBe('')
    expect(problems({ ...spec, note: 'x' })).toMatch(/note/)
  })
})

describe('a line in a language of its own', () => {
  const spec = labSample('chain-builder', 'foundation-models')
  const withSample = (sample: object) => ({
    ...spec,
    forms: spec.forms.map((form, index) =>
      index === 0 ? { ...form, sample } : form,
    ),
  })

  it('says which one, and is then the same in both editions', () => {
    const text = 'Les bateaux partent à cinq heures.'
    expect(problems(withSample({ es: text, en: text, lang: 'fr' }))).toBe('')
    expect(
      problems(withSample({ es: text, en: 'Boats.', lang: 'fr' })),
    ).toMatch(/same in both editions/)
    expect(
      problems(withSample({ es: text, en: text, lang: 'French' })),
    ).not.toBe('')
  })
})

describe('the settings of a token splitter', () => {
  const spec = labSample('token-splitter', 'tokens-and-embeddings')

  it('refuse an id used twice, or one that is not an id', () => {
    const name = (id: string) =>
      problems({
        ...spec,
        samples: spec.samples.map((sample, index) =>
          index === 1 ? { ...sample, id } : sample,
        ),
      })
    expect(name('another')).toBe('')
    expect(name(spec.samples[0]?.id ?? '')).toMatch(/used once/)
    expect(name('Two words')).not.toBe('')
  })
})

describe('the settings of a tray', () => {
  const spec = labSample('sorting-tray', 'what-is-ai')

  it('refuse a card from a group that is not there', () => {
    const cards = spec.cards.map((card, index) =>
      index === 1 ? { ...card, group: 'nope' } : card,
    )
    expect(problems({ ...spec, cards })).not.toBe('')
  })

  it('refuse a group with no cards', () => {
    const { group } = spec.cards[0] ?? {}
    const cards = spec.cards.filter((card) => card.group !== group)
    expect(problems({ ...spec, cards })).not.toBe('')
  })

  it.each([
    'compliance-on-aws',
    'legal-risks-and-model-choice',
    'ml-lifecycle',
    'rag-and-vector-stores',
    'securing-ai-systems',
    'touring-the-console',
  ])('explain the near misses of half of the cards: %s', (lesson) => {
    const { cards } = labSample('sorting-tray', lesson)
    const missed = cards.filter(({ nearMisses }) => nearMisses?.length)
    expect(missed.length * 2).toBeGreaterThanOrEqual(cards.length)
  })

  it('say who does each duty of the compliance cards', () => {
    const { cards } = labSample('sorting-tray', 'compliance-on-aws')
    const backs = cards.map(({ back }) => back?.en)
    expect(backs.filter((back) => back === 'AWS’s part')).toHaveLength(2)
    expect(backs.filter((back) => back === 'Your part')).toHaveLength(8)
  })
})

describe('the settings of a decision path', () => {
  const spec = labSample('decision-path', 'when-to-use-ai')

  it('refuse a case whose answers stop before an end', () => {
    const cases = spec.cases.map((item, index) =>
      index === 0 ? { ...item, path: item.path.slice(0, -1) } : item,
    )
    expect(problems({ ...spec, cases })).not.toBe('')
  })
})
