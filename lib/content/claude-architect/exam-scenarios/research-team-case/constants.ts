import type { Lesson } from '@/lib/content/schema'

export const RESEARCH_TEAM_CASE: Lesson = {
  id: 'research-team-case',
  title: {
    es: 'Un equipo de agentes que entrega un informe con fuentes',
    en: 'A team of agents that delivers a report with sources',
  },
  summary: {
    es: 'Acompañe a Emiliano en un estudio sobre energía solar, desde el reparto del tema hasta el informe. Al terminar sabrá decidir a qué subagente llamar, qué escribirle, qué herramientas darle, qué hacer cuando una fuente falla y cómo presentar dos cifras que no coinciden.',
    en: 'Follow Emiliano through a study of solar energy, from splitting the topic to the report. By the end you’ll be able to decide which subagent to call, what to write to it, which tools to give it, what to do when a source fails and how to present two figures that don’t match.',
  },
  minutes: 35,
  reviewed: '2026-12-16',
  objectives: [
    {
      id: 'split-and-review',
      text: {
        es: 'Decidir cómo se divide un tema amplio, qué se manda a buscar otra vez y a cuántos subagentes llamar.',
        en: 'Decide how to split a broad topic, what to search for again and how many subagents to call.',
      },
      tasks: ['1.2'],
      sections: ['who-pays'],
    },
    {
      id: 'brief-and-launch',
      text: {
        es: 'Elegir qué lleva el encargo de cada subagente, en qué orden lanzarlos y cuándo bifurcar la sesión.',
        en: 'Choose what goes in each subagent’s brief, the order to launch them in and when to fork the session.',
      },
      tasks: ['1.3'],
      sections: ['second-brief', 'two-figures'],
    },
    {
      id: 'share-out-tools',
      text: {
        es: 'Repartir las herramientas según el papel de cada agente y elegir el valor de `tool_choice`.',
        en: 'Share out the tools according to each agent’s role, and choose the value of `tool_choice`.',
      },
      tasks: ['2.3'],
      sections: ['tools-for-the-writer'],
    },
    {
      id: 'decide-after-failure',
      text: {
        es: 'Distinguir un fallo de un resultado vacío y decidir cómo sigue el trabajo.',
        en: 'Tell a failure from an empty result, and decide how the work goes on.',
      },
      tasks: ['5.3'],
      sections: ['registry-down'],
    },
    {
      id: 'keep-both-sources',
      text: {
        es: 'Conservar la fuente y la fecha de cada dato, y presentar las cifras que no coinciden.',
        en: 'Keep the source and the date of every fact, and present figures that don’t match.',
      },
      tasks: ['5.6'],
      sections: ['two-figures'],
    },
  ],
  sections: [
    {
      id: 'who-pays',
      title: {
        es: 'Nadie tenía el encargo de averiguar quién paga',
        en: 'Nobody had been asked to find out who pays',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Emiliano trabaja en la secretaría de educación de su región. Ya hay paneles solares en 22 escuelas rurales, y en enero se decide si llegan a las demás. Él pidió un estudio a un sistema de varios agentes y lo tuvo en una tarde, con la fuente de cada dato. La directora de una escuela lo leyó y preguntó quién pagaría los paneles y quién los arreglaría. El informe solo hablaba de paneles, baterías y cables.',
            en: 'Emiliano works in his region’s education department. There are already solar panels on 22 rural schools, and in January the region decides whether the others will get them. He asked a system of several agents for a study and had it in one afternoon, with a source for every fact. The principal of one school read it and asked who would pay for the panels and who would fix them. The report covered only panels, batteries and wiring.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'En ese sistema, un [[coordinator|coordinador]] (coordinator) recibe la pregunta y la divide. Le escribe a cada [[subagent|subagente]] (subagent) un [[brief|encargo]] (brief) con su parte. Cuatro buscaron en la web y leyeron documentos. Otro unió los hallazgos en una [[synthesis|síntesis]] (synthesis) y escribió el informe. La guía del examen describe un equipo parecido en una de sus seis situaciones.[^ccar-f-guide]',
            en: 'In that system, a [[coordinator|coordinator]] (coordinador) gets the question and splits it. It writes each [[subagent|subagent]] (subagente) a [[brief|brief]] (encargo) with its part. Four of them searched the web and read documents. Another joined the findings in a [[synthesis|synthesis]] (síntesis) and wrote the report. The exam guide describes a similar team in one of its six situations.[^ccar-f-guide]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Los subagentes no ven la conversación del coordinador ni se escriben entre ellos. Los hallazgos y los fallos vuelven al coordinador, que así puede ver qué pasó y decidir qué recibe cada uno. Es un diseño en estrella (hub and spoke).[^ccar-f-guide]',
            en: 'The subagents don’t see the coordinator’s conversation or write to each other. Findings and failures go back to the coordinator, which can then see what happened and decide what each one receives. This is a hub-and-spoke design (en estrella).[^ccar-f-guide]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'En el laboratorio, usted es el coordinador y toma cuatro decisiones. Diga primero qué dejó vacías seis de las nueve partes. Después reparta el tema, mande una segunda vuelta y atienda una pregunta corta. Mire cuántas búsquedas cuesta cada decisión. Pruebe también a encargar otra vez una parte que ya estaba completa.',
            en: 'In the lab, you are the coordinator and you make four decisions. First say what left six of the nine parts empty. Then split the topic, send a second round and handle a short question. Watch how many searches each decision costs. Also try searching again for a part that was already complete.',
          },
        },
        {
          kind: 'lab',
          lab: {
            id: 'research-team',
            topic: {
              es: 'Energía solar en escuelas rurales',
              en: 'Solar energy in rural schools',
            },
            parts: [
              {
                id: 'panels',
                name: {
                  es: 'Paneles y techo',
                  en: 'Panels and roof',
                },
              },
              {
                id: 'savings',
                name: {
                  es: 'Costo y ahorro',
                  en: 'Cost and savings',
                },
              },
              {
                id: 'classes',
                name: {
                  es: 'Clases y horario',
                  en: 'Classes and hours',
                },
              },
              {
                id: 'batteries',
                name: {
                  es: 'Baterías',
                  en: 'Batteries',
                },
              },
              {
                id: 'funding',
                name: {
                  es: 'Quién lo paga',
                  en: 'Who pays',
                },
              },
              {
                id: 'community',
                name: {
                  es: 'Familias y pueblo',
                  en: 'Families and village',
                },
              },
              {
                id: 'wiring',
                name: {
                  es: 'Cables y conexión',
                  en: 'Wiring and hookup',
                },
              },
              {
                id: 'repairs',
                name: {
                  es: 'Reparaciones',
                  en: 'Repairs',
                },
              },
              {
                id: 'permits',
                name: {
                  es: 'Permisos y normas',
                  en: 'Permits and rules',
                },
              },
            ],
            first: [
              ['panels'],
              ['batteries'],
              ['wiring'],
              ['panels', 'batteries'],
            ],
            narrow: {
              es: 'El coordinador leyó «energía solar» como «equipos solares» y solo repartió eso.',
              en: 'The coordinator read “solar energy” as “solar equipment” and split up only that.',
            },
            weak: [
              {
                part: 'classes',
                found: {
                  es: 'solo hay una nota de prensa de 2016',
                  en: 'there is only one press article, from 2016',
                },
              },
              {
                part: 'repairs',
                found: {
                  es: 'la única fuente es quien vende los paneles',
                  en: 'the only source is the company that sells the panels',
                },
              },
            ],
            short: {
              part: 'batteries',
              answer: {
                es: 'Las baterías tienen cinco años de garantía.',
                en: 'The batteries have a five-year warranty.',
              },
            },
            story: {
              report: {
                es: 'Emiliano pidió un estudio sobre energía solar en escuelas rurales. Los cuatro subagentes terminaron bien su encargo, pero faltan 6 de las 9 partes.',
                en: 'Emiliano asked for a study of solar energy in rural schools. All four subagents did their job well, but 6 of the 9 parts are missing.',
              },
              question: {
                es: 'Con el estudio entregado, Emiliano solo pregunta cuántos años de garantía tienen las baterías.',
                en: 'With the study delivered, Emiliano asks only how many years of warranty the batteries have.',
              },
            },
            finding: {
              es: 'El informe cubre lo que alguien recibió como encargo. El coordinador divide el tema entero sin repetir partes, revisa la síntesis, manda a buscar solo lo que falta y llama a un subagente cuando basta con uno.',
              en: 'The report covers what somebody was asked to search. The coordinator splits the whole topic without repeating parts, checks the synthesis, sends out only what is missing, and calls one subagent when one is enough.',
            },
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El coordinador leyó «energía solar» como «equipos solares». Quién paga y quién repara no estaban en ningún encargo, así que nadie los buscó ni pudo avisar que faltaban. Además, el cuarto subagente repitió los paneles y las baterías. Los dos problemas se corrigen en la división del tema. La guía llama al primero una división demasiado estrecha (overly narrow decomposition).[^ccar-f-guide]',
            en: 'The coordinator read “solar energy” as “solar equipment”. Who pays and who does repairs weren’t in any brief, so nobody looked for them or could warn that they were missing. The fourth subagent also repeated the panels and the batteries. Both problems are fixed in how the topic is split. The guide calls the first one overly narrow decomposition (división demasiado estrecha).[^ccar-f-guide]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Con las nueve partes repartidas, dos volvieron flojas. Sobre las clases había una sola nota de prensa, y sobre las reparaciones, solo lo que dice la empresa que vende los paneles. El coordinador lo ve al comparar la síntesis con la pregunta y con lo que Emiliano pidió, tres fuentes por parte. Manda a buscar solo esas dos y pide otra síntesis. Repite hasta cubrir lo suficiente.[^ccar-f-guide] Emiliano le puso además un máximo de vueltas, por si algo no aparece.',
            en: 'With all nine parts handed out, two came back thin. On classes there was a single press article, and on repairs, only what the company selling the panels says. The coordinator sees this when it compares the synthesis with the question and with what Emiliano asked for, three sources per part. It sends subagents out only for those two and asks for another synthesis. It repeats this until coverage is sufficient.[^ccar-f-guide] Emiliano also set a maximum number of rounds, in case something never turns up.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Al final, Emiliano preguntó solo por la garantía de las baterías. La respuesta estaba en una parte, y bastó un subagente. El coordinador elige a quién llamar según la pregunta, en lugar de pasar siempre por todo el equipo.[^ccar-f-guide] Para una misma tarea, varios agentes gastan más tokens que uno solo.[^eng-when-multi-agent]',
            en: 'At the end, Emiliano asked only about the battery warranty. The answer was in one part, and one subagent was enough. The coordinator chooses whom to call according to the question, instead of always going through the whole team.[^ccar-f-guide] For the same task, several agents spend more tokens than one.[^eng-when-multi-agent]',
          },
        },
      ],
    },
    {
      id: 'second-brief',
      title: {
        es: 'El segundo encargo dice qué se sabe ya',
        en: 'The second brief says what is already known',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'El primer encargo de la segunda vuelta decía: «Busque más sobre las clases». El subagente trajo la misma nota de prensa de 2016. Nadie le había dicho que ya la tenían. Cada llamada abre una conversación nueva, y el subagente solo recibe lo que el coordinador escribe en su encargo.[^sdk-subagents]',
            en: 'The first brief of the second round said: “Search more about classes.” The subagent brought back the same press article from 2016. Nobody had told it that they already had it. Each call opens a new conversation, and the subagent gets only what the coordinator writes in its brief.[^sdk-subagents]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El encargo siguiente sí funcionó. Busque en él cinco cosas: la meta, lo que ya se sabe, cuándo es suficiente, qué queda fuera y cómo entregar cada hallazgo.',
            en: 'The next brief did work. Look for five things in it: the goal, what is already known, when to stop, what is out of scope and how to hand over each finding.',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'El encargo nuevo para el subagente que busca en la web',
            en: 'The new brief for the subagent that searches the web',
          },
          code: {
            es: `Meta: averiguar si la electricidad
solar cambió las clases o el horario
en escuelas rurales.

Ya tenemos: una nota de prensa de
2016 sobre una escuela que abrió de
noche. No la traiga otra vez.

Es suficiente con: tres fuentes con
datos de 2020 o después, una de
ellas con cifras de asistencia.
Elija usted dónde buscar.

Queda fuera: costos y reparaciones.
Los ve otro subagente.

Entregue cada hallazgo con estos
campos: afirmación, documento, URL,
fragmento, fecha de publicación y
fecha de los datos.`,
            en: `Goal: find out whether solar power
changed classes or opening hours
in rural schools.

We already have: a press article
from 2016 about one school that
opened at night. Don't bring it back.

Stop when you have: three sources
with data from 2020 or later, one of
them with attendance figures. Choose
where to look.

Out of scope: costs and repairs.
Another subagent has them.

Hand over each finding with these
fields: claim, document, URL,
excerpt, publication date and
date of the data.`,
          },
          highlight: [1, 5, 9, 14, 17],
        },
        {
          kind: 'text',
          body: {
            es: 'El encargo da la meta y los criterios de calidad, y deja el camino al subagente. Con una lista fija de sitios y palabras, se quedaría sin salida si esos sitios no tuvieran el dato. Los campos del final separan el contenido de sus metadatos, como la URL y las fechas, y así la fuente llega entera al agente siguiente.[^ccar-f-guide]',
            en: 'The brief gives the goal and the quality criteria, and leaves the path to the subagent. With a fixed list of sites and search words, it would be stuck if those sites didn’t have the answer. The fields at the end keep the content apart from its metadata, such as the URL and the dates, and that way the source reaches the next agent intact.[^ccar-f-guide]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Las dos búsquedas de la segunda vuelta no dependen una de la otra. El coordinador las lanza con dos llamadas en una sola respuesta, y trabajan a la vez (in parallel). `report-writer`, el que escribe, va después. Necesita los hallazgos de ambas, completos y dentro de su encargo.[^ccar-f-guide]',
            en: 'The two searches in the second round don’t depend on each other. The coordinator launches them with two calls in a single response, and they work at the same time (in parallel). `report-writer`, the one that writes, comes afterward. It needs the findings from both, complete and inside its brief.[^ccar-f-guide]',
          },
        },
        {
          kind: 'callout',
          tone: 'exam',
          title: {
            es: '`Task` en el examen, `Agent` en el producto',
            en: '`Task` on the exam, `Agent` in the product',
          },
          body: {
            es: 'En el examen, el coordinador lanza subagentes con la herramienta `Task`, y `allowedTools` tiene que incluir `"Task"`.[^ccar-f-guide] Hoy se llama `Agent`, con `Task` como alias,[^cc-sub-agents] y funciona aunque no esté en esa lista.[^sdk-permissions]',
            en: 'On the exam, the coordinator launches subagents with the `Task` tool, and `allowedTools` has to include `"Task"`.[^ccar-f-guide] Today it is called `Agent`, with `Task` as an alias,[^cc-sub-agents] and it works even when it isn’t on that list.[^sdk-permissions]',
          },
        },
      ],
    },
    {
      id: 'tools-for-the-writer',
      title: {
        es: 'Quien escribe el informe no busca en la web',
        en: 'The report writer doesn’t search the web',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'En el borrador nuevo había una frase que no venía de ningún hallazgo: «Un panel dura 30 años». `report-writer` tenía las 18 herramientas del sistema. A mitad de un párrafo buscó el dato en la web y se quedó con el primer resultado, la página de un fabricante.',
            en: 'The new draft had a sentence that didn’t come from any finding: “A panel lasts 30 years.” `report-writer` had all 18 tools in the system. Halfway through a paragraph, it searched the web for the fact and kept the first result, a manufacturer’s page.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Con 18 herramientas en lugar de 4 o 5, un agente elige peor. Y cuando tiene las de otro papel, tiende a usarlas mal.[^ccar-f-guide] Emiliano le dio a cada subagente [[scoped-access|solo las herramientas de su papel]] (scoped tool access). En cada definición, `description` le dice al coordinador cuándo llamarlo y `prompt` son sus instrucciones fijas. El encargo llega aparte, en cada llamada.[^sdk-subagents] Compare las tres líneas `tools`.',
            en: 'With 18 tools instead of 4 or 5, an agent chooses worse. And when it has the tools of another role, it tends to misuse them.[^ccar-f-guide] Emiliano gave each subagent [[scoped-access|only the tools its role needs]] (acceso limitado a las herramientas). In each definition, `description` tells the coordinator when to call it and `prompt` is its fixed instructions. The brief arrives separately, in each call.[^sdk-subagents] Compare the three `tools` lines.',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'Los tres tipos de subagente, en Python',
            en: 'The three types of subagent, in Python',
          },
          code: {
            es: `agents = {
    "web-searcher": AgentDefinition(
        description="Busca en la web una parte del estudio.",
        prompt="Devuelva cada hallazgo con su URL y sus fechas.",
        tools=["WebSearch", "WebFetch"],
    ),
    "document-reader": AgentDefinition(
        description="Lee informes y normas del estudio.",
        prompt="Devuelva cada hallazgo con documento y página.",
        tools=["mcp__study__open_report"],
    ),
    "report-writer": AgentDefinition(
        description="Escribe el informe con hallazgos ya listos.",
        prompt="Use solo los hallazgos del encargo.",
        tools=["mcp__study__check_figure"],
    ),
}`,
            en: `agents = {
    "web-searcher": AgentDefinition(
        description="Searches the web for one part of the study.",
        prompt="Return each finding with its URL and dates.",
        tools=["WebSearch", "WebFetch"],
    ),
    "document-reader": AgentDefinition(
        description="Reads the study's reports and regulations.",
        prompt="Return each finding with document and page.",
        tools=["mcp__study__open_report"],
    ),
    "report-writer": AgentDefinition(
        description="Writes the report from finished findings.",
        prompt="Use only the findings in the brief.",
        tools=["mcp__study__check_figure"],
    ),
}`,
          },
          highlight: [5, 10, 15],
        },
        {
          kind: 'text',
          body: {
            es: '`document-reader` abría antes cualquier dirección web. `open_report` revisa en su código que la dirección sea de un documento del estudio, y rechaza las demás. La guía aconseja cambiar así una herramienta general por otra limitada (constrained tool).[^ccar-f-guide]',
            en: '`document-reader` used to open any web address. `open_report` checks in its code that the address belongs to one of the study’s documents, and rejects the rest. The guide advises replacing a general tool with a constrained one (herramienta limitada) in this way.[^ccar-f-guide]',
          },
        },
        {
          kind: 'text',
          body: {
            es: '`report-writer` dudaba decenas de veces por informe si había copiado bien una cifra, y cada duda iba y volvía por el coordinador. `check_figure` hace solo esa comprobación: recibe la cifra y su hallazgo, y dice si coinciden. Lo que hay que investigar sigue pasando por el coordinador.[^ccar-f-guide]',
            en: 'Dozens of times per report, `report-writer` wondered whether it had copied a figure correctly, and every question went to the coordinator and back. `check_figure` does only that check: it takes the figure and its finding, and says whether they match. Anything that needs research still goes through the coordinator.[^ccar-f-guide]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Otro programa archiva los documentos del estudio con la API, y siempre tiene que leer primero la fecha de la portada. La primera solicitud lleva esa herramienta forzada (forced tool selection) en `tool_choice`: `{"type": "tool", "name": "read_cover"}`. Las siguientes vuelven a `auto`, que también admite una respuesta con solo texto. Con `any`, Claude tiene que llamar a alguna herramienta y elige cuál.[^api-define-tools] Sirve cuando el programa siempre necesita una llamada.[^ccar-f-guide]',
            en: 'Another program files the study’s documents through the API, and it always has to read the date on the cover first. The first request forces that tool (herramienta forzada) in `tool_choice`: `{"type": "tool", "name": "read_cover"}`. The next ones go back to `auto`, which also allows an answer with only text. With `any`, Claude has to call some tool and chooses which.[^api-define-tools] It fits when the program always needs a call.[^ccar-f-guide]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Algunos modelos recientes no aceptan `any` ni una herramienta forzada. Con ellos se usa `auto` y se pide la llamada en el prompt.[^api-define-tools]',
            en: 'Some recent models don’t accept `any` or a forced tool. With those, you use `auto` and ask for the call in the prompt.[^api-define-tools]',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-salt-tax',
            type: 'single',
            objective: 'share-out-tools',
            prompt: {
              es: 'En Salinas Cenit, un equipo de agentes estudia en qué países vender sal. El agente que redacta tiene dos herramientas: una lee los hallazgos y otra comprueba una cifra contra su hallazgo. En el capítulo de Chile ve que nadie averiguó el impuesto de entrada. Quedan varias horas para la entrega. ¿Cómo conviene resolverlo?',
              en: 'At Salinas Cenit, a team of agents studies which countries to sell salt in. The agent that writes has two tools: one reads the findings and the other checks a figure against its finding. In the chapter on Chile, it sees that nobody found out the import tax. There are several hours left before the deadline. What is the best way to handle it?',
            },
            options: [
              {
                id: 'tell-coordinator',
                text: {
                  es: 'El redactor le dice al coordinador qué falta, y este se lo encarga a quien busca.',
                  en: 'The writer tells the coordinator what is missing, and it briefs a searcher.',
                },
                correct: true,
                why: {
                  es: 'El dato no está en ningún hallazgo y hay que investigarlo, que es el papel de otro agente. El coordinador sabe qué se buscó ya, y la cifra vuelve con su fuente.',
                  en: 'The fact isn’t in any finding and has to be researched, which is another agent’s role. The coordinator knows what has been searched already, and the figure comes back with its source.',
                },
              },
              {
                id: 'add-search',
                text: {
                  es: 'El redactor recibe también la búsqueda web, con la instrucción de usarla solo en huecos así.',
                  en: 'The writer gets web search as well, with the instruction to use it only for gaps like this.',
                },
                correct: false,
                why: {
                  es: 'La instrucción no limita la herramienta, y el redactor podría usarla en cualquier párrafo. La cifra entraría en el informe sin que el coordinador sepa de dónde salió.',
                  en: 'The instruction doesn’t limit the tool, and the writer could use it in any paragraph. The figure would enter the report without the coordinator knowing where it came from.',
                },
              },
              {
                id: 'leave-note',
                text: {
                  es: 'El redactor escribe en el capítulo que falta el impuesto y entrega el informe ya.',
                  en: 'The writer says in the chapter that the tax is missing and delivers the report now.',
                },
                correct: false,
                why: {
                  es: 'Quedan horas para buscar el dato, y así nadie lo intenta. Decir lo que falta es correcto cuando alguien ya lo buscó y no apareció.',
                  en: 'There are hours left to look for the fact, and this way nobody tries. Saying what is missing is right once somebody has looked for it and it hasn’t turned up.',
                },
              },
              {
                id: 'stretch-tool',
                text: {
                  es: 'La herramienta que comprueba cifras busca en la web las que no estén en un hallazgo.',
                  en: 'The tool that checks figures searches the web for the ones that aren’t in a finding.',
                },
                correct: false,
                why: {
                  es: 'Dejaría de ser una herramienta limitada, y el redactor volvería a investigar por su cuenta. La cifra entraría en el informe sin pasar por el coordinador.',
                  en: 'It would stop being a constrained tool, and the writer would be doing its own research again. The figure would enter the report without going through the coordinator.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'registry-down',
      title: {
        es: 'El registro no contestó y el estudio siguió',
        en: 'The registry didn’t answer and the study went on',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'En la segunda vuelta, el registro de reparaciones de la región dejó de contestar. Un subagente intenta resolver por su cuenta los fallos pasajeros, y le pasa al coordinador solo los que no puede resolver.[^ccar-f-guide] Este hizo la consulta tres veces, con una pausa entre una y otra. El registro no volvió, y el subagente tuvo que contar qué había pasado.',
            en: 'In the second round, the region’s repair registry stopped answering. A subagent tries to recover from temporary failures on its own, and passes on to the coordinator only the ones it can’t resolve.[^ccar-f-guide] This one ran the query three times, with a pause between tries. The registry didn’t come back, and the subagent had to report what had happened.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Estas dos respuestas llegaron esa tarde. Una trae datos a medias y la otra, un cero. Decida cuál es un fallo.',
            en: 'These two answers arrived that afternoon. One has half the data and the other has a zero. Decide which one is a failure.',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'Lo que devolvieron los subagentes de reparaciones y de permisos',
            en: 'What the subagents for repairs and permits returned',
          },
          code: {
            es: `[
  {
    "part": "repairs",
    "status": "error",
    "failure_type": "timeout",
    "attempted": "reparaciones en 22 escuelas, 2021 a 2025",
    "tries": 3,
    "partial_results": "2021 y 2022: 61 reparaciones",
    "alternatives": "órdenes de trabajo de la empresa que repara"
  },
  {
    "part": "permits",
    "status": "ok",
    "attempted": "permisos rechazados, 22 escuelas, 2021 a 2025",
    "matches": 0
  }
]`,
            en: `[
  {
    "part": "repairs",
    "status": "error",
    "failure_type": "timeout",
    "attempted": "repairs in 22 schools, 2021 to 2025",
    "tries": 3,
    "partial_results": "2021 and 2022: 61 repairs",
    "alternatives": "the repair company's job sheets"
  },
  {
    "part": "permits",
    "status": "ok",
    "attempted": "rejected permits, 22 schools, 2021 to 2025",
    "matches": 0
  }
]`,
          },
          highlight: [5, 6, 8, 9, 13, 15],
        },
        {
          kind: 'text',
          body: {
            es: 'La primera es un fallo de acceso (access failure), y trae lo que el coordinador necesita para decidir: el tipo de fallo, lo que se intentó, los resultados parciales y las alternativas.[^ccar-f-guide] Puede esperar al registro, pedir a la empresa sus órdenes de trabajo o seguir con dos años. Con un «registro no disponible» no sabría que ya hay 61 reparaciones.',
            en: 'The first one is an access failure (fallo de acceso), and it has what the coordinator needs to decide: the type of failure, what was attempted, the partial results and the alternatives.[^ccar-f-guide] It can wait for the registry, ask the company for its job sheets or go on with two years. With “registry unavailable” it wouldn’t know that there are already 61 repairs.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La segunda es un resultado vacío válido (valid empty result). La consulta terminó y no hubo ningún permiso rechazado en esos años. Ese cero va al informe como un dato, y repetir la búsqueda no agrega nada.[^ccar-f-guide]',
            en: 'The second one is a valid empty result (resultado vacío válido). The query finished, and no permit was rejected in those years. That zero goes into the report as a fact, and repeating the search adds nothing.[^ccar-f-guide]',
          },
        },
        {
          kind: 'callout',
          tone: 'careful',
          title: {
            es: 'Dos respuestas que la guía rechaza',
            en: 'Two responses the guide rejects',
          },
          body: {
            es: 'Una es devolver una lista vacía con `status: ok` cuando la consulta no terminó. El informe diría que no hubo reparaciones. La otra es detener las nueve partes porque falló una.[^ccar-f-guide]',
            en: 'One is returning an empty list with `status: ok` when the query didn’t finish. The report would say there were no repairs. The other is stopping all nine parts because one failed.[^ccar-f-guide]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El coordinador le encargó a un subagente pedirle a la empresa las órdenes de trabajo, y no llegaron a tiempo. El informe salió con una [[coverage-annotation|nota de cobertura]] (coverage annotation) en esa misma parte: «Reparaciones: 2021 y 2022, según el registro de la región. Faltan 2023 a 2025, porque el registro no contestó». Quien decide en enero ve en qué puede apoyarse.',
            en: 'The coordinator had a subagent ask the company for its job sheets, and they didn’t arrive in time. The report went out with a [[coverage-annotation|coverage annotation]] (nota de cobertura) in that same part: “Repairs: 2021 and 2022, from the region’s registry. 2023 to 2025 are missing because the registry didn’t answer.” Whoever decides in January can see what there is to rely on.',
          },
        },
      ],
    },
    {
      id: 'two-figures',
      title: {
        es: 'Dos cifras de ahorro, y el informe da las dos',
        en: 'Two figures for savings, and the report gives both',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Dos fuentes serias decían cuánto baja la cuenta de luz con los paneles. El ministerio de energía decía 45% y una universidad, 30%. Un borrador escribió 37.5%, el promedio. Ninguna fuente había medido eso.',
            en: 'Two serious sources said how much the electricity bill drops with the panels. The ministry of energy said 45% and a university said 30%. One draft wrote 37.5%, the average. No source had measured that.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Cada hallazgo traía su [[claim-source-mapping|ficha]] (claim-source mapping) con documento, fragmento, fechas y método. Las dos cifras eran de 2025, así que no mostraban un cambio de un año a otro. El ministerio midió escuelas con baterías, y la universidad, escuelas con baterías y sin ellas. `document-reader` terminó su análisis con las dos cifras y el aviso de que no coincidían. El coordinador decidió presentar ambas, con su método, antes de pedir la síntesis.[^ccar-f-guide]',
            en: 'Each finding came with its [[claim-source-mapping|record]] (ficha, or claim-source mapping) with document, excerpt, dates and method. Both figures were from 2025, so they didn’t show a change from one year to the next. The ministry measured schools with batteries, and the university measured schools with and without them. `document-reader` finished its analysis with both figures and a note that they didn’t match. The coordinator decided to present both, with their methods, before asking for the synthesis.[^ccar-f-guide]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Con el precio de los paneles pasó otra cosa. Una cifra era de 2019 y la otra de 2025. La fecha de los datos mostró que el precio había cambiado. Sin ella, el informe habría hablado de una contradicción.[^ccar-f-guide]',
            en: 'The price of the panels was a different case. One figure was from 2019 and the other from 2025. The date of the data showed that the price had changed. Without it, the report would have called it a contradiction.[^ccar-f-guide]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La fuente se pierde al resumir si nadie pide conservarla.[^ccar-f-guide] El encargo de `report-writer` dice que cada afirmación lleva la suya. Si dos fichas dicen lo mismo, las une y cita las dos fuentes.',
            en: 'The source gets lost in a summary if nobody asks to keep it.[^ccar-f-guide] The brief for `report-writer` says that every claim carries its own. If two records say the same thing, it merges them and cites both sources.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El informe separa lo establecido de lo que está en discusión y conserva las palabras de cada fuente. Si la universidad llama «provisional» a su cifra, el informe también. Los costos van en una tabla, las noticias en prosa y los hallazgos técnicos en una lista.[^ccar-f-guide]',
            en: 'The report separates what is established from what is contested, and keeps each source’s own words. If the university calls its figure “provisional”, so does the report. Costs go in a table, news in prose and technical findings in a list.[^ccar-f-guide]',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-kite-figures',
            type: 'single',
            objective: 'keep-both-sources',
            prompt: {
              es: 'Cometas Alisio recibe dos pares de cifras. Una asociación contó 31 festivales de cometas en 2019 y 46 en 2025, con el mismo método. Sobre el gasto por visitante en 2025, un instituto dice 18 dólares y una universidad, 27, porque preguntaron a públicos distintos. Las tres fuentes son creíbles. ¿Cómo debe presentar el informe esas cifras?',
              en: 'Cometas Alisio, a kite maker, gets two pairs of figures. An association counted 31 kite festivals in 2019 and 46 in 2025, with the same method. On spending per visitor in 2025, an institute says 18 dollars and a university says 27, because they asked different groups of people. All three sources are credible. How should the report present these figures?',
            },
            options: [
              {
                id: 'change-and-conflict',
                text: {
                  es: 'Los festivales, como un aumento entre 2019 y 2025. El gasto, con las dos cifras y sus fuentes.',
                  en: 'The festivals, as an increase between 2019 and 2025. The spending, with both figures and sources.',
                },
                correct: true,
                why: {
                  es: 'El primer par tiene años distintos y un mismo método, así que muestra un cambio. El segundo es del mismo año, y quien lee necesita saber a quién preguntó cada fuente.',
                  en: 'The first pair has different years and one method, so it shows a change. The second is from a single year, and the reader needs to know whom each source asked.',
                },
              },
              {
                id: 'both-contested',
                text: {
                  es: 'Los dos pares, en la sección de lo que está en discusión, porque en ninguno coinciden las cifras.',
                  en: 'Both pairs, in the section for what is contested, because the figures don’t match in either one.',
                },
                correct: false,
                why: {
                  es: 'Nadie discute cuántos festivales hubo. La asociación contó dos años distintos, y el informe convertiría un aumento en un desacuerdo.',
                  en: 'Nobody disputes how many festivals there were. The association counted two different years, and the report would turn an increase into a disagreement.',
                },
              },
              {
                id: 'latest-and-average',
                text: {
                  es: 'Los festivales, solo con la cifra de 2025. El gasto, con el promedio de las dos, 22.5 dólares.',
                  en: 'The festivals, with the 2025 figure only. The spending, with the average of both, 22.5 dollars.',
                },
                correct: false,
                why: {
                  es: 'Ninguna fuente midió 22.5 dólares, y quien lo busque no lo encontrará. Además, sin la cifra de 2019 se pierde el aumento.',
                  en: 'No source measured 22.5 dollars, and anyone who looks for it won’t find it. Without the 2019 figure, the increase is lost too.',
                },
              },
              {
                id: 'best-known',
                text: {
                  es: 'Los dos pares, con la cifra de la fuente más conocida en el texto y las demás en un anexo.',
                  en: 'Both pairs, with the figure from the best-known source in the text and the rest in an appendix.',
                },
                correct: false,
                why: {
                  es: 'Las fuentes son creíbles y ser más conocida no vuelve correcta una cifra. Quien no abra el anexo creerá que no hay desacuerdo en el gasto.',
                  en: 'The sources are credible, and being better known doesn’t make a figure right. Anyone who skips the appendix will think there is no disagreement on spending.',
                },
              },
            ],
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Con el estudio entregado, la región quiso comparar dos propuestas, comprar los paneles o alquilarlos. Las dos parten del mismo análisis y ninguna debe influir en la otra. Emiliano bifurcó la sesión (`fork_session`) dos veces. Cada copia empieza con todo lo conversado, que un subagente nuevo no vería, y la original queda como estaba.[^sdk-sessions]',
            en: 'With the study delivered, the region wanted to compare two proposals, buying the panels or renting them. Both start from the same analysis, and neither should influence the other. Emiliano forked the session (`fork_session`) twice. Each copy starts with the whole conversation, which a new subagent wouldn’t see, and the original stays as it was.[^sdk-sessions]',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Del síntoma a lo primero que se cambia',
            en: 'From the symptom to the first thing to change',
          },
          columns: [
            { es: 'Síntoma', en: 'Symptom' },
            { es: 'Qué cambiar primero', en: 'What to change first' },
          ],
          rows: [
            [
              {
                es: 'Faltan temas enteros y cada subagente hizo bien lo suyo',
                en: 'Whole topics are missing and every subagent did its part well',
              },
              {
                es: 'Cómo el coordinador dividió el tema',
                en: 'How the coordinator split the topic',
              },
            ],
            [
              {
                es: 'Dos subagentes traen las mismas fuentes',
                en: 'Two subagents bring back the same sources',
              },
              {
                es: 'Los encargos: un subtema o un tipo de fuente para cada uno',
                en: 'The briefs: one subtopic or one type of source each',
              },
            ],
            [
              {
                es: 'Un tema se investigó y no está en el informe',
                en: 'A topic was researched and isn’t in the report',
              },
              {
                es: 'El encargo de quien escribe: lleva todos los hallazgos completos',
                en: 'The writer’s brief: it carries all the findings, complete',
              },
            ],
            [
              {
                es: 'Quien escribe agrega datos que buscó por su cuenta',
                en: 'The writer adds facts it looked up on its own',
              },
              {
                es: 'Sus herramientas: solo las de su papel',
                en: 'Its tools: only the ones its role needs',
              },
            ],
            [
              {
                es: '«No disponible», y el coordinador empieza de nuevo',
                en: '“Unavailable”, and the coordinator starts over',
              },
              {
                es: 'La respuesta al fallo: tipo, intento, resultados parciales y alternativas',
                en: 'The failure response: type, attempt, partial results and alternatives',
              },
            ],
            [
              {
                es: 'Los datos son correctos y nadie sabe de dónde salieron',
                en: 'The facts are right and nobody knows where they came from',
              },
              {
                es: 'La ficha de cada dato, que todos los agentes conservan',
                en: 'The record for each fact, which every agent keeps',
              },
            ],
          ],
        },
      ],
    },
  ],
  takeaways: [
    {
      es: 'Si faltan temas enteros y cada subagente hizo bien su encargo, el fallo está en cómo el coordinador dividió el tema.',
      en: 'If whole topics are missing and each subagent did its brief well, the fault is in how the coordinator split the topic.',
    },
    {
      es: 'La segunda vuelta busca solo lo que falta. Su encargo dice qué se sabe ya, porque el subagente no recuerda la primera.',
      en: 'The second round searches only for what is missing. Its brief says what is already known, because the subagent doesn’t remember the first one.',
    },
    {
      es: 'Los subagentes independientes se lanzan con varias llamadas en una sola respuesta. El que usa sus resultados va después, con los hallazgos completos en su encargo.',
      en: 'Independent subagents are launched with several calls in a single response. The one that uses their results goes afterward, with the complete findings in its brief.',
    },
    {
      es: 'Dé a cada agente las pocas herramientas de su papel. Una duda pequeña y muy frecuente merece una herramienta limitada, y lo que hay que investigar pasa por el coordinador.',
      en: 'Give each agent the few tools its role needs. A small, very frequent question deserves a constrained tool, and anything that needs research goes through the coordinator.',
    },
    {
      es: 'Un fallo trae su tipo, lo que se intentó, los resultados parciales y las alternativas. Una consulta que terminó sin coincidencias es una respuesta.',
      en: 'A failure comes with its type, what was attempted, the partial results and the alternatives. A query that finished with no matches is an answer.',
    },
    {
      es: 'Cada dato llega al informe con su fuente y su fecha. Cuando dos fuentes creíbles no coinciden, el informe da las dos cifras.',
      en: 'Every fact reaches the report with its source and its date. When two credible sources don’t match, the report gives both figures.',
    },
  ],
  terms: [
    {
      id: 'coordinator',
      term: { es: 'coordinador', en: 'coordinator' },
      definition: {
        es: 'Agente que recibe la pregunta completa, la reparte entre subagentes, une lo que devuelven y decide qué sigue. En inglés, coordinator.',
        en: 'The agent that gets the whole question, splits it among subagents, joins what they return and decides what comes next. In Spanish, coordinador.',
      },
    },
    {
      id: 'subagent',
      term: { es: 'subagente', en: 'subagent' },
      definition: {
        es: 'Agente que otro agente lanza para hacer una parte del trabajo. Trabaja en su propia conversación y devuelve el resultado a quien lo llamó.',
        en: 'An agent that another agent launches to do one part of the work. It works in its own conversation and returns the result to whoever called it.',
      },
    },
    {
      id: 'brief',
      term: { es: 'encargo', en: 'brief' },
      definition: {
        es: 'El texto que el coordinador escribe en la llamada que lanza a un subagente. El examen y la documentación lo llaman prompt del subagente (subagent’s prompt).',
        en: 'The text the coordinator writes in the call that launches a subagent. The exam and the documentation call it the subagent’s prompt.',
      },
    },
    {
      id: 'synthesis',
      term: { es: 'síntesis', en: 'synthesis' },
      definition: {
        es: 'Texto que une los hallazgos de varios subagentes en una sola respuesta. El coordinador la revisa para encontrar huecos.',
        en: 'The text that joins the findings of several subagents into one answer. The coordinator checks it for gaps.',
      },
    },
    {
      id: 'scoped-access',
      term: {
        es: 'acceso limitado a las herramientas',
        en: 'scoped tool access',
      },
      definition: {
        es: 'Dar a cada agente solo las herramientas que su papel necesita. En inglés, scoped tool access.',
        en: 'Giving each agent only the tools its role needs. In Spanish, acceso limitado a las herramientas.',
      },
    },
    {
      id: 'coverage-annotation',
      term: { es: 'nota de cobertura', en: 'coverage annotation' },
      definition: {
        es: 'Una línea del informe que dice en qué se apoya una parte y qué falta porque una fuente no estuvo disponible.',
        en: 'A line in the report that says what a part rests on and what is missing because a source was unavailable.',
      },
    },
    {
      id: 'claim-source-mapping',
      term: {
        es: 'ficha de afirmación y fuente',
        en: 'claim-source mapping',
      },
      definition: {
        es: 'Registro con campos que une una afirmación con su documento, el fragmento que la respalda, sus fechas y su método.',
        en: 'A record with fields that ties a claim to its document, the excerpt that supports it, its dates and its method.',
      },
    },
  ],
  practice: [
    {
      id: 'practice-cider-programs',
      type: 'single',
      objective: 'share-out-tools',
      prompt: {
        es: 'Sidra Valdoria prepara informes de mercado con cuatro programas que le envían solicitudes a Claude. El modelo admite todos los valores de `tool_choice`. Cada opción cuenta qué hace uno de los programas. ¿A cuál le conviene `any` en todas sus solicitudes?',
        en: 'Sidra Valdoria, a cider maker, prepares market reports with four programs that send requests to Claude. The model accepts every value of `tool_choice`. Each option tells what one of the programs does. Which one should use `any` in all its requests?',
      },
      hint: {
        es: '`any` exige una llamada y deja que Claude elija la herramienta. Busque el programa que necesita las dos cosas.',
        en: '`any` requires a call and lets Claude choose the tool. Look for the program that needs both.',
      },
      options: [
        {
          id: 'save-finding',
          text: {
            es: 'Guarda cada hallazgo con `save_price` o con `save_rule`, según el tema, y ahí termina.',
            en: 'It saves each finding with `save_price` or `save_rule`, depending on the topic, and stops there.',
          },
          correct: true,
          why: {
            es: 'Cada solicitud tiene que acabar en una llamada, y Claude elige cuál según el hallazgo. Una respuesta con solo texto dejaría el hallazgo sin guardar, y `any` no la admite.',
            en: 'Every request has to end in a call, and Claude chooses which one to make from the finding. An answer with only text would leave the finding unsaved, and `any` doesn’t allow one.',
          },
        },
        {
          id: 'date-first',
          text: {
            es: 'Lee la fecha de cada documento con `read_date` antes de usar cualquier otra herramienta.',
            en: 'It reads the date of each document with `read_date` before it uses any other tool.',
          },
          correct: false,
          why: {
            es: 'Con `any`, Claude podría empezar por otra herramienta. Este programa necesita `read_date` forzada en la primera solicitud y `auto` en las siguientes.',
            en: 'With `any`, Claude could start with another tool. This program needs `read_date` forced in the first request and `auto` in the ones after it.',
          },
        },
        {
          id: 'search-and-sum-up',
          text: {
            es: 'Busca en la web hasta tener tres fuentes y termina con un resumen de lo que encontró.',
            en: 'It searches the web until it has three sources, and ends with a summary of what it found.',
          },
          correct: false,
          why: {
            es: 'El resumen es una respuesta con solo texto, y `any` no la admite. Claude tendría que seguir llamando a herramientas con las tres fuentes ya encontradas. Aquí conviene `auto`.',
            en: 'The summary is an answer with only text, and `any` doesn’t allow one. Claude would have to go on calling tools with all three sources already found. Here `auto` fits.',
          },
        },
        {
          id: 'check-when-in-doubt',
          text: {
            es: 'Redacta un capítulo y comprueba con `check_price` solo las cifras que le dejan dudas.',
            en: 'It writes a chapter and uses `check_price` only for the figures it has doubts about.',
          },
          correct: false,
          why: {
            es: 'Muchas veces no hay dudas, y `any` exigiría una llamada de todos modos. Con `auto`, Claude comprueba cuando hace falta y escribe el resto.',
            en: 'Often there are no doubts, and `any` would require a call anyway. With `auto`, Claude checks when it needs to and writes the rest.',
          },
        },
      ],
    },
    {
      id: 'practice-hot-springs',
      type: 'single',
      objective: 'brief-and-launch',
      prompt: {
        es: 'Termas del Roble pidió un estudio sobre abrir en invierno, y el informe no dice nada de la temperatura del agua. Según el registro, el coordinador encargó ese tema y un subagente devolvió siete hallazgos con su fuente. El encargo del redactor dice: «Ya está todo investigado. Escriba sobre los cinco temas», y debajo trae los hallazgos de cuatro. ¿Qué hay que corregir primero?',
        en: 'Termas del Roble, a hot springs resort, asked for a study on opening in winter, and the report says nothing about the water temperature. According to the log, the coordinator assigned that topic and a subagent returned seven findings with their sources. The writer’s brief says, “Everything has been researched. Write about the five topics,” and below that it has the findings for four. What should be fixed first?',
      },
      hint: {
        es: 'Siga la temperatura del agua por el registro y busque dónde aparece por última vez.',
        en: 'Follow the water temperature through the log and look for the last place it appears.',
      },
      options: [
        {
          id: 'writer-brief',
          text: {
            es: 'El encargo del redactor, para que lleve completos los hallazgos de los cinco temas.',
            en: 'The writer’s brief, so that it carries the complete findings for all five topics.',
          },
          correct: true,
          why: {
            es: 'El redactor solo sabe lo que dice su encargo, y los siete hallazgos no estaban ahí. Ya existen y tienen fuente, así que basta con agregarlos y pedir otra vez el informe.',
            en: 'The writer knows only what its brief says, and the seven findings weren’t there. They already exist and have sources, so adding them and asking for the report again is enough.',
          },
        },
        {
          id: 'split-again',
          text: {
            es: 'El reparto del coordinador, para que la temperatura del agua sea un tema separado.',
            en: 'The coordinator’s split, so that the water temperature becomes a separate topic.',
          },
          correct: false,
          why: {
            es: 'El tema ya tenía su encargo, y alguien lo investigó. El reparto es la causa cuando un tema no aparece en ningún encargo.',
            en: 'The topic already had its own brief, and somebody researched it. The split is the cause when a topic isn’t in any brief.',
          },
        },
        {
          id: 'search-more',
          text: {
            es: 'El encargo del subagente que busca, para que traiga más fuentes sobre la temperatura.',
            en: 'The searching subagent’s brief, so that it brings more sources on the temperature.',
          },
          correct: false,
          why: {
            es: 'Los siete hallazgos no llegaron al redactor, y diez tampoco llegarían por el mismo camino.',
            en: 'The seven findings didn’t reach the writer, and ten wouldn’t reach it by the same route either.',
          },
        },
        {
          id: 'firmer-order',
          text: {
            es: 'Las instrucciones del redactor, para que no entregue nunca un informe sin los cinco temas.',
            en: 'The writer’s instructions, so that it never delivers a report without all five topics.',
          },
          correct: false,
          why: {
            es: 'Con esa orden y sin los hallazgos, el redactor podría llenar el capítulo con datos inventados. Una orden más firme no reemplaza un dato que falta.',
            en: 'With that order and without the findings, the writer could fill the chapter with made-up facts. A firmer order doesn’t replace a missing fact.',
          },
        },
      ],
    },
    {
      id: 'practice-balloon-winds',
      type: 'single',
      objective: 'decide-after-failure',
      prompt: {
        es: 'Globos Lucerna quiere saber cuántos días de viento fuerte hubo cada mes del año. El servicio del instituto del tiempo entregó los datos de enero a agosto y después dejó de responder, también en los reintentos. El subagente llenó los otros cuatro meses con datos de un foro de pilotos y devolvió `status: ok`. El informe citó al instituto en los doce meses. ¿Qué debió devolver el subagente?',
        en: 'Globos Lucerna, a balloon flight company, wants to know how many days of strong wind there were in each month of the year. The weather institute’s service gave the data for January to August and then stopped responding, on the retries too. The subagent filled in the other four months with data from a pilots’ forum and returned `status: ok`. The report cited the institute for all twelve months. What should the subagent have returned?',
      },
      hint: {
        es: 'Busque qué decisión tomó el subagente sin que el coordinador se enterara.',
        en: 'Look for the decision the subagent made without the coordinator finding out.',
      },
      options: [
        {
          id: 'failure-with-context',
          text: {
            es: 'Un fallo con los ocho meses del instituto, lo que intentó y el foro como alternativa.',
            en: 'A failure with the institute’s eight months, what it tried and the forum as an alternative.',
          },
          correct: true,
          why: {
            es: 'Cambiar de fuente es una decisión del coordinador, y para tomarla tiene que saber que hubo un fallo. Puede aceptar el foro y decirlo en el informe, volver al instituto más tarde o dejar anotado el hueco.',
            en: 'Switching sources is the coordinator’s decision, and to make it, it has to know that there was a failure. It can accept the forum and say so in the report, go back to the institute later or note the gap.',
          },
        },
        {
          id: 'more-tries',
          text: {
            es: 'Los doce meses con `status: ok`, después de más reintentos y con un foro mejor elegido.',
            en: 'The twelve months with `status: ok`, after more retries and with a better forum.',
          },
          correct: false,
          why: {
            es: 'El coordinador seguiría creyendo que todo salió del instituto. Un foro mejor no avisa que la fuente cambió.',
            en: 'The coordinator would still think that everything came from the institute. A better forum doesn’t tell anyone that the source changed.',
          },
        },
        {
          id: 'eight-months-ok',
          text: {
            es: 'Los ocho meses del instituto con `status: ok`, y ningún comentario sobre los otros cuatro.',
            en: 'The institute’s eight months with `status: ok`, and no comment about the other four.',
          },
          correct: false,
          why: {
            es: 'Los ocho datos son buenos, pero ese `ok` dice que la consulta terminó. Nadie sabría por qué faltan cuatro meses ni qué más se puede intentar.',
            en: 'The eight figures are good, but that `ok` says the query finished. Nobody would know why four months are missing or what else can be tried.',
          },
        },
        {
          id: 'generic-error',
          text: {
            es: 'Un fallo que diga «servicio no disponible», para no mezclar fuentes de distinta calidad.',
            en: 'A failure that says “service unavailable”, so as not to mix sources of different quality.',
          },
          correct: false,
          why: {
            es: 'Avisa del fallo y esconde los ocho meses que ya estaban bien. El coordinador tendría que pedir los doce otra vez.',
            en: 'It reports the failure and hides the eight months that were already fine. The coordinator would have to ask for all twelve again.',
          },
        },
      ],
    },
    {
      id: 'practice-perfume-page-40',
      type: 'single',
      objective: 'keep-both-sources',
      prompt: {
        es: 'Para Perfumes Alhelí, un subagente analiza un informe de 60 páginas. El resumen dice que un ingrediente le molesta al 18% de los compradores, y la tabla de la página 40 dice 21%. El informe no explica la diferencia. ¿Qué debe entregar el subagente?',
        en: 'For Perfumes Alhelí, a subagent analyzes a 60-page report. The summary says that one ingredient bothers 18% of buyers, and the table on page 40 says 21%. The report doesn’t explain the difference. What should the subagent hand over?',
      },
      hint: {
        es: 'Separe dos tareas, leer el documento y decidir qué cifra usa el estudio. ¿Quién hace cada una?',
        en: 'Separate two tasks, reading the document and deciding which figure the study uses. Who does each one?',
      },
      options: [
        {
          id: 'both-flagged',
          text: {
            es: 'El análisis completo, con las dos cifras, la página de cada una y el aviso de que no coinciden.',
            en: 'The complete analysis, with both figures, the page for each and a note that they don’t match.',
          },
          correct: true,
          why: {
            es: 'El subagente lee y anota, y el coordinador decide cómo tratar el desacuerdo antes de la síntesis. Con las dos páginas a mano, puede preguntar a los autores o mostrar ambas cifras.',
            en: 'The subagent reads and takes notes, and the coordinator decides how to handle the disagreement before the synthesis. With both pages at hand, it can ask the authors or show both figures.',
          },
        },
        {
          id: 'table-wins',
          text: {
            es: 'El análisis completo, con el 21% y la página 40 como fuente, porque una tabla suele ser más precisa.',
            en: 'The complete analysis, with 21% and page 40 as the source, because a table is usually more precise.',
          },
          correct: false,
          why: {
            es: 'Puede que la tabla tenga razón, pero el coordinador no sabría que existe otra cifra. Quien lea el resumen original creerá que el estudio copió mal.',
            en: 'The table may be right, but the coordinator wouldn’t know that another figure exists. Anyone who reads the original summary will think the study copied it wrong.',
          },
        },
        {
          id: 'drop-it',
          text: {
            es: 'El análisis sin ese dato, porque una fuente que se contradice no sirve para el estudio.',
            en: 'The analysis without that fact, because a source that contradicts itself is no use to the study.',
          },
          correct: false,
          why: {
            es: 'El estudio perdería el dato y también el aviso. Nadie sabría que hay una molestia que afecta a cerca de uno de cada cinco compradores.',
            en: 'The study would lose the fact and the warning too. Nobody would know that something bothers about one buyer in five.',
          },
        },
        {
          id: 'stop-and-ask',
          text: {
            es: 'Una pregunta al coordinador sobre cuál usar, antes de leer las 20 páginas que faltan.',
            en: 'A question to the coordinator about which one to use, before reading the 20 pages left.',
          },
          correct: false,
          why: {
            es: 'Para leer el resto no hace falta esa decisión. Si termina y entrega todo anotado, el coordinador decide con el análisis entero delante.',
            en: 'That decision isn’t needed to read the rest. If it finishes and hands everything over with notes, the coordinator decides with the whole analysis in view.',
          },
        },
      ],
    },
    {
      id: 'practice-lake-camp',
      type: 'single',
      objective: 'split-and-review',
      prompt: {
        es: 'Campamentos Trigal estudia si abrir un campamento junto a un lago. Pidió tres fuentes por tema y admite hasta cuatro vueltas. Después de la primera, seis de los ocho temas están completos. Seguridad en el agua tiene una sola fuente. La consulta sobre transporte falló, y el subagente propuso otra vía, el horario en PDF de la empresa de buses. ¿Cuál es el mejor paso siguiente?',
        en: 'Campamentos Trigal is studying whether to open a camp by a lake. It asked for three sources per topic and allows up to four rounds. After the first, six of the eight topics are complete. Water safety has a single source. The query on transportation failed, and the subagent suggested another route, the bus company’s PDF timetable. What is the best next step?',
      },
      hint: {
        es: 'Cuente las vueltas que quedan y los temas que ya están completos.',
        en: 'Count the rounds that are left and the topics that are already complete.',
      },
      options: [
        {
          id: 'two-targeted',
          text: {
            es: 'Dos encargos, uno por tema, con lo que ya se sabe y dónde buscar. Después, otra síntesis.',
            en: 'Two briefs, one per topic, with what is already known and where to look. Then another synthesis.',
          },
          correct: true,
          why: {
            es: 'Solo dos temas tienen huecos, y quedan tres vueltas para llenarlos. El encargo de transporte nombra el PDF, y el de seguridad dice qué fuente ya está, para que no vuelva repetida.',
            en: 'Only two topics have gaps, and there are three rounds left to fill them. The transportation brief names the PDF, and the safety one says which source is already in, so it doesn’t come back again.',
          },
        },
        {
          id: 'all-again',
          text: {
            es: 'Los mismos ocho encargos, para que todos los temas tengan la misma fecha. Después, otra síntesis.',
            en: 'The same eight briefs, so that every topic has the same date. Then another synthesis.',
          },
          correct: false,
          why: {
            es: 'Pagaría otra vez por seis temas que ya están completos. Y con los mismos encargos, transporte volvería a la consulta que falló.',
            en: 'It would pay again for six topics that are already complete. And with the same briefs, transportation would go back to the query that failed.',
          },
        },
        {
          id: 'deliver-now',
          text: {
            es: 'La redacción del informe, con una nota de cobertura en seguridad y otra en transporte.',
            en: 'The writing of the report, with one coverage annotation on safety and another on transportation.',
          },
          correct: false,
          why: {
            es: 'Quedan tres vueltas y hay un PDF que nadie ha abierto. La nota de cobertura explica lo que sigue faltando después de intentarlo.',
            en: 'There are three rounds left and a PDF that nobody has opened. A coverage annotation explains what is still missing after trying.',
          },
        },
        {
          id: 'talk-directly',
          text: {
            es: 'Un mensaje entre esos dos subagentes, para que se repartan lo que falta sin otra vuelta.',
            en: 'A message between those two subagents, so that they share out what is missing without another round.',
          },
          correct: false,
          why: {
            es: 'Cada uno conoce solo su tema, y el coordinador es quien ve todos los huecos. En un diseño en estrella, los subagentes no se escriben entre ellos.',
            en: 'Each one knows only its own topic, and the coordinator is the one that sees all the gaps. In a hub-and-spoke design, subagents don’t write to each other.',
          },
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'quiz-kayak-insurance',
      type: 'single',
      objective: 'split-and-review',
      prompt: {
        es: 'En Kayaks Pampa, cuatro informes sobre alquiler de kayaks salieron sin información útil sobre los seguros. Cada opción cuenta lo que muestra el registro de uno de ellos. ¿En cuál hay que corregir primero cómo el coordinador dividió el tema?',
        en: 'At Kayaks Pampa, four reports on renting out kayaks came out with no useful information on insurance. Each option tells what the log of one of them shows. In which one should you first fix how the coordinator split the topic?',
      },
      options: [
        {
          id: 'in-no-brief',
          text: {
            es: 'Ningún encargo nombra los seguros. Los tres subagentes entregaron todo lo que se les pidió.',
            en: 'No brief mentions insurance. The three subagents handed over everything they were asked for.',
          },
          correct: true,
          why: {
            es: 'El tema se perdió antes de que alguien buscara. Los subagentes cumplieron, así que repetir sus búsquedas dejaría el mismo hueco. El coordinador tiene que comparar su lista de temas con la pregunta.',
            en: 'The topic was lost before anybody searched. The subagents did their job, so repeating their searches would leave the same gap. The coordinator has to compare its list of topics with the question.',
          },
        },
        {
          id: 'source-down',
          text: {
            es: 'Un encargo pide los seguros. El servicio de datos de aseguradoras no contestó en tres intentos.',
            en: 'One brief asks for insurance. The insurers’ data service didn’t answer in three tries.',
          },
          correct: false,
          why: {
            es: 'El tema estaba repartido y falló la fuente. Primero hay que ver si el subagente informó bien el fallo y qué otra vía propuso.',
            en: 'The topic had been handed out and the source failed. The first thing to check is whether the subagent reported the failure well and which other route it suggested.',
          },
        },
        {
          id: 'not-passed-on',
          text: {
            es: 'Un encargo pide los seguros. Sus seis hallazgos volvieron y no están en el encargo del redactor.',
            en: 'One brief asks for insurance. Its six findings came back and aren’t in the writer’s brief.',
          },
          correct: false,
          why: {
            es: 'La división estuvo bien y la búsqueda también. Se corrige el encargo del redactor, que tiene que llevar todos los hallazgos.',
            en: 'The split was fine, and so was the search. What needs fixing is the writer’s brief, which has to carry all the findings.',
          },
        },
        {
          id: 'squeezed',
          text: {
            es: 'Un encargo pide los seguros. El redactor recibió seis hallazgos y los dejó en una frase sin fuente.',
            en: 'One brief asks for insurance. The writer got six findings and cut them to one sentence with no source.',
          },
          correct: false,
          why: {
            es: 'La información llegó hasta el redactor y se perdió al resumir. Su encargo tiene que pedir que cada afirmación conserve su fuente.',
            en: 'The information got as far as the writer and was lost in the summary. Its brief has to ask for every claim to keep its source.',
          },
        },
      ],
    },
    {
      id: 'quiz-planetarium-families',
      type: 'single',
      objective: 'split-and-review',
      prompt: {
        es: 'El Planetario Órbita Sur recibió un informe de 20 páginas sobre la luz de la ciudad. El coordinador conserva los 32 hallazgos con su fuente. La directora pide ahora una versión de dos páginas para familias, con los mismos datos. Hay cinco subagentes: tres buscan, uno lee documentos y otro redacta. ¿Qué debe hacer el coordinador?',
        en: 'The Órbita Sur planetarium received a 20-page report on city light. The coordinator still has the 32 findings with their sources. The director now asks for a two-page version for families, with the same facts. There are five subagents: three search, one reads documents and one writes. What should the coordinator do?',
      },
      options: [
        {
          id: 'writer-with-findings',
          text: {
            es: 'Llamar al redactor, con los hallazgos, el público y la extensión en su encargo.',
            en: 'Call the writer, with the findings, the audience and the length in its brief.',
          },
          correct: true,
          why: {
            es: 'Los datos ya están y solo cambia el texto, así que basta con un subagente. Los hallazgos van en el encargo porque el redactor no recuerda el informe que escribió.',
            en: 'The facts are already there and only the text changes, so one subagent is enough. The findings go in the brief because the writer doesn’t remember the report it wrote.',
          },
        },
        {
          id: 'writer-from-memory',
          text: {
            es: 'Llamar al redactor, con este encargo: «Resuma para familias el informe que escribió».',
            en: 'Call the writer, with this brief: “Summarize the report you wrote, for families.”',
          },
          correct: false,
          why: {
            es: 'Es el subagente indicado, pero le falta el material. Una llamada nueva empieza sin recuerdos de la anterior, y el redactor no tiene ningún informe que resumir.',
            en: 'It is the right subagent, but it has no material. A new call starts with no memory of the one before, and the writer has no report to summarize.',
          },
        },
        {
          id: 'whole-team',
          text: {
            es: 'Llamar a los cinco en el orden de siempre, con el público nuevo en cada encargo.',
            en: 'Call all five in the usual order, with the new audience in each brief.',
          },
          correct: false,
          why: {
            es: 'Cuatro de ellos volverían a buscar lo que ya se encontró. A quién llamar depende de la pregunta, y esta solo pide redactar.',
            en: 'Four of them would search again for what has already been found. Whom to call depends on the question, and this one only asks for writing.',
          },
        },
        {
          id: 'search-families',
          text: {
            es: 'Llamar a los tres que buscan, para hallar datos sobre familias, y después al redactor.',
            en: 'Call the three that search, to find facts about families, and then the writer.',
          },
          correct: false,
          why: {
            es: 'La directora pidió los mismos datos para otros lectores. Con hallazgos nuevos, las dos versiones dirían cosas distintas.',
            en: 'The director asked for the same facts for other readers. With new findings, the two versions would say different things.',
          },
        },
      ],
    },
    {
      id: 'quiz-toy-wood',
      type: 'single',
      objective: 'brief-and-launch',
      prompt: {
        es: 'Juguetes Tarambana busca proveedores de madera. En una misma respuesta, el coordinador lanza a `supplier-finder`, que arma una lista de diez, y a `price-checker`, con este encargo: «Averigüe los precios de los diez proveedores encontrados». El segundo contesta que no tiene ninguna lista. ¿Qué cambio lo corrige?',
        en: 'Juguetes Tarambana, a toy maker, is looking for wood suppliers. In a single response, the coordinator launches `supplier-finder`, which puts together a list of ten, and `price-checker`, with this brief: “Find out the prices of the ten suppliers found.” The second one answers that it has no list. Which change fixes it?',
      },
      options: [
        {
          id: 'next-response',
          text: {
            es: 'Lanzar a `price-checker` en una respuesta posterior, con los diez nombres en su encargo.',
            en: 'Launch `price-checker` in a later response, with the ten names in its brief.',
          },
          correct: true,
          why: {
            es: 'Los precios dependen de la lista, y la lista vuelve primero al coordinador. Las llamadas en una sola respuesta sirven para trabajos que no se necesitan entre sí.',
            en: 'The prices depend on the list, and the list goes back to the coordinator first. Calls in a single response are for jobs that don’t need each other.',
          },
        },
        {
          id: 'tell-to-wait',
          text: {
            es: 'Pedirle a `price-checker` en su encargo que espere hasta que `supplier-finder` haya terminado.',
            en: 'Ask `price-checker` in its brief to wait until `supplier-finder` has finished.',
          },
          correct: false,
          why: {
            es: 'Desde su conversación no ve cuándo termina el otro ni qué encontró. Aunque esperara, la lista le llegaría al coordinador.',
            en: 'From its own conversation it can’t see when the other one finishes or what it found. Even if it waited, the list would go to the coordinator.',
          },
        },
        {
          id: 'own-list',
          text: {
            es: 'Pedirle a `price-checker` que elija diez proveedores por su cuenta y averigüe sus precios.',
            en: 'Ask `price-checker` to choose ten suppliers on its own and find out their prices.',
          },
          correct: false,
          why: {
            es: 'Habría dos listas hechas por separado. Los precios de una podrían ser de proveedores que no están en la otra.',
            en: 'There would be two lists made separately. The prices on one could belong to suppliers that aren’t on the other.',
          },
        },
        {
          id: 'firmer-brief',
          text: {
            es: 'Repetir las dos llamadas juntas, con la orden de usar la lista que hizo `supplier-finder`.',
            en: 'Repeat the two calls together, with the order to use the list that `supplier-finder` made.',
          },
          correct: false,
          why: {
            es: 'La orden no hace llegar la lista. Las dos llamadas vuelven a salir a la vez, cuando todavía no hay ningún nombre.',
            en: 'The order doesn’t deliver the list. Both calls go out at the same time again, when there isn’t a single name yet.',
          },
        },
      ],
    },
    {
      id: 'quiz-paper-mill',
      type: 'single',
      objective: 'brief-and-launch',
      prompt: {
        es: 'En una sesión de dos horas, un agente de Papelera Umbral analizó 60 documentos sobre su fábrica. La gerente quiere dos propuestas opuestas, renovar la máquina actual o pasar a papel reciclado. Cada una debe partir del análisis completo, y ninguna debe influir en la otra. ¿Qué diseño conviene?',
        en: 'In a two-hour session, an agent at Papelera Umbral, a paper mill, analyzed 60 documents about its plant. The manager wants two opposing proposals, upgrading the current machine or switching to recycled paper. Each one must start from the complete analysis, and neither may influence the other. Which design fits?',
      },
      options: [
        {
          id: 'fork-twice',
          text: {
            es: 'Bifurcar dos veces la sesión del análisis y escribir una propuesta en cada copia.',
            en: 'Fork the analysis session twice and write one proposal in each copy.',
          },
          correct: true,
          why: {
            es: 'Cada copia empieza con toda la conversación del análisis y sigue sola. La segunda propuesta se escribe sin haber visto la primera, y la sesión original queda para otra idea.',
            en: 'Each copy starts with the whole conversation of the analysis and goes on alone. The second proposal is written without having seen the first, and the original session stays available for another idea.',
          },
        },
        {
          id: 'same-session',
          text: {
            es: 'Pedir las dos propuestas en la sesión del análisis, primero una y después la otra.',
            en: 'Ask for both proposals in the analysis session, first one and then the other.',
          },
          correct: false,
          why: {
            es: 'Las dos partirían del análisis completo, pero la segunda se escribiría con la primera a la vista. Es la influencia que la gerente quiere evitar.',
            en: 'Both would start from the complete analysis, but the second would be written with the first one in view. That is the influence the manager wants to avoid.',
          },
        },
        {
          id: 'new-with-summary',
          text: {
            es: 'Abrir dos sesiones nuevas y empezar cada una con un resumen de una página del análisis.',
            en: 'Open two new sessions and start each one with a one-page summary of the analysis.',
          },
          correct: false,
          why: {
            es: 'Están separadas, pero una página no lleva el detalle de 60 documentos. Un resumen así conviene cuando el análisis quedó desactualizado.',
            en: 'They are separate, but one page doesn’t carry the detail of 60 documents. A summary like that fits when the analysis has gone stale.',
          },
        },
        {
          id: 'two-subagents',
          text: {
            es: 'Lanzar dos subagentes, cada uno con este encargo: «Escriba su propuesta según el análisis».',
            en: 'Launch two subagents, each with this brief: “Write your proposal based on the analysis.”',
          },
          correct: false,
          why: {
            es: 'Un subagente empieza sin la conversación, y ese encargo nombra un análisis que no trae. Cada uno escribiría sin conocer los 60 documentos.',
            en: 'A subagent starts without the conversation, and that brief names an analysis it doesn’t include. Each one would write without knowing the 60 documents.',
          },
        },
      ],
    },
    {
      id: 'quiz-tram-coordinator',
      type: 'single',
      objective: 'share-out-tools',
      prompt: {
        es: 'En Tranvías Cobalto, el coordinador tiene `Task` y otras 16 herramientas, entre ellas todas las de sus tres subagentes. Su prompt ya le ordena encargarles las búsquedas. Aun así, en 9 de los últimos 20 estudios buscó él mismo, leyó decenas de páginas y olvidó partes de la pregunta. ¿Qué cambio lo corrige mejor?',
        en: 'At Tranvías Cobalto, a tram manufacturer, the coordinator has `Task` and 16 other tools, including all those of its three subagents. Its prompt already orders it to brief them for searches. Even so, in 9 of the last 20 studies it searched by itself, read dozens of pages and forgot parts of the question. Which change fixes it best?',
      },
      options: [
        {
          id: 'remove-tools',
          text: {
            es: 'Dejarle `Task` y las pocas que usa para revisar el informe, sin las de los subagentes.',
            en: 'Leave it `Task` and the few it uses to check the report, without the subagents’ tools.',
          },
          correct: true,
          why: {
            es: 'Sin herramientas para buscar, la única manera de conseguir un dato es encargarlo. Las páginas se quedan en la conversación de cada subagente, y el coordinador recibe hallazgos.',
            en: 'With no tools for searching, the only way to get a fact is to ask a subagent for it. The pages stay in each subagent’s conversation, and the coordinator receives findings.',
          },
        },
        {
          id: 'repeat-rule',
          text: {
            es: 'Repetirle la orden de delegar al principio y al final del prompt, con dos ejemplos resueltos.',
            en: 'Repeat the order to delegate at the beginning and the end of the prompt, with two worked examples.',
          },
          correct: false,
          why: {
            es: 'La orden ya estaba, y no se cumplió en 9 de 20 estudios. Más texto puede mejorar esa cifra, pero el coordinador seguiría pudiendo buscar.',
            en: 'The order was already there, and it wasn’t followed in 9 of 20 studies. More text may improve that number, but the coordinator would still be able to search.',
          },
        },
        {
          id: 'bigger-window',
          text: {
            es: 'Cambiarlo a un modelo con una ventana de contexto mayor, donde quepan todas las páginas.',
            en: 'Move it to a model with a larger context window, where all the pages fit.',
          },
          correct: false,
          why: {
            es: 'Las páginas cabrían, y la pregunta seguiría perdida entre ellas. El coordinador continuaría haciendo el trabajo de otros.',
            en: 'The pages would fit, and the question would still be lost among them. The coordinator would go on doing the others’ work.',
          },
        },
        {
          id: 'search-cap',
          text: {
            es: 'Permitirle hasta diez búsquedas propias por estudio y pedirle que delegue las que falten.',
            en: 'Allow it up to ten searches of its own per study and ask it to delegate the rest.',
          },
          correct: false,
          why: {
            es: 'Con diez búsquedas ya puede llenar su conversación de páginas. Además, lo que se delega dependería de cuándo llega al límite y no del tema.',
            en: 'Ten searches can already fill its conversation with pages. What gets delegated would also depend on when it reaches the limit and not on the topic.',
          },
        },
      ],
    },
    {
      id: 'quiz-seed-bank',
      type: 'single',
      objective: 'decide-after-failure',
      prompt: {
        es: 'En Espiga Clara, un subagente consulta catálogos de semillas con `open_catalog`, que solo acepta las direcciones de seis bancos. Ayer le pidieron un banco que no está en la lista. El código rechazó la dirección y devolvió una lista vacía con `status: ok`. El informe dice que ese banco no tiene la variedad. ¿Qué hay que cambiar primero para que no se repita?',
        en: 'At Espiga Clara, a subagent looks up seed catalogs with `open_catalog`, which accepts only the addresses of six seed banks. Yesterday it was asked for a bank that isn’t on the list. The code rejected the address and returned an empty list with `status: ok`. The report says that bank doesn’t have the variety. What should change first so that it doesn’t happen again?',
      },
      options: [
        {
          id: 'report-rejection',
          text: {
            es: 'La respuesta de `open_catalog`, para que diga que rechazó la dirección y cuáles acepta.',
            en: 'The response of `open_catalog`, so that it says it rejected the address and which ones it accepts.',
          },
          correct: true,
          why: {
            es: 'La consulta nunca se hizo, y la herramienta contestó como si hubiera terminado sin coincidencias. Con un error claro, el subagente avisa y el coordinador decide si busca en otro lado o anota el hueco.',
            en: 'The query was never made, and the tool answered as if it had finished with no matches. With a clear error, the subagent reports it and the coordinator decides whether to look elsewhere or note the gap.',
          },
        },
        {
          id: 'open-to-all',
          text: {
            es: 'El límite de `open_catalog`, para que abra la dirección de cualquier sitio de semillas.',
            en: 'The limit in `open_catalog`, so that it opens the address of any seed site.',
          },
          correct: false,
          why: {
            es: 'Se perdería el control sobre las fuentes, que es la razón de la herramienta. Y cualquier otro fallo seguiría llegando como una lista vacía.',
            en: 'Control over the sources would be lost, and that is the reason for the tool. Any other failure would still arrive as an empty list.',
          },
        },
        {
          id: 'retry-empty',
          text: {
            es: 'El encargo del subagente, para que repita tres veces cada consulta que vuelva vacía.',
            en: 'The subagent’s brief, so that it repeats three times every query that comes back empty.',
          },
          correct: false,
          why: {
            es: 'El código rechazaría la dirección las tres veces. Y cuando un banco de verdad no tiene la variedad, la lista vacía es la respuesta.',
            en: 'The code would reject the address all three times. And when a bank really doesn’t have the variety, the empty list is the answer.',
          },
        },
        {
          id: 'add-bank',
          text: {
            es: 'La lista de `open_catalog`, para que incluya también el banco que le pidieron ayer.',
            en: 'The list in `open_catalog`, so that it also includes the bank it was asked for yesterday.',
          },
          correct: false,
          why: {
            es: 'Resuelve ese banco y ninguno más. La próxima dirección rechazada volverá a salir en un informe como una variedad que no existe.',
            en: 'It solves that bank and no other. The next rejected address will show up in a report again as a variety that doesn’t exist.',
          },
        },
      ],
    },
    {
      id: 'quiz-umbrella-factory',
      type: 'single',
      objective: 'decide-after-failure',
      prompt: {
        es: 'Paraguas Nimbo decide mañana si abre una fábrica. El informe de sus agentes tiene cuatro partes. Dos están bien respaldadas. En la tercera, dos fuentes creíbles dan cifras distintas. A la cuarta le falta la mitad, porque un registro no contestó. Ya no hay tiempo para otra vuelta. ¿Cómo conviene entregarlo?',
        en: 'Paraguas Nimbo, an umbrella maker, decides tomorrow whether to open a factory. Its agents’ report has four parts. Two are well supported. In the third, two credible sources give different figures. The fourth is missing half, because a registry didn’t answer. There is no time left for another round. How should it be delivered?',
      },
      options: [
        {
          id: 'status-per-part',
          text: {
            es: 'Con las cuatro partes, y en cada una qué es firme, qué se discute y qué fuente faltó.',
            en: 'With all four parts, and in each one what is solid, what is contested and which source was missing.',
          },
          correct: true,
          why: {
            es: 'Quien decide ve en cada parte cuánto puede confiar, al lado del dato. Un conflicto entre fuentes y un hueco piden cosas distintas, y por eso el informe los nombra por separado.',
            en: 'Whoever decides can see in each part how far to trust it, right next to the fact. A conflict between sources and a gap call for different things, and that is why the report names them separately.',
          },
        },
        {
          id: 'general-note',
          text: {
            es: 'Con las cuatro partes, y al final una nota que avise que algunos datos pueden estar incompletos.',
            en: 'With all four parts, and a note at the end warning that some of the data may be incomplete.',
          },
          correct: false,
          why: {
            es: 'La nota no dice qué datos ni por qué. Quien la lea dudará también de las dos partes que están bien.',
            en: 'The note doesn’t say which data or why. Whoever reads it will also doubt the two parts that are fine.',
          },
        },
        {
          id: 'only-solid',
          text: {
            es: 'Con las dos partes bien respaldadas, y sin las otras dos para no confundir a quien decide.',
            en: 'With the two well-supported parts, and without the other two so as not to confuse whoever decides.',
          },
          correct: false,
          why: {
            es: 'Nadie sabría que falta la mitad del tema. La fábrica se decidiría sin ver que hay dos cifras en discusión.',
            en: 'Nobody would know that half the topic is missing. The factory would be decided without seeing that two figures are in dispute.',
          },
        },
        {
          id: 'overall-score',
          text: {
            es: 'Con las cuatro partes, y en la primera página una confianza general del 75% para todo el informe.',
            en: 'With all four parts, and on the first page an overall confidence of 75% for the whole report.',
          },
          correct: false,
          why: {
            es: 'Un solo número esconde que dos partes son firmes y otra está a medias. Tampoco dice qué averiguar antes de decidir.',
            en: 'A single number hides that two parts are solid and another is half done. It doesn’t say what to find out before deciding, either.',
          },
        },
      ],
    },
    {
      id: 'quiz-glass-jars',
      type: 'single',
      objective: 'keep-both-sources',
      prompt: {
        es: 'En un informe para Vidrios Malva se lee: «La venta de frascos subió 8% y el precio del vidrio bajó 3%», con una sola fuente. Esa fuente habla del precio y no dice nada de la venta. Los dos hallazgos llegaron al redactor con su propia fuente, y él los unió en una frase. ¿Qué cambio lo evita?',
        en: 'A report for Vidrios Malva, a glassmaker, says, “Jar sales rose 8% and the price of glass fell 3%,” with a single source. That source covers the price and says nothing about sales. Both findings reached the writer with their own source, and it joined them in one sentence. Which change prevents this?',
      },
      options: [
        {
          id: 'source-per-claim',
          text: {
            es: 'Pedirle al redactor que cada afirmación conserve su fuente, aunque comparta la frase con otra.',
            en: 'Ask the writer to keep each claim’s own source, even when it shares a sentence with another.',
          },
          correct: true,
          why: {
            es: 'La fuente se perdió al unir, así que la regla va en el encargo de quien une. La frase puede quedar igual, con una fuente después de cada mitad.',
            en: 'The source was lost in the joining, so the rule goes in the brief of the one that joins. The sentence can stay the same, with a source after each half.',
          },
        },
        {
          id: 'list-at-end',
          text: {
            es: 'Pedirle al redactor que ponga al final de cada capítulo la lista de todas las fuentes que usó.',
            en: 'Ask the writer to put a list of all the sources it used at the end of each chapter.',
          },
          correct: false,
          why: {
            es: 'La fuente de la venta estaría en la lista, sin decir a qué frase corresponde. Quien quiera comprobar el 8% tendría que abrirlas todas.',
            en: 'The source for the sales would be on the list, without saying which sentence it belongs to. Anyone who wanted to check the 8% would have to open them all.',
          },
        },
        {
          id: 'two-per-finding',
          text: {
            es: 'Pedirles a los que buscan que traigan dos fuentes por hallazgo, por si después se pierde una.',
            en: 'Ask the ones that search to bring two sources per finding, in case one gets lost afterward.',
          },
          correct: false,
          why: {
            es: 'Los hallazgos ya llegaron con su fuente, y el redactor la dejó fuera. Con cuatro fuentes podría pasar lo mismo.',
            en: 'The findings already arrived with their source, and the writer left it out. The same could happen with four sources.',
          },
        },
        {
          id: 'search-afterwards',
          text: {
            es: 'Pedirle a otro subagente que, con el informe listo, busque en la web una fuente para cada frase.',
            en: 'Ask another subagent to search the web for a source for each sentence once the report is done.',
          },
          correct: false,
          why: {
            es: 'Encontraría alguna página que diga algo parecido, que quizá no sea la que dio el 8%. La fuente verdadera ya estaba en el hallazgo.',
            en: 'It would find some page that says something similar, which may not be the one that gave the 8%. The true source was already in the finding.',
          },
        },
      ],
    },
  ],
  flashcards: [
    {
      id: 'card-whole-topics',
      front: {
        es: 'Faltan temas enteros y cada subagente hizo bien su encargo. ¿Qué se corrige?',
        en: 'Whole topics are missing and each subagent did its brief well. What do you fix?',
      },
      back: {
        es: 'Cómo el coordinador dividió el tema. Buscar más con los mismos encargos deja los mismos huecos.',
        en: 'How the coordinator split the topic. Searching more with the same briefs leaves the same gaps.',
      },
    },
    {
      id: 'card-second-brief',
      front: {
        es: '¿Qué agrega el encargo de una segunda vuelta?',
        en: 'What does a second-round brief add?',
      },
      back: {
        es: 'Lo que ya se sabe y lo que falta. El subagente no recuerda la llamada anterior.',
        en: 'What is already known and what is missing. The subagent doesn’t remember the previous call.',
      },
    },
    {
      id: 'card-parallel',
      front: {
        es: '¿Cómo se lanzan a la vez dos subagentes independientes?',
        en: 'How do you launch two independent subagents at the same time?',
      },
      back: {
        es: 'Con dos llamadas a Task en una sola respuesta del coordinador.',
        en: 'With two Task calls in a single response from the coordinator.',
      },
    },
    {
      id: 'card-writer-tools',
      front: {
        es: 'Quien redacta comprueba cifras decenas de veces por informe. ¿Qué herramienta le da?',
        en: 'The writer checks figures dozens of times per report. Which tool do you give it?',
      },
      back: {
        es: 'Una limitada que solo compara la cifra con su hallazgo. Lo que hay que investigar va al coordinador.',
        en: 'A constrained one that only compares the figure with its finding. Anything that needs research goes to the coordinator.',
      },
    },
    {
      id: 'card-tool-choice',
      front: {
        es: '¿Qué asegura cada tool_choice: auto, any y una herramienta forzada?',
        en: 'What does each tool_choice guarantee: auto, any and a forced tool?',
      },
      back: {
        es: 'Con auto, Claude puede contestar sin llamar. Con any llama a alguna herramienta. Con una forzada, llama a esa.',
        en: 'With auto, Claude may answer without a call. With any, it calls some tool. With a forced tool, it calls that one.',
      },
    },
    {
      id: 'card-four-facts',
      front: {
        es: '¿Qué cuatro datos lleva un fallo para que el coordinador pueda decidir?',
        en: 'Which four facts does a failure carry so that the coordinator can decide?',
      },
      back: {
        es: 'Tipo de fallo, lo que se intentó, resultados parciales y alternativas.',
        en: 'Type of failure, what was attempted, partial results and alternatives.',
      },
    },
    {
      id: 'card-year',
      front: {
        es: 'Dos cifras no coinciden. ¿Qué mira antes de llamarlo contradicción?',
        en: 'Two figures don’t match. What do you look at before calling it a contradiction?',
      },
      back: {
        es: 'La fecha de los datos y el método. Con años distintos, puede ser un cambio.',
        en: 'The date of the data and the method. With different years, it may be a change.',
      },
    },
    {
      id: 'card-fork',
      front: {
        es: '¿Cuándo conviene fork_session?',
        en: 'When is fork_session a good fit?',
      },
      back: {
        es: 'Para comparar caminos distintos que parten del mismo análisis, sin que uno influya en el otro.',
        en: 'For comparing different paths that start from the same analysis, with neither one influencing the other.',
      },
    },
  ],
}
