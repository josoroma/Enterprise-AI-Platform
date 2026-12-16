import type { Lesson } from '@/lib/content/schema'

const FIRST_DEFINITIONS = {
  es: `const tools = [
  {
    name: 'search_items',
    description: 'Busca libros.',
    input_schema: {
      type: 'object',
      properties: {
        query: { type: 'string' },
      },
      required: ['query'],
    },
  },
  {
    name: 'lookup_items',
    description: 'Consulta libros.',
    input_schema: {
      type: 'object',
      properties: {
        query: { type: 'string' },
      },
      required: ['query'],
    },
  },
]`,
  en: `const tools = [
  {
    name: 'search_items',
    description: 'Searches books.',
    input_schema: {
      type: 'object',
      properties: {
        query: { type: 'string' },
      },
      required: ['query'],
    },
  },
  {
    name: 'lookup_items',
    description: 'Looks up books.',
    input_schema: {
      type: 'object',
      properties: {
        query: { type: 'string' },
      },
      required: ['query'],
    },
  },
]`,
}

const REWRITTEN_DEFINITION = {
  es: `const lookupItems = {
  name: 'lookup_items',
  description: [
    // Para qué sirve y qué devuelve
    'Da los préstamos de un socio:',
    'título, vencimiento y multa.',
    // Cuándo usarla: ejemplos
    'Úsela para «¿Cuándo vence mi',
    'libro?» o «¿Debo una multa?».',
    // Formato de entrada
    'Pide el número de carné:',
    '8 cifras, como 00418273.',
    // Caso límite
    'Si no hay préstamos, devuelve',
    'una lista vacía.',
    // Frontera con la otra
    'No busca en el catálogo:',
    'para eso use search_items.',
  ].join(' '),
  input_schema: {
    type: 'object',
    properties: {
      card_number: { type: 'string' },
    },
    required: ['card_number'],
  },
}`,
  en: `const lookupItems = {
  name: 'lookup_items',
  description: [
    // What it is for and returns
    'Gets the loans of a member:',
    'title, due date and fine.',
    // When to use it: examples
    'Use it for “When is my book',
    'due?” or “Do I owe a fine?”.',
    // Input format
    'Takes the library card number:',
    '8 digits, like 00418273.',
    // Edge case
    'If there are no loans, it',
    'returns an empty list.',
    // Boundary with the other one
    'It does not search the catalog:',
    'use search_items for that.',
  ].join(' '),
  input_schema: {
    type: 'object',
    properties: {
      card_number: { type: 'string' },
    },
    required: ['card_number'],
  },
}`,
}

const SYSTEM_PROMPT = {
  es: `Usted es el asistente de una red
de bibliotecas públicas.
Atienda a los socios con amabilidad.
Si preguntan por libros, busque
en el catálogo.
Si falta un dato, pídalo antes
de contestar.`,
  en: `You are the assistant of a network
of public libraries.
Be kind to the members.
If they ask about books, search
the catalog.
If something is missing, ask for it
before you answer.`,
}

