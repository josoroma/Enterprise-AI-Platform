import type {
  Course,
  ExamQuestion,
  Lesson,
  Question,
} from '@/lib/content/schema'

const option = (id: string, correct: boolean): Question['options'][number] => ({
  id,
  text: { es: `Opción ${id}`, en: `Choice ${id}` },
  correct,
  why: { es: `Motivo ${id}`, en: `Reason ${id}` },
})

const question = (id: string): Question => ({
  id,
  type: 'single',
  objective: 'name-parts',
  prompt: { es: `¿Pregunta ${id}?`, en: `Question ${id}?` },
  hint: { es: 'Piense en la raíz.', en: 'Think about the root.' },
  options: ['a', 'b', 'c', 'd'].map((id) => option(id, id === 'a')),
})

/**
 * A second, unrelated course with no exam behind it. The tests put it in a
 * catalog and render its pages with the components the app already has, which
 * is what "adding a course needs no component changes" means in practice.
 */
export const fixtureCourse = (): Course => ({
  id: 'garden-basics',
  title: { es: 'Huerta para empezar', en: 'Gardening for beginners' },
  shortTitle: { es: 'Huerta', en: 'Gardening' },
  summary: { es: 'De la semilla al plato.', en: 'From seed to plate.' },
  audience: { es: 'Para quien nunca ha sembrado.', en: 'For first-timers.' },
  notice: { es: 'Curso de prueba.', en: 'A test course.' },
  reviewed: '2026-12-15',
  facts: [],
  modules: [
    {
      id: 'soil',
      title: { es: 'El suelo', en: 'The soil' },
      summary: { es: 'Qué hay bajo tierra.', en: 'What is underground.' },
      plan: [
        {
          id: 'parts-of-a-plant',
          title: { es: 'Partes de una planta', en: 'Parts of a plant' },
          tasks: [],
        },
        {
          id: 'watering',
          title: { es: 'El riego', en: 'Watering' },
          tasks: [],
        },
      ],
      lessons: [
        {
          id: 'parts-of-a-plant',
          title: { es: 'Partes de una planta', en: 'Parts of a plant' },
          summary: { es: 'Raíz, tallo y hoja.', en: 'Root, stem and leaf.' },
          minutes: 10,
          reviewed: '2026-12-15',
          objectives: [
            {
              id: 'name-parts',
              text: { es: 'Nombrar las partes.', en: 'Name the parts.' },
              tasks: [],
              sections: ['root', 'stem'],
            },
            {
              id: 'explain-roots',
              text: { es: 'Explicar la raíz.', en: 'Explain the root.' },
              tasks: [],
              sections: ['root'],
            },
          ],
          sections: [
            {
              id: 'root',
              title: { es: 'La raíz', en: 'The root' },
              blocks: [
                {
                  kind: 'text',
                  body: {
                    es: 'La [[root|raíz]] toma agua.[^botany]',
                    en: 'The [[root|root]] takes in water.[^botany]',
                  },
                },
                { kind: 'check', question: question('check-root') },
              ],
            },
            {
              id: 'stem',
              title: { es: 'El tallo', en: 'The stem' },
              blocks: [
                {
                  kind: 'list',
                  ordered: true,
                  items: [
                    { es: 'Sostiene', en: 'It holds' },
                    { es: 'Transporta', en: 'It carries' },
                  ],
                },
              ],
            },
            {
              id: 'map',
              title: { es: 'Un mapa', en: 'A map' },
              blocks: [
                { kind: 'lab', lab: { id: 'embedding-map', neighbors: 2 } },
              ],
            },
          ],
          takeaways: [
            { es: 'La raíz bebe.', en: 'Roots drink.' },
            { es: 'El tallo sostiene.', en: 'Stems hold.' },
            { es: 'La hoja produce.', en: 'Leaves produce.' },
          ],
          terms: [
            {
              id: 'root',
              term: { es: 'raíz', en: 'root' },
              definition: { es: 'Parte bajo tierra.', en: 'Part underground.' },
            },
            {
              id: 'stem',
              term: { es: 'tallo', en: 'stem' },
              definition: { es: 'Parte que sostiene.', en: 'Part that holds.' },
            },
          ],
          practice: ['p1', 'p2', 'p3', 'p4'].map(question),
          quiz: [
            ...['q1', 'q2', 'q3', 'q4'].map(question),
            { ...question('q5'), objective: 'explain-roots' },
          ],
          flashcards: ['c1', 'c2', 'c3', 'c4'].map((id) => ({
            id,
            front: { es: `Frente ${id}`, en: `Front ${id}` },
            back: { es: `Dorso ${id}`, en: `Back ${id}` },
          })),
        },
      ],
      keepLearning: [],
    },
  ],
  sources: [
    {
      id: 'botany',
      title: 'Botany notes',
      publisher: 'Test press',
      url: 'https://example.com/botany',
      accessed: '2026-12-15',
    },
  ],
})

