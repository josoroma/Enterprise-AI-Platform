import type { Lesson } from '@/lib/content/schema'

const LISTS_BY_ROLE = {
  es: `const TOOLS = {
  searcher: [searchWeb, readPage, findPerson, searchArchive],
  analyst: [
    readPdf, queryDatabase, extractTable, compareFiles, summarizeFile,
  ],
  // El redactor ya no tiene con qué buscar en la web
  writer: [askCoordinator, writeSection, submitArticle],
}

const response = await client.messages.create({
  model: MODEL,
  max_tokens: 4096,
  system: WRITER_PROMPT,
  tools: TOOLS.writer,
  messages,
})`,
  en: `const TOOLS = {
  searcher: [searchWeb, readPage, findPerson, searchArchive],
  analyst: [
    readPdf, queryDatabase, extractTable, compareFiles, summarizeFile,
  ],
  // The writer no longer has anything to search the web with
  writer: [askCoordinator, writeSection, submitArticle],
}

const response = await client.messages.create({
  model: MODEL,
  max_tokens: 4096,
  system: WRITER_PROMPT,
  tools: TOOLS.writer,
  messages,
})`,
}

const CONSTRAINED_TOOL = {
  es: `// Antes: acepta cualquier consulta
const queryDatabase = async (input: { sql: string }) =>
  database.query(input.sql)

// Ahora: una pregunta fija, con un código revisado
const getProjectCosts = async (input: { project_id: string }) => {
  if (!/^OP-\\d{4}$/.test(input.project_id))
    return { is_error: true, content: 'Envíe un código como OP-0412.' }
  return database.query(COSTS_BY_YEAR, [input.project_id])
}`,
  en: `// Before: it accepts any query
const queryDatabase = async (input: { sql: string }) =>
  database.query(input.sql)

// Now: one fixed question, with a code that gets checked
const getProjectCosts = async (input: { project_id: string }) => {
  if (!/^OP-\\d{4}$/.test(input.project_id))
    return { is_error: true, content: 'Send a code like OP-0412.' }
  return database.query(COSTS_BY_YEAR, [input.project_id])
}`,
}

const FORCED_THEN_AUTO = {
  es: `const tools = [readReportCard, findRelatedStories, addLocation]

// Primera solicitud: solo puede llamar a read_report_card
const first = await client.messages.create({
  model: MODEL,
  max_tokens: 1024,
  tools,
  tool_choice: { type: 'tool', name: 'read_report_card' },
  messages,
})

// Agrega la respuesta de Claude y el resultado de la llamada
messages.push(...(await runTools(first)))

// Desde aquí, Claude decide qué falta
const second = await client.messages.create({
  model: MODEL,
  max_tokens: 1024,
  tools,
  tool_choice: { type: 'auto' },
  messages,
})`,
  en: `const tools = [readReportCard, findRelatedStories, addLocation]

// First request: it can only call read_report_card
const first = await client.messages.create({
  model: MODEL,
  max_tokens: 1024,
  tools,
  tool_choice: { type: 'tool', name: 'read_report_card' },
  messages,
})

// Adds Claude’s response and the result of the call
messages.push(...(await runTools(first)))

// From here on, Claude decides what is missing
const second = await client.messages.create({
  model: MODEL,
  max_tokens: 1024,
  tools,
  tool_choice: { type: 'auto' },
  messages,
})`,
}

