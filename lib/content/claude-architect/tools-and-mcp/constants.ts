import { DESCRIBING_TOOLS } from '@/lib/content/claude-architect/tools-and-mcp/describing-tools/constants'
import { TOOL_ERRORS } from '@/lib/content/claude-architect/tools-and-mcp/tool-errors/constants'
import { SHARING_OUT_TOOLS } from '@/lib/content/claude-architect/tools-and-mcp/sharing-out-tools/constants'
import { MCP_SERVERS } from '@/lib/content/claude-architect/tools-and-mcp/mcp-servers/constants'
import { BUILT_IN_TOOLS } from '@/lib/content/claude-architect/tools-and-mcp/built-in-tools/constants'
import type { Module } from '@/lib/content/schema'

export const TOOLS_AND_MCP: Module = {
  id: 'tools-and-mcp',
  title: {
    es: 'Herramientas que Claude elige bien',
    en: 'Tools that Claude chooses well',
  },
  summary: {
    es: 'Cómo describir una herramienta, qué responder cuando falla y cómo conectar un servidor MCP para su equipo.',
    en: 'How to describe a tool, what to answer when it fails, and how to connect an MCP server for your team.',
  },
  area: 'tools',
  plan: [
    {
      id: 'describing-tools',
      title: {
        es: 'Claude elige una herramienta por su descripción',
        en: 'Claude picks a tool by its description',
      },
      tasks: ['2.1'],
    },
    {
      id: 'tool-errors',
      title: {
        es: 'Un buen error le dice al agente qué hacer',
        en: 'A good error tells the agent what to do',
      },
      tasks: ['2.2'],
    },
    {
      id: 'sharing-out-tools',
      title: {
        es: 'Cada agente con pocas herramientas: las de su papel',
        en: 'A few tools for each agent: the ones its role needs',
      },
      tasks: ['2.3'],
    },
    {
      id: 'mcp-servers',
      title: {
        es: 'Un servidor MCP para el equipo o solo para usted',
        en: 'An MCP server for the team or just for you',
      },
      tasks: ['2.4'],
    },
    {
      id: 'built-in-tools',
      title: {
        es: 'Buscar, leer y editar sin abrir todo el proyecto',
        en: 'Search, read and edit without opening the whole project',
      },
      tasks: ['2.5'],
    },
  ],
  lessons: [
    DESCRIBING_TOOLS,
    TOOL_ERRORS,
    SHARING_OUT_TOOLS,
    MCP_SERVERS,
    BUILT_IN_TOOLS,
  ],
  keepLearning: [
    {
      title: {
        es: 'Introduction to Model Context Protocol',
        en: 'Introduction to Model Context Protocol',
      },
      lang: 'en',
      publisher: 'Anthropic Academy',
      url: 'https://anthropic.skilljar.com/introduction-to-model-context-protocol',
      note: {
        es: 'Construye paso a paso un servidor y un cliente MCP en Python. Gratis y en inglés; pide registrarse.',
        en: 'Builds an MCP server and an MCP client in Python, step by step. Free; it asks you to register.',
      },
      accessed: '2026-12-16',
    },
  ],
}
