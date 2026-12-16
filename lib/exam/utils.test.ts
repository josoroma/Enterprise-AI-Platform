import { describe, expect, it } from 'vitest'

import { LONGEST_TICK_MS } from '@/lib/exam/constants'
import {
  attemptOrder,
  clockText,
  clockWords,
  examPaper,
  examRecord,
  gradeExam,
  isShown,
  itemState,
  knownAnswers,
  mapCounts,
  mapItems,
  previousAttempt,
  questionSources,
  readClock,
  recordedGrade,
  stopClock,
  timeMark,
  timeUsedText,
} from '@/lib/exam/utils'
import { examCourse, examQuestion } from '@/lib/testing/fixture-course'

const course = examCourse()
const paper = examPaper(course, course.exam, 'en')
const ids = (items: { id: string }[]) => items.map((item) => item.id)
const questionOf = (id: string) => {
  const question = paper.questions.find((item) => item.id === id)
  if (!question) throw new Error(`No question ${id}`)
  return question
}

describe('examPaper', () => {
  it('sends one language', () => {
    expect(JSON.stringify(paper)).not.toMatch(/Pregunta|Opción|Motivo|tierra/)
    expect(JSON.stringify(examPaper(course, course.exam, 'es'))).not.toMatch(
      /Question|Choice|Reason|ground"?,"title":"The/,
    )
  })

  it('ties every question to its area and its lesson', () => {
    expect(paper.questions.map((item) => [item.areaId, item.lessonId])).toEqual(
      [
        ['ground', 'parts-of-a-plant'],
        ['ground', 'parts-of-a-plant'],
        ['ground', 'parts-of-a-plant'],
        ['harvest', 'watering'],
        ['harvest', 'watering'],
      ],
    )
    expect(paper.areas).toEqual([
      { id: 'ground', title: 'The ground', weight: 0.6, total: 3 },
      { id: 'harvest', title: 'The harvest', weight: 0.4, total: 2 },
    ])
  })

  it('links a lesson in its edition, and only when it has a page', () => {
    expect(paper.lessons).toEqual([
      {
        id: 'parts-of-a-plant',
        title: 'Parts of a plant',
        path: '/en/garden-basics/soil/parts-of-a-plant/',
      },
      { id: 'watering', title: 'Watering', path: null },
    ])
  })

  it('brings only the sources and lessons its questions name', () => {
    expect(paper.sources).toEqual([])
    const cited = examCourse()
    const [first] = cited.exam.questions
    if (first?.options[0])
      first.options[0].why = { es: 'Sí.[^botany]', en: 'Yes.[^botany]' }
    cited.exam.questions = cited.exam.questions.slice(0, 1)
    const small = examPaper(cited, cited.exam, 'es')
    expect(ids(small.sources)).toEqual(['botany'])
    expect(ids(small.lessons)).toEqual(['parts-of-a-plant'])
  })
})

