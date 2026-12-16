import type { Lesson } from '@/lib/content/schema'

export const CLAUDE_MD_AND_PERMISSIONS: Lesson = {
  id: 'claude-md-and-permissions',
  title: {
    es: 'Preferencias, prohibiciones y pasos obligatorios van en lugares distintos',
    en: 'Preferences, prohibitions and required steps go in different places',
  },
  summary: {
    es: 'Una persona nueva clona el repositorio y Claude no sigue las costumbres del equipo. Al terminar sabrá dónde poner cada instrucción para que llegue a quien la necesita, cómo comprobar que se cargó y cuándo una instrucción tiene que ser un permiso o un hook.',
    en: 'A new person clones the repository and Claude ignores the team’s ways of working. By the end you’ll know where to put each instruction so it reaches the people who need it, how to check that it loaded, and when an instruction has to be a permission or a hook.',
  },
  minutes: 32,
  reviewed: '2026-12-16',
  objectives: [
    {
      id: 'diagnose-scope',
      text: {
        es: 'Explicar por qué una instrucción no le llega a alguien y ponerla en el nivel que corresponde: usuario, proyecto o carpeta.',
        en: 'Explain why an instruction doesn’t reach someone and put it at the right level: user, project or directory.',
      },
      tasks: ['3.1'],
      sections: ['never-left-one-computer', 'three-levels'],
    },
    {
      id: 'split-instructions',
      text: {
        es: 'Repartir un `CLAUDE.md` largo con importaciones y con archivos por tema en `.claude/rules/`.',
        en: 'Split a long `CLAUDE.md` with imports and with one file per topic in `.claude/rules/`.',
      },
      tasks: ['3.1'],
      sections: ['split-by-topic'],
    },
    {
      id: 'verify-loaded',
      text: {
        es: 'Comprobar con `/memory` qué archivos se cargaron y encontrar la causa cuando dos sesiones se comportan distinto.',
        en: 'Check with `/memory` which files loaded and find the cause when two sessions behave differently.',
      },
      tasks: ['3.1'],
      sections: ['see-what-loaded'],
    },
    {
      id: 'choose-mechanism',
      text: {
        es: 'Elegir entre `CLAUDE.md`, una regla de permisos y un hook, según se trate de una preferencia, una prohibición o una acción que debe ejecutarse cada vez.',
        en: 'Choose between `CLAUDE.md`, a permission rule and a hook, depending on whether you have a preference, a prohibition or an action that must run every time.',
      },
      tasks: ['3.1'],
      sections: ['no-exceptions'],
    },
  ],
  sections: [
    {
      id: 'never-left-one-computer',
      title: {
        es: 'Las instrucciones nunca llegaron al repositorio',
        en: 'The instructions never reached the repository',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Irene y otras cinco personas programan la app de buses de una ciudad con Claude Code, el agente de programación de Anthropic. En cada sesión, Claude recibe las instrucciones de un archivo llamado `CLAUDE.md`.[^cc-memory] El de Irene dice que las horas se guardan en UTC, la hora de referencia mundial, y se muestran en la hora de la ciudad.',
            en: 'Irene and five other people build a city’s bus app with Claude Code, Anthropic’s coding agent. In each session, Claude receives the instructions in a file called `CLAUDE.md`.[^cc-memory] Irene’s says that times are stored in UTC, the world’s reference time, and shown in the city’s local time.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Irene le mandaba ese archivo por chat a cada persona que entraba. Con Ismael se le olvidó. Él clonó el repositorio y pidió una pantalla con las próximas salidas. El bus de las 15:05 apareció a las 20:05, porque Claude mostró la hora en UTC. En la computadora de Irene, la misma pantalla salió bien.',
            en: 'Irene used to send that file in a chat message to everyone who joined. With Ismael she forgot. He cloned the repository and asked for a screen with the next departures. The 15:05 bus showed up at 20:05, because Claude displayed the time in UTC. On Irene’s computer, the same screen came out right.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El laboratorio empieza ese día, con tres instrucciones en el archivo personal de Irene. (El signo `~` es la carpeta personal de cada quien.) Hay tres sesiones: la de Irene, la de Ismael y la de CI (integración continua), un servidor que revisa los cambios sin que nadie lo maneje. Elija una tarjeta y el archivo donde la escribiría. Trate de que cada instrucción llegue a quien la necesita y a nadie más.',
            en: 'The lab starts on that day, with three instructions in Irene’s personal file. (The `~` sign is each person’s home folder.) There are three sessions: Irene’s, Ismael’s and the one in CI (continuous integration), a server that reviews changes with nobody at the keyboard. Choose a card and the file where you would write it. Try to get each instruction to whoever needs it and to nobody else.',
          },
        },
        {
          kind: 'lab',
          lab: {
            id: 'config-scope',
            owner: 'Irene',
            opening: {
              es: 'Irene escribió todo en su propia carpeta y a ella le funciona. Ismael llegó hoy, clonó el repositorio y a su sesión no le llega nada.',
              en: 'Irene wrote everything in her own folder, and it works for her. Ismael started today and cloned the repository, and nothing reaches his session.',
            },
            places: [
              {
                id: 'home',
                path: '~/.claude/CLAUDE.md',
                scope: 'user',
              },
              {
                id: 'root',
                path: 'CLAUDE.md',
                scope: 'project',
              },
              {
                id: 'rules',
                path: '.claude/rules/',
                scope: 'rules',
              },
              {
                id: 'map',
                path: 'map/CLAUDE.md',
                scope: 'folder',
              },
            ],
            sessions: [
              {
                id: 'irene',
                name: {
                  es: 'Irene',
                  en: 'Irene',
                },
                isOwner: true,
                file: 'api/arrivals.ts',
              },
              {
                id: 'ismael',
                name: {
                  es: 'Ismael',
                  en: 'Ismael',
                },
                file: 'map/route.ts',
              },
              {
                id: 'ci',
                name: {
                  es: 'CI',
                  en: 'CI',
                },
                said: {
                  es: 'CI',
                  en: 'the CI job',
                },
                file: 'map/stops.ts',
              },
            ],
            cards: [
              {
                id: 'times',
                text: {
                  es: 'Las horas se guardan en UTC y se muestran en la hora de la ciudad.',
                  en: 'Times are stored in UTC and shown in the city’s local time.',
                },
                needs: ['irene', 'ismael', 'ci'],
                start: 'home',
                why: {
                  home: {
                    es: 'Esa carpeta está en la computadora de Irene y git no la copia. Por eso a ella le funciona y a los demás no.',
                    en: 'That folder is on Irene’s computer and git doesn’t copy it. That’s why it works for her and not for the others.',
                  },
                  root: {
                    es: 'Es una convención del equipo. En la raíz del repositorio viaja con git y se carga en todas las sesiones del proyecto.',
                    en: 'It’s a team convention. At the root of the repository it travels with git and loads in every session of the project.',
                  },
                  rules: {
                    es: 'También sirve. Una regla sin paths viaja con git y se carga al iniciar, como el CLAUDE.md de la raíz. Así se reparte en varios archivos uno que ya es muy largo.',
                    en: 'This works too. A rule without paths travels with git and loads at the start, like the root CLAUDE.md. It’s a way to split one that has grown too long.',
                  },
                  map: {
                    es: 'Ahí solo se carga cuando Claude trabaja con archivos de map/. Irene tiene abierto uno de api/ y se queda sin ella.',
                    en: 'There it loads only when Claude works with files in map/. Irene has one from api/ open, so she doesn’t get it.',
                  },
                },
              },
              {
                id: 'short-answers',
                text: {
                  es: 'A Irene le gusta que Claude le explique cada cambio en tres frases.',
                  en: 'Irene likes Claude to explain each change in three sentences.',
                },
                needs: ['irene'],
                start: 'home',
                why: {
                  home: {
                    es: 'Es un gusto de Irene. En su carpeta la acompaña en todos sus proyectos y no cambia nada para los demás.',
                    en: 'This is Irene’s own taste. In her folder it follows her to all her projects and changes nothing for anyone else.',
                  },
                  root: {
                    es: 'Con git, el gusto de Irene pasa a ser una instrucción para todo el equipo. Lo personal no va en el archivo del proyecto.',
                    en: 'Through git, Irene’s taste becomes an instruction for the whole team. Personal preferences don’t go in the project file.',
                  },
                  rules: {
                    es: 'Las reglas del proyecto también viajan con git. El gusto de Irene le llega a todo el equipo.',
                    en: 'The project’s rules travel with git too. Irene’s taste reaches the whole team.',
                  },
                  map: {
                    es: 'La recibe quien trabaja con los archivos de map/, que no la pidió. Irene está en api/ y la pierde.',
                    en: 'Whoever works with the files in map/ gets it without asking for it. Irene is in api/ and loses it.',
                  },
                },
              },
              {
                id: 'coordinates',
                text: {
                  es: 'En el código del mapa, las coordenadas van en este orden: longitud, latitud.',
                  en: 'In the map code, coordinates go in this order: longitude, latitude.',
                },
                needs: ['ismael', 'ci'],
                start: 'home',
                why: {
                  home: {
                    es: 'Solo la recibe Irene, que ahora trabaja en api/. Ismael y CI tienen abiertos archivos del mapa y no la tienen.',
                    en: 'Only Irene gets it, and she is working in api/. Ismael and CI have map files open and don’t have it.',
                  },
                  root: {
                    es: 'Llega a quien la necesita, pero también a quien trabaja en api/. Lo que solo vale para una carpeta ocupa contexto en las demás.',
                    en: 'It reaches the people who need it, and also whoever works in api/. What holds for one folder takes up context in the others.',
                  },
                  rules: {
                    es: 'Sin paths, una regla se carga en todas las sesiones del proyecto. Irene la recibe aunque no toque el mapa.',
                    en: 'Without paths, a rule loads in every session of the project. Irene gets it even though she isn’t touching the map.',
                  },
                  map: {
                    es: 'El CLAUDE.md de una carpeta viaja con git y se carga cuando Claude trabaja con archivos de esa carpeta.',
                    en: 'The CLAUDE.md of a folder travels with git and loads when Claude works with files in that folder.',
                  },
                },
              },
            ],
            finding: {
              es: 'Lo del equipo va en el repositorio y lo de una carpeta, en el CLAUDE.md de esa carpeta. Lo personal se queda en ~/.claude/, que git no copia.',
              en: 'What the team needs goes in the repository, and what one folder needs goes in that folder’s CLAUDE.md. What is personal stays in ~/.claude/, which git doesn’t copy.',
            },
            simplified: {
              es: 'Claude no corre aquí. El laboratorio aplica a un proyecto inventado las reglas con las que Claude Code carga estos archivos, y deja fuera otros, como CLAUDE.local.md y el de la organización.',
              en: 'Claude isn’t running here. The lab applies the rules Claude Code has for loading these files to an invented project. It leaves out others, such as CLAUDE.local.md and the organization’s file.',
            },
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Ismael recibió todo lo que había en git, y las instrucciones no estaban ahí. `~/.claude/CLAUDE.md` vale para todos los proyectos de una persona y no se comparte por el repositorio.[^cc-memory]',
            en: 'Ismael received everything there was in git, and the instructions weren’t in it. `~/.claude/CLAUDE.md` applies to all of one person’s projects and isn’t shared through the repository.[^cc-memory]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Irene pasó las instrucciones del equipo al `CLAUDE.md` de la raíz del repositorio e hizo commit. Ismael las recibió al actualizar su copia. Los demás las borraron de su carpeta personal, para no tener dos versiones.',
            en: 'Irene moved the team’s instructions to the `CLAUDE.md` at the root of the repository and committed it. Ismael got them when he updated his copy. The others deleted them from their home folders, so nobody was left with two versions.',
          },
        },
      ],
    },
    {
      id: 'three-levels',
      title: {
        es: 'Cada nivel llega a otras personas y en otro momento',
        en: 'Each level reaches different people at a different time',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'La guía del examen distingue tres niveles de `CLAUDE.md`.[^ccar-f-guide] El [[user-level|nivel de usuario]] (user-level) es para los gustos de una persona, como las tres frases de Irene. El [[project-level|nivel de proyecto]] (project-level) es para lo que todo el equipo necesita. El [[directory-level|nivel de carpeta]] (directory-level) es para lo que importa en una sola parte del código.',
            en: 'The exam guide has three levels of `CLAUDE.md`.[^ccar-f-guide] The [[user-level|user level]] (nivel de usuario) is for one person’s tastes, such as Irene’s three sentences. The [[project-level|project level]] (nivel de proyecto) is for what the whole team needs. The [[directory-level|directory level]] (nivel de carpeta) is for what matters in a single part of the code.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Los tres niveles de `CLAUDE.md`',
            en: 'The three levels of `CLAUDE.md`',
          },
          columns: [
            { es: 'Nivel y archivo', en: 'Level and file' },
            { es: 'Quién lo recibe y cuándo', en: 'Who gets it and when' },
          ],
          rows: [
            [
              {
                es: 'Usuario: `~/.claude/CLAUDE.md`',
                en: 'User: `~/.claude/CLAUDE.md`',
              },
              {
                es: 'Solo usted, en todos sus proyectos de esa computadora, al empezar la sesión',
                en: 'Only you, in all your projects on that computer, when the session starts',
              },
            ],
            [
              {
                es: 'Proyecto: `CLAUDE.md` en la raíz, o `.claude/CLAUDE.md`',
                en: 'Project: `CLAUDE.md` at the root, or `.claude/CLAUDE.md`',
              },
              {
                es: 'Quien clona el repositorio, al empezar la sesión',
                en: 'Whoever clones the repository, when the session starts',
              },
            ],
            [
              {
                es: 'Carpeta: `map/CLAUDE.md`, por ejemplo',
                en: 'Directory: `map/CLAUDE.md`, for example',
              },
              {
                es: 'Quien clona el repositorio, cuando Claude lee o cambia otro archivo de esa carpeta',
                en: 'Whoever clones the repository, when Claude reads or changes another file in that folder',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'La tabla vale para una sesión abierta en la raíz. En una abierta en `map/`, el archivo de esa carpeta se carga desde el principio, junto con los de las carpetas de arriba.[^cc-memory] Hoy existe además `CLAUDE.local.md`, para notas privadas sobre un solo proyecto. Claude también guarda notas propias (auto memory), que se quedan en esa computadora y no llegan al equipo.[^cc-memory]',
            en: 'The table applies to a session opened at the root. In one opened inside `map/`, that folder’s file loads from the start, along with the ones in the folders above.[^cc-memory] Today there is also `CLAUDE.local.md`, for private notes about a single project. Claude also keeps notes of its own (auto memory), which stay on that computer and don’t reach the team.[^cc-memory]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Los tres niveles se suman, y ninguno reemplaza a otro. Si dos archivos se contradicen, Claude puede seguir cualquiera.[^cc-memory] Por eso cada instrucción debe estar en un solo nivel.',
            en: 'The three levels are combined, and none replaces another. If two files contradict each other, Claude may follow either one.[^cc-memory] So each instruction should live at only one level.',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-two-files-disagree',
            type: 'single',
            objective: 'diagnose-scope',
            prompt: {
              es: 'En una empresa de mudanzas, el `~/.claude/CLAUDE.md` de una programadora pide comentarios en inglés, y el `CLAUDE.md` del proyecto, en español. Claude se los escribe unas veces en un idioma y otras en el otro. ¿Qué pasa y qué conviene hacer?',
              en: 'At a moving company, one developer’s `~/.claude/CLAUDE.md` asks for comments in English, and the project’s `CLAUDE.md` asks for them in Spanish. Claude writes hers sometimes in one language and sometimes in the other. What is happening, and what should she do?',
            },
            options: [
              {
                id: 'both-loaded',
                text: {
                  es: 'Se cargan los dos archivos. Conviene quitar esa línea del personal.',
                  en: 'Both files load. She should take that line out of the personal one.',
                },
                correct: true,
                why: {
                  es: 'Los niveles se suman, y ante dos instrucciones contrarias Claude puede seguir cualquiera. El idioma de los comentarios lo decide el proyecto, así que sobra la línea personal.',
                  en: 'The levels are combined, and with two opposite instructions Claude may follow either. The project decides the language of comments, so the personal line is the one to drop.',
                },
              },
              {
                id: 'project-replaces',
                text: {
                  es: 'El del proyecto reemplaza al personal. Conviene abrir una sesión nueva.',
                  en: 'The project one replaces the personal one. She should open a new session.',
                },
                correct: false,
                why: {
                  es: 'Ningún nivel reemplaza a otro. La sesión nueva cargaría otra vez los dos archivos, con la misma contradicción.',
                  en: 'No level replaces another. A new session would load both files again, with the same contradiction.',
                },
              },
              {
                id: 'one-per-session',
                text: {
                  es: 'Cada sesión carga uno de los dos. Conviene copiar el del proyecto en el personal.',
                  en: 'Each session loads one of the two. She should copy the project one into the personal one.',
                },
                correct: false,
                why: {
                  es: 'Los dos se cargan en todas las sesiones. Con la copia habría dos versiones que mantener, y la línea del inglés seguiría ahí.',
                  en: 'Both load in every session. The copy would leave two versions to maintain, and the English line would still be there.',
                },
              },
              {
                id: 'personal-wins',
                text: {
                  es: 'El personal manda sobre el del proyecto. Conviene repetir la regla en mayúsculas.',
                  en: 'The personal one outranks the project one. She should repeat the rule in capitals.',
                },
                correct: false,
                why: {
                  es: 'Si el personal mandara, todos los comentarios saldrían en inglés. Las mayúsculas dejan la contradicción donde está.',
                  en: 'If the personal one outranked it, every comment would be in English. Capitals leave the contradiction where it is.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'split-by-topic',
      title: {
        es: 'Un archivo largo se reparte por temas',
        en: 'A long file gets split by topic',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Tres meses después, el `CLAUDE.md` de la raíz tenía 600 líneas sobre pruebas, horas, publicaciones y cada paquete de la app. El examen llama monolítico (monolithic) a un archivo así.[^ccar-f-guide] Ocupa más contexto, que es lo que Claude tiene a la vista, y Claude lo sigue peor. Anthropic aconseja menos de 200 líneas.[^cc-memory]',
            en: 'Three months later, the `CLAUDE.md` at the root had 600 lines about tests, times, releases and each package of the app. The exam calls a file like that monolithic.[^ccar-f-guide] It takes up more context, which is what Claude has in view, and Claude follows it less well. Anthropic advises staying under 200 lines.[^cc-memory]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Una salida es la carpeta `.claude/rules/`, con un archivo por tema. Claude Code carga esos archivos al empezar, aunque `CLAUDE.md` no los mencione.[^cc-memory] (El campo `paths` limita una regla a ciertos archivos y tiene su propia lección.) Así quedó el repositorio:',
            en: 'One option is the `.claude/rules/` folder, with one file per topic. Claude Code loads those files at the start, even if `CLAUDE.md` doesn’t mention them.[^cc-memory] (The `paths` field, which limits a rule to certain files, has its own lesson.) This is how the repository ended up:',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'El repositorio, con un archivo por tema y las normas compartidas',
            en: 'The repository, with one file per topic and the shared standards',
          },
          code: {
            es: `bus-app/
├── CLAUDE.md          # vale para todo
├── .claude/
│   └── rules/
│       ├── testing.md    # un tema por archivo
│       ├── times.md
│       └── releases.md
├── standards/         # normas compartidas
│   ├── accessibility.md
│   ├── errors.md
│   └── offline.md
├── api/CLAUDE.md      # importa errors
├── drivers/CLAUDE.md  # importa errors y offline
└── map/CLAUDE.md      # importa accessibility y offline`,
            en: `bus-app/
├── CLAUDE.md          # holds everywhere
├── .claude/
│   └── rules/
│       ├── testing.md    # one topic per file
│       ├── times.md
│       └── releases.md
├── standards/         # shared standards
│   ├── accessibility.md
│   ├── errors.md
│   └── offline.md
├── api/CLAUDE.md      # imports errors
├── drivers/CLAUDE.md  # imports errors and offline
└── map/CLAUDE.md      # imports accessibility and offline`,
          },
          highlight: [5, 6, 7, 12, 13, 14],
        },
        {
          kind: 'text',
          body: {
            es: 'La otra salida es la [[import|importación]] (import), que trae otro archivo a `CLAUDE.md`. El examen la llama `@import`.[^ccar-f-guide] En el archivo se escribe solo `@` y la ruta, contada desde el archivo que la contiene.[^cc-memory] Cada norma está escrita una sola vez en `standards/`, y quien mantiene un paquete, como `map/`, elige las que se aplican ahí.',
            en: 'The other option is the [[import|import]] (importación), which brings another file into `CLAUDE.md`. The exam calls it `@import`.[^ccar-f-guide] In the file you write only `@` and the path, counted from the file that contains it.[^cc-memory] Each standard is written once, in `standards/`, and whoever maintains a package, such as `map/`, picks the ones that apply there.',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'map/CLAUDE.md, con sus dos importaciones',
            en: 'map/CLAUDE.md, with its two imports',
          },
          code: {
            es: `# Mapa de rutas

Coordenadas: primero longitud, después latitud.

@../standards/accessibility.md
@../standards/offline.md`,
            en: `# Route map

Coordinates: longitude first, then latitude.

@../standards/accessibility.md
@../standards/offline.md`,
          },
          highlight: [5, 6],
        },
        {
          kind: 'text',
          body: {
            es: 'Un archivo suelto en la raíz, con un nombre como `CLAUDE-testing.md`, no se carga si nada lo importa.[^cc-memory]',
            en: 'A loose file at the root with a name such as `CLAUDE-testing.md` doesn’t load if nothing imports it.[^cc-memory]',
          },
        },
        {
          kind: 'callout',
          tone: 'careful',
          title: {
            es: 'Repartir ordena, pero no ahorra contexto',
            en: 'Splitting keeps things tidy but doesn’t save context',
          },
          body: {
            es: 'Un archivo importado se carga entero junto con el que lo importa, y una regla sin `paths` se carga al empezar.[^cc-memory] Si a Claude le sobran líneas, hay que quitarlas o limitarlas a una parte del código.',
            en: 'An imported file loads in full along with the one that imports it, and a rule without `paths` loads at the start.[^cc-memory] If Claude has more lines than it needs, remove some or limit them to one part of the code.',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-import-size',
            type: 'single',
            objective: 'split-instructions',
            prompt: {
              es: 'En una fábrica de muebles, Claude pasa por alto líneas de un `CLAUDE.md` de 900. El equipo las reparte en seis archivos y deja en `CLAUDE.md` seis importaciones con `@`. ¿Qué recibe Claude al empezar la próxima sesión?',
              en: 'At a furniture factory, Claude misses lines in a 900-line `CLAUDE.md`. The team spreads them over six files and leaves six `@` imports in `CLAUDE.md`. What does Claude receive when the next session starts?',
            },
            options: [
              {
                id: 'same-lines',
                text: {
                  es: 'Las mismas 900 líneas, porque lo importado entra completo.',
                  en: 'The same 900 lines, because imported files come in whole.',
                },
                correct: true,
                why: {
                  es: 'Importar cambia dónde está escrito el texto, y el contexto queda igual de cargado. Para reducirlo hay que quitar líneas o limitarlas a una parte del código.',
                  en: 'Importing changes where the text is written, and the context stays just as full. To reduce it, lines have to go or be limited to one part of the code.',
                },
              },
              {
                id: 'index-only',
                text: {
                  es: 'Seis rutas, y abre cada archivo cuando aparece su tema.',
                  en: 'Six paths, and it opens each file when its topic comes up.',
                },
                correct: false,
                why: {
                  es: 'Con `@`, Claude Code trae el contenido del archivo en cuanto carga `CLAUDE.md`. No espera a que aparezca el tema.',
                  en: 'With `@`, Claude Code brings in the file’s content as soon as it loads `CLAUDE.md`. It doesn’t wait for the topic to come up.',
                },
              },
              {
                id: 'first-lines',
                text: {
                  es: 'Las primeras 200 líneas de cada uno de los archivos importados.',
                  en: 'The first 200 lines of each one of the imported files.',
                },
                correct: false,
                why: {
                  es: 'Las 200 líneas son un consejo de tamaño para quien escribe. Claude Code no corta ahí los archivos importados.',
                  en: 'The 200 lines are advice on size for whoever writes the file. Claude Code doesn’t cut imported files there.',
                },
              },
              {
                id: 'nothing-yet',
                text: {
                  es: 'Solo `CLAUDE.md`, hasta que alguien apruebe cada archivo.',
                  en: 'Only `CLAUDE.md`, until somebody approves each file.',
                },
                correct: false,
                why: {
                  es: 'Esa aprobación se pide solo para archivos fuera de la carpeta donde se abrió la sesión. Estos están en el mismo proyecto.',
                  en: 'That approval is asked for only with files outside the folder where the session was opened. These are in the same project.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'see-what-loaded',
      title: {
        es: 'Antes de reescribir, mire qué se cargó',
        en: 'Before you rewrite, see what loaded',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Un lunes, Claude escribió las coordenadas de unas paradas como pide el equipo: longitud y después latitud. El martes, en otra sesión, las escribió al revés. Ismael iba a repetir la regla en mayúsculas. Irene le pidió que mirara primero si Claude la había recibido.',
            en: 'One Monday, Claude wrote the coordinates of some stops the way the team wants them: longitude first, then latitude. On Tuesday, in another session, it wrote them the other way round. Ismael was about to repeat the rule in capitals. Irene asked him to see first whether Claude had received it.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Dentro de una sesión, el comando `/memory` muestra los [[memory-file|archivos de memoria]] (memory files) y deja abrirlos. En el examen, es la forma de comprobar cuáles se cargaron y de explicar por qué dos sesiones se comportan distinto.[^ccar-f-guide]',
            en: 'Inside a session, the `/memory` command shows the [[memory-file|memory files]] (archivos de memoria) and lets you open them. On the exam, it is how you check which ones loaded and explain why two sessions behave differently.[^ccar-f-guide]',
          },
        },
        {
          kind: 'callout',
          tone: 'exam',
          title: {
            es: 'En una sesión real, confirme con otro comando',
            en: 'In a real session, confirm with another command',
          },
          body: {
            es: 'Para el examen, la respuesta es `/memory`. Hoy su lista puede incluir archivos que todavía no existen. Para confirmar lo que está cargado, use `/context all` y mire bajo «Memory files».[^cc-memory]',
            en: 'For the exam, the answer is `/memory`. Today its list can include files that don’t exist yet. To confirm what is loaded, use `/context all` and look under “Memory files”.[^cc-memory]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La regla estaba en `map/CLAUDE.md`. El lunes, Claude cambió archivos de `map/` y esas instrucciones se cargaron. El martes trabajó solo en `api/`, que ahora también envía coordenadas, y no las recibió. Como la regla ya vale para toda la app, la pasaron al `CLAUDE.md` de la raíz.',
            en: 'The rule was in `map/CLAUDE.md`. On Monday, Claude changed files in `map/` and those instructions loaded. On Tuesday it worked only in `api/`, which now sends coordinates too, and didn’t receive them. Since the rule now holds for the whole app, they moved it to the `CLAUDE.md` at the root.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Del síntoma al arreglo',
            en: 'From the symptom to the fix',
          },
          columns: [
            { es: 'Lo que se ve', en: 'What you see' },
            { es: 'Causa probable', en: 'Likely cause' },
            { es: 'Qué cambiar', en: 'What to change' },
          ],
          rows: [
            [
              {
                es: 'A una persona nueva no le llegan las instrucciones',
                en: 'A new person doesn’t get the instructions',
              },
              {
                es: 'Están en `~/.claude/` de otra persona',
                en: 'They are in somebody else’s `~/.claude/`',
              },
              {
                es: 'Pasarlas al proyecto y hacer commit',
                en: 'Move them to the project and commit',
              },
            ],
            [
              {
                es: 'Una regla se cumple en una sesión y en otra no',
                en: 'A rule is followed in one session and not in another',
              },
              {
                es: 'Está en una carpeta que la segunda sesión no tocó',
                en: 'It is in a folder the second session didn’t touch',
              },
              {
                es: 'Subirla a la raíz, si vale para todo',
                en: 'Move it up to the root, if it holds everywhere',
              },
            ],
            [
              {
                es: 'El archivo se cargó y Claude no lo sigue',
                en: 'The file loaded and Claude doesn’t follow it',
              },
              {
                es: 'El texto es vago, muy largo o contradice a otro',
                en: 'The text is vague, too long or contradicts another',
              },
              {
                es: 'Escribir algo comprobable, como «una prueba por pantalla»',
                en: 'Write something you can check, such as “one test per screen”',
              },
            ],
            [
              {
                es: 'El texto es claro y alguna vez no se cumple',
                en: 'The text is clear and once in a while it isn’t followed',
              },
              {
                es: '`CLAUDE.md` orienta a Claude, y nada lo obliga',
                en: '`CLAUDE.md` guides Claude, and nothing enforces it',
              },
              {
                es: 'Pasarlo a un permiso o a un hook, si no admite excepciones',
                en: 'Move it to a permission or a hook, if it allows no exceptions',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Las dos primeras causas son de lugar y la tercera, de redacción.[^cc-debug-config] La cuarta rara vez se arregla con más énfasis.[^cc-best-practices]',
            en: 'The first two causes are about place, and the third is about wording.[^cc-debug-config] The fourth is rarely fixed by adding emphasis.[^cc-best-practices]',
          },
        },
      ],
    },
    {
      id: 'no-exceptions',
      title: {
        es: 'Lo que no admite excepciones sale de CLAUDE.md',
        en: 'What allows no exceptions moves out of CLAUDE.md',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'El archivo `official.csv` guarda los horarios que publica la ciudad. `CLAUDE.md` decía: «IMPORTANTE: NUNCA cambie `official.csv`». Una tarde, Claude vio ahí una hora que parecía un error y la corrigió, y la app anunció un bus que no existía. La línea estaba cargada y era clara, pero Claude la recibe como contexto y trata de seguirla, sin garantía.[^cc-memory]',
            en: 'The `official.csv` file holds the timetables the city publishes. `CLAUDE.md` said: “IMPORTANT: NEVER change `official.csv`.” One afternoon, Claude saw a time there that looked like a mistake and corrected it, and the app announced a bus that didn’t exist. The line was loaded and it was clear, but Claude receives it as context and tries to follow it, with no guarantee.[^cc-memory]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La guía del examen separa tres casos.[^ccar-f-guide] Una **preferencia** admite excepciones y va en `CLAUDE.md`. Una **prohibición** va en una [[permission-rule|regla de permisos]] (permission rule). Una **acción que debe ejecutarse cada vez** va en un [[hook|hook]], una función que se ejecuta sola en un momento fijo. Las reglas de permisos y los hooks son configuración que se hace cumplir (enforced configuration): los aplica Claude Code, aunque el modelo haya decidido otra cosa.[^cc-best-practices]',
            en: 'The exam guide separates three cases.[^ccar-f-guide] A **preference** allows exceptions and goes in `CLAUDE.md`. A **prohibition** goes in a [[permission-rule|permission rule]] (regla de permisos). An **action that must run every time** goes in a [[hook|hook]], a function that runs by itself at a fixed moment. Permission rules and hooks are enforced configuration: Claude Code applies them, even if the model decided something else.[^cc-best-practices]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Las nueve tarjetas son cosas que el equipo quiere de Claude Code. Con cada una, pregúntese si el equipo aceptaría una excepción. Si no, mire si pide que algo no pase o que algo pase cada vez. Al colocarla verá con qué se escribe.',
            en: 'The nine cards are things the team wants from Claude Code. For each one, ask whether the team would accept an exception. If not, see whether it wants something not to happen or something to happen every time. Once the card is in place, you’ll see what it is written with.',
          },
        },
        {
          kind: 'lab',
          lab: {
            id: 'sorting-tray',
            layout: 'columns',
            task: {
              es: 'Fíjese en si la tarjeta admite excepciones, prohíbe algo o pide que algo se ejecute cada vez.',
              en: 'Look at whether the card allows exceptions, forbids something or asks for something to run every time.',
            },
            groups: [
              {
                id: 'claude-md',
                label: { es: 'CLAUDE.md', en: 'CLAUDE.md' },
                hint: {
                  es: 'Un dato o una preferencia',
                  en: 'A fact or a preference',
                },
              },
              {
                id: 'permission',
                label: { es: 'Regla de permisos', en: 'Permission rule' },
                hint: {
                  es: 'Algo que no debe pasar',
                  en: 'Something that must not happen',
                },
              },
              {
                id: 'hook',
                label: { es: 'Hook', en: 'Hook' },
                hint: {
                  es: 'Algo que se ejecuta cada vez',
                  en: 'Something that runs every time',
                },
              },
            ],
            cards: [
              {
                id: 'official-times',
                text: {
                  es: 'No cambiar nunca official.csv, los horarios que publica la ciudad',
                  en: 'Never change official.csv, the timetables the city publishes',
                },
                group: 'permission',
                reason: {
                  es: 'Es una prohibición sin excepciones, y una regla la hace cumplir aunque Claude crea ver un error.',
                  en: 'It is a prohibition with no exceptions, and a rule holds even when Claude thinks it has seen a mistake.',
                },
                back: {
                  es: 'deny con Edit',
                  en: 'deny with Edit',
                },
              },
              {
                id: 'format-files',
                text: {
                  es: 'Dar formato a cada archivo que Claude edite',
                  en: 'Format every file that Claude edits',
                },
                group: 'hook',
                reason: {
                  es: 'Es una acción que se repite después de cada edición, y no hace falta que Claude la recuerde.',
                  en: 'It is an action repeated after each edit, and Claude doesn’t need to remember it.',
                },
                nearMisses: [
                  {
                    group: 'claude-md',
                    why: {
                      es: 'Escrito ahí, depende de que Claude lo recuerde en cada edición. El equipo lo quiere en todas.',
                      en: 'Written there, it depends on Claude remembering at each edit. The team wants it at all of them.',
                    },
                  },
                ],
                back: {
                  es: 'PostToolUse con Edit y Write',
                  en: 'PostToolUse with Edit and Write',
                },
              },
              {
                id: 'reuse-libraries',
                text: {
                  es: 'Preferir las bibliotecas que el proyecto ya usa antes de agregar otra',
                  en: 'Prefer the libraries the project already uses over adding another one',
                },
                group: 'claude-md',
                reason: {
                  es: 'Dice «preferir». A veces hará falta una nueva, y Claude puede valorar el caso.',
                  en: 'It says “prefer”. Sometimes a new one will be needed, and Claude can weigh the case.',
                },
                nearMisses: [
                  {
                    group: 'permission',
                    why: {
                      es: 'Una prohibición también frenaría la biblioteca nueva que sí hace falta.',
                      en: 'A prohibition would also stop the new library that is really needed.',
                    },
                  },
                ],
                back: {
                  es: 'Una línea de texto',
                  en: 'One line of text',
                },
              },
              {
                id: 'city-key',
                text: {
                  es: 'No leer nunca el archivo .env, que guarda la clave del servicio de la ciudad',
                  en: 'Never read the .env file, which holds the key to the city’s service',
                },
                group: 'permission',
                reason: {
                  es: 'Una clave no admite excepciones. La regla detiene la lectura antes de que ocurra.',
                  en: 'A key allows no exceptions. The rule stops the read before it happens.',
                },
                nearMisses: [
                  {
                    group: 'claude-md',
                    why: {
                      es: 'Ahí sería una petición que Claude trata de cumplir. Nada le impediría abrir el archivo.',
                      en: 'There it would be a request that Claude tries to honor. Nothing would stop it from opening the file.',
                    },
                  },
                ],
                back: {
                  es: 'deny con Read',
                  en: 'deny with Read',
                },
              },
              {
                id: 'command-log',
                text: {
                  es: 'Anotar en un registro cada comando que Claude vaya a ejecutar',
                  en: 'Log every command Claude is about to run',
                },
                group: 'hook',
                reason: {
                  es: 'Es una acción que se repite con cada comando, sin que Claude decida nada.',
                  en: 'It is an action repeated with each command, with nothing for Claude to decide.',
                },
                nearMisses: [
                  {
                    group: 'permission',
                    why: {
                      es: 'Un permiso decide si el comando se ejecuta. No anota nada.',
                      en: 'A permission decides whether the command runs. It doesn’t write anything down.',
                    },
                  },
                ],
                back: {
                  es: 'PreToolUse con Bash',
                  en: 'PreToolUse with Bash',
                },
              },
              {
                id: 'build-command',
                text: {
                  es: 'Saber que la app se compila con npm run build',
                  en: 'Know that the app is built with npm run build',
                },
                group: 'claude-md',
                reason: {
                  es: 'Es un dato del proyecto. Claude decide cuándo le hace falta.',
                  en: 'It is a fact about the project. Claude decides when it needs it.',
                },
                nearMisses: [
                  {
                    group: 'hook',
                    why: {
                      es: 'Un hook compilaría siempre en el mismo momento. Aquí Claude solo necesita conocer el comando.',
                      en: 'A hook would build at the same moment every time. Here Claude only needs to know the command.',
                    },
                  },
                ],
                back: {
                  es: 'Una línea de texto',
                  en: 'One line of text',
                },
              },
              {
                id: 'no-push',
                text: {
                  es: 'No enviar nunca cambios al servidor de git',
                  en: 'Never send changes to the git server',
                },
                group: 'permission',
                reason: {
                  es: 'Prohíbe un comando entero, y para eso basta una regla.',
                  en: 'It forbids a whole command, and one rule is enough for that.',
                },
                nearMisses: [
                  {
                    group: 'hook',
                    why: {
                      es: 'Un hook que bloquee también podría impedirlo, pero habría que programarlo. La regla es una línea.',
                      en: 'A hook that blocks could also prevent it, but somebody would have to write it. The rule is one line.',
                    },
                  },
                ],
                back: {
                  es: 'deny con Bash',
                  en: 'deny with Bash',
                },
              },
              {
                id: 'team-notice',
                text: {
                  es: 'Avisar en el chat del equipo cada vez que Claude termine de responder',
                  en: 'Post in the team’s chat each time Claude finishes responding',
                },
                group: 'hook',
                reason: {
                  es: 'Tiene un momento fijo y tiene que ocurrir todas las veces.',
                  en: 'It has a fixed moment and has to happen every single time.',
                },
                nearMisses: [
                  {
                    group: 'claude-md',
                    why: {
                      es: 'Claude podría terminar sin avisar, y el equipo no sabría que falta un mensaje.',
                      en: 'Claude could finish without posting, and the team wouldn’t know a message is missing.',
                    },
                  },
                ],
                back: { es: 'Stop', en: 'Stop' },
              },
              {
                id: 'friendly-tone',
                text: {
                  es: 'Escribir los textos en un tono cercano, salvo en los avisos de emergencia',
                  en: 'Write texts in a friendly tone, except in emergency notices',
                },
                group: 'claude-md',
                reason: {
                  es: 'Es una preferencia con excepciones, y Claude puede reconocerlas al leer el texto.',
                  en: 'It is a preference with exceptions, and Claude can recognize them when it reads the text.',
                },
                back: {
                  es: 'Una línea de texto',
                  en: 'One line of text',
                },
              },
            ],
            example: 'official-times',
            backLabel: {
              es: 'Cómo se escribe',
              en: 'How it is written',
            },
            finding: {
              es: 'Las tres de CLAUDE.md dejan algo a juicio de Claude. Las otras seis tienen que cumplirse siempre: tres impiden algo y tres hacen algo.',
              en: 'The three in CLAUDE.md leave something to Claude’s judgment. The other six have to hold every time: three prevent something and three do something.',
            },
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Las reglas de permisos y los hooks se escriben en un archivo de configuración. En el del equipo, `deny` impide que las herramientas de Claude lean la clave, cambien los horarios oficiales o ejecuten `git push`. `PostToolUse` da formato al código después de cada edición. Un hook que se ejecuta antes de una herramienta (`PreToolUse`) también puede bloquearla, y sirve cuando la prohibición depende de una condición.[^cc-hooks]',
            en: 'Permission rules and hooks are written in a settings file. In the team’s file, `deny` stops Claude’s tools from reading the key, changing the official timetables or running `git push`. `PostToolUse` formats the code after each edit. A hook that runs before a tool (`PreToolUse`) can also block it, which helps when the prohibition depends on a condition.[^cc-hooks]',
          },
        },
        {
          kind: 'code',
          caption: {
            es: '.claude/settings.json, que se comparte con el repositorio',
            en: '.claude/settings.json, shared through the repository',
          },
          code: {
            es: `{
  "permissions": {
    "deny": [
      "Read(./.env)",
      "Edit(./official.csv)",
      "Bash(git push *)"
    ],
    "ask": ["Bash(npm install *)"]
  },
  "hooks": {
    "PostToolUse": [
      {
        "matcher": "Edit|Write",
        "hooks": [
          { "type": "command",
            "command": "npm run format" }
        ]
      }
    ]
  }
}`,
            en: `{
  "permissions": {
    "deny": [
      "Read(./.env)",
      "Edit(./official.csv)",
      "Bash(git push *)"
    ],
    "ask": ["Bash(npm install *)"]
  },
  "hooks": {
    "PostToolUse": [
      {
        "matcher": "Edit|Write",
        "hooks": [
          { "type": "command",
            "command": "npm run format" }
        ]
      }
    ]
  }
}`,
          },
          highlight: [3, 4, 5, 6, 11, 13, 16],
        },
        {
          kind: 'text',
          body: {
            es: 'Claude Code revisa primero las reglas `deny`, después las `ask`, que le preguntan, y al final las `allow`, que aprueban. Decide la primera que coincide, aunque otra sea más específica. Las reglas de todos los archivos se juntan, así que un `allow` en `.claude/settings.local.json`, el archivo privado de cada persona, no abre excepciones.[^cc-permissions] Y como con `CLAUDE.md`, lo que está en `~/.claude/settings.json` vale solo para quien lo escribió.[^cc-settings]',
            en: 'Claude Code checks the `deny` rules first, then the `ask` ones, which ask you, and last the `allow` ones, which approve. The first match decides, even if another rule is more specific. Rules from all the files are combined, so an `allow` in `.claude/settings.local.json`, each person’s private file, opens no exceptions.[^cc-permissions] And as with `CLAUDE.md`, what is in `~/.claude/settings.json` applies only to whoever wrote it.[^cc-settings]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Meses después, la octava persona clonó el repositorio. Su primera pantalla salió con la hora de la ciudad. Cuando Claude quiso corregir un horario oficial, Claude Code lo detuvo.',
            en: 'Months later, the eighth person cloned the repository. Her first screen came out in the city’s local time. When Claude tried to correct an official timetable, Claude Code stopped it.',
          },
        },
      ],
    },
  ],
  takeaways: [
    {
      es: 'Si a una persona nueva no le llegan las instrucciones, suelen estar en el `~/.claude/CLAUDE.md` de otra. Páselas al `CLAUDE.md` del proyecto y haga commit.',
      en: 'If a new person doesn’t get the instructions, they are usually in someone else’s `~/.claude/CLAUDE.md`. Move them to the project’s `CLAUDE.md` and commit.',
    },
    {
      es: 'Usuario, proyecto y carpeta se suman. El archivo de una subcarpeta se carga cuando Claude trabaja con otros archivos de ahí.',
      en: 'User, project and directory files are combined. The file in a subfolder loads when Claude works with other files in it.',
    },
    {
      es: 'Un `CLAUDE.md` largo se reparte con un archivo por tema en `.claude/rules/`, o con `@ruta` para que cada paquete importe las normas que le tocan. Repartir no ahorra contexto.',
      en: 'A long `CLAUDE.md` gets split with one file per topic in `.claude/rules/`, or with `@path` so each package imports the standards that concern it. Splitting saves no context.',
    },
    {
      es: 'Cuando dos sesiones se comporten distinto, empiece por `/memory` y compare los archivos.',
      en: 'When two sessions behave differently, start with `/memory` and compare the files.',
    },
    {
      es: 'Preferencia, `CLAUDE.md`. Prohibición, regla de permisos. Acción que debe ejecutarse cada vez, hook.',
      en: 'Preference, `CLAUDE.md`. Prohibition, permission rule. Action that must run every time, hook.',
    },
  ],
  terms: [
    {
      id: 'user-level',
      term: { es: 'nivel de usuario', en: 'user level' },
      definition: {
        es: 'Lo que está en la carpeta personal `~/.claude/`. Vale para todos los proyectos de una persona, y nadie más lo recibe.',
        en: 'What is in the personal folder `~/.claude/`. It applies to all of one person’s projects, and nobody else gets it.',
      },
    },
    {
      id: 'project-level',
      term: { es: 'nivel de proyecto', en: 'project level' },
      definition: {
        es: 'Lo que está en la raíz del repositorio o en su carpeta `.claude/`. Llega con git a todo el equipo.',
        en: 'What is at the root of the repository or in its `.claude/` folder. It reaches the whole team through git.',
      },
    },
    {
      id: 'directory-level',
      term: { es: 'nivel de carpeta', en: 'directory level' },
      definition: {
        es: 'Un `CLAUDE.md` dentro de una subcarpeta, con instrucciones para el código de esa carpeta.',
        en: 'A `CLAUDE.md` inside a subfolder, with instructions for the code in that folder.',
      },
    },
    {
      id: 'import',
      term: { es: 'importación', en: 'import' },
      definition: {
        es: 'Línea con `@` y una ruta que trae el contenido de otro archivo a `CLAUDE.md`. La guía del examen la llama `@import`.',
        en: 'A line with `@` and a path that brings another file’s content into `CLAUDE.md`. The exam guide calls it `@import`.',
      },
    },
    {
      id: 'memory-file',
      term: { es: 'archivo de memoria', en: 'memory file' },
      definition: {
        es: 'Archivo con instrucciones que Claude Code le entrega a Claude, como `CLAUDE.md` en cualquiera de sus niveles.',
        en: 'A file of instructions that Claude Code gives Claude, such as `CLAUDE.md` at any of its levels.',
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
  ],
  practice: [
    {
      id: 'practice-personal-taste',
      type: 'single',
      objective: 'diagnose-scope',
      prompt: {
        es: 'En una editorial, alguien agregó al `CLAUDE.md` de la raíz la línea «Respóndame en portugués». Desde entonces, Claude contesta en portugués a las nueve personas del equipo. ¿Dónde debería estar esa línea?',
        en: 'At a publishing house, someone added the line “Answer me in Portuguese” to the `CLAUDE.md` at the root. Since then, Claude answers all nine people on the team in Portuguese. Where should that line be?',
      },
      hint: {
        es: 'Pregúntese a cuántas personas les sirve.',
        en: 'Ask how many people it is useful to.',
      },
      options: [
        {
          id: 'own-home',
          text: {
            es: 'En el `~/.claude/CLAUDE.md` de quien la escribió.',
            en: 'In the `~/.claude/CLAUDE.md` of whoever wrote it.',
          },
          correct: true,
          why: {
            es: 'Es el gusto de una persona. En su carpeta personal la acompaña en todos sus proyectos y no viaja con git.',
            en: 'It is one person’s taste. In their home folder it follows them to all their projects and doesn’t travel with git.',
          },
        },
        {
          id: 'rules-language',
          text: {
            es: 'En `.claude/rules/language.md`, dentro del repositorio.',
            en: 'In `.claude/rules/language.md`, inside the repository.',
          },
          correct: false,
          why: {
            es: 'Esa carpeta también se comparte con git. Las nueve personas seguirían recibiendo respuestas en portugués.',
            en: 'That folder is shared through git too. All nine people would still get answers in Portuguese.',
          },
        },
        {
          id: 'own-folder',
          text: {
            es: 'En el `CLAUDE.md` de la subcarpeta donde más trabaja.',
            en: 'In the `CLAUDE.md` of the subfolder they work in most.',
          },
          correct: false,
          why: {
            es: 'Afectaría a cualquiera que trabaje en esa subcarpeta, y quien la escribió la perdería en las demás.',
            en: 'It would affect anyone who works in that subfolder, and whoever wrote it would lose it in the others.',
          },
        },
        {
          id: 'with-name',
          text: {
            es: 'En el mismo archivo, con el nombre de la persona delante.',
            en: 'In the same file, with the person’s name in front of it.',
          },
          correct: false,
          why: {
            es: 'Todas las sesiones la seguirían cargando, y Claude tendría que adivinar con quién habla.',
            en: 'Every session would still load it, and Claude would have to guess who it is talking to.',
          },
        },
      ],
    },
    {
      id: 'practice-orphan-file',
      type: 'single',
      objective: 'split-instructions',
      prompt: {
        es: 'El equipo de una radio pasó sus normas de sonido de `CLAUDE.md` a `docs/audio.md` e hizo commit. Desde entonces, Claude exporta los programas con un volumen equivocado. ¿Qué cambio hace que vuelva a recibir las normas en cada sesión?',
        en: 'A radio station’s team moved its sound standards from `CLAUDE.md` to `docs/audio.md` and committed. Since then, Claude exports the shows at the wrong volume. What change gets the standards back to Claude in every session?',
      },
      hint: {
        es: 'Piense en qué archivos carga Claude Code por su cuenta.',
        en: 'Think about which files Claude Code loads by itself.',
      },
      options: [
        {
          id: 'import-it',
          text: {
            es: 'Escribir `@docs/audio.md` en el `CLAUDE.md` de la raíz.',
            en: 'Write `@docs/audio.md` in the `CLAUDE.md` at the root.',
          },
          correct: true,
          why: {
            es: 'Con `@`, el contenido se carga junto con `CLAUDE.md`. Moverlo a `.claude/rules/` también habría servido.',
            en: 'With `@`, the content loads along with `CLAUDE.md`. Moving it to `.claude/rules/` would have worked too.',
          },
        },
        {
          id: 'mention-it',
          text: {
            es: 'Decir en `CLAUDE.md` que las normas de sonido están en `docs/`.',
            en: 'Say in `CLAUDE.md` that the sound standards are in `docs/`.',
          },
          correct: false,
          why: {
            es: 'Mencionar una carpeta no carga lo que hay en ella. Claude tendría que decidir abrir el archivo en cada sesión.',
            en: 'Mentioning a folder doesn’t load what is in it. Claude would have to decide to open the file in each session.',
          },
        },
        {
          id: 'root-name',
          text: {
            es: 'Mover el archivo a la raíz como `CLAUDE-audio.md`.',
            en: 'Move the file to the root as `CLAUDE-audio.md`.',
          },
          correct: false,
          why: {
            es: 'Claude Code busca el nombre `CLAUDE.md`. Uno parecido en la raíz queda sin cargar si nada lo importa.',
            en: 'Claude Code looks for the name `CLAUDE.md`. A similar one at the root stays unloaded if nothing imports it.',
          },
        },
        {
          id: 'each-home',
          text: {
            es: 'Copiar el archivo en la carpeta `~/.claude/` de cada persona.',
            en: 'Copy the file to each person’s `~/.claude/` folder.',
          },
          correct: false,
          why: {
            es: 'Cada copia cambiaría por su lado, y quien entre después no la tendría. Además, un `audio.md` suelto ahí tampoco se carga.',
            en: 'Each copy would change separately, and whoever joins later wouldn’t have it. Besides, a loose `audio.md` there doesn’t load either.',
          },
        },
      ],
    },
    {
      id: 'practice-loaded-but-vague',
      type: 'single',
      objective: 'verify-loaded',
      prompt: {
        es: 'Una cadena de lavanderías comprobó que su `CLAUDE.md` de 40 líneas se carga. Una de ellas dice «Escriba buenos comentarios», y Claude comenta cada archivo de una manera distinta. ¿Qué conviene cambiar primero?',
        en: 'A laundry chain has checked that its 40-line `CLAUDE.md` loads. One line says “Write good comments”, and Claude comments each file in a different way. What should the team change first?',
      },
      hint: {
        es: 'El archivo llega. ¿Dos personas entenderían lo mismo al leer la línea?',
        en: 'The file arrives. Would two people reading that line understand the same thing?',
      },
      options: [
        {
          id: 'wording',
          text: {
            es: 'La redacción: decir qué explica un comentario y dónde va.',
            en: 'The wording: say what a comment explains and where it goes.',
          },
          correct: true,
          why: {
            es: 'La línea se puede entender de muchas maneras. Una instrucción que se pueda comprobar deja menos a la interpretación.',
            en: 'The line can be understood in many ways. An instruction you can check leaves less open to interpretation.',
          },
        },
        {
          id: 'place',
          text: {
            es: 'El lugar: pasar la línea al `~/.claude/CLAUDE.md` de cada persona.',
            en: 'The place: move the line to each person’s `~/.claude/CLAUDE.md`.',
          },
          correct: false,
          why: {
            es: 'El archivo ya se carga, así que el lugar no es la causa. La misma frase vaga llegaría por otro camino.',
            en: 'The file already loads, so place isn’t the cause. The same vague line would arrive another way.',
          },
        },
        {
          id: 'emphasis',
          text: {
            es: 'El énfasis: poner la línea en mayúsculas y con «IMPORTANTE».',
            en: 'The emphasis: put the line in capitals with “IMPORTANT”.',
          },
          correct: false,
          why: {
            es: 'El énfasis no dice qué es un buen comentario. Claude seguiría decidiéndolo en cada archivo.',
            en: 'Emphasis doesn’t say what a good comment is. Claude would go on deciding that for each file.',
          },
        },
        {
          id: 'size',
          text: {
            es: 'El tamaño: repartir las 40 líneas en archivos por tema.',
            en: 'The size: spread the 40 lines over files by topic.',
          },
          correct: false,
          why: {
            es: 'Cuarenta líneas es un archivo corto. Repartirlo ayuda cuando cuesta mantenerlo, y aquí falla una frase.',
            en: 'Forty lines is a short file. Splitting helps when a file is hard to maintain, and here one line is at fault.',
          },
        },
      ],
    },
    {
      id: 'practice-hook-for-taste',
      type: 'single',
      objective: 'choose-mechanism',
      prompt: {
        es: 'Al equipo de una app de gimnasio le gustan las funciones cortas. Escribió un hook que rechaza las de más de 30 líneas, y en una semana bloqueó tres cambios que el equipo quería aceptar, uno de ellos con una función de 90 líneas. ¿Qué conviene hacer?',
        en: 'A team that builds an app for a gym likes short functions. It wrote a hook that rejects any over 30 lines, and in one week the hook blocked three changes the team wanted to accept, one of them with a 90-line function. What should the team do?',
      },
      hint: {
        es: 'Los tres cambios bloqueados le dicen qué clase de regla es.',
        en: 'The three blocked changes tell you what kind of rule it is.',
      },
      options: [
        {
          id: 'to-claude-md',
          text: {
            es: 'Quitar el hook y escribir la preferencia en `CLAUDE.md`.',
            en: 'Remove the hook and write the preference in `CLAUDE.md`.',
          },
          correct: true,
          why: {
            es: 'Es una preferencia, porque el equipo acepta excepciones. En `CLAUDE.md`, Claude puede valorar cada caso.',
            en: 'It is a preference, because the team accepts exceptions. In `CLAUDE.md`, Claude can weigh each case.',
          },
        },
        {
          id: 'to-deny',
          text: {
            es: 'Cambiar el hook por una regla `deny` sobre la herramienta `Edit`.',
            en: 'Replace the hook with a `deny` rule on the `Edit` tool.',
          },
          correct: false,
          why: {
            es: 'Esa regla impediría todas las ediciones. Una regla de permisos mira la herramienta y el archivo, y no las líneas de una función.',
            en: 'That rule would stop every edit. A permission rule looks at the tool and the file, not at the lines of a function.',
          },
        },
        {
          id: 'raise-limit',
          text: {
            es: 'Dejar el hook y subir el límite a 60 líneas por función.',
            en: 'Keep the hook and raise the limit to 60 lines per function.',
          },
          correct: false,
          why: {
            es: 'La función de 90 líneas, que el equipo quería aceptar, seguiría bloqueada. Un límite más alto tampoco mira si una función larga tiene sentido.',
            en: 'The 90-line function, which the team wanted to accept, would still be blocked. A higher limit doesn’t look at whether a long function makes sense either.',
          },
        },
        {
          id: 'list-exceptions',
          text: {
            es: 'Dejar el hook y anotar en `CLAUDE.md` las funciones exentas.',
            en: 'Keep the hook and list the exempt functions in `CLAUDE.md`.',
          },
          correct: false,
          why: {
            es: 'El hook no lee `CLAUDE.md` antes de actuar, así que seguiría bloqueando esas funciones.',
            en: 'The hook doesn’t read `CLAUDE.md` before it acts, so it would go on blocking those functions.',
          },
        },
      ],
    },
    {
      id: 'practice-private-allow',
      type: 'single',
      objective: 'choose-mechanism',
      prompt: {
        es: 'El `.claude/settings.json` de una empresa de encuestas tiene `Bash(npm publish *)` en `deny`. Una programadora agrega `Bash(npm publish --dry-run)` a `allow` en su `.claude/settings.local.json`. ¿Qué pasa cuando Claude intenta ese comando en su computadora?',
        en: 'A survey company’s `.claude/settings.json` has `Bash(npm publish *)` in `deny`. A developer adds `Bash(npm publish --dry-run)` to `allow` in her `.claude/settings.local.json`. What happens when Claude tries that command on her computer?',
      },
      hint: {
        es: 'Recuerde en qué orden revisa Claude Code las tres listas.',
        en: 'Remember the order in which Claude Code checks the three lists.',
      },
      options: [
        {
          id: 'blocked',
          text: {
            es: 'Se bloquea, porque las reglas `deny` se revisan primero.',
            en: 'It is blocked, because `deny` rules are checked first.',
          },
          correct: true,
          why: {
            es: 'Las reglas `deny` deciden antes de que se mire `allow`, y las de los dos archivos se juntan. Para permitir ese comando, el equipo tiene que cambiar la regla compartida.',
            en: 'Rules from both files are combined, and the `deny` one matches before `allow` is looked at. If the team wants to permit that command, it has to change the shared rule.',
          },
        },
        {
          id: 'more-specific',
          text: {
            es: 'Se ejecuta, porque la regla `allow` es más específica.',
            en: 'It runs, because the `allow` rule is more specific.',
          },
          correct: false,
          why: {
            es: 'Que una regla sea más específica no cambia el orden. Una regla `allow` no abre excepciones en una `deny`.',
            en: 'Being more specific doesn’t change the order. An `allow` rule can’t make an exception to a `deny` rule.',
          },
        },
        {
          id: 'local-wins',
          text: {
            es: 'Se ejecuta, porque el archivo local manda sobre el compartido.',
            en: 'It runs, because the local file outranks the shared one.',
          },
          correct: false,
          why: {
            es: 'El archivo local gana en opciones de un solo valor, como el modelo. Las listas de permisos se juntan, y ahí decide `deny`.',
            en: 'The local file wins for options with a single value, such as the model. Permission lists are combined, and there `deny` decides.',
          },
        },
        {
          id: 'asks-her',
          text: {
            es: 'Claude Code le pregunta a ella, porque las reglas se contradicen.',
            en: 'Claude Code asks her, because the rules contradict each other.',
          },
          correct: false,
          why: {
            es: 'Claude Code pregunta cuando coincide una regla `ask`. Ante un `deny`, bloquea sin preguntar.',
            en: 'Claude Code asks when an `ask` rule matches. With a `deny`, it blocks without asking.',
          },
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'quiz-new-contractor',
      type: 'single',
      objective: 'diagnose-scope',
      prompt: {
        es: 'Un estudio de arquitectura tiene cinco programadores. En sus computadoras, Claude nombra los planos como pide el estudio. En la de un contratista que clonó el repositorio ayer, no lo hace. El repositorio tiene un solo `CLAUDE.md`, corto, que no habla de esos nombres. ¿Qué explica mejor la diferencia?',
        en: 'An architecture studio has five developers. On their computers, Claude names the drawings the way the studio wants. On the computer of a contractor who cloned the repository yesterday, it doesn’t. The repository has a single, short `CLAUDE.md`, which says nothing about those names. What best explains the difference?',
      },
      options: [
        {
          id: 'in-home-folders',
          text: {
            es: 'La instrucción está en el `~/.claude/CLAUDE.md` de los cinco.',
            en: 'The instruction is in the `~/.claude/CLAUDE.md` of the five.',
          },
          correct: true,
          why: {
            es: 'Lo que está en la carpeta personal no viaja con git. Al pasar la instrucción al `CLAUDE.md` del proyecto y hacer commit, llega con el clon.',
            en: 'What is in the home folder doesn’t travel with git. Once the instruction is in the project’s `CLAUDE.md` and committed, it arrives with the clone.',
          },
        },
        {
          id: 'in-a-subfolder',
          text: {
            es: 'La instrucción está en una subcarpeta que el contratista no abrió.',
            en: 'The instruction is in a subfolder the contractor hasn’t opened.',
          },
          correct: false,
          why: {
            es: 'No hay otro `CLAUDE.md` en una subcarpeta. Esa causa encaja cuando una regla aparece y desaparece según los archivos que se tocan.',
            en: 'There is no other `CLAUDE.md` in a subfolder. That cause fits when a rule comes and goes depending on which files are touched.',
          },
        },
        {
          id: 'too-long',
          text: {
            es: 'La instrucción se pierde entre las demás líneas del `CLAUDE.md`.',
            en: 'The instruction gets lost among the other lines of `CLAUDE.md`.',
          },
          correct: false,
          why: {
            es: 'El archivo es corto y no contiene la instrucción. Uno demasiado largo fallaría también en las otras cinco computadoras.',
            en: 'The file is short and doesn’t contain the instruction. One that was too long would fail on the other five computers too.',
          },
        },
        {
          id: 'other-model',
          text: {
            es: 'El contratista usa un modelo que sigue peor las instrucciones.',
            en: 'The contractor uses a model that follows instructions less well.',
          },
          correct: false,
          why: {
            es: 'Ningún modelo puede seguir una instrucción que no recibió, y aquí no está en el repositorio.',
            en: 'No model can follow an instruction it didn’t receive, and here it isn’t in the repository.',
          },
        },
      ],
    },
    {
      id: 'quiz-one-program',
      type: 'single',
      objective: 'diagnose-scope',
      prompt: {
        es: 'Un museo tiene tres programas en un repositorio. Claude debe seguir unas reglas sobre fichas de obras cuando cualquier persona cambie archivos de `restoration/`. Los otros dos programas no las necesitan. ¿Dónde van?',
        en: 'A museum has three programs in one repository. Claude has to follow some rules about artwork records whenever anyone changes files in `restoration/`. The other two programs don’t need them. Where do they go?',
      },
      options: [
        {
          id: 'folder-file',
          text: {
            es: 'En `restoration/CLAUDE.md`, que se comparte con el repositorio.',
            en: 'In `restoration/CLAUDE.md`, which is shared through the repository.',
          },
          correct: true,
          why: {
            es: 'El archivo de una carpeta se carga cuando Claude lee o cambia otros archivos de ahí. Los otros dos programas no reciben las reglas.',
            en: 'A folder’s file loads when Claude reads or changes other files in that folder. The other two programs don’t get it.',
          },
        },
        {
          id: 'root-heading',
          text: {
            es: 'En el `CLAUDE.md` de la raíz, bajo el título «Restauración».',
            en: 'In the `CLAUDE.md` at the root, under the heading “Restoration”.',
          },
          correct: false,
          why: {
            es: 'El archivo de la raíz se carga en todas las sesiones del proyecto. Los otros programas gastarían contexto en reglas ajenas.',
            en: 'The file at the root loads in every session of the project. The other programs would spend context on rules that aren’t theirs.',
          },
        },
        {
          id: 'each-home-file',
          text: {
            es: 'En el `~/.claude/CLAUDE.md` de quienes trabajan en restauración.',
            en: 'In the `~/.claude/CLAUDE.md` of the people who work in restoration.',
          },
          correct: false,
          why: {
            es: 'Quien llegue después no las tendría, porque esa carpeta no se comparte. A los demás les aparecerían en todos sus proyectos.',
            en: 'Anyone who joins later wouldn’t have them, because that folder isn’t shared. The others would get them in all their projects.',
          },
        },
        {
          id: 'readme',
          text: {
            es: 'En `restoration/README.md`, junto a la descripción del programa.',
            en: 'In `restoration/README.md`, next to the program’s description.',
          },
          correct: false,
          why: {
            es: 'Claude Code no carga un `README.md` por su cuenta. Haría falta que Claude decidiera abrirlo o que un `CLAUDE.md` lo importara.',
            en: 'Claude Code doesn’t load a `README.md` by itself. Claude would have to decide to open it, or a `CLAUDE.md` would have to import it.',
          },
        },
      ],
    },
    {
      id: 'quiz-shared-standards',
      type: 'single',
      objective: 'split-instructions',
      prompt: {
        es: 'Un banco de semillas tiene ocho paquetes en un repositorio y cuatro documentos de normas en `standards/`. Cada paquete necesita uno o dos, y sus responsables saben cuáles. Hoy cada `CLAUDE.md` lleva copias, y varias están desactualizadas. ¿Qué diseño conviene?',
        en: 'A seed bank has eight packages in one repository and four documents of standards in `standards/`. Each package needs one or two, and the people in charge of it know which. Today each `CLAUDE.md` carries copies, and several are out of date. Which design fits best?',
      },
      options: [
        {
          id: 'each-imports',
          text: {
            es: 'El `CLAUDE.md` de cada paquete importa con `@` las normas que usa.',
            en: 'Each package’s `CLAUDE.md` uses `@` to import the standards it needs.',
          },
          correct: true,
          why: {
            es: 'Cada norma queda escrita una sola vez y cada paquete carga las suyas. Las elige quien lo mantiene, que conoce el código.',
            en: 'Each standard is written once and each package loads its own. The choice belongs to whoever maintains it and knows the code.',
          },
        },
        {
          id: 'root-imports',
          text: {
            es: 'El `CLAUDE.md` de la raíz importa con `@` las cuatro normas para todos.',
            en: 'The `CLAUDE.md` at the root uses `@` to import all four standards for everyone.',
          },
          correct: false,
          why: {
            es: 'Acaba con las copias, pero cada sesión cargaría las cuatro normas. Serviría si todos los paquetes necesitaran las cuatro.',
            en: 'It ends the copies, but every session would load all four standards. It would work if every package needed the four.',
          },
        },
        {
          id: 'all-rules',
          text: {
            es: 'Cada norma pasa a ser un archivo sin `paths` en `.claude/rules/`.',
            en: 'Each standard becomes a file without `paths` in `.claude/rules/`.',
          },
          correct: false,
          why: {
            es: 'Sin `paths`, esos archivos se cargan en todas las sesiones, también en los paquetes que no los necesitan.',
            en: 'Without `paths`, those files load in every session, including for the packages that don’t need them.',
          },
        },
        {
          id: 'scheduled-copy',
          text: {
            es: 'Una tarea semanal copia las normas al `CLAUDE.md` de cada paquete.',
            en: 'A weekly task copies the standards into each package’s `CLAUDE.md`.',
          },
          correct: false,
          why: {
            es: 'Seguiría habiendo copias, atrasadas hasta una semana, y una tarea más que mantener. La importación lee el original.',
            en: 'There would still be copies, up to a week behind, and one more task to maintain. An import reads the original.',
          },
        },
      ],
    },
    {
      id: 'quiz-split-monolith',
      type: 'single',
      objective: 'split-instructions',
      prompt: {
        es: 'El `CLAUDE.md` de una empresa de ascensores tiene 400 líneas sobre pruebas, API y despliegue. Todas valen para el repositorio entero, pero las tres personas que lo mantienen se pisan los cambios al editarlo. ¿Cómo se reparte sin que a ninguna sesión le falte algo?',
        en: 'An elevator company’s `CLAUDE.md` has 400 lines about tests, the API and deployment. All of them hold for the whole repository, but the three people who maintain it keep overwriting each other’s edits. How can it be split so that no session misses anything?',
      },
      options: [
        {
          id: 'rules-by-topic',
          text: {
            es: 'Un archivo por tema en `.claude/rules/`, como `testing.md`.',
            en: 'One file per topic in `.claude/rules/`, such as `testing.md`.',
          },
          correct: true,
          why: {
            es: 'Claude Code carga al empezar todas las reglas sin `paths` de esa carpeta. Cada persona edita su tema, y las sesiones reciben lo mismo que antes.',
            en: 'Claude Code loads every rule without `paths` in that folder at the start. Each person edits their own topic, and sessions get the same as before.',
          },
        },
        {
          id: 'root-by-topic',
          text: {
            es: 'Un archivo por tema en la raíz, como `CLAUDE-testing.md`.',
            en: 'One file per topic at the root, such as `CLAUDE-testing.md`.',
          },
          correct: false,
          why: {
            es: 'Con ese nombre, Claude Code no los carga. Haría falta una importación en `CLAUDE.md` para cada uno.',
            en: 'With that name, Claude Code doesn’t load them. `CLAUDE.md` would need an import for each one.',
          },
        },
        {
          id: 'folders-by-topic',
          text: {
            es: 'Un `CLAUDE.md` por tema en la subcarpeta que más lo usa.',
            en: 'One `CLAUDE.md` per topic in the subfolder that uses it most.',
          },
          correct: false,
          why: {
            es: 'Se cargarían solo al trabajar en esas subcarpetas, y estas instrucciones valen para el repositorio entero.',
            en: 'They would load only when working in those subfolders, and these instructions hold for the whole repository.',
          },
        },
        {
          id: 'home-rules',
          text: {
            es: 'Un archivo por tema en el `~/.claude/rules/` de quien lo mantiene.',
            en: 'One file per topic in the `~/.claude/rules/` of whoever maintains it.',
          },
          correct: false,
          why: {
            es: 'Cada tema le llegaría a una sola persona. La carpeta personal no se comparte por el repositorio.',
            en: 'Each topic would reach a single person. The home folder isn’t shared through the repository.',
          },
        },
      ],
    },
    {
      id: 'quiz-first-check',
      type: 'single',
      objective: 'verify-loaded',
      prompt: {
        es: 'En un parque eólico, Claude respeta los nombres de los sensores en la computadora de una ingeniera y los cambia en la de su compañero. Usan la misma versión del repositorio y el mismo modelo, y nadie recuerda dónde está la regla. ¿Qué hacen primero?',
        en: 'At a wind farm, Claude respects the sensor names on one engineer’s computer and changes them on her colleague’s. They have the same version of the repository and the same model, and nobody remembers where the rule is. What do they do first?',
      },
      options: [
        {
          id: 'compare-memory',
          text: {
            es: 'Ejecutar `/memory` en las dos y comparar lo que muestra.',
            en: 'Run `/memory` on both and compare the files it shows.',
          },
          correct: true,
          why: {
            es: 'El comportamiento distinto suele venir de archivos distintos, y `/memory` los muestra. Es probable que la regla esté solo en la carpeta personal de ella.',
            en: 'Different behavior often comes from different files, and `/memory` shows them. The rule is probably only in her home folder.',
          },
        },
        {
          id: 'compact-both',
          text: {
            es: 'Ejecutar `/compact` en las dos para igualar el contexto.',
            en: 'Run `/compact` on both to make the context equal.',
          },
          correct: false,
          why: {
            es: '`/compact` resume la conversación para liberar espacio. No agrega una instrucción que la sesión nunca cargó.',
            en: '`/compact` summarizes the conversation to free up space. It doesn’t add an instruction the session never loaded.',
          },
        },
        {
          id: 'repeat-louder',
          text: {
            es: 'Escribir la regla en mayúsculas en el chat de su compañero.',
            en: 'Type the rule in capitals in the colleague’s chat.',
          },
          correct: false,
          why: {
            es: 'Podría funcionar en esa sesión, y en la siguiente faltaría otra vez.',
            en: 'It might work in that session, and in the next one the rule would be missing again.',
          },
        },
        {
          id: 'clone-again',
          text: {
            es: 'Clonar otra vez el repositorio en la computadora de él.',
            en: 'Clone the repository again on his computer.',
          },
          correct: false,
          why: {
            es: 'Ya tiene la misma versión del repositorio. Si la regla está en otra carpeta personal, un clon nuevo tampoco la trae.',
            en: 'He already has the same version of the repository. If the rule is in someone else’s home folder, a new clone won’t bring it either.',
          },
        },
      ],
    },
    {
      id: 'quiz-two-sessions',
      type: 'single',
      objective: 'verify-loaded',
      prompt: {
        es: 'En una imprenta, `covers/CLAUDE.md` pide un margen de 3 mm. Ayer, Claude editó dos archivos de `covers/` y lo respetó. Hoy, en una sesión nueva abierta en la raíz, creó en `tools/` un programa que genera portadas, y salen sin margen. ¿Qué pasó?',
        en: 'At a print shop, `covers/CLAUDE.md` asks for a 3 mm margin. Yesterday, Claude edited two files in `covers/` and respected it. Today, in a new session opened at the root, it wrote a program in `tools/` that generates covers, and they come out with no margin. What happened?',
      },
      options: [
        {
          id: 'folder-not-touched',
          text: {
            es: 'La sesión de hoy no tocó `covers/`, y su `CLAUDE.md` no se cargó.',
            en: 'Today’s session didn’t touch `covers/`, so its `CLAUDE.md` didn’t load.',
          },
          correct: true,
          why: {
            es: 'El archivo de una subcarpeta se carga cuando Claude lee o cambia otro archivo de ahí. Si el margen vale para toda portada, la regla va en la raíz.',
            en: 'A subfolder’s file loads when Claude reads or changes another file in it. If the margin holds for every cover, the rule belongs at the root.',
          },
        },
        {
          id: 'root-replaced',
          text: {
            es: 'El `CLAUDE.md` de la raíz reemplazó al de `covers/` al empezar la sesión.',
            en: 'The `CLAUDE.md` at the root replaced the one in `covers/` at the start.',
          },
          correct: false,
          why: {
            es: 'Los niveles se suman y ninguno reemplaza a otro. El de `covers/` faltó porque nada hizo que se cargara.',
            en: 'The levels are combined and none replaces another. The one in `covers/` was missing because nothing made it load.',
          },
        },
        {
          id: 'session-forgot',
          text: {
            es: 'La sesión de ayer terminó, y con ella se borró la instrucción del margen.',
            en: 'Yesterday’s session ended, and the margin instruction was erased with it.',
          },
          correct: false,
          why: {
            es: 'La instrucción sigue en el archivo, y una sesión nueva que trabaje en `covers/` la recibe otra vez.',
            en: 'The instruction is still in the file, and a new session that works in `covers/` gets it again.',
          },
        },
        {
          id: 'vague-text',
          text: {
            es: 'La instrucción es vaga, y esta vez Claude la entendió distinto.',
            en: 'The instruction is vague, and this time Claude read it differently.',
          },
          correct: false,
          why: {
            es: 'Un margen de 3 mm es un dato preciso, que ayer bastó. Lo que cambió fue la carpeta en la que trabajó Claude.',
            en: 'A 3 mm margin is a precise figure, and yesterday it was enough. What changed was the folder Claude worked in.',
          },
        },
      ],
    },
    {
      id: 'quiz-closed-folder',
      type: 'single',
      objective: 'choose-mechanism',
      prompt: {
        es: 'El `CLAUDE.md` de una inmobiliaria es corto, está cargado y dice «No lea la carpeta `contracts/`». Ayer, al buscar una dirección, Claude leyó dos contratos con datos de clientes. El equipo quiere que no pueda volver a leerlos, aunque alguien lo apruebe. ¿Qué cambio conviene?',
        en: 'A real estate agency’s `CLAUDE.md` is short, it is loaded, and it says “Don’t read the `contracts/` folder”. Yesterday, while looking for an address, Claude read two contracts with customer data. The team wants to make sure it can’t read them again, even if someone approves it. Which change fits best?',
      },
      options: [
        {
          id: 'deny-read',
          text: {
            es: 'Una regla `deny` sobre `Read` para esa carpeta.',
            en: 'A `deny` rule on `Read` for that folder.',
          },
          correct: true,
          why: {
            es: 'Es una prohibición, y una regla `deny` detiene la lectura antes de que ocurra, decida lo que decida Claude.',
            en: 'It is a prohibition, and a `deny` rule stops the read before it happens, whatever Claude decides.',
          },
        },
        {
          id: 'ask-read',
          text: {
            es: 'Una regla `ask` sobre `Read` para esa carpeta.',
            en: 'An `ask` rule on `Read` for that folder.',
          },
          correct: false,
          why: {
            es: 'Con `ask`, Claude Code pregunta y una persona puede aprobar la lectura. Sirve para lo que a veces se permite, y aquí no se permite nunca.',
            en: 'With `ask`, Claude Code asks, and a person can approve the read. It fits what is sometimes allowed, and here it never is.',
          },
        },
        {
          id: 'post-hook',
          text: {
            es: 'Un hook `PostToolUse` que avise de cada lectura.',
            en: 'A `PostToolUse` hook that reports each read.',
          },
          correct: false,
          why: {
            es: 'Ese hook se ejecuta después de la lectura, cuando Claude ya recibió los datos. Para impedirla haría falta uno que se ejecute antes, `PreToolUse`.',
            en: 'That hook runs after the read, when Claude already has the data. Preventing it takes one that runs before, `PreToolUse`.',
          },
        },
        {
          id: 'never-line',
          text: {
            es: 'La misma línea, con «NUNCA» y al comienzo del archivo.',
            en: 'The same line, with “NEVER” and at the top of the file.',
          },
          correct: false,
          why: {
            es: 'Seguiría siendo una orientación, y Claude ya pasó por alto esa línea. El énfasis no le impide leer los contratos.',
            en: 'It would still be guidance, and Claude already missed that line. Emphasis doesn’t stop it from reading the contracts.',
          },
        },
      ],
    },
    {
      id: 'quiz-skipped-tests',
      type: 'single',
      objective: 'choose-mechanism',
      prompt: {
        es: 'El `CLAUDE.md` de una app para donar sangre dice «Ejecute `npm test` antes de terminar». El archivo es corto y está cargado. Aun así, Claude terminó dos veces sin hacerlo, y el equipo necesita que las pruebas se ejecuten siempre. ¿Qué cambio corresponde?',
        en: 'The `CLAUDE.md` of a blood donation app says “Run `npm test` before you finish”. The file is short and it is loaded. Even so, Claude finished twice without doing it, and the team needs the tests to run every time. Which change fits?',
      },
      options: [
        {
          id: 'stop-hook',
          text: {
            es: 'Un hook que ejecute las pruebas cuando Claude vaya a terminar.',
            en: 'A hook that runs the tests when Claude is about to finish.',
          },
          correct: true,
          why: {
            es: 'Es una acción que debe ejecutarse cada vez. Claude Code lanza el hook en ese momento, recuerde Claude la instrucción o no.',
            en: 'It is an action that must run every time. Claude Code starts the hook at that moment, whether or not Claude remembers the instruction.',
          },
        },
        {
          id: 'louder-line',
          text: {
            es: 'Una línea con «IMPORTANTE» y mayúsculas al comienzo del archivo.',
            en: 'A line with “IMPORTANT” and capitals at the beginning of the file.',
          },
          correct: false,
          why: {
            es: 'Sigue siendo texto que Claude lee y decide cómo aplicar. La instrucción ya era clara, y más énfasis no la vuelve obligatoria.',
            en: 'It is still text that Claude reads and decides how to apply. The instruction was already clear, and more emphasis doesn’t make it binding.',
          },
        },
        {
          id: 'allow-tests',
          text: {
            es: 'Una regla `allow` para `Bash(npm test)` en la configuración del proyecto.',
            en: 'An `allow` rule for `Bash(npm test)` in the project’s settings.',
          },
          correct: false,
          why: {
            es: 'Evita que Claude Code pida permiso para las pruebas. Nada hace que Claude las empiece.',
            en: 'It keeps Claude Code from asking for permission to run the tests. Nothing makes Claude start them.',
          },
        },
        {
          id: 'own-rule-file',
          text: {
            es: 'Un archivo `testing.md` sobre las pruebas en `.claude/rules/`.',
            en: 'A `testing.md` file about the tests in `.claude/rules/`.',
          },
          correct: false,
          why: {
            es: 'Las reglas de esa carpeta orientan igual que `CLAUDE.md`. Ordenan el texto, y Claude podría volver a pasarlo por alto.',
            en: 'Rules in that folder are guidance, like `CLAUDE.md`. They tidy up the text, and Claude could miss it again.',
          },
        },
      ],
    },
  ],
  flashcards: [
    {
      id: 'card-new-person',
      front: {
        es: 'Una persona nueva no recibe las instrucciones del equipo. ¿Cuál es la causa más probable?',
        en: 'A new person doesn’t get the team’s instructions. What is the most likely cause?',
      },
      back: {
        es: 'Están en `~/.claude/CLAUDE.md` de otra persona. Páselas al `CLAUDE.md` del proyecto y haga commit.',
        en: 'They are in somebody else’s `~/.claude/CLAUDE.md`. Move them to the project’s `CLAUDE.md` and commit.',
      },
    },
    {
      id: 'card-subfolder',
      front: {
        es: 'Abrió Claude Code en la raíz. ¿Cuándo se carga el `CLAUDE.md` de una subcarpeta?',
        en: 'You opened Claude Code at the root. When does the `CLAUDE.md` in a subfolder load?',
      },
      back: {
        es: 'Cuando Claude lee o cambia otro archivo de esa subcarpeta.',
        en: 'When Claude reads or changes another file in that subfolder.',
      },
    },
    {
      id: 'card-import',
      front: {
        es: '¿Cómo se escribe en `CLAUDE.md` lo que el examen llama `@import`?',
        en: 'How do you write in `CLAUDE.md` what the exam calls `@import`?',
      },
      back: {
        es: 'Con `@` y la ruta, como `@../standards/offline.md`. Ordena las normas y no ahorra contexto.',
        en: 'With `@` and the path, such as `@../standards/offline.md`. It organizes the standards and saves no context.',
      },
    },
    {
      id: 'card-rules-folder',
      front: {
        es: '¿Para qué sirve `.claude/rules/` cuando `CLAUDE.md` ya es muy largo?',
        en: 'What is `.claude/rules/` for when `CLAUDE.md` has grown too long?',
      },
      back: {
        es: 'Para repartirlo en un archivo por tema, como `testing.md`. Claude Code los encuentra sin que nadie los importe.',
        en: 'To split it into one file per topic, such as `testing.md`. Claude Code finds them without anyone importing them.',
      },
    },
    {
      id: 'card-memory',
      front: {
        es: 'Dos sesiones se comportan distinto. ¿Qué comando usa primero?',
        en: 'Two sessions behave differently. Which command do you use first?',
      },
      back: {
        es: '`/memory`, para ver los archivos de memoria de cada una.',
        en: '`/memory`, to see the memory files of each one.',
      },
    },
    {
      id: 'card-three-places',
      front: {
        es: 'Preferencia, prohibición y acción que debe ejecutarse cada vez: ¿dónde va cada una?',
        en: 'Preference, prohibition and action that must run every time: where does each one go?',
      },
      back: {
        es: '`CLAUDE.md`, regla de permisos y hook.',
        en: '`CLAUDE.md`, permission rule and hook.',
      },
    },
    {
      id: 'card-deny-first',
      front: {
        es: 'Un `deny` y un `allow` coinciden con el mismo comando. ¿Qué pasa?',
        en: 'A `deny` and an `allow` both match the same command. What happens?',
      },
      back: {
        es: 'Se bloquea. El orden es `deny`, `ask`, `allow`, y decide la primera regla que coincide.',
        en: 'It is blocked. The order is `deny`, `ask`, `allow`, and the first rule that matches decides.',
      },
    },
  ],
}
