import type { Lesson } from '@/lib/content/schema'

export const PLAN_MODE: Lesson = {
  id: 'plan-mode',
  title: {
    es: 'Cuándo planear antes de cambiar el código',
    en: 'When to plan before changing the code',
  },
  summary: {
    es: 'Acompañe a Leandro mientras cambia la biblioteca de su base de datos, primero mal y después bien. Al terminar sabrá qué cambios piden un plan, cuáles conviene hacer directamente y cómo evitar que una búsqueda larga llene la conversación.',
    en: 'Follow Leandro as he replaces his database library, first the wrong way and then the right one. By the end you’ll know which changes call for a plan, which ones to make directly, and how to keep a long search from filling up the conversation.',
  },
  minutes: 30,
  reviewed: '2026-12-16',
  objectives: [
    {
      id: 'choose-plan-mode',
      text: {
        es: 'Reconocer las señales de que un cambio pide el modo plan, aunque toque un solo archivo.',
        en: 'Recognize the signs that a change calls for plan mode, even when it touches a single file.',
      },
      tasks: ['3.4'],
      sections: ['started-too-soon', 'signs-for-a-plan'],
    },
    {
      id: 'choose-direct-execution',
      text: {
        es: 'Elegir la ejecución directa para un cambio pequeño cuyo lugar y resultado ya se conocen.',
        en: 'Choose direct execution for a small change whose place and result are already known.',
      },
      tasks: ['3.4'],
      sections: ['signs-for-a-plan'],
    },
    {
      id: 'isolate-the-search',
      text: {
        es: 'Usar el subagente Explore para que una búsqueda extensa no ocupe la conversación principal.',
        en: 'Use the Explore subagent so that an extensive search doesn’t take over the main conversation.',
      },
      tasks: ['3.4'],
      sections: ['explore-returns-a-summary'],
    },
    {
      id: 'combine-plan-and-execution',
      text: {
        es: 'Combinar el modo plan para investigar y decidir con la ejecución directa para aplicar lo decidido.',
        en: 'Combine plan mode for investigating and deciding with direct execution for applying the decision.',
      },
      tasks: ['3.4'],
      sections: ['review-the-plan', 'plan-then-execute'],
    },
  ],
  sections: [
    {
      id: 'started-too-soon',
      title: {
        es: 'El problema apareció 28 archivos después',
        en: 'The problem showed up 28 files later',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Leandro mantiene una aplicación de recetas. La biblioteca que la conecta con la base de datos ya no recibe correcciones, y hay que cambiarla por otra. Leandro abre Claude Code, el programa de Anthropic que lee y edita los archivos de un proyecto, y escribe: «Reemplace la biblioteca vieja por la nueva». Claude empieza a editar de inmediato.',
            en: 'Leandro maintains a recipe app. The library that connects it to the database no longer gets fixes, so it has to be replaced. He opens Claude Code, Anthropic’s program that reads and edits the files in a project, and types: “Replace the old library with the new one.” Claude starts editing right away.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Una hora después hay 28 archivos listos. El siguiente guarda una receta con sus ingredientes y sus fotos, y tienen que quedar guardadas las tres cosas o ninguna. Con la biblioteca nueva, eso obliga a varios archivos a compartir la misma conexión a la base de datos, y los 28 ya cambiados abren cada uno la suya. Faltan otros 23, la aplicación no arranca y Leandro lo deshace todo.',
            en: 'An hour later, 28 files are done. The next one saves a recipe with its ingredients and its photos, and either all three get saved or none of them do. With the new library, that forces several files to share the same database connection, and each of the 28 finished files opens its own. Another 23 are still waiting, the app won’t start, and Leandro undoes it all.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'En el laboratorio va a encontrar tres maneras de empezar:',
            en: 'You’ll meet three ways to start in the lab:',
          },
        },
        {
          kind: 'list',
          ordered: false,
          items: [
            {
              es: '[[direct-execution|Ejecución directa]] (direct execution), o hacerlo directamente. Claude edita desde el primer mensaje, como en la historia.',
              en: '[[direct-execution|Direct execution]] (ejecución directa). Claude edits from the first message, as in the story.',
            },
            {
              es: '[[plan-mode|Modo plan]] (plan mode). Claude lee el código, ejecuta comandos para explorarlo y escribe un plan. Por lo general no edita archivos hasta que usted lo aprueba.[^cc-permission-modes]',
              en: '[[plan-mode|Plan mode]] (modo plan). Claude reads the code, runs commands to explore it and writes a plan. It usually doesn’t edit files until you approve.[^cc-permission-modes]',
            },
            {
              es: '[[explore|Explore]]. Es un [[subagent|subagente]] (subagent): un ayudante que trabaja en una conversación aparte. Busca en el código sin cambiarlo y devuelve un resumen.[^cc-sub-agents]',
              en: '[[explore|Explore]]. It is a [[subagent|subagent]] (subagente): a helper that works in a separate conversation. It searches the code without changing it and returns a summary.[^cc-sub-agents]',
            },
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Las seis tareas del laboratorio son de la misma aplicación. Léalas antes de responder y anote cuáles planearía. Tres de ellas caben en un solo archivo. Busque cuál de esas tres pide un plan de todos modos, y por qué.',
            en: 'The six tasks in the lab all come from the same app. Read them before you answer, and write down which ones you would plan. Three of them fit in a single file. Find which of those three calls for a plan anyway, and why.',
          },
        },
        {
          kind: 'lab',
          lab: {
            id: 'decision-path',
            questions: [
              {
                id: 'kind',
                text: {
                  es: '¿Qué hace falta al terminar: una respuesta sobre el código o un cambio en el código?',
                  en: 'What do you need at the end: an answer about the code, or a change to the code?',
                },
                answers: [
                  {
                    id: 'answer',
                    label: { es: 'Una respuesta', en: 'An answer' },
                    to: 'ask-explore',
                  },
                  {
                    id: 'change',
                    label: { es: 'Un cambio', en: 'A change' },
                    to: 'small',
                  },
                ],
              },
              {
                id: 'small',
                text: {
                  es: '¿Es un cambio pequeño, con un solo camino razonable, y se sabe dónde va?',
                  en: 'Is it a small change, with one reasonable way to make it, in a known place?',
                },
                answers: [
                  {
                    id: 'yes',
                    label: { es: 'Sí', en: 'Yes' },
                    to: 'direct',
                  },
                  {
                    id: 'no',
                    label: { es: 'No', en: 'No' },
                    to: 'approved',
                  },
                ],
              },
              {
                id: 'approved',
                text: {
                  es: '¿Ya hay un plan aprobado para este cambio?',
                  en: 'Is there already an approved plan for this change?',
                },
                answers: [
                  {
                    id: 'yes',
                    label: { es: 'Sí', en: 'Yes' },
                    to: 'follow-plan',
                  },
                  {
                    id: 'no',
                    label: { es: 'No', en: 'No' },
                    to: 'reading',
                  },
                ],
              },
              {
                id: 'reading',
                text: {
                  es: 'Para decidir, ¿hay que buscar en muchos archivos?',
                  en: 'To decide, do you have to search through many files?',
                },
                answers: [
                  {
                    id: 'no',
                    label: { es: 'No', en: 'No' },
                    to: 'plan',
                  },
                  {
                    id: 'yes',
                    label: { es: 'Sí', en: 'Yes' },
                    to: 'plan-explore',
                  },
                ],
              },
            ],
            ends: [
              {
                id: 'ask-explore',
                label: { es: 'Preguntar con Explore', en: 'Ask with Explore' },
                note: {
                  es: 'El subagente busca en una conversación aparte y devuelve un resumen. Ningún archivo cambia.',
                  en: 'The subagent searches in a separate conversation and returns a summary. No file changes.',
                },
              },
              {
                id: 'direct',
                label: { es: 'Hacerlo directamente', en: 'Direct execution' },
                note: {
                  es: 'Describa el cambio con precisión, pegue el error si lo hay y pida una prueba.',
                  en: 'Describe the change precisely, paste the error if there is one, and ask for a test.',
                },
              },
              {
                id: 'follow-plan',
                label: {
                  es: 'Ejecutar el plan aprobado',
                  en: 'Carry out the approved plan',
                },
                note: {
                  es: 'El diseño ya está decidido. Claude edita por grupos y corre las pruebas después de cada uno.',
                  en: 'The design is already decided. Claude edits in groups and runs the tests after each one.',
                },
              },
              {
                id: 'plan',
                label: { es: 'Modo plan', en: 'Plan mode' },
                note: {
                  es: 'Claude lee lo necesario y compara los caminos. Usted elige antes de la primera edición.',
                  en: 'Claude reads what it needs and compares the options. You choose before the first edit.',
                },
              },
              {
                id: 'plan-explore',
                label: {
                  es: 'Modo plan, con Explore para buscar',
                  en: 'Plan mode, with Explore for the search',
                },
                note: {
                  es: 'Explore hace el inventario, y la conversación principal recibe un resumen con el que escribir el plan.',
                  en: 'Explore takes the inventory, and the main conversation gets a summary to write the plan from.',
                },
              },
            ],
            cases: [
              {
                id: 'zero-servings',
                text: {
                  es: 'Una receta para cero porciones rompe la pantalla. El error señala la función que divide los ingredientes',
                  en: 'A recipe for zero servings crashes the screen. The error points to the function that divides the ingredients',
                },
                path: [
                  {
                    question: 'kind',
                    answer: 'change',
                    why: {
                      es: 'Hay que corregir una función.',
                      en: 'A function has to be fixed.',
                    },
                  },
                  {
                    question: 'small',
                    answer: 'yes',
                    why: {
                      es: 'El error da el lugar y la causa, y basta con tratar el caso del cero.',
                      en: 'The error gives the place and the cause, and handling the zero is all it takes.',
                    },
                  },
                ],
              },
              {
                id: 'library',
                text: {
                  es: 'Cambiar la biblioteca de la base de datos. La usan 52 archivos y nadie sabe cuáles comparten la conexión',
                  en: 'Replace the database library. 52 files use it, and nobody knows which ones share the connection',
                },
                path: [
                  {
                    question: 'kind',
                    answer: 'change',
                    why: {
                      es: 'La aplicación tiene que quedar con otra biblioteca.',
                      en: 'The app has to end up with another library.',
                    },
                  },
                  {
                    question: 'small',
                    answer: 'no',
                    why: {
                      es: 'Toca 52 archivos, y cómo compartir la conexión está por decidir.',
                      en: 'It touches 52 files, and how to share the connection is still undecided.',
                    },
                  },
                  {
                    question: 'approved',
                    answer: 'no',
                    why: {
                      es: 'Solo hay una solicitud de una línea.',
                      en: 'There is only a one-line request.',
                    },
                  },
                  {
                    question: 'reading',
                    answer: 'yes',
                    why: {
                      es: 'Hay que ver cómo usa la biblioteca cada uno de los 52 archivos.',
                      en: 'Somebody has to see how each of the 52 files uses the library.',
                    },
                  },
                ],
              },
              {
                id: 'photos',
                text: {
                  es: 'Las fotos pesan mucho. Pueden ir comprimidas en la base de datos o a un servicio de archivos aparte. Un solo archivo las maneja',
                  en: 'Photos take up too much room. They can stay in the database, compressed, or move to a separate storage service. One file handles them',
                },
                path: [
                  {
                    question: 'kind',
                    answer: 'change',
                    why: {
                      es: 'Las fotos van a guardarse de otra manera.',
                      en: 'Photos are going to be stored in another way.',
                    },
                  },
                  {
                    question: 'small',
                    answer: 'no',
                    why: {
                      es: 'Cabe en un archivo, pero tiene dos caminos válidos y uno de ellos agrega un servicio que hay que pagar y mantener.',
                      en: 'It fits in one file, but there are two valid ways, and one of them adds a service to pay for and maintain.',
                    },
                  },
                  {
                    question: 'approved',
                    answer: 'no',
                    why: {
                      es: 'Todavía nadie eligió entre los dos caminos.',
                      en: 'Nobody has chosen between the two ways yet.',
                    },
                  },
                  {
                    question: 'reading',
                    answer: 'no',
                    why: {
                      es: 'Todo el código de las fotos está en un archivo.',
                      en: 'All the code for photos is in one file.',
                    },
                  },
                ],
              },
              {
                id: 'ingredients-table',
                text: {
                  es: 'Antes de una reunión, saber qué pantallas leen la tabla de ingredientes. La búsqueda da cientos de líneas',
                  en: 'Before a meeting, find out which screens read the ingredients table. The search gives hundreds of lines',
                },
                path: [
                  {
                    question: 'kind',
                    answer: 'answer',
                    why: {
                      es: 'Para la reunión basta la lista de pantallas, y las líneas sueltas no hacen falta.',
                      en: 'The meeting only needs the list of screens, not the lines behind it.',
                    },
                  },
                ],
              },
              {
                id: 'cooking-time',
                text: {
                  es: 'El formulario acepta un tiempo de cocción negativo. Falta una comprobación en la función que lo guarda',
                  en: 'The form accepts a negative cooking time. A check is missing in the function that saves it',
                },
                path: [
                  {
                    question: 'kind',
                    answer: 'change',
                    why: {
                      es: 'Hay que agregar una comprobación.',
                      en: 'A check has to be added.',
                    },
                  },
                  {
                    question: 'small',
                    answer: 'yes',
                    why: {
                      es: 'Es una condición, en una función conocida, con un resultado claro.',
                      en: 'It is one condition, in a known function, with a clear result.',
                    },
                  },
                ],
              },
              {
                id: 'menus',
                text: {
                  es: 'Separar los menús de las recetas, en 30 archivos. Ayer se aprobó un plan con el orden y las pruebas',
                  en: 'Separate the menus from the recipes, across 30 files. A plan with the order and the tests was approved yesterday',
                },
                path: [
                  {
                    question: 'kind',
                    answer: 'change',
                    why: {
                      es: 'Hay que mover código en 30 archivos.',
                      en: 'Code has to move in 30 files.',
                    },
                  },
                  {
                    question: 'small',
                    answer: 'no',
                    why: {
                      es: 'Son 30 archivos que dependen unos de otros.',
                      en: 'It is 30 files that depend on each other.',
                    },
                  },
                  {
                    question: 'approved',
                    answer: 'yes',
                    why: {
                      es: 'El plan de ayer ya dice el orden y las pruebas.',
                      en: 'Yesterday’s plan already gives the order and the tests.',
                    },
                  },
                ],
              },
            ],
            finding: {
              es: 'Las fotos pasan por un solo archivo y aun así piden un plan: hay dos caminos válidos, con infraestructuras distintas. El número de archivos es una señal, y tener que elegir entre dos diseños es otra.',
              en: 'Photos go through a single file and still call for a plan: there are two valid ways, with different infrastructure. The number of files is one sign, and having to choose between two designs is another.',
            },
          },
        },
      ],
    },
    {
      id: 'signs-for-a-plan',
      title: {
        es: 'Un plan hace falta cuando queda algo por decidir',
        en: 'A plan is needed when something is still undecided',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'La guía del examen reserva el modo plan para las tareas complejas y da cuatro señales: el cambio es grande, admite varios caminos válidos, pide decisiones de arquitectura o modifica muchos archivos.[^ccar-f-guide] En el laboratorio, las fotos pedían una decisión de arquitectura, porque elegir dónde se guardan es elegir qué servicios necesita la aplicación. El cambio de biblioteca tenía dos señales: son 52 archivos y falta decidir cómo compartir la conexión.',
            en: 'The exam guide reserves plan mode for complex tasks and gives four signs: the change is large, there are several valid ways to make it, it calls for architectural decisions, or it modifies many files.[^ccar-f-guide] In the lab, the photos called for an architectural decision, because choosing where to store them is choosing which services the app needs. The library change had two signs: there are 52 files, and how to share the connection is still undecided.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Un cambio pequeño, bien entendido y de alcance claro se hace directamente.[^ccar-f-guide] Antes de escribir el mensaje ya se sabe qué función va a cambiar y cómo comprobar que quedó bien. Para un error, el lugar suele darlo la [[stack-trace|traza]] (stack trace), la lista de llamadas que lleva hasta la línea que falló. Los cinco ejemplos de la tabla son de la guía.[^ccar-f-guide] Un microservicio, el primero, es una parte de la aplicación que funciona como un programa aparte.',
            en: 'Direct execution suits a small, well-understood change with a clear scope.[^ccar-f-guide] Before writing the message, you already know which function will change and how to check that it came out right. For a bug, the place often comes from the [[stack-trace|stack trace]] (traza), the list of calls that leads to the line that failed. The five examples in the table are the guide’s.[^ccar-f-guide] A microservice, in the first one, is a part of the application that runs as a separate program.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Qué señal decide cómo empezar',
            en: 'Which sign decides how to start',
          },
          columns: [
            { es: 'Tarea', en: 'Task' },
            { es: 'Señal', en: 'Sign' },
            { es: 'Cómo empezar', en: 'How to start' },
          ],
          rows: [
            [
              {
                es: 'Reorganizar una aplicación en microservicios',
                en: 'Restructuring an application into microservices',
              },
              {
                es: 'Hay que decidir qué va en cada servicio',
                en: 'What goes in each service has to be decided',
              },
              { es: 'Modo plan', en: 'Plan mode' },
            ],
            [
              {
                es: 'Cambiar una biblioteca que afecta 45 archivos o más',
                en: 'Migrating a library that affects 45 files or more',
              },
              {
                es: 'Es un cambio grande, en muchos archivos',
                en: 'It is a large change, in many files',
              },
              { es: 'Modo plan', en: 'Plan mode' },
            ],
            [
              {
                es: 'Elegir entre dos integraciones con infraestructuras distintas',
                en: 'Choosing between two integrations with different infrastructure',
              },
              {
                es: 'Hay varios caminos válidos',
                en: 'There are several valid ways',
              },
              { es: 'Modo plan', en: 'Plan mode' },
            ],
            [
              {
                es: 'Corregir un error de un solo archivo, con una traza clara',
                en: 'Fixing a bug in a single file, with a clear stack trace',
              },
              {
                es: 'Se conocen el lugar y la causa',
                en: 'The place and the cause are known',
              },
              { es: 'Directamente', en: 'Direct execution' },
            ],
            [
              {
                es: 'Agregar una condición que valida una fecha',
                en: 'Adding a condition that validates a date',
              },
              {
                es: 'Se conocen el lugar y el resultado',
                en: 'The place and the result are known',
              },
              { es: 'Directamente', en: 'Direct execution' },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Planearlo todo también cuesta. Después del susto, Leandro pide un plan hasta para rechazar un tiempo de cocción negativo. Espera, lee media página y la aprueba para que Claude agregue dos líneas. Él ya sabía qué función tocar, y un mensaje preciso habría bastado.',
            en: 'Planning everything has a cost too. After that scare, Leandro asks for a plan even to reject a negative cooking time. He waits, reads half a page and approves it so that Claude can add two lines. He already knew which function to touch, and a precise message would have been enough.',
          },
        },
        {
          kind: 'callout',
          tone: 'exam',
          title: {
            es: '«Empiezo directamente y, si se complica, planeo»',
            en: '“Start directly, and plan if it gets complicated”',
          },
          body: {
            es: 'Esta opción tienta, y la guía la da por mala cuando la tarea ya anuncia la dificultad, con decenas de archivos o decisiones de diseño pendientes. Tampoco acepta un mensaje muy detallado que fija la estructura sin haber explorado el código.[^ccar-f-guide] Busque las señales en la pregunta antes de leer las opciones.',
            en: 'This option is tempting, and the guide counts it as wrong when the task already announces the difficulty, with dozens of files or design decisions still open. It also rejects a very detailed message that fixes the structure before anyone has explored the code.[^ccar-f-guide] Look for the signs in the question before you read the options.',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-stated-difficulty',
            type: 'single',
            objective: 'choose-plan-mode',
            prompt: {
              es: 'Una cadena de gimnasios va a cambiar el servicio con el que sus clientes inician sesión. El cambio afecta 35 archivos y hay dos maneras de guardar las sesiones. Una desarrolladora propone editar ya el archivo más corto y planear si aparece algo difícil. ¿Cuál es la mejor objeción?',
              en: 'A chain of gyms is replacing the service its customers sign in with. The change affects 35 files, and there are two ways to store the sessions. A developer suggests editing the shortest file now and planning if something hard comes up. What is the best objection?',
            },
            options: [
              {
                id: 'already-stated',
                text: {
                  es: 'La dificultad ya se conoce. Hay que elegir cómo guardar las sesiones antes de editar el primer archivo.',
                  en: 'The difficulty is already known. How to store the sessions has to be chosen before the first file is edited.',
                },
                correct: true,
                why: {
                  es: 'Los 35 archivos dependen de esa elección. Si a mitad del trabajo se ve que convenía la otra manera, hay que rehacer los que ya se editaron.',
                  en: 'All 35 files depend on that choice. If the other way turns out to be better halfway through, the files already edited have to be redone.',
                },
              },
              {
                id: 'longest-first',
                text: {
                  es: 'El orden está al revés. Conviene empezar por el archivo más largo, que deja ver antes los problemas de todos los demás.',
                  en: 'The order is backward. It is better to start with the longest file, which brings out the problems of all the others sooner.',
                },
                correct: false,
                why: {
                  es: 'Un archivo largo enseña sus propios problemas, y la elección entre las dos maneras sigue pendiente. Cambiar el orden no reemplaza explorar cómo usan las sesiones los 35.',
                  en: 'A long file shows its own problems, and the choice between the two ways is still open. A different order doesn’t replace exploring how all 35 use the sessions.',
                },
              },
              {
                id: 'write-it-all',
                text: {
                  es: 'Falta detalle. Conviene escribir un mensaje que diga cómo debe quedar cada uno de los 35 archivos, y editar con esa lista.',
                  en: 'It lacks detail. It is better to write a message that says how each of the 35 files should end up, and edit from that list.',
                },
                correct: false,
                why: {
                  es: 'Ese mensaje supone que alguien ya sabe cómo debe quedar cada archivo, y todavía no se ha elegido cómo guardar las sesiones. La lista tendría base después de explorar y decidir.',
                  en: 'That message assumes somebody already knows how each file should end up, and how to store the sessions hasn’t been chosen yet. The list would have a basis after exploring and deciding.',
                },
              },
              {
                id: 'approve-each-edit',
                text: {
                  es: 'Falta control. Conviene aprobar a mano cada edición desde el comienzo, para detener a Claude en cuanto algo salga mal.',
                  en: 'It lacks control. It is better to approve each edit by hand from the start, to stop Claude as soon as something goes wrong.',
                },
                correct: false,
                why: {
                  es: 'Así se revisa un archivo a la vez, y aquí falta una decisión que abarca los 35. Ninguna edición suelta la deja a la vista.',
                  en: 'That reviews one file at a time, and what is missing here is a decision that covers all 35. No single edit brings it into view.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'review-the-plan',
      title: {
        es: 'El plan muestra el problema antes de la primera edición',
        en: 'The plan shows the problem before the first edit',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Leandro vuelve a empezar. La primera línea marcada abre Claude Code en modo plan, y la última es el aviso que confirma el modo. En el mensaje pide tres cosas: qué hay en el código, qué caminos existen y en qué orden conviene ir.',
            en: 'Leandro starts over. The first marked line opens Claude Code in plan mode, and the last one is the notice that confirms the mode. In his message he asks for three things: what is in the code, which ways there are to do it, and what order to go in.',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'La terminal de Leandro, en modo plan',
            en: 'Leandro’s terminal, in plan mode',
          },
          code: {
            es: `$ claude --permission-mode plan

> Queremos cambiar la biblioteca de
  la base de datos. Busque qué
  archivos usan la vieja y cuáles
  escriben en varias tablas a la
  vez. Proponga dos caminos con sus
  riesgos, el orden de los archivos
  y las pruebas que hay que correr.

⏸ plan mode on`,
            en: `$ claude --permission-mode plan

> We want to replace the database
  library. Find which files use the
  old one and which of them write
  to several tables at once. Suggest
  two ways to do it with their
  risks, the order of the files,
  and the tests to run.

⏸ plan mode on`,
          },
          highlight: [1, 11],
        },
        {
          kind: 'text',
          body: {
            es: 'En una sesión ya abierta, pulse `Shift+Tab` hasta ver ese aviso o escriba `/plan` al comienzo de un mensaje. En algunas terminales, `/plan` abre una barra lateral y la sesión sigue en el modo que tenía. Si le pasa, abra la sesión con el comando del ejemplo.[^cc-permission-modes]',
            en: 'In a session that is already open, press `Shift+Tab` until you see that notice, or type `/plan` at the start of a message. In some terminals, `/plan` opens a sidebar and the session stays in the mode it was in. If that happens, start the session with the command in the example.[^cc-permission-modes]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Claude explora y presenta un plan. Las líneas marcadas son lo que la primera vez se descubrió con 28 archivos ya editados.',
            en: 'Claude explores and presents a plan. The marked lines are what came to light the first time with 28 files already edited.',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'Parte del plan que recibe Leandro',
            en: 'Part of the plan Leandro gets',
          },
          code: {
            es: `# Plan: cambiar la biblioteca

## Lo que encontré
- 52 archivos usan la vieja.
- 11 escriben en varias tablas a la
  vez. Con la nueva tienen que
  compartir la conexión.
- Otros 3 son tareas de la noche.

## Caminos
A. Cambiar los 52 uno por uno.
B. Crear db/store.ts, que abre la
   conexión y la comparte, y pasar
   los archivos a usarlo por grupos.

## Propuesta: B
1. db/store.ts, con sus pruebas.
2. Las 3 tareas de la noche.
3. Los 11 de varias tablas.
4. Los otros 38, por carpetas.`,
            en: `# Plan: replace the library

## What I found
- 52 files use the old one.
- 11 write to several tables at once.
  With the new one they have to share
  the connection.
- Another 3 are night jobs.

## Options
A. Change the 52 files one by one.
B. Create db/store.ts, which opens
   the connection and shares it, and
   move the files to it in groups.

## Proposal: B
1. db/store.ts, with its tests.
2. The 3 night jobs.
3. The 11 with several tables.
4. The other 38, folder by folder.`,
          },
          highlight: [5, 6, 7],
        },
        {
          kind: 'text',
          body: {
            es: 'Claude pregunta entonces cómo seguir. Leandro puede aprobar el plan y dejar que Claude edite, aprobarlo y revisar cada edición, o seguir planeando.[^cc-permission-modes] Elige lo último, porque las tareas de la noche publican el menú del día siguiente y las quiere al final. Cambiar el orden le toma una frase, y no hay código que rehacer. Ese ahorro es el motivo que dan la guía y la documentación para planear lo complejo.[^ccar-f-guide][^cc-costs]',
            en: 'Claude then asks how to go on. Leandro can approve the plan and let Claude edit, approve it and review each edit, or keep planning.[^cc-permission-modes] He picks the last one, because the night jobs publish the next day’s menu and he wants them left for the end. Changing the order takes him one sentence, and there is no code to redo. That saving is the reason both the guide and the documentation give for planning complex work.[^ccar-f-guide][^cc-costs]',
          },
        },
        {
          kind: 'callout',
          tone: 'careful',
          title: {
            es: 'El modo plan no congela el proyecto',
            en: 'Plan mode doesn’t freeze the project',
          },
          body: {
            es: 'Para el examen, el modo plan es la manera segura de explorar el código y diseñar un cambio antes de hacerlo.[^ccar-f-guide] En el uso diario, las ediciones de Claude suelen esperar a que usted apruebe. Si Claude ejecuta un comando de terminal mientras planea, ese comando sí puede cambiar archivos.[^cc-permission-modes]',
            en: 'On the exam, plan mode is the safe way to explore the code and design a change before committing to it.[^ccar-f-guide] In daily use, Claude’s edits usually wait for your approval. A shell command it runs while planning, though, can change files.[^cc-permission-modes]',
          },
        },
      ],
    },
    {
      id: 'explore-returns-a-summary',
      title: {
        es: 'Explore lee mucho y devuelve un resumen',
        en: 'Explore reads a lot and returns a summary',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Para llegar a ese plan hubo que buscar en todo el proyecto y abrir decenas de archivos. Cada archivo que Claude lee ocupa lugar en la [[context-window|ventana de contexto]] (context window), el espacio limitado que comparten los mensajes, los archivos y los resultados de los comandos.[^cc-context-window] En una tarea con varias fases, ese espacio tiene que alcanzar para buscar, diseñar y editar.',
            en: 'Getting to that plan meant searching the whole project and opening dozens of files. Each file Claude reads takes up room in the [[context-window|context window]] (ventana de contexto), the limited space shared by messages, files and the results of commands.[^cc-context-window] In a task with several phases, that space has to last through searching, designing and editing.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'De cada archivo, Leandro necesita un dato: si tiene que compartir la conexión. Cuando la búsqueda se hace en la conversación principal, se queda ahí el archivo entero. Explore lee en su propia ventana y devuelve un resumen.[^cc-sub-agents] Es la respuesta de la guía para que el contexto no se agote en una tarea de varias fases.[^ccar-f-guide]',
            en: 'Leandro needs one fact about each file: whether it has to share the connection. When the search runs in the main conversation, the whole file stays there. Explore reads in its own window and returns a summary.[^cc-sub-agents] It is the guide’s answer for keeping the context from running out in a task with several phases.[^ccar-f-guide]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Claude recurre a Explore por su cuenta cuando necesita buscar sin cambiar nada, y usted también puede nombrarlo en el mensaje.[^cc-sub-agents] Así lo pidió Leandro mientras planeaba. Las líneas marcadas dicen qué debe volver, y el resumen de abajo es lo que entra en la conversación principal.',
            en: 'Claude turns to Explore on its own when it needs to search without changing anything, and you can also name it in your message.[^cc-sub-agents] This is how Leandro asked for it while he was planning. The marked lines say what should come back, and the summary below them is what enters the main conversation.',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'El encargo a Explore y el resumen que vuelve',
            en: 'The task for Explore and the summary that comes back',
          },
          code: {
            es: `> Use el subagente Explore para
  buscar los usos de la biblioteca
  vieja. Devuelva los archivos por
  carpeta, cuáles escriben en varias
  tablas a la vez y qué dudas quedan.
  No copie el código.

Resumen de Explore
- 52 archivos: 21 en recipes/,
  17 en menus/ y 14 en reports/.
- 11 escriben en varias tablas a la
  vez, todos en recipes/ y menus/.
- Duda: reports/export.ts arma sus
  consultas como texto. Puede que
  también deba compartir la conexión.`,
            en: `> Use the Explore subagent to find
  where the old library is used.
  Return the files by folder, which
  of them write to several tables at
  once, and any open questions.
  Don't copy the code.

Summary from Explore
- 52 files: 21 in recipes/,
  17 in menus/ and 14 in reports/.
- 11 write to several tables at once,
  all in recipes/ and menus/.
- Open question: reports/export.ts
  builds its queries as text. It may
  need to share the connection too.`,
          },
          highlight: [3, 4, 5],
        },
        {
          kind: 'text',
          body: {
            es: 'Explore no tiene las herramientas con las que Claude edita archivos, así que el cambio se hace después, en la conversación principal. Además empieza sin leer `CLAUDE.md`, el archivo con las instrucciones del proyecto.[^cc-sub-agents] Si la búsqueda depende de una regla escrita ahí, repítala en el encargo.',
            en: 'Explore doesn’t have the tools Claude edits files with, so the change is made afterward, in the main conversation. It also starts without reading `CLAUDE.md`, the file with the project’s instructions.[^cc-sub-agents] If the search depends on a rule written there, repeat it in the task you give it.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Otros tres remedios tientan y dejan la búsqueda mezclada con el resto. El modo plan, sin un subagente, lee en la misma conversación. Una ventana más grande tarda más en llenarse, con los mismos resultados adentro. El comando `/compact` cambia la conversación por un resumen,[^cc-context-window] pero llega cuando la búsqueda ya entró, y puede dejar fuera detalles de lo decidido.',
            en: 'Three other remedies are tempting and leave the search mixed in with everything else. Plan mode, without a subagent, reads in the same conversation. A bigger window takes longer to fill, with the same results inside. The `/compact` command replaces the conversation with a summary,[^cc-context-window] but it comes after the search is already in there, and it can leave out details of what was decided.',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-noisy-search',
            type: 'single',
            objective: 'isolate-the-search',
            prompt: {
              es: 'Una editorial quiere cambiar el formato de fecha de sus programas. En la misma sesión, Claude tiene que encontrar quién usa el formato viejo, diseñar el cambio y hacerlo. La búsqueda va a devolver miles de líneas. ¿Qué diseño deja más espacio para las dos fases que siguen?',
              en: 'A publisher wants to change the date format in its programs. In the same session, Claude has to find what uses the old format, design the change and make it. The search will return thousands of lines. Which design leaves the most room for the two phases that follow?',
            },
            options: [
              {
                id: 'explore-summary',
                text: {
                  es: 'Encargar la búsqueda a Explore, que devuelva los archivos y las dudas, y diseñar con ese resumen.',
                  en: 'Give the search to Explore, have it return the files and the open questions, and design from that summary.',
                },
                correct: true,
                why: {
                  es: 'Las miles de líneas se quedan en la ventana del subagente. La conversación principal recibe lo que hace falta para decidir y conserva el espacio para editar.',
                  en: 'The thousands of lines stay in the subagent’s window. The main conversation gets what it needs to decide and keeps its room for editing.',
                },
              },
              {
                id: 'plan-mode-alone',
                text: {
                  es: 'Hacer la búsqueda en modo plan, en la conversación principal, porque ahí Claude todavía no edita archivos.',
                  en: 'Run the search in plan mode, in the main conversation, because Claude isn’t editing files there yet.',
                },
                correct: false,
                why: {
                  es: 'El modo plan retiene las ediciones, y lo que Claude lee entra igual en la conversación. Conviene usarlo aquí para diseñar, con la búsqueda a cargo de Explore.',
                  en: 'Plan mode holds back edits, and what Claude reads still enters the conversation. It is a good choice here for designing, with the search handed to Explore.',
                },
              },
              {
                id: 'compact-later',
                text: {
                  es: 'Buscar en la conversación principal y ejecutar `/compact` cuando esté casi llena, para seguir con el resumen.',
                  en: 'Search in the main conversation and run `/compact` when it is almost full, to carry on with the summary.',
                },
                correct: false,
                why: {
                  es: 'Ese resumen llega cuando las miles de líneas ya entraron, y mezcla la búsqueda con todo lo demás. Aquí se sabe de antemano que será enorme, y se puede separar desde el comienzo.',
                  en: 'That summary comes once the thousands of lines are in, and it mixes the search with everything else. Here you know beforehand that the search will be huge, so it can be kept apart from the start.',
                },
              },
              {
                id: 'bigger-window',
                text: {
                  es: 'Elegir un modelo con una ventana de contexto más grande y dejar todos los resultados a la vista hasta el final.',
                  en: 'Choose a model with a bigger context window and leave all the results in view until the end.',
                },
                correct: false,
                why: {
                  es: 'Las miles de líneas seguirían ocupando la conversación durante el diseño y la edición, donde ya no hacen falta.',
                  en: 'The thousands of lines would keep taking up the conversation during the design and the edits, where they are no longer needed.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'plan-then-execute',
      title: {
        es: 'Con el plan aprobado, se edita directamente',
        en: 'Once the plan is approved, edit directly',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Leandro aprueba la segunda versión, y Claude sale del modo plan y empieza a editar.[^cc-permission-modes] La misma tarea usa así las dos maneras de trabajar: el modo plan para investigar y decidir, y la ejecución directa para aplicar lo decidido. La guía da ese mismo ejemplo, con el cambio de una biblioteca.[^ccar-f-guide]',
            en: 'Leandro approves the second version, and Claude leaves plan mode and starts editing.[^cc-permission-modes] One task has now used both ways of working: plan mode to investigate and decide, and direct execution to apply the decision. The guide gives this same example, with a library migration.[^ccar-f-guide]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Claude crea `db/store.ts`, adapta los archivos por grupos y corre las pruebas después de cada uno. El plan queda escrito en un archivo. Si la sesión se alarga y Claude Code resume la conversación para hacer espacio, vuelve a cargar ese archivo.[^cc-large-codebases]',
            en: 'Claude creates `db/store.ts`, moves the files over in groups and runs the tests after each one. The plan is written to a file. If the session grows long and Claude Code summarizes the conversation to make room, it loads that file again.[^cc-large-codebases]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'En la carpeta de informes falla una prueba. Es `reports/export.ts`, la duda que había dejado Explore. El arreglo cabe en una función y respeta el diseño, así que Claude lo hace ahí mismo. Si obligara a cambiar el diseño, convendría volver al modo plan antes de seguir.',
            en: 'In the reports folder, a test fails. It is `reports/export.ts`, the open question Explore had left. The fix fits in one function and respects the design, so Claude makes it on the spot. If it forced a change of design, it would be better to go back to plan mode before continuing.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Del síntoma a la decisión',
            en: 'From the symptom to the decision',
          },
          columns: [
            { es: 'Lo que pasa', en: 'What happens' },
            { es: 'La causa', en: 'The cause' },
            { es: 'Qué elegir', en: 'What to choose' },
          ],
          rows: [
            [
              {
                es: 'Con 28 archivos editados, algo obliga a rehacerlos',
                en: 'With 28 files edited, something forces you to redo them',
              },
              {
                es: 'Se editó antes de explorar',
                en: 'Editing came before exploring',
              },
              {
                es: 'Modo plan desde el comienzo',
                en: 'Plan mode from the start',
              },
            ],
            [
              {
                es: 'Un cambio de un solo archivo lleva a instalar un servicio nuevo',
                en: 'A change to a single file leads to installing a new service',
              },
              {
                es: 'Era una decisión de arquitectura y nadie comparó los caminos',
                en: 'It was an architectural decision, and nobody compared the options',
              },
              {
                es: 'Modo plan, aunque sea un solo archivo',
                en: 'Plan mode, even for one file',
              },
            ],
            [
              {
                es: 'Una corrección de dos líneas espera la aprobación de un plan',
                en: 'A two-line fix waits for a plan to be approved',
              },
              {
                es: 'El lugar y el resultado ya se conocían',
                en: 'The place and the result were already known',
              },
              { es: 'Hacerlo directamente', en: 'Direct execution' },
            ],
            [
              {
                es: 'La conversación se llena antes de empezar a editar',
                en: 'The conversation fills up before the editing starts',
              },
              {
                es: 'La búsqueda se hizo en la conversación principal',
                en: 'The search ran in the main conversation',
              },
              {
                es: 'Explore, que devuelve un resumen',
                en: 'Explore, which returns a summary',
              },
            ],
            [
              {
                es: 'Ya hay un plan aprobado y se pide otro por archivo',
                en: 'There is an approved plan, and each file gets another one',
              },
              {
                es: 'Se decide otra vez lo ya decidido',
                en: 'The same thing is being decided again',
              },
              {
                es: 'Ejecutar el plan por grupos, con pruebas',
                en: 'Carry out the plan in groups, with tests',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'El viernes Claude cambia las tareas de la noche, las últimas del plan, y el menú del sábado se publica a su hora. El lunes llega el error de las cero porciones, con una traza que señala la función. Leandro la pega en un mensaje, dice qué debe mostrar la pantalla y pide una prueba. Esta vez no abre ningún plan.',
            en: 'On Friday Claude changes the night jobs, the last ones in the plan, and Saturday’s menu is published on time. On Monday the bug with zero servings comes in, with a stack trace that points to the function. Leandro pastes it into a message, says what the screen should show and asks for a test. This time he doesn’t open a plan.',
          },
        },
      ],
    },
  ],
  takeaways: [
    {
      es: 'Use el modo plan cuando el cambio es grande, tiene varios caminos válidos, pide decisiones de arquitectura o modifica muchos archivos.',
      en: 'Use plan mode when the change is large, has several valid ways to make it, calls for architectural decisions or modifies many files.',
    },
    {
      es: 'Use la ejecución directa cuando el cambio es pequeño y ya se conocen el lugar y el resultado, como una validación en una función o un error con una traza clara.',
      en: 'Use direct execution when the change is small and its place and result are known, such as a check in one function or a bug with a clear stack trace.',
    },
    {
      es: 'Si la tarea ya anuncia la dificultad, se planea desde el comienzo. Empezar a editar y planear «si se complica» lleva a rehacer trabajo.',
      en: 'If the task already announces the difficulty, plan from the start. Editing first and planning “if it gets complicated” leads to rework.',
    },
    {
      es: 'Un cambio de un solo archivo puede pedir un plan, cuando hay que elegir entre diseños con infraestructuras distintas.',
      en: 'A change to a single file can call for a plan, when you have to choose between designs with different infrastructure.',
    },
    {
      es: 'Explore busca en su propia ventana de contexto y devuelve un resumen. Así la conversación principal conserva espacio para diseñar y editar.',
      en: 'Explore searches in its own context window and returns a summary. That way the main conversation keeps room for designing and editing.',
    },
    {
      es: 'Las dos maneras se combinan: modo plan para investigar y decidir, y ejecución directa del plan aprobado, con pruebas después de cada grupo.',
      en: 'The two ways go together: plan mode to investigate and decide, then direct execution of the approved plan, with tests after each group.',
    },
  ],
  terms: [
    {
      id: 'plan-mode',
      term: { es: 'modo plan', en: 'plan mode' },
      definition: {
        es: 'Modo de Claude Code en el que Claude explora el código y propone un plan. Sus ediciones suelen esperar a que una persona lo apruebe.',
        en: 'A Claude Code mode in which Claude explores the code and proposes a plan. Its edits usually wait until a person approves it.',
      },
    },
    {
      id: 'direct-execution',
      term: { es: 'ejecución directa', en: 'direct execution' },
      definition: {
        es: 'Pedir un cambio y dejar que Claude lo haga sin un plan previo. Va bien con cambios pequeños, entendidos y de alcance claro.',
        en: 'Asking for a change and letting Claude make it without a plan first. It suits small, well-understood changes with a clear scope.',
      },
    },
    {
      id: 'subagent',
      term: { es: 'subagente', en: 'subagent' },
      definition: {
        es: 'Ayudante que recibe un encargo, trabaja en una conversación aparte y devuelve su resultado a la conversación principal.',
        en: 'A helper that is given a task, works in a separate conversation and returns its result to the main one.',
      },
    },
    {
      id: 'explore',
      term: { es: 'subagente Explore', en: 'Explore subagent' },
      definition: {
        es: 'Subagente que viene con Claude Code para buscar y entender código sin cambiarlo. Devuelve un resumen de lo que encontró.',
        en: 'A subagent that comes with Claude Code for searching and understanding code without changing it. It returns a summary of what it found.',
      },
    },
    {
      id: 'context-window',
      term: { es: 'ventana de contexto', en: 'context window' },
      definition: {
        es: 'Espacio limitado con todo lo que el modelo tiene presente a la vez: mensajes, archivos leídos y resultados de comandos.',
        en: 'The limited space with everything the model has in view at one time: messages, files read and results of commands.',
      },
    },
    {
      id: 'stack-trace',
      term: { es: 'traza', en: 'stack trace' },
      definition: {
        es: 'Lista de llamadas entre funciones que lleva hasta la línea donde falló el programa.',
        en: 'The list of function calls that leads to the line where the program failed.',
      },
    },
  ],
  practice: [
    {
      id: 'practice-known-fix',
      type: 'single',
      objective: 'choose-direct-execution',
      prompt: {
        es: 'En una tienda de repuestos para electrodomésticos, la página de un producto falla cuando no tiene precio. La traza termina en la función `formatPrice`, que recibe un valor vacío. El equipo ya acordó mostrar «Consultar precio» en ese caso. ¿Cómo conviene pedírselo a Claude Code?',
        en: 'At a store that sells parts for home appliances, a product’s page fails when the product has no price. The stack trace ends in the `formatPrice` function, which receives an empty value. The team has already agreed to show “Ask for the price” in that case. How should they ask Claude Code for the fix?',
      },
      hint: {
        es: 'Haga una lista de lo que ya se sabe: dónde falla, por qué y qué debe verse.',
        en: 'List what is already known: where it fails, why, and what should be shown.',
      },
      options: [
        {
          id: 'paste-the-trace',
          text: {
            es: 'Directamente, con la traza, el texto que debe salir y una prueba con el precio vacío.',
            en: 'Directly, with the stack trace, the text it should show and a test with an empty price.',
          },
          correct: true,
          why: {
            es: 'El lugar, la causa y el resultado ya se conocen. Es un cambio pequeño y claro, y la prueba confirma que quedó bien.',
            en: 'The place, the cause and the result are already known. It is a small, clear change, and the test confirms that it came out right.',
          },
        },
        {
          id: 'compare-formats',
          text: {
            es: 'En modo plan, para comparar varias maneras de mostrar los precios y aprobar una de ellas.',
            en: 'In plan mode, to compare several ways of showing prices and approve one of them.',
          },
          correct: false,
          why: {
            es: 'El equipo ya eligió qué mostrar, así que no quedan caminos por comparar. El plan agregaría una espera y una lectura a un cambio de pocas líneas.',
            en: 'The team has already chosen what to show, so there are no options left to compare. A plan would add a wait and something to read to a change of a few lines.',
          },
        },
        {
          id: 'inventory-first',
          text: {
            es: 'Con Explore, para hacer antes un inventario de todas las páginas que muestran precios.',
            en: 'With Explore, to take an inventory first of all the pages that show prices.',
          },
          correct: false,
          why: {
            es: 'La traza ya dio el lugar del error. Explore ayudaría si nadie supiera de dónde sale el valor vacío y hubiera que buscar en muchos archivos.',
            en: 'The stack trace already gave the place of the bug. Explore would help if nobody knew where the empty value came from and many files had to be searched.',
          },
        },
        {
          id: 'redesign-catalog',
          text: {
            es: 'En modo plan, para rediseñar el catálogo y que ningún producto pueda quedar sin precio.',
            en: 'In plan mode, to redesign the catalog so that no product can be left without a price.',
          },
          correct: false,
          why: {
            es: 'Eso es otra tarea, mucho más grande. El equipo acepta que haya productos sin precio, y por eso acordó qué texto mostrar.',
            en: 'That is another task, and a much larger one. The team accepts that some products have no price, which is why it agreed on the text to show.',
          },
        },
      ],
    },
    {
      id: 'practice-one-file-two-designs',
      type: 'single',
      objective: 'choose-plan-mode',
      prompt: {
        es: 'Un club de tenis quiere avisar a sus socios cuando se libera una cancha. El programa puede revisar las reservas cada minuto o recibir los avisos de una cola de mensajes, que habría que instalar. El código de los avisos está en un solo archivo. ¿Cómo conviene empezar?',
        en: 'A tennis club wants to let its members know when a court becomes free. The program can check the bookings every minute or receive notices from a message queue, which would have to be installed. The code for the notices is in a single file. What is the best way to start?',
      },
      hint: {
        es: 'Además de los archivos, cuente los caminos posibles y lo que pide cada uno.',
        en: 'Besides the files, count the possible ways to do it and what each one requires.',
      },
      options: [
        {
          id: 'compare-designs',
          text: {
            es: 'En modo plan, para comparar los dos diseños y lo que cada uno obliga a instalar y mantener.',
            en: 'In plan mode, to compare the two designs and what each one requires installing and maintaining.',
          },
          correct: true,
          why: {
            es: 'Hay dos caminos válidos con infraestructuras distintas, y esa es una decisión de arquitectura. Que el código quepa en un archivo no la vuelve pequeña.',
            en: 'There are two valid ways with different infrastructure, and that is an architectural decision. Fitting in one file doesn’t make it a small one.',
          },
        },
        {
          id: 'single-file-direct',
          text: {
            es: 'Directamente, porque el cambio cabe en un solo archivo y cualquiera puede revisarlo de un vistazo.',
            en: 'Directly, because the change fits in a single file and anybody can review it at a glance.',
          },
          correct: false,
          why: {
            es: 'El archivo es pequeño, pero Claude elegiría uno de los dos diseños sin que nadie lo hubiera decidido. Si eligiera la cola, el club tendría un servicio más que mantener.',
            en: 'The file is small, but Claude would pick one of the two designs without anybody having decided. If it picked the queue, the club would have one more service to maintain.',
          },
        },
        {
          id: 'queue-first',
          text: {
            es: 'Directamente, con la cola de mensajes, y pasar a revisar cada minuto si instalarla se complica.',
            en: 'Directly, with the message queue, and switch to checking every minute if installing it gets hard.',
          },
          correct: false,
          why: {
            es: 'Eso instala un servicio antes de saber si el club quiere mantenerlo. Si la cola no conviene, se pierde lo hecho. Un plan compara los dos diseños antes de escribir código.',
            en: 'That installs a service before anybody knows whether the club wants to maintain it. If the queue turns out to be a poor fit, the work is lost. A plan compares the two designs before any code is written.',
          },
        },
        {
          id: 'explore-decides',
          text: {
            es: 'Con Explore, para que busque en el código cuál de los dos diseños le conviene más al club.',
            en: 'With Explore, so that it searches the code for which of the two designs suits the club better.',
          },
          correct: false,
          why: {
            es: 'Explore encuentra lo que está en el código, y esta decisión depende de lo que el club quiere instalar y mantener. Además hay un solo archivo que leer.',
            en: 'Explore finds what is in the code, and this decision depends on what the club is willing to install and maintain. Besides, there is only one file to read.',
          },
        },
      ],
    },
    {
      id: 'practice-forgotten-decisions',
      type: 'single',
      objective: 'isolate-the-search',
      prompt: {
        es: 'En una empresa de subtítulos, Claude abrió 70 archivos en la conversación principal para entender cómo se guardan los videos. Al escribir el código, la ventana de contexto estaba casi llena y Claude pasó por alto dos decisiones del comienzo. ¿Qué conviene cambiar la próxima vez?',
        en: 'At a subtitling company, Claude opened 70 files in the main conversation to understand how videos are stored. When it was time to write the code, the context window was almost full, and Claude overlooked two decisions made at the start. What should change next time?',
      },
      hint: {
        es: 'Pregúntese qué ocupaba la ventana y si hacía falta que estuviera ahí.',
        en: 'Ask yourself what was taking up the window, and whether it had to be there.',
      },
      options: [
        {
          id: 'delegate-reading',
          text: {
            es: 'Encargar la lectura de los archivos a Explore y traer a la conversación su resumen.',
            en: 'Give the reading of the files to Explore and bring its summary into the conversation.',
          },
          correct: true,
          why: {
            es: 'Los 70 archivos llenaron la ventana, y para escribir el código bastaba saber cómo se guardan los videos. Explore los lee en la suya y devuelve ese dato.',
            en: 'The 70 files filled the window, and writing the code only required knowing how videos are stored. Explore reads them in its own window and returns that fact.',
          },
        },
        {
          id: 'smaller-batches',
          text: {
            es: 'Repartir los 70 archivos en varios mensajes, para que Claude lea menos en cada uno.',
            en: 'Spread the 70 files over several messages, so that Claude reads less in each one.',
          },
          correct: false,
          why: {
            es: 'Todos los mensajes se acumulan en la misma conversación. Al final ocuparían lo mismo que si se leyeran de una vez.',
            en: 'All the messages pile up in the same conversation. In the end they would take up as much room as reading them in one go.',
          },
        },
        {
          id: 'priority-note',
          text: {
            es: 'Escribir en el primer mensaje que las decisiones del equipo tienen prioridad sobre lo demás.',
            en: 'Write in the first message that the team’s decisions take priority over everything else.',
          },
          correct: false,
          why: {
            es: 'Esa nota quedaría debajo de los mismos 70 archivos. La instrucción no libera espacio, y la causa del olvido seguiría ahí.',
            en: 'That note would end up buried under the same 70 files. An instruction doesn’t free up any room, and the cause of the oversight would still be there.',
          },
        },
        {
          id: 'watch-the-edits',
          text: {
            es: 'Aprobar a mano cada edición, para corregir a Claude cuando pase por alto una decisión.',
            en: 'Approve each edit by hand, to correct Claude whenever it overlooks a decision.',
          },
          correct: false,
          why: {
            es: 'Eso encuentra el error cuando ya está escrito, y deja la ventana igual de llena. Sirve como revisión, después de separar la búsqueda.',
            en: 'That finds the mistake once it is written, and leaves the window as full as before. It is useful as a review, after the search has been kept apart.',
          },
        },
      ],
    },
    {
      id: 'practice-plan-per-file',
      type: 'single',
      objective: 'combine-plan-and-execution',
      prompt: {
        es: 'Una cooperativa de taxis aprobó un plan para cambiar la biblioteca de mapas en 40 archivos. El plan dice qué diseño usar, en qué orden ir y qué pruebas correr. Un compañero propone pedir además un plan nuevo antes de cada archivo. ¿Qué conviene hacer?',
        en: 'A taxi cooperative approved a plan to replace the maps library in 40 files. The plan says which design to use, what order to follow and which tests to run. A colleague suggests asking for a new plan before each file as well. What should the team do?',
      },
      hint: {
        es: 'Pregúntese qué decisión le falta a cada archivo después de aprobar ese plan.',
        en: 'Ask yourself what decision is still missing for each file once that plan is approved.',
      },
      options: [
        {
          id: 'execute-in-groups',
          text: {
            es: 'Ejecutar el plan por grupos, con sus pruebas, y volver a planear si algo obliga a cambiar el diseño.',
            en: 'Carry out the plan in groups, with its tests, and plan again if something forces a change of design.',
          },
          correct: true,
          why: {
            es: 'El diseño, el orden y las pruebas ya están decididos. Las pruebas de cada grupo avisan pronto si el plan no alcanza.',
            en: 'The design, the order and the tests are already decided. The tests for each group give an early warning if the plan falls short.',
          },
        },
        {
          id: 'plan-every-file',
          text: {
            es: 'Pedir un plan para cada archivo, porque son 40 y en cualquiera puede haber una sorpresa que nadie vio.',
            en: 'Ask for a plan for each file, because there are 40 and any of them could hold a surprise nobody saw.',
          },
          correct: false,
          why: {
            es: 'Serían 40 planes para repetir la misma decisión. Las sorpresas de un archivo se ven en sus pruebas, y muchas se arreglan sin tocar el diseño.',
            en: 'That would be 40 plans repeating the same decision. Surprises in one file show up in its tests, and many can be fixed without touching the design.',
          },
        },
        {
          id: 'all-at-once',
          text: {
            es: 'Editar los 40 archivos de una vez y correr las pruebas al final, porque el plan ya resolvió las dudas.',
            en: 'Edit the 40 files in one go and run the tests at the end, because the plan has settled the questions.',
          },
          correct: false,
          why: {
            es: 'Si algo falla, habría que buscar la causa entre 40 archivos cambiados. Un plan reduce las sorpresas y puede dejar alguna.',
            en: 'If something fails, the cause would have to be found among 40 changed files. A plan reduces surprises and can still leave some.',
          },
        },
        {
          id: 'one-line-restart',
          text: {
            es: 'Empezar una sesión nueva, con la conversación limpia, y pedir el cambio con una frase que lo resuma.',
            en: 'Start a new session, with a clean conversation, and ask for the change in a sentence that sums it up.',
          },
          correct: false,
          why: {
            es: 'Una frase deja fuera el diseño, el orden y las pruebas que se aprobaron, y Claude tendría que elegirlos otra vez. Una sesión limpia sirve si recibe el plan.',
            en: 'One sentence leaves out the design, the order and the tests that were approved, and Claude would have to choose them again. A clean session works if it is given the plan.',
          },
        },
      ],
    },
    {
      id: 'practice-detailed-guess',
      type: 'single',
      objective: 'choose-plan-mode',
      prompt: {
        es: 'Una plataforma de becas quiere guardar el historial de cambios de cada postulación. Un desarrollador escribe, sin revisar el código, tres páginas con la estructura exacta de la solución. Claude la sigue, y al historial le faltan cambios, porque una importación nocturna escribe en la base de datos por otro camino. ¿Qué lo habría evitado?',
        en: 'A scholarship platform wants to keep a history of the changes to each scholarship application. Without checking the code, a developer writes three pages with the exact structure of the solution. Claude follows it, and changes are missing from the history, because a nightly import writes to the database another way. What would have prevented this?',
      },
      hint: {
        es: 'Claude siguió bien las instrucciones. Piense de dónde salió la estructura.',
        en: 'Claude followed the instructions well. Think about where the structure came from.',
      },
      options: [
        {
          id: 'explore-then-structure',
          text: {
            es: 'Explorar primero en modo plan, para ver la importación antes de fijar la estructura.',
            en: 'Exploring first in plan mode, to see the import before settling the structure.',
          },
          correct: true,
          why: {
            es: 'La estructura se escribió sin mirar el código, así que nadie contó con la importación. Al explorar aparece, y el diseño puede tenerla en cuenta.',
            en: 'The structure was written without looking at the code, so nobody allowed for the import. Exploring brings it out, and the design can take it into account.',
          },
        },
        {
          id: 'longer-message',
          text: {
            es: 'Escribir un mensaje más completo, con la estructura de cada archivo y sus funciones.',
            en: 'Writing a fuller message, with the structure of each file and its functions.',
          },
          correct: false,
          why: {
            es: 'Más detalle sobre la misma suposición deja fuera la misma importación. El mensaje puede ser largo cuando lo que dice se comprobó en el código.',
            en: 'More detail on top of the same assumption leaves out the same import. The message can be long when what it says has been checked in the code.',
          },
        },
        {
          id: 'numbered-steps',
          text: {
            es: 'Convertir el mensaje en pasos numerados, para terminar un archivo antes de empezar otro.',
            en: 'Turning the message into numbered steps, to finish one file before starting another.',
          },
          correct: false,
          why: {
            es: 'Los pasos ordenan el trabajo, y ninguno mencionaría la importación. Lo que faltaba era un dato sobre el código.',
            en: 'Steps put the work in order, and none of them would mention the import. What was missing was a fact about the code.',
          },
        },
        {
          id: 'review-at-the-end',
          text: {
            es: 'Pedir una revisión completa al terminar, para encontrar el fallo antes de publicar el cambio.',
            en: 'Asking for a full review at the end, to find the fault before the change is released.',
          },
          correct: false,
          why: {
            es: 'La revisión lo encontraría con todo el código ya escrito, y habría que rehacer una parte. Explorar al comienzo da el mismo dato sin ese costo.',
            en: 'The review would find it with all the code already written, and part of it would have to be redone. Exploring at the start gives the same fact without that cost.',
          },
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'quiz-pick-the-task',
      type: 'single',
      objective: 'choose-plan-mode',
      prompt: {
        es: 'Un servicio de almuerzos para oficinas tiene cuatro tareas pendientes en su aplicación. ¿Cuál conviene empezar en modo plan?',
        en: 'A service that delivers lunches to offices has four tasks waiting in its app. Which one should start in plan mode?',
      },
      options: [
        {
          id: 'monthly-billing',
          text: {
            es: 'Cobrar una vez al mes. Se pueden sumar los pedidos al cierre o descontarlos de un saldo, y cada opción cambia qué datos se guardan.',
            en: 'Charge once a month. Orders can be added up at the end or taken off a balance, and each option changes which data gets stored.',
          },
          correct: true,
          why: {
            es: 'Hay dos diseños válidos y cada uno guarda datos distintos. Conviene compararlos antes de editar, porque cambiar de diseño después obliga a convertir los datos ya guardados.',
            en: 'There are two valid designs, and each one stores different data. It is better to compare them before any edit, because switching later means converting the data already stored.',
          },
        },
        {
          id: 'empty-tip',
          text: {
            es: 'Corregir la propina, que sale vacía cuando el total es cero. La traza señala la función, y el equipo ya sabe qué valor debe devolver.',
            en: 'Fix the tip, which comes out empty when the total is zero. The stack trace points to the function, and the team knows what it should return.',
          },
          correct: false,
          why: {
            es: 'La traza da el lugar y el equipo conoce el resultado. Es una corrección pequeña, para hacerla directamente.',
            en: 'The stack trace gives the place, and the team knows the result. It is a small fix, to be made directly.',
          },
        },
        {
          id: 'shared-notice',
          text: {
            es: 'Cambiar un aviso que aparece en 14 pantallas. El texto sale de un solo archivo, y la redacción nueva ya está aprobada por el equipo.',
            en: 'Change a notice that appears on 14 screens. The text comes from a single file, and the team has already approved the new wording.',
          },
          correct: false,
          why: {
            es: 'Se ve en muchas pantallas, pero se cambia en un solo lugar y sin nada por decidir. Importa cuánto hay que modificar, y aquí es un texto.',
            en: 'It shows on many screens, but it changes in one place with nothing left to decide. What counts is how much has to be modified, and here it is one text.',
          },
        },
        {
          id: 'expired-coupons',
          text: {
            es: 'Rechazar los cupones vencidos. Falta comparar la fecha en la función que los recibe, y el mensaje de error ya está escrito.',
            en: 'Reject expired coupons. The function that receives them needs to compare the date, and the error message is already written.',
          },
          correct: false,
          why: {
            es: 'Es una condición en una función conocida. Pedirla directamente, con una prueba, toma menos que leer un plan.',
            en: 'It is one condition in a known function. Asking for it directly, with a test, takes less time than reading a plan.',
          },
        },
      ],
    },
    {
      id: 'quiz-second-attempt',
      type: 'single',
      objective: 'choose-plan-mode',
      prompt: {
        es: 'En una empresa de mudanzas, Claude ya había cambiado 30 de los 48 archivos que usan la biblioteca de rutas. En el siguiente se vio que la nueva no calcula viajes con varias paradas, y hubo que deshacerlo todo. ¿Qué conviene cambiar primero en el segundo intento?',
        en: 'At a moving company, Claude had already changed 30 of the 48 files that use the routing library. The next one revealed that the new library can’t calculate trips with several stops, and everything had to be undone. What should change first in the second attempt?',
      },
      options: [
        {
          id: 'plan-all-uses',
          text: {
            es: 'Empezar en modo plan: revisar cómo usan las rutas los 48 archivos y elegir un diseño antes de editar.',
            en: 'Start in plan mode: review how all 48 files use routes and choose a design before editing.',
          },
          correct: true,
          why: {
            es: 'El problema estaba en el código desde antes, y nadie lo buscó. Al revisar los 48 usos primero, los viajes con varias paradas entran en el diseño.',
            en: 'The problem was in the code all along, and nobody looked for it. Reviewing all 48 uses first brings trips with several stops into the design.',
          },
        },
        {
          id: 'groups-of-five',
          text: {
            es: 'Editar en grupos de cinco archivos y correr las pruebas después de cada grupo, para avanzar con pasos más cortos.',
            en: 'Edit in groups of five files and run the tests after each group, to move forward in shorter steps.',
          },
          correct: false,
          why: {
            es: 'Los grupos ayudan a ejecutar un plan, y aquí todavía no hay ninguno. Otro uso que la biblioteca nueva no admita podría aparecer en el último grupo.',
            en: 'Groups help to carry out a plan, and here there isn’t one yet. Another use that the new library doesn’t support could turn up in the last group.',
          },
        },
        {
          id: 'failed-file-first',
          text: {
            es: 'Empezar por el archivo que falló y seguir después con los demás, en el mismo orden que la primera vez.',
            en: 'Start with the file that failed and then go on with the others, in the same order as the first time.',
          },
          correct: false,
          why: {
            es: 'Eso resuelve la sorpresa que ya se conoce. En los otros 47 archivos puede haber más, y se descubrirían otra vez a mitad del trabajo.',
            en: 'That takes care of the surprise you already know about. The other 47 files may hold more, and they would come to light halfway through again.',
          },
        },
        {
          id: 'approve-by-hand',
          text: {
            es: 'Revisar y aprobar a mano cada edición, para detener a Claude en cuanto un archivo deje de funcionar.',
            en: 'Review and approve each edit by hand, to stop Claude as soon as a file stops working.',
          },
          correct: false,
          why: {
            es: 'Las 30 ediciones anteriores se habrían aprobado, porque cada una parecía correcta por separado. La revisión una por una no muestra lo que falta en el diseño.',
            en: 'The 30 earlier edits would have been approved, because each one looked right by itself. Reviewing them one by one doesn’t show what the design is missing.',
          },
        },
      ],
    },
    {
      id: 'quiz-everything-in-plan-mode',
      type: 'single',
      objective: 'choose-direct-execution',
      prompt: {
        es: 'El equipo de una aplicación de estacionamientos decidió empezar toda tarea en modo plan. Los cambios grandes salen bien. Las correcciones de una línea, con la causa ya conocida, tardan el doble, y el equipo aprueba esos planes sin leerlos. ¿Qué regla conviene adoptar?',
        en: 'The team behind a parking app decided to start every task in plan mode. The big changes go well. One-line fixes whose cause is already known take twice as long, and the team approves those plans without reading them. Which rule should they adopt?',
      },
      options: [
        {
          id: 'by-open-decisions',
          text: {
            es: 'Planear si hay varios caminos, decisiones de arquitectura o muchos archivos, y hacer directamente lo pequeño y conocido.',
            en: 'Plan when there are several options, architectural decisions or many files, and make small, known changes directly.',
          },
          correct: true,
          why: {
            es: 'Un plan sirve cuando hay algo que decidir al leerlo. En una corrección conocida no queda nada que decidir, y por eso nadie lee esos planes.',
            en: 'A plan is useful when reading it leads to a decision. With a known fix there is nothing left to decide, which is why nobody reads those plans.',
          },
        },
        {
          id: 'shorter-plans',
          text: {
            es: 'Mantener el modo plan en toda tarea y pedir planes de tres líneas para las correcciones, así se aprueban más rápido.',
            en: 'Keep plan mode for every task and ask for three-line plans for the fixes, so they get approved faster.',
          },
          correct: false,
          why: {
            es: 'Seguirían esperando una aprobación que nadie lee. El plan corto describiría el mismo cambio que ya decía el mensaje.',
            en: 'They would still wait for an approval that nobody reads. The short plan would describe the same change the message already did.',
          },
        },
        {
          id: 'review-all-edits',
          text: {
            es: 'Abandonar el modo plan y revisar a mano cada edición en toda tarea, para tener un solo procedimiento.',
            en: 'Give up plan mode and review each edit by hand in every task, so there is a single procedure.',
          },
          correct: false,
          why: {
            es: 'Los cambios grandes perderían lo que los hace salir bien. La revisión de cada edición llega después de elegir el diseño.',
            en: 'The big changes would lose what makes them go well. Reviewing each edit comes after the design has been chosen.',
          },
        },
        {
          id: 'ten-files',
          text: {
            es: 'Planear a partir de diez archivos y hacer directamente todo lo que toque menos, para no juzgar caso por caso.',
            en: 'Plan from ten files up and do anything smaller directly, so nobody has to judge case by case.',
          },
          correct: false,
          why: {
            es: 'El número de archivos es una señal entre varias. Elegir entre dos infraestructuras puede caber en un archivo, y esta regla lo dejaría sin plan.',
            en: 'The number of files is one sign among several. Choosing between two kinds of infrastructure can fit in one file, and this rule would leave it without a plan.',
          },
        },
      ],
    },
    {
      id: 'quiz-huge-repository',
      type: 'single',
      objective: 'choose-direct-execution',
      prompt: {
        es: 'Un banco de semillas tiene un sistema de 900,000 líneas. Hay que impedir que se registre un lote con peso cero. Una sola función los registra y ya valida otros datos, y el mensaje de error está definido. Una analista propone el modo plan por el tamaño del sistema. ¿Qué conviene hacer?',
        en: 'A seed bank has a system with 900,000 lines. It has to stop batches with zero weight from being registered. A single function registers the batches, it already validates other data, and the error message is defined. An analyst suggests plan mode because of the size of the system. What should the team do?',
      },
      options: [
        {
          id: 'ask-directly',
          text: {
            es: 'Pedir la validación directamente, con el nombre de la función y una prueba con peso cero.',
            en: 'Ask for the check directly, with the name of the function and a test with zero weight.',
          },
          correct: true,
          why: {
            es: 'Lo que decide es el tamaño del cambio, y este es una condición en un lugar conocido. El resto del sistema no interviene en la decisión.',
            en: 'What counts is the size of the change, and this one is a condition in a known place. The rest of the system plays no part in the decision.',
          },
        },
        {
          id: 'plan-for-size',
          text: {
            es: 'Planear el cambio, porque en un sistema tan grande cualquier edición puede afectar otras partes.',
            en: 'Plan the change, because in a system that large any edit can affect other parts.',
          },
          correct: false,
          why: {
            es: 'La función ya rechaza otros datos, así que el programa sabe qué hacer con un rechazo. Una prueba comprueba lo que preocupa a la analista, sin esperar un plan.',
            en: 'The function already rejects other data, so the program knows what to do with a rejection. A test checks what worries the analyst, without waiting for a plan.',
          },
        },
        {
          id: 'map-the-system',
          text: {
            es: 'Encargar antes a Explore un mapa de todo el sistema, para que Claude lo conozca al editar.',
            en: 'Give Explore the job of mapping the whole system first, so that Claude knows it when it edits.',
          },
          correct: false,
          why: {
            es: 'El mapa respondería una pregunta que nadie tiene, porque la función ya se conoce. Explore vale la pena cuando hay que averiguar dónde está algo.',
            en: 'The map would answer a question nobody has, because the function is already known. Explore is worth it when you have to find out where something is.',
          },
        },
        {
          id: 'two-sessions',
          text: {
            es: 'Planear en una sesión y editar en otra, para que la edición empiece con la ventana de contexto vacía.',
            en: 'Plan in one session and edit in another, so that the edit starts with an empty context window.',
          },
          correct: false,
          why: {
            es: 'Un cambio de pocas líneas casi no ocupa la ventana. Separar las sesiones agrega trabajo y no resuelve ningún problema de esta tarea.',
            en: 'A change of a few lines takes up almost none of the window. Splitting the sessions adds work and solves no problem this task has.',
          },
        },
      ],
    },
    {
      id: 'quiz-what-comes-back',
      type: 'single',
      objective: 'isolate-the-search',
      prompt: {
        es: 'Una imprenta va a cambiar el programa que genera sus etiquetas. Antes de diseñar el cambio, Claude encarga a Explore que revise 300 plantillas. ¿Qué conviene que Explore devuelva a la conversación principal?',
        en: 'A printing company is going to replace the program that generates its labels. Before designing the change, Claude has Explore go through 300 templates. What should Explore return to the main conversation?',
      },
      options: [
        {
          id: 'findings-and-doubts',
          text: {
            es: 'Qué plantillas usan el programa viejo, en qué se diferencian y qué dudas quedan, sin copiar su contenido.',
            en: 'Which templates use the old program, how they differ and what is still unclear, without copying their content.',
          },
          correct: true,
          why: {
            es: 'Con eso se puede diseñar, y ocupa poco. El contenido de las 300 plantillas se queda en la ventana del subagente.',
            en: 'That is enough to design from, and it takes up little room. The content of the 300 templates stays in the subagent’s window.',
          },
        },
        {
          id: 'full-content',
          text: {
            es: 'El contenido completo de las 300 plantillas, para que Claude pueda consultarlo mientras diseña el cambio.',
            en: 'The full content of the 300 templates, so that Claude can look things up while it designs the change.',
          },
          correct: false,
          why: {
            es: 'La conversación principal se llenaría igual que si Claude hubiera leído ahí las plantillas. Si hace falta una en concreto, Claude puede abrirla después.',
            en: 'The main conversation would fill up as if Claude had read the templates there. If one in particular is needed, Claude can open it later.',
          },
        },
        {
          id: 'fixed-templates',
          text: {
            es: 'Las plantillas ya corregidas, para aprovechar que las tiene abiertas y ahorrar una segunda lectura.',
            en: 'The templates already fixed, to make use of having them open and save a second reading.',
          },
          correct: false,
          why: {
            es: 'Explore no tiene las herramientas de edición de Claude. Además, el cambio aún no está diseñado, así que no hay con qué corregirlas.',
            en: 'Explore doesn’t have Claude’s editing tools. Besides, the change hasn’t been designed yet, so there is nothing to fix them with.',
          },
        },
        {
          id: 'yes-or-no',
          text: {
            es: 'Un sí o un no sobre si el cambio es posible, para ocupar el menor espacio de la conversación.',
            en: 'A yes or a no on whether the change is possible, to take up as little of the conversation as it can.',
          },
          correct: false,
          why: {
            es: 'Ocupa poco y deja el diseño sin datos. Claude tendría que volver a buscar qué plantillas cambian y en qué se parecen.',
            en: 'It takes up little room and leaves the design without facts. Claude would have to search again for which templates change and what they have in common.',
          },
        },
      ],
    },
    {
      id: 'quiz-best-use-of-explore',
      type: 'single',
      objective: 'isolate-the-search',
      prompt: {
        es: 'Una orquesta juvenil administra sus conciertos con un programa propio. ¿En cuál de estas tareas ayuda más el subagente Explore?',
        en: 'A youth orchestra manages its concerts with a program of its own. In which of these tasks does the Explore subagent help the most?',
      },
      options: [
        {
          id: 'find-price-rules',
          text: {
            es: 'Averiguar en 200 archivos dónde se calcula el precio de una entrada, antes de diseñar los descuentos.',
            en: 'Finding out, across 200 files, where the price of a ticket is calculated, before designing the discounts.',
          },
          correct: true,
          why: {
            es: 'Hay que leer mucho para obtener un dato corto, y después sigue otra fase. La lectura se queda en la ventana de Explore y el diseño empieza con espacio.',
            en: 'It takes a lot of reading to get a short fact, and another phase comes after it. The reading stays in Explore’s window, and the design starts with room to spare.',
          },
        },
        {
          id: 'read-one-file',
          text: {
            es: 'Consultar la lista de salas, que está en un archivo de configuración de 20 líneas ya identificado.',
            en: 'Looking up the list of concert halls, which is in a 20-line configuration file the team has already found.',
          },
          correct: false,
          why: {
            es: 'Son 20 líneas en un lugar conocido. Claude puede leerlas en la conversación principal sin llenarla.',
            en: 'It is 20 lines in a known place. Claude can read them in the main conversation without filling it.',
          },
        },
        {
          id: 'add-surname',
          text: {
            es: 'Agregar el segundo apellido al formulario de inscripción y a la función que guarda los datos.',
            en: 'Adding a middle name to the registration form and to the function that saves the data.',
          },
          correct: false,
          why: {
            es: 'Es un cambio, y Explore no tiene las herramientas para editar archivos. Como es pequeño y conocido, se pide directamente.',
            en: 'It is a change, and Explore doesn’t have the tools to edit files. Because it is small and known, it can be requested directly.',
          },
        },
        {
          id: 'choose-provider',
          text: {
            es: 'Elegir entre dos servicios de pago cuyas condiciones ya están resumidas en la conversación.',
            en: 'Choosing between two payment services whose terms are already summarized in the conversation.',
          },
          correct: false,
          why: {
            es: 'Los datos ya están a la vista y falta decidir. Para comparar dos integraciones sirve el modo plan.',
            en: 'The facts are already in view, and what is missing is a decision. Plan mode is the one for comparing two integrations.',
          },
        },
      ],
    },
    {
      id: 'quiz-order-of-phases',
      type: 'single',
      objective: 'combine-plan-and-execution',
      prompt: {
        es: 'Una red de laboratorios clínicos debe cambiar la biblioteca que genera sus informes, usada en 50 archivos. Hay dos maneras de hacerlo y nadie ha revisado todos los usos. ¿Qué secuencia conviene?',
        en: 'A network of clinical labs has to replace the library that generates its reports, which 50 files use. There are two ways to do it, and nobody has reviewed all the uses. Which sequence is best?',
      },
      options: [
        {
          id: 'inventory-plan-execute',
          text: {
            es: 'Inventario con Explore, diseño en modo plan, aprobación y ejecución directa por grupos, con pruebas en cada uno.',
            en: 'Inventory with Explore, design in plan mode, approval, and direct execution in groups, with tests for each one.',
          },
          correct: true,
          why: {
            es: 'Cada fase entrega lo que necesita la siguiente: los usos, la elección entre las dos maneras y un orden. Al editar ya no queda nada grande por decidir.',
            en: 'Each phase hands over what the next one needs: the uses, the choice between the two ways, and an order. By the time of the edits, nothing big is left to decide.',
          },
        },
        {
          id: 'ten-to-learn',
          text: {
            es: 'Ejecución directa en diez archivos para aprender, modo plan con lo aprendido y ejecución de los 40 restantes.',
            en: 'Direct execution on ten files to learn from them, plan mode with what was learned, and execution on the other 40.',
          },
          correct: false,
          why: {
            es: 'Los diez primeros se editan antes de elegir entre las dos maneras. Si el plan elige la otra, hay que rehacerlos, y explorar daba la misma información sin editar.',
            en: 'The first ten are edited before choosing between the two ways. If the plan picks the other one, they have to be redone, and exploring gave the same information without edits.',
          },
        },
        {
          id: 'plan-if-it-fails',
          text: {
            es: 'Inventario con Explore, ejecución directa con esa lista y modo plan más adelante, si las pruebas empiezan a fallar.',
            en: 'Inventory with Explore, direct execution from that list, and plan mode later on, if the tests start to fail.',
          },
          correct: false,
          why: {
            es: 'El inventario dice dónde se usa la biblioteca y no elige entre las dos maneras. Hoy ya se sabe que hay que elegir, y dejarlo para cuando algo falle lleva a rehacer archivos.',
            en: 'The inventory says where the library is used and leaves the choice between the two ways open. You already know that choice has to be made, and leaving it until something fails leads to redoing files.',
          },
        },
        {
          id: 'fifty-plans',
          text: {
            es: 'Inventario con Explore, modo plan por separado para cada uno de los 50 archivos y aprobación antes de cada edición.',
            en: 'Inventory with Explore, a separate round of plan mode for each of the 50 files, and approval before each edit.',
          },
          correct: false,
          why: {
            es: 'La elección entre las dos maneras es una sola para los 50 archivos. Con un plan por archivo, dos de ellos podrían terminar con diseños distintos.',
            en: 'The choice between the two ways is a single one for all 50 files. With one plan per file, two of them could end up with different designs.',
          },
        },
      ],
    },
    {
      id: 'quiz-flaw-in-the-plan',
      type: 'single',
      objective: 'combine-plan-and-execution',
      prompt: {
        es: 'Una cadena de lavanderías trabaja en modo plan. Claude presenta un plan cuyo primer paso es cambiar el cobro con tarjeta. La encargada sabe que esa parte no puede tocarse hasta fin de mes. Lo demás le parece bien. ¿Qué conviene hacer?',
        en: 'A chain of laundromats is working in plan mode. Claude presents a plan whose first step is to change the card payments. The manager knows that part can’t be touched until the end of the month. The rest looks good to her. What should she do?',
      },
      options: [
        {
          id: 'keep-planning',
          text: {
            es: 'Seguir en modo plan, decir que el cobro va al final y por qué, y aprobar la versión corregida.',
            en: 'Stay in plan mode, say that the payments go last and why, and approve the corrected version.',
          },
          correct: true,
          why: {
            es: 'El plan se corrige con una frase mientras no haya código cambiado. Claude puede revisar además qué otros pasos dependían del cobro.',
            en: 'The plan can be corrected with a sentence while no code has changed. Claude can also check which other steps depended on the payments.',
          },
        },
        {
          id: 'warn-later',
          text: {
            es: 'Aprobar el plan y avisarle a Claude cuando llegue al cobro, para no esperar otra versión.',
            en: 'Approve the plan and warn Claude when it gets to the payments, to avoid waiting for another version.',
          },
          correct: false,
          why: {
            es: 'El cobro es el primer paso. Al aprobar, Claude sale del modo plan y empieza a editar justo ahí.[^cc-permission-modes]',
            en: 'The payments are the first step. On approval, Claude leaves plan mode and starts editing right there.[^cc-permission-modes]',
          },
        },
        {
          id: 'reject-edits',
          text: {
            es: 'Aprobar el plan y revisar a mano cada edición, para rechazar las que toquen el cobro.',
            en: 'Approve the plan and review each edit by hand, to reject the ones that touch the payments.',
          },
          correct: false,
          why: {
            es: 'Rechazaría esas ediciones, y los pasos siguientes se pensaron para un cobro ya cambiado. Revisar cada edición sirve cuando el plan está bien.',
            en: 'She would reject those edits, and the steps after them were designed for payments that had already changed. Reviewing each edit is useful when the plan is right.',
          },
        },
        {
          id: 'new-message',
          text: {
            es: 'Salir del modo plan y escribir un mensaje nuevo con los pasos que sirven, para empezar de una vez.',
            en: 'Leave plan mode and write a new message with the steps that do work, to get started right away.',
          },
          correct: false,
          why: {
            es: 'La encargada tendría que adivinar qué pasos dependen del cobro. Claude ya exploró el código y puede reordenar el plan con esa información.',
            en: 'She would have to guess which steps depend on the payments. Claude has already explored the code and can reorder the plan with that information.',
          },
        },
      ],
    },
  ],
  flashcards: [
    {
      id: 'card-four-signs',
      front: {
        es: '¿Qué cuatro señales piden el modo plan?',
        en: 'Which four signs call for plan mode?',
      },
      back: {
        es: 'Un cambio grande, varios caminos válidos, decisiones de arquitectura o muchos archivos modificados.',
        en: 'A large change, several valid ways to make it, architectural decisions, or many modified files.',
      },
    },
    {
      id: 'card-direct',
      front: {
        es: '¿Cuándo conviene la ejecución directa?',
        en: 'When is direct execution the right choice?',
      },
      back: {
        es: 'Cuando el cambio es pequeño, se entiende bien y tiene un alcance claro, como un error de un archivo con una traza clara.',
        en: 'When the change is small, well understood and clear in scope, such as a bug in one file with a clear stack trace.',
      },
    },
    {
      id: 'card-switch-later',
      front: {
        es: '¿Por qué falla «empezar directamente y planear si se complica»?',
        en: 'Why does “start directly, and plan if it gets complicated” fail?',
      },
      back: {
        es: 'Porque la tarea ya anunciaba la dificultad. Lo que se descubre tarde obliga a rehacer lo editado.',
        en: 'Because the task already announced the difficulty. What comes to light late means redoing the edits.',
      },
    },
    {
      id: 'card-one-file',
      front: {
        es: 'Un cambio toca un solo archivo. ¿Puede pedir un plan?',
        en: 'A change touches a single file. Can it call for a plan?',
      },
      back: {
        es: 'Sí, si hay que elegir entre diseños con infraestructuras distintas.',
        en: 'Yes, if you have to choose between designs with different infrastructure.',
      },
    },
    {
      id: 'card-explore',
      front: {
        es: '¿Qué gana la conversación principal con Explore?',
        en: 'What does the main conversation gain from Explore?',
      },
      back: {
        es: 'Espacio. Explore lee en su propia ventana de contexto y devuelve un resumen.',
        en: 'Room. Explore reads in its own context window and returns a summary.',
      },
    },
    {
      id: 'card-plan-is-not-isolation',
      front: {
        es: '¿El modo plan evita que una búsqueda larga llene el contexto?',
        en: 'Does plan mode keep a long search from filling up the context?',
      },
      back: {
        es: 'Por sí solo, no. Retiene las ediciones. Para aislar la búsqueda, encárguela a Explore.',
        en: 'Not by itself. It holds back edits. To isolate the search, hand it to Explore.',
      },
    },
    {
      id: 'card-after-approval',
      front: {
        es: 'El plan de una migración ya está aprobado. ¿Qué sigue?',
        en: 'The plan for a migration has been approved. What comes next?',
      },
      back: {
        es: 'Ejecutarlo directamente, por grupos y con pruebas. Se vuelve a planear si hay que cambiar el diseño.',
        en: 'Carrying it out directly, in groups and with tests. Plan again if the design has to change.',
      },
    },
  ],
}
