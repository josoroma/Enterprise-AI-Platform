import { AGENT_ARCHITECTURE } from '@/lib/content/claude-architect/agent-architecture/constants'
import { TOOLS_AND_MCP } from '@/lib/content/claude-architect/tools-and-mcp/constants'
import { CLAUDE_CODE_SETUP } from '@/lib/content/claude-architect/claude-code-setup/constants'
import { PROMPTS_AND_STRUCTURED_DATA } from '@/lib/content/claude-architect/prompts-and-structured-data/constants'
import { CONTEXT_AND_RELIABILITY } from '@/lib/content/claude-architect/context-and-reliability/constants'
import { EXAM_SCENARIOS } from '@/lib/content/claude-architect/exam-scenarios/constants'
import { CLAUDE_ARCHITECT_BLUEPRINT } from '@/lib/content/claude-architect/blueprint'
import { CLAUDE_ARCHITECT_EXAM } from '@/lib/content/claude-architect/exam'
import { CLAUDE_ARCHITECT_SOURCES } from '@/lib/content/claude-architect/sources'
import type { Course } from '@/lib/content/schema'

export const CLAUDE_ARCHITECT: Course = {
  id: 'claude-architect',
  title: {
    es: 'Arquitectura de IA con Claude',
    en: 'AI architecture with Claude',
  },
  shortTitle: { es: 'Arquitectura con Claude', en: 'Architecture with Claude' },
  summary: {
    es: 'Un curso para preparar el examen Claude Certified Architect – Foundations (CCAR-F). Cada lección le da un problema real de diseño, un laboratorio para probar las soluciones y preguntas que explican cada respuesta en cuanto usted la elige.',
    en: 'A study course for the Claude Certified Architect – Foundations exam (CCAR-F). Each lesson gives you a real design problem, a lab to try the solutions in, and questions that explain every answer as soon as you choose it.',
  },
  // Pages use this as the meta description, so it names no company's product.
  audience: {
    es: 'Para personas que diseñan o programan aplicaciones con modelos de lenguaje y se preparan para un examen de certificación. Ayuda haber escrito algo de código.',
    en: 'For people who design or build applications with language models and are preparing for a certification exam. It helps to have written some code.',
  },
  notice: {
    es: 'Este curso es independiente. No está afiliado a Anthropic ni tiene su respaldo. Claude y Anthropic son marcas de Anthropic. Las preguntas son originales: ninguna viene del examen real.',
    en: 'This course is independent. It is not affiliated with Anthropic or endorsed by it. Claude and Anthropic are trademarks of Anthropic. The questions are original: none comes from the real exam.',
  },
  reviewed: '2026-12-16',
  facts: [
    {
      label: { es: 'Preguntas del examen', en: 'Exam questions' },
      value: {
        es: '60, todas de opción múltiple y dentro de una situación',
        en: '60, all multiple choice and set in a situation',
      },
      source: 'ccar-f-guide',
    },
    {
      label: { es: 'Situaciones', en: 'Situations' },
      value: {
        es: 'El examen presenta 4, elegidas al azar entre 6',
        en: 'The exam presents 4, picked at random from 6',
      },
      source: 'ccar-f-guide',
    },
    {
      label: { es: 'Duración del examen', en: 'Exam time' },
      value: { es: '120 minutos', en: '120 minutes' },
      source: 'ccar-f-guide',
    },
    {
      label: { es: 'Puntaje para aprobar', en: 'Passing score' },
      value: {
        es: '720 en una escala de 100 a 1,000',
        en: '720 on a scale of 100 to 1,000',
      },
      source: 'ccar-f-guide',
    },
    {
      label: { es: 'Precio del examen', en: 'Exam price' },
      value: {
        es: '125 USD, según la guía consultada el 16 de diciembre de 2026',
        en: '125 USD, as listed in the guide on December 16, 2026',
      },
      source: 'ccar-f-guide',
    },
    {
      label: { es: 'Idiomas del examen', en: 'Exam languages' },
      value: {
        es: 'Inglés y japonés. No se ofrece en español, así que cada lección da también los términos en inglés',
        en: 'English and Japanese',
      },
      source: 'ccar-f-certification',
    },
    {
      label: { es: 'Vigencia', en: 'Valid for' },
      value: { es: '12 meses', en: '12 months' },
      source: 'ccar-f-guide',
    },
  ],
  blueprint: CLAUDE_ARCHITECT_BLUEPRINT,
  exam: CLAUDE_ARCHITECT_EXAM,
  modules: [
    AGENT_ARCHITECTURE,
    TOOLS_AND_MCP,
    CLAUDE_CODE_SETUP,
    PROMPTS_AND_STRUCTURED_DATA,
    CONTEXT_AND_RELIABILITY,
    EXAM_SCENARIOS,
  ],
  sources: CLAUDE_ARCHITECT_SOURCES,
}
