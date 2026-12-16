import { describe, expect, it } from 'vitest'

import { LOCALES } from '@/lib/i18n/constants'
import { readTeam, tellStage } from '@/lib/labs/research-team/readings'
import type { TeamState } from '@/lib/labs/research-team/types'
import {
  blameFor,
  callTeam,
  chooseAgent,
  goToStage,
  sendRound,
  startTeam,
  touchPart,
} from '@/lib/labs/research-team/utils'
import { viewDrawing, viewGoal } from '@/lib/labs/research-team/view'
import { LAB_USES, labSample } from '@/lib/testing/lab-sample'

const noise = labSample('research-team', 'coordinator-and-subagents')
const start = startTeam(noise)
const division = goToStage(start, 'division')
const gaps = goToStage(start, 'gaps')

const read = (state: TeamState) => readTeam(noise, state, 'en')
const touch = (state: TeamState, ...parts: string[]) =>
  parts.reduce(touchPart, state)

describe('the reading of the first report', () => {
  it('counts what the report covers', () => {
    expect(read(start)).toMatchObject({ tone: 'plain' })
    expect(read(start).text).toContain('3 of 9 parts and cost 18 searches')
  })

  it('says why each answer is right or wrong', () => {
    const searches = read(blameFor(start, 'searches'))
    expect(searches.tone).toBe('wrong')
    expect(searches.text).toContain('36 searches')
    expect(read(blameFor(start, 'writing')).tone).toBe('wrong')
    const right = read(blameFor(start, 'division'))
    expect(right.tone).toBe('right')
    expect(right.text).toContain(noise.narrow.en)
  })
})

describe('the reading of a split', () => {
  it('starts from the one that failed', () => {
    expect(read(division).text).toBe(
      'This is the split that failed: 6 parts have no subagent, and the work on “Bars and patios” is repeated.',
    )
  })

  it('counts what is left', () => {
    const state = touch(division, 'bars', 'traffic')
    expect(read(state)).toEqual({
      tone: 'plain',
      text: 'A will search “Traffic and motorbikes”. 5 parts still have no subagent.',
    })
    expect(read(touch(state, 'traffic')).text).toContain('no longer search')
  })

  it('blames only the touch that repeats a part', () => {
    const clean = touch(division, 'bars')
    const double = touch(clean, 'music')
    expect(read(double)).toEqual({
      tone: 'wrong',
      text: 'A will search “Street music”. In “Street music”, A and B would read the same sources: 3 repeated searches.',
    })
    expect(read(touch(double, 'sleep')).tone).toBe('plain')
  })

  it('warns when a subagent has too much', () => {
    const state = touch(division, 'traffic', 'garbage', 'roadworks', 'sleep')
    expect(read(state).tone).toBe('wrong')
    expect(read(state).text).toContain('only 2 of the 3 searches')
  })

  it('says what a good split costs', () => {
    const state = touch(
      chooseAgent(touch(division, 'traffic', 'garbage', 'roadworks'), 1),
      'bars',
      'sleep',
      'rules',
      'windows',
    )
    expect(read(state).text).toContain('That is 33 searches')
    const sent = read(sendRound(noise, state))
    expect(sent.tone).toBe('right')
    expect(sent.text).toContain(
      '“Garbage and deliveries” and “Windows and walls” are half done',
    )
  })

  it('names one empty part and counts more', () => {
    expect(read(sendRound(noise, division)).text).toContain('6 empty parts')
    const one = touch(
      chooseAgent(touch(division, 'traffic', 'garbage', 'roadworks'), 1),
      'bars',
      'sleep',
      'rules',
    )
    expect(read(sendRound(noise, one)).text).toBe(
      'The report came back without “Windows and walls”. It was in nobody’s brief.',
    )
  })
})

