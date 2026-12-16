import { CLAUDE_MD_AND_PERMISSIONS } from '@/lib/content/claude-architect/claude-code-setup/claude-md-and-permissions/constants'
import { COMMANDS_AND_SKILLS } from '@/lib/content/claude-architect/claude-code-setup/commands-and-skills/constants'
import { PATH_RULES } from '@/lib/content/claude-architect/claude-code-setup/path-rules/constants'
import { PLAN_MODE } from '@/lib/content/claude-architect/claude-code-setup/plan-mode/constants'
import { REFINING_WITH_EXAMPLES } from '@/lib/content/claude-architect/claude-code-setup/refining-with-examples/constants'
import { CLAUDE_CODE_IN_CI } from '@/lib/content/claude-architect/claude-code-setup/claude-code-in-ci/constants'
import type { Module } from '@/lib/content/schema'

export const CLAUDE_CODE_SETUP: Module = {
  id: 'claude-code-setup',
  title: {
    es: 'Claude Code para todo un equipo',
    en: 'Claude Code for a whole team',
  },
  summary: {
    es: 'Qué instrucciones, permisos y procedimientos compartir, y cómo usar Claude Code en el editor y en la integración continua.',
    en: 'Which instructions, permissions and procedures to share, and how to use Claude Code in the editor and in continuous integration.',
  },
  area: 'claude-code',
  plan: [
    {
      id: 'claude-md-and-permissions',
      title: {
        es: 'Preferencias, prohibiciones y pasos obligatorios van en lugares distintos',
        en: 'Preferences, prohibitions and required steps go in different places',
      },
      tasks: ['3.1'],
    },
    {
      id: 'commands-and-skills',
      title: {
        es: 'Una skill guarda un procedimiento para cuando haga falta',
        en: 'A skill keeps a procedure for when you need it',
      },
      tasks: ['3.2'],
    },
    {
      id: 'path-rules',
      title: {
        es: 'Una regla que se carga solo con sus archivos',
        en: 'A rule that loads only with its files',
      },
      tasks: ['3.3'],
    },
    {
      id: 'plan-mode',
      title: {
        es: 'Cuándo planear antes de cambiar el código',
        en: 'When to plan before changing the code',
      },
      tasks: ['3.4'],
    },
    {
      id: 'refining-with-examples',
      title: {
        es: 'Un ejemplo aclara lo que una descripción deja abierto',
        en: 'An example settles what a description leaves open',
      },
      tasks: ['3.5'],
    },
    {
      id: 'claude-code-in-ci',
      title: {
        es: 'Claude Code sin nadie frente al teclado',
        en: 'Claude Code with nobody at the keyboard',
      },
      tasks: ['3.6'],
    },
  ],
  lessons: [
    CLAUDE_MD_AND_PERMISSIONS,
    COMMANDS_AND_SKILLS,
    PATH_RULES,
    PLAN_MODE,
    REFINING_WITH_EXAMPLES,
    CLAUDE_CODE_IN_CI,
  ],
  keepLearning: [
    {
      title: { es: 'Claude Code in Action', en: 'Claude Code in Action' },
      lang: 'en',
      publisher: 'Anthropic Academy',
      url: 'https://anthropic.skilljar.com/claude-code-in-action',
      note: {
        es: 'Cómo configurar Claude Code, dejarlo trabajar en tareas largas y comprobar lo que hizo. Gratis y en inglés; pide registrarse.',
        en: 'How to configure Claude Code, let it work on long tasks and check what it did. Free; it asks you to register.',
      },
      accessed: '2026-12-16',
    },
    {
      title: {
        es: 'Introduction to agent skills',
        en: 'Introduction to agent skills',
      },
      lang: 'en',
      publisher: 'Anthropic Academy',
      url: 'https://anthropic.skilljar.com/introduction-to-agent-skills',
      note: {
        es: 'Cómo escribir una skill, compartirla con un equipo y corregirla cuando no se activa. Gratis y en inglés; pide registrarse.',
        en: 'How to write a skill, share it with a team and fix it when it doesn’t load. Free; it asks you to register.',
      },
      accessed: '2026-12-16',
    },
  ],
}
