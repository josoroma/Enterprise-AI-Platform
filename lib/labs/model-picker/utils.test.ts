import { describe, expect, it } from 'vitest'

import { BAR_FRAMES, BAR_INSET } from '@/lib/labs/model-picker/constants'
import { modelPickerIssues, picksOf } from '@/lib/labs/model-picker/issues'
import type { JobState, PickerState } from '@/lib/labs/model-picker/types'
import {
  answerJob,
  askQuality,
  byQuality,
  canCache,
  chooseCandidate,
  chooseJob,
  currentJob,
  judge,
  monthOf,
  nextJob,
  placeBar,
  ruledOut,
  startPicker,
  switchCache,
  toggleNeed,
} from '@/lib/labs/model-picker/utils'
import type { ModelPickerSpec } from '@/lib/labs/schema'
import { labSample } from '@/lib/testing/lab-sample'

const cars = labSample('model-picker', 'choosing-a-model')
const toys = labSample('model-picker', 'legal-risks-and-model-choice')

const part = <Item extends { id: string }>(
  items: readonly Item[],
  id: string,
): Item => {
  const item = items.find((each) => each.id === id)
  if (!item) throw new Error(`Nothing called ${id}`)
  return item
}

/** Chooses a candidate for the job on screen and gives it as the answer. */
const answer = (spec: ModelPickerSpec, state: PickerState, id: string) =>
  answerJob(spec, chooseCandidate(state, id))

describe('the model for each job', () => {
  it('is the cheapest of the ones that meet its needs', () => {
    const names = picksOf(cars).map(({ winner }) =>
      winner === undefined ? undefined : cars.candidates[winner]?.id,
    )
    expect(names).toEqual(['colibri', 'colibri', 'vicuna', 'condor'])
  })

  it('is not the cheapest of all for the photos and the contract', () => {
    const jobs = picksOf(cars).flatMap(({ winner, lowest }, index) =>
      winner === lowest ? [] : [cars.jobs[index]?.id],
    )
    expect(jobs).toEqual(['photos', 'contract'])
  })
})

describe('ruledOut', () => {
  it('lists every reason, in the order of the lab', () => {
    const { needs } = part(cars.jobs, 'contract')
    expect(ruledOut(part(cars.candidates, 'colibri'), needs)).toEqual([
      { kind: 'context' },
      { kind: 'quality' },
    ])
    expect(ruledOut(part(cars.candidates, 'condor'), needs)).toEqual([])
    const photos = part(cars.jobs, 'photos').needs
    expect(ruledOut(part(cars.candidates, 'puma'), photos)).toEqual([
      { kind: 'feature', feature: 'photos' },
    ])
  })

  it('keeps a model that is right at a limit', () => {
    const vicuna = part(cars.candidates, 'vicuna')
    const limits = { quality: 88, context: 300_000, seconds: 1.1 }
    expect(ruledOut(vicuna, { features: [], ...limits })).toEqual([])
    const stricter = { quality: 89, context: 300_001, seconds: 1 }
    expect(ruledOut(vicuna, { features: [], ...stricter })).toEqual([
      { kind: 'context' },
      { kind: 'seconds' },
      { kind: 'quality' },
    ])
  })

  it('leaves the giant alone when the toys ask for a 94', () => {
    const { needs } = part(toys.jobs, 'descriptions')
    const left = toys.candidates.filter(
      (item) => ruledOut(item, { ...needs, quality: 94 }).length === 0,
    )
    expect(left.map(({ id }) => id)).toEqual(['giant'])
  })
})

describe('monthOf', () => {
  it('costs less with the repeated part in the cache', () => {
    const { load } = part(cars.jobs, 'chat')
    const vicuna = part(cars.candidates, 'vicuna')
    expect(monthOf(vicuna, load, false)).toBeCloseTo(60, 6)
    expect(monthOf(vicuna, load, true)).toBeCloseTo(34.08, 6)
  })

  it('counts energy when there are no prices', () => {
    const { load } = part(toys.jobs, 'descriptions')
    expect(monthOf(part(toys.candidates, 'specialist'), load, false)).toBe(120)
  })
})

describe('a month of each job', () => {
  it.each([
    ['chat', [300, 60, 27.6, 4.6]],
    ['reviews', [3.6, 0.72, 0.324, 0.054]],
    ['photos', [18.9, 3.78, 1.8, 0.3]],
    ['contract', [0.765, 0.153, 0.0756, 0.0126]],
  ])('costs what the lesson says: %s', (id, months) => {
    const { load } = part(cars.jobs, id)
    const found = cars.candidates.map((item) => monthOf(item, load, false))
    for (const [index, month] of months.entries())
      expect(found[index]).toBeCloseTo(month, 6)
  })

  it('uses what the lesson says', () => {
    const { load } = part(toys.jobs, 'descriptions')
    const months = toys.candidates.map((item) => [
      item.id,
      monthOf(item, load, false),
    ])
    expect(Object.fromEntries(months)).toEqual({
      giant: 1600,
      medium: 360,
      specialist: 120,
      small: 80,
      research: 60,
    })
  })

  it('has something to keep in a cache only in the chat', () => {
    const jobs = cars.jobs.filter(({ load }) => canCache(cars.candidates, load))
    expect(jobs.map(({ id }) => id)).toEqual(['chat'])
    const { load } = part(toys.jobs, 'descriptions')
    expect(canCache(toys.candidates, load)).toBe(false)
  })
})

