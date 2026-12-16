import { AGENT_LOOP_QUESTIONS } from '@/lib/content/claude-architect/exam-agents-1'
import { COORDINATION_QUESTIONS } from '@/lib/content/claude-architect/exam-agents-2'
import { WORK_AND_SESSION_QUESTIONS } from '@/lib/content/claude-architect/exam-agents-3'
import { CLAUDE_CODE_FILE_QUESTIONS } from '@/lib/content/claude-architect/exam-claude-code-1'
import { CLAUDE_CODE_WORK_QUESTIONS } from '@/lib/content/claude-architect/exam-claude-code-2'
import { CONTEXT_QUESTIONS } from '@/lib/content/claude-architect/exam-context'
import { REVIEW_QUESTIONS } from '@/lib/content/claude-architect/exam-prompting-1'
import { EXTRACTION_QUESTIONS } from '@/lib/content/claude-architect/exam-prompting-2'
import { TOOL_DESIGN_QUESTIONS } from '@/lib/content/claude-architect/exam-tools-1'
import { TOOL_SETUP_QUESTIONS } from '@/lib/content/claude-architect/exam-tools-2'
import type { Exam } from '@/lib/content/schema'

/**
 * Two exams of 60 questions, in our own questions. The real exam picks 4
 * situations out of 6. Ours uses all 6 each time, so every attempt has them.
 */
export const CLAUDE_ARCHITECT_EXAM: Exam = {
  title: { es: 'Examen de práctica', en: 'Practice exam' },
  minutes: 120,
  length: 60,
  scenarios: [
    {
      id: 'lamp-shop-support',
      title: {
        es: 'Un agente que atiende a clientes',
        en: 'An agent that helps customers',
      },
      text: {
        es: 'Casa Lumbre vende lámparas por internet. Su agente, hecho con el Claude Agent SDK, responde por chat sobre pedidos, devoluciones y cobros. Tiene cuatro herramientas propias, conectadas por MCP: `find_customer`, `get_order`, `refund_order` y `hand_to_person`. La empresa quiere que resuelva sin ayuda la mayor parte de los casos y que pase a una persona los que no le corresponden.',
        en: 'Casa Lumbre sells lamps online. Its agent, built with the Claude Agent SDK, answers chats about orders, returns and charges. It has four tools of its own, connected through MCP: `find_customer`, `get_order`, `refund_order` and `hand_to_person`. The company wants it to solve most cases without help, and to hand a person the ones it shouldn’t handle.',
      },
    },
    {
      id: 'bus-company-code',
      title: {
        es: 'Un equipo que programa con Claude Code',
        en: 'A team that writes code with Claude Code',
      },
      text: {
        es: 'En Ruta Norte, una empresa de autobuses, ocho personas mantienen la venta de pasajes: una página en React, una API y sus pruebas, en un solo repositorio. Usan Claude Code todos los días para escribir funciones nuevas, reorganizar código y corregir errores. Quieren que siga las mismas convenciones con todo el equipo.',
        en: 'At Ruta Norte, a bus company, eight people maintain the ticket sales: a React site, an API and their tests, in one repository. They use Claude Code every day to write new features, reorganize code and fix bugs. They want it to follow the same conventions for the whole team.',
      },
    },
    {
      id: 'ocean-research',
      title: {
        es: 'Un equipo de agentes que investiga',
        en: 'A team of agents that does research',
      },
      text: {
        es: 'El Observatorio Marea publica informes sobre el océano. Un agente coordinador reparte el trabajo entre subagentes: uno busca en la web, otro lee documentos, otro reúne los hallazgos y otro redacta. El sistema está hecho con el Claude Agent SDK, y cada informe debe llevar sus fuentes.',
        en: 'Observatorio Marea publishes reports about the ocean. A coordinator agent splits the work among subagents: one searches the web, one reads documents, one brings the findings together and one writes. The system is built with the Claude Agent SDK, and each report has to carry its sources.',
      },
    },
    {
      id: 'old-system-tools',
      title: {
        es: 'Un agente que ayuda a entender un sistema antiguo',
        en: 'An agent that helps people understand an old system',
      },
      text: {
        es: 'La Cooperativa Andes tiene un sistema de créditos con quince años de código y poca documentación. Su equipo construyó, con el Claude Agent SDK, un agente interno que explora ese código, responde preguntas y automatiza tareas repetidas. Usa las herramientas incluidas (Read, Write, Edit, Bash, Grep y Glob) y varios servidores MCP.',
        en: 'Cooperativa Andes has a loan system with fifteen years of code and little documentation. With the Claude Agent SDK, its team built an internal agent that explores that code, answers questions and automates repeated tasks. It uses the built-in tools (Read, Write, Edit, Bash, Grep and Glob) and several MCP servers.',
      },
    },
    {
      id: 'studio-pipeline',
      title: {
        es: 'Claude Code en la integración continua',
        en: 'Claude Code in continuous integration',
      },
      text: {
        es: 'Taller Nube hace aplicaciones para otras empresas. En cada pull request, su proceso de integración continua (CI) ejecuta Claude Code para revisar los cambios, proponer pruebas y comentar los problemas. El equipo quiere comentarios que se puedan corregir y pocas falsas alarmas.',
        en: 'Taller Nube builds applications for other companies. On every pull request, its continuous integration (CI) pipeline runs Claude Code to review the changes, suggest tests and comment on problems. The team wants comments people can act on, and few false alarms.',
      },
    },
    {
      id: 'customs-documents',
      title: {
        es: 'Datos sacados de documentos',
        en: 'Data taken out of documents',
      },
      text: {
        es: 'Puerto Sereno, una agencia de aduanas, recibe miles de facturas, guías de carga y certificados, cada uno con su propio formato. Un sistema con Claude extrae los datos, los valida con un esquema JSON y los envía al programa que prepara las declaraciones. Un dato equivocado puede detener un contenedor.',
        en: 'Puerto Sereno, a customs agency, receives thousands of invoices, bills of lading and certificates, each in its own format. A system built on Claude extracts the data, validates it against a JSON schema and sends it to the program that prepares the declarations. One wrong value can hold up a container.',
      },
    },
  ],
  questions: [
    ...AGENT_LOOP_QUESTIONS,
    ...COORDINATION_QUESTIONS,
    ...WORK_AND_SESSION_QUESTIONS,
    ...TOOL_DESIGN_QUESTIONS,
    ...TOOL_SETUP_QUESTIONS,
    ...CLAUDE_CODE_FILE_QUESTIONS,
    ...CLAUDE_CODE_WORK_QUESTIONS,
    ...REVIEW_QUESTIONS,
    ...EXTRACTION_QUESTIONS,
    ...CONTEXT_QUESTIONS,
  ],
}