describe('the reading of the second round', () => {
  it('stops a part that was complete', () => {
    const state = touch(gaps, 'bars')
    expect(read(state)).toEqual({
      tone: 'wrong',
      text: '“Bars and patios” is already complete. Searching it again costs 3 searches and adds nothing.',
    })
    expect(read(touch(state, 'garbage')).tone).toBe('plain')
  })

  it('says what is still half done', () => {
    const state = touch(gaps, 'garbage')
    expect(read(state).text).toContain(
      'Nobody is going back for “Windows and walls” yet.',
    )
    expect(read(sendRound(noise, state))).toEqual({
      tone: 'wrong',
      text: 'The report still has “Windows and walls” half done.',
    })
  })

  it('compares its cost with a whole new round', () => {
    const sent = read(sendRound(noise, touch(gaps, 'garbage', 'windows')))
    expect(sent.tone).toBe('right')
    expect(sent.text).toContain('cost 8 searches')
    expect(sent.text).toContain('would have cost 33')
  })

  it('counts what it repeated', () => {
    const sent = read(
      sendRound(noise, touch(gaps, 'garbage', 'windows', 'bars', 'music')),
    )
    expect(sent.tone).toBe('wrong')
    expect(sent.text).toContain('6 searches that added nothing')
  })
})

describe('the reading of the short question', () => {
  const question = goToStage(start, 'question')

  it('gives the answer whatever it cost', () => {
    for (const call of ['one', 'two', 'all'] as const) {
      const { tone, text } = read(callTeam(question, call))
      expect(text).toContain(noise.short.answer.en)
      expect(tone).toBe(call === 'one' ? 'right' : 'wrong')
    }
  })
})

describe('the drawing', () => {
  it('says each part in words', () => {
    const { description, parts, canTouch } = viewDrawing(
      noise,
      start,
      null,
      'en',
    )
    expect(canTouch).toBe(false)
    expect(description).toContain('Bars and patios: 3 of 3 sources, 3 repeated')
    expect(description).toContain('Sleep and health: empty')
    expect(description).toContain('3 of 9 complete, 18 searches')
    expect(parts.filter(({ filled }) => filled === 1)).toHaveLength(3)
  })

  it('marks the parts that were in no brief', () => {
    const { parts } = viewDrawing(
      noise,
      blameFor(start, 'division'),
      null,
      'en',
    )
    expect(parts.filter(({ tone }) => tone === 'blamed')).toHaveLength(6)
  })

  it('fills a part when its sources arrive, not before', () => {
    const sent = sendRound(noise, division)
    const at = (share: number) =>
      viewDrawing(noise, sent, { kind: 'round', at: share }, 'en')
    expect(at(0.1).parts.every(({ filled }) => filled === 0)).toBe(true)
    expect(at(0.35).agents[0]?.searched).toBeGreaterThan(0)
    expect(at(0.35).agents[0]?.isDone).toBe(false)
    expect(at(1).parts.filter(({ filled }) => filled === 1)).toHaveLength(3)
  })

  it('shows what the whole team did for nothing', () => {
    const { parts } = viewDrawing(
      noise,
      callTeam(goToStage(start, 'question'), 'all'),
      null,
      'en',
    )
    expect(parts.filter(({ tone }) => tone === 'needless')).toHaveLength(8)
    expect(parts.find(({ isAsked }) => isAsked)?.id).toBe('rules')
  })
})

describe.each(
  LAB_USES.flatMap(({ lesson, spec }) =>
    spec.id === 'research-team'
      ? LOCALES.map((locale) => ({ lesson, locale, spec }))
      : [],
  ),
)('the texts in $lesson, $locale', ({ spec, locale }) => {
  it('have every slot filled', () => {
    const first = startTeam(spec)
    const weak = spec.weak.map(({ part }) => part)
    const states = [
      first,
      blameFor(first, 'searches'),
      blameFor(first, 'writing'),
      blameFor(first, 'division'),
      goToStage(first, 'division'),
      sendRound(spec, goToStage(first, 'division')),
      spec.parts.reduce(
        (state, { id }) => touchPart(state, id),
        goToStage(first, 'division'),
      ),
      goToStage(first, 'gaps'),
      sendRound(spec, weak.reduce(touchPart, goToStage(first, 'gaps'))),
      ...(['one', 'two', 'all'] as const).map((call) =>
        callTeam(goToStage(first, 'question'), call),
      ),
    ]
    for (const state of states) {
      const texts = [
        readTeam(spec, state, locale).text,
        tellStage(spec, state, locale),
        viewGoal(spec, state, locale).text,
        viewDrawing(spec, state, null, locale).description,
      ]
      for (const text of texts) expect(text).not.toMatch(/[{}]|undefined|NaN/)
    }
  })
})
