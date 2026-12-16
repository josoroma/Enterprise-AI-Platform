import { AI_ML_FUNDAMENTALS } from '@/lib/content/ai-practitioner/ai-ml-fundamentals/constants'
import { BEDROCK_GETTING_STARTED } from '@/lib/content/ai-practitioner/bedrock-getting-started/constants'
import { AI_PRACTITIONER_BLUEPRINT } from '@/lib/content/ai-practitioner/blueprint'
import { AI_PRACTITIONER_EXAM } from '@/lib/content/ai-practitioner/exam'
import { FOUNDATION_MODEL_APPLICATIONS } from '@/lib/content/ai-practitioner/foundation-model-applications/constants'
import { GENAI_FUNDAMENTALS } from '@/lib/content/ai-practitioner/genai-fundamentals/constants'
import { RESPONSIBLE_AI } from '@/lib/content/ai-practitioner/responsible-ai/constants'
import { SECURITY_AND_GOVERNANCE } from '@/lib/content/ai-practitioner/security-and-governance/constants'
import { AI_PRACTITIONER_SOURCES } from '@/lib/content/ai-practitioner/sources'
import type { Course } from '@/lib/content/schema'

export const AI_PRACTITIONER: Course = {
  id: 'ai-practitioner',
  title: { es: 'Fundamentos de IA', en: 'AI foundations' },
  shortTitle: { es: 'Fundamentos de IA', en: 'AI foundations' },
  summary: {
    es: 'Un curso para preparar el examen AWS Certified AI Practitioner (AIF-C01). Cada lección parte de una situación conocida, le deja probar la idea en un laboratorio y termina con preguntas que explican cada respuesta.',
    en: 'A study course for the AWS Certified AI Practitioner exam (AIF-C01). Each lesson starts from a familiar situation, lets you try the idea in a lab, and ends with questions that explain every answer.',
  },
  // Pages use this as the meta description, so it names no AWS product.
  audience: {
    es: 'Para personas que empiezan con la inteligencia artificial y se preparan para un examen de certificación. No necesita saber programar.',
    en: 'For people who are new to artificial intelligence and are preparing for a certification exam. You don’t need to know how to code.',
  },
  notice: {
    es: 'Este curso es independiente. No está afiliado a AWS ni tiene su respaldo. Los nombres de AWS son marcas de Amazon.com, Inc. o de sus filiales. Las preguntas son originales: ninguna viene del examen real.',
    en: 'This course is independent. It is not affiliated with AWS or endorsed by it. AWS names are trademarks of Amazon.com, Inc. or its affiliates. The questions are original: none comes from the real exam.',
  },
  reviewed: '2026-12-15',
  facts: [
    {
      label: { es: 'Preguntas del examen', en: 'Exam questions' },
      value: {
        es: '65 en total: 50 cuentan para el puntaje y 15 no',
        en: '65 in total: 50 count toward your score and 15 don’t',
      },
      source: 'aif-c01-guide',
    },
    {
      label: { es: 'Duración del examen', en: 'Exam time' },
      value: { es: '90 minutos', en: '90 minutes' },
      source: 'aif-c01-certification',
    },
    {
      label: { es: 'Precio del examen', en: 'Exam price' },
      value: {
        es: '100 USD, según la página de AWS consultada el 15 de diciembre de 2026',
        en: '100 USD, as listed by AWS on December 15, 2026',
      },
      source: 'aif-c01-certification',
    },
    {
      label: { es: 'Puntaje para aprobar', en: 'Passing score' },
      value: {
        es: '700 en una escala de 100 a 1,000',
        en: '700 on a scale of 100 to 1,000',
      },
      source: 'aif-c01-guide',
    },
    {
      label: { es: 'Tipos de pregunta', en: 'Question types' },
      value: {
        es: 'Opción múltiple, con una respuesta correcta, y respuesta múltiple, con dos o más',
        en: 'Multiple choice, with one right answer, and multiple response, with two or more',
      },
      source: 'aif-c01-guide',
    },
    {
      // Remove this entry once the Spanish guide reaches version 1.2.
      label: {
        es: 'Tipos de pregunta en la guía en español',
        en: 'Question types in the Spanish guide',
      },
      value: {
        es: 'El 15 de diciembre de 2026, la guía en español incluía también preguntas de orden y de comparación. La guía en inglés no las incluye',
        en: 'On December 15, 2026, the Spanish guide also listed ordering and matching questions. The English guide does not list them',
      },
      source: 'aif-c01-guide-es',
    },
    {
      label: { es: 'Idiomas del examen', en: 'Exam languages' },
      value: {
        es: 'Español (Latinoamérica y España), inglés y otros',
        en: 'Spanish (Latin America and Spain), English and others',
      },
      source: 'aif-c01-certification',
    },
  ],
  blueprint: AI_PRACTITIONER_BLUEPRINT,
  modules: [
    AI_ML_FUNDAMENTALS,
    GENAI_FUNDAMENTALS,
    BEDROCK_GETTING_STARTED,
    FOUNDATION_MODEL_APPLICATIONS,
    RESPONSIBLE_AI,
    SECURITY_AND_GOVERNANCE,
  ],
  exam: AI_PRACTITIONER_EXAM,
  sources: AI_PRACTITIONER_SOURCES,
}
