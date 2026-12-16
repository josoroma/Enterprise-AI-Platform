import type { Blueprint } from '@/lib/content/schema'

/** The exam guide's areas and weights. The task texts are our own words. */
export const CLAUDE_ARCHITECT_BLUEPRINT: Blueprint = {
  title: { es: 'Guía del examen CCAR-F', en: 'CCAR-F exam guide' },
  version: '1.2',
  source: 'ccar-f-guide',
  areas: [
    {
      id: 'agents',
      title: {
        es: 'Arquitectura y orquestación de agentes',
        en: 'Agentic architecture and orchestration',
      },
      weight: 27,
      tasks: [
        {
          id: '1.1',
          text: {
            es: 'Escribir el bucle de un agente: cuándo sigue, cuándo termina y cómo recibe el resultado de cada herramienta.',
            en: 'Write an agent’s loop: when it goes on, when it ends, and how it gets the result of each tool.',
          },
        },
        {
          id: '1.2',
          text: {
            es: 'Organizar varios agentes alrededor de un coordinador que reparte el trabajo, revisa lo que falta y une los resultados.',
            en: 'Organize several agents around a coordinator that splits the work, checks what is missing and joins the results.',
          },
        },
        {
          id: '1.3',
          text: {
            es: 'Definir subagentes, lanzarlos en paralelo y darles por escrito todo el contexto que necesitan.',
            en: 'Define subagents, start them in parallel, and give them in writing all the context they need.',
          },
        },
        {
          id: '1.4',
          text: {
            es: 'Asegurar con código el orden de los pasos que no pueden fallar y preparar el traspaso a una persona.',
            en: 'Use code to guarantee the order of the steps that can’t fail, and prepare the handoff to a person.',
          },
        },
        {
          id: '1.5',
          text: {
            es: 'Usar hooks para bloquear llamadas que rompen una regla y para ordenar los datos que devuelven las herramientas.',
            en: 'Use hooks to block calls that break a rule and to tidy the data that tools return.',
          },
        },
        {
          id: '1.6',
          text: {
            es: 'Dividir un trabajo grande: una cadena fija cuando los pasos se conocen y un plan que cambia cuando no.',
            en: 'Divide a big job: a fixed chain when the steps are known, and a plan that changes when they aren’t.',
          },
        },
        {
          id: '1.7',
          text: {
            es: 'Decidir si conviene retomar una sesión, bifurcarla o empezar otra con un resumen.',
            en: 'Decide whether to resume a session, fork it, or start another one with a summary.',
          },
        },
      ],
    },
    {
      id: 'tools',
      title: {
        es: 'Diseño de herramientas e integración con MCP',
        en: 'Tool design and MCP integration',
      },
      weight: 18,
      tasks: [
        {
          id: '2.1',
          text: {
            es: 'Escribir nombres y descripciones que permitan a Claude elegir la herramienta adecuada.',
            en: 'Write names and descriptions that let Claude choose the right tool.',
          },
        },
        {
          id: '2.2',
          text: {
            es: 'Devolver errores que digan qué falló y si vale la pena volver a intentarlo.',
            en: 'Return errors that say what failed and whether it is worth trying again.',
          },
        },
        {
          id: '2.3',
          text: {
            es: 'Dar a cada agente solo las herramientas de su papel y controlar cuándo debe usar una.',
            en: 'Give each agent only the tools for its role, and control when it has to use one.',
          },
        },
        {
          id: '2.4',
          text: {
            es: 'Conectar servidores MCP para un equipo o para una persona, sin guardar claves en el repositorio.',
            en: 'Connect MCP servers for a team or for one person, without keeping secrets in the repository.',
          },
        },
        {
          id: '2.5',
          text: {
            es: 'Elegir entre las herramientas de Claude Code para buscar, leer, editar y ejecutar.',
            en: 'Choose among Claude Code’s own tools to search, read, edit and run commands.',
          },
        },
      ],
    },
    {
      id: 'claude-code',
      title: {
        es: 'Configuración y flujos de trabajo de Claude Code',
        en: 'Claude Code configuration and workflows',
      },
      weight: 20,
      tasks: [
        {
          id: '3.1',
          text: {
            es: 'Organizar los archivos CLAUDE.md y decidir qué va en ellos, qué en los permisos y qué en un hook.',
            en: 'Organize CLAUDE.md files and decide what goes in them, what in permissions, and what in a hook.',
          },
        },
        {
          id: '3.2',
          text: {
            es: 'Crear comandos y skills para el equipo o para uso personal.',
            en: 'Create commands and skills for the team or for personal use.',
          },
        },
        {
          id: '3.3',
          text: {
            es: 'Cargar una regla solo cuando se trabaja con los archivos que la necesitan.',
            en: 'Load a rule only when someone works with the files that need it.',
          },
        },
        {
          id: '3.4',
          text: {
            es: 'Decidir cuándo planear antes de cambiar el código y cuándo hacerlo directamente.',
            en: 'Decide when to plan before changing code, and when to make the change directly.',
          },
        },
        {
          id: '3.5',
          text: {
            es: 'Mejorar un resultado paso a paso con ejemplos, pruebas y preguntas.',
            en: 'Improve a result step by step with examples, tests and questions.',
          },
        },
        {
          id: '3.6',
          text: {
            es: 'Ejecutar Claude Code en la integración continua, con límites y una salida que otro programa pueda leer.',
            en: 'Run Claude Code in continuous integration, with limits and output that another program can read.',
          },
        },
      ],
    },
    {
      id: 'prompting',
      title: {
        es: 'Prompts y salida estructurada',
        en: 'Prompt engineering and structured output',
      },
      weight: 20,
      tasks: [
        {
          id: '4.1',
          text: {
            es: 'Escribir criterios concretos que reduzcan las falsas alarmas.',
            en: 'Write concrete criteria that reduce false alarms.',
          },
        },
        {
          id: '4.2',
          text: {
            es: 'Elegir unos pocos ejemplos que muestren el formato y cómo resolver los casos dudosos.',
            en: 'Choose a few examples that show the format and how to settle doubtful cases.',
          },
        },
        {
          id: '4.3',
          text: {
            es: 'Obtener datos con forma fija mediante herramientas y esquemas JSON, sin empujar al modelo a inventar.',
            en: 'Get data in a fixed shape through tools and JSON schemas, without pushing the model to make things up.',
          },
        },
        {
          id: '4.4',
          text: {
            es: 'Validar una extracción y reintentar solo cuando un nuevo intento puede corregirla.',
            en: 'Validate an extraction, and retry only when another attempt can fix it.',
          },
        },
        {
          id: '4.5',
          text: {
            es: 'Decidir qué trabajo puede esperar y enviarlo por lotes.',
            en: 'Decide which work can wait, and send it in batches.',
          },
        },
        {
          id: '4.6',
          text: {
            es: 'Revisar el trabajo con instancias independientes y en varias pasadas.',
            en: 'Review work with independent instances and in several passes.',
          },
        },
      ],
    },
    {
      id: 'context',
      title: {
        es: 'Contexto y confiabilidad',
        en: 'Context management and reliability',
      },
      weight: 15,
      tasks: [
        {
          id: '5.1',
          text: {
            es: 'Conservar los datos importantes de una conversación larga y quitar del contexto lo que sobra.',
            en: 'Keep the facts that matter in a long conversation, and take out of the context what isn’t needed.',
          },
        },
        {
          id: '5.2',
          text: {
            es: 'Decidir cuándo el agente resuelve, cuándo pregunta y cuándo pasa el caso a una persona.',
            en: 'Decide when the agent solves a case, when it asks, and when it hands the case to a person.',
          },
        },
        {
          id: '5.3',
          text: {
            es: 'Comunicar los fallos entre agentes sin esconderlos y sin detener todo el trabajo.',
            en: 'Report failures between agents without hiding them and without stopping the whole job.',
          },
        },
        {
          id: '5.4',
          text: {
            es: 'Explorar un código muy grande sin perder lo que ya se averiguó.',
            en: 'Explore a very large codebase without losing what has already been found.',
          },
        },
        {
          id: '5.5',
          text: {
            es: 'Calibrar la confianza del modelo y dirigir la revisión humana a donde hace falta.',
            en: 'Calibrate the model’s confidence, and send human review where it is needed.',
          },
        },
        {
          id: '5.6',
          text: {
            es: 'Conservar la fuente y la fecha de cada dato, y mostrar las fuentes que no coinciden.',
            en: 'Keep the source and the date of every fact, and show the sources that disagree.',
          },
        },
      ],
    },
  ],
}