describe('attemptOrder', () => {
  const long = {
    ...paper,
    length: 30,
    questions: Array.from({ length: 30 }, (_, index) => ({
      ...questionOf('e1'),
      id: `e${index}`,
      areaId: index < 15 ? 'ground' : 'harvest',
    })),
  }

  it('is always the same for one attempt and changes in the next', () => {
    expect(attemptOrder(long, 1)).toEqual(attemptOrder(long, 1))
    const orders = [1, 2, 3, 4].map((number) =>
      ids(attemptOrder(long, number)).join(),
    )
    expect(new Set(orders).size).toBe(4)
  })

  it('keeps every question and mixes the areas', () => {
    const order = attemptOrder(long, 1)
    expect(ids(order).sort()).toEqual(ids(long.questions).sort())
    const changes = order.filter(
      (question, index) => question.areaId !== order[index - 1]?.areaId,
    )
    expect(changes.length).toBeGreaterThan(5)
  })

  it('takes new questions until the bank runs out, by the weight of each area', () => {
    // 9 and 6 of each area, for attempts of 3 and 2: three whole exams.
    const bank = {
      ...long,
      length: 5,
      questions: long.questions.filter((_, index) => index % 15 < 9),
    }
    bank.questions = bank.questions.filter(
      ({ id, areaId }) => areaId === 'ground' || Number(id.slice(1)) < 21,
    )
    const attempts = [1, 2, 3, 4].map((number) => attemptOrder(bank, number))
    for (const attempt of attempts) {
      const inGround = attempt.filter(({ areaId }) => areaId === 'ground')
      expect([attempt.length, inGround.length]).toEqual([5, 3])
    }
    const seen = attempts.map((attempt) => ids(attempt).sort())
    expect(new Set(seen.slice(0, 3).flat()).size).toBe(15)
    expect(seen[3]).toEqual(seen[0])
    expect(ids(attempts[3] ?? [])).not.toEqual(ids(attempts[0] ?? []))
  })

  it('keeps the questions of a situation together', () => {
    const shared = {
      ...long,
      scenarios: ['shop', 'farm', 'port'].map((id) => ({
        id,
        title: id,
        text: id,
      })),
      questions: long.questions.map((question, index) => ({
        ...question,
        scenarioId: ['shop', 'farm', 'port'][index % 3],
      })),
    }
    const order = attemptOrder(shared, 1)
    expect(ids(order).sort()).toEqual(ids(shared.questions).sort())
    const starts = order.filter(
      ({ scenarioId }, index) => scenarioId !== order[index - 1]?.scenarioId,
    )
    expect(starts).toHaveLength(3)
  })
})

describe('questionSources', () => {
  it('numbers the sources in the order a reader finds them', () => {
    const source = (id: string) => ({
      id,
      title: id,
      publisher: 'Test press',
      url: `https://example.com/${id}`,
      accessed: '2026-12-15',
    })
    const citing = (id: string, sourceId: string) => ({
      ...questionOf('e1'),
      id,
      options: questionOf('e1').options.map((option) => ({
        ...option,
        why: `Because.[^${sourceId}]`,
      })),
    })
    const all = [source('one'), source('two'), source('three')]
    expect(
      ids(questionSources([citing('x', 'two'), citing('y', 'one')], all)),
    ).toEqual(['two', 'one'])
  })
})

describe('the state of a question', () => {
  it('asks for as many options as are right, no fewer and no more', () => {
    expect(itemState(questionOf('e1'))).toBe('empty')
    expect(itemState(questionOf('e1'), ['d'])).toBe('answered')
    const many = questionOf('e3')
    expect(itemState(many, [])).toBe('empty')
    expect(itemState(many, ['a'])).toBe('unfinished')
    expect(itemState(many, ['a', 'e'])).toBe('answered')
    expect(itemState(many, ['a', 'b', 'c'])).toBe('unfinished')
  })

  it('tells right from wrong when the attempt explains each answer', () => {
    const many = questionOf('e3')
    const state = (chosen: string[]) => itemState(many, chosen, 'instant')
    expect(state([])).toBe('empty')
    expect(state(['a'])).toBe('unfinished')
    expect(state(['a', 'b'])).toBe('right')
    expect(state(['a', 'e'])).toBe('wrong')
  })

  it('forgets an option that has left the exam', () => {
    const known = knownAnswers(paper.questions, {
      e1: ['gone'],
      e2: ['c'],
      e3: ['gone', 'a', 'e'],
      old: ['a'],
    })
    expect(known).toEqual({ e1: [], e2: ['c'], e3: ['a', 'e'], e4: [], e5: [] })
  })

  it('goes to the map with its number, and the map counts it', () => {
    const items = mapItems(paper.questions, {
      answers: { e1: ['b'], e3: ['a'], gone: ['a'] },
      flagged: ['e3', 'e5', 'gone'],
      feedback: 'end',
    })
    expect(items).toEqual([
      { id: 'e1', number: 1, state: 'answered', flagged: false },
      { id: 'e2', number: 2, state: 'empty', flagged: false },
      { id: 'e3', number: 3, state: 'unfinished', flagged: true },
      { id: 'e4', number: 4, state: 'empty', flagged: false },
      { id: 'e5', number: 5, state: 'empty', flagged: true },
    ])
    expect(mapCounts(items)).toEqual({
      right: 0,
      wrong: 0,
      answered: 1,
      unfinished: 1,
      empty: 3,
      flagged: 2,
    })
  })
})

