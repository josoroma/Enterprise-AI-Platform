import { AGENTIC_LOOP } from '@/lib/content/claude-architect/agent-architecture/agentic-loop/constants'
import { COORDINATOR_AND_SUBAGENTS } from '@/lib/content/claude-architect/agent-architecture/coordinator-and-subagents/constants'
import { BRIEFING_A_SUBAGENT } from '@/lib/content/claude-architect/agent-architecture/briefing-a-subagent/constants'
import { ENFORCED_STEPS } from '@/lib/content/claude-architect/agent-architecture/enforced-steps/constants'
import { AGENT_HOOKS } from '@/lib/content/claude-architect/agent-architecture/agent-hooks/constants'
import { BREAKING_DOWN_WORK } from '@/lib/content/claude-architect/agent-architecture/breaking-down-work/constants'
import { RESUMING_AND_FORKING } from '@/lib/content/claude-architect/agent-architecture/resuming-and-forking/constants'
import type { Module } from '@/lib/content/schema'

export const AGENT_ARCHITECTURE: Module = {
  id: 'agent-architecture',
  title: {
    es: 'Agentes que deciden y se coordinan',
    en: 'Agents that decide and coordinate',
  },
  summary: {
    es: 'Cómo trabaja un agente por dentro, cómo reparte tareas a otros y cómo lo obliga a respetar una regla.',
    en: 'How an agent works inside, how it hands tasks to others, and how you make it respect a rule.',
  },
  area: 'agents',
  plan: [
    {
      id: 'agentic-loop',
      title: {
        es: 'Un agente sigue mientras pida herramientas',
        en: 'An agent keeps going while it asks for tools',
      },
      tasks: ['1.1'],
    },
    {
      id: 'coordinator-and-subagents',
      title: {
        es: 'Un coordinador reparte el trabajo y une los resultados',
        en: 'A coordinator splits the work and joins the results',
      },
      tasks: ['1.2'],
    },
    {
      id: 'briefing-a-subagent',
      title: {
        es: 'Un subagente solo sabe lo que usted le escribe',
        en: 'A subagent knows only what you write to it',
      },
      tasks: ['1.3'],
    },
    {
      id: 'enforced-steps',
      title: {
        es: 'Una regla que no puede fallar va en el código',
        en: 'A rule that can’t fail belongs in code',
      },
      tasks: ['1.4'],
    },
    {
      id: 'agent-hooks',
      title: {
        es: 'Un hook revisa cada llamada antes y después',
        en: 'A hook checks each call before and after',
      },
      tasks: ['1.5'],
    },
    {
      id: 'breaking-down-work',
      title: {
        es: 'Divida el trabajo según cuánto sabe de él',
        en: 'Divide the work by how much you know about it',
      },
      tasks: ['1.6'],
    },
    {
      id: 'resuming-and-forking',
      title: {
        es: 'Retomar una sesión, bifurcarla o empezar otra',
        en: 'Resume a session, fork it or start another',
      },
      tasks: ['1.7'],
    },
  ],
  lessons: [
    AGENTIC_LOOP,
    COORDINATOR_AND_SUBAGENTS,
    BRIEFING_A_SUBAGENT,
    ENFORCED_STEPS,
    AGENT_HOOKS,
    BREAKING_DOWN_WORK,
    RESUMING_AND_FORKING,
  ],
  keepLearning: [
    {
      title: {
        es: 'Introduction to subagents',
        en: 'Introduction to subagents',
      },
      lang: 'en',
      publisher: 'Anthropic Academy',
      url: 'https://anthropic.skilljar.com/introduction-to-subagents',
      note: {
        es: 'Cómo crear subagentes en Claude Code y cuándo conviene delegarles una tarea. Gratis y en inglés; pide registrarse.',
        en: 'How to create subagents in Claude Code, and when to delegate a task to one. Free; it asks you to register.',
      },
      accessed: '2026-12-16',
    },
  ],
}