export const DESCRIBING_TOOLS: Lesson = {
  id: 'describing-tools',
  title: {
    es: 'Claude elige una herramienta por su descripción',
    en: 'Claude picks a tool by its description',
  },
  summary: {
    es: 'El asistente de unas bibliotecas busca en el catálogo cuando le preguntan por un préstamo. Al terminar sabrá describir dos herramientas parecidas para que Claude no las confunda, decidir cuándo renombrar o dividir una y encontrar la instrucción que desvía los mensajes.',
    en: 'A library assistant searches the catalog when people ask about a loan. By the end you’ll be able to describe two similar tools so Claude doesn’t mix them up, decide when to rename or split one, and find the instruction that sends messages the wrong way.',
  },
  minutes: 28,
  reviewed: '2026-12-16',
  objectives: [
    {
      id: 'explain-choice',
      text: {
        es: 'Explicar por qué Claude confunde dos herramientas cuando sus descripciones son cortas o dicen casi lo mismo.',
        en: 'Explain why Claude mixes up two tools when their descriptions are short or say almost the same.',
      },
      tasks: ['2.1'],
      sections: ['two-tools-one-sentence', 'change-one-description'],
    },
    {
      id: 'write-description',
      text: {
        es: 'Escribir una descripción que diga para qué sirve la herramienta, qué datos espera, qué devuelve y cuándo conviene otra.',
        en: 'Write a description that says what the tool is for, what input it expects, what it returns and when another tool fits better.',
      },
      tasks: ['2.1'],
      sections: ['what-a-description-says'],
    },
    {
      id: 'rename-or-split',
      text: {
        es: 'Decidir entre describir mejor, renombrar, dividir o juntar herramientas.',
        en: 'Decide between describing tools better, renaming them, splitting them and joining them.',
      },
      tasks: ['2.1'],
      sections: ['what-a-description-says', 'rename-or-split'],
    },
    {
      id: 'find-pulling-rule',
      text: {
        es: 'Encontrar en el prompt del sistema una regla atada a una palabra que desvía los mensajes, y corregirla.',
        en: 'Find a rule in the system prompt that is tied to a word and sends messages the wrong way, and fix it.',
      },
      tasks: ['2.1'],
      sections: ['words-that-pull'],
    },
  ],
  sections: [
    {
      id: 'two-tools-one-sentence',
      title: {
        es: 'Dos herramientas con casi la misma frase',
        en: 'Two tools with almost the same sentence',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Damián mantiene el asistente en línea de una red de bibliotecas públicas. El lunes lee las conversaciones del fin de semana. Una socia escribió: «¿Cuándo devuelvo mis libros?». El asistente buscó en el catálogo y le preguntó qué título quería.',
            en: 'Damián looks after the online assistant of a network of public libraries. On Monday he reads the weekend’s conversations. One member wrote, “When are my books due?” The assistant searched the catalog and asked her which title she wanted.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Ningún programa falló. La fecha estaba en los préstamos de la socia, y para verlos hay otra herramienta. Claude eligió la del catálogo.',
            en: 'No program failed. The date was in the member’s loans, and there is another tool for those. Claude picked the one for the catalog.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Una [[tool|herramienta]] (tool) es una función que Claude puede pedir. Las que usted define las ejecuta su programa. Con cada solicitud, el programa le envía a Claude el nombre de cada una, su [[tool-description|descripción]] (description) y su [[input-schema|esquema de entrada]] (input schema), que dice qué datos recibe.[^api-define-tools] Claude compara el mensaje con las descripciones y decide si llama a alguna.[^api-tool-use-overview] El código de la función no lo recibe.',
            en: 'A [[tool|tool]] (herramienta) is a function that Claude can ask for. The ones you define are run by your program. With each request, the program sends Claude each tool’s name, its [[tool-description|description]] (descripción) and its [[input-schema|input schema]] (esquema de entrada), which says what data it takes.[^api-define-tools] Claude compares the message with the descriptions and decides whether to call one.[^api-tool-use-overview] It doesn’t get the function’s code.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Así estaban definidas las dos. Compare el nombre y la descripción de una con los de la otra.',
            en: 'This is how the two were defined. Compare the name and description of one with those of the other.',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'Las dos herramientas, como las recibe la API de Claude',
            en: 'The two tools, as the Claude API receives them',
          },
          code: FIRST_DEFINITIONS,
          highlight: [3, 4, 14, 15],
        },
        {
          kind: 'text',
          body: {
            es: 'La primera busca títulos en el catálogo y la segunda da los préstamos de un socio. Damián lo sabe porque conoce el código. A Claude solo le llegan dos nombres parecidos, dos frases («Busca libros» y «Consulta libros») y el mismo dato en las dos, `query`. Con descripciones tan cortas, la elección entre herramientas parecidas deja de ser confiable.[^ccar-f-guide]',
            en: 'The first one searches the catalog for titles, and the second gets a member’s loans. Damián knows that because he knows the code. All Claude gets is two similar names, two sentences (“Searches books” and “Looks up books”) and the same input in both, `query`. With descriptions this short, the choice between similar tools stops being reliable.[^ccar-f-guide]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Haga la prueba con un colega que no conozca el código. Si al leer las dos definiciones no puede decir con seguridad cuál usaría, no espere que Claude lo haga mejor.[^eng-context-engineering]',
            en: 'Try it with a colleague who doesn’t know the code. If they read the two definitions and can’t say for sure which one they would use, don’t expect Claude to do better.[^eng-context-engineering]',
          },
        },
      ],
    },
    {
      id: 'change-one-description',
      title: {
        es: 'Una descripción arregla unos mensajes y otros no',
        en: 'One description fixes some messages and not others',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'El laboratorio tiene seis mensajes de socios. A y B son las dos herramientas que acaba de leer, y C hace varios trámites. También verá una línea del [[system-prompt|prompt del sistema]] (system prompt), las instrucciones que el programa le envía a Claude antes de la conversación.',
            en: 'The lab has six messages from members. A and B are the two tools you have just read, and C handles several services. You’ll also see one line of the [[system-prompt|system prompt]] (prompt del sistema), the instructions that the program sends Claude before the conversation.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Active primero solo «Describir B». El mensaje de la multa llega bien y el de la socia, «¿Cuándo devuelvo mis libros?», sigue en el catálogo. Toque los dos y lea por qué. Después logre que los seis lleguen bien.',
            en: 'First turn on only “Describe B”. The message about fines goes to the right place, and the member’s “When are my books due?” still goes to the catalog. Tap both and read why. Then get all six to the right place.',
          },
        },
        {
          kind: 'lab',
          lab: {
            id: 'tool-router',
            kind: 'message',
            story: {
              es: 'El asistente de Damián atiende por chat a los socios de una red de bibliotecas públicas. Recibe estos seis mensajes y Claude elige una herramienta para cada uno.',
              en: 'Damián’s assistant chats with the members of a network of public libraries. It gets these six messages, and Claude picks a tool for each one.',
            },
            controls: [
              {
                id: 'describe-a',
                label: { es: 'Describir A', en: 'Describe A' },
              },
              {
                id: 'describe-b',
                label: { es: 'Describir B', en: 'Describe B' },
              },
              {
                id: 'rename',
                label: { es: 'Renombrar A y B', en: 'Rename A and B' },
                idle: {
                  es: 'Las descripciones de A y B ya las distinguen. Un nombre claro ayuda más cuando la descripción dice poco.',
                  en: 'The descriptions of A and B already tell them apart. A clear name helps most when the description says little.',
                },
              },
              {
                id: 'split',
                label: { es: 'Dividir C', en: 'Split C' },
              },
              {
                id: 'rule',
                label: { es: 'Quitar la regla', en: 'Remove the rule' },
              },
            ],
            rule: {
              label: { es: 'Prompt del sistema', en: 'System prompt' },
              versions: [
                {
                  when: { rule: ['on'] },
                  text: {
                    es: 'Atienda a los socios con amabilidad.',
                    en: 'Be kind to the members.',
                  },
                },
                {
                  when: {},
                  text: {
                    es: 'Si preguntan por libros, busque en el catálogo.',
                    en: 'If they ask about books, search the catalog.',
                  },
                },
              ],
            },
            tools: [
              {
                id: 'catalog',
                letter: 'A',
                name: 'search_items',
                renamed: { when: { rename: ['on'] }, name: 'search_catalog' },
                about: { es: 'Busca libros.', en: 'Searches books.' },
                rewritten: {
                  when: { 'describe-a': ['on'] },
                  about: {
                    es: 'Busca libros, películas y revistas por título, autor o tema, y dice qué sedes tienen ejemplares. Ejemplo: «¿Tienen algo de Borges?». No sabe qué tiene prestado cada socio.',
                    en: 'Searches books, movies and magazines by title, author or topic, and says which branches have copies. Example: “Do you have anything by Borges?” It does not know what each member has borrowed.',
                  },
                },
              },
              {
                id: 'loans',
                letter: 'B',
                name: 'lookup_items',
                renamed: { when: { rename: ['on'] }, name: 'get_loans' },
                about: { es: 'Consulta libros.', en: 'Looks up books.' },
                rewritten: {
                  when: { 'describe-b': ['on'] },
                  about: {
                    es: 'Da los préstamos de un socio, sus fechas de devolución y sus multas. Necesita el número de carné. Ejemplo: «¿Cuándo vence mi libro?». No busca títulos en el catálogo.',
                    en: 'Gets a member’s loans, due dates and fines. It needs the card number. Example: “When is my book due?” It does not search the catalog for titles.',
                  },
                },
              },
              {
                id: 'desk',
                letter: 'C',
                when: { split: ['off'] },
                name: 'library_desk',
                about: {
                  es: 'Hace trámites de la biblioteca.',
                  en: 'Handles library services.',
                },
              },
              {
                id: 'room',
                letter: 'C',
                when: { split: ['on'] },
                name: 'book_room',
                about: {
                  es: 'Reserva una sala de estudio. Recibe la sede, el día y la hora, y devuelve el número de la reserva. No da horarios.',
                  en: 'Books a study room. It takes the branch, the day and the time, and returns the booking number. It does not give opening hours.',
                },
              },
              {
                id: 'hours',
                letter: 'D',
                when: { split: ['on'] },
                name: 'get_hours',
                about: {
                  es: 'Da el horario de una sede. Recibe la sede y la fecha, y devuelve a qué hora abre y cierra. No reserva salas.',
                  en: 'Gets the opening hours of a branch. It takes the branch and the date, and returns when it opens and closes. It does not book rooms.',
                },
              },
            ],
            messages: [
              {
                id: 'title',
                text: {
                  es: '¿Tienen el Quijote en la sede Norte?',
                  en: 'Is Don Quixote at the North branch?',
                },
                routes: [
                  {
                    when: { rule: ['off'] },
                    to: 'catalog',
                    fate: 'right',
                    byRule: true,
                    why: {
                      es: 'La regla del prompt del sistema manda al catálogo todo lo que hable de libros. Con este mensaje acierta.',
                      en: 'The rule in the system prompt sends anything about books to the catalog. With this message, that works.',
                    },
                  },
                  {
                    when: { 'describe-a': ['on'] },
                    to: 'catalog',
                    fate: 'right',
                    why: {
                      es: 'La descripción de A dice que busca por título y que sabe qué sedes tienen ejemplares.',
                      en: 'A’s description says that it searches by title and knows which branches have copies.',
                    },
                  },
                  {
                    when: { rename: ['on'] },
                    to: 'catalog',
                    fate: 'right',
                    why: {
                      es: 'El nombre search_catalog ya dice dónde busca, aunque su descripción siga corta.',
                      en: 'The name search_catalog already says where it searches, even with a short description.',
                    },
                  },
                  {
                    when: { 'describe-b': ['on'] },
                    to: 'catalog',
                    fate: 'right',
                    why: {
                      es: 'La descripción de B dice que no busca títulos en el catálogo. Queda A.',
                      en: 'B’s description says that it does not search for titles. That leaves A.',
                    },
                  },
                  {
                    when: {},
                    to: 'catalog',
                    also: 'loans',
                    fate: 'chance',
                    why: {
                      es: '«Busca libros» y «Consulta libros» dicen casi lo mismo. Esta vez eligió A; la próxima puede elegir B.',
                      en: '“Searches books” and “Looks up books” say almost the same. This time it picked A. Next time it may pick B.',
                    },
                  },
                ],
              },
              {
                id: 'movies',
                text: {
                  es: '¿Tienen películas para niños?',
                  en: 'Do you have movies for kids?',
                },
                routes: [
                  {
                    when: { 'describe-a': ['on'] },
                    to: 'catalog',
                    fate: 'right',
                    why: {
                      es: 'La descripción de A dice que también busca películas.',
                      en: 'A’s description says that it searches movies too.',
                    },
                  },
                  {
                    when: { rename: ['on'] },
                    to: 'catalog',
                    also: 'no-tool',
                    fate: 'chance',
                    why: {
                      es: 'El nombre habla de un catálogo, pero la descripción solo promete libros. Esta vez probó y encontró películas.',
                      en: 'The name says catalog, but the description only promises books. This time it tried, and found movies.',
                    },
                  },
                  {
                    when: { split: ['off'] },
                    to: 'desk',
                    fate: 'wrong',
                    why: {
                      es: 'Ninguna descripción habla de películas. Claude prueba con C, que dice hacer trámites, y C no conoce el catálogo.',
                      en: 'No description mentions movies. Claude tries C, which says it handles services, and C does not know the catalog.',
                    },
                  },
                  {
                    when: {},
                    to: 'no-tool',
                    fate: 'wrong',
                    why: {
                      es: 'Ninguna descripción habla de películas. Claude contesta sin consultar nada y dice que no hay.',
                      en: 'No description mentions movies. Claude answers without checking anything and says there are none.',
                    },
                  },
                ],
              },
              {
                id: 'due',
                text: {
                  es: '¿Cuándo devuelvo mis libros?',
                  en: 'When are my books due?',
                },
                routes: [
                  {
                    when: { rule: ['off'], 'describe-b': ['on'] },
                    to: 'catalog',
                    fate: 'wrong',
                    byRule: true,
                    why: {
                      es: 'B ya está bien descrita, pero el mensaje dice «libros» y la regla del prompt del sistema lo lleva al catálogo.',
                      en: 'B is well described now, but the message says “books”, and the rule in the system prompt takes it to the catalog.',
                    },
                  },
                  {
                    when: { rule: ['off'] },
                    to: 'catalog',
                    fate: 'wrong',
                    byRule: true,
                    why: {
                      es: 'El mensaje dice «libros», y la regla del prompt del sistema lo lleva al catálogo. El catálogo no sabe qué tiene prestado cada socio.',
                      en: 'The message says “books”, and the rule in the system prompt takes it to the catalog. The catalog does not know what each member has borrowed.',
                    },
                  },
                  {
                    when: { 'describe-b': ['on'] },
                    to: 'loans',
                    fate: 'right',
                    why: {
                      es: 'La descripción de B habla de préstamos y de fechas de devolución.',
                      en: 'B’s description mentions loans and due dates.',
                    },
                  },
                  {
                    when: { rename: ['on'] },
                    to: 'loans',
                    fate: 'right',
                    why: {
                      es: 'El nombre get_loans habla de préstamos. Para este mensaje alcanza.',
                      en: 'The name get_loans says loans. For this message, that is enough.',
                    },
                  },
                  {
                    when: { 'describe-a': ['on'] },
                    to: 'loans',
                    fate: 'right',
                    why: {
                      es: 'La descripción de A dice que no sabe qué tiene prestado cada socio. Queda B.',
                      en: 'A’s description says that it does not know what each member has borrowed. That leaves B.',
                    },
                  },
                  {
                    when: {},
                    to: 'catalog',
                    also: 'loans',
                    fate: 'wrong',
                    why: {
                      es: 'A y B dicen que tratan de libros y nada las distingue. Esta vez eligió A, que no sabe de préstamos.',
                      en: 'A and B both say they are about books, and nothing tells them apart. This time it picked A, which knows nothing about loans.',
                    },
                  },
                ],
              },
              {
                id: 'fine',
                text: { es: '¿Debo alguna multa?', en: 'Do I owe any fines?' },
                routes: [
                  {
                    when: { 'describe-b': ['on'] },
                    to: 'loans',
                    fate: 'right',
                    why: {
                      es: 'La descripción de B menciona las multas.',
                      en: 'B’s description mentions fines.',
                    },
                  },
                  {
                    when: { rename: ['on'] },
                    to: 'loans',
                    fate: 'chance',
                    why: {
                      es: 'El nombre get_loans habla de préstamos, pero nada menciona las multas. Esta vez acertó.',
                      en: 'The name get_loans says loans, but nothing mentions fines. This time it guessed right.',
                    },
                  },
                  {
                    when: { split: ['off'] },
                    to: 'desk',
                    fate: 'wrong',
                    why: {
                      es: 'Ninguna descripción menciona las multas. Claude prueba con C, que dice hacer trámites, y C no ve las cuentas.',
                      en: 'No description mentions fines. Claude tries C, which says it handles services, and C cannot see the accounts.',
                    },
                  },
                  {
                    when: {},
                    to: 'no-tool',
                    fate: 'wrong',
                    why: {
                      es: 'Ninguna descripción menciona las multas. Claude le dice al socio que pregunte en el mostrador.',
                      en: 'No description mentions fines. Claude tells the member to ask at the front desk.',
                    },
                  },
                ],
              },
              {
                id: 'room',
                text: {
                  es: 'Quiero una sala el jueves',
                  en: 'I need a room on Thursday',
                },
                routes: [
                  {
                    when: { split: ['on'] },
                    to: 'room',
                    fate: 'right',
                    why: {
                      es: 'book_room hace un solo trabajo: reservar una sala para un día y una hora.',
                      en: 'book_room does one job: it books a room for a day and a time.',
                    },
                  },
                  {
                    when: {},
                    to: 'desk',
                    fate: 'wrong',
                    why: {
                      es: 'C hace varios trabajos y no dice cuáles. Entendió que preguntaban por el horario de la sala y no reservó nada.',
                      en: 'C does several jobs and does not say which. It took this as a question about the room’s hours and booked nothing.',
                    },
                  },
                ],
              },
              {
                id: 'sunday',
                text: {
                  es: '¿Abren el domingo?',
                  en: 'Are you open on Sunday?',
                },
                routes: [
                  {
                    when: { split: ['on'] },
                    to: 'hours',
                    fate: 'right',
                    why: {
                      es: 'get_hours hace un solo trabajo: dar el horario de una sede en una fecha.',
                      en: 'get_hours does one job: it gets the opening hours of a branch on a date.',
                    },
                  },
                  {
                    when: {},
                    to: 'desk',
                    fate: 'chance',
                    why: {
                      es: 'C hace varios trabajos y no dice cuáles. Esta vez dio el horario, pero con el mensaje 5 se equivocó de trabajo.',
                      en: 'C does several jobs and does not say which. This time it gave the hours, but with message 5 it did the wrong job.',
                    },
                  },
                ],
              },
            ],
            goal: {
              es: 'Logre que los seis mensajes lleguen bien, sin que ninguno dependa de la suerte.',
              en: 'Get all six messages to the right place, with none of them left to luck.',
            },
            hint: {
              es: 'Toque un mensaje que llegó mal. La explicación dice qué le faltó a Claude.',
              en: 'Tap a message that went wrong. The explanation says what Claude was missing.',
            },
            finding: {
              es: 'Cada descripción dice qué hace la herramienta y qué no hace, cada una tiene un solo trabajo y ninguna regla del prompt del sistema las contradice.',
              en: 'Each description says what the tool does and what it does not do, each tool has one job, and no rule in the system prompt works against them.',
            },
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Describir B arregló la pregunta por las multas, porque ahora una descripción habla de multas. La de las películas siguió perdida: A todavía prometía solo libros. Por eso conviene reescribir juntas todas las que se parecen.',
            en: 'Describing B fixed the question about fines, because now a description mentions fines. The one about movies was still lost, since A promised only books. That is why it pays to rewrite all the look-alikes together.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'También hubo aciertos por suerte. Cuando nada separa dos herramientas, la misma pregunta puede ir hoy a una y mañana a la otra. En los registros, ese desvío (misrouting) aparece y desaparece, así que un solo acierto no prueba que la descripción sirva.',
            en: 'Some messages also got there by luck. When nothing separates two tools, the same question can go to one today and to the other tomorrow. In the logs, this misrouting (desvío) comes and goes, so one right answer doesn’t prove that the description works.',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-comment-in-code',
            type: 'single',
            objective: 'explain-choice',
            prompt: {
              es: 'En una clínica dental, la función `get_schedule` devuelve solo las citas de hoy. Quien la programó lo anotó en un comentario del código. La descripción que recibe Claude dice: «Consulta las citas». Una paciente pregunta por su cita del mes que viene y el asistente le contesta que no tiene ninguna. ¿Qué explica el error?',
              en: 'At a dental clinic, the function `get_schedule` returns only today’s appointments. Its programmer wrote that in a comment in the code. The description Claude gets says, “Looks up appointments.” A patient asks about her appointment next month, and the assistant tells her she has none. What explains the mistake?',
            },
            options: [
              {
                id: 'limit-not-sent',
                text: {
                  es: 'El límite está en el código, y Claude recibe el nombre, la descripción y el esquema.',
                  en: 'The limit is in the code, and Claude gets the name, the description and the schema.',
                },
                correct: true,
                why: {
                  es: 'Claude no ve el código ni sus comentarios. Tomó la lista vacía por la de todas las citas. La descripción tiene que decir que solo trae las de hoy.',
                  en: 'Claude sees neither the code nor its comments. It took the empty list to cover every appointment. The description has to say that it only returns today’s.',
                },
              },
              {
                id: 'called-once',
                text: {
                  es: 'Claude llamó una sola vez, y una segunda llamada habría traído las citas que faltaban.',
                  en: 'Claude called only once, and a second call would have brought the missing appointments.',
                },
                correct: false,
                why: {
                  es: 'La función devuelve solo las citas de hoy, así que la segunda llamada traería lo mismo que la primera.',
                  en: 'The function only returns today’s appointments, so the second call would bring the same as the first.',
                },
              },
              {
                id: 'empty-as-failure',
                text: {
                  es: 'La lista llegó vacía, y Claude la tomó por un fallo del servidor de la clínica.',
                  en: 'The list came back empty, and Claude took it for a failure of the clinic’s server.',
                },
                correct: false,
                why: {
                  es: 'Claude la tomó por una respuesta válida: por eso le dijo a la paciente que no tenía citas. Le faltaba saber que esa lista cubre un solo día.',
                  en: 'Claude took it as a valid answer, which is why it told the patient she had no appointments. What it didn’t know is that the list covers a single day.',
                },
              },
              {
                id: 'name-too-short',
                text: {
                  es: 'El nombre es demasiado corto para que Claude entienda que la función trata de citas.',
                  en: 'The name is too short for Claude to understand that the function is about appointments.',
                },
                correct: false,
                why: {
                  es: 'La descripción ya dice que trata de citas, y Claude la llamó. Lo que nadie le dijo es de qué días son.',
                  en: 'The description already says it is about appointments, and Claude did call it. What nobody told it is which days they cover.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'what-a-description-says',
      title: {
        es: 'La descripción dice cuándo usarla y cuándo no',
        en: 'The description says when to use the tool and when not to',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Damián vuelve a escribir la descripción de B como se la explicaría a alguien que empieza hoy en la biblioteca. Es el consejo de Anthropic.[^eng-writing-tools] Cada comentario del código señala una parte que pide la guía del examen.[^ccar-f-guide]',
            en: 'Damián rewrites B’s description the way he would explain the tool to someone starting at the library today. That is Anthropic’s advice.[^eng-writing-tools] Each comment in the code marks a part that the exam guide asks for.[^ccar-f-guide]',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'La herramienta de los préstamos, con una descripción completa',
            en: 'The loans tool, with a full description',
          },
          code: REWRITTEN_DEFINITION,
          highlight: [5, 6, 8, 9, 11, 12, 14, 15, 17, 18],
        },
        {
          kind: 'text',
          body: {
            es: 'Las preguntas de ejemplo traen las palabras de la gente, que casi nunca escribe «préstamo». El formato evita que Claude mande un nombre donde va un número. Sin el [[edge-case|caso límite]] (edge case), Claude podría tomar una lista vacía por un fallo.',
            en: 'The sample questions bring in people’s own words, and hardly anyone writes “loan”. The format keeps Claude from sending a name where a number goes. Without the [[edge-case|edge case]] (caso límite), Claude could take an empty list for a failure.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Lo último es la [[boundary|frontera]] (boundary). Dice qué no hace esta herramienta y cuál sí lo hace. Damián escribe otra en `search_items`, que manda los préstamos a `lookup_items`. Anthropic aconseja al menos tres o cuatro frases por herramienta.[^api-define-tools]',
            en: 'The last part is the [[boundary|boundary]] (frontera). It says what this tool doesn’t do and which one does. Damián writes another one in `search_items`, which sends loans to `lookup_items`. Anthropic recommends at least three or four sentences for each tool.[^api-define-tools]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'En la API de Claude, el esquema va en `input_schema`. Un servidor MCP, que ofrece herramientas a muchas aplicaciones con un protocolo común, lo llama `inputSchema`.[^mcp-spec-tools] Claude también elige esas herramientas por su descripción.[^api-mcp-connector]',
            en: 'In the Claude API, the schema goes in `input_schema`. An MCP server, which offers tools to many applications through a common protocol, calls it `inputSchema`.[^mcp-spec-tools] Claude chooses those tools by their descriptions too.[^api-mcp-connector]',
          },
        },
        {
          kind: 'callout',
          tone: 'careful',
          title: {
            es: 'Un esquema estricto no elige la herramienta',
            en: 'A strict schema doesn’t choose the tool',
          },
          body: {
            es: 'Con `strict: true`, los datos de la llamada cumplen el esquema.[^api-tool-use-overview] Eso corrige un campo inventado o un número que llega como texto. No corrige la elección: si Claude llama a la herramienta equivocada, aclare las descripciones.[^api-troubleshooting-tool-use]',
            en: 'With `strict: true`, the data in the call follows the schema.[^api-tool-use-overview] That fixes an invented field, or a number sent as text. It doesn’t fix the choice: if Claude calls the wrong tool, sharpen the descriptions.[^api-troubleshooting-tool-use]',
          },
        },
        {
          kind: 'callout',
          tone: 'exam',
          title: {
            es: 'Si las descripciones son mínimas, empiece por ahí',
            en: 'If the descriptions are minimal, start there',
          },
          body: {
            es: 'La guía pone como primer paso ampliar las descripciones, porque ahí está la causa y cuesta poco. Unos pocos ejemplos (few-shot) en el prompt del sistema gastan tokens y dejan la causa. Un clasificador (routing layer), que elige la herramienta antes que Claude, es una pieza más que construir. Unir las dos es un diseño válido, con más trabajo del que pide un primer paso.[^ccar-f-guide]',
            en: 'The guide’s first step is to expand the descriptions, because the cause is there and it takes little work. A few examples (few-shot) in the system prompt use up tokens and leave the cause in place. A classifier (routing layer), which picks the tool before Claude does, is one more thing to build. Merging the two is a valid design, but more work than a first step needs.[^ccar-f-guide]',
          },
        },
      ],
    },
    {
      id: 'rename-or-split',
      title: {
        es: 'Renombre las que se cruzan y divida la que hace de todo',
        en: 'Rename the ones that overlap and split the one that does everything',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: '`search_items` y `lookup_items` todavía se cruzan (overlap): los dos nombres suenan a lo mismo. Damián les pone el nombre de su trabajo, `search_catalog` y `get_loans`, y corrige las descripciones que las mencionan. En el laboratorio, renombrar no cambiaba nada si las descripciones ya eran claras. Aun así conviene: con nombres parecidos es más frecuente elegir mal la herramienta o darle mal los datos.[^eng-advanced-tool-use]',
            en: '`search_items` and `lookup_items` still overlap (se cruzan): the two names sound the same. Damián names them after their jobs, `search_catalog` and `get_loans`, and corrects the descriptions that mention them. In the lab, renaming changed nothing once the descriptions were clear. It is still worth doing: with similar names, picking the wrong tool or giving it the wrong data is more common.[^eng-advanced-tool-use]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La guía enseña el mismo arreglo con su `analyze_content`, descrita casi igual que `analyze_document`. Pasa a llamarse `extract_web_results`, y su descripción habla solo de resultados web.[^ccar-f-guide] El nombre y la descripción cambian juntos.',
            en: 'The guide teaches the same fix with its `analyze_content`, whose description was almost the same as that of `analyze_document`. It becomes `extract_web_results`, and its description speaks only of web results.[^ccar-f-guide] The name and the description change together.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El problema de `library_desk` es otro. Recibe un texto libre y hace varios trabajos: da horarios y reserva salas. A quien pidió una sala el jueves le contestó con un horario. Una descripción más larga nombraría los dos trabajos, y la función seguiría adivinando cuál le piden.',
            en: 'The problem with `library_desk` is different. It takes free text and does several jobs: it gives opening hours and books rooms. Someone asked for a room on Thursday and got the opening hours. A longer description would name both jobs, and the function would still be guessing which one is wanted.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Damián la divide en dos. Cada herramienta nueva tiene un [[tool-contract|contrato]] (contract): qué recibe y qué devuelve. La guía hace lo mismo con su `analyze_document`, que separa en `extract_data_points`, `summarize_content` y `verify_claim_against_source`.[^ccar-f-guide]',
            en: 'Damián splits it in two. Each new tool has a [[tool-contract|contract]] (contrato): what it takes and what it returns. The guide does the same with its `analyze_document`, which it splits into `extract_data_points`, `summarize_content` and `verify_claim_against_source`.[^ccar-f-guide]',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'La herramienta que hacía de todo y las dos que la reemplazan',
            en: 'The tool that did everything and the two that replace it',
          },
          columns: [
            { es: 'Herramienta', en: 'Tool' },
            { es: 'Recibe', en: 'Takes' },
            { es: 'Devuelve', en: 'Returns' },
          ],
          rows: [
            [
              { es: '`library_desk`', en: '`library_desk`' },
              { es: 'Un texto libre', en: 'Free text' },
              {
                es: 'Un texto distinto, según lo que entendió',
                en: 'A different text, depending on what it understood',
              },
            ],
            [
              { es: '`book_room`', en: '`book_room`' },
              { es: 'Sede, día y hora', en: 'Branch, day and time' },
              { es: 'El número de la reserva', en: 'The booking number' },
            ],
            [
              { es: '`get_hours`', en: '`get_hours`' },
              { es: 'Sede y fecha', en: 'Branch and date' },
              {
                es: 'La hora de abrir y la de cerrar',
                en: 'The opening and closing times',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Dividir es la respuesta del examen cuando una herramienta genérica hace varios trabajos.[^ccar-f-guide] La documentación actual de Anthropic aconseja además juntar las operaciones relacionadas en menos herramientas, para que haya menos entre qué elegir.[^api-define-tools] Damián usa este criterio: divide cuando el propósito es vago o se cruza con otro, y junta cuando el agente encadena siempre las mismas llamadas.[^eng-writing-tools]',
            en: 'Splitting is the exam’s answer when a generic tool does several jobs.[^ccar-f-guide] Anthropic’s current documentation also recommends grouping related operations into fewer tools, so there is less to choose from.[^api-define-tools] Damián goes by this: split when the purpose is vague or overlaps another, and join when the agent keeps chaining the same calls.[^eng-writing-tools]',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-how-to-split',
            type: 'single',
            objective: 'rename-or-split',
            prompt: {
              es: 'Una radio usa `process_recording` para tres cosas: transcribir un programa, encontrar en qué minuto se habla de un tema y recortar un fragmento. Recibe un texto libre y devuelve algo distinto cada vez. ¿Cómo conviene dividirla?',
              en: 'A radio station uses `process_recording` for three things: transcribing a show, finding the minute where a topic comes up and cutting a clip. It takes free text and returns something different each time. How should it be split?',
            },
            options: [
              {
                id: 'by-job',
                text: {
                  es: 'Por trabajo: `transcribe_show`, `find_topic` y `cut_clip`, con entrada y salida propias',
                  en: 'By job: `transcribe_show`, `find_topic` and `cut_clip`, each with its own input and output',
                },
                correct: true,
                why: {
                  es: 'Cada herramienta queda con un solo propósito y un contrato. `cut_clip`, por ejemplo, recibe dos tiempos y devuelve un archivo.',
                  en: 'Each tool ends up with one purpose and a contract. `cut_clip`, for example, takes two times and returns a file.',
                },
              },
              {
                id: 'by-length',
                text: {
                  es: 'Por duración: una para grabaciones cortas y otra para largas, las dos con texto libre',
                  en: 'By length: one for short recordings and another for long ones, both with free text',
                },
                correct: false,
                why: {
                  es: 'Cada una seguiría haciendo los tres trabajos. El texto libre todavía tendría que interpretarse dentro de la función.',
                  en: 'Each one would still do all three jobs. The free text would still have to be interpreted inside the function.',
                },
              },
              {
                id: 'by-team',
                text: {
                  es: 'Por equipo: una para noticias, otra para música y otra para deportes, con las tres funciones',
                  en: 'By team: one for news, one for music and one for sports, with all three functions in each',
                },
                correct: false,
                why: {
                  es: 'Habría tres herramientas que hacen lo mismo. El trabajo pedido seguiría sin definirse, y además se cruzarían entre ellas.',
                  en: 'There would be three tools that do the same. The job would still be undefined, and now they would overlap with each other too.',
                },
              },
              {
                id: 'three-copies',
                text: {
                  es: 'En tres copias con nombres nuevos y la descripción actual, para repartir las llamadas',
                  en: 'Into three copies with new names and the current description, to spread the calls',
                },
                correct: false,
                why: {
                  es: 'Las tres tendrían la misma descripción, así que Claude no podría distinguirlas. Repartir las llamadas no aclara qué hace cada una.',
                  en: 'All three would have the same description, so Claude couldn’t tell them apart. Spreading the calls doesn’t make clear what each one does.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'words-that-pull',
      title: {
        es: 'Una palabra en el prompt del sistema puede más que la descripción',
        en: 'One word in the system prompt can outweigh the description',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Con esos cambios, cinco de los seis mensajes llegan bien. Falta el de la socia: «¿Cuándo devuelvo mis libros?» sigue en el catálogo. Las descripciones ya son claras, así que Damián abre el prompt del sistema. Fíjese en la regla marcada.',
            en: 'With those changes, five of the six messages go to the right place. The member’s is the one left: “When are my books due?” still goes to the catalog. The descriptions are clear now, so Damián opens the system prompt. Look at the highlighted rule.',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'El prompt del sistema del asistente',
            en: 'The assistant’s system prompt',
          },
          code: SYSTEM_PROMPT,
          highlight: [4, 5],
        },
        {
          kind: 'text',
          body: {
            es: 'Alguien la escribió cuando el asistente solo tenía el catálogo. Ahora ata una palabra, «libros», a una herramienta, y en una biblioteca casi todos los mensajes hablan de libros. La guía advierte que una instrucción así crea asociaciones que nadie buscaba y puede pasar por encima de buenas descripciones.[^ccar-f-guide]',
            en: 'Someone wrote it when the assistant only had the catalog. Now it ties one word, “books”, to one tool, and in a library almost every message is about books. The guide warns that an instruction like this creates associations nobody intended and can override good descriptions.[^ccar-f-guide]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Damián borra la regla, porque la descripción de `search_catalog` ya dice cuándo usarla. Si la instrucción hiciera falta, la escribiría según lo que la persona quiere hacer: «Cuando alguien busque un título para llevarse, use `search_catalog`».',
            en: 'Damián deletes the rule, because the description of `search_catalog` already says when to use it. If he needed the instruction, he would write it around what the person wants to do: “When someone is looking for a title to borrow, use `search_catalog`.”',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El tono también influye. Para Claude Opus 4.5 y 4.6, Anthropic advierte que una orden como «CRITICAL: You MUST use this tool» puede provocar llamadas de más, y aconseja escribir «Use this tool when…».[^api-prompting-best-practices]',
            en: 'Tone plays a part too. For Claude Opus 4.5 and 4.6, Anthropic warns that an order such as “CRITICAL: You MUST use this tool” can cause too many calls, and recommends writing “Use this tool when…”.[^api-prompting-best-practices]',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Del síntoma al arreglo',
            en: 'From the symptom to the fix',
          },
          columns: [
            { es: 'Qué se ve', en: 'What you see' },
            { es: 'Causa probable', en: 'Likely cause' },
            { es: 'Qué cambiar', en: 'What to change' },
          ],
          rows: [
            [
              {
                es: 'La misma pregunta va unas veces a una herramienta y otras a otra',
                en: 'The same question goes to one tool some days and to another on others',
              },
              {
                es: 'Descripciones mínimas, que no dicen cuándo usar cada una',
                en: 'Minimal descriptions that don’t say when to use each one',
              },
              {
                es: 'Ampliarlas: formato, ejemplos, casos límite y frontera',
                en: 'Expand them: format, examples, edge cases and boundary',
              },
            ],
            [
              {
                es: 'La herramienta es la correcta y el dato llega mal',
                en: 'The tool is right and the data it gets is wrong',
              },
              {
                es: 'La descripción no dice el formato',
                en: 'The description doesn’t give the format',
              },
              {
                es: 'Decir el formato, con un ejemplo, y de dónde sale el dato',
                en: 'Give the format, with an example, and where the data comes from',
              },
            ],
            [
              {
                es: 'Claude confunde dos herramientas con nombres parecidos y casi el mismo texto',
                en: 'Claude mixes up two tools with similar names and almost the same text',
              },
              { es: 'Las herramientas se cruzan', en: 'The tools overlap' },
              {
                es: 'Renombrarlas por su trabajo y reescribir las descripciones',
                en: 'Rename them by job and rewrite the descriptions',
              },
            ],
            [
              {
                es: 'Una herramienta devuelve algo distinto cada vez',
                en: 'One tool returns something different each time',
              },
              {
                es: 'Hace varios trabajos con un texto libre',
                en: 'It does several jobs from free text',
              },
              {
                es: 'Dividirla, con entrada y salida definidas',
                en: 'Split it, with defined input and output',
              },
            ],
            [
              {
                es: 'Los mensajes con cierta palabra se desvían, con buenas descripciones',
                en: 'Messages with a certain word go astray, and the descriptions are good',
              },
              {
                es: 'Una regla del prompt del sistema atada a esa palabra',
                en: 'A rule in the system prompt tied to that word',
              },
              {
                es: 'Quitarla o escribirla según la intención',
                en: 'Remove it, or write it around the intention',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Damián repite los seis mensajes y otros treinta del fin de semana, cada uno con la herramienta que le tocaba. Guarda la lista para el próximo cambio, porque un retoque pequeño en una descripción puede mover mucho los resultados.[^eng-writing-tools] El mensaje de la socia llega a `get_loans`, y el asistente le da la fecha: el viernes.',
            en: 'Damián runs the six messages again, plus thirty more from the weekend, each with the tool it should have reached. He keeps the list for the next change, because a small edit to a description can move the results a lot.[^eng-writing-tools] The member’s message reaches `get_loans`, and the assistant gives her the date: Friday.',
          },
        },
      ],
    },
  ],
  takeaways: [
    {
      es: 'Claude elige por el nombre, la descripción y el esquema de cada herramienta. Si dos descripciones dicen casi lo mismo, el error aparece y desaparece.',
      en: 'Claude chooses by each tool’s name, description and schema. If two descriptions say almost the same, the error comes and goes.',
    },
    {
      es: 'Una buena descripción dice para qué sirve, qué formato espera y qué devuelve, con preguntas de ejemplo, casos límite y la frontera con las parecidas.',
      en: 'A good description says what the tool is for, what format it expects and what it returns, with sample questions, edge cases and the boundary with similar tools.',
    },
    {
      es: 'Si las descripciones son mínimas, el primer paso es ampliarlas. Agregar ejemplos al prompt, construir un clasificador o unir herramientas viene después, si hace falta.',
      en: 'If the descriptions are minimal, the first step is to expand them. Adding examples to the prompt, building a classifier or merging tools comes later, if it is needed.',
    },
    {
      es: 'Dos herramientas que se cruzan se renombran por su trabajo y se describen de nuevo. Una que hace varios trabajos se divide, cada parte con su contrato.',
      en: 'Two tools that overlap are renamed by job and described again. One that does several jobs is split, and each part gets its contract.',
    },
    {
      es: 'Si las descripciones son buenas y ciertos mensajes se desvían, busque en el prompt del sistema una regla atada a una palabra.',
      en: 'If the descriptions are good and certain messages go astray, look in the system prompt for a rule tied to a word.',
    },
  ],
  terms: [
    {
      id: 'tool',
      term: { es: 'herramienta', en: 'tool' },
      definition: {
        es: 'Función que Claude puede pedir durante una conversación, como buscar un libro o reservar una sala.',
        en: 'A function that Claude can ask for during a conversation, such as searching for a book or booking a room.',
      },
    },
    {
      id: 'tool-description',
      term: {
        es: 'descripción de la herramienta',
        en: 'tool description',
      },
      definition: {
        es: 'Texto que recibe Claude junto al nombre de la herramienta. Dice qué hace, cuándo usarla y qué límites tiene.',
        en: 'Text that Claude gets along with the tool’s name. It says what the tool does, when to use it and what its limits are.',
      },
    },
    {
      id: 'input-schema',
      term: { es: 'esquema de entrada', en: 'input schema' },
      definition: {
        es: 'Parte de la definición que dice qué datos recibe la herramienta, de qué tipo son y cuáles son obligatorios.',
        en: 'The part of the definition that says what data the tool takes, of what type, and which fields are required.',
      },
    },
    {
      id: 'system-prompt',
      term: { es: 'prompt del sistema', en: 'system prompt' },
      definition: {
        es: 'Instrucciones que el programa le envía a Claude antes de la conversación y que valen para todos los mensajes.',
        en: 'Instructions that the program sends Claude before the conversation and that apply to every message.',
      },
    },
    {
      id: 'edge-case',
      term: { es: 'caso límite', en: 'edge case' },
      definition: {
        es: 'Situación poco común que la descripción debe aclarar, como un socio sin préstamos.',
        en: 'An uncommon situation that the description should explain, such as a member with no loans.',
      },
    },
    {
      id: 'boundary',
      term: { es: 'frontera', en: 'boundary' },
      definition: {
        es: 'Parte de la descripción que dice qué no hace la herramienta y cuál conviene en su lugar.',
        en: 'The part of the description that says what the tool does not do and which one to use instead.',
      },
    },
    {
      id: 'tool-contract',
      term: { es: 'contrato de una herramienta', en: 'tool contract' },
      definition: {
        es: 'Lo que una herramienta recibe y lo que devuelve, definido de antemano y sin cambios de una llamada a otra.',
        en: 'What a tool takes and what it returns, defined in advance and the same from one call to the next.',
      },
    },
  ],
  practice: [
    {
      id: 'practice-two-left-equal',
      type: 'single',
      objective: 'explain-choice',
      prompt: {
        es: 'Una empresa eléctrica tiene `get_bill`, `get_outage` y `get_rates`. Las tres decían «Consulta datos del servicio». El equipo reescribió la primera con detalle, y las preguntas sobre facturas ya llegan bien. «¿A qué hora vuelve la luz?» va unas veces a `get_outage` y otras a `get_rates`. ¿Qué conviene hacer ahora?',
        en: 'An electricity company has `get_bill`, `get_outage` and `get_rates`. All three used to say, “Looks up service data.” The team rewrote the first one in detail, and questions about bills now go to the right place. “When will the power be back?” sometimes goes to `get_outage` and sometimes to `get_rates`. What should the team do now?',
      },
      hint: {
        es: 'Compare lo que Claude lee de cada una de las dos herramientas que confunde.',
        en: 'Compare what Claude reads about each of the two tools it mixes up.',
      },
      options: [
        {
          id: 'rewrite-both',
          text: {
            es: 'Reescribir también las otras dos, que conservan la misma descripción.',
            en: 'Rewrite the other two as well, since they still share the same description.',
          },
          correct: true,
          why: {
            es: 'Claude sigue leyendo la misma frase en las dos. Mejorar `get_bill` arregló las facturas y no dice nada que separe un corte de una tarifa.',
            en: 'Claude still reads the same sentence in both. Improving `get_bill` fixed the bills and says nothing that separates an outage from a rate.',
          },
        },
        {
          id: 'widen-the-first',
          text: {
            es: 'Ampliar otra vez la de `get_bill`, para que hable también de cortes y de tarifas.',
            en: 'Expand `get_bill` again, so that it also talks about outages and rates.',
          },
          correct: false,
          why: {
            es: 'Esa herramienta no sabe de cortes. Si los menciona, atraerá preguntas que no puede contestar.',
            en: 'That tool knows nothing about outages. If it mentions them, it will attract questions it can’t answer.',
          },
        },
        {
          id: 'mark-as-important',
          text: {
            es: 'Agregar «herramienta prioritaria» a la de `get_outage`, para que Claude la prefiera.',
            en: 'Add “priority tool” to the one for `get_outage`, so that Claude prefers it.',
          },
          correct: false,
          why: {
            es: 'Esa frase no dice cuándo usarla. Las preguntas sobre tarifas podrían empezar a llegar también a `get_outage`.',
            en: 'That phrase doesn’t say when to use it. Questions about rates could start going to `get_outage` too.',
          },
        },
        {
          id: 'wait-to-learn',
          text: {
            es: 'Esperar unas semanas, para que Claude aprenda de las preguntas que ya acertó.',
            en: 'Wait a few weeks, so that Claude learns from the questions it already got right.',
          },
          correct: false,
          why: {
            es: 'Claude decide con lo que el programa le envía en cada solicitud. Si las descripciones no cambian, el mes que viene tendrá la misma duda.',
            en: 'Claude decides with what the program sends in each request. If the descriptions don’t change, next month it will be just as unsure.',
          },
        },
      ],
    },
    {
      id: 'practice-terminal-code',
      type: 'single',
      objective: 'write-description',
      prompt: {
        es: 'Una empresa de autobuses entre ciudades tiene `find_trip`, descrita así: «Busca viajes desde una terminal». Su esquema pide un texto. Claude elige bien la herramienta, pero envía «Terminal del Norte», y la búsqueda solo entiende códigos como `T-207`, que se obtienen con `list_terminals`. ¿Qué cambio corrige la causa?',
        en: 'A long-distance bus company has `find_trip`, described as “Finds trips from a terminal.” Its schema asks for text. Claude picks the right tool but sends “North Terminal”, and the search only understands codes like `T-207`, which come from `list_terminals`. Which change fixes the cause?',
      },
      hint: {
        es: 'Pregúntese qué sabe Claude del dato que tiene que enviar.',
        en: 'Ask yourself what Claude knows about the data it has to send.',
      },
      options: [
        {
          id: 'state-the-format',
          text: {
            es: 'Decir en la descripción que espera un código como `T-207` y que lo da `list_terminals`.',
            en: 'Say in the description that it expects a code like `T-207`, which `list_terminals` gives.',
          },
          correct: true,
          why: {
            es: 'Claude no tenía cómo saber que hacía falta un código. Ahora puede pedir primero la lista y después buscar el viaje.',
            en: 'Claude had no way to know that a code was needed. Now it can get the list first and then look for the trip.',
          },
        },
        {
          id: 'strict-schema',
          text: {
            es: 'Activar `strict: true`, para que Claude no pueda enviar un dato equivocado a la búsqueda.',
            en: 'Turn on `strict: true`, so that Claude can’t send the wrong data to the search.',
          },
          correct: false,
          why: {
            es: '«Terminal del Norte» también es un texto, así que cumple el esquema. Con `strict: true` seguiría llegando un nombre donde hace falta un código.',
            en: '“North Terminal” is text too, so it follows the schema. With `strict: true`, a name would still arrive where a code is needed.',
          },
        },
        {
          id: 'ask-for-care',
          text: {
            es: 'Pedir en el prompt del sistema que revise con cuidado los datos antes de cada llamada.',
            en: 'Ask in the system prompt for the data to be checked carefully before each call.',
          },
          correct: false,
          why: {
            es: 'Claude puede revisar con cuidado y seguir sin saber que existen los códigos. Esa instrucción no agrega el dato que falta.',
            en: 'Claude can check carefully and still not know that the codes exist. That instruction doesn’t add the missing information.',
          },
        },
        {
          id: 'retry-search',
          text: {
            es: 'Repetir la llamada hasta tres veces cuando la búsqueda no encuentre ningún viaje.',
            en: 'Repeat the call up to three times when the search doesn’t find any trips.',
          },
          correct: false,
          why: {
            es: 'La búsqueda recibiría el mismo nombre las tres veces. Repetir ayuda cuando falla la conexión, y aquí el dato está en otro formato.',
            en: 'The search would get the same name all three times. Repeating helps when the connection fails, and here the data is in the wrong format.',
          },
        },
      ],
    },
    {
      id: 'practice-instrument-rental',
      type: 'single',
      objective: 'rename-or-split',
      prompt: {
        es: 'Una empresa alquila instrumentos musicales. Su asistente tiene `check_item`, que recibe un modelo y dice cuántos quedan, y `check_product`, que recibe un número de serie y dice si la garantía sigue vigente. Las dos se describen como «Revisa un instrumento», y Claude las confunde. ¿Qué cambio conviene?',
        en: 'A company rents out musical instruments. Its assistant has `check_item`, which takes a model and says how many are left, and `check_product`, which takes a serial number and says whether the warranty is still valid. Both are described as “Checks an instrument”, and Claude mixes them up. Which change fits best?',
      },
      hint: {
        es: 'Pregúntese qué dice cada nombre del trabajo que hace la herramienta.',
        en: 'Ask yourself what each name says about the job the tool does.',
      },
      options: [
        {
          id: 'name-by-job',
          text: {
            es: 'Llamarlas `check_stock` y `check_warranty`, con una descripción propia para cada trabajo.',
            en: 'Call them `check_stock` and `check_warranty`, with a separate description for each job.',
          },
          correct: true,
          why: {
            es: 'El nombre y la descripción pasan a decir trabajos distintos. Una pregunta por existencias o por garantía coincide con una sola herramienta.',
            en: 'The name and the description now state different jobs. A question about stock or about a warranty matches a single tool.',
          },
        },
        {
          id: 'numbered-names',
          text: {
            es: 'Llamarlas `check_item_1` y `check_item_2`, y explicar en el prompt del sistema cuál es cada una.',
            en: 'Call them `check_item_1` and `check_item_2`, and explain in the system prompt which is which.',
          },
          correct: false,
          why: {
            es: 'Un número no dice qué hace la herramienta, y las dos descripciones quedan iguales. El prompt del sistema tendría que explicar lo que cada definición calla.',
            en: 'A number doesn’t say what the tool does, and the two descriptions stay the same. The system prompt would have to explain what each definition leaves out.',
          },
        },
        {
          id: 'shared-examples',
          text: {
            es: 'Dejar los nombres y agregar a las dos descripciones la misma lista de preguntas de ejemplo.',
            en: 'Keep the names and add the same list of sample questions to both descriptions.',
          },
          correct: false,
          why: {
            es: 'Los ejemplos ayudan cuando son de una sola herramienta. Repetidos en las dos, las dejan tan parecidas como antes.',
            en: 'Examples help when they belong to one tool. Repeated in both, they leave the two as alike as before.',
          },
        },
        {
          id: 'return-both',
          text: {
            es: 'Unirlas en `check_instrument`, que reciba los dos datos y devuelva las existencias y la garantía.',
            en: 'Merge them into `check_instrument`, which takes both inputs and returns the stock and the warranty.',
          },
          correct: false,
          why: {
            es: 'Quien pregunta cuántas guitarras quedan no tiene un número de serie que dar. Juntar conviene cuando el agente encadena siempre las mismas llamadas, y aquí cada pregunta necesita una sola.',
            en: 'Someone who asks how many guitars are left has no serial number to give. Joining makes sense when the agent keeps chaining the same calls, and here each question needs only one.',
          },
        },
      ],
    },
    {
      id: 'practice-damaged-car',
      type: 'single',
      objective: 'rename-or-split',
      prompt: {
        es: 'Una empresa de alquiler de autos tiene `manage_vehicle`, que recibe una instrucción en texto libre. Según lo que entienda, muestra el estado del auto, registra un daño o pide una revisión. Un empleado preguntó si un auto tenía algún daño, y la herramienta registró uno nuevo. ¿Qué diseño conviene?',
        en: 'A car rental company has `manage_vehicle`, which takes an instruction in free text. Depending on what it understands, it shows the state of the car, records damage or requests an inspection. An employee asked whether a car had any damage, and the tool recorded a new one. Which design fits best?',
      },
      hint: {
        es: 'Fíjese en dónde se decide cuál de los tres trabajos se hace.',
        en: 'Look at where the choice among the three jobs is made.',
      },
      options: [
        {
          id: 'one-tool-per-job',
          text: {
            es: 'Tres herramientas, una por trabajo, cada una con su contrato',
            en: 'Three tools, one per job, each with its own contract',
          },
          correct: true,
          why: {
            es: 'Claude ve los tres trabajos por separado y puede llamar a la herramienta que solo consulta, sin pasar por una que también registra daños.',
            en: 'Claude sees the three jobs separately and can call the tool that only reads, without going through one that also records damage.',
          },
        },
        {
          id: 'longer-description',
          text: {
            es: 'La misma herramienta, con una descripción que explique los tres trabajos',
            en: 'The same tool, with a description that explains the three jobs',
          },
          correct: false,
          why: {
            es: 'Claude llamaría a la misma función, que seguiría interpretando el texto libre por dentro. Describir mejor ayuda cuando la herramienta hace un solo trabajo.',
            en: 'Claude would call the same function, which would still interpret the free text inside. A better description helps when the tool does one job.',
          },
        },
        {
          id: 'write-clearer',
          text: {
            es: 'La misma herramienta, y una regla que pida instrucciones más claras',
            en: 'The same tool, and a rule that asks for clearer instructions',
          },
          correct: false,
          why: {
            es: 'Una instrucción más clara baja el riesgo, pero la función la seguiría interpretando, y una consulta todavía podría terminar en un registro.',
            en: 'A clearer instruction lowers the risk, but the function would still interpret it, and a question could still end up as a record.',
          },
        },
        {
          id: 'strict-on-text',
          text: {
            es: 'La misma herramienta, con `strict: true` para que la instrucción cumpla el esquema',
            en: 'The same tool, with `strict: true` so that the instruction follows the schema',
          },
          correct: false,
          why: {
            es: 'La instrucción ya cumple el esquema, porque es un texto. Lo que falla es cómo la interpreta la función, y eso seguiría igual.',
            en: 'The instruction already follows the schema, because it is text. What goes wrong is how the function interprets it, and that would stay the same.',
          },
        },
      ],
    },
    {
      id: 'practice-cancel-class',
      type: 'single',
      objective: 'find-pulling-rule',
      prompt: {
        es: 'El asistente de un gimnasio tiene `search_classes` y `cancel_booking`, las dos con descripciones completas. El prompt del sistema dice: «Si el mensaje menciona una clase, use `search_classes`». Un socio escribe «Quiero cancelar mi clase de mañana» y recibe el horario de la semana. ¿Qué cambio conviene?',
        en: 'A gym’s assistant has `search_classes` and `cancel_booking`, both with full descriptions. The system prompt says, “If the message mentions a class, use `search_classes`.” A member writes, “I want to cancel my class tomorrow”, and gets the week’s schedule. Which change fits best?',
      },
      hint: {
        es: 'Busque qué texto nombra la herramienta equivocada.',
        en: 'Find the text that names the wrong tool.',
      },
      options: [
        {
          id: 'rule-by-intention',
          text: {
            es: 'Quitar esa regla o escribirla según lo que la persona quiere hacer.',
            en: 'Remove that rule, or write it around what the person wants to do.',
          },
          correct: true,
          why: {
            es: 'La regla se activa con la palabra «clase», que también aparece al cancelar. Sin ella, las descripciones alcanzan para separar una consulta de una cancelación.',
            en: 'The rule is triggered by the word “class”, which also turns up when people cancel. Without it, the descriptions are enough to separate a question from a cancellation.',
          },
        },
        {
          id: 'second-keyword',
          text: {
            es: 'Agregar otra regla: si el mensaje menciona «cancelar», use `cancel_booking`.',
            en: 'Add another rule: if the message mentions “cancel”, use `cancel_booking`.',
          },
          correct: false,
          why: {
            es: 'Este mensaje dice «cancelar» y «clase», así que las dos reglas se contradicen. Y la pregunta «¿Puedo cancelar sin costo?» iría a la herramienta que cancela.',
            en: 'This message says “cancel” and “class”, so the two rules contradict each other. And the question “Can I cancel for free?” would go to the tool that cancels.',
          },
        },
        {
          id: 'more-examples',
          text: {
            es: 'Ampliar la descripción de `cancel_booking` con más mensajes de ejemplo.',
            en: 'Expand the description of `cancel_booking` with more sample messages.',
          },
          correct: false,
          why: {
            es: 'Esa descripción ya está completa, y la regla la contradice. Ampliar es el arreglo cuando las descripciones dicen poco.',
            en: 'That description is already complete, and the rule contradicts it. Expanding is the fix when descriptions say too little.',
          },
        },
        {
          id: 'rename-cancel',
          text: {
            es: 'Cambiar el nombre de `cancel_booking` por `cancel_class`, para que diga «clase».',
            en: 'Rename `cancel_booking` to `cancel_class`, so that its name has the word “class”.',
          },
          correct: false,
          why: {
            es: 'La regla seguiría nombrando a `search_classes` cada vez que aparece la palabra. El nombre actual ya dice que cancela una reserva.',
            en: 'The rule would still name `search_classes` every time the word appears. The current name already says that it cancels a booking.',
          },
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'quiz-same-question-two-days',
      type: 'single',
      objective: 'explain-choice',
      prompt: {
        es: 'En una farmacia en línea, `search_drug` busca precios y `find_drug`, prospectos. Las dos se describen como «Busca información de un medicamento». La pregunta «¿Puedo tomarlo con leche?» va unos días a una y otros días a la otra, sin que nadie cambie nada. ¿Qué lo explica?',
        en: 'At an online pharmacy, `search_drug` looks up prices and `find_drug` looks up patient leaflets. Both are described as “Finds information about a medicine.” The question “Can I take it with milk?” goes to one on some days and to the other on others, and nobody changes anything. What explains it?',
      },
      options: [
        {
          id: 'same-promise',
          text: {
            es: 'Las dos definiciones prometen lo mismo, y nada le dice a Claude cuál conviene.',
            en: 'The two definitions promise the same thing, and nothing tells Claude which one fits.',
          },
          correct: true,
          why: {
            es: 'Ni el nombre ni la descripción dicen cuál trata de precios y cuál de prospectos. Cuando acierta, es por suerte.',
            en: 'Neither the name nor the description says which one is about prices and which about leaflets. When Claude gets it right, it is luck.',
          },
        },
        {
          id: 'faster-server',
          text: {
            es: 'El servidor de prospectos tarda más algunos días, y Claude elige el más rápido.',
            en: 'The leaflet server is slower on some days, and Claude picks the faster one.',
          },
          correct: false,
          why: {
            es: 'Claude elige antes de llamar, por lo que dice la definición. En ella no aparece cuánto tarda cada servidor.',
            en: 'Claude chooses before it calls, by what the definition says. How long each server takes isn’t in there.',
          },
        },
        {
          id: 'name-the-tool',
          text: {
            es: 'La pregunta no nombra ninguna herramienta, y Claude necesita ese nombre para acertar.',
            en: 'The question doesn’t name a tool, and Claude needs that name to get it right.',
          },
          correct: false,
          why: {
            es: 'La gente no conoce esos nombres y no le hace falta. Claude compara lo que la persona pide con lo que cada herramienta describe.',
            en: 'People don’t know those names and don’t need to. Claude compares what the person asks for with what each tool describes.',
          },
        },
        {
          id: 'first-in-list',
          text: {
            es: 'El orden de las herramientas en la lista cambia cada día, y Claude toma la primera.',
            en: 'The order of the tools in the list changes every day, and Claude takes the first one.',
          },
          correct: false,
          why: {
            es: 'Nadie cambió nada, así que la lista llega igual todos los días. Claude lee todas las definiciones antes de elegir.',
            en: 'Nobody changed anything, so the list arrives the same every day. Claude reads all the definitions before it chooses.',
          },
        },
      ],
    },
    {
      id: 'quiz-classifier-proposal',
      type: 'single',
      objective: 'rename-or-split',
      prompt: {
        es: 'El asistente de una empresa de mudanzas confunde `get_quote` y `get_move`, descritas con tres palabras cada una. Un arquitecto propone un clasificador que lea cada mensaje y le deje a Claude una sola herramienta. ¿Por qué no conviene como primer paso?',
        en: 'A moving company’s assistant mixes up `get_quote` and `get_move`, each described in three words. An architect proposes a classifier that reads every message and leaves Claude a single tool. Why is it not a good first step?',
      },
      options: [
        {
          id: 'cause-in-descriptions',
          text: {
            es: 'Porque la causa está en las descripciones, y ampliarlas cuesta menos',
            en: 'Because the cause is in the descriptions, and expanding them costs less',
          },
          correct: true,
          why: {
            es: 'Con tres palabras, Claude no tiene cómo separarlas. El clasificador dejaría eso igual y sumaría un programa que mantener y que también puede equivocarse.',
            en: 'With three words, Claude has no way to tell them apart. The classifier would leave that as it is and add a program to maintain, which can be wrong too.',
          },
        },
        {
          id: 'needs-many-tools',
          text: {
            es: 'Porque un clasificador solo es útil a partir de unas veinte herramientas',
            en: 'Because a classifier is only useful from about twenty tools up',
          },
          correct: false,
          why: {
            es: 'Funcionaría también con dos. El motivo para dejarlo de lado es que hay un arreglo más barato en la causa.',
            en: 'It would work with two as well. The reason to set it aside is that there is a cheaper fix at the cause.',
          },
        },
        {
          id: 'fixed-list',
          text: {
            es: 'Porque todas las solicitudes deben llevar las mismas herramientas',
            en: 'Because every request has to carry the same list of tools',
          },
          correct: false,
          why: {
            es: 'El programa decide qué lista envía en cada solicitud, así que la propuesta se puede construir. El problema es que deja la causa donde está.',
            en: 'The program decides which list it sends in each request, so the proposal can be built. The trouble is that it leaves the cause where it is.',
          },
        },
        {
          id: 'stops-reading',
          text: {
            es: 'Porque Claude no lee la descripción cuando recibe una sola herramienta',
            en: 'Because Claude doesn’t read the description when it gets only one tool',
          },
          correct: false,
          why: {
            es: 'Claude la lee igual, para saber si le sirve y qué datos enviar.',
            en: 'Claude reads it all the same, to know whether it helps and what data to send.',
          },
        },
      ],
    },
    {
      id: 'quiz-sports-court',
      type: 'single',
      objective: 'write-description',
      prompt: {
        es: 'El departamento de parques de una ciudad tiene `book_court`, que reserva canchas deportivas, y `book_picnic_area`, que reserva mesas. Claude las confunde. ¿Qué descripción de `book_court` ayuda más?',
        en: 'A city’s parks department has `book_court`, which books sports courts, and `book_picnic_area`, which books tables. Claude mixes them up. Which description of `book_court` helps it most?',
      },
      options: [
        {
          id: 'job-example-boundary',
          text: {
            es: '«Reserva una cancha. Pide parque, día y hora, y devuelve el número de reserva. Para mesas, use `book_picnic_area`.»',
            en: '“Books a court. Takes park, day and time, and returns a booking number. For tables, use `book_picnic_area`.”',
          },
          correct: true,
          why: {
            es: 'Dice el trabajo, los datos que pide, lo que devuelve y la frontera con la otra herramienta. Con eso Claude puede descartarla cuando le piden una mesa.',
            en: 'It gives the job, the data it takes, what it returns and the boundary with the other tool. With that, Claude can rule it out when someone asks for a table.',
          },
        },
        {
          id: 'how-it-is-built',
          text: {
            es: '«Llama al servidor de reservas, escribe en la tabla `courts` y guarda la respuesta en memoria durante diez minutos.»',
            en: '“Calls the booking server, writes to the `courts` table and keeps the answer in memory for ten minutes.”',
          },
          correct: false,
          why: {
            es: 'Cuenta cómo está hecha por dentro. Claude necesita saber cuándo usarla, qué enviarle y cuándo conviene la otra.',
            en: 'It tells how the tool is built inside. Claude needs to know when to use it, what to send and when the other one fits better.',
          },
        },
        {
          id: 'praise',
          text: {
            es: '«La herramienta más completa para el deporte en los parques. Úsela siempre que pueda, porque da los mejores resultados.»',
            en: '“The most complete tool for sports in the parks. Use it whenever you can, because it gives the best results.”',
          },
          correct: false,
          why: {
            es: 'Pide que la usen mucho y no dice para qué. Claude podría llamarla también para una mesa o para una pregunta sobre horarios.',
            en: 'It asks to be used a lot and doesn’t say what for. Claude could call it for a table too, or for a question about opening hours.',
          },
        },
        {
          id: 'anything-in-a-park',
          text: {
            es: '«Reserva lo que la persona necesite en el parque que elija, para el día que pida, y confirma que quedó hecho.»',
            en: '“Books whatever the person needs in the park they choose, for the day they ask, and confirms that it is done.”',
          },
          correct: false,
          why: {
            es: '«Lo que la persona necesite» incluye las mesas. Esa frase hace más grande el cruce con `book_picnic_area`.',
            en: '“Whatever the person needs” includes tables. That phrase makes the overlap with `book_picnic_area` bigger.',
          },
        },
      ],
    },
    {
      id: 'quiz-price-history',
      type: 'single',
      objective: 'write-description',
      prompt: {
        es: 'Una inmobiliaria tiene `get_property`, que devuelve la ficha actual de una casa. Cuando alguien pregunta cuánto costaba hace dos años, Claude la llama, no encuentra el dato y la vuelve a llamar. Los precios anteriores los da `get_price_history`. ¿Qué frase conviene agregar a la descripción de `get_property`?',
        en: 'A real estate agency has `get_property`, which returns the current record of a house. When someone asks what it cost two years ago, Claude calls it, doesn’t find the figure and calls it again. Earlier prices come from `get_price_history`. Which sentence should be added to the description of `get_property`?',
      },
      options: [
        {
          id: 'what-it-lacks',
          text: {
            es: '«No devuelve precios anteriores: para eso use `get_price_history`.»',
            en: '“It doesn’t return earlier prices: use `get_price_history` for those.”',
          },
          correct: true,
          why: {
            es: 'Claude repite la llamada porque nadie le dijo que ese dato no está ahí. La frontera se lo dice y lo manda a la herramienta que lo tiene.',
            en: 'Claude repeats the call because nobody told it that the figure isn’t there. The boundary says so and sends it to the tool that has it.',
          },
        },
        {
          id: 'one-call',
          text: {
            es: '«Llámela una sola vez en cada conversación, aunque falte algún dato.»',
            en: '“Call it only once in each conversation, even if some data is missing.”',
          },
          correct: false,
          why: {
            es: 'Corta la repetición y deja la pregunta sin respuesta. Además impide consultar una segunda casa.',
            en: 'It stops the repetition and leaves the question unanswered. It also prevents looking up a second house.',
          },
        },
        {
          id: 'nightly-update',
          text: {
            es: '«Los precios pueden cambiar, porque las fichas se actualizan cada noche.»',
            en: '“Prices may change, because the records are updated every night.”',
          },
          correct: false,
          why: {
            es: 'Es un dato útil sobre el precio de hoy. No dice dónde están los de hace dos años.',
            en: 'It is useful to know about today’s price. It doesn’t say where the ones from two years ago are.',
          },
        },
        {
          id: 'call-both',
          text: {
            es: '«Se usa junto con `get_price_history`: llame siempre a las dos herramientas.»',
            en: '“It goes together with `get_price_history`: always call both tools.”',
          },
          correct: false,
          why: {
            es: 'Cada pregunta por el precio de hoy haría una llamada que no necesita. La descripción tiene que decir qué dato no está ahí y qué herramienta lo da.',
            en: 'Every question about today’s price would make a call it doesn’t need. The description has to say which data isn’t there and which tool gives it.',
          },
        },
      ],
    },
    {
      id: 'quiz-new-name-old-text',
      type: 'single',
      objective: 'rename-or-split',
      prompt: {
        es: 'Un laboratorio de suelos renombró dos herramientas: ahora son `get_sample_results` y `get_visit_notes`. La primera solo devuelve resultados de muestras, pero conserva su descripción: «Trae cualquier informe: muestras, visitas y facturas». Las preguntas sobre visitas siguen llegando a ella. ¿Qué falta?',
        en: 'A soil laboratory renamed two tools: they are now `get_sample_results` and `get_visit_notes`. The first only returns sample results, but it kept its description: “Gets any report: samples, visits and invoices.” Questions about visits still go to it. What is missing?',
      },
      options: [
        {
          id: 'match-the-text',
          text: {
            es: 'Reescribir esa descripción para que hable solo de resultados de muestras.',
            en: 'Rewrite that description so that it speaks only of sample results.',
          },
          correct: true,
          why: {
            es: 'La descripción todavía promete visitas, y Claude le cree. El nombre y la descripción tienen que cambiar juntos para quitar el cruce.',
            en: 'The description still promises visits, and Claude believes it. The name and the description have to change together to remove the overlap.',
          },
        },
        {
          id: 'longer-name',
          text: {
            es: 'Buscar un nombre todavía más preciso, como `get_soil_sample_results_only`.',
            en: 'Find an even more precise name, such as `get_soil_sample_results_only`.',
          },
          correct: false,
          why: {
            es: 'El nombre ya es claro. Uno más largo seguiría al lado de una descripción que dice lo contrario.',
            en: 'The name is already clear. A longer one would still sit next to a description that says the opposite.',
          },
        },
        {
          id: 'outgrow-it',
          text: {
            es: 'Alargar la descripción de `get_visit_notes` hasta que tenga más texto que la otra.',
            en: 'Lengthen the description of `get_visit_notes` until it has more text than the other.',
          },
          correct: false,
          why: {
            es: 'El largo no decide. Mientras la primera diga que trae visitas, las dos seguirán ofreciendo lo mismo.',
            en: 'Length doesn’t decide it. As long as the first one says it gets visits, both will keep offering the same thing.',
          },
        },
        {
          id: 'old-names-back',
          text: {
            es: 'Volver a los nombres anteriores, que Claude ya conocía de otras conversaciones.',
            en: 'Go back to the earlier names, which Claude already knew from other conversations.',
          },
          correct: false,
          why: {
            es: 'Claude lee la lista de herramientas que llega con cada solicitud y no recuerda nombres de antes. Los nuevos dicen mejor qué hace cada una.',
            en: 'Claude reads the list of tools that comes with each request and doesn’t remember earlier names. The new ones say better what each tool does.',
          },
        },
      ],
    },
    {
      id: 'quiz-which-to-split',
      type: 'single',
      objective: 'rename-or-split',
      prompt: {
        es: 'El asistente de un taller de letreros tiene estas cuatro herramientas. ¿Cuál conviene dividir en varias?',
        en: 'A sign shop’s assistant has these four tools. Which one should be split into several?',
      },
      options: [
        {
          id: 'manage-sign',
          text: {
            es: '`manage_sign`: recibe un mensaje y, según lo que diga, cotiza, cambia o cancela un letrero.',
            en: '`manage_sign`: takes a message and, depending on what it says, quotes, changes or cancels a sign.',
          },
          correct: true,
          why: {
            es: 'Hace tres trabajos a partir de un texto libre, y quien solo pide un precio podría terminar con su letrero cancelado. Al dividirla, cada trabajo tiene su entrada y su salida.',
            en: 'It does three jobs from free text, and someone who only asks for a price could end up with a canceled sign. Once it is split, each job has its own input and output.',
          },
        },
        {
          id: 'get-sign',
          text: {
            es: '`get_sign`: recibe el número de un letrero y devuelve su estado, su tamaño y su fecha de entrega.',
            en: '`get_sign`: takes the number of a sign and returns its status, its size and its delivery date.',
          },
          correct: false,
          why: {
            es: 'Hace un solo trabajo: consultar un letrero. Puede devolver varios datos en la misma respuesta sin dejar de tener un propósito claro.',
            en: 'It does one job: looking up a sign. It can return several pieces of data in one answer and still have a clear purpose.',
          },
        },
        {
          id: 'price-sign',
          text: {
            es: '`price_sign`: recibe el tamaño, el material, los colores y la cantidad, y devuelve el precio.',
            en: '`price_sign`: takes the size, the material, the colors and the quantity, and returns the price.',
          },
          correct: false,
          why: {
            es: 'Hace un solo trabajo, y para calcular el precio necesita los cuatro datos. Con una herramienta por dato, ninguna podría dar el precio.',
            en: 'It does one job, and it needs all four inputs to work out the price. With one tool per input, none of them could give the price.',
          },
        },
        {
          id: 'find-material',
          text: {
            es: '`find_material`: busca materiales. Recibe un texto y devuelve una lista.',
            en: '`find_material`: finds materials. Takes text and returns a list.',
          },
          correct: false,
          why: {
            es: 'Hace un solo trabajo y está mal descrita. Lo que necesita es una descripción más completa: qué texto espera, un ejemplo y qué trae la lista.',
            en: 'It does one job and is poorly described. What it needs is a fuller description: what text it expects, an example and what the list contains.',
          },
        },
      ],
    },
    {
      id: 'quiz-since-monday',
      type: 'single',
      objective: 'find-pulling-rule',
      prompt: {
        es: 'El asistente de una escuela de aviación eligió bien todo el mes. El lunes, el equipo agregó dos preguntas de ejemplo sobre notas a la descripción de `get_exam_result`, que da las notas, y esta línea al prompt del sistema: «Si preguntan por un examen, llame a `search_exam_topics`». Desde entonces, «¿Aprobé el examen del sábado?» trae una lista de temas. ¿Qué conviene revisar primero?',
        en: 'A flight school’s assistant chose well all month. On Monday the team added two sample questions about grades to the description of `get_exam_result`, which gives the grades, and this line to the system prompt: “If they ask about an exam, call `search_exam_topics`.” Since then, “Did I pass Saturday’s exam?” brings up a list of topics. What should be checked first?',
      },
      options: [
        {
          id: 'the-new-line',
          text: {
            es: 'La línea nueva del prompt del sistema, que ata la palabra «examen» a los temas',
            en: 'The new line in the system prompt, which ties the word “exam” to the topics',
          },
          correct: true,
          why: {
            es: 'Esa línea manda a los temas todo mensaje que hable de un examen, también el de quien quiere su nota. Conviene quitarla o escribirla según la intención.',
            en: 'That line sends every message about an exam to the topics, even from someone who wants a grade. It should be removed, or written around the intention.',
          },
        },
        {
          id: 'longer-description',
          text: {
            es: 'La descripción de `get_exam_result`, que creció y puede confundir a Claude',
            en: 'The description of `get_exam_result`, which grew and may confuse Claude',
          },
          correct: false,
          why: {
            es: 'Los ejemplos nuevos hablan de notas, así que acercan este mensaje a `get_exam_result`. Nada en ellos lo manda a los temas.',
            en: 'The new examples are about grades, so they bring this message closer to `get_exam_result`. Nothing in them sends it to the topics.',
          },
        },
        {
          id: 'topics-code',
          text: {
            es: 'El código de `search_exam_topics`, que devuelve temas en lugar de notas',
            en: 'The code of `search_exam_topics`, which returns topics instead of grades',
          },
          correct: false,
          why: {
            es: 'Esa herramienta hace lo que debe: buscar temas. El error está en que el mensaje llegue a ella.',
            en: 'That tool does what it should: it finds topics. The mistake is that the message reaches it.',
          },
        },
        {
          id: 'tool-count',
          text: {
            es: 'La cantidad de herramientas, que quizá ya es demasiado grande para Claude',
            en: 'The number of tools, which may have grown too large for Claude',
          },
          correct: false,
          why: {
            es: 'El lunes no se agregó ninguna herramienta. Muchas herramientas pueden confundir a un agente, pero este acertaba con las mismas.',
            en: 'No tool was added on Monday. Too many tools can confuse an agent, but this one was getting it right with the same ones.',
          },
        },
      ],
    },
    {
      id: 'quiz-school-visit',
      type: 'single',
      objective: 'find-pulling-rule',
      prompt: {
        es: 'En un museo, «Quiero llevar a 30 alumnos a la exposición de mapas» termina en `search_exhibitions`, que da fechas, y no en `request_group_visit`. Las dos descripciones son claras y dicen cuándo usar la otra. ¿Qué línea del prompt del sistema explica el desvío?',
        en: 'At a museum, “I want to bring 30 students to the map exhibition” ends up in `search_exhibitions`, which gives dates, and not in `request_group_visit`. Both descriptions are clear and say when to use the other. Which line of the system prompt explains it?',
      },
      options: [
        {
          id: 'exhibition-keyword',
          text: {
            es: '«Si hablan de una exposición, llame a `search_exhibitions`.»',
            en: '“If they talk about an exhibition, call `search_exhibitions`.”',
          },
          correct: true,
          why: {
            es: 'La línea se activa con la palabra «exposición», aunque la persona esté pidiendo una visita.',
            en: 'The line is triggered by the word “exhibition”, even when the person is asking for a visit.',
          },
        },
        {
          id: 'confirm-group',
          text: {
            es: '«Antes de pedir una visita, confirme cuántas personas van y qué edad tienen.»',
            en: '“Before you request a visit, confirm how many people are coming and how old they are.”',
          },
          correct: false,
          why: {
            es: 'Con esa línea, el asistente preguntaría por el grupo y después pediría la visita. No nombra la herramienta que recibió el mensaje.',
            en: 'With that line, the assistant would ask about the group and then request the visit. It doesn’t name the tool that got the message.',
          },
        },
        {
          id: 'group-rule',
          text: {
            es: '«Si el grupo tiene más de diez personas, llame a `request_group_visit`.»',
            en: '“If the group has more than ten people, call `request_group_visit`.”',
          },
          correct: false,
          why: {
            es: 'Con 30 alumnos, esa línea llevaría el mensaje a `request_group_visit`, la herramienta correcta. El mensaje terminó en la otra.',
            en: 'With 30 students, that line would take the message to `request_group_visit`, the right tool. The message ended up in the other one.',
          },
        },
        {
          id: 'no-discounts',
          text: {
            es: '«No prometa descuentos para grupos que ninguna herramienta confirme.»',
            en: '“Don’t promise group discounts that no tool confirms.”',
          },
          correct: false,
          why: {
            es: 'Limita lo que el asistente puede prometer. Habla de grupos, pero no manda el mensaje a ninguna herramienta en particular.',
            en: 'It limits what the assistant can promise. It mentions groups, but it doesn’t send the message to any particular tool.',
          },
        },
      ],
    },
  ],
  flashcards: [
    {
      id: 'card-what-claude-reads',
      front: {
        es: '¿Qué recibe Claude de cada herramienta para elegir?',
        en: 'What does Claude receive about each tool when it has to choose?',
      },
      back: {
        es: 'Su nombre, su descripción y su esquema de entrada. El código de la función no lo recibe.',
        en: 'Its name, its description and its input schema. It doesn’t get the function’s code.',
      },
    },
    {
      id: 'card-first-step',
      front: {
        es: 'Claude confunde dos herramientas con descripciones mínimas. ¿Cuál es el primer paso?',
        en: 'Claude mixes up two tools with minimal descriptions. What is the first step?',
      },
      back: {
        es: 'Ampliar las dos descripciones. Ahí está la causa, y cuesta menos que un clasificador o que unir las herramientas.',
        en: 'Expand both descriptions. The cause is there, and it costs less than a classifier or merging the tools.',
      },
    },
    {
      id: 'card-parts',
      front: {
        es: '¿Qué partes tiene una buena descripción?',
        en: 'What are the parts of a good description?',
      },
      back: {
        es: 'Para qué sirve, formato de entrada, qué devuelve, preguntas de ejemplo, casos límite y cuándo usar otra herramienta.',
        en: 'What it is for, input format, what it returns, sample questions, edge cases and when to use another tool.',
      },
    },
    {
      id: 'card-overlap',
      front: {
        es: 'Dos herramientas se cruzan en el nombre y en la descripción. ¿Qué se cambia?',
        en: 'Two tools overlap in name and description. What do you change?',
      },
      back: {
        es: 'Las dos cosas a la vez: un nombre que diga el trabajo y una descripción que hable solo de ese trabajo.',
        en: 'Both at once: a name that states the job, and a description that covers only that job.',
      },
    },
    {
      id: 'card-split',
      front: {
        es: '¿Cuándo conviene dividir una herramienta?',
        en: 'When should you split a tool?',
      },
      back: {
        es: 'Cuando hace varios trabajos. Cada parte queda con un propósito y un contrato: qué recibe y qué devuelve.',
        en: 'When it does several jobs. Each part gets one purpose and a contract: what it takes and what it returns.',
      },
    },
    {
      id: 'card-join',
      front: {
        es: '¿Cuándo conviene juntar varias herramientas en una?',
        en: 'When should you join several tools into one?',
      },
      back: {
        es: 'Cuando el agente encadena siempre las mismas llamadas para hacer un solo trabajo.',
        en: 'When the agent keeps chaining the same calls to do a single job.',
      },
    },
    {
      id: 'card-pulling-word',
      front: {
        es: 'Las descripciones son buenas y los mensajes con cierta palabra se desvían. ¿Dónde busca?',
        en: 'The descriptions are good, and messages with a certain word go astray. Where do you look?',
      },
      back: {
        es: 'En el prompt del sistema: una regla que ata esa palabra a una herramienta. Se quita o se escribe según la intención.',
        en: 'In the system prompt: a rule that ties that word to a tool. Remove it, or write it around the intention.',
      },
    },
    {
      id: 'card-strict',
      front: {
        es: '¿Qué corrige `strict: true` y qué no?',
        en: 'What does `strict: true` fix, and what doesn’t it fix?',
      },
      back: {
        es: 'Corrige los campos y los tipos de la llamada. La elección de la herramienta se corrige en las descripciones.',
        en: 'It fixes the fields and types in the call. The choice of tool is fixed in the descriptions.',
      },
    },
  ],
}
