import { LONG_CONVERSATIONS } from '@/lib/content/claude-architect/context-and-reliability/long-conversations/constants'
import { WHEN_TO_ESCALATE } from '@/lib/content/claude-architect/context-and-reliability/when-to-escalate/constants'
import { ERROR_PROPAGATION } from '@/lib/content/claude-architect/context-and-reliability/error-propagation/constants'
import { LARGE_CODEBASES } from '@/lib/content/claude-architect/context-and-reliability/large-codebases/constants'
import { HUMAN_REVIEW } from '@/lib/content/claude-architect/context-and-reliability/human-review/constants'
import { SOURCE_TRACKING } from '@/lib/content/claude-architect/context-and-reliability/source-tracking/constants'
import type { Module } from '@/lib/content/schema'

export const CONTEXT_AND_RELIABILITY: Module = {
  id: 'context-and-reliability',
  title: {
    es: 'Conservar lo importante y mostrar lo que falla',
    en: 'Keep what matters and show what fails',
  },
  summary: {
    es: 'Cómo trabajar con conversaciones largas, códigos enormes, fuentes que no coinciden y casos que debe ver una persona.',
    en: 'How to work with long conversations, huge codebases, sources that disagree, and cases a person should see.',
  },
  area: 'context',
  plan: [
    {
      id: 'long-conversations',
      title: {
        es: 'Los datos exactos se guardan fuera del resumen',
        en: 'Keep exact facts outside the summary',
      },
      tasks: ['5.1'],
    },
    {
      id: 'when-to-escalate',
      title: {
        es: 'Cuándo pasar el caso a una persona',
        en: 'When to hand the case to a person',
      },
      tasks: ['5.2'],
    },
    {
      id: 'error-propagation',
      title: {
        es: 'Un fallo bien explicado no detiene todo el trabajo',
        en: 'A failure explained well doesn’t stop the whole job',
      },
      tasks: ['5.3'],
    },
    {
      id: 'large-codebases',
      title: {
        es: 'Explorar un proyecto enorme sin perder el hilo',
        en: 'Explore a huge project without losing the thread',
      },
      tasks: ['5.4'],
    },
    {
      id: 'human-review',
      title: {
        es: 'Un 97% de aciertos puede esconder un formulario mal leído',
        en: '97% accuracy can hide a badly read form',
      },
      tasks: ['5.5'],
    },
    {
      id: 'source-tracking',
      title: {
        es: 'Cada dato viaja con su fuente y su fecha',
        en: 'Every fact travels with its source and its date',
      },
      tasks: ['5.6'],
    },
  ],
  lessons: [
    LONG_CONVERSATIONS,
    WHEN_TO_ESCALATE,
    ERROR_PROPAGATION,
    LARGE_CODEBASES,
    HUMAN_REVIEW,
    SOURCE_TRACKING,
  ],
  keepLearning: [],
}
