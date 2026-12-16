import { SUPPORT_AGENT_CASE } from '@/lib/content/claude-architect/exam-scenarios/support-agent-case/constants'
import { RESEARCH_TEAM_CASE } from '@/lib/content/claude-architect/exam-scenarios/research-team-case/constants'
import { CODING_TEAM_CASE } from '@/lib/content/claude-architect/exam-scenarios/coding-team-case/constants'
import { DATA_EXTRACTION_CASE } from '@/lib/content/claude-architect/exam-scenarios/data-extraction-case/constants'
import type { Module } from '@/lib/content/schema'

export const EXAM_SCENARIOS: Module = {
  id: 'exam-scenarios',
  title: {
    es: 'Las situaciones del examen, de principio a fin',
    en: 'The exam’s situations, from start to finish',
  },
  summary: {
    es: 'Cuatro casos que juntan todo lo anterior en los seis tipos de situación que describe la guía del examen.',
    en: 'Four cases that bring everything together in the six kinds of situation the exam guide describes.',
  },

  plan: [
    {
      id: 'support-agent-case',
      title: {
        es: 'Un agente de soporte, del primer mensaje al traspaso',
        en: 'A support agent, from the first message to the handoff',
      },
      tasks: ['1.1', '1.4', '1.5', '2.1', '2.2', '5.1', '5.2'],
    },
    {
      id: 'research-team-case',
      title: {
        es: 'Un equipo de agentes que entrega un informe con fuentes',
        en: 'A team of agents that delivers a report with sources',
      },
      tasks: ['1.2', '1.3', '2.3', '5.3', '5.6'],
    },
    {
      id: 'coding-team-case',
      title: {
        es: 'Un equipo con Claude Code, del editor a la revisión',
        en: 'A team with Claude Code, from the editor to the review',
      },
      tasks: [
        '2.4',
        '2.5',
        '3.1',
        '3.2',
        '3.3',
        '3.4',
        '3.6',
        '4.1',
        '4.6',
        '5.4',
      ],
    },
    {
      id: 'data-extraction-case',
      title: {
        es: 'Miles de documentos convertidos en datos confiables',
        en: 'Thousands of documents turned into data you can trust',
      },
      tasks: ['4.2', '4.3', '4.4', '4.5', '5.5'],
    },
  ],
  lessons: [
    SUPPORT_AGENT_CASE,
    RESEARCH_TEAM_CASE,
    CODING_TEAM_CASE,
    DATA_EXTRACTION_CASE,
  ],
  keepLearning: [],
}