export const SHARING_OUT_TOOLS: Lesson = {
  id: 'sharing-out-tools',
  title: {
    es: 'Cada agente con pocas herramientas: las de su papel',
    en: 'A few tools for each agent: the ones its role needs',
  },
  summary: {
    es: 'Un agente que escribe noticias se puso a buscar datos por su cuenta y una fecha salió mal. Al terminar sabrá repartir las herramientas entre varios agentes, decidir cuándo uno merece una más y hacer que Claude llame a una herramienta cuando su programa espera esa llamada.',
    en: 'An agent that writes news stories went looking for facts on its own, and a date came out wrong. By the end you’ll be able to share out tools among several agents, decide when one of them should get an extra one, and make Claude call a tool when your program is waiting for it.',
  },
  minutes: 30,
  reviewed: '2026-12-16',
  objectives: [
    {
      id: 'spot-overload',
      text: {
        es: 'Reconocer cuándo un agente falla porque tiene demasiadas herramientas o porque tiene las de otro papel.',
        en: 'Recognize when an agent fails because it has too many tools, or tools that belong to another role.',
      },
      tasks: ['2.3'],
      sections: ['a-writer-that-searches', 'share-out-the-tools'],
    },
    {
      id: 'share-by-role',
      text: {
        es: 'Repartir las herramientas por papel y decidir cuándo un agente merece una más.',
        en: 'Share out tools by role and decide when an agent should get one more.',
      },
      tasks: ['2.3'],
      sections: ['share-out-the-tools', 'one-more-and-narrow'],
    },
    {
      id: 'constrain-tool',
      text: {
        es: 'Cambiar una herramienta general por una limitada, que revise en su código lo que recibe.',
        en: 'Replace a general tool with a constrained one that checks what it receives in its own code.',
      },
      tasks: ['2.3'],
      sections: ['one-more-and-narrow'],
    },
    {
      id: 'choose-tool-choice',
      text: {
        es: 'Elegir entre `auto`, `any` y una herramienta forzada según lo que su programa necesita recibir.',
        en: 'Choose between `auto`, `any` and a forced tool according to what your program needs to receive.',
      },
      tasks: ['2.3'],
      sections: ['when-a-call-is-expected'],
    },
    {
      id: 'force-first',
      text: {
        es: 'Hacer que una herramienta vaya primero y dejar que Claude elija en las solicitudes siguientes.',
        en: 'Make one tool run first and let Claude choose in the requests that follow.',
      },
      tasks: ['2.3'],
      sections: ['forced-only-once'],
    },
  ],
  sections: [
    {
      id: 'a-writer-that-searches',
      title: {
        es: 'El redactor que se puso a buscar',
        en: 'The writer that started searching',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Tobías mantiene un sistema que prepara notas para un periódico regional. El martes, una editora le devuelve la del puente viejo. La nota dice que el puente abrió en 1958, y ese año apenas empezó la obra. Abrió en 1961.',
            en: 'Tobías looks after a system that prepares stories for a regional newspaper. On Tuesday, an editor sends back the one about the old bridge. The story says the bridge opened in 1958, but that is the year the work began. It opened in 1961.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'En el sistema trabajan tres [[subagent|subagentes]] (subagents): uno busca, otro analiza documentos y el tercero redacta. Un [[coordinator|coordinador]] (coordinator) les reparte el trabajo y recibe lo que entregan. Cada uno es una conversación aparte con Claude, con sus instrucciones y sus [[tool|herramientas]] (tools), las funciones que puede pedirle al programa.',
            en: 'Three [[subagent|subagents]] (subagentes) work in the system: one searches, one analyzes documents and the third one writes. A [[coordinator|coordinator]] (coordinador) hands out the work and receives what they deliver. Each one is a separate conversation with Claude, with its own instructions and its own [[tool|tools]] (herramientas), the functions it can ask the program to run.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El registro muestra de dónde salió la fecha. El redactor la necesitaba, vio `search_web` en su lista y la usó. Se quedó con el primer año que apareció. Sus instrucciones explican cómo escribir una nota, y no dicen nada de comprobar una fuente.',
            en: 'The log shows where the date came from. The writer needed it, saw `search_web` on its list and used it. It kept the first year that came up. Its instructions explain how to write a story, and say nothing about checking a source.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Tobías les había dado a los tres las mismas 12 herramientas, para que a ninguno le faltara nada. El primer problema de esa lista es su tamaño. En cada paso, Claude elige entre todas las herramientas que recibe. Con demasiadas, la decisión se complica y acierta menos. La guía del examen pone el ejemplo de un agente con 18 en lugar de 4 o 5.[^ccar-f-guide]',
            en: 'Tobías had given all three the same 12 tools, so that none of them would be short of anything. The first problem with that list is its size. At every step, Claude chooses among all the tools it receives. With too many, the decision gets more complex and Claude gets it right less often. The exam guide gives the example of an agent with 18 instead of 4 or 5.[^ccar-f-guide]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El segundo problema es de quién son. Un agente tiende a usar mal las herramientas que no corresponden a su especialidad. El ejemplo de la guía es un agente de síntesis (synthesis agent), el que reúne los hallazgos y escribe, que se pone a buscar en la web.[^ccar-f-guide]',
            en: 'The second problem is whose tools they are. An agent tends to misuse tools outside its specialty. The guide’s example is a synthesis agent (agente de síntesis), the one that brings the findings together and writes, trying to search the web.[^ccar-f-guide]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Tobías pensó en agregar al prompt «no busque en la web». Con esa frase, `search_web` seguiría en la lista y Claude podría pedirla igual. Si la quita de la lista, el redactor ya no tiene con qué buscar.',
            en: 'Tobías thought of adding “don’t search the web” to the prompt. With that sentence, `search_web` would still be on the list and Claude could still ask for it. If he takes it off the list, the writer has nothing to search with.',
          },
        },
      ],
    },
    {
      id: 'share-out-the-tools',
      title: {
        es: 'Reparta las herramientas y siga los seis pasos',
        en: 'Share out the tools and follow the six steps',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'En el laboratorio, el redactor termina la nota del puente en seis pasos y usted decide dos cosas. Una es su lista de herramientas. La otra es [[tool-choice|tool_choice]], un campo de la solicitud. Con `auto`, Claude puede contestar sin llamar a ninguna herramienta. Con `any` tiene que llamar a alguna, y con `tool`, a la que usted nombra.[^api-define-tools]',
            en: 'In the lab, the writer finishes the story about the bridge in six steps, and you decide two things. One is its list of tools. The other is [[tool-choice|tool_choice]], a field of the request. With `auto`, Claude may answer without calling any tool. With `any` it has to call one of them, and with `tool`, the one you name.[^api-define-tools]',
          },
        },
        {
          kind: 'list',
          ordered: true,
          items: [
            {
              es: 'Empiece con «Las 12» y `auto`, como está al abrir. Toque el paso del año y lea qué hizo el redactor.',
              en: 'Start with “All 12” and `auto`, the way it opens. Tap the step about the year and read what the writer did.',
            },
            {
              es: 'Cambie a «Sus 3». Los datos ya llegan bien. Cuente cuántos viajes al coordinador cuestan.',
              en: 'Switch to “Its own 3”. The facts now arrive right. Count how many trips to the coordinator they take.',
            },
            {
              es: 'Cambie a «Sus 3 y una más». Se agrega `verify_fact`, un nombre tomado de la guía del examen.[^ccar-f-guide] Vuelva a contar los viajes.',
              en: 'Switch to “Its 3 plus one”. That adds `verify_fact`, a name taken from the exam guide.[^ccar-f-guide] Count the trips again.',
            },
            {
              es: 'Queda un paso mal, el de entregar la nota. Arréglelo con `tool_choice`, y mire qué les pasa a los otros cinco con cada valor.',
              en: 'One step is still wrong, the one where the story is handed in. Fix it with `tool_choice`, and watch what each value does to the other five.',
            },
          ],
        },
        {
          kind: 'lab',
          lab: {
            id: 'tool-router',
            kind: 'step',
            story: {
              es: 'En el periódico de Tobías, un agente redactor termina una nota sobre un puente y pasa por estos seis pasos. Otros dos agentes buscan y analizan documentos. Un coordinador reparte el trabajo.',
              en: 'At Tobías’s newspaper, a writer agent finishes a story about a bridge and goes through these six steps. Two other agents search and analyze documents. A coordinator hands out the work.',
            },
            codeWords: ['any', 'auto'],
            controls: [
              {
                id: 'tools',
                label: {
                  es: 'Herramientas del redactor',
                  en: 'The writer’s tools',
                },
                options: [
                  { id: 'all', label: { es: 'Las 12', en: 'All 12' } },
                  { id: 'role', label: { es: 'Sus 3', en: 'Its own 3' } },
                  {
                    id: 'extra',
                    label: { es: 'Sus 3 y una más', en: 'Its 3 plus one' },
                  },
                ],
                idle: {
                  es: 'Con una herramienta forzada, Claude no elige. Da igual qué otras tenga.',
                  en: 'With a forced tool, Claude does not choose. The other tools make no difference.',
                },
              },
              {
                id: 'choice',
                label: { es: 'tool_choice', en: 'tool_choice' },
                options: [
                  { id: 'auto', label: { es: 'auto', en: 'auto' } },
                  { id: 'any', label: { es: 'any', en: 'any' } },
                  {
                    id: 'forced',
                    label: {
                      es: 'tool: submit_article',
                      en: 'tool: submit_article',
                    },
                  },
                ],
              },
            ],
            rule: {
              label: { es: 'tool_choice', en: 'tool_choice' },
              versions: [
                {
                  when: { choice: ['forced'] },
                  code: '{"type": "tool", "name": "submit_article"}',
                },
                { when: { choice: ['any'] }, code: '{"type": "any"}' },
                { when: {}, code: '{"type": "auto"}' },
              ],
            },
            tools: [
              {
                id: 'fact',
                when: { tools: ['extra'] },
                name: 'verify_fact',
                about: {
                  es: 'Comprueba una fecha, un nombre o una cifra en el archivo del periódico y dice de qué nota sale. No investiga ni compara fuentes.',
                  en: 'Checks one date, name or figure in the newspaper’s archive and says which story it comes from. It does not research or compare sources.',
                },
              },
              {
                id: 'coordinator',
                name: 'ask_coordinator',
                about: {
                  es: 'Envía una duda al coordinador, que la encarga a otro agente y devuelve la respuesta.',
                  en: 'Sends a question to the coordinator, which gives it to another agent and brings back the answer.',
                },
              },
              {
                id: 'write',
                name: 'write_section',
                about: {
                  es: 'Escribe un párrafo de la nota con los datos que ya están comprobados.',
                  en: 'Writes one paragraph of the story with facts that are already checked.',
                },
              },
              {
                id: 'submit',
                name: 'submit_article',
                about: {
                  es: 'Entrega la nota terminada al programa que la publica.',
                  en: 'Hands the finished story to the program that publishes it.',
                },
              },
              {
                id: 'web',
                when: { tools: ['all'] },
                name: 'search_web',
                isForeign: true,
              },
              {
                id: 'page',
                when: { tools: ['all'] },
                name: 'read_page',
                isForeign: true,
              },
              {
                id: 'person',
                when: { tools: ['all'] },
                name: 'find_person',
                isForeign: true,
              },
              {
                id: 'archive',
                when: { tools: ['all'] },
                name: 'search_archive',
                isForeign: true,
              },
              {
                id: 'pdf',
                when: { tools: ['all'] },
                name: 'read_pdf',
                isForeign: true,
              },
              {
                id: 'database',
                when: { tools: ['all'] },
                name: 'query_database',
                isForeign: true,
              },
              {
                id: 'table',
                when: { tools: ['all'] },
                name: 'extract_table',
                isForeign: true,
              },
              {
                id: 'compare',
                when: { tools: ['all'] },
                name: 'compare_files',
                isForeign: true,
              },
              {
                id: 'summary',
                when: { tools: ['all'] },
                name: 'summarize_file',
                isForeign: true,
              },
            ],
            noTool: { choice: ['auto'] },
            messages: [
              {
                id: 'year',
                text: {
                  es: '¿En qué año abrió el puente?',
                  en: 'What year did the bridge open?',
                },
                routes: [
                  {
                    when: { choice: ['forced'] },
                    to: 'submit',
                    fate: 'wrong',
                    byRule: true,
                    why: {
                      es: 'tool_choice obliga a llamar a submit_article. El redactor entrega la nota sin saber el año.',
                      en: 'tool_choice forces a call to submit_article. The writer hands in the story without knowing the year.',
                    },
                  },
                  {
                    when: { tools: ['extra'] },
                    to: 'fact',
                    fate: 'right',
                    why: {
                      es: 'verify_fact comprueba un dato suelto, y el redactor sigue con su trabajo.',
                      en: 'verify_fact checks a single fact, and the writer goes on with its work.',
                    },
                  },
                  {
                    when: { tools: ['role'] },
                    to: 'coordinator',
                    fate: 'slow',
                    why: {
                      es: 'El redactor no puede comprobarlo. Pregunta al coordinador, que lo encarga a otro agente y devuelve la respuesta. Es mucho camino para un dato suelto.',
                      en: 'The writer cannot check it. It asks the coordinator, which gives it to another agent and brings back the answer. That is a long way to go for a single fact.',
                    },
                  },
                  {
                    when: {},
                    to: 'web',
                    fate: 'wrong',
                    why: {
                      es: 'Tiene un buscador a mano y sale a buscar por su cuenta, que no es su oficio. Toma el año en que empezó la obra.',
                      en: 'It has web search at hand and searches on its own, which is not its job. It takes the year the work began.',
                    },
                  },
                ],
              },
              {
                id: 'name',
                text: {
                  es: '¿Cómo se llama la ingeniera?',
                  en: 'What is the engineer’s name?',
                },
                routes: [
                  {
                    when: { choice: ['forced'] },
                    to: 'submit',
                    fate: 'wrong',
                    byRule: true,
                    why: {
                      es: 'tool_choice obliga a llamar a submit_article. La nota sale sin el nombre.',
                      en: 'tool_choice forces a call to submit_article. The story goes out without the name.',
                    },
                  },
                  {
                    when: { tools: ['extra'] },
                    to: 'fact',
                    fate: 'right',
                    why: {
                      es: 'Un nombre también es un dato suelto, y verify_fact lo comprueba en el archivo del periódico.',
                      en: 'A name is a single fact too, and verify_fact checks it in the newspaper’s archive.',
                    },
                  },
                  {
                    when: { tools: ['role'] },
                    to: 'coordinator',
                    fate: 'slow',
                    why: {
                      es: 'Otro viaje al coordinador por un dato que cabe en una línea.',
                      en: 'Another trip to the coordinator for a fact that fits on one line.',
                    },
                  },
                  {
                    when: {},
                    to: 'person',
                    fate: 'wrong',
                    why: {
                      es: 'find_person es del agente que busca. El redactor la usa sin decir la ciudad y toma el nombre de otra ingeniera.',
                      en: 'find_person belongs to the search agent. The writer uses it without giving the city and takes another engineer’s name.',
                    },
                  },
                ],
              },
              {
                id: 'length',
                text: {
                  es: '¿Cuántos metros mide?',
                  en: 'How many meters long is it?',
                },
                routes: [
                  {
                    when: { choice: ['forced'] },
                    to: 'submit',
                    fate: 'wrong',
                    byRule: true,
                    why: {
                      es: 'tool_choice obliga a llamar a submit_article. La nota sale con un espacio vacío donde iba la medida.',
                      en: 'tool_choice forces a call to submit_article. The story goes out with a blank where the length should be.',
                    },
                  },
                  {
                    when: { tools: ['extra'] },
                    to: 'fact',
                    fate: 'right',
                    why: {
                      es: 'La descripción de verify_fact dice que también comprueba cifras.',
                      en: 'The description of verify_fact says that it checks figures too.',
                    },
                  },
                  {
                    when: { tools: ['role'] },
                    to: 'coordinator',
                    fate: 'slow',
                    why: {
                      es: 'El tercer viaje al coordinador por un dato suelto. La respuesta llega bien, pero tarde.',
                      en: 'The third trip to the coordinator for a single fact. The answer is right, but it takes longer.',
                    },
                  },
                  {
                    when: {},
                    to: 'database',
                    fate: 'wrong',
                    why: {
                      es: 'query_database es del agente que analiza. El redactor no conoce sus tablas y copia la medida de otro puente.',
                      en: 'query_database belongs to the analysis agent. The writer does not know its tables and copies another bridge’s length.',
                    },
                  },
                ],
              },
              {
                id: 'cost',
                text: {
                  es: 'Dos informes dan costos distintos',
                  en: 'Two reports give different costs',
                },
                routes: [
                  {
                    when: { choice: ['forced'] },
                    to: 'submit',
                    fate: 'wrong',
                    byRule: true,
                    why: {
                      es: 'tool_choice obliga a llamar a submit_article. La nota se entrega con los dos costos sin aclarar.',
                      en: 'tool_choice forces a call to submit_article. The story is handed in with both costs unexplained.',
                    },
                  },
                  {
                    when: { tools: ['all'] },
                    to: 'compare',
                    fate: 'wrong',
                    why: {
                      es: 'Tiene compare_files y decide solo cuál informe vale. El coordinador no se entera de que no coinciden.',
                      en: 'It has compare_files and decides alone which report counts. The coordinator never learns that they disagree.',
                    },
                  },
                  {
                    when: {},
                    to: 'coordinator',
                    fate: 'right',
                    why: {
                      es: 'Esto hay que investigarlo, y no alcanza con comprobar un dato. El coordinador tiene a quién encargárselo.',
                      en: 'This needs research, and checking one fact is not enough. The coordinator has an agent to give it to.',
                    },
                  },
                ],
              },
              {
                id: 'traffic',
                text: {
                  es: 'Falta el párrafo del tráfico',
                  en: 'The traffic paragraph is missing',
                },
                routes: [
                  {
                    when: { choice: ['forced'] },
                    to: 'submit',
                    fate: 'wrong',
                    byRule: true,
                    why: {
                      es: 'tool_choice obliga a llamar a submit_article. La nota se entrega sin el párrafo.',
                      en: 'tool_choice forces a call to submit_article. The story is handed in without the paragraph.',
                    },
                  },
                  {
                    when: {},
                    to: 'write',
                    fate: 'right',
                    why: {
                      es: 'Escribir es el trabajo del redactor, y write_section dice justo eso.',
                      en: 'Writing is the writer’s job, and write_section says exactly that.',
                    },
                  },
                ],
              },
              {
                id: 'finished',
                text: { es: 'La nota está lista', en: 'The story is ready' },
                routes: [
                  {
                    when: { choice: ['forced'] },
                    to: 'submit',
                    fate: 'right',
                    byRule: true,
                    why: {
                      es: 'Aquí la llamada forzada es la que hace falta. Forzar una herramienta sirve para una solicitud concreta, y en los otros cinco pasos estorba.',
                      en: 'Here the forced call is the one that is needed. Forcing a tool suits one particular request, and it gets in the way of the other five steps.',
                    },
                  },
                  {
                    when: { choice: ['any'] },
                    to: 'submit',
                    fate: 'right',
                    byRule: true,
                    why: {
                      es: 'Con any, Claude tiene que llamar a alguna herramienta y elige cuál. Para entregar, elige submit_article.',
                      en: 'With any, Claude has to call some tool and chooses which. To hand in the story, it picks submit_article.',
                    },
                  },
                  {
                    when: {},
                    to: 'no-tool',
                    fate: 'wrong',
                    why: {
                      es: 'Con auto, Claude puede responder solo con texto. Escribe la nota en su respuesta, y el programa que espera submit_article no recibe nada.',
                      en: 'With auto, Claude may answer with text alone. It writes the story in its reply, and the program waiting for submit_article gets nothing.',
                    },
                  },
                ],
              },
            ],
            trips: {
              to: 'coordinator',
              label: {
                es: 'Viajes al coordinador',
                en: 'Trips to the coordinator',
              },
            },
            goal: {
              es: 'Logre que los seis pasos lleguen bien, con un solo viaje al coordinador.',
              en: 'Get all six steps to the right place, with a single trip to the coordinator.',
            },
            hint: {
              es: 'Un control decide entre qué herramientas elige Claude. El otro, si tiene que llamar a una.',
              en: 'One control decides which tools Claude can choose from. The other, whether it has to call one.',
            },
            finding: {
              es: 'El redactor tiene pocas herramientas, todas de su papel, y una pequeña para la duda más frecuente. Como aquí cada paso termina en una herramienta, el valor any evita que conteste solo con texto.',
              en: 'The writer has few tools, all for its role, plus a small one for its most common question. Since every step here ends in a tool, the value any keeps it from answering with text alone.',
            },
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Con las 12, el redactor hizo por su cuenta cuatro pasos que eran trabajo de otros, y los cuatro salieron mal. Con sus tres, esas dudas fueron al coordinador y volvieron con la respuesta correcta. A esto la guía lo llama [[scoped-access|acceso limitado a las herramientas]] (scoped tool access): cada agente recibe solo las que su papel necesita.[^ccar-f-guide]',
            en: 'With all 12, the writer did four steps on its own that were other agents’ work, and all four went wrong. With its own three, those questions went to the coordinator and came back with the right answer. The guide calls this [[scoped-access|scoped tool access]] (acceso limitado a las herramientas): each agent gets only the ones its role needs.[^ccar-f-guide]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'En el código de Tobías, cada agente tiene ahora su propia lista. La del redactor está en la línea 7, y la línea 14 la envía con su solicitud.',
            en: 'In Tobías’s code, each agent now has a list of its own. The writer’s is on line 7, and line 14 sends it with the request.',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'Una lista de herramientas para cada papel',
            en: 'One list of tools for each role',
          },
          code: LISTS_BY_ROLE,
          highlight: [7, 14],
        },
        {
          kind: 'text',
          body: {
            es: 'Con el Claude Agent SDK, la lista va en el campo `tools` de `AgentDefinition`, la definición de cada subagente. Si usted no lo escribe, el subagente recibe todas las herramientas disponibles para subagentes.[^sdk-subagents] Ese olvido repite el error de las 12.',
            en: 'With the Claude Agent SDK, the list goes in the `tools` field of `AgentDefinition`, the definition of each subagent. If you leave it out, the subagent gets every tool available to subagents.[^sdk-subagents] Forgetting it repeats the mistake of the 12.',
          },
        },
        {
          kind: 'callout',
          tone: 'exam',
          title: {
            es: 'Las 18 herramientas de la guía son un ejemplo',
            en: 'The guide’s 18 tools are an example',
          },
          body: {
            es: 'En el examen, un agente con demasiadas herramientas se arregla repartiéndolas por papel.[^ccar-f-guide] La documentación de hoy sitúa la caída a partir de 30 a 50 herramientas disponibles. Para catálogos grandes ofrece la búsqueda de herramientas (tool search), que carga las que hacen falta en cada momento.[^api-tool-search]',
            en: 'On the exam, the fix for an agent with too many tools is to share them out by role.[^ccar-f-guide] Today’s documentation puts the drop at more than 30 to 50 available tools. For large catalogs it offers tool search (búsqueda de herramientas), which loads the ones that are needed at each moment.[^api-tool-search]',
          },
        },
      ],
    },
    {
      id: 'one-more-and-narrow',
      title: {
        es: 'Si hace falta una más, que sea pequeña',
        en: 'If an agent needs one more, keep it small',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Con sus tres herramientas, el redactor ya no confundía los años, pero cada duda tardaba. Iba al coordinador, de allí al agente que busca, y volvía por el mismo camino. Tobías leyó las dudas de dos semanas y de cada tipo quiso saber dos cosas: si aparecía a menudo y si bastaba una búsqueda corta para contestarla.',
            en: 'With its own three tools, the writer no longer got the years wrong, but every question took a while. It went to the coordinator, from there to the search agent, and back the same way. Tobías read the questions from two weeks, and for each kind he wanted to know two things: whether it came up often, and whether one short lookup was enough to answer it.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Comprobar un dato suelto cumplía las dos condiciones, y para eso hizo `verify_fact`. Busca el dato en el archivo del periódico y dice de qué nota sale. No abre la web ni compara fuentes. Como comprobar datos es trabajo de otro agente, esta es una [[cross-role-tool|herramienta de otro papel]] (cross-role tool). La guía la admite si es limitada y cubre una necesidad muy frecuente.[^ccar-f-guide]',
            en: 'Checking a single fact met both conditions, so he built `verify_fact` for it. It looks the fact up in the newspaper’s archive and says which story it comes from. It doesn’t open the web or compare sources. Checking facts is another agent’s work, so this is a [[cross-role-tool|cross-role tool]] (herramienta de otro papel). The guide accepts one if it is limited and covers a very frequent need.[^ccar-f-guide]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Los casos complejos siguen pasando por el coordinador.[^ccar-f-guide] Cuando dos informes dan costos distintos, hay que leer los dos y averiguar por qué. Con las herramientas para hacerlo, el redactor volvería a investigar por su cuenta, y así empezó el problema.',
            en: 'Complex cases still go through the coordinator.[^ccar-f-guide] When two reports give different costs, someone has to read both and find out why. With the tools to do that, the writer would go back to researching on its own, which is how the trouble started.',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-meal-kit-recipes',
            type: 'single',
            objective: 'share-by-role',
            prompt: {
              es: 'Una empresa vende cajas con ingredientes para cocinar en casa. Varias veces por receta, el agente que las escribe le pregunta al coordinador a cuántos gramos equivale una taza de algo. Más o menos una vez por semana pregunta si un ingrediente tiene alérgenos, y otro agente lo investiga en los certificados de cada proveedor. ¿Qué cambio conviene?',
              en: 'A company sells boxes of ingredients for cooking at home. Several times per recipe, the agent that writes them asks the coordinator how many grams there are in a cup of something. About once a week it asks whether an ingredient has allergens, and another agent researches that in each supplier’s certificates. Which change fits best?',
            },
            options: [
              {
                id: 'only-convert',
                text: {
                  es: 'Darle una herramienta que solo convierte medidas, y dejar los alérgenos como están',
                  en: 'Give it a tool that only converts measurements, and leave the allergens as they are',
                },
                correct: true,
                why: {
                  es: 'Las medidas son la duda frecuente y caben en una herramienta pequeña. Los alérgenos hay que investigarlos, y de eso se sigue ocupando el otro agente por medio del coordinador.',
                  en: 'Measurements are the frequent question, and they fit in a small tool. Allergens need research, and the other agent keeps doing that through the coordinator.',
                },
              },
              {
                id: 'all-research-tools',
                text: {
                  es: 'Darle las herramientas del agente que investiga, para que lo resuelva todo sin esperar a nadie',
                  en: 'Give it the research agent’s tools, so that it settles everything without waiting for anyone',
                },
                correct: false,
                why: {
                  es: 'Pasaría a leer certificados, que no es su oficio, y un error con un alérgeno es grave. Para las medidas basta algo mucho más pequeño.',
                  en: 'It would start reading certificates, which is not its job, and a mistake about an allergen is serious. For the measurements, something much smaller is enough.',
                },
              },
              {
                id: 'ask-directly',
                text: {
                  es: 'Dejar que le pregunte directamente al agente que investiga, sin pasar por el coordinador',
                  en: 'Let it ask the research agent directly, without going through the coordinator',
                },
                correct: false,
                why: {
                  es: 'Cada medida seguiría dependiendo de otro agente, que tendría que dejar los certificados para contestar. Además, el coordinador ya no sabría qué se piden entre ellos.',
                  en: 'Every measurement would still depend on another agent, which would have to leave the certificates to answer. Besides, the coordinator would no longer know what they ask each other.',
                },
              },
              {
                id: 'two-new-tools',
                text: {
                  es: 'Darle dos herramientas, una que convierte medidas y otra que busca en los certificados',
                  en: 'Give it two tools, one that converts measurements and one that searches the certificates',
                },
                correct: false,
                why: {
                  es: 'La segunda lo pone a hacer el trabajo del otro agente por una duda que aparece una vez por semana. La primera sí hace falta.',
                  en: 'The second one has it doing the other agent’s work for a question that comes up once a week. The first one is needed.',
                },
              },
            ],
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El agente que analiza tenía el problema dentro de una herramienta de su propio papel. `query_database` acepta cualquier consulta, y un día pidió la tabla entera de pagos, con las cuentas bancarias de los proveedores. Solo le hacía falta el costo de una obra. Tobías la cambió por una [[constrained-tool|herramienta limitada]] (constrained tool). Compare lo que recibe cada una, en las líneas 2 y 6.',
            en: 'The analysis agent had its problem inside a tool of its own role. `query_database` accepts any query, and one day the agent asked for the whole payments table, with the suppliers’ bank accounts in it. All it needed was the cost of one project. Tobías replaced it with a [[constrained-tool|constrained tool]] (herramienta limitada). Compare what each one receives, on lines 2 and 6.',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'La herramienta general y la que ocupa su lugar',
            en: 'The general tool and the one that takes its place',
          },
          code: CONSTRAINED_TOOL,
          highlight: [2, 6, 7, 8],
        },
        {
          kind: 'text',
          body: {
            es: 'El límite está en el código de la herramienta y se cumple en cada llamada. Si estuviera solo en la descripción, Claude podría pasarlo por alto. La guía pone otro ejemplo: cambiar `fetch_url`, que abre cualquier dirección, por `load_document`, que comprueba que la dirección sea de un documento.[^ccar-f-guide]',
            en: 'The limit is in the tool’s code and holds on every call. If it were only in the description, Claude could overlook it. The guide has another example: replacing `fetch_url`, which opens any address, with `load_document`, which checks that the address belongs to a document.[^ccar-f-guide]',
          },
        },
      ],
    },
    {
      id: 'when-a-call-is-expected',
      title: {
        es: 'Cuando el programa espera una llamada y llega texto',
        en: 'When the program expects a call and gets text',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Quedaba otro fallo, y este no dependía de la lista. Algunas noches, el redactor escribía la nota completa en su respuesta en lugar de entregarla con `submit_article`. El programa que publica espera esa llamada. Como no recibía nada, la nota no salía.',
            en: 'There was another failure, and this one had nothing to do with the list. Some nights the writer put the whole story in its reply instead of handing it in with `submit_article`. The program that publishes is waiting for that call. It got nothing, so the story didn’t run.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Su solicitud llevaba `auto`, que admite las dos salidas. Es el valor que se aplica si usted no elige otro.[^api-define-tools]',
            en: 'Its request had `auto`, which allows both ways out. That is the value that applies if you don’t choose another one.[^api-define-tools]',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Los tres valores de tool_choice que pide la guía',
            en: 'The three tool_choice values the guide asks for',
          },
          columns: [
            { es: 'Valor', en: 'Value' },
            { es: 'Qué hace Claude', en: 'What Claude does' },
            { es: 'Cuándo conviene', en: 'When it fits' },
          ],
          rows: [
            [
              { es: '`auto`', en: '`auto`' },
              {
                es: 'Llama a una herramienta o contesta con texto',
                en: 'Calls a tool or answers with text',
              },
              {
                es: 'Una respuesta en texto también sirve, como en un chat',
                en: 'A text answer is fine too, as in a chat',
              },
            ],
            [
              { es: '`any`', en: '`any`' },
              {
                es: 'Llama a alguna y elige cuál',
                en: 'Calls one of them and chooses which',
              },
              {
                es: 'Hace falta una llamada, y cuál depende del caso',
                en: 'A call is needed, and which one depends on the case',
              },
            ],
            [
              { es: '`tool`, con un nombre', en: '`tool`, with a name' },
              {
                es: 'Llama a la que usted nombra',
                en: 'Calls the one you name',
              },
              {
                es: 'Usted ya sabe cuál toca en esa solicitud',
                en: 'You already know which one that request needs',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Hay un cuarto valor, `none`, que no deja llamar a ninguna.[^api-define-tools] Tobías puso `any`, que en la solicitud se escribe `{"type": "any"}`. Los seis pasos del redactor terminan en una herramienta, así que no pierde nada. Con la nota lista, la que corresponde es `submit_article`.',
            en: 'There is a fourth value, `none`, which doesn’t allow any call.[^api-define-tools] Tobías chose `any`, written `{"type": "any"}` in the request. All six of the writer’s steps end in a tool, so it loses nothing. When the story is ready, the tool that fits is `submit_article`.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Con `any`, cada respuesta empieza con una llamada y Claude no escribe nada antes, aunque usted se lo pida.[^api-define-tools] Nunca llega una respuesta que sea solo texto. Por eso el programa de Tobías da el trabajo por terminado cuando recibe `submit_article`.',
            en: 'With `any`, every response starts with a call, and Claude writes nothing before it even if you ask.[^api-define-tools] A reply that is only text never comes. So Tobías’s program treats the work as finished when it receives `submit_article`.',
          },
        },
        {
          kind: 'callout',
          tone: 'careful',
          title: {
            es: 'Siempre hay una llamada, y puede ser la equivocada',
            en: 'A guaranteed call can still be the wrong one',
          },
          body: {
            es: 'Con `any` hay una llamada, y Claude sigue eligiendo por los nombres y las descripciones. Si confunde dos herramientas parecidas, mejore lo que dicen. Tampoco ponga `any` en un chat: si alguien escribe «gracias», Claude haría una consulta que nadie pidió.',
            en: 'With `any` there is a call, and Claude still chooses by names and descriptions. If it mixes up two similar tools, improve what they say. Don’t use `any` in a chat either: someone who writes “thanks” would set off a lookup nobody asked for.',
          },
        },
      ],
    },
    {
      id: 'forced-only-once',
      title: {
        es: 'Una herramienta forzada, solo en la primera solicitud',
        en: 'A forced tool, in the first request only',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Tobías tiene otro programa, que archiva los informes que llegan al periódico. Primero hay que sacar la ficha de cada uno: organismo, fecha y título. Con ella, otras dos herramientas buscan notas parecidas y ubican la obra en un mapa. A veces Claude empezaba por las notas, sin la fecha, y traía las de otra obra.',
            en: 'Tobías has another program, which files the reports that reach the newspaper. The first thing is to get each one’s card: agency, date and title. With it, two other tools find similar stories and place the project on a map. Sometimes Claude started with the stories, without the date, and brought back those of another project.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Con `any` podría empezar por cualquiera de las tres. Aquí Tobías sabe cuál va primero, y la primera solicitud la nombra en `tool_choice`. Es una [[forced-tool|herramienta forzada]] (forced tool selection). El valor cuenta solo para la solicitud que lo lleva,[^api-messages-create] y la segunda, que ya tiene la ficha, vuelve a `auto`. La guía da el mismo orden: forzar `extract_metadata` antes de las herramientas que completan datos (enrichment) y seguir con los demás pasos en los turnos siguientes (follow-up turns).[^ccar-f-guide] Compare las líneas 8 y 20.',
            en: 'With `any`, it could start with any of the three. Here Tobías knows which one goes first, and the first request names it in `tool_choice`. That is [[forced-tool|forced tool selection]] (herramienta forzada). The value counts only for the request that carries it,[^api-messages-create] and the second one, which already has the card, goes back to `auto`. The guide gives the same order: force `extract_metadata` before the enrichment tools, the ones that add data, and go on with the other steps in follow-up turns.[^ccar-f-guide] Compare lines 8 and 20.',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'Primero la ficha, y después lo que haga falta',
            en: 'The card first, then whatever is needed',
          },
          code: FORCED_THEN_AUTO,
          highlight: [8, 20],
        },
        {
          kind: 'check',
          question: {
            id: 'check-chess-club',
            type: 'single',
            objective: 'force-first',
            prompt: {
              es: 'Un club de ajedrez inscribe jugadores con tres herramientas: `read_form`, `suggest_level` y `assign_group`. El programa fuerza `read_form` con `tool_choice`, agrega el resultado a la conversación y repite la solicitud hasta que el jugador tenga grupo. Claude lee el formulario una y otra vez. ¿Qué conviene cambiar?',
              en: 'A chess club signs up players with three tools: `read_form`, `suggest_level` and `assign_group`. The program forces `read_form` with `tool_choice`, adds the result to the conversation and repeats the request until the player has a group. Claude reads the form again and again. What should change?',
            },
            options: [
              {
                id: 'auto-from-second',
                text: {
                  es: 'Pasar a `auto` desde la segunda solicitud, cuando el formulario ya está leído',
                  en: 'Switch to `auto` from the second request on, once the form has been read',
                },
                correct: true,
                why: {
                  es: 'Mientras la solicitud nombre `read_form`, Claude no puede llamar a otra. `tool_choice` se envía en cada solicitud, así que el programa puede cambiarlo en la segunda.',
                  en: 'As long as the request names `read_form`, Claude can’t call another tool. `tool_choice` goes with each request, so the program can change it in the second one.',
                },
              },
              {
                id: 'longer-descriptions',
                text: {
                  es: 'Ampliar las descripciones de `suggest_level` y `assign_group`, para que Claude las elija',
                  en: 'Write fuller descriptions for `suggest_level` and `assign_group`, so that Claude picks them',
                },
                correct: false,
                why: {
                  es: 'Con una herramienta forzada, Claude no elige, y las descripciones no influyen. Volverán a contar cuando la solicitud lleve `auto`.',
                  en: 'With a forced tool, Claude doesn’t choose, so the descriptions have no influence. They will count again once the request has `auto`.',
                },
              },
              {
                id: 'round-limit',
                text: {
                  es: 'Poner un límite de vueltas, para que el programa pase al jugador siguiente',
                  en: 'Set a limit on the number of rounds, so the program moves on to the next player',
                },
                correct: false,
                why: {
                  es: 'El límite cortaría la repetición y dejaría al jugador sin grupo. La solicitud seguiría exigiendo `read_form`.',
                  en: 'The limit would cut the repetition short and leave the player without a group. The request would still demand `read_form`.',
                },
              },
              {
                id: 'form-in-prompt',
                text: {
                  es: 'Pedir en el prompt que, después de leer el formulario, continúe con el nivel',
                  en: 'Say in the prompt that after reading the form it should go on to the level',
                },
                correct: false,
                why: {
                  es: 'Claude no podría obedecer. La herramienta forzada manda sobre lo que diga el prompt, y la respuesta vuelve a ser `read_form`.',
                  en: 'Claude couldn’t obey. The forced tool overrides what the prompt says, and the response is `read_form` again.',
                },
              },
            ],
          },
        },
        {
          kind: 'callout',
          tone: 'exam',
          title: {
            es: 'Algunos modelos recientes no aceptan llamadas forzadas',
            en: 'Some recent models don’t accept forced calls',
          },
          body: {
            es: 'En el examen, `any` asegura que haya una llamada, y una herramienta forzada asegura cuál.[^ccar-f-guide] Claude Opus 5.5, Claude Sonnet 5.5 y otros modelos recientes responden a los dos valores con un error 400, según la documentación del 16 de diciembre de 2026.[^api-define-tools] Con ellos, deje `auto`, pida en el prompt la herramienta por su nombre y haga que su programa compruebe que la llamada llegó.',
            en: 'On the exam, `any` guarantees that there is a call, and a forced tool guarantees which one.[^ccar-f-guide] Claude Opus 5.5, Claude Sonnet 5.5 and other recent models answer both values with a 400 error, according to the documentation as of December 16, 2026.[^api-define-tools] With those, keep `auto`, ask for the tool by name in the prompt, and have your program check that the call arrived.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Del síntoma al cambio',
            en: 'From the symptom to the change',
          },
          columns: [
            { es: 'Lo que se ve', en: 'What you see' },
            { es: 'La causa', en: 'The cause' },
            { es: 'Qué cambiar', en: 'What to change' },
          ],
          rows: [
            [
              {
                es: 'Un agente hace mal el trabajo de otro',
                en: 'An agent does another one’s work badly',
              },
              {
                es: 'Tiene herramientas de otro papel',
                en: 'It has tools from another role',
              },
              { es: 'Quitarlas de su lista', en: 'Take them off its list' },
            ],
            [
              {
                es: 'Elige mal entre muchas, aunque estén bien descritas',
                en: 'It chooses badly among many, even well-described ones',
              },
              {
                es: 'Son demasiadas para cada decisión',
                en: 'There are too many for each decision',
              },
              {
                es: 'Repartirlas entre varios agentes, por papel',
                en: 'Share them out among several agents, by role',
              },
            ],
            [
              {
                es: 'Muchos viajes al coordinador por un dato pequeño',
                en: 'Many trips to the coordinator for one small fact',
              },
              {
                es: 'Le falta algo que necesita a menudo',
                en: 'It lacks something it needs often',
              },
              {
                es: 'Darle una herramienta limitada para eso',
                en: 'Give it a limited tool for that',
              },
            ],
            [
              {
                es: 'Abre o lee lo que no debía',
                en: 'It opens or reads what it shouldn’t',
              },
              {
                es: 'La herramienta acepta cualquier cosa',
                en: 'The tool accepts anything',
              },
              {
                es: 'Cambiarla por una que revise lo que recibe',
                en: 'Replace it with one that checks what it receives',
              },
            ],
            [
              {
                es: 'Contesta con texto y el programa esperaba una llamada',
                en: 'It answers with text when the program expected a call',
              },
              {
                es: '`auto` admite las dos cosas',
                en: '`auto` allows both',
              },
              { es: 'Poner `any`', en: 'Use `any`' },
            ],
            [
              {
                es: 'Empieza por una herramienta que va después',
                en: 'It starts with a tool that comes later',
              },
              {
                es: 'El orden lo decide Claude',
                en: 'Claude decides the order',
              },
              {
                es: 'Forzar la primera y volver a `auto`',
                en: 'Force the first one, then go back to `auto`',
              },
            ],
            [
              {
                es: 'Repite la misma herramienta en cada vuelta',
                en: 'It repeats the same tool in every round',
              },
              {
                es: 'Sigue forzada en todas las solicitudes',
                en: 'It is still forced in every request',
              },
              {
                es: 'Forzarla solo en la primera',
                en: 'Force it in the first one only',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Tobías volvió a pasar la nota del puente por el sistema. El redactor comprobó el año con `verify_fact`, que respondió 1961 y citó la nota de la inauguración. La duda sobre el costo fue al coordinador. La nota terminó en una llamada a `submit_article` y salió el jueves, con la fecha corregida.',
            en: 'Tobías ran the story about the bridge through the system again. The writer checked the year with `verify_fact`, which answered 1961 and cited the story about the opening. The question about the cost went to the coordinator. The story ended in a call to `submit_article` and ran on Thursday, with the right date.',
          },
        },
      ],
    },
  ],
  takeaways: [
    {
      es: 'Dé a cada agente las pocas herramientas de su papel. Con demasiadas elige peor, y las de otro papel tiende a usarlas mal.',
      en: 'Give each agent the few tools its role needs. With too many it chooses worse, and it tends to misuse tools from another role.',
    },
    {
      es: 'Una duda pequeña y muy frecuente merece una herramienta limitada. Lo que hay que investigar sigue pasando por el coordinador.',
      en: 'A small and very frequent question deserves a limited tool. Whatever needs research still goes through the coordinator.',
    },
    {
      es: 'Cambie una herramienta que acepta cualquier cosa por otra que revise en su código lo que recibe.',
      en: 'Replace a tool that accepts anything with one that checks what it receives in its own code.',
    },
    {
      es: '`auto` admite una respuesta solo con texto. `any` exige una llamada y deja que Claude elija cuál.',
      en: '`auto` allows an answer with text alone. `any` requires a call and lets Claude choose which one.',
    },
    {
      es: 'Para que una herramienta vaya primero, nómbrela en `tool_choice` en la primera solicitud y vuelva a `auto` en las siguientes.',
      en: 'To make one tool run first, name it in `tool_choice` in the first request and go back to `auto` in the next ones.',
    },
  ],
  terms: [
    {
      id: 'tool',
      term: { es: 'herramienta', en: 'tool' },
      definition: {
        es: 'Función que Claude puede pedirle al programa, con un nombre, una descripción y los datos que recibe.',
        en: 'A function that Claude can ask the program to run, with a name, a description and the data it takes.',
      },
    },
    {
      id: 'subagent',
      term: { es: 'subagente', en: 'subagent' },
      definition: {
        es: 'Agente que recibe una parte del trabajo, la hace en una conversación aparte y entrega el resultado.',
        en: 'An agent that gets one part of the work, does it in a separate conversation and hands back the result.',
      },
    },
    {
      id: 'coordinator',
      term: { es: 'coordinador', en: 'coordinator' },
      definition: {
        es: 'Agente que reparte el trabajo entre los subagentes y reúne lo que entregan. Las dudas de uno para otro pasan por él.',
        en: 'The agent that hands out work to the subagents and gathers what they deliver. Questions from one to another go through it.',
      },
    },
    {
      id: 'scoped-access',
      term: {
        es: 'acceso limitado a las herramientas',
        en: 'scoped tool access',
      },
      definition: {
        es: 'Dar a cada agente solo las herramientas que su papel necesita.',
        en: 'Giving each agent only the tools its role needs.',
      },
    },
    {
      id: 'cross-role-tool',
      term: { es: 'herramienta de otro papel', en: 'cross-role tool' },
      definition: {
        es: 'Herramienta para una tarea que normalmente hace otro agente. Se da limitada, y solo cuando la necesidad es muy frecuente.',
        en: 'A tool for a task that another agent normally does. It is given in a limited form, and only for a very frequent need.',
      },
    },
    {
      id: 'constrained-tool',
      term: { es: 'herramienta limitada', en: 'constrained tool' },
      definition: {
        es: 'Herramienta que hace una sola cosa y revisa en su código lo que recibe. Ocupa el lugar de otra que acepta casi cualquier cosa.',
        en: 'A tool that does one thing and checks what it receives in its own code. It takes the place of one that accepts almost anything.',
      },
    },
    {
      id: 'tool-choice',
      term: { es: 'tool_choice', en: 'tool_choice' },
      definition: {
        es: 'Campo de cada solicitud que dice si Claude puede contestar sin herramientas, si tiene que llamar a alguna o si tiene que llamar a una en concreto.',
        en: 'A field of each request that says whether Claude may answer without tools, has to call one of them, or has to call a particular one.',
      },
    },
    {
      id: 'forced-tool',
      term: { es: 'herramienta forzada', en: 'forced tool selection' },
      definition: {
        es: 'La que una solicitud nombra en tool_choice. Claude no puede llamar a otra ni contestar solo con texto en esa respuesta.',
        en: 'Naming one tool in a request’s tool_choice. In that response, Claude can’t call another one or answer with text alone.',
      },
    },
  ],
  practice: [
    {
      id: 'practice-rural-trips',
      type: 'single',
      objective: 'spot-overload',
      prompt: {
        es: 'Una agencia de viajes rurales tiene un solo agente que busca alojamiento, traza rutas, cobra y atiende quejas. Suma 22 herramientas. El equipo revisó los nombres y las descripciones hasta que ninguna se pareció a otra. Aun así, el agente elige mal varias veces por semana. ¿Qué conviene cambiar?',
        en: 'A countryside travel agency has a single agent that finds places to stay, plans routes, takes payments and handles complaints. It has 22 tools. The team worked on the names and descriptions until no two were alike. Even so, the agent picks the wrong one several times a week. What should change?',
      },
      hint: {
        es: 'Las descripciones ya están bien. Cuente cuántas opciones hay en cada paso.',
        en: 'The descriptions are fine by now. Count how many options there are at each step.',
      },
      options: [
        {
          id: 'split-by-role',
          text: {
            es: 'Repartir el trabajo entre varios agentes, cada uno con las herramientas de su papel',
            en: 'Share the work out among several agents, each with the tools for its role',
          },
          correct: true,
          why: {
            es: 'Con 22 opciones en cada paso, la decisión es difícil aunque todas estén bien descritas. Un agente que solo cobra elige entre tres o cuatro.',
            en: 'With 22 options at each step, the decision is hard even when every tool is well described. An agent that only takes payments chooses among three or four.',
          },
        },
        {
          id: 'bigger-window',
          text: {
            es: 'Usar un modelo con una ventana de contexto más grande, para que las 22 quepan con holgura',
            en: 'Use a model with a bigger context window, so that all 22 fit with room to spare',
          },
          correct: false,
          why: {
            es: 'Las 22 ya caben, y lo difícil es elegir entre ellas. En una ventana más grande, cada paso tendría las mismas opciones.',
            en: 'All 22 already fit, and the hard part is choosing among them. In a bigger window, each step would have the same options.',
          },
        },
        {
          id: 'order-of-preference',
          text: {
            es: 'Escribir en el prompt del sistema el orden en que debe considerar las 22 herramientas',
            en: 'Write in the system prompt the order in which it should consider the 22 tools',
          },
          correct: false,
          why: {
            es: 'Una queja y un cobro no siguen el mismo orden. La lista quedaría igual de larga y el agente tendría además 22 reglas que respetar.',
            en: 'A complaint and a payment don’t follow the same order. The list would be just as long, and the agent would have 22 rules to respect as well.',
          },
        },
        {
          id: 'even-longer-descriptions',
          text: {
            es: 'Alargar otra vez las descripciones, con más ejemplos de mensajes para cada herramienta',
            en: 'Make the descriptions longer again, with more sample messages for each tool',
          },
          correct: false,
          why: {
            es: 'Ese es el primer remedio cuando dos herramientas se confunden, y aquí ya está hecho. Más texto no reduce el número de opciones.',
            en: 'That is the first remedy when two tools get mixed up, and here it is already done. More text doesn’t reduce the number of options.',
          },
        },
      ],
    },
    {
      id: 'practice-fabric-store',
      type: 'single',
      objective: 'choose-tool-choice',
      prompt: {
        es: 'El asistente de una tienda de telas atiende por chat. A veces decía de memoria que había una tela, y el equipo puso `tool_choice` en `any` para que consultara las existencias. Ahora las consulta también cuando alguien escribe «gracias». ¿Qué cambio conviene?',
        en: 'The assistant of a fabric store answers by chat. It sometimes said from memory that a fabric was in stock, so the team set `tool_choice` to `any` to make it check. Now it checks the stock even when someone writes “thanks”. Which change fits best?',
      },
      hint: {
        es: 'En un chat hay mensajes que no necesitan ninguna herramienta.',
        en: 'In a chat, some messages don’t need a tool at all.',
      },
      options: [
        {
          id: 'back-to-auto',
          text: {
            es: 'Volver a `auto` y pedir en el prompt del sistema que consulte antes de decir si hay una tela',
            en: 'Go back to `auto` and say in the system prompt to check before saying whether a fabric is in stock',
          },
          correct: true,
          why: {
            es: 'Con `auto`, Claude puede contestar un «gracias» sin llamar a nada. La instrucción le dice en qué preguntas hace falta la consulta.',
            en: 'With `auto`, Claude can answer a “thanks” without calling anything. The instruction tells it which questions need the check.',
          },
        },
        {
          id: 'force-stock',
          text: {
            es: 'Nombrar en `tool_choice` la herramienta de existencias, para que no llame a ninguna otra por error',
            en: 'Name the stock tool in `tool_choice`, so that it never calls another one by mistake',
          },
          correct: false,
          why: {
            es: 'Todos los mensajes terminarían en una consulta de existencias, también el «gracias». Una herramienta forzada deja todavía menos salidas que `any`.',
            en: 'Every message would end in a stock check, the “thanks” included. A forced tool leaves even fewer ways out than `any`.',
          },
        },
        {
          id: 'switch-to-none',
          text: {
            es: 'Pasar a `none`, para que conteste con texto y deje de hacer consultas que nadie pidió',
            en: 'Switch to `none`, so that it answers with text and stops making checks nobody asked for',
          },
          correct: false,
          why: {
            es: '`none` no deja llamar a ninguna herramienta.[^api-define-tools] El asistente volvería a decir de memoria si hay una tela.',
            en: '`none` doesn’t allow any tool to be called.[^api-define-tools] The assistant would go back to saying from memory whether a fabric is in stock.',
          },
        },
        {
          id: 'describe-thanks',
          text: {
            es: 'Dejar `any` y aclarar en la descripción de la herramienta que no sirve para saludos ni agradecimientos',
            en: 'Keep `any` and explain in the tool’s description that it isn’t for greetings or thanks',
          },
          correct: false,
          why: {
            es: 'Con `any`, Claude tiene que llamar a alguna aunque ninguna sirva. La descripción le diría que no use esa, y no tendría otra salida.',
            en: 'With `any`, Claude has to call one even when none of them fits. The description would tell it not to use that one, and it would have no other way out.',
          },
        },
      ],
    },
    {
      id: 'practice-diving-school',
      type: 'single',
      objective: 'constrain-tool',
      prompt: {
        es: 'En una escuela de buceo, un agente recuerda a los alumnos sus clases con `send_email`, que acepta cualquier dirección y cualquier texto. Ayer le envió a un proveedor la lista de alumnos con sus datos médicos. ¿Qué cambio evita mejor que se repita?',
        en: 'At a diving school, an agent reminds students of their classes with `send_email`, which accepts any address and any text. Yesterday it sent a supplier the list of students with their medical details. Which change best keeps it from happening again?',
      },
      hint: {
        es: 'Busque el cambio con el que ese correo no podría salir, aunque Claude lo pidiera.',
        en: 'Look for the change that would keep that email from going out even if Claude asked for it.',
      },
      options: [
        {
          id: 'reminder-tool',
          text: {
            es: 'Cambiarla por `send_class_reminder`, que recibe el alumno y la clase y arma sola el correo',
            en: 'Replace it with `send_class_reminder`, which takes the student and the class and builds the email itself',
          },
          correct: true,
          why: {
            es: 'La herramienta nueva no tiene dónde escribir otra dirección ni otro contenido. El límite está en su código y no depende de lo que Claude decida ese día.',
            en: 'The new tool has nowhere to put another address or other content. The limit is in its code and doesn’t depend on what Claude decides that day.',
          },
        },
        {
          id: 'describe-purpose',
          text: {
            es: 'Agregar a la descripción de `send_email` que solo sirve para escribir a los alumnos sobre sus clases',
            en: 'Add to the description of `send_email` that it is only for writing to students about their classes',
          },
          correct: false,
          why: {
            es: 'La descripción orienta a Claude, pero la herramienta seguiría aceptando la dirección del proveedor y enviando el correo.',
            en: 'The description guides Claude, but the tool would still accept the supplier’s address and send the email.',
          },
        },
        {
          id: 'check-twice',
          text: {
            es: 'Pedir en el prompt del sistema que revise dos veces la dirección y el texto antes de cada envío',
            en: 'Ask in the system prompt for the address and the text to be checked twice before every email',
          },
          correct: false,
          why: {
            es: 'El mismo agente que se equivocó haría la revisión. Si vuelve a equivocarse, nada detiene el correo.',
            en: 'The same agent that made the mistake would do the checking. If it gets it wrong again, nothing stops the email.',
          },
        },
        {
          id: 'daily-copies',
          text: {
            es: 'Guardar una copia de cada correo, para que una persona los revise todos al final del día',
            en: 'Keep a copy of every email, so that a person can go through them all at the end of the day',
          },
          correct: false,
          why: {
            es: 'La revisión descubriría el error cuando los datos ya salieron. Sirve para enterarse, y aquí hacía falta impedirlo.',
            en: 'The review would find the mistake once the data was already out. It helps you find out, and here the email had to be prevented.',
          },
        },
      ],
    },
    {
      id: 'practice-art-gallery',
      type: 'single',
      objective: 'share-by-role',
      prompt: {
        es: 'Una galería de arte usa el Claude Agent SDK con tres subagentes. Al que redacta las fichas de las obras lo definió con una `description` y un `prompt`, y nada más. Ayer cambió el precio de un cuadro con `update_price`, una herramienta pensada para otro subagente. ¿Por qué la tenía?',
        en: 'An art gallery uses the Claude Agent SDK with three subagents. The one that writes the notes about the works was defined with a `description` and a `prompt`, and nothing else. Yesterday it changed the price of a painting with `update_price`, a tool meant for another subagent. Why did it have that tool?',
      },
      hint: {
        es: 'Fíjese en lo que le falta a esa definición.',
        en: 'Look at what that definition is missing.',
      },
      options: [
        {
          id: 'no-tools-field',
          text: {
            es: 'Falta el campo `tools`, y sin él recibe todas las disponibles para subagentes',
            en: 'The `tools` field is missing, and without it the subagent gets all those available to subagents',
          },
          correct: true,
          why: {
            es: 'Sin una lista propia, un subagente recibe todas las herramientas que hay para subagentes.[^sdk-subagents] Con `tools` y las dos o tres de su papel, `update_price` no le habría llegado.',
            en: 'Without a list of its own, a subagent gets every tool there is for subagents.[^sdk-subagents] With `tools` and the two or three for its role, `update_price` would never have reached it.',
          },
        },
        {
          id: 'prompt-silent',
          text: {
            es: 'El `prompt` no aclara que los precios son de otro, y el SDK entiende que puede tocarlos',
            en: 'The `prompt` doesn’t say that prices belong to another one, and the SDK takes that as permission',
          },
          correct: false,
          why: {
            es: 'El SDK no deduce las herramientas de las instrucciones. Una frase sobre los precios ayudaría, pero `update_price` seguiría en manos del que redacta.',
            en: 'The SDK doesn’t work out the tools from the instructions. A sentence about prices would help, but the writer would still have `update_price`.',
          },
        },
        {
          id: 'inherited-by-use',
          text: {
            es: 'El otro subagente la usó antes, y las herramientas usadas quedan abiertas para los demás',
            en: 'The other subagent used it earlier, and tools that have been used stay open to the rest',
          },
          correct: false,
          why: {
            es: 'Que un subagente use una herramienta no se la da a los demás. Lo que cada uno recibe lo decide su propia definición.',
            en: 'One subagent using a tool doesn’t give it to the others. What each one gets is decided by its own definition.',
          },
        },
        {
          id: 'vague-description',
          text: {
            es: 'La `description` es muy general, y el SDK reparte las herramientas según ese texto',
            en: 'The `description` is too general, and the SDK shares out the tools based on that text',
          },
          correct: false,
          why: {
            es: 'La `description` dice cuándo conviene llamar a ese subagente.[^sdk-subagents] Ningún texto, general o preciso, cambia su lista de herramientas.',
            en: 'The `description` says when to call on that subagent.[^sdk-subagents] No text, general or precise, changes its list of tools.',
          },
        },
      ],
    },
    {
      id: 'practice-catering',
      type: 'single',
      objective: 'force-first',
      prompt: {
        es: 'Una empresa de banquetes tiene cuatro programas con Claude, y su modelo admite todos los valores de `tool_choice`. ¿En cuál conviene forzar una herramienta concreta en la primera solicitud?',
        en: 'A catering company has four programs that use Claude, and its model accepts every `tool_choice` value. In which one should the first request force a particular tool?',
      },
      hint: {
        es: 'Busque el programa en el que ya se sabe qué herramienta va primero, llegue lo que llegue.',
        en: 'Look for the program where you know which tool goes first, whatever comes in.',
      },
      options: [
        {
          id: 'quote-from-menu',
          text: {
            es: 'El que prepara presupuestos: lee el menú pedido y con eso calcula la compra y el personal',
            en: 'The one that prepares quotes: it reads the requested menu and from that works out the shopping and the staff',
          },
          correct: true,
          why: {
            es: 'Los dos cálculos dependen del menú, así que leerlo va primero en todos los casos. Las solicitudes siguientes vuelven a `auto`.',
            en: 'Both calculations depend on the menu, so reading it comes first in every case. The next requests go back to `auto`.',
          },
        },
        {
          id: 'sort-emails',
          text: {
            es: 'El que clasifica correos: cada uno termina en una de tres herramientas, según lo que diga el cliente',
            en: 'The one that sorts emails: each one ends in one of three tools, depending on what the customer says',
          },
          correct: false,
          why: {
            es: 'Hace falta una llamada, pero cuál depende del correo. Para eso sirve `any`.',
            en: 'A call is needed, but which one depends on the email. That is what `any` is for.',
          },
        },
        {
          id: 'answer-chat',
          text: {
            es: 'El que contesta el chat: unas preguntas piden buscar la reserva y otras se responden sin consultar nada',
            en: 'The one that answers the chat: some questions need a booking lookup and others need no lookup at all',
          },
          correct: false,
          why: {
            es: 'Una consulta forzada sobraría en muchos mensajes. Con `auto`, Claude busca la reserva cuando hace falta.',
            en: 'A forced lookup would be unnecessary for many messages. With `auto`, Claude looks up the booking when it needs to.',
          },
        },
        {
          id: 'help-drivers',
          text: {
            es: 'El que ayuda a los choferes: tiene 24 herramientas de cuatro áreas y a menudo elige una que no es',
            en: 'The one that helps the drivers: it has 24 tools from four areas and often picks the wrong one',
          },
          correct: false,
          why: {
            es: 'La herramienta adecuada cambia con cada pregunta, así que forzar una acertaría pocas veces. Aquí conviene repartir las 24 por papel.',
            en: 'The right tool changes with each question, so forcing one would seldom be right. Here the 24 should be shared out by role.',
          },
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'quiz-cookie-labels',
      type: 'single',
      objective: 'spot-overload',
      prompt: {
        es: 'En una fábrica de galletas, un agente calcula las calorías y otro redacta la etiqueta. Los dos comparten las mismas 14 herramientas. Algunas etiquetas salen con otro número. El registro muestra que el segundo agente recibió el valor correcto y lo volvió a calcular con `run_formula`, con la receta de otra galleta. ¿Cuál es la causa más probable?',
        en: 'At a cookie factory, one agent works out the calories and another one writes the label. Both share the same 14 tools. Some labels come out with a different number. The log shows that the second agent received the right value and worked it out again with `run_formula`, using another cookie’s recipe. What is the most likely cause?',
      },
      options: [
        {
          id: 'foreign-tool',
          text: {
            es: 'El que redacta tiene una herramienta que es del otro papel, y la usa mal',
            en: 'The one that writes has a tool that belongs to the other role, and misuses it',
          },
          correct: true,
          why: {
            es: 'Un agente tiende a usar mal las herramientas ajenas a su especialidad.[^ccar-f-guide] Si `run_formula` queda solo en la lista del que calcula, el otro escribe la etiqueta con el valor que recibió.',
            en: 'An agent tends to misuse tools outside its specialty.[^ccar-f-guide] If `run_formula` stays only on the list of the one that calculates, the other one writes the label with the value it received.',
          },
        },
        {
          id: 'incomplete-handoff',
          text: {
            es: 'El que calcula entrega los valores sin explicar cómo los obtuvo, y el otro no se fía',
            en: 'The one that calculates delivers the values without explaining them, so the other one doesn’t trust them',
          },
          correct: false,
          why: {
            es: 'El valor llegó bien, y el registro no muestra ninguna duda sobre él. Con una explicación más larga, `run_formula` seguiría a su alcance.',
            en: 'The value arrived correctly, and the log shows no doubt about it. With a longer explanation, `run_formula` would still be within reach.',
          },
        },
        {
          id: 'short-description',
          text: {
            es: 'La descripción de `run_formula` es corta, y el que redacta la confunde con otra',
            en: 'The description of `run_formula` is short, and the one that writes mixes it up with another',
          },
          correct: false,
          why: {
            es: 'No la confundió: quería calcular calorías, y para eso es. El error es que calcule quien tenía que escribir.',
            en: 'It didn’t mix it up: it wanted to work out calories, and that is what the tool does. The mistake is that the agent meant to write is calculating.',
          },
        },
        {
          id: 'double-assignment',
          text: {
            es: 'El coordinador reparte mal el trabajo y les encarga el cálculo a los dos agentes',
            en: 'The coordinator hands out the work badly and gives the calculation to both agents',
          },
          correct: false,
          why: {
            es: 'El segundo agente recibió el valor ya calculado, así que el encargo estaba bien repartido. Repitió el cálculo porque tenía con qué hacerlo.',
            en: 'The second agent received the value already worked out, so the job was split correctly. It repeated the calculation because it had the means to.',
          },
        },
      ],
    },
    {
      id: 'quiz-trade-fairs',
      type: 'single',
      objective: 'share-by-role',
      prompt: {
        es: 'Una empresa que organiza ferias tiene cinco agentes, cada uno con cuatro o cinco herramientas de su papel. Un par de veces al mes, alguno le pide al coordinador algo que no puede hacer solo. La directora propone darles a todos las 23 herramientas, para que ninguno se quede sin la que necesita. ¿Qué conviene responder?',
        en: 'A company that organizes trade fairs has five agents, each with four or five tools for its role. A couple of times a month, one of them asks the coordinator for something it can’t do alone. The director suggests giving all of them the 23 tools, so that none is left without the one it needs. What is the best reply?',
      },
      options: [
        {
          id: 'keep-lists',
          text: {
            es: 'Dejar las listas como están: las consultas son pocas, y con 23 cada agente elegiría peor',
            en: 'Leave the lists as they are: the questions are few, and with 23 each agent would choose worse',
          },
          correct: true,
          why: {
            es: 'Dos consultas al mes cuestan muy poco. Las 23 herramientas complicarían todas las decisiones de los cinco agentes y los invitarían a hacer trabajo ajeno.',
            en: 'Two questions a month cost very little. The 23 tools would complicate every decision the five agents make and invite them to do each other’s work.',
          },
        },
        {
          id: 'with-prompt-rules',
          text: {
            es: 'Aceptar, y escribir en el prompt de cada agente qué herramientas son de los otros',
            en: 'Accept, and write in each agent’s prompt which tools belong to the others',
          },
          correct: false,
          why: {
            es: 'Cada agente tendría que descartar unas 18 en cada paso, y nada le impediría llamarlas. La lista corta consigue lo mismo sin reglas.',
            en: 'Each agent would have to rule out some 18 of them at every step, and nothing would stop it from calling them. The short list does the same without rules.',
          },
        },
        {
          id: 'with-descriptions',
          text: {
            es: 'Aceptar, después de mejorar las descripciones para que las 23 se distingan bien',
            en: 'Accept, after improving the descriptions so that all 23 are easy to tell apart',
          },
          correct: false,
          why: {
            es: 'Unas buenas descripciones evitan confundir dos herramientas. Siguen siendo 23 opciones, y 18 son para el trabajo de otro.',
            en: 'Good descriptions keep two tools from being mixed up. There are still 23 options, and 18 of them are for someone else’s work.',
          },
        },
        {
          id: 'one-tool-per-question',
          text: {
            es: 'Darle a cada agente una herramienta nueva por cada cosa que tuvo que pedir',
            en: 'Give each agent a new tool for every single thing it has had to ask for',
          },
          correct: false,
          why: {
            es: 'Una herramienta de otro papel se justifica cuando la necesidad es muy frecuente.[^ccar-f-guide] A dos consultas por mes, las listas crecerían por casos que casi no se repiten.',
            en: 'A cross-role tool is justified when the need is very frequent.[^ccar-f-guide] At two questions a month, the lists would grow for cases that hardly ever come up again.',
          },
        },
      ],
    },
    {
      id: 'quiz-board-games',
      type: 'single',
      objective: 'share-by-role',
      prompt: {
        es: 'En una empresa que traduce juegos de mesa, el agente que traduce consulta el glosario en cada página con `lookup_term`, una herramienta de solo lectura. Con ella resuelve casi todas sus dudas. Las demás son términos nuevos, que otro agente acuerda con el autor del juego. ¿Qué diseño conviene para esos términos?',
        en: 'At a company that translates board games, the agent that translates looks up the glossary on every page with `lookup_term`, a read-only tool. That settles almost all of its questions. The rest are new terms, which another agent agrees on with the game’s author. Which design fits those terms?',
      },
      options: [
        {
          id: 'through-coordinator',
          text: {
            es: 'El traductor los envía al coordinador, que se los encarga al agente que habla con el autor',
            en: 'The translator sends them to the coordinator, which gives them to the agent that talks to the author',
          },
          correct: true,
          why: {
            es: 'Un término nuevo pide una conversación con el autor, y ya hay un agente para eso. `lookup_term` sigue pequeña y cubre lo que hace falta en cada página.',
            en: 'A new term needs a conversation with the author, and there is already an agent for that. `lookup_term` stays small and covers what every page needs.',
          },
        },
        {
          id: 'extend-lookup',
          text: {
            es: 'Ampliar `lookup_term` para que también le escriba al autor y guarde el término acordado',
            en: 'Extend `lookup_term` so that it also writes to the author and saves the agreed term',
          },
          correct: false,
          why: {
            es: 'Una herramienta que solo leía pasaría a enviar mensajes y a cambiar el glosario. El traductor tendría a mano el trabajo del otro agente en cada página.',
            en: 'A tool that only read would start sending messages and changing the glossary. The translator would have the other agent’s work within reach on every page.',
          },
        },
        {
          id: 'share-author-tools',
          text: {
            es: 'Darle al traductor las herramientas del otro agente, para que cierre cada término en el momento',
            en: 'Give the translator the other agent’s tools, so that it settles each term on the spot',
          },
          correct: false,
          why: {
            es: 'Tendría herramientas de otro papel para los casos menos frecuentes. Lo probable es que las use mal y que el autor reciba mensajes de dos agentes.',
            en: 'It would have tools from another role for its least frequent cases. It would probably misuse them, and the author would get messages from two agents.',
          },
        },
        {
          id: 'remove-lookup',
          text: {
            es: 'Quitarle `lookup_term` y pasar todas las dudas por el coordinador, para tener un solo camino',
            en: 'Take `lookup_term` away and send every question through the coordinator, to have a single route',
          },
          correct: false,
          why: {
            es: 'Cada página haría varios viajes por una consulta que hoy es inmediata. La necesidad más frecuente es la que justifica la herramienta.',
            en: 'Each page would make several trips for a lookup that is immediate today. The most frequent need is what justifies the tool.',
          },
        },
      ],
    },
    {
      id: 'quiz-water-delivery',
      type: 'single',
      objective: 'constrain-tool',
      prompt: {
        es: 'Una empresa lleva agua embotellada a las casas. Uno de sus agentes solo pausa las entregas de quien se va de viaje. Lo hace con `update_account`, que recibe el nombre de un campo de la cuenta y un valor nuevo, y acepta cualquiera. El martes pausó una entrega y de paso borró el descuento de la clienta. ¿Qué herramienta conviene darle?',
        en: 'A company delivers bottled water to people’s homes. One of its agents does nothing but pause the deliveries of customers who go away. It uses `update_account`, which takes the name of a field in the account and a new value, and accepts any. On Tuesday it paused a delivery and also erased the customer’s discount. Which tool should it have?',
      },
      options: [
        {
          id: 'pause-only',
          text: {
            es: '`pause_delivery`, que recibe la cuenta y dos fechas, y las comprueba antes de guardar la pausa',
            en: '`pause_delivery`, which takes the account and two dates, and checks them before saving the pause',
          },
          correct: true,
          why: {
            es: 'Solo puede guardar una pausa, así que el descuento queda fuera de su alcance aunque Claude se equivoque. El código rechaza también unas fechas que no tengan sentido.',
            en: 'It can only save a pause, so the discount stays out of its reach even if Claude gets something wrong. The code also rejects dates that make no sense.',
          },
        },
        {
          id: 'with-reason',
          text: {
            es: '`update_account`, con un dato más, `reason`, para que Claude explique cada cambio que hace',
            en: '`update_account`, with one more input, `reason`, so that Claude explains each change it makes',
          },
          correct: false,
          why: {
            es: 'Pedir una explicación no impide el cambio: el descuento se borraría con un motivo al lado. Ese dato sirve para averiguar después qué pasó.',
            en: 'Asking for an explanation doesn’t prevent the change: the discount would be erased with a reason next to it. That input helps someone find out later what happened.',
          },
        },
        {
          id: 'returns-old-value',
          text: {
            es: '`update_account`, que además devuelva el valor anterior, para que Claude pueda deshacer el cambio',
            en: '`update_account`, returning the previous value as well, so that Claude can undo the change',
          },
          correct: false,
          why: {
            es: 'Claude tendría que darse cuenta del error, y mientras tanto la clienta se queda sin descuento. La herramienta seguiría aceptando cualquier campo.',
            en: 'Claude would have to notice the mistake, and in the meantime the customer has no discount. The tool would still accept any field.',
          },
        },
        {
          id: 'lists-the-fields',
          text: {
            es: '`update_account`, con una descripción que diga qué campos de la cuenta puede cambiar este agente',
            en: '`update_account`, with a description that says which account fields this agent may change',
          },
          correct: false,
          why: {
            es: 'La descripción orienta a Claude, pero el código borraría el descuento igual si Claude lo pide. Un límite que tiene que cumplirse siempre va en el código.',
            en: 'The description guides Claude, but the code would still erase the discount if Claude asked for it. A limit that has to hold every time belongs in the code.',
          },
        },
      ],
    },
    {
      id: 'quiz-air-conditioning',
      type: 'single',
      objective: 'choose-tool-choice',
      prompt: {
        es: 'Una empresa de aires acondicionados prepara dos agentes. El primero conversa con los clientes: unas veces busca una visita y otras solo contesta. El segundo pone cada reporte de avería en una de cuatro colas, cada una con su herramienta, y un programa espera esa llamada. El modelo admite todos los valores de `tool_choice`. ¿Cuáles convienen?',
        en: 'An air conditioning company is preparing two agents. The first one talks with customers: sometimes it looks up a visit and sometimes it only answers. The second one puts each fault report in one of four queues, each with its own tool, and a program is waiting for that call. The model accepts every `tool_choice` value. Which ones fit?',
      },
      options: [
        {
          id: 'auto-and-any',
          text: {
            es: '`auto` para el primero y `any` para el segundo',
            en: '`auto` for the first one and `any` for the second',
          },
          correct: true,
          why: {
            es: 'El primero necesita poder contestar sin herramientas. El segundo tiene que terminar en una llamada, y la cola se sabe después de leer el reporte.',
            en: 'The first one needs to be able to answer without tools. The second one has to end in a call, and the queue is known only after reading the report.',
          },
        },
        {
          id: 'any-for-both',
          text: {
            es: '`any` para los dos, y así ninguno contesta de memoria',
            en: '`any` for both, so that neither one answers from memory',
          },
          correct: false,
          why: {
            es: 'El primero llamaría a una herramienta hasta para dar los buenos días. Muchas de sus respuestas no necesitan ninguna.',
            en: 'The first one would call a tool even to say good morning. Many of its answers don’t need one.',
          },
        },
        {
          id: 'auto-for-both',
          text: {
            es: '`auto` para los dos, con una instrucción en el segundo: «use una cola»',
            en: '`auto` for both, with an instruction in the second one: “use a queue”',
          },
          correct: false,
          why: {
            es: 'Con `auto`, el segundo todavía puede contestar con un texto, y el programa se quedaría esperando. La instrucción ayuda y no lo asegura.',
            en: 'With `auto`, the second one can still answer with text, and the program would be left waiting. The instruction helps but doesn’t guarantee the call.',
          },
        },
        {
          id: 'force-main-queue',
          text: {
            es: '`auto` para el primero y, en el segundo, la cola más usada como herramienta forzada',
            en: '`auto` for the first one and, for the second, the busiest queue as a forced tool',
          },
          correct: false,
          why: {
            es: 'Todas las averías irían a la misma cola. Forzar una herramienta conviene cuando ya se sabe cuál toca, y aquí depende del reporte.',
            en: 'Every fault would go to the same queue. Forcing a tool fits when you already know which one is needed, and here it depends on the report.',
          },
        },
      ],
    },
    {
      id: 'quiz-bus-terminal',
      type: 'single',
      objective: 'choose-tool-choice',
      prompt: {
        es: 'Una terminal de autobuses registra los objetos encontrados con `log_found` y los perdidos con `log_missing`. Claude a veces contestaba con texto, y el equipo puso `any`. Ya no falta ningún registro, pero muchas maletas perdidas aparecen como encontradas. Las descripciones dicen «Registra un objeto» y «Anota un objeto». ¿Qué conviene cambiar?',
        en: 'A bus terminal records found items with `log_found` and lost ones with `log_missing`. Claude sometimes answered with text, so the team set `any`. No record is missing now, but many lost suitcases show up as found. The descriptions say “Records an item” and “Writes down an item”. What should change?',
      },
      options: [
        {
          id: 'sharpen-descriptions',
          text: {
            es: 'Las descripciones, para que digan qué avisos van en cada una, sin tocar `any`',
            en: 'The descriptions, so that they say which reports go in each one, leaving `any` alone',
          },
          correct: true,
          why: {
            es: '`any` ya cumple su parte, porque siempre llega una llamada. Cuál llega depende de los nombres y las descripciones, y estas dos dicen casi lo mismo.',
            en: '`any` is doing its part, because a call always arrives. Which one arrives depends on the names and descriptions, and these two say almost the same.',
          },
        },
        {
          id: 'force-missing',
          text: {
            es: 'El valor `any`, por `log_missing` como herramienta forzada, que es la que falla',
            en: 'The value `any`, replaced by `log_missing` as a forced tool, since that is the one failing',
          },
          correct: false,
          why: {
            es: 'Se arreglarían las maletas perdidas y se estropearían las encontradas. Todos los avisos quedarían en `log_missing`.',
            en: 'The lost suitcases would be fixed and the found ones would go wrong. Every report would end up in `log_missing`.',
          },
        },
        {
          id: 'return-to-auto',
          text: {
            es: 'El valor `any`, por `auto`, para que Claude conteste con texto cuando tenga dudas',
            en: 'The value `any`, replaced by `auto`, so that Claude answers with text when in doubt',
          },
          correct: false,
          why: {
            es: 'Volverían a faltar registros. Además, las dos descripciones seguirían sin decirle en qué se distinguen.',
            en: 'Records would go missing again. Besides, the two descriptions still wouldn’t tell it how the tools differ.',
          },
        },
        {
          id: 'strict-schemas',
          text: {
            es: 'Los esquemas de las dos, con `strict: true`, para que Claude no se equivoque al llamarlas',
            en: 'The schemas of both, with `strict: true`, so that Claude makes no mistakes when it calls them',
          },
          correct: false,
          why: {
            es: '`strict: true` asegura que los datos de una llamada sigan el esquema de la herramienta.[^api-define-tools] Una maleta perdida puede quedar en `log_found` con todos sus datos bien escritos.',
            en: '`strict: true` makes the data in a call follow the tool’s schema.[^api-define-tools] A lost suitcase can end up in `log_found` with all its data in the right form.',
          },
        },
      ],
    },
    {
      id: 'quiz-old-records',
      type: 'single',
      objective: 'force-first',
      prompt: {
        es: 'Un archivo cataloga discos antiguos con tres herramientas. La primera solicitud fuerza `read_sleeve`, que lee la carátula. Las siguientes llevan `any`, para buscar lo que falte. El programa da un disco por terminado cuando Claude contesta sin llamar a nada. El registro muestra búsquedas de datos que ya estaban en la conversación, y ningún disco terminado. ¿Qué lo explica?',
        en: 'An archive catalogs old vinyl records with three tools. The first request forces `read_sleeve`, which reads the sleeve. The next ones have `any`, to look for whatever is missing. The program treats a record as finished when Claude answers without calling anything. The log shows searches for facts that were already in the conversation, and not one finished record. What explains it?',
      },
      options: [
        {
          id: 'any-never-ends',
          text: {
            es: 'Con `any`, cada respuesta tiene que traer una llamada, aunque ya no falte ningún dato',
            en: 'With `any`, every response has to bring a call, even when no fact is missing any more',
          },
          correct: true,
          why: {
            es: 'El programa espera una respuesta sin llamadas, y con `any` esa respuesta no llega nunca. Con `auto` después de la primera solicitud, Claude busca lo que falta y termina cuando ya lo tiene.',
            en: 'The program is waiting for a response without calls, and with `any` that response never comes. With `auto` after the first request, Claude looks for what is missing and finishes once it has it.',
          },
        },
        {
          id: 'still-forced',
          text: {
            es: 'La herramienta de la primera solicitud sigue forzada en las demás, aunque lleven `any`',
            en: 'The tool from the first request is still forced in the others, even though they have `any`',
          },
          correct: false,
          why: {
            es: '`tool_choice` vale solo para la solicitud que lo lleva. Si `read_sleeve` siguiera forzada, el registro mostraría la misma carátula en cada vuelta, sin ninguna búsqueda.',
            en: '`tool_choice` counts only for the request that carries it. If `read_sleeve` were still forced, the log would show the same sleeve in every round, with no searches.',
          },
        },
        {
          id: 'results-lost',
          text: {
            es: 'Con `any`, Claude no recibe los resultados anteriores y empieza de nuevo cada vez',
            en: 'With `any`, Claude doesn’t receive the earlier results and starts over each time',
          },
          correct: false,
          why: {
            es: '`tool_choice` no quita nada de la conversación, y el registro dice que los datos estaban ahí. Claude repite las búsquedas porque tiene que llamar a algo.',
            en: '`tool_choice` takes nothing out of the conversation, and the log says the facts were there. Claude repeats the searches because it has to call something.',
          },
        },
        {
          id: 'similar-searches',
          text: {
            es: 'Las dos búsquedas tienen descripciones parecidas, y Claude no sabe cuál termina el disco',
            en: 'The two search tools have similar descriptions, and Claude can’t tell which one finishes the record',
          },
          correct: false,
          why: {
            es: 'Ninguna búsqueda termina el disco: el programa espera una respuesta sin llamadas. Unas descripciones mejores ayudarían a elegir, y seguiría habiendo una llamada en cada respuesta.',
            en: 'Neither search finishes the record: the program is waiting for a response without calls. Better descriptions would help it choose, and there would still be a call in every response.',
          },
        },
      ],
    },
    {
      id: 'quiz-custom-curtains',
      type: 'single',
      objective: 'force-first',
      prompt: {
        es: 'Una tienda hace cortinas a la medida de cada ventana. Claude tiene que llamar primero a `read_measurements`, que lee las medidas que envió el cliente, y luego a `order_fabric` o a `order_samples`. El prompt ya lo pide, pero a veces Claude encarga la tela sin leer las medidas. El modelo admite todos los valores de `tool_choice`. ¿Qué cambio lo corrige mejor?',
        en: 'A store makes curtains to fit each window. Claude has to call `read_measurements` first, which reads the measurements the customer sent, and then `order_fabric` or `order_samples`. The prompt already asks for this, but sometimes Claude orders the fabric without reading the measurements. The model accepts every `tool_choice` value. Which change fixes it best?',
      },
      options: [
        {
          id: 'force-then-auto',
          text: {
            es: 'Forzar `read_measurements` en la primera solicitud y dejar `auto` en las siguientes',
            en: 'Force `read_measurements` in the first request and leave `auto` in the ones that follow',
          },
          correct: true,
          why: {
            es: 'En la primera respuesta, Claude no puede llamar a otra herramienta, así que las medidas se leen antes de encargar nada. Después elige entre la tela y las muestras con esa información.',
            en: 'In the first response, Claude can’t call another tool, so the measurements are read before anything is ordered. Then it chooses between the fabric and the samples with that information.',
          },
        },
        {
          id: 'any-first',
          text: {
            es: 'Poner `any` en la primera solicitud, para que no se salte las herramientas, y luego `auto`',
            en: 'Use `any` in the first request, so that it doesn’t skip the tools, and `auto` after that',
          },
          correct: false,
          why: {
            es: '`order_fabric` también cuenta como una llamada, y Claude podría empezar por ella. `any` no fija el orden.',
            en: '`order_fabric` counts as a call too, and Claude could start with it. `any` doesn’t set the order.',
          },
        },
        {
          id: 'first-in-list',
          text: {
            es: 'Poner `read_measurements` al principio de la lista y decir en su descripción que va primero',
            en: 'Put `read_measurements` at the top of the list and say in its description that it goes first',
          },
          correct: false,
          why: {
            es: 'Estar primera en la lista no obliga a Claude a llamarla primero. La descripción ayuda, igual que el prompt, y el prompt ya falló.',
            en: 'Being first on the list doesn’t make Claude call it first. The description helps, as the prompt does, and the prompt has already failed.',
          },
        },
        {
          id: 'examples-in-prompt',
          text: {
            es: 'Agregar al prompt dos ejemplos completos, con las medidas leídas antes de cada encargo',
            en: 'Add two complete examples to the prompt, with the measurements read before each order',
          },
          correct: false,
          why: {
            es: 'Con ejemplos puede fallar menos, pero Claude conserva la opción de empezar por otra. Cuando el primer paso no cambia, la solicitud puede exigirlo.',
            en: 'With examples it may fail less often, but Claude keeps the option of starting with another tool. When the first step never changes, the request can demand it.',
          },
        },
      ],
    },
  ],
  flashcards: [
    {
      id: 'card-too-many',
      front: {
        es: 'Un agente tiene demasiadas herramientas y elige mal. ¿Qué cambia usted?',
        en: 'An agent has too many tools and chooses badly. What do you change?',
      },
      back: {
        es: 'Las reparte por papel: cada agente recibe solo las pocas que necesita.',
        en: 'You share them out by role: each agent gets only the few it needs.',
      },
    },
    {
      id: 'card-wrong-role',
      front: {
        es: '¿Qué suele pasar cuando un agente tiene herramientas de otro papel?',
        en: 'What tends to happen when an agent has tools from another role?',
      },
      back: {
        es: 'Las usa mal. Por ejemplo, un agente de síntesis (synthesis agent) que se pone a buscar en la web.',
        en: 'It misuses them. For example, a synthesis agent that starts searching the web.',
      },
    },
    {
      id: 'card-cross-role',
      front: {
        es: '¿Cuándo conviene darle a un agente una herramienta de otro papel (cross-role tool)?',
        en: 'When does it make sense to give an agent a cross-role tool?',
      },
      back: {
        es: 'Cuando la necesita muy a menudo para algo pequeño. Se da limitada, y lo complejo sigue pasando por el coordinador.',
        en: 'When it needs it very often for something small. Keep the tool limited, and let complex cases go through the coordinator.',
      },
    },
    {
      id: 'card-constrained',
      front: {
        es: '¿Qué hace una herramienta limitada (constrained tool) que no hace una general?',
        en: 'What does a constrained tool do that a general one doesn’t?',
      },
      back: {
        es: 'Revisa en su código lo que recibe y rechaza lo que no corresponde. Por ejemplo, abre documentos y no cualquier dirección.',
        en: 'It checks what it receives in its own code and rejects what doesn’t belong. For example, it opens documents and not just any address.',
      },
    },
    {
      id: 'card-auto',
      front: {
        es: '¿Qué puede hacer Claude con tool_choice en auto?',
        en: 'What can Claude do with tool_choice set to auto?',
      },
      back: {
        es: 'Llamar a una herramienta o contestar solo con texto. Conviene en un chat.',
        en: 'Call a tool or answer with text alone. It fits a chat.',
      },
    },
    {
      id: 'card-any',
      front: {
        es: '¿Qué asegura any y qué no?',
        en: 'What does any guarantee, and what doesn’t it?',
      },
      back: {
        es: 'Asegura que Claude llame a alguna herramienta. No asegura que sea la correcta.',
        en: 'It guarantees that Claude calls some tool. It doesn’t guarantee that it is the right one.',
      },
    },
    {
      id: 'card-force-first',
      front: {
        es: '¿Cómo se consigue que una herramienta vaya primero y las demás después?',
        en: 'How do you make one tool run first and the others afterwards?',
      },
      back: {
        es: 'La primera solicitud la nombra en tool_choice. Las siguientes llevan su resultado y vuelven a auto.',
        en: 'The first request names it in tool_choice. The next ones carry its result and go back to auto.',
      },
    },
    {
      id: 'card-no-tools-field',
      front: {
        es: 'En el Agent SDK, ¿qué herramientas recibe un subagente definido sin el campo tools?',
        en: 'In the Agent SDK, which tools does a subagent defined without the tools field get?',
      },
      back: {
        es: 'Todas las disponibles para subagentes. Por eso conviene escribir la lista de su papel.',
        en: 'Every tool available to subagents. That is why it helps to write the list for its role.',
      },
    },
  ],
}
