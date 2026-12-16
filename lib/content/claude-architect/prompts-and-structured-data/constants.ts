import { EXPLICIT_CRITERIA } from '@/lib/content/claude-architect/prompts-and-structured-data/explicit-criteria/constants'
import { FEW_SHOT_EXAMPLES } from '@/lib/content/claude-architect/prompts-and-structured-data/few-shot-examples/constants'
import { JSON_SCHEMAS } from '@/lib/content/claude-architect/prompts-and-structured-data/json-schemas/constants'
import { VALIDATION_AND_RETRIES } from '@/lib/content/claude-architect/prompts-and-structured-data/validation-and-retries/constants'
import { BATCH_PROCESSING } from '@/lib/content/claude-architect/prompts-and-structured-data/batch-processing/constants'
import { INDEPENDENT_REVIEW } from '@/lib/content/claude-architect/prompts-and-structured-data/independent-review/constants'
import type { Module } from '@/lib/content/schema'

export const PROMPTS_AND_STRUCTURED_DATA: Module = {
  id: 'prompts-and-structured-data',
  title: {
    es: 'Prompts precisos y datos con forma fija',
    en: 'Precise prompts and data in a fixed shape',
  },
  summary: {
    es: 'Cómo pedir con criterios claros, obtener datos que otro programa pueda usar y comprobar que además sean ciertos.',
    en: 'How to ask with clear criteria, get data another program can use, and check that it is also true.',
  },
  area: 'prompting',
  plan: [
    {
      id: 'explicit-criteria',
      title: {
        es: 'Un criterio concreto evita falsas alarmas',
        en: 'A concrete criterion prevents false alarms',
      },
      tasks: ['4.1'],
    },
    {
      id: 'few-shot-examples',
      title: {
        es: 'Unos pocos ejemplos enseñan a resolver los casos dudosos',
        en: 'A few examples teach how to settle ambiguous cases',
      },
      tasks: ['4.2'],
    },
    {
      id: 'json-schemas',
      title: {
        es: 'Un esquema asegura la forma, no la verdad',
        en: 'A schema guarantees the shape, not the truth',
      },
      tasks: ['4.3'],
    },
    {
      id: 'validation-and-retries',
      title: {
        es: 'Antes de reintentar, mire qué falló',
        en: 'Before you retry, look at what failed',
      },
      tasks: ['4.4'],
    },
    {
      id: 'batch-processing',
      title: {
        es: 'Un lote cuesta la mitad si usted puede esperar',
        en: 'A batch costs half as much if you can wait',
      },
      tasks: ['4.5'],
    },
    {
      id: 'independent-review',
      title: {
        es: 'Quien escribió el código no es su mejor revisor',
        en: 'Whoever wrote the code isn’t its best reviewer',
      },
      tasks: ['4.6'],
    },
  ],
  lessons: [
    EXPLICIT_CRITERIA,
    FEW_SHOT_EXAMPLES,
    JSON_SCHEMAS,
    VALIDATION_AND_RETRIES,
    BATCH_PROCESSING,
    INDEPENDENT_REVIEW,
  ],
  keepLearning: [
    {
      title: {
        es: 'Building with the Claude API',
        en: 'Building with the Claude API',
      },
      lang: 'en',
      publisher: 'Anthropic Academy',
      url: 'https://anthropic.skilljar.com/claude-with-the-anthropic-api',
      note: {
        es: 'Un curso en video para usar la API de Claude desde un programa: prompts, herramientas y patrones de diseño. Gratis y en inglés; pide registrarse.',
        en: 'A video course on using the Claude API from a program: prompts, tools and design patterns. Free; it asks you to register.',
      },
      accessed: '2026-12-16',
    },
  ],
}
