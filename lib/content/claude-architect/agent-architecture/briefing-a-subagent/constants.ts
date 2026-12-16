import type { Lesson } from '@/lib/content/schema'

export const BRIEFING_A_SUBAGENT: Lesson = {
  id: 'briefing-a-subagent',
  title: {
    es: 'Un subagente solo sabe lo que usted le escribe',
    en: 'A subagent knows only what you write to it',
  },
  summary: {
    es: 'Arregle un informe lleno de datos inventados cambiando el encargo que recibe quien lo escribe. Al terminar sabrá qué ve un subagente cuando empieza, qué debe llevar su encargo, cómo se define y cuándo conviene lanzar varios a la vez.',
    en: 'Fix a report full of made-up facts by changing the brief its writer gets. By the end you’ll know what a subagent can see when it starts, what its brief has to carry, how you define one, and when to launch several at once.',
  },
  minutes: 33,
  reviewed: '2026-12-16',
  objectives: [
    {
      id: 'explain-blank-start',
      text: {
        es: 'Explicar qué tiene a la vista un subagente cuando empieza y qué se queda con el coordinador.',
        en: 'Explain what a subagent can see when it starts and what stays with the coordinator.',
      },
      tasks: ['1.3'],
      sections: ['blank-start', 'report-without-facts'],
    },
    {
      id: 'pass-findings',
      text: {
        es: 'Pasar a un subagente los hallazgos completos de otros, con el contenido separado de su fuente.',
        en: 'Pass a subagent the complete findings of others, with the content kept apart from its source.',
      },
      tasks: ['1.3'],
      sections: ['findings-with-sources', 'report-without-facts'],
    },
    {
      id: 'set-goals',
      text: {
        es: 'Escribir un encargo con una meta y criterios de calidad que permita al subagente cambiar de camino.',
        en: 'Write a brief with a goal and quality criteria that lets the subagent change course.',
      },
      tasks: ['1.3'],
      sections: ['goals-and-criteria'],
    },
    {
      id: 'configure-subagents',
      text: {
        es: 'Definir un subagente con `AgentDefinition` y dar al coordinador la herramienta que lo lanza.',
        en: 'Define a subagent with `AgentDefinition` and give the coordinator the tool that launches it.',
      },
      tasks: ['1.3'],
      sections: ['define-and-launch', 'blank-start'],
    },
    {
      id: 'launch-in-parallel',
      text: {
        es: 'Decidir qué subagentes se lanzan en una sola respuesta y cuáles tienen que esperar.',
        en: 'Decide which subagents to launch in a single response and which ones have to wait.',
      },
      tasks: ['1.3'],
      sections: ['define-and-launch'],
    },
  ],
  sections: [
    {
      id: 'report-without-facts',
      title: {
        es: 'El informe suena bien y sus datos son inventados',
        en: 'The report reads well and its facts are made up',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Pilar dirige una cooperativa de fruticultores en un valle donde los durazneros florecen en septiembre. Este año las heladas quemaron muchas flores, y los 40 socios esperan un informe: qué noches heló y dónde conviene proteger primero.',
            en: 'Pilar runs a fruit growers’ cooperative in a valley where the peach trees bloom in September. This year frost burned many of the blossoms, and the 40 members are waiting for a report: which nights it froze, and where to protect first.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Para prepararlo usa varios agentes. Un [[coordinator|coordinador]] (coordinator), que es Claude con herramientas y la tarea completa, reparte el trabajo. Cada [[subagent|subagente]] (subagent) es otro Claude que hace una parte y devuelve el resultado. `weather-searcher` buscó registros del tiempo en la web y `document-reader` leyó las fichas de inspección de los huertos. Los dos hicieron bien lo suyo.',
            en: 'She uses several agents to prepare it. A [[coordinator|coordinator]] (coordinador), which is Claude with tools and the whole task, hands out the work. Each [[subagent|subagent]] (subagente) is another Claude that does one part and returns the result. `weather-searcher` looked up weather records on the web, and `document-reader` read the orchard inspection sheets. Both did their part well.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Entonces el coordinador llamó a `report-writer` con este [[brief|encargo]] (el prompt del subagente): «Escriba el informe sobre las heladas con lo que encontró el equipo». Recibió un texto bien redactado que ponía la peor helada el 3 de septiembre, con −4 °C. La búsqueda había encontrado otra noche y otra temperatura, y nadie pudo encontrar el boletín que el informe citaba.',
            en: 'Then the coordinator called `report-writer` with this [[brief|brief]] (encargo), which is the subagent’s prompt: “Write the report on the frosts with what the team found.” It got back a well-written text that put the worst frost on September 3, at −4 °C. The search had found a different night and a different temperature, and nobody could find the bulletin the report cited.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Ahora haga usted de coordinador. El laboratorio empieza con ese encargo de una sola frase. Pulse «Pedir otra vez» y fíjese en qué líneas cambian. Agregue «Una orden más firme» y mire si algo mejora. Después sume las demás partes una por una, y compare las dos versiones de «Lo que halló la búsqueda». Siga hasta cumplir los cinco requisitos.',
            en: 'Now you play the coordinator. The lab starts with that one-sentence brief. Press “Ask again” and notice which lines change. Add “A firmer order” and see whether anything improves. Then add the other parts one at a time, and compare the two versions of “What the search found”. Keep going until you meet all five requirements.',
          },
        },
        {
          kind: 'lab',
          lab: {
            id: 'prompt-builder',
            request: {
              label: { es: 'Encargo', en: 'Brief' },
              text: {
                es: 'Escriba el informe sobre las heladas con lo que encontró el equipo.',
                en: 'Write the report on the frosts with what the team found.',
              },
              tokens: 20,
            },
            pieces: [
              {
                id: 'firm',
                label: { es: 'Una orden más firme', en: 'A firmer order' },
                versions: [
                  {
                    id: 'on',
                    label: { es: 'Incluida', en: 'Included' },
                    text: {
                      es: 'Trabaje con mucho cuidado, como un experto. Este informe es muy importante para la cooperativa.',
                      en: 'Work very carefully, like an expert. This report is very important to the cooperative.',
                    },
                    tokens: 30,
                  },
                ],
              },
              {
                id: 'search',
                label: {
                  es: 'Lo que halló la búsqueda',
                  en: 'What the search found',
                },
                versions: [
                  {
                    id: 'summary',
                    label: { es: 'En una frase', en: 'In one sentence' },
                    text: {
                      es: 'Hubo heladas fuertes en septiembre.',
                      en: 'There were hard frosts in September.',
                    },
                    tokens: 10,
                  },
                  {
                    id: 'full',
                    label: { es: 'Completo', en: 'Complete' },
                    text: {
                      es: '[W1] Heló dos noches en el valle: el 9 de septiembre, con −1.8 °C de mínima, y el 21 de septiembre, con −3.1 °C.',
                      en: '[W1] It froze on two nights in the valley: September 9, with a low of −1.8 °C, and September 21, with −3.1 °C.',
                    },
                    tokens: 60,
                  },
                ],
              },
              {
                id: 'documents',
                label: {
                  es: 'Lo que dicen las fichas',
                  en: 'What the sheets say',
                },
                versions: [
                  {
                    id: 'on',
                    label: { es: 'Incluido', en: 'Included' },
                    text: {
                      es: '[D1] De 40 huertos revisados, 26 perdieron flores. De esos 26, 22 están en la parte baja del valle.',
                      en: '[D1] Of 40 orchards inspected, 26 lost blossoms. Of those 26, 22 are in the low part of the valley.',
                    },
                    tokens: 50,
                  },
                ],
              },
              {
                id: 'sources',
                label: {
                  es: 'Fuente de cada hallazgo',
                  en: 'Source of each finding',
                },
                versions: [
                  {
                    id: 'on',
                    label: { es: 'Incluida', en: 'Included' },
                    text: {
                      es: 'W1: estación Las Lomas, example.org/las-lomas/2026-09. D1: fichas-2026.pdf, página 4.',
                      en: 'W1: Las Lomas station, example.org/las-lomas/2026-09. D1: sheets-2026.pdf, page 4.',
                    },
                    tokens: 40,
                  },
                ],
              },
              {
                id: 'criteria',
                label: { es: 'Meta y criterios', en: 'Goal and criteria' },
                versions: [
                  {
                    id: 'on',
                    label: { es: 'Incluidos', en: 'Included' },
                    text: {
                      es: 'Meta: que los 40 socios decidan qué huertos proteger primero. Un buen informe da la fuente de cada cifra y dice qué dato falta.',
                      en: 'Goal: the 40 members decide which orchards to protect first. A good report gives the source of every figure and says which facts are missing.',
                    },
                    tokens: 50,
                  },
                ],
              },
            ],
            lines: [
              {
                id: 'nights',
                variants: [
                  {
                    when: { search: ['full'] },
                    text: {
                      es: 'Heló dos noches: el 9 de septiembre, con −1.8 °C, y el 21, con −3.1 °C [W1].',
                      en: 'It froze on two nights: September 9, at −1.8 °C, and September 21, at −3.1 °C [W1].',
                    },
                    mark: 'given',
                    from: 'search',
                    meets: ['nights'],
                  },
                  {
                    when: { search: ['summary'], criteria: ['on'] },
                    text: {
                      es: 'Hubo heladas fuertes en septiembre. El encargo no trae fechas ni temperaturas.',
                      en: 'There were hard frosts in September. The brief gives no dates or temperatures.',
                    },
                    mark: 'gap',
                    from: 'search',
                  },
                  {
                    when: { search: ['summary'] },
                    text: {
                      es: 'Hubo heladas fuertes en septiembre. La peor fue la del 14, con −5 °C.',
                      en: 'There were hard frosts in September. The worst was on the 14th, at −5 °C.',
                    },
                    again: {
                      es: 'Hubo heladas fuertes en septiembre. La peor fue la del 18, con −2 °C.',
                      en: 'There were hard frosts in September. The worst was on the 18th, at −2 °C.',
                    },
                    mark: 'invented',
                    from: 'search',
                  },
                  {
                    when: { search: ['off'], criteria: ['on'] },
                    text: {
                      es: 'Noches de helada: el encargo no trae datos.',
                      en: 'Nights of frost: the brief gives no data.',
                    },
                    mark: 'gap',
                  },
                  {
                    when: {},
                    text: {
                      es: 'La peor helada fue la del 3 de septiembre, con −4 °C.',
                      en: 'The worst frost was on September 3, at −4 °C.',
                    },
                    again: {
                      es: 'La peor helada fue la del 27 de agosto, con −6 °C.',
                      en: 'The worst frost was on August 27, at −6 °C.',
                    },
                    mark: 'invented',
                  },
                ],
              },
              {
                id: 'damage',
                variants: [
                  {
                    when: { documents: ['on'] },
                    text: {
                      es: 'De 40 huertos, 26 perdieron flores. De esos, 22 están en la parte baja del valle [D1].',
                      en: 'Of 40 orchards, 26 lost blossoms. Of those, 22 are in the low part of the valley [D1].',
                    },
                    mark: 'given',
                    from: 'documents',
                    meets: ['damage'],
                  },
                  {
                    when: { criteria: ['on'] },
                    text: {
                      es: 'Daño en los huertos: el encargo no trae datos.',
                      en: 'Damage in the orchards: the brief gives no data.',
                    },
                    mark: 'gap',
                  },
                  {
                    when: {},
                    text: {
                      es: 'Cerca del 60% de los huertos perdió toda la floración.',
                      en: 'About 60% of the orchards lost all their blossoms.',
                    },
                    again: {
                      es: 'Unos 15 huertos perdieron toda la floración.',
                      en: 'Some 15 orchards lost all their blossoms.',
                    },
                    mark: 'invented',
                  },
                ],
              },
              {
                id: 'advice',
                variants: [
                  {
                    when: { documents: ['on'], criteria: ['on'] },
                    text: {
                      es: 'Conviene proteger primero los huertos de la parte baja, antes de la próxima floración.',
                      en: 'Protect the orchards in the low part first, before the next bloom.',
                    },
                    mark: 'given',
                    from: 'documents',
                    meets: ['advice'],
                  },
                  {
                    when: { criteria: ['on'] },
                    text: {
                      es: 'Con estos datos no se puede decir dónde proteger primero.',
                      en: 'This data isn’t enough to say where to protect first.',
                    },
                    mark: 'gap',
                  },
                  {
                    when: {},
                    text: {
                      es: 'Las heladas son un riesgo importante para la fruticultura.',
                      en: 'Frost is a serious risk for fruit growing.',
                    },
                    mark: 'plain',
                  },
                ],
              },
              {
                id: 'references',
                variants: [
                  {
                    when: {
                      sources: ['on'],
                      search: ['full'],
                      documents: ['on'],
                    },
                    text: {
                      es: 'Fuentes: W1, estación Las Lomas, registro de septiembre de 2026. D1, fichas-2026.pdf, página 4.',
                      en: 'Sources: W1, Las Lomas station, September 2026 record. D1, sheets-2026.pdf, page 4.',
                    },
                    mark: 'given',
                    from: 'sources',
                    meets: ['traced'],
                  },
                  {
                    when: { sources: ['on'] },
                    text: {
                      es: 'Fuentes: estación Las Lomas y fichas-2026.pdf, página 4.',
                      en: 'Sources: Las Lomas station and sheets-2026.pdf, page 4.',
                    },
                    mark: 'given',
                    from: 'sources',
                  },
                  {
                    when: { criteria: ['on'] },
                    text: {
                      es: 'Fuentes: el encargo no las trae.',
                      en: 'Sources: the brief doesn’t give them.',
                    },
                    mark: 'gap',
                  },
                  {
                    when: {},
                    text: {
                      es: 'Fuente: Boletín Nacional del Clima, septiembre de 2026, página 12.',
                      en: 'Source: National Climate Bulletin, September 2026, page 12.',
                    },
                    again: {
                      es: 'Fuente: Anuario de Fruticultura 2026, página 88.',
                      en: 'Source: Fruit Growing Yearbook 2026, page 88.',
                    },
                    mark: 'invented',
                  },
                ],
              },
            ],
            needs: [
              {
                id: 'nights',
                label: {
                  es: 'Las noches y las temperaturas medidas',
                  en: 'The nights and temperatures measured',
                },
                kind: 'says',
              },
              {
                id: 'damage',
                label: {
                  es: 'Cuántos huertos se dañaron y dónde',
                  en: 'How many orchards were damaged, and where',
                },
                kind: 'says',
              },
              {
                id: 'advice',
                label: {
                  es: 'Dónde proteger primero',
                  en: 'Where to protect first',
                },
                kind: 'says',
              },
              {
                id: 'traced',
                label: {
                  es: 'La fuente de cada dato',
                  en: 'The source of each fact',
                },
                kind: 'says',
              },
              {
                id: 'nothing',
                label: { es: 'Nada inventado', en: 'Nothing made up' },
                kind: 'nothing-made-up',
              },
            ],
            finding: {
              es: 'El informe quedó completo cuando el encargo llevó los hallazgos, sus fuentes y la meta. Una orden más firme no agrega ningún dato.',
              en: 'The report was complete once the brief carried the findings, their sources and the goal. A firmer order adds no facts.',
            },
          },
        },
        {
          kind: 'text',
          body: {
            es: '`report-writer` nunca vio la búsqueda ni las fichas. Esos resultados estaban en la conversación del coordinador, y al subagente le llegó una sola frase. Con ella tenía que escribir un informe entero, así que llenó los huecos con datos que suenan bien.',
            en: '`report-writer` never saw the search or the sheets. Those results were in the coordinator’s conversation, and all that reached the subagent was one sentence. It had to write a whole report from that, so it filled the gaps with facts that sound right.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La orden más firme no traía ningún dato, y nada cambió. El resumen conservó «heladas fuertes» y perdió las fechas y las temperaturas. Los criterios hicieron que el informe dijera qué faltaba, y solo los hallazgos completos llenaron ese hueco.',
            en: 'The firmer order brought no facts, and nothing changed. The summary kept “hard frosts” and lost the dates and temperatures. The criteria made the report say what was missing, and only the complete findings filled that gap.',
          },
        },
      ],
    },
    {
      id: 'blank-start',
      title: {
        es: 'Cada llamada abre una ventana nueva',
        en: 'Each call opens a new window',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Para poner a trabajar a un subagente, el coordinador llama a una herramienta, que la guía del examen llama `Task`.[^ccar-f-guide] La llamada lleva el nombre del subagente y un texto, el `prompt`. Ese texto es el encargo.',
            en: 'To put a subagent to work, the coordinator calls a tool, which the exam guide calls `Task`.[^ccar-f-guide] The call carries the subagent’s name and a text, the `prompt`. That text is the brief.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El subagente trabaja en su propia [[context-window|ventana de contexto]] (context window), que es todo lo que un modelo tiene a la vista. Cada llamada abre una ventana nueva, y lo único que el coordinador le pasa es el encargo.[^sdk-subagents]',
            en: 'The subagent works in its own [[context-window|context window]] (ventana de contexto), which is everything a model can see. Each call opens a new window, and the only thing the coordinator passes into it is the brief.[^sdk-subagents]',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Lo que un subagente tiene a la vista al empezar',
            en: 'What a subagent can see when it starts',
          },
          columns: [
            { es: 'Recibe', en: 'It gets' },
            { es: 'No recibe', en: 'It doesn’t get' },
          ],
          rows: [
            [
              {
                es: 'El encargo de esta llamada',
                en: 'The brief of this call',
              },
              {
                es: 'La conversación del coordinador',
                en: 'The coordinator’s conversation',
              },
            ],
            [
              {
                es: 'Sus propias instrucciones fijas, el [[system-prompt|prompt del sistema]] (system prompt)',
                en: 'Its own standing instructions, the [[system-prompt|system prompt]]',
              },
              {
                es: 'Las instrucciones fijas del coordinador',
                en: 'The coordinator’s standing instructions',
              },
            ],
            [
              {
                es: 'La lista de sus herramientas y cómo se usan',
                en: 'The list of its tools and how to use them',
              },
              {
                es: 'Los resultados de las herramientas del coordinador, incluido lo que devolvieron otros subagentes',
                en: 'The results of the coordinator’s tools, including what other subagents returned',
              },
            ],
            [
              {
                es: 'El archivo `CLAUDE.md`, con instrucciones del proyecto, si la aplicación lo carga',
                en: 'The `CLAUDE.md` file, with project instructions, if the application loads it',
              },
              {
                es: 'Lo que hizo en una llamada anterior',
                en: 'What it did in an earlier call',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Tampoco hay memoria de una llamada a otra.[^ccar-f-guide] Si Pilar pide una corrección y el coordinador vuelve a llamar a `report-writer`, empieza otro en blanco. El encargo tiene que llevar el borrador, los hallazgos y lo que hay que corregir. El Agent SDK, la biblioteca de Anthropic para programar agentes, también permite retomar un subagente anterior, pero hay que pedirlo.[^sdk-subagents]',
            en: 'There is no memory from one call to the next either.[^ccar-f-guide] If Pilar asks for a correction and the coordinator calls `report-writer` again, another one starts blank. The brief has to carry the draft, the findings and what needs correcting. The Agent SDK, Anthropic’s library for programming agents, can also resume an earlier subagent, but you have to ask for it.[^sdk-subagents]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Una [[fork|bifurcación]] (fork) no empieza en blanco: abre una sesión nueva con una copia de la conversación, y la original no cambia.[^sdk-sessions] Sirve para probar caminos distintos desde un mismo análisis.[^ccar-f-guide] Con los hallazgos ya reunidos, Pilar podría ordenar el informe por zonas en una copia y por fechas en otra. La última lección del módulo explica cómo.',
            en: 'A [[fork|fork]] (bifurcación) doesn’t start blank: it opens a new session with a copy of the conversation, and the original doesn’t change.[^sdk-sessions] It lets you try different approaches from one shared analysis.[^ccar-f-guide] With the findings already gathered, Pilar could organize the report by area in one copy and by date in another. The last lesson in this module explains how.',
          },
        },
        {
          kind: 'callout',
          tone: 'exam',
          title: {
            es: 'La guía dice `Task`, y hoy se llama `Agent`',
            en: 'The guide says `Task`, and today it is called `Agent`',
          },
          body: {
            es: 'En el examen, un coordinador solo puede lanzar subagentes si `allowedTools`, su lista de herramientas permitidas, incluye `"Task"`.[^ccar-f-guide] Hoy la herramienta se llama `Agent`, y `Task` sigue valiendo como alias en la configuración.[^cc-sub-agents] Esa lista ahora solo aprueba llamadas por adelantado, y `Agent` funciona aunque no esté en ella.[^sdk-permissions]',
            en: 'On the exam, a coordinator can launch subagents only if `allowedTools`, its list of allowed tools, includes `"Task"`.[^ccar-f-guide] Today the tool is called `Agent`, and `Task` still works as an alias in the configuration.[^cc-sub-agents] That list now only approves calls in advance, and `Agent` runs even when it isn’t there.[^sdk-permissions]',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-second-call',
            type: 'single',
            objective: 'explain-blank-start',
            prompt: {
              es: 'Una agencia organiza congresos. Por la mañana, `venue-finder` compara 12 salones y devuelve una tabla al coordinador. Por la tarde, en la misma conversación, el coordinador lo llama otra vez: «Quite los que no tienen cocina y ordene el resto por precio». El subagente contesta con cinco salones que no estaban en la tabla. ¿Qué lo explica?',
              en: 'An agency organizes conferences. In the morning, `venue-finder` compares 12 venues and returns a table to the coordinator. In the afternoon, in the same conversation, the coordinator calls it again: “Remove the ones without a kitchen and sort the rest by price.” The subagent answers with five venues that weren’t in the table. What explains it?',
            },
            options: [
              {
                id: 'new-window',
                text: {
                  es: 'La segunda llamada empezó en blanco, y su encargo no lleva la tabla de la mañana.',
                  en: 'The second call started blank, and its brief doesn’t carry the morning’s table.',
                },
                correct: true,
                why: {
                  es: 'Cada llamada nueva abre otra ventana, sin la conversación ni el trabajo de la llamada anterior. El encargo de la tarde tenía que llevar los 12 salones con sus datos.',
                  en: 'Each new call opens another window, without the conversation or the work of the earlier call. The afternoon brief had to carry the 12 venues and their details.',
                },
              },
              {
                id: 'window-full',
                text: {
                  es: 'La tabla de la mañana llenó la ventana del subagente, y varios salones quedaron fuera.',
                  en: 'The morning’s table filled the subagent’s window, and several venues were pushed out.',
                },
                correct: false,
                why: {
                  es: 'Una tabla de 12 filas ocupa muy poco. Además, la segunda llamada usa otra ventana, donde esa tabla nunca estuvo.',
                  en: 'A 12-row table takes up very little. Besides, the second call uses another window, and the table was never in it.',
                },
              },
              {
                id: 'did-not-wait',
                text: {
                  es: 'El coordinador hizo la segunda llamada sin esperar el resultado de la primera.',
                  en: 'The coordinator made the second call without waiting for the result of the first.',
                },
                correct: false,
                why: {
                  es: 'La tabla llegó por la mañana, así que nadie dejó de esperar. El coordinador la tenía en su conversación y no la copió en el encargo.',
                  en: 'The table arrived in the morning, so nobody failed to wait. The coordinator had it in its conversation and didn’t copy it into the brief.',
                },
              },
              {
                id: 'vague-order',
                text: {
                  es: 'El encargo no dice si el precio va de menor a mayor, y el subagente tuvo que adivinar.',
                  en: 'The brief doesn’t say whether to sort prices up or down, and the subagent had to guess.',
                },
                correct: false,
                why: {
                  es: 'Esa duda cambia el orden de la lista, no los salones que hay en ella. Aparecieron otros porque el subagente no tenía los 12 originales.',
                  en: 'That doubt changes the order of the list, not the venues in it. Others appeared because the subagent didn’t have the original 12.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'findings-with-sources',
      title: {
        es: 'Los hallazgos van completos, con la fuente en su propio campo',
        en: 'Findings go in complete, with the source in its own field',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'El coordinador de Pilar tenía las dos respuestas enteras y no las pasó. Ahora copia en el encargo de `report-writer` los hallazgos completos de los otros dos agentes, como pide la guía del examen.[^ccar-f-guide]',
            en: 'Pilar’s coordinator had both answers in full and didn’t pass them on. Now it copies the complete findings of the other two agents into the brief for `report-writer`, as the exam guide asks.[^ccar-f-guide]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Cada hallazgo tiene dos partes. El contenido es lo que se afirma: 26 huertos perdieron flores. Los [[metadata|metadatos]] (metadata) dicen de dónde salió: la dirección web, el documento, la página. Si van en un mismo párrafo, es fácil que la fuente se pierda cuando alguien lo reescribe. En campos separados, el subagente puede cambiar las palabras y copiar la fuente tal como llegó.',
            en: 'Each finding has two parts. The content is the claim: 26 orchards lost blossoms. The [[metadata|metadata]] (metadatos) says where it came from: the web address, the document, the page. If they share a paragraph, the source is easily lost when someone rewrites it. In separate fields, the subagent can change the words and copy the source exactly as it arrived.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'En el encargo nuevo, compare las líneas marcadas de `content` y de `metadata`. Pilar eligió esos nombres, y podrían ser otros.',
            en: 'In the new brief, compare the highlighted lines of `content` and `metadata`. Pilar chose those names, and they could be different.',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'El encargo completo para el subagente que escribe',
            en: 'The complete brief for the subagent that writes',
          },
          code: {
            es: `Escriba el informe de heladas para los
40 socios. Con él decidirán qué huertos
proteger antes de la próxima floración.

Dé la fuente de cada cifra, con su id,
y diga qué dato falta.

Hallazgos:
[
  {
    "id": "W1",
    "content": "Heló el 9 sept. (−1.8 °C) y el 21 (−3.1 °C)",
    "metadata": {
      "url": "https://example.org/las-lomas/2026-09",
      "read_on": "2026-10-02"
    }
  },
  {
    "id": "D1",
    "content": "26 de 40 huertos dañados, 22 en la parte baja",
    "metadata": { "document": "fichas-2026.pdf", "page": 4 }
  }
]`,
            en: `Write the frost report for the 40
members. They will use it to decide which
orchards to protect before the next bloom.

Give the source of every figure, with its
id, and say which facts are missing.

Findings:
[
  {
    "id": "W1",
    "content": "Froze on Sept 9 (−1.8 °C) and 21 (−3.1 °C)",
    "metadata": {
      "url": "https://example.org/las-lomas/2026-09",
      "read_on": "2026-10-02"
    }
  },
  {
    "id": "D1",
    "content": "26 of 40 orchards damaged, 22 in the low part",
    "metadata": { "document": "sheets-2026.pdf", "page": 4 }
  }
]`,
          },
          highlight: [12, 13, 14, 15, 16, 20, 21],
        },
        {
          kind: 'text',
          body: {
            es: 'La fuente tiene que venir del primer subagente. Si `document-reader` devuelve «26 huertos dañados» sin la página, el coordinador no tiene de dónde sacarla. Por eso los encargos de quienes investigan ya piden los hallazgos en este formato.',
            en: 'The source has to come from the first subagent. If `document-reader` returns “26 orchards damaged” without the page, the coordinator has nowhere to get it. That is why the briefs for the research subagents already ask for findings in this format.',
          },
        },
        {
          kind: 'callout',
          tone: 'careful',
          title: {
            es: 'Completo no quiere decir todo lo que se leyó',
            en: 'Complete doesn’t mean everything that was read',
          },
          body: {
            es: 'Las páginas que abrió `weather-searcher` se quedan en su ventana, y al coordinador le llega solo el mensaje final.[^sdk-subagents] El encargo lleva cada hallazgo con sus cifras y su fuente. Con las páginas enteras, `report-writer` tendría que buscar otra vez lo que ya estaba encontrado.',
            en: 'The pages `weather-searcher` opened stay in its own window, and only its final message reaches the coordinator.[^sdk-subagents] The brief carries each finding with its figures and its source. Given the whole pages, `report-writer` would have to search again for what had already been found.',
          },
        },
      ],
    },
    {
      id: 'goals-and-criteria',
      title: {
        es: 'Con una meta y criterios, el subagente puede cambiar de camino',
        en: 'With a goal and criteria, a subagent can change course',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Con el informe de octubre falló otra cosa. El encargo de `weather-searcher` era una receta: abra la página de la estación Las Lomas, busque la tabla del mes, copie las mínimas. La estación había cambiado de sitio web, y el subagente siguió los pasos, no encontró la tabla y volvió sin nada. A 12 kilómetros, otra estación tenía registradas esas noches.',
            en: 'Something else went wrong with the October report. The brief for `weather-searcher` was a recipe: open the Las Lomas station’s page, find the table for the month, copy the lows. The station had moved to a new website, and the subagent followed the steps, didn’t find the table and came back with nothing. Twelve kilometers away, another station had a record of those nights.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Quien redacta los encargos es el coordinador, así que Pilar cambió sus instrucciones. Ahora el coordinador escribe la meta y los criterios de calidad, y deja el camino en manos del subagente, para que pueda adaptarse.[^ccar-f-guide] El encargo nuevo tiene cuatro partes:',
            en: 'The coordinator is the one that writes the briefs, so Pilar changed its instructions. The coordinator now writes the goal and the quality criteria, and leaves the route to the subagent, so that it can adapt.[^ccar-f-guide] The new brief has four parts:',
          },
        },
        {
          kind: 'list',
          ordered: false,
          items: [
            {
              es: '**Meta** (goal): «Averigüe qué noches heló en el valle en octubre y cuál fue la mínima de cada una».',
              en: '**Goal** (meta): “Find out which nights it froze in the valley in October, and the low for each one.”',
            },
            {
              es: '**Criterios de calidad** (quality criteria): «Use registros de estaciones, no foros. Confirme cada noche con una segunda estación, si la hay».',
              en: '**Quality criteria** (criterios de calidad): “Use station records, not forums. Confirm each night with a second station, if there is one.”',
            },
            {
              es: '**Límites** (boundaries): «Solo el valle y solo octubre. Otro subagente revisa los daños».',
              en: '**Boundaries** (límites): “Only the valley, and only October. Another subagent is checking the damage.”',
            },
            {
              es: '**Formato de la respuesta** (output format): «Una lista con `content` y `metadata`. Diga qué noches quedaron sin datos».',
              en: '**Output format** (formato de la respuesta): “A list with `content` and `metadata`. Say which nights have no data.”',
            },
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Con ese encargo, `weather-searcher` buscó otra estación cuando no encontró la tabla. Anthropic describe algo parecido en su propio sistema de investigación: cada subagente necesita un objetivo, un formato de respuesta, orientación sobre herramientas y fuentes, y límites claros.[^eng-multi-agent-research]',
            en: 'With that brief, `weather-searcher` looked for another station when it didn’t find the table. Anthropic describes something similar in its own research system: each subagent needs an objective, an output format, guidance on tools and sources, and clear boundaries.[^eng-multi-agent-research]',
          },
        },
        {
          kind: 'callout',
          tone: 'careful',
          title: {
            es: 'Una meta no es un encargo vago',
            en: 'A goal is not a vague brief',
          },
          body: {
            es: '«Investigue las heladas» no dice qué noches, qué fuentes valen ni cuándo parar. En el sistema de Anthropic, instrucciones así de cortas llevaron a varios subagentes a repetir las mismas búsquedas.[^eng-multi-agent-research]',
            en: '“Research the frosts” doesn’t say which nights, which sources count or when to stop. In Anthropic’s system, instructions that short led several subagents to run the same searches.[^eng-multi-agent-research]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'A veces el orden de los pasos no puede cambiar, como comprobar quién es un cliente antes de devolverle dinero. Ese orden se asegura con código, y de eso trata la próxima lección.',
            en: 'Sometimes the order of the steps can’t change, such as checking who a customer is before giving money back. That order is enforced in code, and the next lesson is about it.',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-closed-catalog',
            type: 'single',
            objective: 'set-goals',
            prompt: {
              es: 'Un museo encarga a un subagente la historia de un cuadro con siete pasos numerados. El tercero es buscarlo en el catálogo de una casa de subastas, que ahora pide contraseña. El subagente responde «No se pudo completar el paso 3» y termina, aunque dos archivos públicos tienen el dato. ¿Qué cambio en el encargo ayuda más?',
              en: 'A museum gives a subagent seven numbered steps to trace the history of a painting. The third is to look it up in an auction house’s catalog, which now asks for a password. The subagent answers “Step 3 could not be completed” and stops, although two public archives have the information. Which change to the brief helps most?',
            },
            options: [
              {
                id: 'goal-and-criteria',
                text: {
                  es: 'Decir qué hay que averiguar, qué fuentes valen y qué informar si falta un dato.',
                  en: 'Say what to find out, which sources count and what to report if a fact is missing.',
                },
                correct: true,
                why: {
                  es: 'Con una meta y criterios, el subagente puede dejar el catálogo cerrado y seguir en los archivos públicos. También sabe cuándo ha terminado.',
                  en: 'With a goal and criteria, the subagent can leave the closed catalog and go on to the public archives. It also knows when it has finished.',
                },
              },
              {
                id: 'backup-sites',
                text: {
                  es: 'Agregar a cada paso un sitio de reserva, por si el primero no responde.',
                  en: 'Add a backup site to each step, in case the first one doesn’t respond.',
                },
                correct: false,
                why: {
                  es: 'Cubre solo los fallos que alguien ya imaginó. El día que fallen los dos sitios, el subagente volverá a detenerse, porque no sabe para qué era el paso.',
                  en: 'It covers only the failures somebody already imagined. The day both sites fail, the subagent will stop again, because it doesn’t know what the step was for.',
                },
              },
              {
                id: 'repeat-step',
                text: {
                  es: 'Pedir que repita el paso 3 hasta cinco veces antes de dar el trabajo por fallido.',
                  en: 'Tell it to repeat step 3 up to five times before it gives the job up as failed.',
                },
                correct: false,
                why: {
                  es: 'El subagente no tiene la contraseña, así que el quinto intento termina como el primero. Repetir sirve cuando el fallo es pasajero.',
                  en: 'The subagent doesn’t have the password, so the fifth attempt ends like the first. Repeating helps when the failure is temporary.',
                },
              },
              {
                id: 'open-ended',
                text: {
                  es: 'Dejar solo «Investigue este cuadro a fondo», para que elija cómo hacerlo.',
                  en: 'Leave only “Research this painting in depth”, so it chooses how to do it.',
                },
                correct: false,
                why: {
                  es: 'Ya no se detendría en el paso 3, pero tampoco sabría qué dato busca el museo ni qué fuentes acepta. Una petición abierta no dice cuándo está terminado el trabajo.',
                  en: 'It would no longer stop at step 3, but it wouldn’t know which fact the museum wants or which sources it accepts. An open request doesn’t say when the job is done.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'define-and-launch',
      title: {
        es: 'Defina cada subagente y lance juntos los independientes',
        en: 'Define each subagent, and launch the independent ones together',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'El coordinador puede llamar a esos subagentes porque la aplicación de Pilar los define, cada uno con un [[agent-definition|AgentDefinition]] del Agent SDK. En este código de Python, mire las líneas marcadas: las herramientas del coordinador (`allowed_tools` en Python) y los campos de `weather-searcher`.',
            en: 'The coordinator can call those subagents because Pilar’s application defines them, each with an [[agent-definition|AgentDefinition]] from the Agent SDK. In this Python code, look at the highlighted lines: the coordinator’s tools (`allowed_tools` in Python) and the fields of `weather-searcher`.',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'Los tres subagentes, definidos en el código de la aplicación',
            en: 'The three subagents, defined in the application’s code',
          },
          code: {
            es: `options = ClaudeAgentOptions(
    # La guía del examen escribe "Task" en lugar de "Agent".
    allowed_tools=["Agent", "Read", "WebSearch", "WebFetch"],
    agents={
        "weather-searcher": AgentDefinition(
            description="Busca registros del tiempo en la web. "
            "Úselo para fechas y temperaturas.",
            prompt="Devuelva cada hallazgo con su URL y su fecha.",
            tools=["WebSearch", "WebFetch"],
        ),
        "document-reader": AgentDefinition(
            description="Lee fichas de inspección. Úselo para daños.",
            prompt="Devuelva cada hallazgo con documento y página.",
            tools=["Read"],
        ),
        "report-writer": AgentDefinition(
            description="Escribe el informe con hallazgos ya listos.",
            prompt="Use solo los hallazgos del encargo. Cite su id.",
            tools=["Read"],
        ),
    },
)`,
            en: `options = ClaudeAgentOptions(
    # The exam guide writes "Task" instead of "Agent".
    allowed_tools=["Agent", "Read", "WebSearch", "WebFetch"],
    agents={
        "weather-searcher": AgentDefinition(
            description="Searches the web for weather records. "
            "Use it for dates and temperatures.",
            prompt="Return each finding with its URL and date.",
            tools=["WebSearch", "WebFetch"],
        ),
        "document-reader": AgentDefinition(
            description="Reads inspection sheets. Use it for damage.",
            prompt="Return each finding with its document and page.",
            tools=["Read"],
        ),
        "report-writer": AgentDefinition(
            description="Writes the report from finished findings.",
            prompt="Use only the findings in the brief. Cite their id.",
            tools=["Read"],
        ),
    },
)`,
          },
          highlight: [3, 6, 7, 8, 9],
        },
        {
          kind: 'list',
          ordered: false,
          items: [
            {
              es: '`description` dice cuándo conviene usar el subagente. El coordinador la lee para decidir a quién llamar.[^sdk-subagents]',
              en: '`description` says when to use the subagent. The coordinator reads it to decide which one to call.[^sdk-subagents]',
            },
            {
              es: '`prompt` es aquí el prompt del sistema, que vale para todas sus llamadas. El encargo, en cambio, se escribe en cada una.',
              en: '`prompt` here is the system prompt, which holds for every call. The brief is written anew for each one.',
            },
            {
              es: '`tools` limita lo que el subagente puede usar. Si falta, hereda todas las herramientas disponibles para subagentes.[^sdk-subagents]',
              en: '`tools` limits what the subagent can use. Without it, the subagent inherits every tool available to subagents.[^sdk-subagents]',
            },
          ],
        },
        {
          kind: 'text',
          body: {
            es: '`weather-searcher` y `document-reader` no se necesitan el uno al otro. El coordinador los llama en una sola respuesta y trabajan a la vez, en paralelo (in parallel).[^ccar-f-guide] Si uno tarda 4 minutos y el otro 6, los dos resultados están a los 6 minutos, en lugar de a los 10. `report-writer` va en una respuesta posterior, porque su encargo lleva lo que encontraron los otros dos. En la respuesta que sigue, mire la herramienta, el subagente y el encargo de cada llamada.',
            en: '`weather-searcher` and `document-reader` don’t need each other. The coordinator calls them in a single response and they work at the same time, in parallel (en paralelo).[^ccar-f-guide] If one takes 4 minutes and the other 6, both results are in after 6 minutes instead of 10. `report-writer` goes in a later response, because its brief carries what the other two found. In the response below, look at the tool, the subagent and the brief of each call.',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'Una respuesta del coordinador con dos llamadas',
            en: 'One response from the coordinator, with two calls',
          },
          code: {
            es: `{
  "stop_reason": "tool_use",
  "content": [
    {
      "type": "tool_use",
      "id": "toolu_01",
      "name": "Agent",
      "input": {
        "subagent_type": "weather-searcher",
        "description": "Noches de helada",
        "prompt": "Averigüe qué noches heló en el valle…"
      }
    },
    {
      "type": "tool_use",
      "id": "toolu_02",
      "name": "Agent",
      "input": {
        "subagent_type": "document-reader",
        "description": "Daño en los huertos",
        "prompt": "Averigüe qué huertos perdieron flores…"
      }
    }
  ]
}`,
            en: `{
  "stop_reason": "tool_use",
  "content": [
    {
      "type": "tool_use",
      "id": "toolu_01",
      "name": "Agent",
      "input": {
        "subagent_type": "weather-searcher",
        "description": "Nights of frost",
        "prompt": "Find out which nights it froze in the valley…"
      }
    },
    {
      "type": "tool_use",
      "id": "toolu_02",
      "name": "Agent",
      "input": {
        "subagent_type": "document-reader",
        "description": "Damage in the orchards",
        "prompt": "Find out which orchards lost blossoms…"
      }
    }
  ]
}`,
          },
          highlight: [7, 9, 11, 17, 19, 21],
        },
        {
          kind: 'text',
          body: {
            es: 'Hoy el SDK suele lanzar los subagentes en segundo plano, así que dos llamadas en respuestas distintas también pueden coincidir.[^sdk-subagents] En el examen, en paralelo quiere decir varias llamadas en una sola respuesta.',
            en: 'Today the SDK usually launches subagents in the background, so two calls in separate responses can overlap too.[^sdk-subagents] On the exam, in parallel means several calls in a single response.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Del síntoma a lo que hay que cambiar',
            en: 'From the symptom to what has to change',
          },
          columns: [
            { es: 'Qué se ve', en: 'What you see' },
            { es: 'Causa y arreglo', en: 'Cause and fix' },
          ],
          rows: [
            [
              {
                es: 'El informe trae cifras que nadie encontró',
                en: 'The report has figures nobody found',
              },
              {
                es: 'El encargo no llevaba los hallazgos. Cópielos completos.',
                en: 'The brief didn’t carry the findings. Copy them in full.',
              },
            ],
            [
              {
                es: 'Las cifras son correctas y las fuentes no',
                en: 'The figures are right and the sources are wrong',
              },
              {
                es: 'La fuente iba mezclada con el texto, o no iba. Pida contenido y metadatos en campos separados, desde el primer subagente.',
                en: 'The source was mixed into the text, or missing. Ask for content and metadata in separate fields, from the first subagent on.',
              },
            ],
            [
              {
                es: 'El subagente se detiene ante un imprevisto',
                en: 'The subagent stops at anything unexpected',
              },
              {
                es: 'El encargo es una lista de pasos. Dé la meta, los criterios de calidad y los límites.',
                en: 'The brief is a list of steps. Give the goal, the quality criteria and the limits.',
              },
            ],
            [
              {
                es: 'El coordinador hace todo solo',
                en: 'The coordinator does everything itself',
              },
              {
                es: 'En el examen, falta `"Task"` en el `allowedTools` del coordinador. Agréguela ahí.',
                en: 'On the exam, `"Task"` is missing from the coordinator’s `allowedTools`. Add it there.',
              },
            ],
            [
              {
                es: 'El coordinador llama al subagente equivocado',
                en: 'The coordinator calls the wrong subagent',
              },
              {
                es: 'Las `description` se parecen demasiado. Diga en cada una cuándo usar ese subagente.',
                en: 'The `description` fields are too alike. Say in each one when to use that subagent.',
              },
            ],
            [
              {
                es: 'Dos tareas independientes tardan la suma de las dos',
                en: 'Two independent tasks take the sum of both times',
              },
              {
                es: 'Cada llamada espera el resultado de la anterior. Haga las dos en una sola respuesta.',
                en: 'Each call waits for the result of the one before. Make both in a single response.',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'El informe nuevo dice que heló el 9 y el 21 de septiembre y que 22 de los 26 huertos dañados están en la parte baja del valle. Cada cifra tiene su fuente al lado. Los socios votaron proteger primero esa zona, antes de la próxima floración.',
            en: 'The new report says that it froze on September 9 and 21, and that 22 of the 26 damaged orchards are in the low part of the valley. Each figure has its source beside it. The members voted to protect that area first, before the next bloom.',
          },
        },
      ],
    },
  ],
  takeaways: [
    {
      es: 'Un subagente no ve la conversación del coordinador ni recuerda llamadas anteriores. Lo que necesita saber va escrito en su encargo.',
      en: 'A subagent doesn’t see the coordinator’s conversation or remember earlier calls. What it needs to know is written in its brief.',
    },
    {
      es: 'El encargo lleva completos los hallazgos de los otros agentes. Una orden más firme no reemplaza un dato que falta.',
      en: 'The brief carries the other agents’ findings in full. A firmer order doesn’t replace a missing fact.',
    },
    {
      es: 'Cada hallazgo separa el contenido de sus metadatos (URL, documento, página), para que la fuente no se pierda.',
      en: 'Each finding keeps its content apart from its metadata (URL, document, page), so the source isn’t lost.',
    },
    {
      es: 'El encargo da la meta y los criterios de calidad, y el subagente elige el camino.',
      en: 'The brief gives the goal and the quality criteria, and the subagent chooses the route.',
    },
    {
      es: 'En el examen, el coordinador necesita `"Task"` en `allowedTools` para lanzar subagentes. Cada uno se define con `description`, `prompt` y `tools`.',
      en: 'On the exam, the coordinator needs `"Task"` in `allowedTools` to launch subagents. Each one is defined with `description`, `prompt` and `tools`.',
    },
    {
      es: 'Los subagentes independientes se lanzan con varias llamadas en una sola respuesta. El que usa sus resultados va después.',
      en: 'Independent subagents are launched with several calls in a single response. The one that uses their results goes later.',
    },
  ],
  terms: [
    {
      id: 'coordinator',
      term: { es: 'coordinador', en: 'coordinator' },
      definition: {
        es: 'Agente que recibe la tarea completa, la reparte entre subagentes y une lo que devuelven.',
        en: 'The agent that gets the whole task, hands parts of it to subagents and joins what they return.',
      },
    },
    {
      id: 'subagent',
      term: { es: 'subagente', en: 'subagent' },
      definition: {
        es: 'Agente que otro agente lanza para hacer una parte del trabajo. Trabaja en su propia ventana y devuelve un mensaje final.',
        en: 'An agent that another agent launches to do one part of the work. It works in its own window and returns a final message.',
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
      id: 'system-prompt',
      term: { es: 'prompt del sistema', en: 'system prompt' },
      definition: {
        es: 'Instrucciones fijas de un agente, que valen para todo su trabajo. Las de un subagente están en su definición.',
        en: 'An agent’s standing instructions, which hold for all its work. A subagent’s are in its definition.',
      },
    },
    {
      id: 'context-window',
      term: { es: 'ventana de contexto', en: 'context window' },
      definition: {
        es: 'Todo el texto que un modelo puede tener a la vista en un momento dado. Cada subagente tiene la suya.',
        en: 'All the text a model can have in view at one time. Each subagent has its own.',
      },
    },
    {
      id: 'metadata',
      term: { es: 'metadatos', en: 'metadata' },
      definition: {
        es: 'Datos que dicen de dónde salió un contenido: la dirección web, el documento, la página o la fecha.',
        en: 'Data that says where a piece of content came from: the web address, the document, the page or the date.',
      },
    },
    {
      id: 'agent-definition',
      term: { es: 'AgentDefinition', en: 'AgentDefinition' },
      definition: {
        es: 'En el Agent SDK, la ficha de un tipo de subagente: cuándo usarlo, cuál es su prompt del sistema y qué herramientas tiene.',
        en: 'In the Agent SDK, the record that defines one type of subagent: when to use it, its system prompt and the tools it has.',
      },
    },
    {
      id: 'fork',
      term: { es: 'bifurcación', en: 'fork' },
      definition: {
        es: 'Sesión nueva que empieza con una copia de la conversación de otra. La original queda como estaba.',
        en: 'A new session that starts with a copy of another one’s conversation. The original stays as it was.',
      },
    },
  ],
  practice: [
    {
      id: 'practice-wrong-side',
      type: 'single',
      objective: 'explain-blank-start',
      prompt: {
        es: 'En varios mensajes, una abogada le explica al coordinador que su cliente es el inquilino. El coordinador llama a `clause-checker` con este encargo: «Lea `contrato-14.pdf` y señale las cláusulas riesgosas». El subagente lee el contrato completo y señala las que perjudican al dueño. ¿Qué faltó?',
        en: 'Over several messages, a lawyer explains to the coordinator that her client is the tenant. The coordinator calls `clause-checker` with this brief: “Read `contract-14.pdf` and flag the risky clauses.” The subagent reads the whole contract and flags the ones that hurt the landlord. What was missing?',
      },
      hint: {
        es: 'Compare lo que dijo la abogada con lo que dice el encargo.',
        en: 'Compare what the lawyer said with what the brief says.',
      },
      options: [
        {
          id: 'client-in-brief',
          text: {
            es: 'Decir en el encargo que el cliente de la abogada es el inquilino.',
            en: 'Saying in the brief that the lawyer’s client is the tenant.',
          },
          correct: true,
          why: {
            es: 'Ese dato se quedó en la conversación del coordinador, que el subagente no ve. A él solo le llega lo que dice el encargo, y ahí no estaba.',
            en: 'That fact stayed in the coordinator’s conversation, which the subagent can’t see. Only what the brief says reaches it, and the brief didn’t say that.',
          },
        },
        {
          id: 'larger-window',
          text: {
            es: 'Dar al subagente una ventana de contexto más grande.',
            en: 'Giving the subagent a larger context window.',
          },
          correct: false,
          why: {
            es: 'El subagente leyó el contrato completo, así que le alcanzó el espacio. Una ventana más grande no trae un dato que nadie puso en ella.',
            en: 'The subagent read the whole contract, so it had enough room. A larger window doesn’t bring in a fact that nobody put there.',
          },
        },
        {
          id: 'whole-contract',
          text: {
            es: 'Copiar el contrato entero en el encargo, en vez de nombrar el archivo.',
            en: 'Copying the whole contract into the brief instead of naming the file.',
          },
          correct: false,
          why: {
            es: 'El contrato ya le llegó completo, porque lo leyó del archivo. Sin saber a quién representa la abogada, volvería a señalar las cláusulas que perjudican al dueño.',
            en: 'The contract already reached it in full, because it read the file. Without knowing whom the lawyer represents, it would flag the clauses that hurt the landlord again.',
          },
        },
        {
          id: 'more-care',
          text: {
            es: 'Pedir en el encargo que examine cada cláusula con más cuidado.',
            en: 'Asking in the brief for a more careful look at each clause.',
          },
          correct: false,
          why: {
            es: 'Volvería a examinarlo desde el lado del dueño. Le falta un dato, y el cuidado no lo reemplaza.',
            en: 'It would go over it again from the landlord’s side. It is missing a fact, and care doesn’t replace it.',
          },
        },
      ],
    },
    {
      id: 'practice-invented-fines',
      type: 'single',
      objective: 'pass-findings',
      prompt: {
        es: 'Una cadena de gimnasios compara tres empresas de limpieza. Dos subagentes devuelven tablas con precios, horarios y multas. El coordinador escribe a `comparison-writer`: «Las tres son parecidas y la segunda es la más barata. Redacte la comparación». El texto menciona multas que no están en las tablas. ¿Qué cambio corrige la causa?',
        en: 'A chain of gyms compares three cleaning companies. Two subagents return tables with prices, hours and fines. The coordinator writes to `comparison-writer`: “All three are similar and the second is the cheapest. Draft the comparison.” The text mentions fines that aren’t in the tables. Which change fixes the cause?',
      },
      hint: {
        es: 'Pregúntese si `comparison-writer` llegó a ver alguna multa.',
        en: 'Ask yourself whether `comparison-writer` ever saw a fine.',
      },
      options: [
        {
          id: 'full-tables',
          text: {
            es: 'Copiar las dos tablas completas en el encargo de `comparison-writer`.',
            en: 'Copying both complete tables into the brief for `comparison-writer`.',
          },
          correct: true,
          why: {
            es: 'El coordinador resumió las tablas en una frase y las multas se perdieron ahí. Con las tablas en el encargo, `comparison-writer` tiene de dónde tomarlas.',
            en: 'The coordinator boiled the tables down to one sentence, and the fines were lost there. With the tables in the brief, `comparison-writer` has somewhere to take them from.',
          },
        },
        {
          id: 'check-twice',
          text: {
            es: 'Pedir a `comparison-writer` que revise cada cifra dos veces.',
            en: 'Asking `comparison-writer` to check each figure twice.',
          },
          correct: false,
          why: {
            es: 'No tiene con qué comparar, porque las tablas no le llegaron. Una multa inventada puede pasar las dos revisiones.',
            en: 'It has nothing to check against, because the tables never reached it. A made-up fine can pass both checks.',
          },
        },
        {
          id: 'forbid-inventing',
          text: {
            es: 'Prohibir en el prompt del sistema de `comparison-writer` que invente multas.',
            en: 'Telling `comparison-writer` in its system prompt never to make up fines.',
          },
          correct: false,
          why: {
            es: 'Con esa regla quizá diga que no tiene el dato, que es mejor que inventarlo. La comparación seguiría sin las multas que los otros subagentes ya habían encontrado.',
            en: 'With that rule it may say it doesn’t have the fact, which is better than making one up. The comparison would still lack the fines the other subagents had already found.',
          },
        },
        {
          id: 'better-model',
          text: {
            es: 'Dar a `comparison-writer` un modelo más capaz que el de los otros subagentes.',
            en: 'Giving `comparison-writer` a more capable model than the other subagents have.',
          },
          correct: false,
          why: {
            es: 'Un modelo más capaz recibiría la misma frase sin multas. El dato se perdió antes de que `comparison-writer` empezara.',
            en: 'A more capable model would get the same sentence without the fines. The fact was lost before `comparison-writer` started.',
          },
        },
      ],
    },
    {
      id: 'practice-rejected-call',
      type: 'single',
      objective: 'configure-subagents',
      prompt: {
        es: 'Una emisora de radio define tres subagentes para preparar entrevistas. Su aplicación rechaza cualquier herramienta que no esté en `allowedTools`, donde aparecen `Read` y `WebSearch`. El coordinador termina haciendo todo solo, y el registro muestra que su llamada para lanzar un subagente fue rechazada. ¿Qué falta?',
        en: 'A radio station defines three subagents to prepare interviews. Its application rejects any tool that isn’t in `allowedTools`, which lists `Read` and `WebSearch`. The coordinator ends up doing everything itself, and the log shows that its call to launch a subagent was rejected. What is missing?',
      },
      hint: {
        es: 'Un subagente también se lanza con una herramienta.',
        en: 'Launching a subagent takes a tool too.',
      },
      options: [
        {
          id: 'task-tool',
          text: {
            es: 'La herramienta `Task` (hoy `Agent`) en la lista `allowedTools`.',
            en: 'The `Task` tool (now `Agent`) in the `allowedTools` list.',
          },
          correct: true,
          why: {
            es: 'Lanzar un subagente es llamar a esa herramienta, y esta aplicación rechaza lo que no está en la lista. Mientras falte, las tres definiciones no se usan.',
            en: 'Launching a subagent means calling that tool, and this application rejects whatever isn’t on the list. As long as it is missing, the three definitions go unused.',
          },
        },
        {
          id: 'subagent-names',
          text: {
            es: 'Los nombres de los tres subagentes en la lista `allowedTools`.',
            en: 'The names of the three subagents in the `allowedTools` list.',
          },
          correct: false,
          why: {
            es: 'Esa lista lleva nombres de herramientas. El nombre del subagente va dentro de la llamada, junto con su encargo.',
            en: 'That list holds the names of tools. The subagent’s name goes inside the call, along with its brief.',
          },
        },
        {
          id: 'own-tools',
          text: {
            es: 'El campo `tools` en la definición de cada subagente.',
            en: 'The `tools` field in each subagent’s definition.',
          },
          correct: false,
          why: {
            es: 'Ese campo limita lo que un subagente usa cuando ya está trabajando. Aquí ninguno llegó a empezar.',
            en: 'That field limits what a subagent uses once it is working. Here none of them ever started.',
          },
        },
        {
          id: 'delegate-order',
          text: {
            es: 'Una instrucción al coordinador para que delegue cada entrevista.',
            en: 'An instruction telling the coordinator to delegate each interview.',
          },
          correct: false,
          why: {
            es: 'El coordinador ya quiso delegar, y la aplicación rechazó la llamada. Si lo intenta otra vez, recibirá el mismo rechazo.',
            en: 'The coordinator already tried to delegate, and the application rejected the call. If it tries again, it will get the same rejection.',
          },
        },
      ],
    },
    {
      id: 'practice-what-waits',
      type: 'single',
      objective: 'launch-in-parallel',
      prompt: {
        es: 'Una cadena de panaderías quiere renovar su menú. `price-finder` compara los precios de la competencia, `review-reader` resume las reseñas de los clientes y `menu-writer` propone el menú a partir de esos dos resultados. ¿Cómo conviene que el coordinador los lance?',
        en: 'A chain of bakeries wants to renew its menu. `price-finder` compares competitors’ prices, `review-reader` sums up customer reviews, and `menu-writer` proposes the menu from those two results. How should the coordinator launch them?',
      },
      hint: {
        es: 'Busque cuál necesita algo que todavía no existe.',
        en: 'Look for the one that needs something that doesn’t exist yet.',
      },
      options: [
        {
          id: 'two-then-one',
          text: {
            es: 'Los dos primeros en una respuesta y `menu-writer` en otra posterior, con sus resultados.',
            en: 'The first two in one response, and `menu-writer` in a later one, with their results.',
          },
          correct: true,
          why: {
            es: 'Los dos primeros no dependen uno del otro y pueden trabajar a la vez. El encargo de `menu-writer` se escribe después, cuando ya hay precios y reseñas que copiar en él.',
            en: 'The first two don’t depend on each other and can work at the same time. The brief for `menu-writer` is written afterward, once there are prices and reviews to copy into it.',
          },
        },
        {
          id: 'all-at-once',
          text: {
            es: 'Los tres en una sola respuesta, para tener el menú lo antes posible.',
            en: 'All three in a single response, to have the menu as early as possible.',
          },
          correct: false,
          why: {
            es: '`menu-writer` empezaría sin precios ni reseñas, porque todavía no existen. Propondría un menú con lo que se le ocurra.',
            en: '`menu-writer` would start without prices or reviews, because they don’t exist yet. It would propose whatever menu it came up with.',
          },
        },
        {
          id: 'one-by-one',
          text: {
            es: 'Uno por respuesta, en ese orden, para que cada uno empiece cuando el anterior entregue.',
            en: 'One per response, in that order, so that each starts when the one before has finished.',
          },
          correct: false,
          why: {
            es: 'El menú saldría bien, pero `review-reader` esperaría sin necesidad. No usa nada de lo que encuentra `price-finder`, así que los dos pueden ir juntos.',
            en: 'The menu would come out fine, but `review-reader` would wait for nothing. It uses none of what `price-finder` finds, so the two can go together.',
          },
        },
        {
          id: 'told-to-wait',
          text: {
            es: 'Los tres en una sola respuesta, con la orden a `menu-writer` de esperar a los otros dos.',
            en: 'All three in a single response, with an order for `menu-writer` to wait for the other two.',
          },
          correct: false,
          why: {
            es: 'Esperar no hace que los resultados lleguen a su ventana. Vuelven al coordinador, y el encargo de `menu-writer` ya se habría escrito sin ellos.',
            en: 'Waiting doesn’t bring the results into its window. They go back to the coordinator, and the brief for `menu-writer` would already have been written without them.',
          },
        },
      ],
    },
    {
      id: 'practice-pile-of-links',
      type: 'single',
      objective: 'pass-findings',
      prompt: {
        es: 'Una consultora estudia el precio del café. `market-searcher` devuelve seis párrafos y, al final, una lista con doce enlaces. El coordinador copia todo en el encargo de `report-writer`. Las cifras del informe son correctas, pero la mitad lleva el enlace de otra cifra. ¿Qué cambio corrige la causa?',
        en: 'A consulting firm studies the price of coffee. `market-searcher` returns six paragraphs and, at the end, a list of twelve links. The coordinator copies all of it into the brief for `report-writer`. The figures in the report are right, but half of them carry another figure’s link. Which change fixes the cause?',
      },
      hint: {
        es: '¿Puede alguien saber, con esa lista, qué enlace va con qué cifra?',
        en: 'With that list, can anyone tell which link goes with which figure?',
      },
      options: [
        {
          id: 'record-per-finding',
          text: {
            es: 'Que `market-searcher` devuelva cada cifra en un campo y su enlace en otro, al lado.',
            en: 'Have `market-searcher` return each figure in one field and its link in another, beside it.',
          },
          correct: true,
          why: {
            es: 'Así cada cifra viaja unida a su fuente, y `report-writer` copia el enlace que le corresponde. Con la lista al final tenía que adivinar cuál iba con cuál.',
            en: 'That way each figure travels with its own source, and `report-writer` copies the link that belongs to it. With the list at the end, it had to guess which went with which.',
          },
        },
        {
          id: 'search-again',
          text: {
            es: 'Que `report-writer` busque en la web una página que confirme cada cifra antes de citarla.',
            en: 'Have `report-writer` search the web for a page that confirms each figure before it cites one.',
          },
          correct: false,
          why: {
            es: 'Encontraría páginas que dicen algo parecido, quizá no la que dio la cifra. `market-searcher` sabía cuál era y no lo dejó dicho.',
            en: 'It would find pages that say something similar, perhaps not the one that gave the figure. `market-searcher` knew which page it was and didn’t say so.',
          },
        },
        {
          id: 'tidy-list',
          text: {
            es: 'Que `market-searcher` ordene los enlaces por fecha y quite los repetidos.',
            en: 'Have `market-searcher` sort the links by date and remove the repeated ones.',
          },
          correct: false,
          why: {
            es: 'La lista quedaría más ordenada y seguiría sin decir qué cifra salió de cada enlace.',
            en: 'The list would be tidier and still wouldn’t say which figure came from each link.',
          },
        },
        {
          id: 'warn-writer',
          text: {
            es: 'Que el encargo pida a `report-writer` mucho cuidado con los enlaces.',
            en: 'Have the brief ask `report-writer` to be very careful with the links.',
          },
          correct: false,
          why: {
            es: 'El cuidado no le dice cuál es el enlace correcto. Seguiría con seis párrafos por un lado y doce enlaces por otro.',
            en: 'Care doesn’t tell it which link is the right one. It would still have six paragraphs on one side and twelve links on the other.',
          },
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'quiz-yards',
      type: 'single',
      objective: 'explain-blank-start',
      prompt: {
        es: 'En una tienda de telas, las instrucciones del coordinador dicen que toda medida va en metros. El coordinador cumple la regla, pero `stock-checker`, uno de sus subagentes, devuelve las existencias en yardas, como están en el almacén. ¿Qué explica la diferencia?',
        en: 'In a fabric store, the coordinator’s instructions say that every measurement is in meters. The coordinator follows the rule, but `stock-checker`, one of its subagents, returns the stock in yards, the way the warehouse keeps it. What explains the difference?',
      },
      options: [
        {
          id: 'not-inherited',
          text: {
            es: 'La regla está solo en las instrucciones del coordinador, y el subagente no las recibe.',
            en: 'The rule is only in the coordinator’s instructions, and the subagent doesn’t get those.',
          },
          correct: true,
          why: {
            es: 'Un subagente trabaja con su propio prompt del sistema y con su encargo. La regla de los metros tiene que estar en uno de los dos.',
            en: 'A subagent works from its own system prompt and its brief. The rule about meters has to be in one of the two.',
          },
        },
        {
          id: 'rule-too-low',
          text: {
            es: 'La regla está al final de las instrucciones del coordinador, y llega al subagente con poco peso.',
            en: 'The rule is at the end of the coordinator’s instructions, and reaches the subagent with little weight.',
          },
          correct: false,
          why: {
            es: 'Al subagente no le llega ninguna parte de esas instrucciones. Subir la regla de lugar no cambiaría lo que ve.',
            en: 'No part of those instructions reaches the subagent. Moving the rule up wouldn’t change what it sees.',
          },
        },
        {
          id: 'wrong-subagent',
          text: {
            es: 'El coordinador llamó al que no era, porque la `description` no habla de unidades.',
            en: 'The coordinator called the wrong one, because the `description` doesn’t mention units.',
          },
          correct: false,
          why: {
            es: 'Llamó al correcto, que devolvió las existencias. La `description` sirve para elegir a quién llamar, no para decirle en qué unidad contestar.',
            en: 'It called the right one, which returned the stock. The `description` is for choosing whom to call, not for telling it which unit to answer in.',
          },
        },
        {
          id: 'no-converter',
          text: {
            es: '`stock-checker` no tiene una herramienta para convertir yardas en metros.',
            en: '`stock-checker` has no tool for converting yards into meters.',
          },
          correct: false,
          why: {
            es: 'Nadie le dijo que hacía falta convertir. Con la herramienta y sin la regla, seguiría devolviendo yardas.',
            en: 'Nobody told it that converting was needed. With the tool and without the rule, it would still return yards.',
          },
        },
      ],
    },
    {
      id: 'quiz-shipwreck',
      type: 'single',
      objective: 'pass-findings',
      prompt: {
        es: 'Una productora prepara un documental sobre un naufragio. Un subagente abrió 90 páginas web y devolvió 14 hallazgos. Otro leyó tres diarios de a bordo y devolvió 9. Todos traen su fuente. El coordinador va a llamar a `script-writer`, y el guion debe citar cada dato. ¿Qué debe llevar el encargo?',
        en: 'A production company is preparing a documentary about a shipwreck. One subagent opened 90 web pages and returned 14 findings. Another read three ship’s logs and returned 9. All of them come with their source. The coordinator is about to call `script-writer`, and the script must cite every fact. What should the brief carry?',
      },
      options: [
        {
          id: 'all-findings',
          text: {
            es: 'Los 23 hallazgos completos, cada uno con su enlace o con su diario y página.',
            en: 'All 23 findings in full, each with its link or with its logbook and page.',
          },
          correct: true,
          why: {
            es: '`script-writer` recibe así todo lo que necesita para escribir y citar, sin repetir la investigación. Lo que no esté en el encargo no existe para él.',
            en: 'This gives `script-writer` everything it needs to write and cite, without redoing the research. Whatever isn’t in the brief doesn’t exist for it.',
          },
        },
        {
          id: 'main-ideas',
          text: {
            es: 'Un párrafo con las ideas principales, para que el guion no se disperse.',
            en: 'One paragraph with the main ideas, so that the script stays focused.',
          },
          correct: false,
          why: {
            es: 'En el resumen se pierden fechas, nombres y fuentes, y el guion tiene que citar cada dato. La meta se puede decir aparte, sin recortar los hallazgos.',
            en: 'Dates, names and sources get lost in the summary, and the script has to cite every fact. The goal can be stated separately, without trimming the findings.',
          },
        },
        {
          id: 'originals',
          text: {
            es: 'Las 90 direcciones y los tres diarios, para que trabaje con los originales.',
            en: 'The 90 addresses and the three logs, so that it works from the originals.',
          },
          correct: false,
          why: {
            es: 'Repetiría el trabajo de los otros dos y llenaría su ventana con páginas que no aportaron nada. Los hallazgos ya salieron de esos originales.',
            en: 'It would repeat the work of the other two and fill its window with pages that added nothing. The findings already came from those originals.',
          },
        },
        {
          id: 'point-to-conversation',
          text: {
            es: 'La orden de usar los 23 hallazgos que están en la conversación del coordinador.',
            en: 'An order to use the 23 findings that are in the coordinator’s conversation.',
          },
          correct: false,
          why: {
            es: '`script-writer` no puede abrir esa conversación. Nombrar los hallazgos sin copiarlos lo deja sin ningún dato.',
            en: '`script-writer` can’t open that conversation. Mentioning the findings without copying them leaves it with no facts at all.',
          },
        },
      ],
    },
    {
      id: 'quiz-missing-article',
      type: 'single',
      objective: 'pass-findings',
      prompt: {
        es: 'Un sindicato de pescadores prepara una guía sobre cuatro leyes. `law-reader` las lee y devuelve cinco párrafos correctos, sin decir de qué ley ni de qué artículo salió cada uno. El coordinador los pasa completos a `guide-writer`, que cita «la ley vigente». El sindicato quiere citas exactas. ¿Qué conviene corregir primero?',
        en: 'A fishers’ union is preparing a guide to four laws. `law-reader` reads them and returns five correct paragraphs, without saying which law or article each one came from. The coordinator passes them on in full to `guide-writer`, which cites “current law”. The union wants exact citations. What should it fix first?',
      },
      options: [
        {
          id: 'reader-brief',
          text: {
            es: 'El encargo de `law-reader`, para que devuelva cada hallazgo con su ley y su artículo.',
            en: 'The brief for `law-reader`, so that it returns each finding with its law and article.',
          },
          correct: true,
          why: {
            es: 'La fuente se pierde ahí: `law-reader` la tenía a la vista y nadie le pidió que la diera. Los agentes que vienen después solo pueden citar lo que les llega.',
            en: 'The source is lost there: `law-reader` had it in view, and nobody asked for it. The agents that come later can cite only what reaches them.',
          },
        },
        {
          id: 'writer-brief',
          text: {
            es: 'El encargo de `guide-writer`, para que agregue la ley y el artículo de cada párrafo.',
            en: 'The brief for `guide-writer`, so that it adds the law and article of each paragraph.',
          },
          correct: false,
          why: {
            es: '`guide-writer` no leyó las leyes. Si le exigen un artículo que no tiene, puede inventar uno que suene bien.',
            en: '`guide-writer` didn’t read the laws. If it is told to give an article it doesn’t have, it may make up one that sounds right.',
          },
        },
        {
          id: 'coordinator-fills-in',
          text: {
            es: 'Las instrucciones del coordinador, para que complete las citas antes de pasarlos.',
            en: 'The coordinator’s instructions, so that it completes the citations before passing them on.',
          },
          correct: false,
          why: {
            es: 'El coordinador recibió los mismos cinco párrafos sin fuente. No tiene con qué completar las citas.',
            en: 'The coordinator got the same five paragraphs with no source. It has nothing to complete the citations with.',
          },
        },
        {
          id: 'writer-tools',
          text: {
            es: 'Las herramientas de `guide-writer`, para que busque cada párrafo en las cuatro leyes.',
            en: 'The tools of `guide-writer`, so that it looks up each paragraph in the four laws.',
          },
          correct: false,
          why: {
            es: 'Leería las leyes por segunda vez y tendría que deducir de qué artículo salió cada párrafo. `law-reader` ya lo sabía cuando los escribió.',
            en: 'It would read the laws a second time and have to work out which article each paragraph came from. `law-reader` already knew when it wrote them.',
          },
        },
      ],
    },
    {
      id: 'quiz-best-brief',
      type: 'single',
      objective: 'set-goals',
      prompt: {
        es: 'Una cadena de ópticas quiere comparar la garantía que dan otras cinco. Los sitios web cambian a menudo y algunos no publican ese dato. ¿Qué encargo sirve mejor al subagente que va a investigar?',
        en: 'A chain of opticians wants to compare the warranty that five others give. Their websites change often, and some don’t publish that information. Which brief serves the subagent that will do the research best?',
      },
      options: [
        {
          id: 'goal-sources-gaps',
          text: {
            es: '«Averigüe qué cubre y cuánto dura la garantía de estas cinco ópticas. Use datos oficiales y diga cuáles no los publican».',
            en: '“Find out what the warranty of these five chains covers and for how long. Use official data, and say which ones don’t publish it.”',
          },
          correct: true,
          why: {
            es: 'Dice qué hace falta saber, qué fuentes valen y qué hacer cuando falta un dato. Si un sitio cambió, el subagente puede buscar la garantía en otra página oficial.',
            en: 'It says what has to be known, which sources count and what to do when a fact is missing. If a site has changed, the subagent can look for the warranty on another official page.',
          },
        },
        {
          id: 'click-by-click',
          text: {
            es: '«Abra los cinco sitios de esta lista, pulse Servicios y luego Garantía, y copie el segundo párrafo de cada página».',
            en: '“Open the five sites on this list, click Services and then Warranty, and copy the second paragraph of each page.”',
          },
          correct: false,
          why: {
            es: 'Sirve mientras nadie cambie los menús, y estos sitios cambian a menudo. Tampoco dice qué hacer si el segundo párrafo habla de otra cosa.',
            en: 'It works as long as nobody changes the menus, and these sites change often. Nor does it say what to do if the second paragraph is about something else.',
          },
        },
        {
          id: 'anything-useful',
          text: {
            es: '«Investigue las garantías de la competencia y traiga todo lo que le parezca útil para nosotros».',
            en: '“Research our competitors’ warranties and bring back everything you think is useful to us.”',
          },
          correct: false,
          why: {
            es: 'Deja libre el camino y también el resultado. El subagente no sabe qué comparar, qué fuentes valen ni cuándo ha terminado.',
            en: 'It leaves the route open, and the result too. The subagent doesn’t know what to compare, which sources count or when it has finished.',
          },
        },
        {
          id: 'urgent-tone',
          text: {
            es: '«Necesitamos con urgencia las cinco garantías. Es muy importante que no haya ningún error y que no falte ninguna».',
            en: '“We urgently need the five warranties. It is very important that there are no mistakes and that none is missing.”',
          },
          correct: false,
          why: {
            es: 'Exige que no falte ninguna, y algunas ópticas no publican el dato. Como no dice qué hacer en ese caso, empuja a rellenar el hueco.',
            en: 'It demands that none is missing, and some chains don’t publish the information. Since it doesn’t say what to do then, it pushes the subagent to fill the gap.',
          },
        },
      ],
    },
    {
      id: 'quiz-forum-figures',
      type: 'single',
      objective: 'set-goals',
      prompt: {
        es: 'Un fabricante de carpas encarga a un subagente: «Averigüe cuántos años dura la tela de las tres marcas más vendidas». Las cifras que recibe son de comentarios de un foro, y el subagente no lo aclara. La búsqueda funcionó sin fallos. ¿Qué conviene agregar al encargo?',
        en: 'A tent manufacturer gives a subagent this brief: “Find out how many years the fabric of the three best-selling brands lasts.” The figures it gets come from comments on a forum, and the subagent doesn’t say so. The search ran without errors. What should be added to the brief?',
      },
      options: [
        {
          id: 'quality-criteria',
          text: {
            es: 'Qué fuentes valen como prueba y qué responder si no encuentra ninguna.',
            en: 'Which sources count as evidence, and what to answer if it finds none.',
          },
          correct: true,
          why: {
            es: 'El encargo tenía una meta y le faltaban criterios de calidad. Sin ellos, un comentario de foro responde a la pregunta tan bien como un ensayo de laboratorio.',
            en: 'The brief had a goal and lacked quality criteria. Without them, a forum comment answers the question as well as a laboratory test.',
          },
        },
        {
          id: 'exact-searches',
          text: {
            es: 'Las búsquedas exactas que debe escribir y en qué orden abrir los resultados.',
            en: 'The exact searches to type, and the order in which to open the results.',
          },
          correct: false,
          why: {
            es: 'El resultado dependería de acertar con las búsquedas de antemano. Si llevan otra vez al foro, el subagente seguirá sin saber que esa fuente no vale.',
            en: 'The result would depend on guessing the right searches beforehand. If they lead to the forum again, the subagent still won’t know that source doesn’t count.',
          },
        },
        {
          id: 'more-pages',
          text: {
            es: 'La orden de abrir diez páginas por marca antes de contestar.',
            en: 'An order to open ten pages per brand before it answers.',
          },
          correct: false,
          why: {
            es: 'Diez páginas del mismo foro siguen siendo opiniones. Falta decir qué clase de fuente sirve, no cuántas abrir.',
            en: 'Ten pages of the same forum are still opinions. What is missing is the kind of source that counts, not how many to open.',
          },
        },
        {
          id: 'study-purpose',
          text: {
            es: 'El motivo del estudio y quién va a leerlo, para que tenga más contexto.',
            en: 'The reason for the study and who will read it, to give it more context.',
          },
          correct: false,
          why: {
            es: 'Sigue sin decirle que un comentario de foro no vale como prueba. El motivo y el lector ayudan a elegir qué contar, y conviene darlos además de los criterios.',
            en: 'It still doesn’t tell the subagent that a forum comment doesn’t count as evidence. The reason and the reader help it choose what to report, and are worth giving along with the criteria.',
          },
        },
      ],
    },
    {
      id: 'quiz-only-reads',
      type: 'single',
      objective: 'configure-subagents',
      prompt: {
        es: 'Una notaría tiene un subagente, `deed-reader`, que compara escrituras. Su definición tiene `description` y un `prompt` que dice «Solo lea, no cambie nada». No tiene `tools`. La semana pasada, el subagente cambió una fecha en un archivo. ¿Qué cambio en la definición le quita la posibilidad de editar?',
        en: 'A notary’s office has a subagent, `deed-reader`, that compares deeds. Its definition has a `description` and a `prompt` that says “Only read, change nothing.” It has no `tools`. Last week the subagent changed a date in a file. Which change to the definition takes away its ability to edit?',
      },
      options: [
        {
          id: 'reading-tools',
          text: {
            es: 'Agregar `tools` con `Read`, `Grep` y `Glob`, que sirven para leer y buscar.',
            en: 'Adding `tools` with `Read`, `Grep` and `Glob`, which read and search.',
          },
          correct: true,
          why: {
            es: 'Sin `tools`, el subagente hereda las herramientas disponibles para subagentes, incluidas las que escriben archivos. Con esa lista solo puede leer y buscar.',
            en: 'Without `tools`, the subagent inherits the tools available to subagents, including the ones that write files. With that list it can only read and search.',
          },
        },
        {
          id: 'firmer-prompt',
          text: {
            es: 'Repetir en el `prompt`, al principio y al final, que jamás modifique un archivo.',
            en: 'Repeating in the `prompt`, at the start and the end, never to modify a file.',
          },
          correct: false,
          why: {
            es: 'El `prompt` ya lo pedía y el archivo cambió. Una instrucción más firme puede ayudar, pero deja las herramientas de edición a su alcance.',
            en: 'The `prompt` already asked for that, and the file changed. A firmer instruction may help, but it leaves the editing tools within reach.',
          },
        },
        {
          id: 'read-only-description',
          text: {
            es: 'Cambiar la `description` por «Subagente de solo lectura».',
            en: 'Changing the `description` to “Read-only subagent”.',
          },
          correct: false,
          why: {
            es: 'La `description` ayuda al coordinador a decidir cuándo llamarlo. No le quita ninguna herramienta.',
            en: 'The `description` helps the coordinator decide when to call it. It doesn’t take any tool away.',
          },
        },
        {
          id: 'different-model',
          text: {
            es: 'Agregar un `model` más capaz, que siga mejor las instrucciones.',
            en: 'Adding a more capable `model`, which follows instructions better.',
          },
          correct: false,
          why: {
            es: 'Otro modelo tendría las mismas herramientas. Que siga mejor las instrucciones no le quita la posibilidad de editar.',
            en: 'Another model would have the same tools. Following instructions better doesn’t take away its ability to edit.',
          },
        },
      ],
    },
    {
      id: 'quiz-same-description',
      type: 'single',
      objective: 'configure-subagents',
      prompt: {
        es: 'Una fábrica de cereales tiene un subagente que busca alérgenos y otro que calcula nutrientes. Los dos tienen la misma `description`: «Revisa recetas». El coordinador llama a menudo al que no corresponde. Cuando llama al correcto, el resultado es bueno. ¿Qué conviene cambiar primero?',
        en: 'A cereal factory has one subagent that looks for allergens and another that calculates nutrients. Both have the same `description`: “Reviews recipes.” The coordinator often calls the wrong one. When it calls the right one, the result is good. What should change first?',
      },
      options: [
        {
          id: 'distinct-descriptions',
          text: {
            es: 'La `description` de cada uno, para que diga qué revisa y cuándo usarlo.',
            en: 'The `description` of each, to say what it reviews and when to use it.',
          },
          correct: true,
          why: {
            es: 'El coordinador lee la `description` para elegir, y ahora las dos dicen lo mismo. El trabajo de cada subagente ya sale bien.',
            en: 'The coordinator reads the `description` to choose, and right now both say the same. The work of each subagent is already good.',
          },
        },
        {
          id: 'refuse-in-prompt',
          text: {
            es: 'El `prompt` de cada uno, para que devuelva sin revisar lo que no le toca.',
            en: 'The `prompt` of each, so that it sends back unreviewed whatever isn’t its job.',
          },
          correct: false,
          why: {
            es: 'El coordinador elige por la `description`, no por el `prompt`, así que seguiría equivocándose. Cada error costaría además una llamada de ida y vuelta.',
            en: 'The coordinator chooses by the `description`, not by the `prompt`, so it would keep getting it wrong. Each mistake would also cost a call there and back.',
          },
        },
        {
          id: 'one-for-both',
          text: {
            es: 'La cantidad de subagentes, para que uno solo haga las dos revisiones.',
            en: 'The number of subagents, so that a single one does both reviews.',
          },
          correct: false,
          why: {
            es: 'Evita elegir mal, pero junta dos trabajos que hoy salen bien por separado. Dos descripciones claras corrigen la causa con menos cambios.',
            en: 'It avoids the wrong choice, but it merges two jobs that work well apart. Two clear descriptions fix the cause with fewer changes.',
          },
        },
        {
          id: 'separate-tools',
          text: {
            es: 'Las `tools` de cada uno, para que no compartan ninguna.',
            en: 'The `tools` of each, so that they have none in common.',
          },
          correct: false,
          why: {
            es: 'El coordinador elige por la `description`, así que las herramientas en común no explican la confusión. Además, los dos necesitan leer la receta.',
            en: 'The coordinator chooses by the `description`, so the tools in common don’t explain the mix-up. Besides, both need to read the recipe.',
          },
        },
      ],
    },
    {
      id: 'quiz-three-studies',
      type: 'single',
      objective: 'launch-in-parallel',
      prompt: {
        es: 'Una inmobiliaria pide tres estudios de un barrio: transporte, escuelas y comercios. Ninguno usa datos de otro. El coordinador llama a un subagente, espera su resultado y, en la respuesta siguiente, llama al que sigue. Cada estudio tarda 7 minutos, 21 en total. ¿Qué cambio acorta más la espera sin perder contenido?',
        en: 'A real estate agency asks for three studies of a neighborhood: transport, schools and shops. None of them uses another’s data. The coordinator calls one subagent, waits for its result and, in the next response, calls the next. Each study takes 7 minutes, 21 in all. Which change shortens the wait most without losing content?',
      },
      options: [
        {
          id: 'three-calls-one-response',
          text: {
            es: 'Que el coordinador haga las tres llamadas en una sola respuesta.',
            en: 'Have the coordinator make the three calls in a single response.',
          },
          correct: true,
          why: {
            es: 'Los tres trabajan a la vez, y la espera se acerca a la del más lento, unos 7 minutos. Se puede porque ninguno necesita el resultado de otro.',
            en: 'All three work at the same time, and the wait comes close to that of the slowest, about 7 minutes. It works because none of them needs another’s result.',
          },
        },
        {
          id: 'one-subagent',
          text: {
            es: 'Que un solo subagente reciba los tres estudios en un mismo encargo.',
            en: 'Have a single subagent get all three studies in the same brief.',
          },
          correct: false,
          why: {
            es: 'Haría los tres estudios uno tras otro en su propia conversación, y los minutos se seguirían sumando. Además, los tres temas ocuparían una misma ventana.',
            en: 'It would do the three studies one after another in its own conversation, and the minutes would still add up. All three topics would also fill the same window.',
          },
        },
        {
          id: 'brief-in-one-line',
          text: {
            es: 'Que los tres encargos tengan una línea, para que empiecen antes.',
            en: 'Cut the three briefs to one line, so that they get started sooner.',
          },
          correct: false,
          why: {
            es: 'Los minutos se van en investigar, no en leer el encargo, y las tres esperas se seguirían sumando. Además, se perderían los criterios.',
            en: 'The minutes go into the research, not into reading the brief, and the three waits would still add up. The criteria would be lost too.',
          },
        },
        {
          id: 'fixed-steps',
          text: {
            es: 'Que cada encargo dé los pasos exactos, para no perder tiempo eligiendo.',
            en: 'Have each brief give the exact steps, so that no time is lost choosing.',
          },
          correct: false,
          why: {
            es: 'Quizá ahorre algún minuto en cada estudio, pero seguirían uno detrás de otro. Además, pierden la posibilidad de cambiar de camino si algo falla.',
            en: 'It may save a minute in each study, but they would still run one after another. The subagents also lose the chance to change course if something fails.',
          },
        },
      ],
    },
  ],
  flashcards: [
    {
      id: 'card-what-it-gets',
      front: {
        es: '¿Qué le pasa el coordinador a un subagente?',
        en: 'What does the coordinator pass to a subagent?',
      },
      back: {
        es: 'Solo el texto de su encargo. La conversación, los resultados y las instrucciones del coordinador se quedan con él.',
        en: 'Only the text of its brief. The coordinator’s conversation, results and instructions stay behind.',
      },
    },
    {
      id: 'card-second-call',
      front: {
        es: 'El coordinador llama otra vez al mismo subagente. ¿Qué recuerda este?',
        en: 'The coordinator calls the same subagent again. What does it remember?',
      },
      back: {
        es: 'Nada. La llamada nueva abre otra ventana, y el encargo tiene que traer lo anterior.',
        en: 'Nothing. The new call opens another window, and the brief has to bring what came before.',
      },
    },
    {
      id: 'card-task-tool',
      front: {
        es: 'Según la guía del examen, ¿qué necesita un coordinador para lanzar subagentes?',
        en: 'According to the exam guide, what does a coordinator need to launch subagents?',
      },
      back: {
        es: 'La herramienta `Task` en `allowedTools`. En las versiones actuales se llama `Agent`.',
        en: 'The `Task` tool in `allowedTools`. In current versions it is called `Agent`.',
      },
    },
    {
      id: 'card-definition',
      front: {
        es: '¿Qué hacen `description`, `prompt` y `tools` en un `AgentDefinition`?',
        en: 'What do `description`, `prompt` and `tools` do in an `AgentDefinition`?',
      },
      back: {
        es: '`description` dice cuándo usar el subagente, `prompt` es su prompt del sistema y `tools` limita sus herramientas.',
        en: '`description` says when to use the subagent, `prompt` is its system prompt, and `tools` limits its tools.',
      },
    },
    {
      id: 'card-metadata',
      front: {
        es: '¿Por qué se separan el contenido y los metadatos de un hallazgo?',
        en: 'Why keep a finding’s content apart from its metadata?',
      },
      back: {
        es: 'Para que la fuente (URL, documento, página) llegue intacta aunque el texto se reescriba.',
        en: 'So that the source (URL, document, page) arrives intact even if the text is rewritten.',
      },
    },
    {
      id: 'card-goals',
      front: {
        es: '¿Qué gana un subagente con una meta y criterios en lugar de pasos?',
        en: 'What does a subagent gain from a goal and criteria instead of steps?',
      },
      back: {
        es: 'Puede cambiar de camino ante un imprevisto y sabe cuándo el resultado es bueno.',
        en: 'It can change course when something unexpected happens, and it knows when the result is good.',
      },
    },
    {
      id: 'card-parallel',
      front: {
        es: '¿Cómo lanza un coordinador varios subagentes en paralelo?',
        en: 'How does a coordinator launch several subagents in parallel?',
      },
      back: {
        es: 'Con varias llamadas en una sola respuesta, si ninguno necesita el resultado de otro.',
        en: 'With several calls in a single response, if none of them needs another’s result.',
      },
    },
    {
      id: 'card-fork',
      front: {
        es: '¿En qué se diferencia una bifurcación (fork) de un subagente nuevo?',
        en: 'How is a fork different from a new subagent?',
      },
      back: {
        es: 'La bifurcación empieza con una copia de la conversación. El subagente empieza en blanco.',
        en: 'The fork starts with a copy of the conversation. The subagent starts blank.',
      },
    },
  ],
}