describe('judge', () => {
  const photos = part(cars.jobs, 'photos')
  const untouched: JobState = currentJob(startPicker(cars))

  it('counts a need the reader forgot to turn on', () => {
    const colibri = part(cars.candidates, 'colibri')
    expect(judge(cars.candidates, photos, untouched, colibri)).toEqual({
      kind: 'breaks',
      reason: { kind: 'feature', feature: 'photos' },
      isLower: true,
    })
  })

  it('names first a need the reader did turn on', () => {
    const colibri = part(cars.candidates, 'colibri')
    const state = { ...untouched, quality: 85 }
    expect(judge(cars.candidates, photos, state, colibri)).toMatchObject({
      reason: { kind: 'quality' },
    })
  })

  it('tells one that costs more from one that will not do', () => {
    const condor = part(cars.candidates, 'condor')
    expect(judge(cars.candidates, photos, untouched, condor)).toEqual({
      kind: 'higher',
    })
    const chat = part(cars.jobs, 'chat')
    expect(judge(cars.candidates, chat, untouched, condor)).toEqual({
      kind: 'breaks',
      reason: { kind: 'seconds' },
      isLower: false,
    })
  })
})

describe('the right answer', () => {
  it.each([cars, toys])('is one, whatever the reader asked for', (spec) => {
    const subsets = spec.features.reduce<string[][]>(
      (sets, { id }) => [...sets, ...sets.map((set) => [...set, id])],
      [[]],
    )
    for (const [index, job] of spec.jobs.entries()) {
      const winner = picksOf(spec)[index]?.winner ?? -1
      for (const features of subsets)
        for (const quality of [0, 80, 93, 100])
          for (const isCached of [false, true]) {
            const start = currentJob(startPicker(spec))
            const state: JobState = { ...start, features, quality, isCached }
            const right = spec.candidates.filter(
              (item) =>
                judge(spec.candidates, job, state, item).kind === 'right',
            )
            expect(right).toEqual([spec.candidates[winner]])
          }
    }
  })
})

describe('what the reader does', () => {
  it.each([
    ['choosing-a-model', cars, ['colibri', 'colibri', 'vicuna', 'condor']],
    ['legal-risks-and-model-choice', toys, ['specialist']],
  ] as const)(
    'solves nothing at the start and everything at the end: %s',
    (_, spec, winners) => {
      expect(modelPickerIssues(spec)).toEqual([])
      let state = startPicker(spec)
      expect(state.solved).toEqual([])
      for (const [index, id] of winners.entries()) {
        expect(state.jobId).toBe(spec.jobs[index]?.id)
        expect(answerJob(spec, state)).toBe(state)
        state = answer(spec, state, id)
        expect(state.solved).toHaveLength(index + 1)
        state = chooseJob(state, nextJob(spec, state) ?? state.jobId)
      }
      expect(nextJob(spec, state)).toBeNull()
    },
  )

  it('keeps what was asked for in each job', () => {
    const start = startPicker(cars)
    const photos: PickerState = toggleNeed(chooseJob(start, 'photos'), {
      kind: 'feature',
      feature: 'photos',
    })
    expect(currentJob(chooseJob(photos, 'chat')).features).toEqual([])
    const back = chooseJob(chooseJob(photos, 'chat'), 'photos')
    expect(currentJob(back).features).toEqual(['photos'])
    const off = toggleNeed(back, { kind: 'feature', feature: 'photos' })
    expect(currentJob(off).features).toEqual([])
  })

  it('takes the answer away with any change, and keeps the job solved', () => {
    const solved = answer(cars, startPicker(cars), 'colibri')
    expect(currentJob(solved).isAnswered).toBe(true)
    const changes = [
      askQuality(solved, 85),
      switchCache(solved, true),
      toggleNeed(solved, { kind: 'seconds' }),
      chooseCandidate(solved, 'vicuna'),
    ]
    for (const state of changes) {
      expect(currentJob(state).isAnswered).toBe(false)
      expect(state.solved).toEqual(['chat'])
    }
    expect(answer(cars, solved, 'condor').solved).toEqual(['chat'])
  })

  it('goes on to the first job left, also before this one', () => {
    const photos = chooseJob(startPicker(cars), 'photos')
    const solved = answer(cars, photos, 'vicuna')
    expect(nextJob(cars, solved)).toBe('contract')
    const last = answer(cars, chooseJob(solved, 'contract'), 'condor')
    expect(nextJob(cars, last)).toBe('chat')
  })
})

describe('the drawing', () => {
  it('lists the highest quality first', () => {
    expect(byQuality(toys.candidates).map(({ id }) => id)).toEqual([
      'giant',
      'specialist',
      'research',
      'medium',
      'small',
    ])
  })

  it.each(Object.entries(BAR_FRAMES))(
    'keeps every bar in its frame, to scale: %s',
    (_, frame) => {
      for (const { candidates, jobs } of [cars, toys])
        for (const { load } of jobs) {
          const months = candidates.map((item) => monthOf(item, load, false))
          const highest = Math.max(...months)
          for (const month of months) {
            const { width, height } = placeBar(month / highest, frame)
            const right = BAR_INSET + width + BAR_INSET
            expect(width).toBeGreaterThan(0)
            expect(right).toBeCloseTo(
              Math.max((month / highest) * frame.width, frame.minWidth),
              6,
            )
            expect(right).toBeLessThanOrEqual(frame.width + 1e-9)
            expect(height + 2 * BAR_INSET).toBe(frame.height)
          }
        }
    },
  )
})