describe('gradeExam', () => {
  const answers = {
    e1: ['a'],
    e2: ['b'],
    e3: ['a', 'b'],
    e4: ['a'],
    e5: ['c'],
  }

  it('scores the exam and each area, in the order of the blueprint', () => {
    const grade = gradeExam(paper, answers)
    expect([grade.right, grade.total, grade.score]).toEqual([3, 5, 0.6])
    expect(
      grade.areas.map((area) => [area.id, area.right, area.total, area.lowest]),
    ).toEqual([
      ['ground', 2, 3, false],
      ['harvest', 1, 2, true],
    ])
  })

  it('needs the exact options, and counts an empty question as wrong', () => {
    expect(gradeExam(paper, {}).right).toBe(0)
    expect(gradeExam(paper, { e3: ['a'] }).right).toBe(0)
    expect(gradeExam(paper, { e3: ['a', 'b', 'c'] }).right).toBe(0)
    expect(gradeExam(paper, { e3: ['b', 'a'] }).right).toBe(1)
  })

  it('points to no area when they are all equal', () => {
    const lowest = (given: Record<string, string[]>) =>
      gradeExam(paper, given).areas.filter((area) => area.lowest)
    expect(lowest({})).toEqual([])
    const all = { ...answers, e2: ['a'], e5: ['a'] }
    expect(gradeExam(paper, all).score).toBe(1)
    expect(lowest(all)).toEqual([])
  })

  it('sends the reader to the lessons missed most, each one once', () => {
    // The one missed most comes later in the course.
    const mixed = examCourse()
    for (const index of [0, 1])
      mixed.exam.questions[index] = examQuestion(`e${index + 1}`, {
        lesson: 'watering',
      })
    const mixedPaper = examPaper(mixed, mixed.exam, 'en')
    expect(ids(mixedPaper.lessons)).toEqual(['parts-of-a-plant', 'watering'])
    const grade = gradeExam(mixedPaper, {})
    expect(
      grade.areas.map((area) =>
        area.review.map((item) => [item.lesson.id, item.missed]),
      ),
    ).toEqual([
      [
        ['watering', 2],
        ['parts-of-a-plant', 1],
      ],
      [['watering', 2]],
    ])
  })

  it('leaves out an area that has no questions', () => {
    const areas = [
      ...paper.areas,
      { id: 'tiny', title: 'Tiny', weight: 0.01, total: 0 },
    ]
    expect(ids(gradeExam({ ...paper, areas }, {}).areas)).toEqual([
      'ground',
      'harvest',
    ])
  })

  it('turns into what the history keeps', () => {
    expect(examRecord(gradeExam(paper, answers), '2026-12-15')).toEqual({
      day: '2026-12-15',
      right: 3,
      total: 5,
      areas: {
        ground: { right: 2, total: 3 },
        harvest: { right: 1, total: 2 },
      },
    })
  })
})

