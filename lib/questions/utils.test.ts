import { describe, expect, it } from 'vitest'

import type { Question } from '@/lib/content/schema'
import {
  choicesNeeded,
  currentCard,
  gradeQuiz,
  isComplete,
  isRight,
  judgeCard,
  quizOutcome,
  reviewObjectives,
  reviewOptions,
  scrollBlock,
  shownQuestion,
  shuffledOptions,
  startDeck,
  toggleChoice,
  unansweredPositions,
} from '@/lib/questions/utils'
import { fixtureCourse } from '@/lib/testing/fixture-course'

const lesson = fixtureCourse().modules[0]?.lessons[0]
const single = lesson?.quiz[0]
if (!lesson || !single) throw new Error('The fixture course has no quiz')

describe('scrollBlock', () => {
  it('shows a result from its start once it nearly fills the window', () => {
    expect(
      [100, 599, 600, 2000].map((height) => scrollBlock(height, 800)),
    ).toEqual(['nearest', 'nearest', 'start', 'start'])
  })
})

const multiple: Question = {
  ...single,
  id: 'many',
  type: 'multiple',
  options: ['a', 'b', 'c', 'd', 'e'].map((id) => ({
    id,
    text: { es: id, en: id },
    correct: id === 'b' || id === 'd',
    why: { es: id, en: id },
  })),
}

describe('shownQuestion', () => {
  it('keeps one language and leaves the hint and the objective out', () => {
    expect(shownQuestion(single, 'en')).toEqual({
      id: 'q1',
      type: 'single',
      prompt: 'Question q1?',
      options: ['a', 'b', 'c', 'd'].map((id) => ({
        id,
        text: `Choice ${id}`,
        correct: id === 'a',
        why: `Reason ${id}`,
      })),
    })
  })

  it('shows the options of both editions in the same order', () => {
    const order = (locale: 'es' | 'en') =>
      shuffledOptions(shownQuestion(multiple, locale)).map(({ id }) => id)
    expect(order('en')).toEqual(order('es'))
  })
})

describe('shuffledOptions', () => {
  it('keeps every option and repeats the same order', () => {
    const first = shuffledOptions(multiple)
    expect(shuffledOptions(multiple)).toEqual(first)
    expect(first.map((option) => option.id).sort()).toEqual([
      'a',
      'b',
      'c',
      'd',
      'e',
    ])
  })

  it('does not leave the right option in one place across questions', () => {
    const places = lesson.quiz.map((question) =>
      shuffledOptions(question).findIndex((option) => option.correct),
    )
    expect(new Set(places).size).toBeGreaterThan(1)
  })
})

describe('isRight', () => {
  it('takes the one right option of a single question', () => {
    expect(isRight(single, ['a'])).toBe(true)
    expect(isRight(single, ['b'])).toBe(false)
    expect(isRight(single, [])).toBe(false)
  })

  it('needs the exact set of a multiple question, in any order', () => {
    expect(isRight(multiple, ['d', 'b'])).toBe(true)
    expect(isRight(multiple, ['b'])).toBe(false)
    expect(isRight(multiple, ['b', 'c'])).toBe(false)
    expect(isRight(multiple, ['b', 'd', 'e'])).toBe(false)
  })
})

describe('choosing', () => {
  it('asks for as many options as there are right ones', () => {
    expect(choicesNeeded(single)).toBe(1)
    expect(choicesNeeded(multiple)).toBe(2)
    expect(isComplete(multiple, ['a'])).toBe(false)
    expect(isComplete(multiple, ['a', 'c'])).toBe(true)
    expect(isComplete(multiple, ['a', 'b', 'c'])).toBe(false)
  })

  it('adds and removes an option, and never twice', () => {
    expect(toggleChoice(['a'], 'b', true)).toEqual(['a', 'b'])
    expect(toggleChoice(['a', 'b'], 'b', true)).toEqual(['a', 'b'])
    expect(toggleChoice(['a', 'b'], 'a', false)).toEqual(['b'])
  })
})

describe('reviewOptions', () => {
  it('marks right options, the wrong ones chosen and the rest', () => {
    const marks = Object.fromEntries(
      reviewOptions(shownQuestion(multiple, 'es'), ['b', 'c']).map((item) => [
        item.option.id,
        [item.mark, item.chosen],
      ]),
    )
    expect(marks).toEqual({
      a: ['wrong', false],
      b: ['right', true],
      c: ['wrong-choice', true],
      d: ['right', false],
      e: ['wrong', false],
    })
  })
})

describe('gradeQuiz', () => {
  it('scores the quiz and each objective', () => {
    expect(
      gradeQuiz(lesson.quiz, {
        q1: ['a'],
        q2: ['a'],
        q3: ['b'],
        q4: ['a'],
        q5: ['c'],
      }),
    ).toEqual({
      right: 3,
      total: 5,
      score: 0.6,
      objectives: [
        { objectiveId: 'name-parts', right: 3, total: 4 },
        { objectiveId: 'explain-roots', right: 0, total: 1 },
      ],
    })
  })

  it('counts a question without an answer as wrong', () => {
    expect(gradeQuiz(lesson.quiz, {}).score).toBe(0)
  })

  it('lists the questions that still need an answer', () => {
    expect(
      unansweredPositions([single, multiple], { q1: ['c'], many: ['b'] }),
    ).toEqual([2])
    expect(
      unansweredPositions([single, multiple], { q1: ['c'], many: ['b', 'a'] }),
    ).toEqual([])
  })
})

describe('quizOutcome', () => {
  it('passes at the bar itself', () => {
    expect(quizOutcome(0.8, 0.8)).toBe('passed')
    expect(quizOutcome(0.8, 1)).toBe('passed')
  })

  it('keeps the lesson done when an earlier score reached the bar', () => {
    expect(quizOutcome(0.79, 0.8)).toBe('stillDone')
  })

  it('does not pass when no score has reached it', () => {
    expect(quizOutcome(0.79, 0.79)).toBe('notPassed')
  })
})

describe('reviewObjectives', () => {
  it('points each objective to the sections that teach it, checked or not', () => {
    expect(reviewObjectives(lesson, 'en')).toEqual([
      {
        id: 'name-parts',
        text: 'Name the parts.',
        sections: [
          { anchor: 'section-root', title: 'The root' },
          { anchor: 'section-stem', title: 'The stem' },
        ],
      },
      {
        id: 'explain-roots',
        text: 'Explain the root.',
        sections: [{ anchor: 'section-root', title: 'The root' }],
      },
    ])
  })
})

describe('a deck of flashcards', () => {
  const play = (judgements: boolean[]) =>
    judgements.reduce(judgeCard, startDeck(['one', 'two', 'three']))

  it('goes through the cards in order', () => {
    expect(currentCard(play([]))).toBe('one')
    expect(currentCard(play([true]))).toBe('two')
  })

  it('brings back the cards to review when the round ends', () => {
    expect(play([false, true, false])).toEqual({
      round: 2,
      cardIds: ['one', 'three'],
      position: 0,
      again: [],
    })
  })

  it('repeats a card until the reader knows it, and then ends', () => {
    expect(currentCard(play([true, true, false, false]))).toBe('three')
    const finished = play([true, true, false, false, true])
    expect(currentCard(finished)).toBeNull()
    expect(judgeCard(finished, false)).toEqual(finished)
  })
})
