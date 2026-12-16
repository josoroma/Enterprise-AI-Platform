import type { Lesson } from '@/lib/content/schema'

export const LARGE_CODEBASES: Lesson = {
  id: 'large-codebases',
  title: {
    es: 'Explorar un proyecto enorme sin perder el hilo',
    en: 'Explore a huge project without losing the thread',
  },
  summary: {
    es: 'Acompañe a Octavio por el sistema de veinte años de una aseguradora. Al terminar sabrá reconocer cuándo Claude perdió el detalle, qué anotar, qué búsquedas dar a un subagente, cuándo usar /compact y cómo seguir después de un corte.',
    en: 'Follow Octavio through an insurer’s twenty-year-old system. By the end you’ll know how to tell when Claude has lost the detail, what to write down, which searches to give a subagent, when to run /compact and how to carry on after a crash.',
  },
  minutes: 33,
  reviewed: '2026-12-16',
  objectives: [
    {
      id: 'spot-degradation',
      text: {
        es: 'Reconocer las señales de un contexto degradado y explicar por qué aparecen.',
        en: 'Recognize the signs of a degraded context and explain why they appear.',
      },
      tasks: ['5.4'],
      sections: ['vague-answers', 'notes-file'],
    },
    {
      id: 'keep-findings',
      text: {
        es: 'Conservar los hallazgos de una exploración larga con un archivo de notas y con /compact en el momento adecuado.',
        en: 'Keep the findings of a long exploration with a notes file, and with /compact at the right moment.',
      },
      tasks: ['5.4'],
      sections: ['notes-file', 'compact-between-phases'],
    },
    {
      id: 'delegate-searches',
      text: {
        es: 'Elegir qué búsquedas dar a un subagente y qué escribir en su encargo, también entre una fase y la siguiente.',
        en: 'Choose which searches to give a subagent and what to write in its brief, also between one phase and the next.',
      },
      tasks: ['5.4'],
      sections: ['noisy-searches'],
    },
    {
      id: 'recover-work',
      text: {
        es: 'Diseñar el estado que guarda cada agente para que el coordinador siga después de un corte.',
        en: 'Design the state each agent saves so the coordinator can carry on after a crash.',
      },
      tasks: ['5.4'],
      sections: ['manifest-after-a-crash'],
    },
  ],
  sections: [
    {
      id: 'vague-answers',
      title: {
        es: 'Una respuesta vaga es la primera señal',
        en: 'A vague answer is the first sign',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Octavio mantiene el sistema de una aseguradora, un programa de veinte años que ya nadie conoce entero. Algunos clientes pagan un centavo de más, y le toca corregir el redondeo de los descuentos. Abrió Claude Code, el agente de Anthropic que lee y modifica código. En la primera hora, Claude encontró la causa: la clase `DiscountAdapter` redondea dos veces.',
            en: 'Octavio looks after an insurer’s system, a twenty-year-old program that nobody knows from end to end anymore. Some customers pay a cent too much, and it’s his job to fix how discounts are rounded. He opened Claude Code, Anthropic’s agent that reads and changes code. Within the first hour, Claude found the cause: the `DiscountAdapter` class rounds twice.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Tres horas después, Octavio volvió a preguntar qué clase redondeaba. «En sistemas así, algún adaptador suele redondear de más», respondió Claude. Preguntó otra vez y recibió una respuesta distinta. El código era el mismo.',
            en: 'Three hours later, Octavio asked again which class did the rounding. “In systems like this, some adapter tends to round too often,” Claude answered. He asked once more and got a different answer. The code hadn’t changed.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Cada archivo que Claude lee y cada búsqueda que hace entra en la conversación y se queda ahí. Todo eso ocupa la [[context-window|ventana de contexto]] (context window), lo que Claude tiene a la vista al responder.[^cc-how-it-works] Se mide en tokens, las piezas en que un modelo divide el texto. Cuando la conversación se acerca al límite, Claude Code la [[compaction|compacta]] por su cuenta: la reemplaza por un resumen.[^cc-context-window]',
            en: 'Every file Claude reads and every search it runs goes into the conversation and stays there. All of it takes up the [[context-window|context window]] (ventana de contexto), which is what Claude has in view when it answers.[^cc-how-it-works] It is measured in tokens, the pieces a model splits text into. When the conversation gets close to the limit, Claude Code [[compaction|compacts]] it on its own: it replaces it with a summary.[^cc-context-window]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El laboratorio repite la exploración de Octavio en siete turnos, con tamaños inventados. Recórralo primero sin activar nada, y mire cuánto ocupa la conversación y qué queda de cada hallazgo. Después pruebe estas medidas. Busque cómo llegar al último turno con los cuatro hallazgos exactos y sin que Claude Code compacte por su cuenta.',
            en: 'The lab replays Octavio’s exploration in seven turns, with invented sizes. Go through it first with nothing turned on, and watch how much the conversation takes up and what is left of each finding. Then try these measures. Look for a way to reach the last turn with all four findings exact and without Claude Code compacting on its own.',
          },
        },
        {
          kind: 'list',
          ordered: false,
          items: [
            {
              es: '**Dar la búsqueda ruidosa a un subagente.** Otro agente busca en su propia ventana y devuelve un informe corto.',
              en: '**Give the noisy search to a subagent.** Another agent searches in its own window and returns a short report.',
            },
            {
              es: '**Anotar cada hallazgo en un archivo de notas.** Claude lo escribe en el disco y lo relee cuando lo necesita.',
              en: '**Write each finding in a notes file.** Claude writes it to disk and rereads it when it needs to.',
            },
            {
              es: '**Usar /compact al terminar la exploración.** Octavio pide el resumen antes de que la ventana se llene.',
              en: '**Run /compact when the exploration ends.** Octavio asks for the summary before the window fills.',
            },
          ],
        },
        {
          kind: 'lab',
          lab: {
            id: 'context-window',
            story: {
              es: 'Octavio tiene que cambiar cómo se redondean los descuentos en el sistema de una aseguradora, que tiene veinte años. Con Claude Code, primero explora el código y después lo cambia.',
              en: 'Octavio has to change how discounts are rounded in an insurer’s twenty-year-old system. With Claude Code, he explores the code first and changes it afterward.',
            },
            capacity: 40000,
            whenFull: 'compact',
            instructions: 5000,
            tools: 4000,
            summary: 2500,
            turns: [
              {
                id: 'renewals',
                title: { es: 'Las renovaciones', en: 'Renewals' },
                text: {
                  es: '¿Dónde se calcula la renovación de una póliza? Claude lee seis archivos.',
                  en: 'Where is a policy renewal calculated? Claude reads six files.',
                },
                messages: 1000,
                result: {
                  tokens: 5200,
                  note: { es: '6 archivos', en: '6 files' },
                },
                fact: {
                  id: 'rates',
                  from: 'result',
                  name: { es: 'las tarifas', en: 'the rates' },
                  exact: {
                    es: 'RenewalRates usa la tabla de 2009',
                    en: 'RenewalRates uses the 2009 table',
                  },
                  vague: {
                    es: 'Hay una tabla de tarifas antigua',
                    en: 'There’s an old table of rates',
                  },
                },
              },
              {
                id: 'discounts',
                title: { es: 'Los descuentos', en: 'Discounts' },
                text: {
                  es: '¿Dónde se aplica el descuento? Claude sigue el cálculo por siete archivos.',
                  en: 'Where is the discount applied? Claude follows the calculation through seven files.',
                },
                messages: 1000,
                result: {
                  tokens: 5600,
                  note: { es: '7 archivos', en: '7 files' },
                },
                fact: {
                  id: 'rounding',
                  from: 'result',
                  name: { es: 'el redondeo', en: 'the rounding' },
                  exact: {
                    es: 'DiscountAdapter redondea dos veces',
                    en: 'DiscountAdapter rounds twice',
                  },
                  vague: {
                    es: 'Algún adaptador suele redondear de más',
                    en: 'Some adapter tends to round too often',
                  },
                },
              },
              {
                id: 'callers',
                title: { es: 'Quién la usa', en: 'Who uses it' },
                text: {
                  es: '¿Qué otras partes usan esa clase? La búsqueda devuelve 312 líneas.',
                  en: 'What else uses that class? The search returns 312 lines.',
                },
                messages: 900,
                result: {
                  tokens: 17000,
                  note: { es: '312 líneas', en: '312 lines' },
                },
                fact: {
                  id: 'callers',
                  from: 'result',
                  name: { es: 'las llamadas', en: 'the calls' },
                  exact: {
                    es: '11 llamadas, 3 de ellas en claims/',
                    en: '11 calls, 3 of them in claims/',
                  },
                  vague: {
                    es: 'La llaman desde varios lugares',
                    en: 'It’s called from several places',
                  },
                },
              },
              {
                id: 'tests',
                title: { es: 'Las pruebas', en: 'The tests' },
                text: {
                  es: '¿Qué casos cubren las pruebas? Claude lee los ocho archivos que hay.',
                  en: 'Which cases do the tests cover? Claude reads the eight files there are.',
                },
                messages: 900,
                result: {
                  tokens: 5400,
                  note: { es: '8 archivos', en: '8 files' },
                },
                fact: {
                  id: 'tests',
                  from: 'result',
                  name: { es: 'las pruebas', en: 'the tests' },
                  exact: {
                    es: 'Ninguna cubre dos descuentos juntos',
                    en: 'None covers two discounts together',
                  },
                  vague: {
                    es: 'Faltan algunas pruebas',
                    en: 'Some tests are missing',
                  },
                },
              },
              {
                id: 'plan',
                title: { es: 'El plan', en: 'The plan' },
                text: {
                  es: 'Termina la exploración. Octavio y Claude acuerdan el plan del cambio.',
                  en: 'The exploration ends. Octavio and Claude agree on a plan for the change.',
                },
                messages: 2200,
              },
              {
                id: 'change',
                title: { es: 'El cambio', en: 'The change' },
                text: {
                  es: 'Claude corrige la clase y revisa los tres lugares de claims/ que la usan.',
                  en: 'Claude fixes the class and checks the three places in claims/ that use it.',
                },
                messages: 1500,
                result: {
                  tokens: 7500,
                  note: { es: '5 archivos', en: '5 files' },
                },
              },
              {
                id: 'check',
                title: { es: 'Las pruebas nuevas', en: 'The new tests' },
                text: {
                  es: 'Claude agrega las pruebas que faltaban y las ejecuta.',
                  en: 'Claude adds the tests that were missing and runs them.',
                },
                messages: 1400,
                result: {
                  tokens: 8000,
                  note: { es: '9 archivos', en: '9 files' },
                },
              },
            ],
            apart: {
              label: {
                es: 'Dar la búsqueda ruidosa a un subagente',
                en: 'Give the noisy search to a subagent',
              },
              turn: 'callers',
              name: {
                es: 'La ventana del subagente',
                en: 'The subagent’s window',
              },
              own: 9000,
              returns: 800,
            },
            keep: {
              label: {
                es: 'Anotar cada hallazgo en un archivo de notas',
                en: 'Write each finding in a notes file',
              },
              name: { es: 'Notas', en: 'Notes' },
              tokens: 400,
              sent: 'compacted',
            },
            compact: {
              label: {
                es: 'Usar /compact al terminar la exploración',
                en: 'Run /compact when the exploration ends',
              },
              turn: 'plan',
            },
            finding: {
              es: 'El subagente leyó las 312 líneas y devolvió un informe corto. /compact llegó entre la exploración y el cambio, y las notas conservaron los nombres y números que el resumen deja vagos.',
              en: 'The subagent read the 312 lines and returned a short report. /compact came between exploring and changing, and the notes kept the names and numbers that the summary leaves vague.',
            },
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Sin ninguna medida, la búsqueda del turno 3 devuelve 312 líneas y ocupa 17,000 de los 40,000 tokens que caben en el laboratorio. En el turno 4, Claude Code compacta, y de «RenewalRates usa la tabla de 2009» queda «Hay una tabla de tarifas antigua». Las notas bastan para que los cuatro hallazgos sigan exactos. Para que además Claude Code no compacte por su cuenta hacen falta las tres medidas.',
            en: 'With nothing turned on, the search in turn 3 returns 312 lines and takes up 17,000 of the 40,000 tokens that fit in the lab. In turn 4, Claude Code compacts, and “RenewalRates uses the 2009 table” turns into “There’s an old table of rates”. The notes are enough to keep all four findings exact. To keep Claude Code from compacting on its own as well, it takes all three measures.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La guía del examen llama a esta pérdida [[context-degradation|degradación del contexto]] (context degradation). Se nota en dos cosas: las respuestas dejan de coincidir entre sí (inconsistent answers), y Claude habla de «patrones típicos» (typical patterns) en lugar de las clases concretas que encontró antes.[^ccar-f-guide]',
            en: 'The exam guide calls this loss [[context-degradation|context degradation]] (degradación del contexto). It shows in two ways: answers become inconsistent, and Claude talks about “typical patterns” instead of the specific classes it found earlier.[^ccar-f-guide]',
          },
        },
      ],
    },
    {
      id: 'notes-file',
      title: {
        es: 'Los hallazgos se anotan fuera de la conversación',
        en: 'Write findings down outside the conversation',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'El resumen es una de las causas de esa pérdida. La otra es la cantidad de texto: a medida que la ventana se llena, un modelo recuerda con menos exactitud lo que hay en ella. Anthropic lo llama context rot.[^eng-context-engineering] Una ventana más grande no lo evita: Anthropic espera el mismo problema en ventanas de cualquier tamaño.[^eng-context-engineering]',
            en: 'The summary is one of the causes of that loss. The other is the amount of text: as the window fills up, a model recalls what is in it less accurately. Anthropic calls this context rot.[^eng-context-engineering] A bigger window doesn’t prevent it: Anthropic expects the same problem in windows of any size.[^eng-context-engineering]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Octavio probó primero con una orden: «Dé siempre el nombre exacto de la clase». Claude respondió `RoundingHelper`, una clase que no existe en el sistema. Si el dato ya no está en la ventana, una orden no lo devuelve.',
            en: 'Octavio’s first try was an order: “Always give the exact name of the class.” Claude answered `RoundingHelper`, a class that doesn’t exist in the system. If the fact is no longer in the window, an order doesn’t bring it back.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Entonces empezó de nuevo con un [[scratchpad|archivo de notas]] (scratchpad file), que Claude va llenando mientras explora. El archivo está en el disco, así que ningún resumen lo cambia. Las líneas marcadas guardan lo que un resumen puede dejar vago: qué clase, en qué archivo y en qué línea.',
            en: 'So he started over with a [[scratchpad|scratchpad file]] (archivo de notas), a file of notes that Claude fills in as it explores. The file is on disk, so no summary changes it. The highlighted lines keep what a summary can leave vague: which class, in which file and on which line.',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'notes/discounts.md, después de una hora de exploración',
            en: 'notes/discounts.md, after an hour of exploring',
          },
          code: {
            es: `# Redondeo de los descuentos

## Confirmado
- DiscountAdapter redondea dos veces
  pricing/DiscountAdapter.java
  líneas 88 y 131
- RenewalRates usa la tabla de 2009
  renewals/RenewalRates.java
  línea 40
- 11 llamadas a DiscountAdapter,
  3 de ellas en claims/

## Descartado
- PriceFormatter: da formato al
  recibo, no redondea

## Pendiente
- ¿Qué pruebas cubren dos
  descuentos juntos?`,
            en: `# How discounts are rounded

## Confirmed
- DiscountAdapter rounds twice
  pricing/DiscountAdapter.java
  lines 88 and 131
- RenewalRates uses the 2009 table
  renewals/RenewalRates.java
  line 40
- 11 calls to DiscountAdapter,
  3 of them in claims/

## Ruled out
- PriceFormatter: formats the
  receipt, doesn’t round

## Still open
- Which tests cover two
  discounts together?`,
          },
          highlight: [4, 5, 6, 7, 8, 9, 10, 11],
        },
        {
          kind: 'text',
          body: {
            es: 'Lo descartado evita repetir una búsqueda, y lo pendiente dice por dónde seguir. El código completo no se copia en las notas: volvería a llenar la ventana cada vez que Claude las leyera. Con la ruta y la línea puede abrir el archivo cuando lo necesite.',
            en: 'Noting what was ruled out saves repeating a search, and what is still open says where to go next. The code itself isn’t copied into the notes: it would fill the window again each time Claude read them. With the path and the line, it can open the file when it needs to.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Octavio dio dos instrucciones. La primera, anotar cada hallazgo en cuanto se confirma. La segunda, consultar las notas antes de responder sobre los descuentos. Así el hallazgo vuelve a la ventana cuando hace falta, también después de un resumen o en una sesión nueva.[^eng-context-engineering]',
            en: 'Octavio gave two instructions. The first was to write down each finding as soon as it is confirmed. The second was to check the notes before answering about discounts. That way the finding comes back into the window when it’s needed, even after a summary or in a new session.[^eng-context-engineering]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El archivo `CLAUDE.md` sirve para otra cosa. Claude Code lo lee al empezar cada sesión, y ahí va lo que hace falta en todas, como los comandos y las convenciones del proyecto.[^cc-memory] Los hallazgos de una tarea van en sus notas.',
            en: 'The `CLAUDE.md` file has a different job. Claude Code reads it at the start of every session, and it holds what all of them need, such as the project’s commands and conventions.[^cc-memory] The findings of one task go in its notes.',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-unread-notes',
            type: 'single',
            objective: 'keep-findings',
            prompt: {
              es: 'En una cadena de boleras, Claude explora el sistema de reservas y anota en un archivo cada clase que confirma. A la cuarta hora le preguntan qué clase cobra las reservas y responde `PaymentManager`, que no existe. El archivo dice que es `LaneBilling`. ¿Qué falta?',
              en: 'At a chain of bowling alleys, Claude explores the booking system and writes each class it confirms in a file. In the fourth hour someone asks which class charges for bookings, and it answers `PaymentManager`, which doesn’t exist. The file says it’s `LaneBilling`. What is missing?',
            },
            options: [
              {
                id: 'read-before-answering',
                text: {
                  es: 'Una instrucción para que consulte el archivo antes de responder.',
                  en: 'An instruction to check the file before it answers.',
                },
                correct: true,
                why: {
                  es: 'El hallazgo está a salvo en el disco y Claude responde sin leerlo. Las notas ayudan cuando vuelven a la ventana justo antes de usarse.',
                  en: 'The finding is safe on disk, and Claude answers without reading it. Notes help when they come back into the window right before they are used.',
                },
              },
              {
                id: 'longer-notes',
                text: {
                  es: 'Más detalle en el archivo, con todas las clases que Claude leyó ese día.',
                  en: 'More detail in the file, with every class Claude has read that day.',
                },
                correct: false,
                why: {
                  es: 'El dato que faltó ya estaba anotado. Con más entradas el archivo sería más largo, y Claude seguiría sin abrirlo.',
                  en: 'The missing fact was already written down. More entries would make the file longer, and Claude still wouldn’t open it.',
                },
              },
              {
                id: 'copies-everywhere',
                text: {
                  es: 'Una copia del archivo en cada carpeta que tenga código de los cobros.',
                  en: 'A copy of the file in every folder that has billing code in it.',
                },
                correct: false,
                why: {
                  es: 'Claude puede leer un solo archivo, esté donde esté. Con varias copias, alguna acabaría diciendo algo distinto.',
                  en: 'Claude can read a single file, wherever it is. With several copies, one of them would end up saying something different.',
                },
              },
              {
                id: 'ban-invented-names',
                text: {
                  es: 'Una orden que le prohíba nombrar clases que no están en el sistema.',
                  en: 'An order that forbids naming classes that aren’t in the system.',
                },
                correct: false,
                why: {
                  es: 'Claude no sabe que ese nombre está mal, porque el dato correcto no está a su vista. La orden tampoco se lo da.',
                  en: 'Claude doesn’t know that the name is wrong, because the right one isn’t in its view. The order doesn’t supply it either.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'noisy-searches',
      title: {
        es: 'La búsqueda ruidosa se hace en otra ventana',
        en: 'A noisy search belongs in another window',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Para saber quién usa `DiscountAdapter` hubo que revisar 312 líneas. De todo eso, a Octavio le servía un dato: 11 llamadas, 3 de ellas en `claims/`. Una búsqueda que deja mucho texto y pocas conclusiones, lo que la guía llama verbose output, conviene dársela a un [[subagent|subagente]] (subagent). Lee en su propia ventana y devuelve un resumen,[^cc-sub-agents] mientras el agente principal conserva la visión general y decide qué preguntar después.[^ccar-f-guide]',
            en: 'Finding out who uses `DiscountAdapter` meant going through 312 lines. Out of all that, Octavio needed one fact: 11 calls, 3 of them in `claims/`. A search that produces a lot of text and few conclusions, what the guide calls verbose output, is a good one to give a [[subagent|subagent]] (subagente). It reads in its own window and returns a summary,[^cc-sub-agents] while the main agent keeps the overall picture and decides what to ask next.[^ccar-f-guide]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El encargo, es decir, el prompt que recibe el subagente, funciona mejor como una pregunta concreta. «Explore `claims/`» no dice qué buscar ni cuándo terminar. «¿Qué archivos llaman a `DiscountAdapter`, y en qué línea?» tiene una respuesta corta. La guía da ejemplos de ese tamaño: encontrar todos los archivos de pruebas, o seguir las dependencias del flujo de reembolsos.[^ccar-f-guide]',
            en: 'The brief, meaning the prompt the subagent receives, works better as a specific question. “Explore `claims/`” doesn’t say what to look for or when to stop. “Which files call `DiscountAdapter`, and on which line?” has a short answer. The guide gives examples of that size: find all the test files, or trace the dependencies of the refund flow.[^ccar-f-guide]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Claude Code suele dar las búsquedas amplias a Explore, un subagente que ya trae.[^cc-best-practices] Delegar cuesta tokens, y a veces tiempo, porque el subagente tiene que reunir un contexto que la conversación ya tenía.[^cc-best-practices] Una duda sobre un archivo que Claude acaba de leer se resuelve en la conversación principal.',
            en: 'Claude Code usually hands broad searches to Explore, a subagent that comes built in.[^cc-best-practices] Delegating costs tokens, and sometimes time, because the subagent has to gather context the conversation already had.[^cc-best-practices] A question about a file Claude has just read is settled in the main conversation.',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-specific-question',
            type: 'single',
            objective: 'delegate-searches',
            prompt: {
              es: 'Una empresa de riego quiere saber qué partes de su programa envían mensajes de texto a los agricultores. Claude lanza un subagente con este encargo: «Explore el módulo de avisos». Vuelve una página sobre la arquitectura, sin ese dato. ¿Cómo conviene cambiar el trabajo?',
              en: 'An irrigation company wants to know which parts of its program send text messages to farmers. Claude launches a subagent with this brief: “Explore the notifications module.” Back comes a page about the architecture, without that fact. How should the job change?',
            },
            options: [
              {
                id: 'ask-which-files',
                text: {
                  es: 'Preguntar qué archivos envían mensajes de texto y pedir la línea de cada envío.',
                  en: 'Ask which files send text messages, and for the line where each one is sent.',
                },
                correct: true,
                why: {
                  es: 'Una pregunta concreta le dice al subagente qué buscar y cuándo terminar. La respuesta cabe en pocas líneas.',
                  en: 'A specific question tells the subagent what to look for and when to stop. The answer fits in a few lines.',
                },
              },
              {
                id: 'more-detailed-report',
                text: {
                  es: 'Pedir la misma exploración con más detalle, para que el informe no omita nada.',
                  en: 'Ask for the same exploration in more detail, so the report leaves nothing out.',
                },
                correct: false,
                why: {
                  es: 'El subagente seguiría sin saber cuál es la pregunta. Volvería un informe más largo, con el dato perdido entre otros.',
                  en: 'The subagent still wouldn’t know what the question is. A longer report would come back, with the fact lost among others.',
                },
              },
              {
                id: 'three-same-briefs',
                text: {
                  es: 'Lanzar tres subagentes con el mismo encargo y comparar lo que describe cada uno.',
                  en: 'Launch three subagents with the same brief and compare what each one describes.',
                },
                correct: false,
                why: {
                  es: 'Llegarían tres descripciones generales. Varios subagentes ayudan cuando cada uno tiene una pregunta distinta.',
                  en: 'Three general descriptions would arrive. Several subagents help when each one has a different question.',
                },
              },
              {
                id: 'main-conversation',
                text: {
                  es: 'Hacer la exploración en la conversación principal, donde Claude conoce el objetivo.',
                  en: 'Explore in the main conversation, where Claude already knows what the goal is.',
                },
                correct: false,
                why: {
                  es: 'Todo lo que leyera quedaría en la ventana principal. Basta con escribir el objetivo en el encargo.',
                  en: 'Everything it read would stay in the main window. Writing the goal in the brief is enough.',
                },
              },
            ],
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Con el mapa listo, Octavio pasó a la segunda fase: revisar los tres lugares de `claims/` que usan la clase, con un subagente para cada uno. Un subagente no ve la conversación ni los archivos que Claude ya leyó, salvo que se cree como una copia de ella (fork).[^cc-sub-agents] Por eso Claude resumió los hallazgos de la primera fase y puso el resumen al principio de cada encargo, en el contexto inicial (initial context) del subagente.[^ccar-f-guide]',
            en: 'With the map ready, Octavio moved on to the second phase: checking the three places in `claims/` that use the class, with one subagent for each. A subagent doesn’t see the conversation or the files Claude has already read, unless it is created as a copy of that conversation (a fork).[^cc-sub-agents] So Claude summarized the findings of the first phase and put the summary at the top of each brief, in the subagent’s initial context (contexto inicial).[^ccar-f-guide]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'En este encargo están marcados el resumen, arriba, y el tamaño del informe, abajo. Los informes entran en la ventana principal, y varios informes largos también la llenan.[^cc-sub-agents]',
            en: 'In this brief, two parts are highlighted: the summary at the top and the size of the report at the bottom. The reports go into the main window, and several long ones fill it too.[^cc-sub-agents]',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'El encargo de uno de los tres subagentes',
            en: 'The brief for one of the three subagents',
          },
          code: {
            es: `Lo que ya sabemos (fase 1):
- DiscountAdapter redondea dos
  veces, en las líneas 88 y 131.
- Vamos a quitar el redondeo de
  la línea 88.
- PriceFormatter no redondea. No
  hace falta revisarla.

Su pregunta:
¿Qué cambia en claims/CoPay.java
si el descuento se redondea una
sola vez?

Devuelva archivo, línea y efecto,
en 15 líneas como máximo.
No copie el código.`,
            en: `What we already know (phase 1):
- DiscountAdapter rounds twice,
  on lines 88 and 131.
- We are going to remove the
  rounding on line 88.
- PriceFormatter doesn’t round.
  No need to check it.

Your question:
What changes in claims/CoPay.java
if the discount is rounded only
once?

Return file, line and effect,
in 15 lines at most.
Don’t copy the code.`,
          },
          highlight: [1, 2, 3, 4, 5, 6, 7, 14, 15, 16],
        },
      ],
    },
    {
      id: 'compact-between-phases',
      title: {
        es: 'El resumen se pide entre una fase y la siguiente',
        en: 'Ask for the summary between one phase and the next',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Con las notas y los subagentes, la conversación crece más despacio. Aun así, al final de la exploración sigue ahí el texto de los archivos que Claude leyó, y el cambio no necesita casi nada de eso. El comando `/context` muestra qué ocupa la ventana, y `/compact` resume la conversación para liberar espacio.[^cc-commands]',
            en: 'With the notes and the subagents, the conversation grows more slowly. Even so, when the exploration ends, the text of the files Claude read is still there, and the change needs almost none of it. The `/context` command shows what is taking up the window, and `/compact` summarizes the conversation to free up space.[^cc-commands]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La pausa entre dos fases es un buen momento. Si nadie usa `/compact`, Claude Code compacta al acercarse al límite,[^cc-context-window] y eso puede caer a mitad de un cambio. En el laboratorio pasa en el turno 6, cuando la única medida activa es el subagente. Octavio siguió este orden:',
            en: 'The pause between two phases is a good moment. If nobody runs `/compact`, Claude Code compacts when it gets close to the limit,[^cc-context-window] and that can land in the middle of a change. In the lab it happens in turn 6, when the subagent is the only measure turned on. Octavio followed this order:',
          },
        },
        {
          kind: 'list',
          ordered: true,
          items: [
            {
              es: 'Le pidió a Claude que pusiera al día las notas.',
              en: 'He asked Claude to bring the notes up to date.',
            },
            {
              es: 'Escribió `/compact conserve el plan y las clases afectadas`. Lo que sigue al comando dice qué debe quedar en el resumen.[^cc-context-window]',
              en: 'He typed `/compact keep the plan and the affected classes`. What follows the command says what the summary should keep.[^cc-context-window]',
            },
            {
              es: 'Le pidió que leyera las notas antes de tocar el código.',
              en: 'He asked it to read the notes before touching the code.',
            },
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'El orden protege los datos exactos, porque lo que no está en las notas depende del resumen. También las instrucciones detalladas del comienzo de la conversación pueden perderse ahí.[^cc-how-it-works] El `CLAUDE.md` de la raíz del proyecto se vuelve a leer del disco después de compactar,[^cc-context-window] así que una regla que deba durar, como la de consultar las notas, va ahí.',
            en: 'The order protects the exact facts, because whatever isn’t in the notes depends on the summary. Detailed instructions from early in the conversation can get lost there too.[^cc-how-it-works] The `CLAUDE.md` at the root of the project is read from disk again after compacting,[^cc-context-window] so a rule that has to last, such as checking the notes, goes there.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Otro comando, `/clear`, empieza una conversación vacía.[^cc-commands] Sirve para pasar a un trabajo sin relación con el anterior.[^cc-context-window] Si Octavio lo usara aquí, Claude empezaría el cambio sin el plan que acordaron.',
            en: 'Another command, `/clear`, starts an empty conversation.[^cc-commands] It’s for switching to work that has nothing to do with the last job.[^cc-context-window] If Octavio used it here, Claude would start the change without the plan they had agreed on.',
          },
        },
        {
          kind: 'callout',
          tone: 'exam',
          title: {
            es: 'En la guía la ventana se llena; hoy casi nunca se agota',
            en: 'In the guide the window fills up; today it rarely runs out',
          },
          body: {
            es: 'En el examen, la respuesta a una ventana llena de resultados extensos son las notas, los subagentes y `/compact`.[^ccar-f-guide] Hoy la mayoría de los modelos tiene una ventana muy grande y Claude Code compacta por su cuenta, así que quedarse sin espacio es raro. Las tres medidas siguen sirviendo, porque un contexto sin ruido da mejores respuestas.[^cc-best-practices]',
            en: 'On the exam, the answer to a window full of long output is notes, subagents and `/compact`.[^ccar-f-guide] Today most models have a very large window and Claude Code compacts on its own, so running out of space is rare. The three measures still help, because a focused context gives better answers.[^cc-best-practices]',
          },
        },
      ],
    },
    {
      id: 'manifest-after-a-crash',
      title: {
        es: 'Un manifiesto dice por dónde seguir',
        en: 'A manifest says where to pick up',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'La aseguradora quiso buscar el mismo error en otros 12 módulos. Octavio montó un agente [[coordinator|coordinador]] (coordinator), que reparte el trabajo, y tres subagentes con cuatro módulos cada uno. Esa tarde se cortó la luz. Cuando volvió, el coordinador no sabía qué estaba listo y empezó otra vez por el primer módulo.',
            en: 'The insurer wanted to look for the same mistake in 12 more modules. Octavio set up a [[coordinator|coordinator]] agent (coordinador), which divides the work, and three subagents with four modules each. That afternoon the power went out. When it came back, the coordinator didn’t know what was finished and began again with the first module.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Octavio cambió el diseño para poder retomar el trabajo después de un corte (crash recovery). Ahora cada agente exporta su estado a un lugar conocido (known location), una carpeta fija, cada vez que termina un módulo: qué revisó, qué encontró y qué le falta. El [[manifest|manifiesto]] (manifest) reúne esos estados, y el coordinador lo carga al volver.[^ccar-f-guide] Según las líneas marcadas, un agente terminó, a otro le falta un módulo y el tercero no ha empezado.',
            en: 'Octavio changed the design to allow for crash recovery (retomar después de un corte). Now each agent exports its state to a known location, a fixed folder, every time it finishes a module: what it checked, what it found and what it has left. The [[manifest|manifest]] (manifiesto) brings those states together, and the coordinator loads it when it starts up again.[^ccar-f-guide] According to the highlighted lines, one agent has finished, another has one module left and the third hasn’t started.',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'state/manifest.json, con campos que eligió Octavio',
            en: 'state/manifest.json, with fields Octavio chose',
          },
          code: {
            es: `{
  "task": "Buscar redondeos dobles",
  "agents": [
    {
      "id": "billing",
      "status": "done",
      "findings": "state/billing.json"
    },
    {
      "id": "policies",
      "status": "in_progress",
      "done": ["home", "auto", "boat"],
      "pending": ["travel"],
      "findings": "state/policies.json"
    },
    {
      "id": "reports",
      "status": "not_started"
    }
  ]
}`,
            en: `{
  "task": "Look for double rounding",
  "agents": [
    {
      "id": "billing",
      "status": "done",
      "findings": "state/billing.json"
    },
    {
      "id": "policies",
      "status": "in_progress",
      "done": ["home", "auto", "boat"],
      "pending": ["travel"],
      "findings": "state/policies.json"
    },
    {
      "id": "reports",
      "status": "not_started"
    }
  ]
}`,
          },
          highlight: [6, 11, 12, 13, 18],
        },
        {
          kind: 'text',
          body: {
            es: 'Dos días después hubo otro corte. El coordinador cargó el manifiesto y no repitió `billing`. Al subagente de `policies` le escribió en el encargo los tres módulos listos, lo que se encontró en ellos y el que faltaba. Sin ese paso, el subagente nuevo no sabría qué está hecho, porque trabaja con lo que dice su encargo.[^ccar-f-guide]',
            en: 'Two days later there was another outage. The coordinator loaded the manifest and didn’t repeat `billing`. In the brief for the `policies` subagent, it wrote the three finished modules, what was found in them and the one still to do. Without that step, the new subagent wouldn’t know what is done, because it works from what its brief says.[^ccar-f-guide]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El manifiesto lo diseña usted, con los campos que su sistema necesite. El estado se guarda durante el trabajo: si cada agente lo escribiera al final, un corte a medio camino no dejaría nada que cargar. Anthropic aconseja un formato con estructura, como JSON, para el estado de las tareas, texto libre para las notas de avance y git como registro y punto de retorno.[^api-prompting-best-practices]',
            en: 'You design the manifest yourself, with the fields your system needs. State is saved while the work goes on: if each agent wrote it at the end, a crash halfway through would leave nothing to load. Anthropic recommends a structured format such as JSON for the state of the tasks, free text for progress notes, and git as a log and a point to return to.[^api-prompting-best-practices]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Quedaban cinco módulos, y se revisaron esa noche. El error apareció también en `travel`. Cuando Octavio preguntó qué lo causaba, Claude abrió las notas y respondió con la clase, el archivo y la línea.',
            en: 'Five modules were left, and they were checked that night. The mistake turned up in `travel` too. When Octavio asked what caused it, Claude opened the notes and answered with the class, the file and the line.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'De lo que se ve a lo que conviene hacer',
            en: 'From what you see to what to do',
          },
          columns: [
            { es: 'Qué se ve', en: 'What you see' },
            { es: 'Por qué pasa', en: 'Why it happens' },
            { es: 'Qué hacer', en: 'What to do' },
          ],
          rows: [
            [
              {
                es: 'Claude habla de «lo típico» y ya no nombra clases',
                en: 'Claude talks about what is “typical” and no longer names classes',
              },
              {
                es: 'Demasiado texto en la ventana, o un resumen que perdió el detalle',
                en: 'Too much text in the window, or a summary that lost the detail',
              },
              {
                es: 'Un archivo de notas que se consulta antes de responder',
                en: 'A notes file that is checked before answering',
              },
            ],
            [
              {
                es: 'Una búsqueda deja cientos de líneas en la conversación',
                en: 'A search leaves hundreds of lines in the conversation',
              },
              {
                es: 'Todo el resultado entra en la ventana principal',
                en: 'The whole result goes into the main window',
              },
              {
                es: 'Un subagente con una pregunta concreta y un informe corto',
                en: 'A subagent with a specific question and a short report',
              },
            ],
            [
              {
                es: 'Los subagentes nuevos buscan lo que ya se sabía',
                en: 'New subagents look for what was already known',
              },
              {
                es: 'No ven la conversación',
                en: 'They don’t see the conversation',
              },
              {
                es: 'El resumen de la fase anterior, en cada encargo',
                en: 'The summary of the last phase, in each brief',
              },
            ],
            [
              {
                es: 'Claude Code compacta a mitad de un cambio',
                en: 'Claude Code compacts in the middle of a change',
              },
              {
                es: 'La exploración entera sigue en la ventana',
                en: 'The whole exploration is still in the window',
              },
              {
                es: '`/compact` al terminar la exploración, con las notas al día',
                en: '`/compact` when the exploration ends, with the notes up to date',
              },
            ],
            [
              {
                es: 'Después de un corte, todo empieza de cero',
                en: 'After a crash, everything starts from scratch',
              },
              {
                es: 'Nadie guardó el avance de cada agente',
                en: 'Nobody saved each agent’s progress',
              },
              {
                es: 'Estado por agente, y un manifiesto que el coordinador carga',
                en: 'State per agent, and a manifest the coordinator loads',
              },
            ],
          ],
        },
      ],
    },
  ],
  takeaways: [
    {
      es: 'Si las respuestas se contradicen y Claude habla de «lo típico» donde antes daba nombres de clases, el contexto se degradó.',
      en: 'If answers contradict each other and Claude talks about what is “typical” where it used to give class names, the context has degraded.',
    },
    {
      es: 'Claude anota cada hallazgo confirmado en un archivo y lo consulta antes de responder. Así el dato sobrevive a un resumen y a una sesión nueva.',
      en: 'Claude writes each confirmed finding in a file and checks that file before answering. That way the fact survives a summary and a new session.',
    },
    {
      es: 'Una búsqueda que deja mucho texto va a un subagente, con una pregunta concreta. A la conversación principal vuelve la respuesta.',
      en: 'A search that produces a lot of text goes to a subagent, with a specific question. The answer comes back to the main conversation.',
    },
    {
      es: 'Antes de lanzar los subagentes de la fase siguiente, los hallazgos se resumen y el resumen va en cada encargo.',
      en: 'Before launching the subagents of the next phase, the findings are summarized and the summary goes in each brief.',
    },
    {
      es: '`/compact` conviene al terminar una fase, con las notas al día. `/clear` sirve para cambiar de tarea.',
      en: 'Run `/compact` at the end of a phase, with the notes up to date. `/clear` is for switching tasks.',
    },
    {
      es: 'Cada agente guarda su estado mientras trabaja. Después de un corte, el coordinador carga el manifiesto y pone ese estado en los encargos.',
      en: 'Each agent saves its state as it works. After a crash, the coordinator loads the manifest and puts that state in the briefs.',
    },
  ],
  terms: [
    {
      id: 'context-window',
      term: { es: 'ventana de contexto', en: 'context window' },
      definition: {
        es: 'Todo lo que Claude tiene a la vista al responder: instrucciones, conversación, archivos leídos y resultados de búsquedas. Tiene un tamaño máximo.',
        en: 'Everything Claude has in view when it answers: instructions, conversation, files it has read and search results. It has a maximum size.',
      },
    },
    {
      id: 'context-degradation',
      term: { es: 'degradación del contexto', en: 'context degradation' },
      definition: {
        es: 'Pérdida de detalle en una sesión larga. Claude da respuestas que no coinciden y generalidades en lugar de lo que encontró.',
        en: 'Loss of detail in a long session. Claude gives answers that don’t agree, and generalities instead of what it found.',
      },
    },
    {
      id: 'compaction',
      term: { es: 'compactación', en: 'compaction' },
      definition: {
        es: 'Reemplazar la conversación por un resumen para liberar espacio. Claude Code lo hace solo cerca del límite, o cuando alguien escribe /compact.',
        en: 'Replacing the conversation with a summary to free up space. Claude Code does it on its own near the limit, or when someone types /compact.',
      },
    },
    {
      id: 'scratchpad',
      term: { es: 'archivo de notas', en: 'scratchpad file' },
      definition: {
        es: 'Archivo en el disco donde un agente escribe sus hallazgos y los vuelve a leer más tarde.',
        en: 'A file on disk where an agent writes its findings and reads them again later.',
      },
    },
    {
      id: 'subagent',
      term: { es: 'subagente', en: 'subagent' },
      definition: {
        es: 'Agente que otro agente lanza para una tarea concreta. Trabaja en su propia ventana y devuelve un informe.',
        en: 'An agent that another agent launches for a specific task. It works in its own window and returns a report.',
      },
    },
    {
      id: 'coordinator',
      term: { es: 'coordinador', en: 'coordinator' },
      definition: {
        es: 'Agente que reparte el trabajo entre subagentes y reúne lo que devuelven.',
        en: 'An agent that divides the work among subagents and brings together what they return.',
      },
    },
    {
      id: 'manifest',
      term: { es: 'manifiesto', en: 'manifest' },
      definition: {
        es: 'Archivo que reúne el estado de cada agente: qué terminó, qué le falta y dónde están sus hallazgos. El coordinador lo carga al retomar el trabajo.',
        en: 'A file that brings together the state of each agent: what it finished, what it has left and where its findings are. The coordinator loads it when work resumes.',
      },
    },
  ],
  practice: [
    {
      id: 'practice-which-episode',
      type: 'single',
      objective: 'spot-degradation',
      prompt: {
        es: 'Una empresa que alquila grúas usa Claude Code en una misma sesión durante todo el día, para entender el programa que calcula los presupuestos. ¿Cuál de estos episodios indica que el contexto se degradó?',
        en: 'A company that rents out cranes uses Claude Code in one session all day, to understand the program that works out its quotes. Which of these episodes shows that the context has degraded?',
      },
      hint: {
        es: 'Busque un dato que Claude dio con exactitud y que ahora da con menos detalle.',
        en: 'Look for a fact Claude once gave exactly and now gives in less detail.',
      },
      options: [
        {
          id: 'class-became-module',
          text: {
            es: 'En la mañana citó la clase `WindSurcharge`, y ahora dice que «suele haber un módulo de recargos».',
            en: 'In the morning it named the `WindSurcharge` class, and now it says “there’s usually a surcharge module”.',
          },
          correct: true,
          why: {
            es: 'Cambió un hallazgo concreto por una generalidad. La guía describe esa señal: Claude habla de lo típico en lugar de las clases que ya encontró.[^ccar-f-guide]',
            en: 'It swapped a specific finding for a generality. The guide describes that sign: Claude talks about what is typical instead of the classes it already found.[^ccar-f-guide]',
          },
        },
        {
          id: 'asked-permission',
          text: {
            es: 'Pidió permiso para ejecutar las pruebas, aunque una hora antes ya lo había pedido en otra carpeta.',
            en: 'It asked for permission to run the tests, although it had asked in another folder an hour earlier.',
          },
          correct: false,
          why: {
            es: 'Eso depende de los permisos configurados. Claude Code puede preguntar antes de una acción con la ventana llena o casi vacía.',
            en: 'That depends on the permissions that are set. Claude Code can ask before an action whether the window is full or almost empty.',
          },
        },
        {
          id: 'moved-file',
          text: {
            es: 'No encontró `rates.csv` en la ruta de antes, porque un compañero lo había movido a otra carpeta.',
            en: 'It couldn’t find `rates.csv` at the earlier path, because a coworker had moved it to another folder.',
          },
          correct: false,
          why: {
            es: 'Claude recordaba bien la ruta, y lo que cambió fue el archivo. Hay que decirle dónde está ahora.',
            en: 'Claude remembered the path correctly, and what changed was the file. It has to be told where the file is now.',
          },
        },
        {
          id: 'slow-answer',
          text: {
            es: 'Tardó varios minutos en responder, porque tuvo que leer los registros de un año de presupuestos.',
            en: 'It took several minutes to answer, because it had to read the records of a year of quotes.',
          },
          correct: false,
          why: {
            es: 'Leer mucho lleva tiempo, y la demora no dice nada de la precisión. Si esas lecturas degradan el contexto más tarde, se verá en las respuestas.',
            en: 'Reading a lot takes time, and the delay says nothing about accuracy. If all that text degrades the context later, the answers will show it.',
          },
        },
      ],
    },
    {
      id: 'practice-which-job',
      type: 'single',
      objective: 'delegate-searches',
      prompt: {
        es: 'Un sello discográfico quiere cambiar cómo su programa calcula las regalías de los músicos. Claude tiene cuatro trabajos por delante en la sesión. ¿Cuál conviene dar a un subagente?',
        en: 'A record label wants to change how its program works out musicians’ royalties. Claude has four jobs ahead of it in the session. Which one is best given to a subagent?',
      },
      hint: {
        es: 'Compare cuánto texto hay que leer con cuánto hay que devolver.',
        en: 'Compare how much text has to be read with how much has to come back.',
      },
      options: [
        {
          id: 'list-of-files',
          text: {
            es: 'Buscar entre 900 archivos los que leen la tabla de contratos y devolver la lista',
            en: 'Search 900 files for the ones that read the contracts table, and return the list',
          },
          correct: true,
          why: {
            es: 'Hay que leer mucho y devolver poco. Las lecturas quedan en la ventana del subagente, y a la principal llega la lista.',
            en: 'There is a lot to read and little to return. The reading stays in the subagent’s window, and the list reaches the main one.',
          },
        },
        {
          id: 'choose-design',
          text: {
            es: 'Elegir entre dos diseños del cálculo, según todo lo conversado con la gerente durante la sesión',
            en: 'Choose between two designs for the calculation, based on everything discussed with the manager',
          },
          correct: false,
          why: {
            es: 'La decisión depende de una conversación que el subagente no ve.[^cc-sub-agents] Habría que contársela entera en el encargo.',
            en: 'The decision depends on a conversation the subagent doesn’t see.[^cc-sub-agents] The brief would have to retell all of it.',
          },
        },
        {
          id: 'small-fix',
          text: {
            es: 'Corregir una condición en la función que Claude acaba de leer y explicar en la sesión',
            en: 'Fix one condition in the function Claude has just read and explained in the session',
          },
          correct: false,
          why: {
            es: 'El archivo ya está en la conversación y el cambio es pequeño. Un subagente tendría que leerlo otra vez para empezar.',
            en: 'The file is already in the conversation and the change is small. A subagent would have to read it again to get started.',
          },
        },
        {
          id: 'talk-it-through',
          text: {
            es: 'Acordar con la gerente, pregunta a pregunta, qué parte le toca a cada músico invitado',
            en: 'Agree with the manager, question by question, what share each guest musician should get',
          },
          correct: false,
          why: {
            es: 'Es un diálogo con muchas idas y vueltas. La documentación aconseja la conversación principal para ese tipo de trabajo.[^cc-sub-agents]',
            en: 'It’s a dialogue with a lot of back-and-forth. The documentation advises the main conversation for that kind of work.[^cc-sub-agents]',
          },
        },
      ],
    },
    {
      id: 'practice-useful-note',
      type: 'single',
      objective: 'keep-findings',
      prompt: {
        es: 'En una autopista de peaje, Claude acaba de descubrir por qué algunas tarifas nocturnas se cobran dos veces. Quedan horas de exploración. ¿Qué anotación le servirá más al final del día?',
        en: 'At a toll highway, Claude has just found out why some night rates are charged twice. There are hours of exploring left. Which note will help it most at the end of the day?',
      },
      hint: {
        es: 'Imagine que quien lee la nota no recuerda nada de lo anterior.',
        en: 'Imagine that whoever reads the note remembers nothing of what came before.',
      },
      options: [
        {
          id: 'exact-finding',
          text: {
            es: '`NightRate` suma el recargo en la línea 52, y `DailyClose` lo suma otra vez en la 17',
            en: '`NightRate` adds the surcharge on line 52, and `DailyClose` adds it again on line 17',
          },
          correct: true,
          why: {
            es: 'Dice qué clases son, en qué líneas y qué hacen. Con eso Claude puede seguir sin repetir la búsqueda.',
            en: 'It says which classes, on which lines, and what they do. With that, Claude can go on without repeating the search.',
          },
        },
        {
          id: 'problem-identified',
          text: {
            es: 'Las tarifas nocturnas tienen un error de cálculo que ya fue identificado en el código',
            en: 'The night rates have a calculation error that has already been identified in the code',
          },
          correct: false,
          why: {
            es: 'Cuenta que hubo un hallazgo y no dice cuál. Para corregir el error habría que encontrarlo de nuevo.',
            en: 'It reports that something was found and doesn’t say what. To fix the error, someone would have to find it again.',
          },
        },
        {
          id: 'whole-code',
          text: {
            es: 'El código completo de `NightRate` y de `DailyClose`, copiado para no tener que abrirlo otra vez',
            en: 'The complete code of `NightRate` and `DailyClose`, copied so that there’s no need to open it again',
          },
          correct: false,
          why: {
            es: 'El hallazgo quedaría enterrado entre cientos de líneas, y leer las notas volvería a llenar la ventana. El código se abre con la ruta.',
            en: 'The finding would be buried among hundreds of lines, and reading the notes would fill the window again. The code can be opened from its path.',
          },
        },
        {
          id: 'files-read',
          text: {
            es: 'La lista de los 41 archivos leídos hasta ahora, en el orden en que Claude los abrió',
            en: 'The list of the 41 files read so far, in the order in which Claude opened them',
          },
          correct: false,
          why: {
            es: 'Registra el camino y deja fuera el resultado. Para saber qué se encontró habría que leer otra vez los 41.',
            en: 'It records the route and leaves out the result. To know what was found, all 41 would have to be read again.',
          },
        },
      ],
    },
    {
      id: 'practice-before-compacting',
      type: 'single',
      objective: 'keep-findings',
      prompt: {
        es: 'En una empresa de vigilancia, Claude terminó de explorar el programa de turnos. La conversación está llena de archivos leídos, los hallazgos están repartidos en ella y ahora empieza el cambio. ¿Qué conviene hacer?',
        en: 'At a security guard company, Claude has finished exploring the shift scheduling program. The conversation is full of files it has read, the findings are scattered through it, and now the change begins. What is the best move?',
      },
      hint: {
        es: 'Piense qué puede perder un resumen y en qué momento todavía se puede salvar.',
        en: 'Think about what a summary can lose, and when it can still be saved.',
      },
      options: [
        {
          id: 'notes-then-compact',
          text: {
            es: 'Pedirle que anote los hallazgos en un archivo, y después ejecutar `/compact`',
            en: 'Ask it to write the findings in a file, and then run `/compact`',
          },
          correct: true,
          why: {
            es: 'El resumen puede perder nombres y números, y el archivo los conserva. Con las notas a salvo, `/compact` quita las lecturas que ya no hacen falta.',
            en: 'The summary can lose names and numbers, and the file keeps them. With the notes safe, `/compact` clears out the reading that is no longer needed.',
          },
        },
        {
          id: 'compact-then-notes',
          text: {
            es: 'Ejecutar `/compact`, y después pedirle que anote los hallazgos en un archivo',
            en: 'Run `/compact`, and then ask it to write the findings in a file',
          },
          correct: false,
          why: {
            es: 'Claude anotaría lo que haya quedado en el resumen. Si una clase pasó a ser «un componente», la nota dirá eso.',
            en: 'Claude would write down whatever was left in the summary. If a class turned into “a component”, the note will say that.',
          },
        },
        {
          id: 'clear-and-change',
          text: {
            es: 'Ejecutar `/clear`, y después pedirle el cambio con un mensaje corto',
            en: 'Run `/clear`, and then ask for the change in a short message',
          },
          correct: false,
          why: {
            es: '`/clear` abre una conversación vacía,[^cc-commands] y los hallazgos no están en ningún archivo. Claude tendría que explorar otra vez.',
            en: '`/clear` starts an empty conversation,[^cc-commands] and the findings aren’t in any file. Claude would have to explore again.',
          },
        },
        {
          id: 'wait-for-auto',
          text: {
            es: 'Empezar el cambio, y dejar que Claude Code compacte cuando la ventana se llene',
            en: 'Start the change, and let Claude Code compact when the window fills',
          },
          correct: false,
          why: {
            es: 'El resumen podría llegar a mitad del cambio, con los hallazgos todavía sin anotar. La pausa entre las dos fases es mejor momento.',
            en: 'The summary could come in the middle of the change, with the findings still not written down. The pause between the two phases is a better moment.',
          },
        },
      ],
    },
    {
      id: 'practice-state-at-the-end',
      type: 'single',
      objective: 'recover-work',
      prompt: {
        es: 'Un fabricante de relojes documenta su programa con cuatro subagentes. Cada uno revisa 20 carpetas y guarda su estado cuando termina las 20. La computadora se apagó a mitad del trabajo, y el coordinador no encontró ningún estado que cargar. ¿Qué hay que cambiar primero?',
        en: 'A watchmaker documents its program with four subagents. Each one goes through 20 folders and saves its state when it finishes all 20. The computer shut down halfway through, and the coordinator found no state to load. What should change first?',
      },
      hint: {
        es: 'Fíjese en el momento en que se escribe el archivo.',
        en: 'Look at the moment when the file is written.',
      },
      options: [
        {
          id: 'after-each-folder',
          text: {
            es: 'El momento: que cada subagente guarde su estado después de cada carpeta',
            en: 'The timing: each subagent saves its state after every folder',
          },
          correct: true,
          why: {
            es: 'El estado protege lo que ya estaba escrito cuando llegó el corte. Así se repetiría, como mucho, la carpeta que cada uno tenía abierta.',
            en: 'State protects whatever was already written when the crash came. This way, each subagent would repeat, at most, the folder it had open.',
          },
        },
        {
          id: 'json-format',
          text: {
            es: 'El formato: que los cuatro escriban su estado en JSON, con los mismos campos',
            en: 'The format: all four write their state in JSON, with the same fields',
          },
          correct: false,
          why: {
            es: 'Un formato común ayuda al coordinador a leer el estado. Aquí no había nada que leer, porque se escribe al final.',
            en: 'A shared format helps the coordinator read the state. Here there was nothing to read, because it is written at the end.',
          },
        },
        {
          id: 'more-subagents',
          text: {
            es: 'El reparto: que ocho subagentes revisen diez carpetas cada uno y acaben antes',
            en: 'The split: eight subagents go through ten folders each and finish sooner',
          },
          correct: false,
          why: {
            es: 'El trabajo duraría menos, pero si se cortara antes del final, se perdería otra vez por completo.',
            en: 'The job would be shorter, and a crash before the end would lose all of it again.',
          },
        },
        {
          id: 'shared-folder',
          text: {
            es: 'El lugar: que los cuatro dejen su estado en una carpeta que todos conozcan',
            en: 'The place: all four leave their state in a folder that everyone knows',
          },
          correct: false,
          why: {
            es: 'Una carpeta conocida le dice al coordinador dónde mirar. Esta habría estado vacía, porque ningún subagente terminó sus 20.',
            en: 'A known folder tells the coordinator where to look. This one would have been empty, because no subagent finished its 20.',
          },
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'quiz-two-answers',
      type: 'single',
      objective: 'spot-degradation',
      prompt: {
        es: 'En una empresa que repara escaleras mecánicas, Claude lleva cinco horas en una sesión y ha leído decenas de archivos. A las 10:00 dijo que los avisos de mantenimiento salen de `StepAlerts`. A las 15:00 da dos respuestas distintas a la misma pregunta, y ninguna nombra la clase. Nadie cambió el código. ¿Qué lo explica?',
        en: 'At a company that repairs escalators, Claude has been in one session for five hours and has read dozens of files. At 10:00 a.m. it said that maintenance alerts come from `StepAlerts`. At 3:00 p.m. it gives two different answers to the same question, and neither names the class. Nobody changed the code. What explains it?',
      },
      options: [
        {
          id: 'too-much-text',
          text: {
            es: 'La sesión acumuló mucho texto y Claude ya no recupera el hallazgo con exactitud.',
            en: 'The session has piled up a lot of text, and Claude no longer recalls the finding accurately.',
          },
          correct: true,
          why: {
            es: 'Un modelo recuerda peor los detalles a medida que crece el texto de su ventana.[^eng-context-engineering] Si además hubo un resumen, el nombre de la clase pudo quedar fuera.',
            en: 'A model recalls details less accurately as the text in its window grows.[^eng-context-engineering] If there was a summary as well, the class name may have been left out.',
          },
        },
        {
          id: 'learned-from-files',
          text: {
            es: 'El modelo se entrenó con los archivos leídos y ahora confunde unos con otros.',
            en: 'The model was trained on the files it read and now mixes them up with each other.',
          },
          correct: false,
          why: {
            es: 'Leer un archivo en una sesión no entrena al modelo. El texto entra en su ventana de contexto, y ahí compite con todo lo demás.',
            en: 'Reading a file in a session doesn’t train the model. The text goes into its context window, where it competes with everything else.',
          },
        },
        {
          id: 'class-too-complex',
          text: {
            es: 'La clase `StepAlerts` hace demasiadas cosas, y Claude no consigue describirla bien.',
            en: 'The `StepAlerts` class does too many things, and Claude can’t manage to describe it well.',
          },
          correct: false,
          why: {
            es: 'A las 10:00 la identificó sin problema, y el código es el mismo. Entre una hora y la otra cambió la sesión.',
            en: 'At 10:00 a.m. it identified the class without trouble, and the code is the same. What changed between the two times was the session.',
          },
        },
        {
          id: 'ambiguous-question',
          text: {
            es: 'La pregunta es ambigua y admite varias respuestas correctas sobre los avisos.',
            en: 'The question is ambiguous and allows several correct answers about the alerts.',
          },
          correct: false,
          why: {
            es: 'La misma pregunta tuvo una respuesta precisa en la mañana. Escribirla de otra forma no devolvería el nombre de la clase.',
            en: 'The same question got a precise answer in the morning. Wording it another way wouldn’t bring back the class name.',
          },
        },
      ],
    },
    {
      id: 'quiz-bigger-window',
      type: 'single',
      objective: 'spot-degradation',
      prompt: {
        es: 'En un fabricante de pinturas, las exploraciones largas del código acaban en respuestas vagas. El jefe propone pasar a un modelo con una ventana de contexto mucho más grande, sin cambiar nada más. ¿Qué es lo más probable?',
        en: 'At a paint manufacturer, long explorations of the code end in vague answers. The boss suggests moving to a model with a much bigger context window and changing nothing else. What is most likely?',
      },
      options: [
        {
          id: 'more-noise-fits',
          text: {
            es: 'Cabrán más lecturas, y los hallazgos quedarán rodeados de más texto que ya no hace falta.',
            en: 'More reading will fit, and the findings will sit among more text that is no longer needed.',
          },
          correct: true,
          why: {
            es: 'Más espacio no mejora la precisión con que el modelo recuerda. Anthropic espera ese problema en ventanas de todos los tamaños.[^eng-context-engineering]',
            en: 'More room doesn’t improve how accurately the model recalls. Anthropic expects this problem in windows of all sizes.[^eng-context-engineering]',
          },
        },
        {
          id: 'exact-again',
          text: {
            es: 'Las respuestas volverán a ser exactas, porque Claude tendrá toda la sesión a la vista.',
            en: 'The answers will be exact again, because Claude will have the whole session in view.',
          },
          correct: false,
          why: {
            es: 'Que un dato esté en la ventana no asegura que el modelo lo recupere bien. La exactitud baja a medida que hay más texto.[^eng-context-engineering]',
            en: 'Having a fact in the window doesn’t guarantee that the model recalls it well. Accuracy drops as the text grows.[^eng-context-engineering]',
          },
        },
        {
          id: 'subagents-stop',
          text: {
            es: 'Los subagentes dejarán de servir, porque la sesión principal ya podrá leerlo todo ella misma.',
            en: 'Subagents will stop being useful, because the main session will be able to read everything itself.',
          },
          correct: false,
          why: {
            es: 'Leerlo todo en la sesión principal es lo que causa las respuestas vagas. Los subagentes siguen dejando esas lecturas aparte.',
            en: 'Reading everything in the main session is what causes the vague answers. Subagents still keep that reading apart.',
          },
        },
        {
          id: 'notes-automatic',
          text: {
            es: 'Los hallazgos quedarán guardados para otras sesiones, sin necesidad de un archivo de notas.',
            en: 'The findings will be saved for other sessions, with no need for a notes file.',
          },
          correct: false,
          why: {
            es: 'La ventana pertenece a una sesión, tenga el tamaño que tenga. Para que otra sesión los conozca, los hallazgos tienen que estar en un archivo.',
            en: 'The window belongs to one session, whatever its size. For another session to know the findings, they have to be in a file.',
          },
        },
      ],
    },
    {
      id: 'quiz-two-weeks',
      type: 'single',
      objective: 'keep-findings',
      prompt: {
        es: 'Dos programadoras de un aeropuerto van a explorar el sistema de equipajes durante dos semanas, cada una en sus propias sesiones. El primer día, Claude encontró seis clases importantes. ¿Cómo conviene conservar lo que se va encontrando?',
        en: 'Two programmers at an airport are going to explore the baggage system for two weeks, each in her own sessions. On the first day, Claude found six important classes. What is the best way to keep what they find along the way?',
      },
      options: [
        {
          id: 'shared-notes',
          text: {
            es: 'En un archivo de notas del proyecto, que cada sesión lea al empezar y complete al avanzar',
            en: 'In a notes file in the project, which each session reads at the start and adds to as it goes',
          },
          correct: true,
          why: {
            es: 'El archivo sigue ahí cuando se cierra una sesión, y las dos lo comparten. Cada sesión empieza con lo que ya se sabe.',
            en: 'The file is still there when a session closes, and both programmers share it. Each session starts from what is already known.',
          },
        },
        {
          id: 'one-open-session',
          text: {
            es: 'En una sesión que quede abierta las dos semanas y que las dos programadoras usen por turnos',
            en: 'In a session that stays open for the two weeks and that both programmers use in turns',
          },
          correct: false,
          why: {
            es: 'Acumularía dos semanas de lecturas. Las seis clases del primer día quedarían debajo de todo, o dentro de varios resúmenes.',
            en: 'It would pile up two weeks of reading. The six classes from the first day would end up under all of it, or inside several summaries.',
          },
        },
        {
          id: 'claude-md-log',
          text: {
            es: 'En el `CLAUDE.md` del proyecto, con el detalle de las búsquedas que se hagan cada día',
            en: 'In the project’s `CLAUDE.md`, with the details of the searches that are done each day',
          },
          correct: false,
          why: {
            es: 'Ese archivo se carga en todas las sesiones del proyecto, también en las que no tratan de equipajes.[^cc-memory] El registro ocuparía espacio en cada una.',
            en: 'That file loads in every session of the project, including those that have nothing to do with baggage.[^cc-memory] The log would take up space in each one.',
          },
        },
        {
          id: 'paste-transcript',
          text: {
            es: 'En una copia de cada conversación completa, que se pegue al principio de la sesión siguiente',
            en: 'In a copy of each full conversation, pasted at the beginning of the next session',
          },
          correct: false,
          why: {
            es: 'Las seis clases llegarían rodeadas de todas las lecturas del día. La sesión nueva empezaría con la ventana ya cargada.',
            en: 'The six classes would arrive surrounded by a whole day of reading. The new session would begin with its window already loaded.',
          },
        },
      ],
    },
    {
      id: 'quiz-which-command',
      type: 'single',
      objective: 'keep-findings',
      prompt: {
        es: 'En una fábrica de quesos, Claude leyó 60 archivos para entender el inventario. Las clases que encontró están en las notas, y el plan del cambio está solo en la conversación. La ventana sigue llena con los 60 archivos. ¿Qué conviene hacer antes de empezar el cambio?',
        en: 'At a cheese factory, Claude read 60 files to understand the inventory. The classes it found are in the notes, and the plan for the change is only in the conversation. The window is still full of the 60 files. What is the best move before starting the change?',
      },
      options: [
        {
          id: 'compact-with-focus',
          text: {
            es: 'Ejecutar `/compact`, con la indicación de conservar el plan y las clases que se van a cambiar',
            en: 'Run `/compact`, with an instruction to keep the plan and the classes that are going to change',
          },
          correct: true,
          why: {
            es: 'La tarea es la misma y lo que sobra son las lecturas. `/compact` las resume, y el texto que lo acompaña dice qué debe conservar.[^cc-context-window]',
            en: 'The task is the same, and what is left over is the reading. `/compact` summarizes it, and the text that goes with the command says what to keep.[^cc-context-window]',
          },
        },
        {
          id: 'clear-first',
          text: {
            es: 'Ejecutar `/clear`, y pedir el cambio en una conversación que empiece sin esas lecturas',
            en: 'Run `/clear`, and ask for the change in a conversation that starts without all that reading',
          },
          correct: false,
          why: {
            es: 'La conversación quedaría vacía y el plan acordado no llegaría al cambio. `/clear` conviene entre tareas que no tienen relación.[^cc-context-window]',
            en: 'The conversation would be empty, and the agreed plan wouldn’t reach the change. `/clear` is for moving between tasks that aren’t related.[^cc-context-window]',
          },
        },
        {
          id: 'context-to-free',
          text: {
            es: 'Ejecutar `/context`, y esperar a que el comando libere el espacio que ocupan los archivos',
            en: 'Run `/context`, and wait for the command to free the space that the files are taking up',
          },
          correct: false,
          why: {
            es: '`/context` muestra qué ocupa la ventana y no quita nada.[^cc-commands] Sirve para decidir, y después hace falta otro comando.',
            en: '`/context` shows what is taking up the window and removes nothing.[^cc-commands] It helps you decide, and then another command is needed.',
          },
        },
        {
          id: 'read-again',
          text: {
            es: 'Leer otra vez los 60 archivos, para empezar el cambio con todos los detalles recientes',
            en: 'Read the 60 files again, so that the change starts with all of their details fresh',
          },
          correct: false,
          why: {
            es: 'Sumaría 60 lecturas a una ventana que ya las tiene. Para el cambio bastan las notas y los archivos que se van a tocar.',
            en: 'It would add 60 more files to a window that already has them. The notes and the files to be changed are enough.',
          },
        },
      ],
    },
    {
      id: 'quiz-raw-results',
      type: 'single',
      objective: 'delegate-searches',
      prompt: {
        es: 'En una cadena de autolavados, Claude delega tres búsquedas en tres subagentes. Cada uno devuelve, copiadas enteras, las 400 líneas que encontró. La conversación principal se llena casi como antes de delegar. ¿Qué conviene cambiar?',
        en: 'At a chain of car washes, Claude delegates three searches to three subagents. Each one returns the 400 lines it found, copied in full. The main conversation fills up almost as it did before delegating. What should change?',
      },
      options: [
        {
          id: 'ask-for-short-report',
          text: {
            es: 'El encargo, para que cada uno responda la pregunta en pocas líneas, con archivo y línea',
            en: 'The brief, so that each one answers the question in a few lines, with file and line',
          },
          correct: true,
          why: {
            es: 'El informe de un subagente entra en la ventana principal, y uno largo también la llena.[^cc-sub-agents] El encargo tiene que decir qué devolver y con qué extensión.',
            en: 'A subagent’s report goes into the main window, and a long one fills it too.[^cc-sub-agents] The brief has to say what to return and how long it can be.',
          },
        },
        {
          id: 'six-subagents',
          text: {
            es: 'El número de subagentes, para que seis hagan búsquedas más pequeñas que las de ahora',
            en: 'The number of subagents, so that six of them do smaller searches than the current ones',
          },
          correct: false,
          why: {
            es: 'Las mismas 1,200 líneas llegarían repartidas en seis informes. La ventana principal se llenaría igual.',
            en: 'The same 1,200 lines would arrive split into six reports. The main window would fill up just the same.',
          },
        },
        {
          id: 'bigger-subagent-model',
          text: {
            es: 'El modelo de los subagentes, por uno con una ventana que admita resultados más largos',
            en: 'The subagents’ model, for one with a window that can take longer results',
          },
          correct: false,
          why: {
            es: 'La ventana que se llena es la principal. A los subagentes les sobró espacio para copiar las 400 líneas.',
            en: 'The window that fills up is the main one. The subagents had room to spare when they copied the 400 lines.',
          },
        },
        {
          id: 'no-subagents',
          text: {
            es: 'El reparto, para que Claude haga las tres búsquedas en la conversación principal',
            en: 'The division of work, so that Claude runs the three searches in the main conversation',
          },
          correct: false,
          why: {
            es: 'Entrarían las 1,200 líneas y también los archivos que los subagentes abrieron para encontrarlas.',
            en: 'The 1,200 lines would go in, and so would the files the subagents opened to find them.',
          },
        },
      ],
    },
    {
      id: 'quiz-the-ones-we-found',
      type: 'single',
      objective: 'delegate-searches',
      prompt: {
        es: 'En un negocio de alquiler de trajes, Claude averiguó en la primera fase qué tres clases calculan las multas por retraso. En la segunda lanza un subagente nuevo con este encargo: «Revise las pruebas de las clases que encontramos». El informe trata de otras clases. ¿Cuál es la causa?',
        en: 'At a formal wear rental business, Claude worked out in the first phase which three classes calculate late fees. In the second, it launches a new subagent with this brief: “Check the tests for the classes we found.” The report is about other classes. What is the cause?',
      },
      options: [
        {
          id: 'findings-not-in-brief',
          text: {
            es: 'El encargo menciona un hallazgo que el subagente no puede ver y no da los nombres.',
            en: 'The brief mentions a finding the subagent can’t see, and it doesn’t give the names.',
          },
          correct: true,
          why: {
            es: 'Un subagente nuevo no ve la conversación, así que «las que encontramos» no le dice nada.[^cc-sub-agents] El resumen de la primera fase, con las tres clases, va en el encargo.',
            en: 'A new subagent doesn’t see the conversation, so “the ones we found” tells it nothing.[^cc-sub-agents] The summary of the first phase, with the three classes, goes in the brief.',
          },
        },
        {
          id: 'subagent-forgot',
          text: {
            es: 'El subagente olvidó los nombres cuando su ventana se llenó con el texto de las pruebas.',
            en: 'The subagent forgot the names when its window filled up with the text of the tests.',
          },
          correct: false,
          why: {
            es: 'Para olvidarlos tendría que haberlos recibido. Nadie le escribió qué tres clases eran.',
            en: 'To forget them, it would have had to receive them. Nobody wrote down for it which three classes they were.',
          },
        },
        {
          id: 'launched-too-early',
          text: {
            es: 'Claude lanzó el subagente antes de ejecutar `/compact` para resumir la primera fase.',
            en: 'Claude launched the subagent before running `/compact` to summarize the first phase.',
          },
          correct: false,
          why: {
            es: 'Ese resumen se queda en la conversación principal, que el subagente no ve. Compactar antes no le habría dado los nombres.',
            en: 'That summary stays in the main conversation, which the subagent doesn’t see. Compacting first wouldn’t have given it the names.',
          },
        },
        {
          id: 'one-for-three',
          text: {
            es: 'Un subagente no puede revisar tres clases, y hacía falta lanzar uno para cada una.',
            en: 'One subagent can’t check three classes, and it took one subagent for each of them.',
          },
          correct: false,
          why: {
            es: 'Uno puede revisar las tres si sabe cuáles son. Tres subagentes con el mismo encargo tampoco lo sabrían.',
            en: 'One can check all three if it knows which they are. Three subagents with the same brief wouldn’t know either.',
          },
        },
      ],
    },
    {
      id: 'quiz-manifest-loaded',
      type: 'single',
      objective: 'recover-work',
      prompt: {
        es: 'Un estudio de videojuegos revisa su código con cinco subagentes que guardan su estado después de cada archivo. Tras un corte, el coordinador carga el manifiesto completo y lanza cinco subagentes nuevos con el encargo original. Todos empiezan por el primer archivo. ¿Qué falta en el diseño?',
        en: 'A video game studio reviews its code with five subagents that save their state after each file. After a crash, the coordinator loads the complete manifest and launches five new subagents with the original brief. They all start from the first file. What is missing from the design?',
      },
      options: [
        {
          id: 'state-into-briefs',
          text: {
            es: 'Escribir en cada encargo lo que ya se terminó, lo que se encontró y lo que falta',
            en: 'Writing in each brief what is already done, what was found and what is left',
          },
          correct: true,
          why: {
            es: 'El estado llegó al coordinador y se quedó ahí. La guía pide ponerlo en el prompt de cada agente, porque eso es lo que un subagente nuevo recibe.[^ccar-f-guide]',
            en: 'The state reached the coordinator and stayed there. The guide asks for it to go in each agent’s prompt, because that is what a new subagent receives.[^ccar-f-guide]',
          },
        },
        {
          id: 'save-more-often',
          text: {
            es: 'Guardar el estado varias veces por archivo, para que el manifiesto esté más al día',
            en: 'Saving the state several times per file, so that the manifest is more up to date',
          },
          correct: false,
          why: {
            es: 'Un manifiesto más reciente tampoco llegaría a los subagentes. Guardar más a menudo reduce lo que se pierde en un corte, y aquí se guardaba en cada archivo.',
            en: 'A more recent manifest wouldn’t reach the subagents either. Saving more often reduces what a crash loses, and here it was already done after each file.',
          },
        },
        {
          id: 'remove-duplicates',
          text: {
            es: 'Pedir a los cinco que comparen sus resultados al final y quiten lo que se repita',
            en: 'Asking all five to compare their results at the end and remove whatever is repeated',
          },
          correct: false,
          why: {
            es: 'Para entonces ya habrían revisado todo otra vez. El informe quedaría sin duplicados, y el tiempo y los tokens ya se habrían gastado.',
            en: 'By then they would have reviewed everything again. The report would have no duplicates, and the time and the tokens would already be spent.',
          },
        },
        {
          id: 'one-subagent',
          text: {
            es: 'Lanzar un solo subagente al volver, que termine el trabajo de los cinco en orden',
            en: 'Launching a single subagent on return, to finish the work of all five in order',
          },
          correct: false,
          why: {
            es: 'Tampoco sabría por dónde seguir, y tardaría más. El número de subagentes no cambia lo que dice su encargo.',
            en: 'It wouldn’t know where to pick up either, and it would take longer. The number of subagents doesn’t change what the brief says.',
          },
        },
      ],
    },
    {
      id: 'quiz-scattered-state',
      type: 'single',
      objective: 'recover-work',
      prompt: {
        es: 'En una empresa de paquetería, tres subagentes registran su avance a su manera: uno en comentarios del código, otro en un archivo temporal y el tercero en su respuesta final. Después de un corte, el coordinador no logra saber qué falta. ¿Qué diseño lo evita?',
        en: 'At a parcel delivery company, three subagents record their progress in their own ways: one in code comments, another in a temporary file and the third in its final answer. After a crash, the coordinator can’t work out what is left. Which design prevents this?',
      },
      options: [
        {
          id: 'known-place-same-fields',
          text: {
            es: 'Un archivo de estado por agente, en una carpeta fija, y un manifiesto que los reúna',
            en: 'One state file per agent, in a fixed folder, and a manifest that brings them together',
          },
          correct: true,
          why: {
            es: 'El coordinador sabe dónde mirar y qué va a encontrar. Con el manifiesto reconstruye el avance de los tres sin buscar.',
            en: 'The coordinator knows where to look and what it will find. With the manifest, it rebuilds the progress of all three without searching.',
          },
        },
        {
          id: 'search-agent',
          text: {
            es: 'Un cuarto agente que busque los avances por todo el proyecto y le informe al coordinador',
            en: 'A fourth agent that searches the whole project for progress and reports to the coordinator',
          },
          correct: false,
          why: {
            es: 'Tendría que adivinar dónde escribió cada uno, y del tercero no encontraría nada, porque no llegó a dar su respuesta final.',
            en: 'It would have to guess where each one wrote, and it would find nothing from the third, which never got to give its final answer.',
          },
        },
        {
          id: 'fuller-final-answers',
          text: {
            es: 'Una respuesta final más completa de cada uno, con todo lo que revisó y lo que encontró',
            en: 'A fuller final answer from each one, with everything it checked and everything it found',
          },
          correct: false,
          why: {
            es: 'La respuesta final llega cuando el trabajo termina. Si el corte ocurre antes, esa respuesta no existe.',
            en: 'The final answer comes when the work is finished. If the crash happens earlier, that answer doesn’t exist.',
          },
        },
        {
          id: 'assignment-list',
          text: {
            es: 'Una lista del coordinador, con la tarea que le dio a cada uno y la hora a la que lo lanzó',
            en: 'A list kept by the coordinator, with the task it gave each one and the time it launched it',
          },
          correct: false,
          why: {
            es: 'La lista dice qué se encargó, y no qué se terminó. Después del corte, el coordinador seguiría sin saber qué falta.',
            en: 'The list says what was assigned, and not what was finished. After the crash, the coordinator still wouldn’t know what is left.',
          },
        },
      ],
    },
  ],
  flashcards: [
    {
      id: 'card-signs',
      front: {
        es: '¿Qué dos señales da un contexto degradado?',
        en: 'What two signs show that a context has degraded?',
      },
      back: {
        es: 'Respuestas que no coinciden entre sí, y «patrones típicos» en lugar de las clases concretas que ya se encontraron.',
        en: 'Answers that don’t agree with each other, and “typical patterns” instead of the specific classes already found.',
      },
    },
    {
      id: 'card-two-causes',
      front: {
        es: '¿Por qué pierde detalle una sesión larga?',
        en: 'Why does a long session lose detail?',
      },
      back: {
        es: 'El modelo recuerda peor a medida que crece el texto de la ventana, y un resumen puede dejar fuera nombres y números.',
        en: 'The model recalls less accurately as the text in the window grows, and a summary can leave out names and numbers.',
      },
    },
    {
      id: 'card-notes-file',
      front: {
        es: '¿Qué dos instrucciones acompañan a un archivo de notas (scratchpad)?',
        en: 'What two instructions go with a scratchpad file?',
      },
      back: {
        es: 'Anotar cada hallazgo en cuanto se confirma, y consultar el archivo antes de responder.',
        en: 'Write down each finding as soon as it is confirmed, and check the file before answering.',
      },
    },
    {
      id: 'card-delegate',
      front: {
        es: '¿Qué búsqueda conviene dar a un subagente?',
        en: 'Which search is best given to a subagent?',
      },
      back: {
        es: 'La que obliga a leer mucho y devuelve poco, escrita como una pregunta concreta.',
        en: 'One that takes a lot of reading and returns little, written as a specific question.',
      },
    },
    {
      id: 'card-next-phase',
      front: {
        es: '¿Qué se hace antes de lanzar los subagentes de la fase siguiente?',
        en: 'What happens before launching the subagents of the next phase?',
      },
      back: {
        es: 'Se resumen los hallazgos de la fase anterior, y el resumen va en el encargo de cada uno.',
        en: 'The findings of the last phase are summarized, and the summary goes in each one’s brief.',
      },
    },
    {
      id: 'card-compact-clear',
      front: {
        es: '¿En qué se diferencian /compact y /clear?',
        en: 'How do /compact and /clear differ?',
      },
      back: {
        es: '/compact resume la conversación y sigue con la misma tarea. /clear empieza una conversación vacía, para otra tarea.',
        en: '/compact summarizes the conversation and carries on with the same task. /clear starts an empty conversation, for another task.',
      },
    },
    {
      id: 'card-manifest',
      front: {
        es: '¿Qué hace el coordinador con el manifiesto después de un corte?',
        en: 'What does the coordinator do with the manifest after a crash?',
      },
      back: {
        es: 'Lo carga, ve qué terminó cada agente y pone ese estado en el encargo de los que deben seguir.',
        en: 'It loads it, sees what each agent finished, and puts that state in the brief of those that have to carry on.',
      },
    },
  ],
}