describe('recordedGrade', () => {
  const now = gradeExam(paper, { e1: ['a'], e4: ['a'], e5: ['a'] })
  const record = {
    number: 2,
    day: '2026-12-15',
    right: 5,
    total: 8,
    areas: { ground: { right: 4, total: 4 }, harvest: { right: 1, total: 4 } },
  }

  it('keeps the score of the day, whatever the exam has become', () => {
    const grade = recordedGrade(now, record)
    expect([grade.right, grade.total, grade.score]).toEqual([5, 8, 0.625])
    const marks = ({ areas }: typeof now) =>
      areas.map((area) => [area.id, area.right, area.total, area.lowest])
    expect(marks(now)).toEqual([
      ['ground', 1, 3, true],
      ['harvest', 2, 2, false],
    ])
    expect(marks(grade)).toEqual([
      ['ground', 4, 4, false],
      ['harvest', 1, 4, true],
    ])
    expect(grade.areas.map((area) => area.review)).toEqual(
      now.areas.map((area) => area.review),
    )
  })

  it('grades the answers again when there is no record', () => {
    expect(recordedGrade(now, undefined)).toBe(now)
  })
})

describe('previousAttempt', () => {
  it('is the closest one before, not the first', () => {
    const record = (number: number) => ({
      number,
      day: '2026-12-15',
      right: 1,
      total: 5,
      areas: {},
    })
    const history = [record(1), record(4), record(5)]
    expect(previousAttempt(history, 5)?.number).toBe(4)
    expect(previousAttempt(history, 1)).toBeNull()
  })
})

describe('isShown', () => {
  it('filters the review by what was missed or marked', () => {
    const attempt = { answers: { e1: ['a'], e2: ['b'] }, flagged: ['e1'] }
    const shown = (filter: 'all' | 'missed' | 'flagged') =>
      ids(paper.questions.filter((item) => isShown(item, filter, attempt)))
    expect(shown('all')).toHaveLength(5)
    expect(shown('missed')).toEqual(['e2', 'e3', 'e4', 'e5'])
    expect(shown('flagged')).toEqual(['e1'])
  })
})

describe('the clock', () => {
  const stopped = { ms: 60_000, since: null }

  it('counts nothing while it is stopped', () => {
    const running = readClock(stopped, 500_000)
    expect(running).toEqual({ ms: 60_000, since: 500_000 })
    expect(readClock(running, 501_000).ms).toBe(61_000)
    expect(stopClock(running, 501_500)).toEqual({ ms: 61_500, since: null })
  })

  it('does not count the hours a device was asleep', () => {
    const running = { ms: 0, since: 0 }
    expect(readClock(running, 8 * 3600 * 1000).ms).toBe(LONGEST_TICK_MS)
  })

  it('does not go back when the time of the device does', () => {
    expect(readClock({ ms: 5000, since: 9000 }, 1000).ms).toBe(5000)
  })

  it('shows the time left, which reaches zero only at the end', () => {
    expect([5400, 5399.2, 65, 0.4, 0, -3].map(clockText)).toEqual([
      '90:00',
      '90:00',
      '1:05',
      '0:01',
      '0:00',
      '0:00',
    ])
  })

  it('says the same time in words', () => {
    expect(clockWords(64.2, 'es')).toBe('1 minuto, 5 segundos')
    expect(clockWords(64.2, 'en')).toBe('1 minute, 5 seconds')
  })

  it('speaks up at ten, five and one minute, if the exam is that long', () => {
    const marks = [5400, 601, 600, 301, 300, 61, 60, 0]
    expect(marks.map((seconds) => timeMark(seconds, 90))).toEqual([
      null,
      null,
      10,
      10,
      5,
      5,
      1,
      1,
    ])
    expect([300, 60].map((seconds) => timeMark(seconds, 5))).toEqual([null, 1])
  })

  it('says how long an attempt with a clock took', () => {
    const used = (seconds: number, clock: 'shown' | 'off' = 'shown') =>
      timeUsedText({ clock, seconds }, 90, 'en')
    expect(used(20)).toBe('You used 1 of 90 minutes.')
    expect(used(4810)).toBe('You used 80 of 90 minutes.')
    expect(used(5400)).toBe(
      'Time ran out (90 minutes) before you submitted the exam.',
    )
    expect(used(0, 'off')).toBeNull()
  })
})