/** The fixture with one change in its lesson. */
export const withLesson = (change: (lesson: Lesson) => void): Course => {
  const course = fixtureCourse()
  const lesson = course.modules[0]?.lessons[0]
  if (!lesson) throw new Error('The fixture has no lesson')
  change(lesson)
  return course
}

/** The fixture with every lesson and objective on one task of a blueprint. */
export const serving = (task: string): Course => {
  const course = fixtureCourse()
  for (const unit of course.modules) {
    for (const plan of unit.plan) plan.tasks = [task]
    for (const lesson of unit.lessons)
      for (const objective of lesson.objectives) objective.tasks = [task]
  }
  return course
}

/** A question of the exam. The right answer is `a`, or `a` and `b`. */
export const examQuestion = (
  id: string,
  {
    type = 'single',
    task = 'dig',
    lesson = 'parts-of-a-plant',
  }: Partial<Pick<ExamQuestion, 'type' | 'task' | 'lesson'>> = {},
): ExamQuestion => ({
  id,
  type,
  task,
  lesson,
  prompt: { es: `¿Pregunta ${id}?`, en: `Question ${id}?` },
  options:
    type === 'single'
      ? ['a', 'b', 'c', 'd'].map((id) => option(id, id === 'a'))
      : ['a', 'b', 'c', 'd', 'e'].map((id) => option(id, id < 'c')),
})

/**
 * The fixture with a practice exam: five questions, three for an area that
 * weighs 60% and two for one that weighs 40% and whose lesson is only planned.
 */
export const examCourse = (): Course & Required<Pick<Course, 'exam'>> => {
  const course = serving('dig')
  for (const unit of course.modules)
    for (const plan of unit.plan)
      if (plan.id === 'watering') plan.tasks = ['pick']
  const harvest = { task: 'pick', lesson: 'watering' }
  return {
    ...course,
    blueprint: {
      title: { es: 'Plan de la huerta', en: 'Garden plan' },
      version: '3',
      source: 'botany',
      areas: [
        {
          id: 'ground',
          title: { es: 'La tierra', en: 'The ground' },
          weight: 60,
          tasks: [{ id: 'dig', text: { es: 'Cavar.', en: 'Dig.' } }],
        },
        {
          id: 'harvest',
          title: { es: 'La cosecha', en: 'The harvest' },
          weight: 40,
          tasks: [{ id: 'pick', text: { es: 'Recoger.', en: 'Pick.' } }],
        },
      ],
    },
    exam: {
      title: { es: 'Examen de la huerta', en: 'Garden exam' },
      minutes: 20,
      questions: [
        examQuestion('e1'),
        examQuestion('e2'),
        examQuestion('e3', { type: 'multiple' }),
        examQuestion('e4', harvest),
        examQuestion('e5', harvest),
      ],
    },
  }
}

/**
 * The same exam as a bank: two exams of five questions, each question inside
 * one of two situations.
 */
export const bankCourse = (): Course & Required<Pick<Course, 'exam'>> => {
  const course = examCourse()
  const half = course.exam.questions
  return {
    ...course,
    exam: {
      ...course.exam,
      length: half.length,
      scenarios: [
        {
          id: 'market',
          title: { es: 'El puesto `A1` del mercado', en: 'Market stall `A1`' },
          text: {
            es: 'Un puesto anota sus ventas con `sell`.',
            en: 'A stall writes down its sales with `sell`.',
          },
        },
        {
          id: 'school',
          title: { es: 'La huerta de la escuela', en: 'The school garden' },
          text: {
            es: 'Veinte niños riegan por turnos.',
            en: 'Twenty children take turns watering.',
          },
        },
      ],
      questions: ['market', 'school'].flatMap((scenario) =>
        half.map((question) => ({
          ...question,
          id: `${scenario}-${question.id}`,
          scenario,
        })),
      ),
    },
  }
}
