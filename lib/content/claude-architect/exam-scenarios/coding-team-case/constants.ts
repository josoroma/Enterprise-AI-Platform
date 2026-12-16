import type { Lesson } from '@/lib/content/schema'

export const CODING_TEAM_CASE: Lesson = {
  id: 'coding-team-case',
  title: {
    es: 'Un equipo con Claude Code, del editor a la revisión',
    en: 'A team with Claude Code, from the editor to the review',
  },
  summary: {
    es: 'Acompañe al equipo de Jimena desde la primera configuración hasta la revisión de cada cambio, y decida en cada paso. Al terminar sabrá qué va en el repositorio, cuándo explorar y planear, qué necesita un comando sin nadie al teclado y cómo lograr una revisión que el equipo lea.',
    en: 'Follow Jimena’s team from the first setup to the review of every change, and decide at each step. By the end you’ll know what goes in the repository, when to explore and plan, what a command needs when nobody is at the keyboard, and how to get a review the team reads.',
  },
  minutes: 40,
  reviewed: '2026-12-16',
  objectives: [
    {
      id: 'share-the-setup',
      text: {
        es: 'Elegir dónde va cada norma, tarea, prohibición y servidor para que lo reciba quien lo necesita.',
        en: 'Choose where each standard, task, prohibition and server goes so that it reaches the people who need it.',
      },
      tasks: ['2.4', '3.1', '3.2', '3.3'],
      sections: ['what-the-repository-carries'],
    },
    {
      id: 'explore-and-plan',
      text: {
        es: 'Explorar código desconocido sin llenar la conversación, y decidir si un cambio pide un plan.',
        en: 'Explore unfamiliar code without filling up the conversation, and decide whether a change calls for a plan.',
      },
      tasks: ['2.5', '3.4', '5.4'],
      sections: ['investigate-and-decide'],
    },
    {
      id: 'run-in-a-pipeline',
      text: {
        es: 'Armar un comando de Claude Code que termine solo, dé campos a un script y tenga un límite.',
        en: 'Put together a Claude Code command that ends by itself, gives a script its fields and has a limit.',
      },
      tasks: ['3.6'],
      sections: ['nobody-at-the-keyboard'],
    },
    {
      id: 'review-apart',
      text: {
        es: 'Diseñar una revisión independiente, por archivo y entre archivos.',
        en: 'Design an independent review, per file and across files.',
      },
      tasks: ['4.6'],
      sections: ['another-session-reviews'],
    },
    {
      id: 'write-criteria',
      text: {
        es: 'Escribir criterios que digan qué se comenta, qué se omite y qué gravedad tiene cada hallazgo.',
        en: 'Write criteria that say what gets a comment, what is skipped and how serious each finding is.',
      },
      tasks: ['4.1'],
      sections: ['comments-people-read'],
    },
  ],
  sections: [
    {
      id: 'what-the-repository-carries',
      title: {
        es: 'Lo que el equipo necesita va en el repositorio',
        en: 'What the team needs goes in the repository',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Jimena dirige un equipo que hace una aplicación para pagar el transporte público con el teléfono. Escriben el código con Claude Code, el agente de Anthropic que lee un repositorio, cambia archivos y ejecuta comandos. El lunes entraron Edelmira y Aitana, y clonaron el repositorio. A Edelmira, Claude le escribió los montos con decimales, y el equipo los guarda en centavos. Aitana buscó el comando `/new-fare`, que Jimena usa, y no lo tenía.',
            en: 'Jimena leads a team that builds an app for paying on public transport with a phone. They write the code with Claude Code, Anthropic’s agent that reads a repository, changes files and runs commands. On Monday Edelmira and Aitana joined, and cloned the repository. Claude wrote amounts with decimals for Edelmira, and the team stores them in cents. Aitana looked for the `/new-fare` command, which Jimena uses, and she didn’t have it.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Edelmira y Jimena abrieron `/memory`, el comando que muestra qué archivos de instrucciones están cargados, y compararon las dos listas.[^ccar-f-guide] La norma de los centavos estaba en `~/.claude/CLAUDE.md`, el archivo personal de Jimena. El comando también era solo suyo, porque estaba en `~/.claude/commands/`. Lo que hay en `~/.claude/` le sirve a ella en todos sus proyectos, y git no se lo lleva a nadie más.[^cc-memory][^cc-skills]',
            en: 'Edelmira and Jimena each opened `/memory`, the command that shows which instruction files are loaded, and compared the two lists.[^ccar-f-guide] The standard about cents was in `~/.claude/CLAUDE.md`, Jimena’s personal file. The command was hers alone too, because it was in `~/.claude/commands/`. What is in `~/.claude/` works for her in all her projects, and git doesn’t take it to anybody else.[^cc-memory][^cc-skills]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El equipo hizo una lista de lo que Claude tiene que saber, hacer o tener prohibido. Un [[mcp-server|servidor MCP]] (MCP server) le da las herramientas de otro sistema. Una [[permission-rule|regla de permisos]] (permission rule) niega o aprueba el uso de una herramienta, y un [[hook|hook]] es un comando que se ejecuta solo en un momento fijo. Una [[path-rule|regla por ruta]] (path-specific rule) se carga solo con los archivos que usted indique. Lleve los siete puntos de la lista hasta su lugar, y fíjese en qué separa a dos normas que se parecen.',
            en: 'The team listed what Claude has to know, do or be kept from doing. An [[mcp-server|MCP server]] (servidor MCP) gives it the tools of another system. A [[permission-rule|permission rule]] (regla de permisos) denies or approves the use of a tool, and a [[hook|hook]] is a command that runs by itself at a fixed moment. A [[path-rule|path-specific rule]] (regla por ruta) loads only with the files you name. Take the seven items on the list to their place, and notice what separates two standards that look alike.',
          },
        },
        {
          kind: 'lab',
          lab: {
            id: 'decision-path',
            questions: [
              {
                id: 'who',
                text: {
                  es: '¿Quién lo necesita?',
                  en: 'Who needs it?',
                },
                answers: [
                  {
                    id: 'one',
                    label: { es: 'Una sola persona', en: 'Only one person' },
                    to: 'personal',
                  },
                  {
                    id: 'team',
                    label: { es: 'Todo el equipo', en: 'The whole team' },
                    to: 'kind',
                  },
                ],
              },
              {
                id: 'kind',
                text: {
                  es: '¿Qué es: una norma, los pasos de una tarea o el acceso a otro sistema?',
                  en: 'What is it: a standard, the steps of a task, or access to another system?',
                },
                answers: [
                  {
                    id: 'access',
                    label: {
                      es: 'Acceso a un sistema',
                      en: 'Access to a system',
                    },
                    to: 'mcp',
                  },
                  {
                    id: 'steps',
                    label: {
                      es: 'Los pasos de una tarea',
                      en: 'The steps of a task',
                    },
                    to: 'skill',
                  },
                  {
                    id: 'standard',
                    label: { es: 'Una norma', en: 'A standard' },
                    to: 'firm',
                  },
                ],
              },
              {
                id: 'firm',
                text: {
                  es: '¿Basta con que Claude conozca la norma, o hay que asegurar que se cumpla?',
                  en: 'Is it enough for Claude to know the standard, or does it have to be enforced?',
                },
                answers: [
                  {
                    id: 'never',
                    label: {
                      es: 'Algo no debe pasar nunca',
                      en: 'Something must never happen',
                    },
                    to: 'deny',
                  },
                  {
                    id: 'always',
                    label: {
                      es: 'Algo debe ocurrir siempre',
                      en: 'Something must always run',
                    },
                    to: 'hook',
                  },
                  {
                    id: 'know',
                    label: {
                      es: 'Basta con que la conozca',
                      en: 'Knowing it is enough',
                    },
                    to: 'files',
                  },
                ],
              },
              {
                id: 'files',
                text: {
                  es: '¿A qué archivos se aplica?',
                  en: 'Which files does it apply to?',
                },
                answers: [
                  {
                    id: 'some',
                    label: {
                      es: 'A un tipo, en muchas carpetas',
                      en: 'One type, in many folders',
                    },
                    to: 'path-rule',
                  },
                  {
                    id: 'all',
                    label: { es: 'A todo el código', en: 'All the code' },
                    to: 'claude-md',
                  },
                ],
              },
            ],
            ends: [
              {
                id: 'personal',
                label: {
                  es: 'Su carpeta personal, ~/.claude/',
                  en: 'Your personal folder, ~/.claude/',
                },
                note: {
                  es: 'Vale en todos sus proyectos y nadie más lo recibe. Un servidor MCP a prueba va en ~/.claude.json.',
                  en: 'It applies in all your projects and nobody else gets it. An MCP server you are trying out goes in ~/.claude.json.',
                },
              },
              {
                id: 'mcp',
                label: {
                  es: '.mcp.json, en la raíz',
                  en: '.mcp.json, at the root',
                },
                note: {
                  es: 'El archivo viaja con git y pide la clave con una variable de entorno. Cada persona pone la suya en su computadora.',
                  en: 'The file travels with git and asks for the key through an environment variable. Each person sets their own on their computer.',
                },
              },
              {
                id: 'skill',
                label: {
                  es: 'Un comando o una skill, en .claude/',
                  en: 'A command or a skill, in .claude/',
                },
                note: {
                  es: 'Los pasos se cargan cuando hacen falta, y no ocupan lugar en las demás sesiones.',
                  en: 'The steps load when they are needed, and take up no room in the other sessions.',
                },
              },
              {
                id: 'deny',
                label: {
                  es: 'Una regla deny, en .claude/settings.json',
                  en: 'A deny rule, in .claude/settings.json',
                },
                note: {
                  es: 'Claude Code rechaza la edición, aunque Claude la intente.',
                  en: 'Claude Code refuses the edit, even if Claude tries it.',
                },
              },
              {
                id: 'hook',
                label: {
                  es: 'Un hook, en .claude/settings.json',
                  en: 'A hook, in .claude/settings.json',
                },
                note: {
                  es: 'Claude Code ejecuta el comando después de cada edición, sin que Claude tenga que acordarse.',
                  en: 'Claude Code runs the command after every edit, and Claude doesn’t have to remember.',
                },
              },
              {
                id: 'path-rule',
                label: {
                  es: 'Una regla con paths, en .claude/rules/',
                  en: 'A rule with paths, in .claude/rules/',
                },
                note: {
                  es: 'Se carga cuando Claude trabaja con un archivo que coincide, esté en la carpeta que esté.',
                  en: 'It loads when Claude works with a matching file, whatever folder it is in.',
                },
              },
              {
                id: 'claude-md',
                label: {
                  es: 'CLAUDE.md, en la raíz',
                  en: 'CLAUDE.md, at the root',
                },
                note: {
                  es: 'Se carga en todas las sesiones, así que guarda solo lo que vale para todo el trabajo.',
                  en: 'It loads in every session, so it holds only what applies to all the work.',
                },
              },
            ],
            cases: [
              {
                id: 'cents',
                text: {
                  es: 'Los montos se guardan en centavos, sin decimales, en todo el código',
                  en: 'Amounts are stored in cents, with no decimals, in all the code',
                },
                path: [
                  {
                    question: 'who',
                    answer: 'team',
                    why: {
                      es: 'Lo necesita cualquiera que escriba código de la aplicación.',
                      en: 'Anybody who writes code for the app needs it.',
                    },
                  },
                  {
                    question: 'kind',
                    answer: 'standard',
                    why: {
                      es: 'Dice cómo debe quedar el código.',
                      en: 'It says what the code should look like.',
                    },
                  },
                  {
                    question: 'firm',
                    answer: 'know',
                    why: {
                      es: 'Es una guía para escribir. Si una vez falla, se ve en la revisión y se corrige.',
                      en: 'It is guidance for writing. If it fails once, the review shows it and it gets fixed.',
                    },
                  },
                  {
                    question: 'files',
                    answer: 'all',
                    why: {
                      es: 'Hay montos en las pantallas, en el servidor y en las pruebas.',
                      en: 'There are amounts on the screens, on the server and in the tests.',
                    },
                  },
                ],
              },
              {
                id: 'applied',
                text: {
                  es: 'La carpeta migrations/applied guarda cambios que la base de datos ya tiene. Nadie la edita',
                  en: 'The migrations/applied folder holds changes the database already has. Nobody edits it',
                },
                path: [
                  {
                    question: 'who',
                    answer: 'team',
                    why: {
                      es: 'La base de datos es una sola para todos.',
                      en: 'Everybody shares one database.',
                    },
                  },
                  {
                    question: 'kind',
                    answer: 'standard',
                    why: {
                      es: 'Es un límite de trabajo, no una tarea.',
                      en: 'It is a limit on the work, not a task.',
                    },
                  },
                  {
                    question: 'firm',
                    answer: 'never',
                    why: {
                      es: 'Una sola edición deja el código distinto de la base de datos. Una instrucción la hace menos probable y no la impide.',
                      en: 'A single edit leaves the code different from the database. An instruction makes it less likely and doesn’t prevent it.',
                    },
                  },
                ],
              },
              {
                id: 'new-fare',
                text: {
                  es: 'Crear una tarifa lleva nueve pasos, y alguien lo hace unas dos veces al mes',
                  en: 'Creating a fare takes nine steps, and somebody does it about twice a month',
                },
                path: [
                  {
                    question: 'who',
                    answer: 'team',
                    why: {
                      es: 'Le puede tocar a cualquiera.',
                      en: 'It can be anybody’s turn.',
                    },
                  },
                  {
                    question: 'kind',
                    answer: 'steps',
                    why: {
                      es: 'Son pasos para un trabajo concreto, y el resto del mes no hacen falta.',
                      en: 'They are steps for one specific job, and nobody needs them the rest of the month.',
                    },
                  },
                ],
              },
              {
                id: 'tasks',
                text: {
                  es: 'Claude tiene que leer las tareas del equipo, que están en otro programa',
                  en: 'Claude has to read the team’s tasks, which are in another program',
                },
                path: [
                  {
                    question: 'who',
                    answer: 'team',
                    why: {
                      es: 'Todos trabajan con la misma lista de tareas.',
                      en: 'Everybody works from the same list of tasks.',
                    },
                  },
                  {
                    question: 'kind',
                    answer: 'access',
                    why: {
                      es: 'Las tareas están fuera del repositorio, y hace falta una herramienta para llegar a ellas.',
                      en: 'The tasks are outside the repository, and it takes a tool to reach them.',
                    },
                  },
                ],
              },
              {
                id: 'tests',
                text: {
                  es: 'Las pruebas usan las tarjetas de ejemplo. Los archivos .test.ts están junto al código, en 14 carpetas',
                  en: 'Tests use the sample cards. The .test.ts files sit next to the code, in 14 folders',
                },
                path: [
                  {
                    question: 'who',
                    answer: 'team',
                    why: {
                      es: 'Todos escriben pruebas.',
                      en: 'Everybody writes tests.',
                    },
                  },
                  {
                    question: 'kind',
                    answer: 'standard',
                    why: {
                      es: 'Dice con qué datos se escribe una prueba.',
                      en: 'It says which data a test is written with.',
                    },
                  },
                  {
                    question: 'firm',
                    answer: 'know',
                    why: {
                      es: 'Claude la aplica al escribir. Una prueba con otros datos se corrige.',
                      en: 'Claude applies it while writing. A test with other data can be fixed.',
                    },
                  },
                  {
                    question: 'files',
                    answer: 'some',
                    why: {
                      es: 'Un patrón por nombre los alcanza a todos. Un CLAUDE.md por carpeta serían 14 copias.',
                      en: 'A pattern on the name reaches them all. One CLAUDE.md per folder would mean 14 copies.',
                    },
                  },
                ],
              },
              {
                id: 'format',
                text: {
                  es: 'Cada archivo que Claude edita tiene que pasar por el programa de formato',
                  en: 'Every file Claude edits has to go through the formatter',
                },
                path: [
                  {
                    question: 'who',
                    answer: 'team',
                    why: {
                      es: 'Si cada uno formatea a su manera, los cambios se llenan de espacios.',
                      en: 'If everybody formats their own way, the changes fill up with spaces.',
                    },
                  },
                  {
                    question: 'kind',
                    answer: 'standard',
                    why: {
                      es: 'Acompaña a todas las tareas, en lugar de ser una.',
                      en: 'It goes along with every task instead of being one.',
                    },
                  },
                  {
                    question: 'firm',
                    answer: 'always',
                    why: {
                      es: 'Es la misma acción después de cada edición. No hace falta que Claude decida.',
                      en: 'It is the same action after every edit. Claude doesn’t need to decide anything.',
                    },
                  },
                ],
              },
              {
                id: 'step-by-step',
                text: {
                  es: 'Jimena quiere que Claude le explique cada cambio paso a paso. A los demás les estorba',
                  en: 'Jimena wants Claude to explain every change step by step. The others find it a nuisance',
                },
                path: [
                  {
                    question: 'who',
                    answer: 'one',
                    why: {
                      es: 'Es un gusto de Jimena. En el repositorio les llegaría a todos.',
                      en: 'It is Jimena’s preference. In the repository it would reach everybody.',
                    },
                  },
                ],
              },
            ],
            finding: {
              es: 'La norma de los centavos y la de la carpeta se escriben con una frase parecida y acaban en lugares distintos. Un descuido en la primera se corrige. En la segunda ya hizo el daño, y por eso la asegura Claude Code.',
              en: 'The rule about cents and the one about the folder can be written in a similar sentence, and they end up in different places. A slip in the first can be fixed. In the second the damage is done, so Claude Code enforces it.',
            },
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Así quedó el repositorio. `readers/` es el programa de los lectores de tarjetas de los buses, y su `CLAUDE.md` tiene las normas de esa sola carpeta. La regla de las pruebas usa un patrón (glob) porque sus archivos están en muchas.[^cc-memory]',
            en: 'This is how the repository ended up. `readers/` is the program in the buses’ card readers, and its `CLAUDE.md` has the standards of that one folder. The rule for tests uses a glob pattern (patrón) because its files are in many folders.[^cc-memory]',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'La configuración de Claude Code que recibe quien clona el repositorio',
            en: 'The Claude Code setup that anybody who clones the repository gets',
          },
          code: {
            es: `.
├── CLAUDE.md             # normas para todo el código
├── REVIEW.md             # criterios que valen solo al revisar
├── .mcp.json             # tareas y tarifas, con \${TASKS_TOKEN}
├── readers/
│   └── CLAUDE.md         # normas de esta carpeta
└── .claude/
    ├── settings.json     # la regla deny y el hook de formato
    ├── rules/
    │   └── tests.md      # paths: ["**/*.test.ts"]
    ├── commands/
    │   └── new-fare.md   # los nueve pasos
    └── skills/
        └── trace-fare/
            └── SKILL.md  # context: fork`,
            en: `.
├── CLAUDE.md             # standards for all the code
├── REVIEW.md             # criteria that apply only to reviews
├── .mcp.json             # tasks and fares, with \${TASKS_TOKEN}
├── readers/
│   └── CLAUDE.md         # standards for this folder
└── .claude/
    ├── settings.json     # the deny rule and the format hook
    ├── rules/
    │   └── tests.md      # paths: ["**/*.test.ts"]
    ├── commands/
    │   └── new-fare.md   # the nine steps
    └── skills/
        └── trace-fare/
            └── SKILL.md  # context: fork`,
          },
          highlight: [4, 6, 10, 15],
        },
        {
          kind: 'list',
          ordered: false,
          items: [
            {
              es: '`CLAUDE.md` de una carpeta: si necesita normas que están en otro archivo, las trae con `@` y la ruta, lo que la guía llama `@import`.[^ccar-f-guide]',
              en: 'A folder’s `CLAUDE.md`: if it needs standards that are in another file, it brings them in with `@` and the path, which the guide calls `@import`.[^ccar-f-guide]',
            },
            {
              es: '`rules/`: sin `paths`, una regla se carga en todas las sesiones. Así se divide por temas un `CLAUDE.md` largo.[^cc-memory]',
              en: '`rules/`: without `paths`, a rule loads in every session. That is how a long `CLAUDE.md` is split by topic.[^cc-memory]',
            },
            {
              es: '`.mcp.json`: pide el token con `${TASKS_TOKEN}`, y cada persona define el valor en su computadora.[^cc-mcp] El servidor de tareas es de la comunidad, porque esa integración es estándar, y el de tarifas lo escribió el equipo. Claude tiene a la vez las herramientas de los dos.[^ccar-f-guide]',
              en: '`.mcp.json`: it asks for the token with `${TASKS_TOKEN}`, and each person sets the value on their computer.[^cc-mcp] The tasks server comes from the community, because that integration is a standard one, and the team wrote the one for fares. Claude has the tools of both at the same time.[^ccar-f-guide]',
            },
            {
              es: 'El servidor de tarifas: ofrece un catálogo de zonas como recurso (resource), y Claude ve qué hay sin gastar llamadas en averiguarlo. También tiene la herramienta `find_fare`. Claude prefería Grep, hasta que la descripción de `find_fare` detalló qué busca y qué devuelve.[^ccar-f-guide]',
              en: 'The fares server: it offers a catalog of zones as a resource (recurso), and Claude sees what there is without spending calls to find out. It also has the `find_fare` tool. Claude preferred Grep, until the description of `find_fare` detailed what it looks for and what it returns.[^ccar-f-guide]',
            },
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'La skill `/trace-fare` sigue una tarifa por decenas de archivos. Con `context: fork` trabaja en un subagente, un agente con su propia conversación, y a la principal vuelve solo el resultado.[^cc-skills] Para la guía, `argument-hint` avisa qué dato espera la skill y `allowed-tools` limita sus herramientas.[^ccar-f-guide] Hoy `allowed-tools` solo evita que Claude pida permiso para las de la lista.[^cc-skills] Lo personal queda en la computadora de cada uno: una variante de la skill, con otro nombre, en `~/.claude/skills/`, y un servidor a prueba en `~/.claude.json`.[^ccar-f-guide]',
            en: 'The `/trace-fare` skill follows a fare through dozens of files. With `context: fork` it works in a subagent, an agent with its own conversation, and only the result comes back to the main one.[^cc-skills] For the guide, `argument-hint` shows which value the skill expects and `allowed-tools` limits its tools.[^ccar-f-guide] Today `allowed-tools` only saves Claude from asking permission for the ones on the list.[^cc-skills] What is personal stays on each person’s computer: a variant of the skill, under another name, in `~/.claude/skills/`, and a server being tried out in `~/.claude.json`.[^ccar-f-guide]',
          },
        },
      ],
    },
    {
      id: 'investigate-and-decide',
      title: {
        es: 'Investigue, anote y decida antes de editar',
        en: 'Investigate, take notes and decide before you edit',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'El primer encargo de Aitana fue el transbordo gratis: quien paga un segundo viaje antes de 90 minutos no paga otra vez. Claude abrió 60 archivos en la conversación principal. Al comienzo nombraba `FareLedger`, la clase que guarda cada cobro. Dos horas después hablaba de «lo habitual en sistemas de pago» y proponía escribir una clase que ya existía. Según la guía, es la señal de una [[context-window|ventana de contexto]] (context window) llena de búsquedas viejas: Claude habla de «patrones típicos» en lugar de las clases que encontró.[^ccar-f-guide]',
            en: 'Aitana’s first assignment was free transfers: anybody who pays for a second trip within 90 minutes doesn’t pay again. Claude opened 60 files in the main conversation. At first it named `FareLedger`, the class that stores every charge. Two hours later it was talking about “what is usual in payment systems” and proposing to write a class that already existed. According to the guide, that is the sign of a [[context-window|context window]] (ventana de contexto) full of old searches: Claude talks about “typical patterns” instead of the classes it found.[^ccar-f-guide]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Aitana empezó otra vez, con una pista: el mensaje «Saldo insuficiente». Grep, que busca dentro de los archivos, encontró dónde está, y desde ahí Claude siguió los imports con Read. Vio que `fares/index.ts` vuelve a exportar `calcFare` con el nombre `priceFor`, así que buscó los dos. Glob responde otra pregunta: qué archivos tienen cierto nombre, como `**/*.fare.json`.[^ccar-f-guide]',
            en: 'Aitana started again, with a clue: the message “Insufficient balance”. Grep, which searches inside files, found where it is, and from there Claude followed the imports with Read. It saw that `fares/index.ts` exports `calcFare` again under the name `priceFor`, so it searched for both. Glob answers another question: which files have a certain name, such as `**/*.fare.json`.[^ccar-f-guide]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Las búsquedas con cientos de resultados fueron a Explore, un subagente que busca en su propia ventana y devuelve un resumen.[^cc-sub-agents] Cada encargo llevaba una pregunta concreta, como «¿qué código lee el saldo de la tarjeta?», y lo que ya se sabía. Lo confirmado quedó en un [[scratchpad|archivo de notas]] (scratchpad file), que Claude vuelve a leer antes de contestar. Mire lo que falta en las últimas tres líneas.',
            en: 'The searches with hundreds of results went to Explore, a subagent that searches in its own window and returns a summary.[^cc-sub-agents] Each brief had a specific question, such as “what code reads the card’s balance?”, and what was already known. What was confirmed went into a [[scratchpad|scratchpad file]] (archivo de notas), which Claude reads again before it answers. Look at what is missing in the last three lines.',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'notes/transfers.md, las notas de la exploración',
            en: 'notes/transfers.md, the notes from the exploration',
          },
          code: {
            es: `# Transbordo gratis: lo confirmado
- FareLedger (fares/ledger.ts) guarda cada cobro, en centavos.
- priceFor es calcFare con otro nombre (fares/index.ts).
- Cada cobro lleva la hora en que se pagó (fares/charge.ts).
- Falta decidir quién reconoce el transbordo:
  A. El lector del bus, al momento. Hay que actualizar 1,900.
  B. El servidor, cada noche. Devuelve el cobro de más.`,
            en: `# Free transfers: what is confirmed
- FareLedger (fares/ledger.ts) stores every charge, in cents.
- priceFor is calcFare under another name (fares/index.ts).
- Every charge has the time it was paid (fares/charge.ts).
- Still to decide, who recognizes the transfer:
  A. The bus reader, on the spot. 1,900 of them need an update.
  B. The server, every night. It refunds the extra charge.`,
          },
          highlight: [5, 6, 7],
        },
        {
          kind: 'text',
          body: {
            es: 'Son dos caminos válidos, y cada uno pide una infraestructura distinta. Para eso está el [[plan-mode|modo plan]] (plan mode): Claude explora y propone, y el equipo aprueba antes de la primera edición.[^ccar-f-guide][^cc-permission-modes] La guía también lo pide para cambios de arquitectura o de muchos archivos.[^ccar-f-guide] El equipo eligió el servidor, y Claude ejecutó el plan.',
            en: 'These are two valid ways, and each needs different infrastructure. That is what [[plan-mode|plan mode]] (modo plan) is for: Claude explores and proposes, and the team approves before the first edit.[^ccar-f-guide][^cc-permission-modes] The guide also asks for it in changes to the architecture or to many files.[^ccar-f-guide] The team chose the server, and Claude carried out the plan.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Esa tarde apareció una tarifa negativa, porque a una función conocida le faltaba una comprobación. Ese arreglo se hizo directamente (direct execution): no quedaba nada por decidir. Edit cambia un texto que aparece una sola vez. Si está repetido, Claude envía uno más largo,[^cc-tools-reference] y si ninguno es único, la guía da otra salida: leer el archivo con Read y escribirlo entero con Write.[^ccar-f-guide]',
            en: 'That afternoon a negative fare turned up, because a known function was missing a check. That fix was done directly (direct execution): there was nothing left to decide. Edit changes a text that appears only once. If it is repeated, Claude sends a longer one,[^cc-tools-reference] and if none is unique, the guide gives another way out: read the file with Read and write it whole with Write.[^ccar-f-guide]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Antes de ejecutar el plan, Aitana había escrito `/compact`, que cambia la conversación por un resumen y libera espacio.[^cc-context-window] Los detalles que el resumen pudiera perder ya estaban en las notas. Si varios agentes exploran a la vez, cada uno guarda además su estado en un lugar conocido. Después de un corte, el coordinador carga el manifiesto (manifest), la lista de esos estados, y los pone en los encargos.[^ccar-f-guide]',
            en: 'Before the plan was carried out, Aitana had typed `/compact`, which replaces the conversation with a summary and frees up space.[^cc-context-window] Any details the summary might lose were already in the notes. If several agents explore at once, each one also saves its state in a known place. After a crash, the coordinator loads the manifest (manifiesto), the list of those states, and puts them in the briefs.[^ccar-f-guide]',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-rounding-order',
            type: 'single',
            objective: 'explore-and-plan',
            prompt: {
              es: 'Telar Rojo vende alfombras en seis países y quiere redondear los precios de una sola manera. Hay dos posibles, y cada una cambia lo que paga el cliente. La función que redondea se exporta con dos nombres y la usan unos 40 archivos. Buscarla devuelve cientos de líneas. ¿Qué orden conviene con Claude Code?',
              en: 'Telar Rojo sells rugs in six countries and wants to round prices in a single way. There are two possible ones, and each changes what the customer pays. The rounding function is exported under two names, and about 40 files use it. Searching for it returns hundreds of lines. Which order fits best with Claude Code?',
            },
            options: [
              {
                id: 'explore-plan-edit',
                text: {
                  es: 'Explore busca los dos nombres, el equipo elige la manera en modo plan y después Claude edita.',
                  en: 'Explore searches for both names, the team chooses the way in plan mode, and then Claude edits.',
                },
                correct: true,
                why: {
                  es: 'Queda una decisión que afecta a los clientes, y el modo plan la pone antes de la primera edición. Explore deja fuera de la conversación los cientos de líneas y devuelve la lista de usos.',
                  en: 'There is a decision left that affects customers, and plan mode puts it before the first edit. Explore keeps the hundreds of lines out of the conversation and returns the list of uses.',
                },
              },
              {
                id: 'edit-then-plan',
                text: {
                  es: 'Claude edita archivo por archivo, corre las pruebas y pasa a modo plan si algo se complica.',
                  en: 'Claude edits file by file, runs the tests, and switches to plan mode if something gets complicated.',
                },
                correct: false,
                why: {
                  es: 'Lo difícil se sabe desde el comienzo: hay dos maneras válidas y 40 archivos. Planear a mitad de camino obligaría a rehacer lo que se editó con la otra manera.',
                  en: 'The hard part is known from the start: there are two valid ways and 40 files. Planning halfway would mean redoing what was edited the other way.',
                },
              },
              {
                id: 'read-everything',
                text: {
                  es: 'Claude lee los 40 archivos en la conversación principal, propone un plan y edita al aprobarse.',
                  en: 'Claude reads the 40 files in the main conversation, proposes a plan, and edits once it is approved.',
                },
                correct: false,
                why: {
                  es: 'La lectura llena la ventana de contexto antes de diseñar el cambio. El plan llega a tiempo, pero la búsqueda cabía en un subagente que devolviera un resumen.',
                  en: 'The reading fills the context window before the change is designed. The plan comes in time, but the search could have gone to a subagent that returns a summary.',
                },
              },
              {
                id: 'explore-edit',
                text: {
                  es: 'Explore busca los dos nombres y Claude edita cada archivo con la manera más usada hoy.',
                  en: 'Explore searches for both names, and Claude edits each file with the way most used today.',
                },
                correct: false,
                why: {
                  es: 'La costumbre tomaría una decisión que le toca al equipo, porque cambia lo que paga cada cliente. El inventario está bien hecho y falta elegir antes de editar.',
                  en: 'Habit would make a decision that belongs to the team, because it changes what each customer pays. The inventory is well done, and the choice is missing before the edits.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'nobody-at-the-keyboard',
      title: {
        es: 'En el pipeline no hay nadie que conteste',
        en: 'Nobody is there to answer in the pipeline',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'El equipo quería que Claude propusiera pruebas para cada pull request, la propuesta de un cambio que alguien revisa antes de unirlo al proyecto. Eso ocurre en el pipeline de integración continua (continuous integration, CI), los pasos que una máquina ejecuta sola con cada cambio. Alguien había dejado ahí un comando, y no había servido ni una vez.',
            en: 'The team wanted Claude to propose tests for every pull request, a proposed change that somebody reviews before it joins the project. That happens in the continuous integration (CI, integración continua) pipeline, the steps a machine runs by itself with every change. Somebody had left a command there, and it hadn’t worked even once.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Repárelo en el laboratorio. Tres de los cuatro problemas ya traen puesta una pieza que suena bien y no alcanza. Cambie una por vez y mire hasta dónde llega cada corrida. Una vuelta (turn) es una respuesta de Claude con las llamadas a herramientas que hace, y un esquema (JSON Schema) dice qué campos lleva la respuesta.',
            en: 'Repair it in the lab. Three of the four problems already come with a piece that sounds right and isn’t enough. Change one at a time and watch how far each run gets. A turn (vuelta) is one response from Claude with the tool calls it makes, and a JSON Schema (esquema) says which fields the answer has.',
          },
        },
        {
          kind: 'lab',
          lab: {
            id: 'command-run',
            story: {
              es: 'El equipo de Jimena hace una aplicación para pagar el transporte público. Alguien dejó este comando en el pipeline: propone pruebas para cada pull request, y un script las comenta. Hasta ahora no ha servido para ninguna.',
              en: 'Jimena’s team builds an app for paying on public transport. Somebody left this command in the pipeline: it proposes tests for each pull request, and a script posts them. So far it has worked for none of them.',
            },
            file: 'change.diff',
            prompt: {
              es: 'Proponga pruebas para este cambio.',
              en: 'Propose tests for this change.',
            },
            problems: [
              {
                id: 'start',
                says: {
                  es: 'El trabajo se queda quieto hasta que alguien lo cancela.',
                  en: 'The job sits still until somebody cancels it.',
                },
                start: 'mode',
                options: [
                  {
                    id: 'mode',
                    label: {
                      es: 'Negar lo que pediría permiso',
                      en: 'Deny what would need permission',
                    },
                    adds: {
                      flags: ['--permission-mode dontAsk'],
                    },
                    why: {
                      es: 'Ese modo decide qué pasa con los permisos. La sesión sigue siendo interactiva, así que espera a que alguien escriba.',
                      en: 'That mode decides what happens with permissions. The session is still interactive, so it waits for somebody to type.',
                    },
                  },
                  {
                    id: 'timeout',
                    label: {
                      es: 'Cortar a los 10 minutos',
                      en: 'Cut it off after 10 minutes',
                    },
                    adds: {
                      before: 'timeout 10m',
                    },
                    why: {
                      es: 'El trabajo termina, pero sin una sola prueba. Durante los 10 minutos la sesión esperó a una persona.',
                      en: 'The job ends, but without a single test. For those 10 minutes the session was waiting for a person.',
                    },
                  },
                  {
                    id: 'print',
                    label: {
                      es: 'Responder y salir, sin sesión',
                      en: 'Answer and exit, with no session',
                    },
                    adds: {
                      flags: ['-p'],
                    },
                    why: {
                      es: 'Con -p no se abre una sesión. Claude Code hace el trabajo, escribe la respuesta y termina, aunque no haya nadie al teclado.',
                      en: 'With -p no session opens. Claude Code does the work, prints the answer and exits, even with nobody at the keyboard.',
                    },
                  },
                ],
              },
              {
                id: 'limits',
                says: {
                  es: 'El tope corta corridas que iban bien. Sin tope, una no termina nunca.',
                  en: 'The cap cuts off runs that were going well. With no cap, one never ends.',
                },
                start: 'low',
                options: [
                  {
                    id: 'caps',
                    label: {
                      es: 'Topes de 25 vueltas y 2 dólares',
                      en: 'Caps of 25 turns and $2',
                    },
                    adds: {
                      flags: ['--max-turns 25', '--max-budget-usd 2.00'],
                    },
                    why: {
                      es: 'Las normales terminan. La de 90 archivos gasta más en cada vuelta y llega antes al tope de dinero, que la detiene con un error.',
                      en: 'The normal ones finish. The one with 90 files spends more on each turn and reaches the money cap first, which stops it with an error.',
                    },
                  },
                  {
                    id: 'low',
                    label: {
                      es: 'Un tope de 4 vueltas',
                      en: 'A cap of 4 turns',
                    },
                    adds: {
                      flags: ['--max-turns 4'],
                    },
                    why: {
                      es: 'Cuatro vueltas no alcanzan. Las corridas normales necesitan 9 y 8, y el tope las corta antes de que den la respuesta.',
                      en: 'Four turns are not enough. The normal runs need 9 and 8, and the cap cuts them off before they give their answer.',
                    },
                  },
                  {
                    id: 'ask',
                    label: {
                      es: 'Una frase en el prompt',
                      en: 'A sentence in the prompt',
                    },
                    adds: {
                      sentence: {
                        es: 'No gaste más de 2 dólares.',
                        en: 'Do not spend more than $2.',
                      },
                    },
                    why: {
                      es: 'La frase no detiene nada. La corrida que abre archivo tras archivo sigue, aunque pase de los 2 dólares.',
                      en: 'The sentence stops nothing. The run that opens file after file goes on, even when it passes $2.',
                    },
                  },
                ],
              },
              {
                id: 'output',
                says: {
                  es: 'El script recibe un JSON y aun así no encuentra las pruebas.',
                  en: 'The script gets JSON and still cannot find the tests.',
                },
                start: 'json',
                options: [
                  {
                    id: 'json',
                    label: {
                      es: 'La respuesta dentro de un JSON',
                      en: 'The answer inside a JSON object',
                    },
                    adds: {
                      flags: ['--output-format json'],
                    },
                    why: {
                      es: 'Es JSON, pero las pruebas vienen como un solo texto en el campo result. El script tendría que interpretar frases.',
                      en: 'It is JSON, but the tests come as one text in the result field. The script would have to parse sentences.',
                    },
                  },
                  {
                    id: 'schema',
                    label: {
                      es: 'JSON con los campos que usted pide',
                      en: 'JSON with the fields you ask for',
                    },
                    adds: {
                      flags: [
                        '--output-format json',
                        '--json-schema "$(cat schema.json)"',
                      ],
                    },
                    why: {
                      es: 'El esquema dice qué campos trae cada prueba: archivo, línea y caso. Claude Code valida la respuesta contra él y la entrega en structured_output.',
                      en: 'The schema says which fields each test has: file, line and case. Claude Code validates the answer against it and returns it in structured_output.',
                    },
                  },
                  {
                    id: 'stream',
                    label: {
                      es: 'Recibir los eventos uno por uno',
                      en: 'Receive the events one by one',
                    },
                    adds: {
                      flags: ['--output-format stream-json --verbose'],
                    },
                    why: {
                      es: 'Llega un objeto JSON por cada evento. Sirve para seguir la corrida en vivo, pero las pruebas siguen siendo texto.',
                      en: 'One JSON object arrives for each event. It helps to follow the run live, but the tests are still text.',
                    },
                  },
                ],
              },
              {
                id: 'context',
                says: {
                  es: 'Claude propone pruebas que el equipo ya tiene.',
                  en: 'Claude proposes tests the team already has.',
                },
                options: [
                  {
                    id: 'few',
                    label: {
                      es: 'Pedir menos pruebas',
                      en: 'Ask for fewer tests',
                    },
                    adds: {
                      sentence: {
                        es: 'Proponga solo las tres mejores.',
                        en: 'Propose only the three best.',
                      },
                    },
                    why: {
                      es: 'Son menos, pero salen sin mirar las que ya existen. Las repetidas pueden quedar entre las tres.',
                      en: 'There are fewer, but they come without looking at the ones that exist. The repeated ones can be among the three.',
                    },
                  },
                  {
                    id: 'tests',
                    label: {
                      es: 'Darle las pruebas que ya existen',
                      en: 'Give it the existing tests',
                    },
                    adds: {
                      file: 'tests/fares.test.ts',
                      sentence: {
                        es: 'Proponga solo casos que esas pruebas no cubren.',
                        en: 'Propose only cases those tests do not cover.',
                      },
                    },
                    why: {
                      es: 'Con las pruebas a la vista, Claude compara y propone solo el caso que falta.',
                      en: 'With the tests in front of it, Claude compares and proposes only the case that is missing.',
                    },
                  },
                  {
                    id: 'ask',
                    label: {
                      es: 'Prohibir las repetidas',
                      en: 'Forbid repeated ones',
                    },
                    adds: {
                      sentence: {
                        es: 'No proponga pruebas repetidas.',
                        en: 'Do not propose repeated tests.',
                      },
                    },
                    why: {
                      es: 'La frase no le dice cuáles existen. Claude tendría que buscarlas, y nada asegura que las encuentre todas.',
                      en: 'The sentence does not say which ones exist. Claude would have to look for them, and nothing guarantees that it finds them all.',
                    },
                  },
                ],
              },
            ],
            runs: [
              {
                id: 'transfer',
                name: {
                  es: 'Transbordo gratis',
                  en: 'Free transfers',
                },
                turns: 9,
                turnCost: 0.08,
                fresh: 2,
                known: 0,
              },
              {
                id: 'student',
                name: {
                  es: 'Tarifa de estudiante',
                  en: 'Student fare',
                },
                turns: 8,
                turnCost: 0.08,
                fresh: 1,
                known: 2,
              },
              {
                id: 'wide',
                name: {
                  es: 'Cambio en 90 archivos',
                  en: 'A change in 90 files',
                },
                turnCost: 0.18,
                fresh: 0,
                known: 0,
              },
            ],
            finding: {
              es: 'Cada problema se arregló con una pieza del comando: -p quitó la espera, los topes detuvieron solo la corrida que no terminaba, el esquema le dio campos al script y el archivo de pruebas evitó las repetidas.',
              en: 'Each problem was fixed by one piece of the command: -p removed the wait, the caps stopped only the run that never ended, the schema gave the script its fields, and the test file avoided repeats.',
            },
          },
        },
        {
          kind: 'text',
          body: {
            es: '`--permission-mode dontAsk` decide sobre los permisos, y la sesión seguía esperando a que alguien escribiera. Con `-p`, Claude Code hace el trabajo, escribe la respuesta y termina.[^cc-headless]',
            en: '`--permission-mode dontAsk` decides about permissions, and the session was still waiting for somebody to type. With `-p`, Claude Code does the work, prints the answer and exits.[^cc-headless]',
          },
        },
        {
          kind: 'callout',
          tone: 'exam',
          title: {
            es: 'Si un trabajo espera a alguien, falta -p',
            en: 'If a job waits for somebody, -p is missing',
          },
          body: {
            es: 'Es la respuesta de la guía.[^ccar-f-guide] Hoy, según la versión y la terminal, un comando sin `-p` también puede detenerse con un error o correr solo.[^cc-errors] Con `-p`, el trabajo no espera a nadie en ninguna máquina.',
            en: 'That is the guide’s answer.[^ccar-f-guide] Today, depending on the version and the terminal, a command without `-p` can also stop with an error or run by itself.[^cc-errors] With `-p`, the job waits for nobody on any machine.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Con el esquema, las pruebas llegan en el campo `structured_output`, y el script toma de ahí el archivo, la línea y el caso de cada una.[^cc-headless]',
            en: 'With the schema, the tests arrive in the `structured_output` field, and the script takes the file, the line and the case of each one from there.[^cc-headless]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Una corrida que llega a un tope termina con un error y sin respuesta final.[^sdk-agent-loop] El script tiene que fallar también, en lugar de anotar «sin propuestas». En el laboratorio, la de 90 archivos se detuvo en 2.16 dólares con un tope de 2, porque Claude Code compara el gasto con el tope después de cada respuesta.[^sdk-agent-loop]',
            en: 'A run that reaches a cap ends with an error and no final answer.[^sdk-agent-loop] The script has to fail too, instead of writing down “no proposals”. In the lab, the one with 90 files stopped at $2.16 with a cap of $2, because Claude Code compares the spending with the cap after each response.[^sdk-agent-loop]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Las propuestas mejoraron otra vez cuando `CLAUDE.md` explicó qué pruebas valen la pena y qué tarjetas de ejemplo (fixtures) hay.[^ccar-f-guide] En el pipeline, Claude recibe el archivo del repositorio, no el personal de Jimena. Lo que vale para una sola corrida va en `--append-system-prompt`, que suma texto a las instrucciones de Claude Code. `--system-prompt` las reemplaza todas.[^cc-cli-reference]',
            en: 'The proposals got better again when `CLAUDE.md` explained which tests are worth writing and which sample cards (fixtures) there are.[^ccar-f-guide] In the pipeline, Claude gets the repository’s file, not Jimena’s personal one. What applies to a single run goes in `--append-system-prompt`, which adds text to Claude Code’s instructions. `--system-prompt` replaces them all.[^cc-cli-reference]',
          },
        },
      ],
    },
    {
      id: 'another-session-reviews',
      title: {
        es: 'Revisa una sesión que no escribió el código',
        en: 'The review goes to a session that didn’t write the code',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Con el transbordo gratis terminado, Aitana le pidió a esa misma sesión que revisara su trabajo. «Todo correcto», contestó Claude. El primer fin de semana llegaron quejas de gente que había pagado dos veces. Los lectores de los buses escriben la hora local y la aplicación del teléfono, la hora universal (UTC). Un viaje pagado en el lector y otro en el teléfono parecían estar a horas de distancia.',
            en: 'With free transfers finished, Aitana asked that same session to review its work. “All correct,” Claude answered. The first weekend brought complaints from people who had paid twice. The readers on the buses write local time, and the phone app writes universal time (UTC). One trip paid at the reader and another on the phone looked hours apart.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Claude había supuesto que todas las horas venían iguales. La sesión que escribió el código conserva ese razonamiento y cuestiona menos sus decisiones. Pedirle más crítica, o darle más razonamiento (extended thinking), sirve menos que una instancia independiente (independent review instance).[^ccar-f-guide] La del equipo es otra corrida de `claude -p`, que recibe el cambio y los criterios. Retomar la sesión con `--resume`, o bifurcarla (fork), le llevaría al revisor toda esa historia.[^cc-sessions]',
            en: 'Claude had assumed that every time came in the same form. The session that wrote the code keeps that reasoning and questions its decisions less. Asking it to be more critical, or giving it extended thinking (más razonamiento), helps less than an independent review instance (instancia independiente).[^ccar-f-guide] The team’s is another `claude -p` run, which gets the change and the criteria. Resuming the session with `--resume`, or forking it (bifurcar), would carry all that history over to the reviewer.[^cc-sessions]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El cambio tocaba 31 archivos. En una sola pasada, Claude puede revisar unos a fondo y otros por encima, y aprobar en uno lo que critica en otro.[^ccar-f-guide] El equipo la dividió. La primera parte ve un archivo por vez y la segunda, el cambio completo con lo ya encontrado. Las líneas marcadas muestran qué recibe cada una. La segunda encontró el error de las horas, que no se veía en ningún archivo por separado.',
            en: 'The change touched 31 files. In a single pass, Claude can review some in depth and skim others, and approve in one what it criticizes in another.[^ccar-f-guide] The team split the review. The first part sees one file at a time, and the second sees the whole change with what was already found. The marked lines show what each one gets. The second part found the bug with the times, which didn’t show in any file on its own.',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'review.sh, una pasada por archivo y otra entre archivos',
            en: 'review.sh, one pass per file and another across files',
          },
          code: {
            es: `set -euo pipefail

# 1. Los errores de cada archivo
while IFS= read -r file; do
  git diff origin/main...HEAD -- "$file" \\
    | claude -p "Busque errores dentro de este archivo." \\
      --append-system-prompt-file REVIEW.md \\
      --output-format json --json-schema "$(cat schema.json)" \\
      --max-turns 8 \\
    | jq -ce '.structured_output' >> findings.jsonl
done < changed-files.txt

# 2. Los datos que pasan de un archivo a otro
{ git diff origin/main...HEAD; cat findings.jsonl; } \\
  | claude -p "Siga los datos entre archivos. Una lo repetido." \\
    --append-system-prompt-file REVIEW.md \\
    --output-format json --json-schema "$(cat schema.json)" \\
    --max-turns 12 \\
  | jq -e '.structured_output' > review.json`,
            en: `set -euo pipefail

# 1. The bugs in each file
while IFS= read -r file; do
  git diff origin/main...HEAD -- "$file" \\
    | claude -p "Look for bugs inside this file." \\
      --append-system-prompt-file REVIEW.md \\
      --output-format json --json-schema "$(cat schema.json)" \\
      --max-turns 8 \\
    | jq -ce '.structured_output' >> findings.jsonl
done < changed-files.txt

# 2. The data that goes from one file to another
{ git diff origin/main...HEAD; cat findings.jsonl; } \\
  | claude -p "Follow the data across files. Merge repeats." \\
    --append-system-prompt-file REVIEW.md \\
    --output-format json --json-schema "$(cat schema.json)" \\
    --max-turns 12 \\
  | jq -e '.structured_output' > review.json`,
          },
          highlight: [5, 14],
        },
        {
          kind: 'text',
          body: {
            es: 'Cada hallazgo (finding) trae además la confianza (confidence) que Claude le da. El equipo la comparó con un mes de hallazgos ya revisados por una persona, y vio desde qué nivel acertaba casi siempre. Esos se comentan solos. Los demás van primero a una persona.[^ccar-f-guide]',
            en: 'Each finding (hallazgo) also brings the confidence (confianza) Claude gives it. The team compared it with a month of findings a person had already checked, and saw from which level it was almost always right. Those are posted automatically. The rest go to a person first.[^ccar-f-guide]',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-fork-reviewer',
            type: 'single',
            objective: 'review-apart',
            prompt: {
              es: 'Estampillas Roble subasta estampillas por internet. Ayer, una sesión de Claude Code escribió en tres horas las reglas para cerrar una subasta, con sus pruebas, y todas pasan. Hoy el equipo quiere que Claude busque los errores que esa sesión no vio. ¿Qué revisor conviene?',
              en: 'Estampillas Roble auctions stamps online. Yesterday a Claude Code session spent three hours writing the rules for closing an auction, with their tests, and they all pass. Today the team wants Claude to look for the bugs that session didn’t see. Which reviewer fits best?',
            },
            options: [
              {
                id: 'new-run',
                text: {
                  es: 'Una corrida nueva de `claude -p`, con el cambio y los criterios de revisión del equipo.',
                  en: 'A new `claude -p` run, with the change and the team’s review criteria.',
                },
                correct: true,
                why: {
                  es: 'Esa corrida no conoce las razones de la sesión de ayer, así que no da por buenas sus suposiciones. Con el cambio y los criterios tiene lo necesario para juzgarlo.',
                  en: 'That run doesn’t know the reasons of yesterday’s session, so it doesn’t take its assumptions for granted. The change and the criteria give it what it needs to judge.',
                },
              },
              {
                id: 'same-session-thinking',
                text: {
                  es: 'La sesión de ayer, con más razonamiento y la orden de dudar de cada decisión.',
                  en: 'Yesterday’s session, with extended thinking and the order to doubt every decision.',
                },
                correct: false,
                why: {
                  es: 'La orden cambia el tono, y el razonamiento de ayer sigue a la vista. Si una regla partió de una suposición falsa, esa sesión volverá a partir de ella.',
                  en: 'The order changes the tone, and yesterday’s reasoning is still in view. If a rule started from a false assumption, that session will start from it again.',
                },
              },
              {
                id: 'forked-session',
                text: {
                  es: 'Una bifurcación (fork) de la sesión de ayer, para no perder lo que sabe del código.',
                  en: 'A fork of yesterday’s session, so as not to lose what it knows about the code.',
                },
                correct: false,
                why: {
                  es: 'La bifurcación copia la conversación entera, con las suposiciones de ayer. Sirve para probar dos caminos desde un mismo punto, y aquí hace falta alguien que no estuvo.',
                  en: 'The fork copies the whole conversation, with yesterday’s assumptions. It is useful for trying two ways from the same point, and here you need somebody who wasn’t there.',
                },
              },
              {
                id: 'resumed-by-other',
                text: {
                  es: 'La sesión de ayer, retomada hoy en otra computadora por alguien que no participó en el cambio.',
                  en: 'Yesterday’s session, resumed today on another computer by somebody who took no part in the change.',
                },
                correct: false,
                why: {
                  es: 'Cambia quien escribe, y Claude conserva la misma historia. La independencia que falta es la del modelo que va a revisar.',
                  en: 'The person typing changes, and Claude keeps the same history. The independence that is missing is that of the model doing the review.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'comments-people-read',
      title: {
        es: 'Escriba qué se comenta y qué no',
        en: 'Write down what gets a comment and what doesn’t',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'En un mes, la revisión dejó 210 comentarios y el equipo descartó 150. Casi todos eran sobre nombres de variables. Uno avisaba que un reintento podía cobrar el viaje dos veces, y nadie lo abrió. Cuando una categoría da muchas [[false-positive|falsas alarmas]] (false positives), la gente deja de confiar también en las que aciertan.[^ccar-f-guide]',
            en: 'In one month the review left 210 comments, and the team dismissed 150. Almost all of them were about variable names. One warned that a retry could charge for the trip twice, and nobody opened it. When one category gives many [[false-positive|false positives]] (falsas alarmas), people stop trusting the accurate ones too.[^ccar-f-guide]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Alguien agregó «sea prudente» y «solo con alta confianza», y los comentarios siguieron igual. Ninguna de las dos frases dice qué es un problema en esta aplicación.[^ccar-f-guide] El equipo apagó ese mismo día la categoría de nombres. La guía aconseja hacerlo por un tiempo, mientras se mejoran las instrucciones de esa categoría.[^ccar-f-guide]',
            en: 'Somebody added “be conservative” and “only with high confidence”, and the comments stayed the same. Neither phrase says what a problem is in this app.[^ccar-f-guide] The team turned off the category for names that same day. The guide advises doing so for a time, while the instructions for that category are improved.[^ccar-f-guide]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Después escribió `REVIEW.md`, con criterios que valen solo para revisar. Code Review, el servicio de revisión de Claude, lo busca en la raíz del repositorio.[^cc-code-review-customize] A `claude -p`, el equipo se lo da con una opción en `review.sh`. Mire las dos listas, y el ejemplo de código que tiene cada nivel de gravedad.',
            en: 'Then it wrote `REVIEW.md`, with criteria that apply only to reviews. Code Review, Claude’s review service, looks for it at the root of the repository.[^cc-code-review-customize] The team gives it to `claude -p` with a flag in `review.sh`. Look at the two lists, and at the code example each severity level has.',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'REVIEW.md, los criterios de la revisión',
            en: 'REVIEW.md, the criteria for the review',
          },
          code: {
            es: `## Comente
- Un cobro que puede repetirse, perderse o salir con otro monto.
- El número de una tarjeta en un registro o en un error.
- Un comentario que dice lo contrario de lo que hace el código.

## No comente
- Nombres, formato y estilo. Un hook ya formatea cada archivo.
- Las zonas repetidas en fares/zones/. Son a propósito.

## Gravedad
- Alta: alguien paga de más. retry(() => charge(card))
- Media: el cobro sale bien y se muestra mal. cents / 10
- Baja: código que ya nadie llama. oldFare()`,
            en: `## Report
- A charge that can repeat, get lost or come out wrong.
- A card number in a log or in an error.
- A comment that says the opposite of what the code does.

## Skip
- Names, formatting and style. A hook already formats each file.
- The repeated zones in fares/zones/. They are on purpose.

## Severity
- High: somebody pays too much. retry(() => charge(card))
- Medium: the charge is right and shown wrong. cents / 10
- Low: code nobody calls any more. oldFare()`,
          },
          highlight: [1, 6, 10],
        },
        {
          kind: 'text',
          body: {
            es: 'Cada push abre una corrida nueva, que no sabe qué comentó la anterior. Por eso recibe también los hallazgos anteriores, con la orden de informar lo nuevo y lo que siga sin arreglar.[^ccar-f-guide] Así nadie lee dos veces el mismo comentario, y un error pendiente sigue en la lista.',
            en: 'Each push starts a new run, which doesn’t know what the last one commented. So it also gets the earlier findings, with instructions to report what is new and what is still not fixed.[^ccar-f-guide] That way nobody reads the same comment twice, and a pending bug stays on the list.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La tabla junta las decisiones del caso. Lea cada síntoma y diga el arreglo antes de mirar la segunda columna.',
            en: 'The table brings the decisions of the case together. Read each symptom and say the remedy before you look at the second column.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Qué cambiar según lo que se ve',
            en: 'What to change according to what you see',
          },
          columns: [
            { es: 'Lo que se ve', en: 'What you see' },
            { es: 'Qué cambiar', en: 'What to change' },
          ],
          rows: [
            [
              {
                es: 'Una persona nueva no recibe las normas ni el comando',
                en: 'A new person doesn’t get the standards or the command',
              },
              {
                es: 'Pasarlos de `~/.claude/` al repositorio',
                en: 'Move them from `~/.claude/` to the repository',
              },
            ],
            [
              {
                es: 'Claude edita una carpeta que `CLAUDE.md` pide no tocar',
                en: 'Claude edits a folder `CLAUDE.md` asks it to leave alone',
              },
              {
                es: 'Negar la edición con una regla `deny`',
                en: 'Deny the edit with a `deny` rule',
              },
            ],
            [
              {
                es: 'Claude usa Grep y no la herramienta MCP, que sabe más',
                en: 'Claude uses Grep and not the MCP tool, which knows more',
              },
              {
                es: 'Detallar en la descripción qué hace y qué devuelve',
                en: 'Detail in the description what it does and returns',
              },
            ],
            [
              {
                es: 'En una sesión larga, Claude habla de «patrones típicos»',
                en: 'In a long session, Claude talks about “typical patterns”',
              },
              {
                es: 'Archivo de notas, y subagentes para las búsquedas grandes',
                en: 'A scratchpad file, and subagents for the big searches',
              },
            ],
            [
              {
                es: 'Edit falla porque el texto aparece varias veces',
                en: 'Edit fails because the text appears several times',
              },
              {
                es: 'Un texto más largo que sea único, o Read y después Write',
                en: 'A longer text that is unique, or Read and then Write',
              },
            ],
            [
              {
                es: 'Una corrida del pipeline gasta sin terminar nunca',
                en: 'A pipeline run keeps spending and never ends',
              },
              {
                es: '`--max-turns` y `--max-budget-usd`',
                en: '`--max-turns` and `--max-budget-usd`',
              },
            ],
            [
              {
                es: 'La revisión no ve un error repartido entre dos archivos',
                en: 'The review misses a bug spread over two files',
              },
              {
                es: 'Una pasada entre archivos, después de la de cada uno',
                en: 'A pass across files, after the one for each file',
              },
            ],
            [
              {
                es: 'El equipo ya no lee los comentarios de la revisión',
                en: 'The team no longer reads the review’s comments',
              },
              {
                es: 'Decir qué se comenta y qué no, y apagar lo que falla',
                en: 'Say what gets a comment and what doesn’t, and turn off what fails',
              },
            ],
          ],
        },
      ],
    },
  ],
  takeaways: [
    {
      es: 'Lo del equipo va en el repositorio: lo que vale siempre en `CLAUDE.md`, lo de un tipo de archivo en una regla con `paths`, los pasos de una tarea en un comando o una skill, y los servidores en `.mcp.json`, con el token en una variable.',
      en: 'What belongs to the team goes in the repository: what always applies in `CLAUDE.md`, what applies to one type of file in a rule with `paths`, the steps of a task in a command or a skill, and servers in `.mcp.json`, with the token in a variable.',
    },
    {
      es: 'Preferencia, `CLAUDE.md`. Prohibición, regla de permisos. Acción que debe ocurrir siempre, hook.',
      en: 'Preference, `CLAUDE.md`. Prohibition, permission rule. Action that must run every time, hook.',
    },
    {
      es: 'En código desconocido, empiece con Grep, siga los imports con Read, mande las búsquedas grandes a un subagente y guarde lo confirmado en un archivo de notas.',
      en: 'In unfamiliar code, start with Grep, follow the imports with Read, send the big searches to a subagent and keep what is confirmed in a scratchpad file.',
    },
    {
      es: 'Planee cuando el cambio es grande o queda algo por decidir. Un cambio pequeño, en un lugar conocido, se hace directamente.',
      en: 'Plan when the change is large or something is still undecided. A small change in a known place is done directly.',
    },
    {
      es: 'En un pipeline, `-p` evita la espera, `--output-format json` con `--json-schema` da campos, y `--max-turns` con `--max-budget-usd` pone límites.',
      en: 'In a pipeline, `-p` avoids the wait, `--output-format json` with `--json-schema` gives fields, and `--max-turns` with `--max-budget-usd` sets limits.',
    },
    {
      es: 'Revisa una instancia que no vio escribir el código: primero cada archivo y después los datos entre archivos, con una lista de qué comentar y otra de qué omitir.',
      en: 'The reviewer is an instance that didn’t see the code being written: each file first and then the data across files, with one list of what to report and another of what to skip.',
    },
  ],
  terms: [
    {
      id: 'mcp-server',
      term: { es: 'servidor MCP', en: 'MCP server' },
      definition: {
        es: 'Programa que le ofrece a una aplicación de IA, como Claude Code, las herramientas y los datos de otro sistema.',
        en: 'A program that offers an AI application, such as Claude Code, the tools and data of another system.',
      },
    },
    {
      id: 'permission-rule',
      term: { es: 'regla de permisos', en: 'permission rule' },
      definition: {
        es: 'Línea de un archivo de configuración que niega (`deny`), pregunta (`ask`) o aprueba (`allow`) el uso de una herramienta.',
        en: 'A line in a settings file that denies (`deny`), asks about (`ask`) or approves (`allow`) the use of a tool.',
      },
    },
    {
      id: 'hook',
      term: { es: 'hook', en: 'hook' },
      definition: {
        es: 'Función o comando que Claude Code ejecuta solo en un momento fijo, como después de cada edición.',
        en: 'A function or command that Claude Code runs by itself at a fixed moment, such as after every edit.',
      },
    },
    {
      id: 'path-rule',
      term: { es: 'regla por ruta', en: 'path-specific rule' },
      definition: {
        es: 'Archivo de `.claude/rules/` con un campo `paths`. Sus instrucciones se cargan solo cuando Claude trabaja con un archivo que coincide.',
        en: 'A file in `.claude/rules/` with a `paths` field. Its instructions load only when Claude works with a matching file.',
      },
    },
    {
      id: 'context-window',
      term: { es: 'ventana de contexto', en: 'context window' },
      definition: {
        es: 'Espacio limitado donde caben las instrucciones, la conversación, los archivos leídos y las respuestas de las herramientas.',
        en: 'The limited space that holds the instructions, the conversation, the files that were read and what the tools returned.',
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
      id: 'plan-mode',
      term: { es: 'modo plan', en: 'plan mode' },
      definition: {
        es: 'Modo de Claude Code en el que Claude explora el código y propone un plan. Sus ediciones suelen esperar a que una persona lo apruebe.',
        en: 'A Claude Code mode in which Claude explores the code and proposes a plan. Its edits usually wait until a person approves it.',
      },
    },
    {
      id: 'false-positive',
      term: { es: 'falsa alarma', en: 'false positive' },
      definition: {
        es: 'Hallazgo en el que no hay nada que corregir, porque no es cierto o porque el equipo acepta lo que señala.',
        en: 'A finding with nothing to fix, because it isn’t true or because the team accepts what it points out.',
      },
    },
  ],
  practice: [
    {
      id: 'practice-new-hire-two-gaps',
      type: 'single',
      objective: 'share-the-setup',
      prompt: {
        es: 'Faro Sur cuida faros automáticos. Nerea clonó hoy el repositorio. Claude sigue las normas de nombres y ella tiene el comando `/new-beacon`. En cambio, Claude no puede consultar las mareas ni sabe que las horas van en UTC. A Julio, que configuró todo, le funcionan las cuatro cosas. El repositorio tiene `CLAUDE.md` y `.claude/commands/`, y no tiene `.mcp.json`. ¿Qué conviene hacer?',
        en: 'Faro Sur looks after automatic lighthouses. Nerea cloned the repository today. Claude follows the naming standards, and she has the `/new-beacon` command. But Claude can’t look up the tides and doesn’t know that times go in UTC. All four things work for Julio, who set everything up. The repository has `CLAUDE.md` and `.claude/commands/`, and no `.mcp.json`. What should be done?',
      },
      options: [
        {
          id: 'move-both',
          text: {
            es: 'Pasar al repositorio lo que Julio tiene aparte: el servidor a `.mcp.json` y la norma a `CLAUDE.md`.',
            en: 'Move to the repository what Julio keeps apart: the server to `.mcp.json` and the standard to `CLAUDE.md`.',
          },
          correct: true,
          why: {
            es: 'Lo que funciona solo en la computadora de Julio está en sus archivos personales, que git no comparte. En el repositorio les llega a Nerea y a quien entre después. La clave del servidor se pide con una variable.',
            en: 'What works only on Julio’s computer is in his personal files, which git doesn’t share. In the repository it reaches Nerea and whoever joins next. The server’s key is asked for through a variable.',
          },
        },
        {
          id: 'copy-files',
          text: {
            es: 'Copiar en la computadora de Nerea los archivos personales de Julio, y repetirlo con cada persona nueva.',
            en: 'Copy Julio’s personal files to Nerea’s computer, and do the same with every new person.',
          },
          correct: false,
          why: {
            es: 'Hoy funcionaría, y mañana habría dos copias que cambian por separado. Además, Nerea recibiría los gustos y las claves de Julio.',
            en: 'It would work today, and tomorrow there would be two copies changing separately. Nerea would also get Julio’s preferences and keys.',
          },
        },
        {
          id: 'explain-the-setup',
          text: {
            es: 'Explicar en `CLAUDE.md` cómo instala cada persona el servidor y dónde escribe la norma de las horas.',
            en: 'Explain in `CLAUDE.md` how each person installs the server and where to write the standard about times.',
          },
          correct: false,
          why: {
            es: 'Cada persona tendría que repetir a mano lo que el repositorio puede traer hecho. Quien se salte un paso volverá a estar como Nerea.',
            en: 'Each person would have to repeat by hand what the repository can bring ready-made. Anybody who skips a step will end up like Nerea.',
          },
        },
        {
          id: 'load-from-memory',
          text: {
            es: 'Pedirle a Nerea que abra `/memory` y cargue desde ahí la norma y el servidor que le faltan.',
            en: 'Ask Nerea to open `/memory` and load from there the standard and the server she is missing.',
          },
          correct: false,
          why: {
            es: '`/memory` muestra los archivos de instrucciones de su computadora, y los de Julio no están en ella. Sirve para descubrir la diferencia. Un servidor MCP ni siquiera aparece en esa lista.',
            en: '`/memory` shows the instruction files on her computer, and Julio’s aren’t there. It helps to discover the difference. An MCP server isn’t even on that list.',
          },
        },
      ],
      hint: {
        es: 'Separe las dos cosas que llegaron con el repositorio de las dos que no. ¿Dónde tienen que estar estas últimas?',
        en: 'Separate the two things that came with the repository from the two that didn’t. Where do the last two have to be?',
      },
    },
    {
      id: 'practice-repeated-line',
      type: 'single',
      objective: 'explore-and-plan',
      prompt: {
        es: 'En la tienda de Cometas Alba, el total de un pedido falla cuando la cometa no tiene cola. El error señala la línea de `orderTotal` donde falta comprobar ese caso. Claude intenta corregirla con Edit y recibe un error, porque la misma línea está también en `giftTotal`. Esa otra función trabaja bien y no debe cambiar. ¿Qué conviene hacer?',
        en: 'In the Cometas Alba store, an order’s total fails when the kite has no tail. The error points to the line of `orderTotal` where that case isn’t checked. Claude tries to fix it with Edit and gets an error, because the same line is also in `giftTotal`. That other function works well and must not change. What should be done?',
      },
      options: [
        {
          id: 'direct-longer-text',
          text: {
            es: 'Corregirla directamente, con un texto más largo que empiece en `orderTotal`.',
            en: 'Fix it directly, with a longer text that starts at `orderTotal`.',
          },
          correct: true,
          why: {
            es: 'Edit necesita un texto que aparezca una sola vez, y el nombre de la función lo hace único. El error ya dice el lugar y la causa, así que no hace falta un plan.',
            en: 'Edit needs a text that appears only once, and the function’s name makes it unique. The error already gives the place and the cause, so no plan is needed.',
          },
        },
        {
          id: 'direct-replace-all',
          text: {
            es: 'Corregirla directamente, con `replace_all` para que Edit acepte el texto repetido.',
            en: 'Fix it directly, with `replace_all` so that Edit accepts the repeated text.',
          },
          correct: false,
          why: {
            es: '`replace_all` cambia todas las apariciones, también la de `giftTotal`. Conviene cuando todas tienen que cambiar, y aquí una trabaja bien.',
            en: '`replace_all` changes every occurrence, including the one in `giftTotal`. It fits when all of them have to change, and here one works well.',
          },
        },
        {
          id: 'plan-first',
          text: {
            es: 'Pasar a modo plan, para comparar maneras de calcular el total antes de editar.',
            en: 'Switch to plan mode, to compare ways of working out the total before editing.',
          },
          correct: false,
          why: {
            es: 'No hay diseños que comparar: falta una comprobación en un lugar conocido. El plan retrasaría el arreglo, y Edit encontraría después el mismo texto repetido.',
            en: 'There are no designs to compare: one check is missing in a known place. The plan would delay the fix, and Edit would then find the same repeated text.',
          },
        },
        {
          id: 'explore-first',
          text: {
            es: 'Enviar a Explore a buscar en el proyecto otras funciones que tengan esa línea.',
            en: 'Send Explore to search the project for other functions that have that line.',
          },
          correct: false,
          why: {
            es: 'La búsqueda contesta algo que nadie preguntó. Explore ayuda cuando hay que revisar mucho código para decidir, y el error ya señaló la línea.',
            en: 'The search answers something nobody asked. Explore helps when a lot of code has to be reviewed to decide, and the error already pointed to the line.',
          },
        },
      ],
      hint: {
        es: 'Son dos decisiones: si queda algo por planear, y cómo puede Edit encontrar un solo lugar.',
        en: 'There are two decisions: whether anything is left to plan, and how Edit can find a single place.',
      },
    },
    {
      id: 'practice-three-instructions',
      type: 'single',
      objective: 'run-in-a-pipeline',
      prompt: {
        es: 'Marionetas Tizne vende títeres por internet. En su pipeline, `claude -p` propone pruebas, y Code Review, el servicio de revisión de Claude, comenta las pull requests. Hay tres instrucciones nuevas. Los precios van en centavos en todo el código. La revisión no comenta `catalog/`, una carpeta generada por un programa. El trabajo de las pruebas, y ningún otro, escribe los títulos en inglés. ¿Dónde va cada una?',
        en: 'Marionetas Tizne sells puppets online. In its pipeline, `claude -p` proposes tests, and Code Review, Claude’s review service, comments on pull requests. There are three new instructions. Prices go in cents in all the code. The review doesn’t comment on `catalog/`, which a program generates. The job for tests, and no other, writes its titles in English. Where does each one go?',
      },
      options: [
        {
          id: 'by-reach',
          text: {
            es: 'Los precios, en `CLAUDE.md`. La carpeta, en `REVIEW.md`. Los títulos, en `--append-system-prompt`.',
            en: 'Prices in `CLAUDE.md`. The folder in `REVIEW.md`. Titles in `--append-system-prompt`.',
          },
          correct: true,
          why: {
            es: 'Cada instrucción queda donde la lee quien la necesita: cualquier tarea, solo la revisión o solo ese comando. Ninguna estorba a las otras tareas.',
            en: 'Each instruction sits where whoever needs it reads it: any task, only the review, or only that command. None of them gets in the way of other tasks.',
          },
        },
        {
          id: 'all-in-claude-md',
          text: {
            es: 'Los precios, la carpeta y los títulos, en `CLAUDE.md`, con un encabezado para cada una de las tres instrucciones.',
            en: 'Prices, the folder and titles in `CLAUDE.md`, with a separate heading for each of the three instructions.',
          },
          correct: false,
          why: {
            es: '`CLAUDE.md` se carga en todas las sesiones, y Claude tendría que deducir qué encabezado le toca. Los títulos en inglés podrían aparecer en cualquier tarea.',
            en: '`CLAUDE.md` loads in every session, and Claude would have to work out which heading applies. English titles could turn up in any task.',
          },
        },
        {
          id: 'rule-and-review',
          text: {
            es: 'Los precios, en `CLAUDE.md`. La carpeta, en una regla con `paths`. Los títulos, en `REVIEW.md`.',
            en: 'Prices in `CLAUDE.md`. The folder in a rule with `paths`. Titles in `REVIEW.md`.',
          },
          correct: false,
          why: {
            es: 'La regla se cargaría con los archivos de `catalog/` en cualquier tarea, no solo al revisar. Y `REVIEW.md` guía la revisión, que no escribe pruebas.',
            en: 'The rule would load with the files in `catalog/` in any task, not only in reviews. And `REVIEW.md` guides the review, which doesn’t write tests.',
          },
        },
        {
          id: 'replace-the-prompt',
          text: {
            es: 'Los precios, en `CLAUDE.md`. La carpeta, en `REVIEW.md`. Los títulos, en `--system-prompt`.',
            en: 'Prices in `CLAUDE.md`. The folder in `REVIEW.md`. Titles in `--system-prompt`.',
          },
          correct: false,
          why: {
            es: '`--system-prompt` reemplaza todas las instrucciones con las que trabaja Claude Code, también las de uso de herramientas. Para sumar una frase sobre los títulos está `--append-system-prompt`.',
            en: '`--system-prompt` replaces all the instructions Claude Code works with, including the ones on using tools. To add one sentence about titles, there is `--append-system-prompt`.',
          },
        },
      ],
      hint: {
        es: 'Pregunte por cada una quién la necesita: cualquier tarea, solo la revisión o un solo comando.',
        en: 'Ask of each one who needs it: any task, only the review, or a single command.',
      },
    },
    {
      id: 'practice-feet-and-meters',
      type: 'single',
      objective: 'review-apart',
      prompt: {
        es: 'Submarinos Calado hace robots que inspeccionan puertos. Claude revisa cada cambio con una pasada por archivo. Cada pasada ve solo el suyo, sin acceso a los demás, y encuentra buenos errores. El martes ninguna avisó nada, y un robot bajó de más: un archivo da la profundidad en pies y otro la lee como metros. ¿Qué conviene cambiar?',
        en: 'Submarinos Calado makes robots that inspect harbors. Claude reviews each change with one pass per file. Each pass sees only its own, with no access to the others, and finds good bugs. On Tuesday none of them reported anything, and a robot went too deep: one file gives the depth in feet and another reads it as meters. What should change?',
      },
      options: [
        {
          id: 'add-cross-file',
          text: {
            es: 'Agregar una pasada que siga los datos de un archivo a otro, después de las de cada archivo.',
            en: 'Add a pass that follows the data from one file to another, after the ones for each file.',
          },
          correct: true,
          why: {
            es: 'El error está entre dos archivos, y ninguna pasada ve los dos. Una pasada de integración busca eso, y las de cada archivo siguen dando profundidad.',
            en: 'The bug is between two files, and no pass sees both. An integration pass looks for that, and the per-file passes still give depth.',
          },
        },
        {
          id: 'units-are-high',
          text: {
            es: 'Anotar en `REVIEW.md` que un error de unidades es de gravedad alta, con un ejemplo de código.',
            en: 'Write in `REVIEW.md` that a bug with units is of high severity, with a code example.',
          },
          correct: false,
          why: {
            es: 'El criterio no le muestra a la pasada el archivo que le falta, y sin él no hay error que marcar. Ayudaría si Claude viera esos errores y les pusiera una gravedad baja.',
            en: 'The criterion doesn’t show the pass the file it is missing, and without it there is no bug to mark. It would help if Claude saw those bugs and gave them a low severity.',
          },
        },
        {
          id: 'second-reviewer',
          text: {
            es: 'Repetir cada pasada con otra instancia independiente, y juntar los hallazgos de las dos.',
            en: 'Repeat each pass with another independent instance, and put together the findings of both.',
          },
          correct: false,
          why: {
            es: 'La segunda instancia tendría el mismo límite: un solo archivo a la vista. La independencia corrige otro problema, el de una sesión que revisa lo que ella misma escribió.',
            en: 'The second instance would have the same limit: a single file in view. Independence fixes another problem, that of a session reviewing what it wrote itself.',
          },
        },
        {
          id: 'stricter-units',
          text: {
            es: 'Pedir en cada pasada más cuidado con las unidades, y subir su tope de vueltas.',
            en: 'Ask each pass for more care with units, and raise its cap on turns.',
          },
          correct: false,
          why: {
            es: 'Cada archivo, visto solo, es correcto: uno da pies y el otro lee metros. Con más cuidado y más vueltas, la pasada seguiría sin ver el otro lado.',
            en: 'Each file, seen alone, is correct: one gives feet and the other reads meters. With more care and more turns, the pass still wouldn’t see the other side.',
          },
        },
      ],
      hint: {
        es: '¿Qué tendría que tener a la vista una pasada para darse cuenta de que las unidades no coinciden?',
        en: 'What would a pass need to have in view to notice that the units don’t match?',
      },
    },
    {
      id: 'practice-style-comments',
      type: 'single',
      objective: 'write-criteria',
      prompt: {
        es: 'Raíz Corta vende bonsáis por internet. Claude revisa cada pull request con la instrucción «señale lo que esté mal». De 80 comentarios, 50 son de espacios y de orden de los imports, y el equipo ya no abre ninguno. Un programa corrige ese formato, pero cada persona lo usa cuando se acuerda. ¿Qué conviene hacer?',
        en: 'Raíz Corta sells bonsai trees online. Claude reviews each pull request with the instruction “point out what is wrong”. Of 80 comments, 50 are about spaces and the order of imports, and the team no longer opens any. A program fixes that formatting, but each person uses it when they remember. What should be done?',
      },
      options: [
        {
          id: 'criteria-and-hook',
          text: {
            es: 'Escribir qué errores se comentan, dejar fuera el formato y correr el programa con un hook.',
            en: 'Write down which bugs get a comment, leave formatting out, and run the program with a hook.',
          },
          correct: true,
          why: {
            es: 'La instrucción no dice qué cuenta como problema, y el formato tiene un arreglo que no necesita criterio. Con una lista clara quedan los comentarios útiles, y el hook formatea siempre.',
            en: 'The instruction doesn’t say what counts as a problem, and formatting has a fix that needs no judgment. A clear list leaves the useful comments, and the hook always formats.',
          },
        },
        {
          id: 'important-and-reminder',
          text: {
            es: 'Pedir que se comente solo lo importante, y recordar en `CLAUDE.md` que se use el programa.',
            en: 'Ask for comments only on what is important, and remind people in `CLAUDE.md` to use the program.',
          },
          correct: false,
          why: {
            es: '«Importante» deja la decisión donde estaba, sin un criterio. Y un recordatorio se puede pasar por alto, igual que hoy.',
            en: '“Important” leaves the decision where it was, with no criterion. And a reminder can be overlooked, just as it is today.',
          },
        },
        {
          id: 'confidence-over-90',
          text: {
            es: 'Pedir la confianza de cada comentario, y publicar solo los que pasen de 90 sobre 100.',
            en: 'Ask for the confidence of each comment, and post only those above 90 out of 100.',
          },
          correct: false,
          why: {
            es: 'Claude puede estar muy seguro de que sobra un espacio. La confianza dice si el hallazgo es cierto, y no si el equipo quiere leerlo.',
            en: 'Claude can be very sure that there is an extra space. Confidence says whether the finding is true, not whether the team wants to read it.',
          },
        },
        {
          id: 'formatting-last',
          text: {
            es: 'Publicar los 80 en un solo comentario, con los de formato al final y los errores al comienzo.',
            en: 'Post all 80 in a single comment, with formatting at the end and bugs at the beginning.',
          },
          correct: false,
          why: {
            es: 'El ruido sigue ahí, en otro orden. El equipo tendría que separar cada vez lo útil de lo que un programa puede corregir solo.',
            en: 'The noise is still there, in another order. The team would have to separate what is useful from what a program can fix every time.',
          },
        },
      ],
      hint: {
        es: 'Hay dos problemas: una instrucción que no dice qué buscar, y una tarea que depende de la memoria de la gente.',
        en: 'There are two problems: an instruction that doesn’t say what to look for, and a task that depends on people’s memory.',
      },
    },
  ],
  quiz: [
    {
      id: 'quiz-four-proposals',
      type: 'single',
      objective: 'share-the-setup',
      prompt: {
        es: 'Lechugas Nube cultiva sin tierra. Una persona nueva quiere ordenar la configuración de Claude Code que el equipo comparte en el repositorio, y propone cuatro cambios. ¿Cuál conviene aceptar?',
        en: 'Lechugas Nube grows lettuce without soil. A new person wants to tidy up the Claude Code setup the team shares in the repository, and proposes four changes. Which one should be accepted?',
      },
      options: [
        {
          id: 'steps-to-skill',
          text: {
            es: 'Pasar de `CLAUDE.md` a una skill los 60 pasos del informe de cosecha, que se hace una vez al mes.',
            en: 'Move from `CLAUDE.md` to a skill the 60 steps of the harvest report, which is done once a month.',
          },
          correct: true,
          why: {
            es: '`CLAUDE.md` se carga en todas las sesiones, y esos pasos sirven en una al mes. En una skill se cargan cuando alguien hace el informe.',
            en: '`CLAUDE.md` loads in every session, and those steps are useful in one a month. In a skill they load when somebody does the report.',
          },
        },
        {
          id: 'rule-to-claude-md',
          text: {
            es: 'Pasar a `CLAUDE.md` la regla de las recetas de riego, que hoy se carga solo con los `*.recipe.yaml`.',
            en: 'Move to `CLAUDE.md` the rule for watering recipes, which today loads only with the `*.recipe.yaml` files.',
          },
          correct: false,
          why: {
            es: 'La regla ya se carga cuando hace falta. En `CLAUDE.md` ocuparía contexto también en las sesiones que no tocan ninguna receta.',
            en: 'The rule already loads when it is needed. In `CLAUDE.md` it would take up context in the sessions that touch no recipe too.',
          },
        },
        {
          id: 'token-in-file',
          text: {
            es: 'Escribir en `.mcp.json` la clave de los sensores, que hoy es `${SENSOR_TOKEN}`, porque el repositorio es privado.',
            en: 'Write the key for the sensors in `.mcp.json`, where today it says `${SENSOR_TOKEN}`, because the repository is private.',
          },
          correct: false,
          why: {
            es: 'La clave quedaría en la historia de git, al alcance de cualquiera que tenga o reciba una copia. Con la variable, el archivo se comparte sin el secreto.',
            en: 'The key would stay in git’s history, within reach of anybody who has or is given a copy. With the variable, the file is shared without the secret.',
          },
        },
        {
          id: 'deny-to-sentence',
          text: {
            es: 'Cambiar la regla `deny` de la carpeta `calibration/` por una línea de `CLAUDE.md` que explique por qué no se toca.',
            en: 'Replace the `deny` rule for the `calibration/` folder with a line in `CLAUDE.md` that explains why it is off limits.',
          },
          correct: false,
          why: {
            es: 'La línea ayuda a entender y no impide nada: Claude puede pasarla por alto. Se puede agregar la explicación y dejar la regla.',
            en: 'The line helps Claude understand and prevents nothing: it can be overlooked. The explanation can be added, and the rule kept.',
          },
        },
      ],
    },
    {
      id: 'quiz-old-certificates',
      type: 'single',
      objective: 'share-the-setup',
      prompt: {
        es: 'Extintores Vega tiene un servidor MCP con la herramienta `find_certificates`, descrita como «Certificados». Cuando alguien pregunta qué certificados están por vencer, Claude usa Grep en `exports/`, una copia de hace un año que contabilidad necesita. Y cuando sí usa el servidor, hace antes unas veinte llamadas para saber qué ciudades y qué tipos de extintor hay. ¿Qué par de cambios conviene?',
        en: 'Extintores Vega has an MCP server with the `find_certificates` tool, described as “Certificates”. When somebody asks which certificates are about to expire, Claude uses Grep on `exports/`, a year-old copy that accounting needs. And when it does use the server, it first makes some twenty calls to find out which cities and which types of extinguisher there are. Which pair of changes fits best?',
      },
      options: [
        {
          id: 'describe-and-resource',
          text: {
            es: 'Detallar qué busca y qué devuelve la herramienta, y ofrecer ciudades y tipos como un recurso.',
            en: 'Detail what the tool looks for and returns, and offer cities and types as a resource.',
          },
          correct: true,
          why: {
            es: '«Certificados» no le dice a Claude que la herramienta tiene los datos vigentes, y por eso recurre a Grep. Un recurso le muestra de una vez qué ciudades y tipos hay.',
            en: '“Certificates” doesn’t tell Claude that the tool has the current data, so it turns to Grep. A resource shows it at once which cities and types there are.',
          },
        },
        {
          id: 'describe-and-ask',
          text: {
            es: 'Detallar qué busca y qué devuelve la herramienta, y pedir en `CLAUDE.md` que haga menos llamadas.',
            en: 'Detail what the tool looks for and returns, and ask in `CLAUDE.md` for fewer calls.',
          },
          correct: false,
          why: {
            es: 'La descripción corrige la primera parte. Pero Claude hace esas llamadas porque no sabe qué hay, y pedirle menos no se lo dice.',
            en: 'The description fixes the first part. But Claude makes those calls because it doesn’t know what there is, and asking for fewer doesn’t tell it.',
          },
        },
        {
          id: 'deny-grep',
          text: {
            es: 'Negar el uso de Grep con una regla de permisos, y ofrecer ciudades y tipos como un recurso.',
            en: 'Deny the use of Grep with a permission rule, and offer cities and types as a resource.',
          },
          correct: false,
          why: {
            es: 'Sin Grep, Claude no podría buscar en el resto del código. Además, la descripción seguiría sin decir para qué sirve `find_certificates`.',
            en: 'Without Grep, Claude couldn’t search the rest of the code. The description would still not say what `find_certificates` is for, either.',
          },
        },
        {
          id: 'delete-and-tool',
          text: {
            es: 'Borrar la copia de `exports/`, y agregar una herramienta que devuelva las ciudades de una en una.',
            en: 'Delete the copy in `exports/`, and add a tool that returns the cities one at a time.',
          },
          correct: false,
          why: {
            es: 'Contabilidad necesita esa copia, y la herramienta nueva suma llamadas en lugar de quitarlas. Un catálogo se entrega entero, como recurso.',
            en: 'Accounting needs that copy, and the new tool adds calls instead of removing them. A catalog is handed over whole, as a resource.',
          },
        },
      ],
    },
    {
      id: 'quiz-command-missing-in-ci',
      type: 'single',
      objective: 'share-the-setup',
      prompt: {
        es: 'En Cerraduras Numa, Leocadia revisa los permisos de cada cerradura con `/check-locks`, un comando que ella escribió para Claude Code. El equipo lo agregó al pipeline con `claude -p "/check-locks"`. Ahí el comando no existe. En la computadora de Leocadia, la misma línea funciona. ¿Qué lo corrige?',
        en: 'At Cerraduras Numa, Leocadia checks the permissions of each lock with `/check-locks`, a command she wrote for Claude Code. The team added it to the pipeline with `claude -p "/check-locks"`. There, the command doesn’t exist. On Leocadia’s computer, the same line works. What fixes it?',
      },
      options: [
        {
          id: 'into-the-repository',
          text: {
            es: 'Pasar el archivo de `~/.claude/commands/` a la carpeta `.claude/commands/` del repositorio.',
            en: 'Move the file from `~/.claude/commands/` to the repository’s `.claude/commands/` folder.',
          },
          correct: true,
          why: {
            es: 'El pipeline trabaja con una copia del repositorio, y el comando está en la carpeta personal de Leocadia. Dentro de `.claude/commands/` llega a esa máquina y a todo el equipo.',
            en: 'The pipeline works with a copy of the repository, and the command is in Leocadia’s personal folder. Inside `.claude/commands/` it reaches that machine and the whole team.',
          },
        },
        {
          id: 'drop-print',
          text: {
            es: 'Quitar `-p`, porque un comando con `/` solo existe dentro de una sesión interactiva.',
            en: 'Remove `-p`, because a command with `/` only exists inside an interactive session.',
          },
          correct: false,
          why: {
            es: 'La misma línea, con `-p`, funciona en la computadora de Leocadia. Sin esa opción, el trabajo quedaría además esperando a una persona.',
            en: 'The same line, with `-p`, works on Leocadia’s computer. Without that flag, the job would also be left waiting for a person.',
          },
        },
        {
          id: 'steps-in-claude-md',
          text: {
            es: 'Copiar los pasos del comando en `CLAUDE.md`, que sí llega al pipeline con el repositorio.',
            en: 'Copy the command’s steps into `CLAUDE.md`, which does reach the pipeline with the repository.',
          },
          correct: false,
          why: {
            es: '`/check-locks` seguiría sin existir en el pipeline. Los pasos ocuparían contexto en todas las sesiones, y habría dos copias que mantener.',
            en: '`/check-locks` would still not exist in the pipeline. The steps would take up context in every session, and there would be two copies to maintain.',
          },
        },
        {
          id: 'explain-in-flag',
          text: {
            es: 'Explicar qué hace `/check-locks` en un texto que se agregue con `--append-system-prompt`.',
            en: 'Explain what `/check-locks` does in a text added with `--append-system-prompt`.',
          },
          correct: false,
          why: {
            es: 'La explicación no crea el comando. Sería otra copia de los pasos, escrita en el pipeline, que no cambia cuando Leocadia corrija la suya.',
            en: 'The explanation doesn’t create the command. It would be another copy of the steps, written in the pipeline, which won’t change when Leocadia corrects hers.',
          },
        },
      ],
    },
    {
      id: 'quiz-hourly-screens',
      type: 'single',
      objective: 'explore-and-plan',
      prompt: {
        es: 'Remolques Cobre pasa a un formato nuevo los textos de ayuda de 120 pantallas. El pipeline llama a `claude -p` cada hora. Cada corrida alcanza a hacer unas 10 pantallas antes de agotar su tope de gasto, que no puede subir. Al final del día había varias versiones de las mismas 10 pantallas, y de las demás, ninguna. Los textos nuevos se guardan en otro sistema, y la máquina del pipeline se borra después de cada corrida. ¿Qué diseño lo corrige?',
        en: 'Remolques Cobre is moving the help texts of 120 screens to a new format. The pipeline calls `claude -p` every hour. Each run gets through about 10 screens before it uses up its spending cap, which can’t go up. At the end of the day there were several versions of the same 10 screens, and none of the others. The new texts are kept in another system, and the pipeline’s machine is erased after each run. Which design fixes this?',
      },
      options: [
        {
          id: 'list-in-repository',
          text: {
            es: 'Guardar en el repositorio qué pantallas están listas, y darle esa lista a la corrida siguiente.',
            en: 'Save in the repository which screens are done, and give that list to the next run.',
          },
          correct: true,
          why: {
            es: 'Cada corrida empieza sin memoria, y hoy nada le dice qué está hecho. Un estado guardado fuera de la máquina le permite seguir donde quedó la anterior.',
            en: 'Each run starts with no memory, and today nothing tells it what is done. State saved outside the machine lets it go on from where the last one stopped.',
          },
        },
        {
          id: 'ask-for-missing',
          text: {
            es: 'Pedir en el prompt que Claude empiece por las pantallas que todavía no estén listas.',
            en: 'Ask in the prompt for Claude to start with the screens that aren’t done yet.',
          },
          correct: false,
          why: {
            es: 'Claude no tiene cómo saber cuáles faltan, porque los textos nuevos están en otro sistema. La petición es correcta y necesita la lista.',
            en: 'Claude has no way to know which are missing, because the new texts are in another system. The request is right, and it needs the list.',
          },
        },
        {
          id: 'resume-each-hour',
          text: {
            es: 'Retomar en cada corrida la sesión anterior con `--resume`, para que Claude recuerde lo que hizo.',
            en: 'Resume the previous session in each run with `--resume`, so that Claude remembers what it did.',
          },
          correct: false,
          why: {
            es: 'La sesión se guardó en una máquina que ya no existe. Y aunque estuviera, traería toda la conversación anterior para averiguar algo que cabe en una lista.',
            en: 'The session was saved on a machine that no longer exists. Even if it were there, it would bring the whole earlier conversation to find out something that fits in a list.',
          },
        },
        {
          id: 'three-subagents',
          text: {
            es: 'Repartir las pantallas entre tres subagentes, para que cada corrida avance más rápido.',
            en: 'Divide the screens among three subagents, so that each run goes faster.',
          },
          correct: false,
          why: {
            es: 'Los subagentes gastan del mismo tope, así que la corrida se detendría igual. La siguiente volvería a empezar por las mismas pantallas.',
            en: 'The subagents spend from the same cap, so the run would stop just the same. The next one would start again from the same screens.',
          },
        },
      ],
    },
    {
      id: 'quiz-three-week-findings',
      type: 'single',
      objective: 'explore-and-plan',
      prompt: {
        es: 'Esgrima Lar va a cambiar en tres semanas el sistema de sus torneos. Claude ya confirmó unos 90 datos sobre el código viejo, y cada día aparecen más. Cuatro personas trabajan en el cambio, cada una en sus sesiones. Otras seis usan el mismo repositorio para tareas sin relación. ¿Dónde conviene guardar esos datos?',
        en: 'Esgrima Lar is going to replace its tournament system over three weeks. Claude has already confirmed some 90 facts about the old code, and more turn up every day. Four people work on the change, each in their own sessions. Another six use the same repository for unrelated tasks. Where should those facts be kept?',
      },
      options: [
        {
          id: 'notes-file',
          text: {
            es: 'En un archivo de notas del repositorio, que lean y actualicen las sesiones del cambio.',
            en: 'In a scratchpad file in the repository, which the sessions on the change read and update.',
          },
          correct: true,
          why: {
            es: 'Los datos sobreviven a cada sesión y les llegan a las cuatro personas. Las otras seis no los cargan, porque solo los lee quien trabaja en el cambio.',
            en: 'The facts outlive each session and reach all four people. The other six don’t load them, because only those working on the change read them.',
          },
        },
        {
          id: 'root-claude-md',
          text: {
            es: 'En el `CLAUDE.md` de la raíz, para que todas las sesiones los tengan desde el comienzo.',
            en: 'In the root `CLAUDE.md`, so that every session has them from the start.',
          },
          correct: false,
          why: {
            es: 'Los 90 datos ocuparían contexto también en las sesiones sin relación, y las normas se perderían entre ellos. Ese archivo es para lo que vale en todo el trabajo.',
            en: 'The 90 facts would take up context in the unrelated sessions too, and the standards would get lost among them. That file is for what applies to all the work.',
          },
        },
        {
          id: 'rule-without-paths',
          text: {
            es: 'En una regla de `.claude/rules/` sin el campo `paths`, separada de las normas del equipo.',
            en: 'In a rule in `.claude/rules/` without the `paths` field, apart from the team’s standards.',
          },
          correct: false,
          why: {
            es: 'Sin `paths`, la regla se carga en todas las sesiones, igual que `CLAUDE.md`. Separar los archivos los ordena y no reduce lo que se carga.',
            en: 'Without `paths`, the rule loads in every session, just like `CLAUDE.md`. Separating the files tidies them up and doesn’t reduce what loads.',
          },
        },
        {
          id: 'one-long-session',
          text: {
            es: 'En una sola sesión del equipo, que cada persona retome y resuma con `/compact` al terminar.',
            en: 'In a single team session, which each person resumes and summarizes with `/compact` at the end.',
          },
          correct: false,
          why: {
            es: 'Cada resumen puede perder datos, y en tres semanas habría muchos. La sesión mezclaría además el trabajo de cuatro personas.',
            en: 'Each summary can lose facts, and in three weeks there would be many. The session would also mix the work of four people.',
          },
        },
      ],
    },
    {
      id: 'quiz-which-command',
      type: 'single',
      objective: 'run-in-a-pipeline',
      prompt: {
        es: 'Billar Nueve alquila mesas de billar. Un trabajo del pipeline va a revisar cada cambio, sin nadie al teclado. Un script tiene que leer el archivo y la línea de cada hallazgo, dos campos que el esquema `s.json` exige. Una corrida que no acabe debe detenerse cerca de los 3 dólares. ¿Qué comando cumple las tres cosas?',
        en: 'Billar Nueve rents out pool tables. A pipeline job is going to review every change, with nobody at the keyboard. A script has to read the file and the line of each finding, two fields that the schema in `s.json` requires. A run that never ends must stop at around $3. Which command does all three?',
      },
      options: [
        {
          id: 'print-schema-budget',
          text: {
            es: '`claude -p "Revise." --output-format json --json-schema "$(cat s.json)" --max-budget-usd 3`',
            en: '`claude -p "Review." --output-format json --json-schema "$(cat s.json)" --max-budget-usd 3`',
          },
          correct: true,
          why: {
            es: 'Cada condición tiene su opción: `-p` termina sin esperar a nadie, el esquema asegura los campos y el tope detiene el gasto.',
            en: 'Each condition has its flag: `-p` exits without waiting for anybody, the schema guarantees the fields, and the cap stops the spending.',
          },
        },
        {
          id: 'dont-ask',
          text: {
            es: '`claude "Revise." --permission-mode dontAsk --json-schema "$(cat s.json)" --max-budget-usd 3`',
            en: '`claude "Review." --permission-mode dontAsk --json-schema "$(cat s.json)" --max-budget-usd 3`',
          },
          correct: false,
          why: {
            es: 'Falta `-p`. `dontAsk` niega lo que pediría permiso, pero la sesión sigue siendo interactiva y está hecha para esperar a una persona.',
            en: '`-p` is missing. `dontAsk` denies what would need permission, but the session is still interactive and is built to wait for a person.',
          },
        },
        {
          id: 'fields-in-prompt',
          text: {
            es: '`claude -p "Revise. Dé el archivo y la línea en JSON." --output-format json --max-budget-usd 3`',
            en: '`claude -p "Review. Give the file and line in JSON." --output-format json --max-budget-usd 3`',
          },
          correct: false,
          why: {
            es: 'Sin esquema, la respuesta llega como un texto dentro del campo `result`. La frase pide los campos y nada comprueba que vengan.',
            en: 'Without a schema, the answer arrives as one text inside the `result` field. The sentence asks for the fields, and nothing checks that they come.',
          },
        },
        {
          id: 'budget-in-prompt',
          text: {
            es: '`claude -p "Revise. Gaste 3 dólares como máximo." --output-format json --json-schema "$(cat s.json)"`',
            en: '`claude -p "Review. Spend 3 dollars at most." --output-format json --json-schema "$(cat s.json)"`',
          },
          correct: false,
          why: {
            es: 'La frase sobre el gasto es una petición, y nada la hace cumplir. Para que Claude Code detenga la corrida hace falta `--max-budget-usd`.',
            en: 'The sentence about spending is a request, and nothing enforces it. It takes `--max-budget-usd` for Claude Code to stop the run.',
          },
        },
      ],
    },
    {
      id: 'quiz-curtain-cuts',
      type: 'single',
      objective: 'review-apart',
      prompt: {
        es: 'En Persianas Oriol, una sesión de Claude acaba de cambiar los 26 archivos del programa que calcula los cortes de tela. Unos archivos leen las medidas que escriben otros. El equipo ya tiene sus criterios en `REVIEW.md`, y quiere una revisión a fondo antes de aceptar el cambio. ¿Qué diseño conviene?',
        en: 'At Persianas Oriol, a Claude session has just changed the 26 files of the program that works out how to cut the fabric. Some files read the measurements that others write. The team already has its criteria in `REVIEW.md`, and wants a thorough review before it accepts the change. Which design fits best?',
      },
      options: [
        {
          id: 'new-runs-and-cross',
          text: {
            es: 'Una corrida nueva por archivo, y después otra que siga las medidas de un archivo a otro.',
            en: 'A new run per file, and then another that follows the measurements from one file to another.',
          },
          correct: true,
          why: {
            es: 'Ninguna de esas corridas vio escribir el código, así que no da por buenas sus suposiciones. Las primeras revisan cada archivo con la misma atención, y la última busca los errores que solo se ven entre dos.',
            en: 'None of those runs saw the code being written, so they don’t take its assumptions for granted. The first ones review each file with the same attention, and the last looks for bugs that only show between two.',
          },
        },
        {
          id: 'author-in-passes',
          text: {
            es: 'La sesión que hizo el cambio, archivo por archivo, y después una pasada entre archivos.',
            en: 'The session that made the change, file by file, and then a pass across files.',
          },
          correct: false,
          why: {
            es: 'Esa sesión conserva el razonamiento con el que escribió, y cuestiona menos sus decisiones. Las pasadas están bien divididas, y la revisora tendría que ser otra instancia.',
            en: 'That session keeps the reasoning it wrote with, and questions its decisions less. The passes are well divided, and the reviewer would have to be another instance.',
          },
        },
        {
          id: 'one-new-run',
          text: {
            es: 'Una sola corrida nueva para los 26 archivos juntos, con un tope de vueltas más alto.',
            en: 'A single new run for the 26 files together, with a higher cap on turns.',
          },
          correct: false,
          why: {
            es: 'La atención se repartiría entre 26 archivos, y unos podrían quedar bien revisados y otros apenas leídos. El tope decide cuándo se detiene la corrida, y no cómo reparte su atención.',
            en: 'Attention would be spread over 26 files, and some could be well reviewed and others barely read. The cap decides when the run stops, not how it divides its attention.',
          },
        },
        {
          id: 'new-runs-and-script',
          text: {
            es: 'Una corrida nueva por archivo, y después un script que junte y ordene los hallazgos.',
            en: 'A new run per file, and then a script that puts the findings together and sorts them.',
          },
          correct: false,
          why: {
            es: 'El script ordena lo que ya se encontró, y ninguna corrida vio dos archivos a la vez. Si un archivo redondea una medida y otro la vuelve a redondear, nadie lo notaría.',
            en: 'The script sorts what was already found, and no run saw two files at once. If one file rounds a measurement and another rounds it again, nobody would notice.',
          },
        },
      ],
    },
    {
      id: 'quiz-security-instruction',
      type: 'single',
      objective: 'write-criteria',
      prompt: {
        es: 'Espejos Lumbre vende espejos a medida. Claude revisa su código con la instrucción «busque problemas de seguridad». De 60 avisos, 45 piden validar datos en `tools/`, unos programas que solo usa el equipo, con datos propios. Entre los otros 15 estaba la contraseña de un cliente escrita en un registro, y nadie la vio. ¿Qué instrucción conviene en su lugar?',
        en: 'Espejos Lumbre sells made-to-measure mirrors. Claude reviews its code with the instruction “look for security problems”. Of 60 warnings, 45 ask for data to be validated in `tools/`, programs only the team uses, with its own data. Among the other 15 was a customer’s password written in a log, and nobody saw it. Which instruction should replace it?',
      },
      options: [
        {
          id: 'categories',
          text: {
            es: '«Avise si datos de un cliente llegan a un registro, o datos de afuera a una consulta sin validar. Omita la validación en `tools/`»',
            en: '“Report customer data that reaches a log, or outside data that reaches a query unvalidated. Skip validation in `tools/`”',
          },
          correct: true,
          why: {
            es: 'Dice qué tiene que pasar para que haya un aviso, y nombra el ruido que el equipo acepta. Los 45 avisos desaparecen y una contraseña en un registro sigue contando, también en `tools/`.',
            en: 'It says what has to happen for there to be a warning, and names the noise the team accepts. The 45 warnings go away, and a password in a log still counts, in `tools/` too.',
          },
        },
        {
          id: 'only-serious',
          text: {
            es: '«Avise solo de problemas de seguridad graves, los que un buen especialista corregiría antes de publicar un cambio en la tienda»',
            en: '“Report only serious security problems, the ones a good specialist would fix before a change to the store is published”',
          },
          correct: false,
          why: {
            es: '«Grave» queda sin definir, y Claude tendría que adivinarlo en cada aviso. Validar datos puede parecerle grave a un especialista que no conozca `tools/`.',
            en: '“Serious” is left undefined, and Claude would have to guess it for each warning. Validating data can look serious to a specialist who doesn’t know `tools/`.',
          },
        },
        {
          id: 'confidence-filter',
          text: {
            es: '«Dé a cada problema de seguridad una confianza del 1 al 10, y omita en el informe todos los que tengan menos de 8»',
            en: '“Give each security problem a confidence from 1 to 10, and leave out of the report all those with less than 8”',
          },
          correct: false,
          why: {
            es: 'Es cierto que `tools/` no valida, así que esos avisos pueden llegar con un 10. La confianza no dice cuáles le importan al equipo.',
            en: 'It is true that `tools/` doesn’t validate, so those warnings can come with a 10. Confidence doesn’t say which ones matter to the team.',
          },
        },
        {
          id: 'top-five',
          text: {
            es: '«Avise de los cinco problemas de seguridad más importantes de cada cambio, ordenados del más grave al menos grave»',
            en: '“Report the five most important security problems of each change, in order from the most serious to the least serious”',
          },
          correct: false,
          why: {
            es: 'El límite recorta la lista sin decir qué es importante. Un cambio en `tools/` llenaría los cinco lugares, y en otro quedarían errores reales fuera.',
            en: 'The limit cuts the list without saying what is important. A change in `tools/` would fill all five places, and in another, real bugs would be left out.',
          },
        },
      ],
    },
  ],
  flashcards: [
    {
      id: 'card-not-shared',
      front: {
        es: 'Una persona nueva no recibe una norma que a usted le funciona. ¿Dónde está escrita?',
        en: 'A new person doesn’t get a standard that works for you. Where is it written?',
      },
      back: {
        es: 'En `~/.claude/CLAUDE.md`, que es personal. Pásela al `CLAUDE.md` del repositorio.',
        en: 'In `~/.claude/CLAUDE.md`, which is personal. Move it to the repository’s `CLAUDE.md`.',
      },
    },
    {
      id: 'card-three-strengths',
      front: {
        es: '¿Dónde va una preferencia, una prohibición y una acción que debe ocurrir siempre?',
        en: 'Where do a preference, a prohibition and an action that must run every time go?',
      },
      back: {
        es: 'En `CLAUDE.md`, en una regla de permisos y en un hook, en ese orden.',
        en: 'In `CLAUDE.md`, in a permission rule and in a hook, in that order.',
      },
    },
    {
      id: 'card-path-rule',
      front: {
        es: 'Una norma vale para las pruebas, que están en 14 carpetas. ¿Dónde va?',
        en: 'A standard applies to tests, which are in 14 folders. Where does it go?',
      },
      back: {
        es: 'En `.claude/rules/`, con un patrón como `**/*.test.ts` en `paths`.',
        en: 'In `.claude/rules/`, with a pattern such as `**/*.test.ts` in `paths`.',
      },
    },
    {
      id: 'card-typical',
      front: {
        es: 'En una sesión larga, Claude habla de «patrones típicos» y ya no nombra las clases. ¿Qué ayuda?',
        en: 'In a long session, Claude talks about “typical patterns” and no longer names the classes. What helps?',
      },
      back: {
        es: 'Un archivo de notas con lo confirmado, subagentes para las búsquedas y `/compact`.',
        en: 'A scratchpad file with what is confirmed, subagents for the searches, and `/compact`.',
      },
    },
    {
      id: 'card-plan',
      front: {
        es: '¿Qué cambios piden el modo plan?',
        en: 'Which changes call for plan mode?',
      },
      back: {
        es: 'Los grandes, los que tienen varios caminos válidos, los de arquitectura y los de muchos archivos.',
        en: 'Large ones, ones with several valid ways, architectural ones and ones that modify many files.',
      },
    },
    {
      id: 'card-four-flags',
      front: {
        es: 'En un pipeline, ¿qué evita la espera, qué da campos a un script y qué pone límites?',
        en: 'In a pipeline, what avoids the wait, what gives a script its fields and what sets limits?',
      },
      back: {
        es: '`-p`, `--output-format json` con `--json-schema`, y `--max-turns` con `--max-budget-usd`.',
        en: '`-p`, `--output-format json` with `--json-schema`, and `--max-turns` with `--max-budget-usd`.',
      },
    },
    {
      id: 'card-reviewer',
      front: {
        es: '¿Por qué no revisa bien la sesión que escribió el código?',
        en: 'Why does the session that wrote the code review it badly?',
      },
      back: {
        es: 'Conserva su razonamiento y cuestiona menos sus decisiones. Revisa mejor una instancia independiente.',
        en: 'It keeps its reasoning and questions its decisions less. An independent instance reviews better.',
      },
    },
    {
      id: 'card-two-passes',
      front: {
        es: '¿Cómo se divide la revisión de un cambio con muchos archivos?',
        en: 'How do you split the review of a change with many files?',
      },
      back: {
        es: 'Una pasada por archivo para los errores locales, y otra que sigue los datos entre archivos.',
        en: 'One pass per file for local bugs, and another that follows the data across files.',
      },
    },
  ],
}
