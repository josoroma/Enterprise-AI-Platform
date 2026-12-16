import type { Lesson } from '@/lib/content/schema'

export const MCP_SERVERS: Lesson = {
  id: 'mcp-servers',
  title: {
    es: 'Un servidor MCP para el equipo o solo para usted',
    en: 'An MCP server for the team or just for you',
  },
  summary: {
    es: 'Una programadora conecta tres servidores MCP: los del equipo solo le llegan a ella, y su experimento les llega a todos. Al terminar sabrá en qué archivo va cada servidor, cómo dejar la clave fuera del repositorio y qué hacer cuando Claude no usa la herramienta que usted conectó.',
    en: 'A developer connects three MCP servers: the team’s reach only her, and her experiment reaches everyone. By the end you’ll know which file each server goes in, how to keep the key out of the repository, and what to do when Claude doesn’t use the tool you connected.',
  },
  minutes: 32,
  reviewed: '2026-12-16',
  objectives: [
    {
      id: 'choose-scope',
      text: {
        es: 'Decidir si un servidor MCP va en `.mcp.json` o en `~/.claude.json`, según quién lo necesita.',
        en: 'Decide whether an MCP server goes in `.mcp.json` or in `~/.claude.json`, depending on who needs it.',
      },
      tasks: ['2.4'],
      sections: ['only-on-one-computer', 'community-or-your-own'],
    },
    {
      id: 'keep-secrets-out',
      text: {
        es: 'Escribir un `.mcp.json` compartido que pida el token con una variable de entorno, y reconocer qué falla cuando falta la variable.',
        en: 'Write a shared `.mcp.json` that asks for the token through an environment variable, and recognize what fails when the variable is missing.',
      },
      tasks: ['2.4'],
      sections: ['token-by-name'],
    },
    {
      id: 'guide-tool-choice',
      text: {
        es: 'Decir qué herramientas tiene Claude con varios servidores conectados, y corregir el caso en que prefiere Grep a una herramienta MCP más capaz.',
        en: 'Say which tools Claude has with several servers connected, and fix the case where it prefers Grep to a more capable MCP tool.',
      },
      tasks: ['2.4'],
      sections: ['every-tool-at-once'],
    },
    {
      id: 'offer-catalog',
      text: {
        es: 'Elegir entre un recurso y una herramienta, y usar un catálogo para ahorrar llamadas de exploración.',
        en: 'Choose between a resource and a tool, and use a catalog to save exploratory calls.',
      },
      tasks: ['2.4'],
      sections: ['catalog-as-resource'],
    },
    {
      id: 'pick-server',
      text: {
        es: 'Elegir entre un servidor de la comunidad y uno propio.',
        en: 'Choose between a community server and one of your own.',
      },
      tasks: ['2.4'],
      sections: ['community-or-your-own'],
    },
  ],
  sections: [
    {
      id: 'only-on-one-computer',
      title: {
        es: 'Los servidores del equipo estaban en una sola computadora',
        en: 'The team’s servers were on a single computer',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Yolanda trabaja en una empresa de doce personas que hace un programa para clínicas veterinarias. Escribe el código con Claude Code, el agente de Anthropic que lee un repositorio, cambia archivos y ejecuta comandos. Para que Claude consulte también las tareas del equipo y las fichas de los animales, le conectó dos [[mcp-server|servidores MCP]] (MCP servers): `tickets` y `clinic`. MCP (Model Context Protocol) es un estándar abierto,[^cc-mcp] y un servidor MCP es un programa que le ofrece a Claude las herramientas y los datos de otro sistema.[^mcp-server-concepts]',
            en: 'Yolanda works at a twelve-person company that makes software for veterinary clinics. She writes the code with Claude Code, Anthropic’s agent that reads a repository, changes files and runs commands. So that Claude could also look up the team’s tasks and the animals’ records, she connected two [[mcp-server|MCP servers]] (servidores MCP): `tickets` and `clinic`. MCP (Model Context Protocol) is an open standard,[^cc-mcp] and an MCP server is a program that offers Claude the tools and data of another system.[^mcp-server-concepts]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El lunes entró a trabajar Dora. Clonó el repositorio, abrió Claude Code y preguntó qué tareas tenía. Claude no pudo contestarle, porque en la sesión de ella no estaban ni `tickets` ni `clinic`. Sí estaba `x-ray`, un servidor para buscar radiografías que Yolanda apenas estaba probando. Además, en un archivo del repositorio se leía un token de acceso (access token), una clave que le abre `clinic` a quien la tenga.',
            en: 'On Monday Dora joined. She cloned the repository, opened Claude Code and asked which tasks were hers. Claude couldn’t tell her, because her session had neither `tickets` nor `clinic`. It did have `x-ray`, a server for finding X-rays that Yolanda was only trying out. And one of the files in the repository showed an access token (token de acceso), a key that opens `clinic` to whoever has it.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El laboratorio empieza ese lunes, con tres lugares donde poner las cosas. `~/.claude.json` está en la carpeta personal de cada quien, que se abrevia `~`. `.mcp.json` está en la raíz del repositorio. `CLINIC_API_KEY` es una [[environment-variable|variable de entorno]] (environment variable), un valor con nombre que se define en cada computadora. Elija una tarjeta y después un lugar, y mire a quién le llega: a Yolanda, a Dora o a Yolanda cuando abre otro proyecto suyo. Busque que cada cosa llegue a quien la necesita y a nadie más.',
            en: 'The lab starts on that Monday, with three places to put things. `~/.claude.json` is in each person’s home folder, which is written `~` for short. `.mcp.json` is at the root of the repository. `CLINIC_API_KEY` is an [[environment-variable|environment variable]] (variable de entorno), a value with a name that is set on each computer. Choose a card and then a place, and look at who gets it: Yolanda, Dora, or Yolanda when she opens another project of hers. Try to get each thing to whoever needs it and to nobody else.',
          },
        },
        {
          kind: 'lab',
          lab: {
            id: 'config-scope',
            owner: 'Yolanda',
            opening: {
              es: 'Yolanda agregó los servidores del equipo solo para ella. En el archivo que comparten puso su experimento y escribió el token.',
              en: 'Yolanda added the team’s servers only for herself. In the file they share, she put her experiment and wrote the token.',
            },
            places: [
              {
                id: 'user',
                path: '~/.claude.json',
                scope: 'user',
              },
              {
                id: 'project',
                path: '.mcp.json',
                scope: 'project',
              },
              {
                id: 'variable',
                path: 'CLINIC_API_KEY',
                scope: 'machine',
              },
            ],
            sessions: [
              {
                id: 'yolanda',
                name: {
                  es: 'Yolanda',
                  en: 'Yolanda',
                },
                isOwner: true,
                note: {
                  es: 'en el proyecto',
                  en: 'in the project',
                },
              },
              {
                id: 'dora',
                name: {
                  es: 'Dora',
                  en: 'Dora',
                },
                note: {
                  es: 'en el proyecto',
                  en: 'in the project',
                },
              },
              {
                id: 'elsewhere',
                name: {
                  es: 'Yolanda',
                  en: 'Yolanda',
                },
                said: {
                  es: 'la sesión del otro proyecto',
                  en: 'the other project’s session',
                },
                isOwner: true,
                isElsewhere: true,
                note: {
                  es: 'en otro proyecto',
                  en: 'in another project',
                },
              },
            ],
            cards: [
              {
                id: 'tickets',
                text: {
                  es: 'tickets: servidor de la comunidad para las tareas pendientes del equipo.',
                  en: 'tickets: a community server for the team’s list of pending tasks.',
                },
                needs: ['yolanda', 'dora'],
                start: 'user',
                why: {
                  user: {
                    es: 'El archivo ~/.claude.json no sale de la computadora de Yolanda. Ella tiene el servidor en todos sus proyectos y Dora no lo tiene.',
                    en: 'The file ~/.claude.json never leaves Yolanda’s computer. She has the server in all her projects, and Dora doesn’t have it.',
                  },
                  project: {
                    es: 'Lo usa todo el equipo. El archivo .mcp.json viaja con git, así que Dora recibe el servidor cuando actualiza el repositorio.',
                    en: 'The whole team uses it. The file .mcp.json travels with git, so Dora gets the server when she updates the repository.',
                  },
                  variable: {
                    es: 'Una variable de entorno guarda un valor, como un token. Claude Code no busca servidores ahí.',
                    en: 'An environment variable holds a value, such as a token. Claude Code doesn’t look for servers there.',
                  },
                },
              },
              {
                id: 'clinic',
                text: {
                  es: 'clinic: servidor que escribió el equipo para consultar las fichas de los animales.',
                  en: 'clinic: a server the team wrote to look up the animals’ records.',
                },
                needs: ['yolanda', 'dora'],
                start: 'user',
                why: {
                  user: {
                    es: 'Aquí solo existe para Yolanda. Aunque el equipo escribió el servidor, la sesión de Dora no sabe que existe.',
                    en: 'Here it exists only for Yolanda. The team wrote the server, but Dora’s session doesn’t know about it.',
                  },
                  project: {
                    es: 'Es una herramienta del proyecto, así que su configuración va en el repositorio. Las herramientas de los dos servidores están disponibles a la vez.',
                    en: 'It’s a tool of the project, so its configuration goes in the repository. The tools of both servers are available at the same time.',
                  },
                  variable: {
                    es: 'La variable puede guardar el token de este servidor, pero no el servidor.',
                    en: 'The variable can hold this server’s token, but not the server.',
                  },
                },
              },
              {
                id: 'x-ray',
                text: {
                  es: 'x-ray: experimento que Yolanda prueba en todos sus proyectos.',
                  en: 'x-ray: an experiment that Yolanda is trying in all her projects.',
                },
                needs: ['yolanda', 'elsewhere'],
                start: 'project',
                why: {
                  user: {
                    es: 'Está en todos los proyectos de Yolanda y en la computadora de nadie más. Si le sirve al equipo, lo pasa a .mcp.json.',
                    en: 'It’s in all of Yolanda’s projects and on nobody else’s computer. If it turns out to help the team, she moves it to .mcp.json.',
                  },
                  project: {
                    es: 'El experimento le aparece a Dora, que no lo pidió. Y en el otro proyecto de Yolanda no está.',
                    en: 'The experiment shows up for Dora, who didn’t ask for it. And it’s missing from Yolanda’s other project.',
                  },
                  variable: {
                    es: 'Claude Code lee la lista de servidores en ~/.claude.json y en .mcp.json, no en las variables de entorno.',
                    en: 'Claude Code reads the list of servers in ~/.claude.json and .mcp.json, not in environment variables.',
                  },
                },
              },
              {
                id: 'token',
                text: {
                  es: 'El token que pide el servidor clinic para dejar entrar.',
                  en: 'The token that the clinic server asks for to let you in.',
                },
                needs: ['yolanda', 'dora'],
                start: 'project',
                secret: {
                  literal: 'demo-7f3c-90ab',
                  reference: '${CLINIC_API_KEY}',
                },
                why: {
                  user: {
                    es: 'No pasa por git, pero solo está en la computadora de Yolanda. Dora necesita su propio valor.',
                    en: 'It doesn’t go through git, but it’s only on Yolanda’s computer. Dora needs a value of her own.',
                  },
                  project: {
                    es: 'Git lo copia en todas las computadoras y lo guarda en el historial, aunque después alguien lo borre del archivo. Hay que cambiar ese token por uno nuevo.',
                    en: 'Git copies it to every computer and keeps it in the history, even if someone later deletes it from the file. That token has to be replaced.',
                  },
                  variable: {
                    es: 'El archivo .mcp.json solo dice ${CLINIC_API_KEY}, y cada computadora pone su valor. El token nunca pasa por git.',
                    en: 'The file .mcp.json only says ${CLINIC_API_KEY}, and each computer fills in its own value. The token never goes through git.',
                  },
                },
              },
            ],
            finding: {
              es: 'Los servidores del equipo van en .mcp.json y los de una sola persona, en ~/.claude.json. El token no se escribe en el archivo compartido: se pide por su nombre, con ${CLINIC_API_KEY}.',
              en: 'The team’s servers go in .mcp.json, and one person’s go in ~/.claude.json. The token isn’t written in the shared file, which asks for it by name with ${CLINIC_API_KEY}.',
            },
            simplified: {
              es: 'No hay servidores ni un token de verdad. Claude Code tiene además un alcance local, para un solo proyecto, y pide permiso antes de usar los servidores de .mcp.json. Aquí ~/.claude.json es el alcance de usuario.',
              en: 'There are no servers and no real token. Claude Code also has a local scope, for a single project, and asks for approval before it uses the servers in .mcp.json. Here ~/.claude.json is the user scope.',
            },
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El archivo en que usted escribe un servidor decide su alcance (scope), es decir, a quién le llega. El [[user-scope|alcance de usuario]] (user scope) se guarda en `~/.claude.json`: vale para todos los proyectos de una persona y no se comparte.[^cc-mcp] Ahí había puesto Yolanda `tickets` y `clinic`, y por eso Dora no los tenía. El [[project-scope|alcance de proyecto]] (project scope) se guarda en `.mcp.json`, que viaja con el repositorio.[^cc-mcp] Ahí había quedado el experimento.',
            en: 'The file you write a server in decides its scope (alcance), which means who gets it. [[user-scope|User scope]] (alcance de usuario) is stored in `~/.claude.json`: it covers all of one person’s projects and isn’t shared.[^cc-mcp] That is where Yolanda had put `tickets` and `clinic`, so Dora didn’t have them. [[project-scope|Project scope]] (alcance de proyecto) is stored in `.mcp.json`, which travels with the repository.[^cc-mcp] That is where the experiment had ended up.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Los dos alcances que nombra la guía del examen',
            en: 'The two scopes the exam guide names',
          },
          columns: [
            { es: 'Alcance y archivo', en: 'Scope and file' },
            { es: 'A quién le llega', en: 'Who gets it' },
          ],
          rows: [
            [
              { es: 'Proyecto: `.mcp.json`', en: 'Project: `.mcp.json`' },
              {
                es: 'A quien clona el repositorio. Es para los servidores que usa todo el equipo.[^ccar-f-guide]',
                en: 'Whoever clones the repository. It is for the servers the whole team uses.[^ccar-f-guide]',
              },
            ],
            [
              {
                es: 'Usuario: `~/.claude.json`',
                en: 'User: `~/.claude.json`',
              },
              {
                es: 'Solo a usted, en todos sus proyectos. Es para los servidores personales y los experimentos.[^ccar-f-guide]',
                en: 'Only you, in all your projects. It is for personal servers and experiments.[^ccar-f-guide]',
              },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'exam',
          title: {
            es: 'Claude Code tiene un tercer alcance',
            en: 'Claude Code has a third scope',
          },
          body: {
            es: 'En el examen, lo compartido (project-level) va en `.mcp.json`, y lo personal o experimental (user-level), en `~/.claude.json`. El producto tiene además un alcance local (local scope). También se guarda en `~/.claude.json`, pero vale para un solo proyecto, y es el que usa el comando `claude mcp add` si usted no indica otro.[^cc-mcp] Para tener su servidor en todos sus proyectos, agregue `--scope user`.',
            en: 'On the exam, what is shared (project-level) goes in `.mcp.json`, and what is personal or experimental (user-level) goes in `~/.claude.json`. The product also has a local scope (alcance local). It is stored in `~/.claude.json` too, but covers a single project, and it is the one the `claude mcp add` command uses unless you name another.[^cc-mcp] To have your server in all your projects, add `--scope user`.',
          },
        },
      ],
    },
    {
      id: 'token-by-name',
      title: {
        es: 'El archivo compartido pide el token por su nombre',
        en: 'The shared file asks for the token by name',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Yolanda pasó `tickets` y `clinic` a `.mcp.json` y se llevó `x-ray` a su archivo personal. Quedaba el token. Borrarlo del archivo no bastaba, porque git guarda las versiones anteriores y cualquiera que tenga el repositorio puede leerlas. Pidió que anularan ese token y que cada persona recibiera uno nuevo.',
            en: 'Yolanda moved `tickets` and `clinic` to `.mcp.json` and took `x-ray` to her personal file. That left the token. Deleting it from the file wasn’t enough, because git keeps the earlier versions and anyone who has the repository can read them. She asked for that token to be revoked and for each person to get a new one.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Así quedó el archivo del equipo. `tickets` es un programa que Claude Code inicia en cada computadora (`command`), y `clinic` está en una dirección de internet (`url`). Fíjese en las líneas marcadas: donde iría una clave hay un nombre.',
            en: 'This is how the team’s file ended up. `tickets` is a program that Claude Code starts on each computer (`command`), and `clinic` is at an internet address (`url`). Look at the highlighted lines: where a key would go, there is a name.',
          },
        },
        {
          kind: 'code',
          caption: {
            es: '.mcp.json, en la raíz del repositorio (el paquete y la dirección son inventados)',
            en: '.mcp.json, at the root of the repository (the package and the address are invented)',
          },
          code: {
            es: `{
  "mcpServers": {
    "tickets": {
      "command": "npx",
      "args": ["-y", "@example/tickets-mcp"],
      "env": { "TICKETS_TOKEN": "\${TICKETS_TOKEN}" }
    },
    "clinic": {
      "type": "http",
      "url": "https://clinic.example.com/mcp",
      "headers": {
        "Authorization": "Bearer \${CLINIC_API_KEY}"
      }
    }
  }
}`,
            en: `{
  "mcpServers": {
    "tickets": {
      "command": "npx",
      "args": ["-y", "@example/tickets-mcp"],
      "env": { "TICKETS_TOKEN": "\${TICKETS_TOKEN}" }
    },
    "clinic": {
      "type": "http",
      "url": "https://clinic.example.com/mcp",
      "headers": {
        "Authorization": "Bearer \${CLINIC_API_KEY}"
      }
    }
  }
}`,
          },
          highlight: [6, 12],
        },
        {
          kind: 'text',
          body: {
            es: 'Al leer el archivo, Claude Code cambia `${CLINIC_API_KEY}` por el valor que esa variable tiene en la computadora. Eso es la [[variable-expansion|expansión de variables de entorno]] (environment variable expansion), y funciona en `command`, `args`, `env`, `url` y `headers`.[^cc-mcp] La guía del examen da como ejemplo `${GITHUB_TOKEN}`.[^ccar-f-guide] Git guarda los nombres, y cada persona usa su propio token.',
            en: 'When Claude Code reads the file, it replaces `${CLINIC_API_KEY}` with the value that variable has on the computer. That is [[variable-expansion|environment variable expansion]] (expansión de variables de entorno), and it works in `command`, `args`, `env`, `url` and `headers`.[^cc-mcp] The exam guide gives `${GITHUB_TOKEN}` as an example.[^ccar-f-guide] Git keeps the names, and each person uses their own token.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Dora actualizó su copia y abrió Claude Code, que le pidió aprobar los servidores del proyecto antes de usarlos.[^cc-mcp] `tickets` respondió y `clinic` la rechazó, porque ella había definido solo `TICKETS_TOKEN`. Cuando una variable no está definida, el servidor recibe el texto `${CLINIC_API_KEY}` tal como está escrito. El comando `/mcp`, dentro de la sesión, avisa cuál falta.[^cc-mcp]',
            en: 'Dora updated her copy and opened Claude Code, which asked her to approve the project’s servers before using them.[^cc-mcp] `tickets` answered and `clinic` turned her away, because she had set only `TICKETS_TOKEN`. When a variable isn’t set, the server receives the text `${CLINIC_API_KEY}` exactly as written. The `/mcp` command, inside the session, says which one is missing.[^cc-mcp]',
          },
        },
        {
          kind: 'callout',
          tone: 'careful',
          title: {
            es: 'Una clave no va como valor de reserva',
            en: 'A key doesn’t go in as a default value',
          },
          body: {
            es: 'Con la forma `${NOMBRE:-valor}`, lo que sigue a `:-` es un valor de reserva (default value): Claude Code lo usa si la variable no está definida.[^cc-mcp] Sirve para un dato que cualquiera puede ver, como una dirección. Con `${CLINIC_API_KEY:-demo-7f3c-90ab}`, la clave volvería a estar escrita en git.',
            en: 'In the form `${NAME:-value}`, what follows `:-` is a default value (valor de reserva): Claude Code uses it if the variable isn’t set.[^cc-mcp] It suits something anyone may see, such as an address. With `${CLINIC_API_KEY:-demo-7f3c-90ab}`, the key would be written in git again.',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-fifth-person-rejected',
            type: 'single',
            objective: 'keep-secrets-out',
            prompt: {
              es: 'En una fábrica de paraguas, el `.mcp.json` del equipo conecta con el inventario y pide el token con `${STOCK_TOKEN}`. A cuatro personas les funciona. La quinta clonó ayer el repositorio, aprobó el servidor y no hizo nada más. El inventario la rechaza. ¿Qué conviene hacer?',
              en: 'At an umbrella factory, the team’s `.mcp.json` connects to the stock system and asks for the token with `${STOCK_TOKEN}`. It works for four people. The fifth cloned the repository yesterday, approved the server and did nothing else. The stock system turns her away. What should be done?',
            },
            options: [
              {
                id: 'set-variable',
                text: {
                  es: 'Definir `STOCK_TOKEN` en su computadora, con un token propio.',
                  en: 'Set `STOCK_TOKEN` on her computer, with a token of her own.',
                },
                correct: true,
                why: {
                  es: 'El archivo trae el nombre de la variable, y el valor lo pone cada computadora. En la de ella no hay ninguno, así que el inventario recibe el texto `${STOCK_TOKEN}` como si fuera la clave.',
                  en: 'The file brings the variable’s name, and each computer supplies the value. Hers has none, so the stock system receives the text `${STOCK_TOKEN}` as if it were the key.',
                },
              },
              {
                id: 'write-in-file',
                text: {
                  es: 'Escribir un token en `.mcp.json`, para que llegue con el clon.',
                  en: 'Write a token in `.mcp.json`, so that it arrives with the clone.',
                },
                correct: false,
                why: {
                  es: 'La clave quedaría en git, en todas las copias y en el historial. Al archivo no le falta nada, porque a cuatro personas les funciona.',
                  en: 'The key would be in git, in every copy and in the history. Nothing is missing from the file, since it works for four people.',
                },
              },
              {
                id: 'everyone-home',
                text: {
                  es: 'Pasar el servidor al `~/.claude.json` de cada persona del equipo.',
                  en: 'Move the server to the `~/.claude.json` of each person on the team.',
                },
                correct: false,
                why: {
                  es: 'A ella le seguiría faltando el token, y los cinco tendrían que configurar el servidor a mano. El alcance es el correcto: el servidor sí le llegó.',
                  en: 'She would still lack the token, and all five would have to set up the server by hand. The scope is right: the server did reach her.',
                },
              },
              {
                id: 'team-default',
                text: {
                  es: 'Agregar en `.mcp.json` un token del equipo después de `:-`.',
                  en: 'Add a team token in `.mcp.json` after `:-`.',
                },
                correct: false,
                why: {
                  es: 'Lo que sigue a `:-` está escrito en `.mcp.json`, así que el token entraría en git. El valor de reserva sirve para datos que cualquiera puede ver.',
                  en: 'What follows `:-` is written in `.mcp.json`, so the token would go into git. A default value is for things anyone may see.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'every-tool-at-once',
      title: {
        es: 'Claude tiene todas las herramientas a la vez y elige por su descripción',
        en: 'Claude has every tool at once and chooses by description',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'En la sesión de Yolanda hay ahora tres servidores: los dos del proyecto y su `x-ray`. No tiene que activar uno ni pasar de uno a otro. Las herramientas de todos los servidores configurados se descubren al conectarse (at connection time), y Claude dispone de ellas al mismo tiempo.[^ccar-f-guide] Con un solo mensaje puede leer una tarea en `tickets` y buscar una ficha en `clinic`. El comando `/mcp` muestra los tres servidores y si están conectados.[^cc-mcp]',
            en: 'Yolanda’s session now has three servers: the project’s two and her `x-ray`. She doesn’t have to activate one or switch between them. The tools of all the configured servers are discovered at connection time, and Claude has them available at the same time.[^ccar-f-guide] From a single message it can read a task in `tickets` and look up a record in `clinic`. The `/mcp` command shows the three servers and whether they are connected.[^cc-mcp]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Tener la herramienta adecuada no asegura que Claude la elija. Dora le pidió un paciente alérgico a la penicilina, para revisar la pantalla de recetas. `clinic` tiene `search_records`, que busca en las fichas actuales. Claude usó Grep, una herramienta incluida (built-in tool) en Claude Code que busca un texto dentro de los archivos. Encontró tres animales en una carpeta de ejemplos de hace dos años.',
            en: 'Having the right tool doesn’t guarantee that Claude picks it. Dora asked for a patient allergic to penicillin, to check the prescriptions screen. `clinic` has `search_records`, which searches the current records. Claude used Grep, a built-in tool (herramienta incluida) of Claude Code that looks for a text inside files. It found three animals in a folder of examples from two years ago.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Claude elige por el nombre y la descripción de cada herramienta, y la de `search_records` tenía dos palabras. Nada le decía que esa herramienta conoce las alergias ni que sus datos son los actuales. Compare las dos versiones y busque en la segunda qué hace, qué devuelve y cuándo conviene Grep.',
            en: 'Claude chooses by each tool’s name and description, and the one for `search_records` had two words. Nothing told it that this tool knows about allergies or that its data is current. Compare the two versions, and look in the second for what it does, what it returns and when Grep fits better.',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'La descripción de search_records, antes y después',
            en: 'The description of search_records, before and after',
          },
          code: {
            es: `ANTES
Busca fichas.

DESPUÉS
Busca en las fichas actuales de los animales por especie, edad,
alergia, medicamento o fecha de visita.
Devuelve hasta 20 fichas: nombre, especie, alergias y última visita.
Úsela cuando necesite datos de un paciente. En los archivos del
repositorio solo hay ejemplos viejos.
Para buscar un texto en el código, use Grep.`,
            en: `BEFORE
Searches records.

AFTER
Searches the animals’ current records by species, age, allergy,
medicine or visit date.
Returns up to 20 records: name, species, allergies and last visit.
Use it when you need a patient’s data. The files in the
repository only hold old examples.
To look for a text in the code, use Grep.`,
          },
          highlight: [5, 6, 7, 8, 9, 10],
        },
        {
          kind: 'text',
          body: {
            es: 'Ese es el arreglo que da la guía del examen: detallar lo que la herramienta MCP puede hacer y lo que devuelve, para que el agente no prefiera una herramienta incluida menos capaz, como Grep.[^ccar-f-guide] Una orden general, del tipo «use primero las herramientas MCP», podría enviar a `clinic` también las búsquedas en el código, donde Grep es la indicada.',
            en: 'That is the fix the exam guide gives: detail what the MCP tool can do and what it returns, so the agent doesn’t prefer a less capable built-in tool such as Grep.[^ccar-f-guide] A general order like “use the MCP tools first” could also send `clinic` the searches in the code, where Grep is the right tool.',
          },
        },
        {
          kind: 'callout',
          tone: 'exam',
          title: {
            es: 'Hoy Claude Code carga primero los nombres',
            en: 'Today Claude Code loads the names first',
          },
          body: {
            es: 'Para el examen, las herramientas de todos los servidores están disponibles a la vez. En Claude Code eso se mantiene, pero de forma predeterminada las definiciones completas no se cargan al empezar: Claude ve los nombres y busca cada definición cuando la necesita.[^cc-mcp] Ponga al principio de la descripción las palabras que Claude buscaría.[^cc-mcp]',
            en: 'For the exam, the tools of all the servers are available at the same time. That still holds in Claude Code, but by default the full definitions don’t load at the start: Claude sees the names and searches for each definition when it needs it.[^cc-mcp] Put the words Claude would search for at the beginning of the description.[^cc-mcp]',
          },
        },
      ],
    },
    {
      id: 'catalog-as-resource',
      title: {
        es: 'Un catálogo muestra qué hay sin tener que explorar',
        en: 'A catalog shows what is there without exploring',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Las fichas de `clinic` se reparten en 85 formularios: vacunas, cirugías, análisis de sangre. Dora preguntó qué animales tienen atrasada una vacuna, y Claude hizo once llamadas antes de consultar nada. Abría un formulario, miraba sus campos y pasaba al siguiente. Llegó al correcto, pero tardó, y la conversación quedó llena de formularios que no servían.',
            en: 'The records in `clinic` are spread over 85 forms: vaccines, surgeries, blood tests. Dora asked which animals have an overdue vaccine, and Claude made eleven calls before it queried anything. It opened a form, looked at its fields and moved on to the next. It reached the right one, but it took a while, and the conversation was left full of forms that were no use.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Claude exploraba porque no tenía dónde ver qué formularios existen. Un servidor MCP puede ofrecer, además de herramientas, [[mcp-resource|recursos]] (resources): contenido de solo lectura, como un documento o el esquema de una base de datos, que dice qué tablas y campos tiene.[^mcp-server-concepts] La guía del examen los usa como catálogos de contenido (content catalogs). Sus ejemplos son resúmenes de incidencias (issue summaries), la estructura de una documentación (documentation hierarchies) y esquemas de bases de datos (database schemas). Con el catálogo a la vista, el agente hace menos llamadas de exploración (exploratory tool calls).[^ccar-f-guide]',
            en: 'Claude was exploring because it had nowhere to see which forms exist. Besides tools, an MCP server can offer [[mcp-resource|resources]] (recursos): read-only content, such as a document or the schema of a database, which says what tables and fields it has.[^mcp-server-concepts] The exam guide uses them as content catalogs (catálogos de contenido). Its examples are issue summaries, documentation hierarchies and database schemas. With the catalog in view, the agent makes fewer exploratory tool calls (llamadas de exploración).[^ccar-f-guide]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El equipo publicó este recurso, con una línea por formulario. El servidor lo arma con los que tiene, de modo que uno nuevo aparece sin que nadie lo anote. Claude lo lee una vez y va directo a `vaccination_card`.',
            en: 'The team published this resource, with one line per form. The server builds it from the forms it has, so a new one appears without anyone writing it down. Claude reads it once and goes straight to `vaccination_card`.',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'El recurso catalog://forms del servidor clinic',
            en: 'The catalog://forms resource of the clinic server',
          },
          code: {
            es: `vaccination_card   Vacunas puestas, lote y próxima fecha
surgery_report     Cirugías: motivo, anestesia y evolución
blood_test         Análisis de sangre y valores de referencia
prescription       Recetas: medicamento, dosis y duración
weight_log         Peso en cada visita
...                (80 formularios más)`,
            en: `vaccination_card   Vaccines given, batch and next date
surgery_report     Surgeries: reason, anesthesia and recovery
blood_test         Blood tests and reference values
prescription       Prescriptions: medicine, dose and duration
weight_log         Weight at each visit
...                (80 more forms)`,
          },
          highlight: [1],
        },
        {
          kind: 'text',
          body: {
            es: 'Consultar las vacunas sigue siendo trabajo de una herramienta. Para decidir, pregúntese si Claude va a leer algo o a hacer algo. Los catálogos de contenido van en recursos, y las acciones, en herramientas.[^ccar-f-guide] Una búsqueda con filtros, que devuelve algo distinto en cada llamada, también va en una herramienta.',
            en: 'Querying the vaccines is still a job for a tool. To decide, ask yourself whether Claude is going to read something or do something. Content catalogs go in resources, and actions go in tools.[^ccar-f-guide] A search with filters, which returns something different on each call, goes in a tool too.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Publicar un recurso no lo pone por sí solo en la conversación. En Claude Code lo agrega usted al escribir `@` y elegirlo (este aparece como `@clinic:catalog://forms`), o lo lee Claude con unas herramientas que Claude Code le da para eso.[^cc-mcp]',
            en: 'Publishing a resource doesn’t put it in the conversation by itself. In Claude Code you add it by typing `@` and choosing it (this one shows up as `@clinic:catalog://forms`), or Claude reads it with tools that Claude Code gives it for that.[^cc-mcp]',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-crane-resource',
            type: 'single',
            objective: 'offer-catalog',
            prompt: {
              es: 'Una empresa que alquila grúas va a ofrecerle a su agente cuatro cosas por medio de un servidor MCP. ¿Cuál conviene publicar como recurso?',
              en: 'A company that rents out cranes is going to offer its agent four things through an MCP server. Which one fits best as a resource?',
            },
            options: [
              {
                id: 'model-list',
                text: {
                  es: 'La lista de modelos de grúa, con una línea sobre cada uno.',
                  en: 'The list of crane models, with one line about each.',
                },
                correct: true,
                why: {
                  es: 'Es contenido para leer, y le muestra al agente qué modelos hay antes de pedir nada. Sin ella tendría que averiguarlos con varias llamadas.',
                  en: 'It is content to read, and it shows the agent which models there are before it asks for anything. Without it, the agent would need several calls to find out.',
                },
              },
              {
                id: 'book-crane',
                text: {
                  es: 'La reserva de una grúa para una obra y unas fechas.',
                  en: 'The booking of a crane for a building site and some dates.',
                },
                correct: false,
                why: {
                  es: 'Reservar cambia datos en el sistema, así que es una acción y va en una herramienta. Un recurso es de solo lectura.',
                  en: 'Booking changes data in the system, so it is an action and goes in a tool. A resource is read-only.',
                },
              },
              {
                id: 'price-quote',
                text: {
                  es: 'El cálculo del precio según el modelo, los días y la distancia.',
                  en: 'The price calculation from the model, the days and the distance.',
                },
                correct: false,
                why: {
                  es: 'El resultado depende de los datos que el agente envíe en cada caso. Un cálculo así es una operación, y las operaciones van en herramientas.',
                  en: 'The result depends on the data the agent sends in each case. A calculation like that is an operation, and operations go in tools.',
                },
              },
              {
                id: 'contract-search',
                text: {
                  es: 'La búsqueda de contratos por cliente, fecha o tipo de grúa.',
                  en: 'The search for contracts by customer, date or type of crane.',
                },
                correct: false,
                why: {
                  es: 'Una búsqueda con filtros es una consulta que el agente hace cuando la necesita, y va en una herramienta. El catálogo le dice antes qué se puede buscar.',
                  en: 'A search with filters is a query the agent runs when it needs it, and it goes in a tool. A catalog tells it beforehand what can be searched for.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'community-or-your-own',
      title: {
        es: 'Escriba un servidor propio solo para lo específico de su equipo',
        en: 'Write your own server only for what is specific to your team',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Un compañero de Yolanda propuso reemplazar `tickets` por un servidor propio, para controlarlo todo. Eran tres semanas de trabajo. El programa en que la empresa anota sus tareas es muy conocido, y `tickets` es un [[community-server|servidor de la comunidad]] (community server) que ya las leía, las creaba y las cerraba.',
            en: 'One of Yolanda’s coworkers proposed replacing `tickets` with a server of their own, to control everything. It was three weeks of work. The program where the company keeps its tasks is a well-known one, and `tickets` is a [[community-server|community server]] (servidor de la comunidad) that already read, created and closed them.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La guía del examen aconseja elegir un servidor de la comunidad que ya exista para una integración estándar, como Jira, y reservar los propios (custom servers) para los flujos de trabajo específicos del equipo.[^ccar-f-guide] `tickets` está en el primer caso. `clinic` está en el segundo, porque fuera de la empresa nadie conoce esas fichas.',
            en: 'The exam guide advises choosing an existing community server for a standard integration, such as Jira, and keeping custom servers (servidores propios) for workflows specific to the team.[^ccar-f-guide] `tickets` is the first case. `clinic` is the second, because nobody outside the company knows those records.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Antes de conectar un servidor ajeno, averigüe quién lo mantiene y si confía en él, porque recibirá lo que Claude le envíe y usará el token que usted le dé. Anthropic no audita la seguridad de los servidores MCP.[^cc-security]',
            en: 'Before you connect somebody else’s server, find out who maintains it and whether you trust them, because it will receive what Claude sends it and use the token you give it. Anthropic doesn’t security-audit MCP servers.[^cc-security]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'A las dos semanas, `x-ray` encontraba bien las radiografías, y Dora y otro compañero se lo pidieron a Yolanda. Ella pasó la entrada de su archivo personal a `.mcp.json` e hizo commit. Dora actualizó su copia, aprobó el servidor y esa tarde ya lo usaba.',
            en: 'Two weeks later `x-ray` was finding X-rays reliably, and Dora and another coworker asked Yolanda for it. She moved the entry from her personal file to `.mcp.json` and committed. Dora updated her copy, approved the server and was using it that afternoon.',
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
            { es: 'La causa', en: 'The cause' },
            { es: 'El arreglo', en: 'The fix' },
          ],
          rows: [
            [
              {
                es: 'El servidor le funciona a usted y a los demás no les aparece',
                en: 'The server works for you and the others don’t see it',
              },
              {
                es: 'Está en su archivo personal',
                en: 'It is in your personal file',
              },
              {
                es: 'Pasarlo a `.mcp.json` y hacer commit',
                en: 'Move it to `.mcp.json` and commit',
              },
            ],
            [
              {
                es: 'Su experimento le aparece a todo el equipo',
                en: 'Your experiment shows up for the whole team',
              },
              { es: 'Está en `.mcp.json`', en: 'It is in `.mcp.json`' },
              {
                es: 'Pasarlo a su archivo personal',
                en: 'Move it to your personal file',
              },
            ],
            [
              {
                es: 'Hay un token en el repositorio',
                en: 'There is a token in the repository',
              },
              {
                es: 'Alguien lo escribió en el archivo compartido',
                en: 'Somebody wrote it in the shared file',
              },
              {
                es: 'Anularlo y pedir el nuevo con `${NOMBRE}`',
                en: 'Revoke it and ask for the new one with `${NAME}`',
              },
            ],
            [
              {
                es: 'El servidor rechaza solo a una persona',
                en: 'The server turns away only one person',
              },
              {
                es: 'En su computadora falta la variable',
                en: 'The variable is missing on their computer',
              },
              {
                es: 'Definirla ahí, con su propio token',
                en: 'Set it there, with their own token',
              },
            ],
            [
              {
                es: 'Claude usa Grep y deja de lado su servidor MCP, más capaz',
                en: 'Claude uses Grep and ignores your more capable MCP server',
              },
              {
                es: 'La descripción dice muy poco',
                en: 'The description says too little',
              },
              {
                es: 'Detallar qué puede hacer y qué devuelve',
                en: 'Detail what it can do and what it returns',
              },
            ],
            [
              {
                es: 'Claude hace muchas llamadas para saber qué datos hay',
                en: 'Claude makes many calls to learn what data there is',
              },
              {
                es: 'No tiene dónde verlo',
                en: 'It has nowhere to see it',
              },
              {
                es: 'Publicar un catálogo como recurso',
                en: 'Publish a catalog as a resource',
              },
            ],
          ],
        },
      ],
    },
  ],
  takeaways: [
    {
      es: 'El servidor que usa todo el equipo va en `.mcp.json`, en la raíz del repositorio. El personal o experimental va en `~/.claude.json`.',
      en: 'The server the whole team uses goes in `.mcp.json`, at the root of the repository. A personal or experimental one goes in `~/.claude.json`.',
    },
    {
      es: 'El archivo compartido pide el token con `${NOMBRE}`, y cada persona define el valor en su computadora. Un token que llegó a git se anula.',
      en: 'The shared file asks for the token with `${NAME}`, and each person sets the value on their computer. A token that reached git gets revoked.',
    },
    {
      es: 'Las herramientas de todos los servidores configurados están disponibles a la vez. Claude no pasa de un servidor a otro.',
      en: 'The tools of all the configured servers are available at the same time. Claude doesn’t move from one server to another.',
    },
    {
      es: 'Si Claude prefiere Grep a una herramienta MCP más capaz, detalle en la descripción qué puede hacer y qué devuelve.',
      en: 'If Claude prefers Grep to a more capable MCP tool, detail in the description what the tool can do and what it returns.',
    },
    {
      es: 'Un catálogo que le muestra al agente qué datos hay es un recurso. Una acción o una búsqueda con filtros es una herramienta.',
      en: 'A catalog that shows the agent what data there is is a resource. An action or a search with filters is a tool.',
    },
    {
      es: 'Use un servidor de la comunidad para una integración estándar, y escriba uno propio para un flujo de trabajo que es solo de su equipo.',
      en: 'Use a community server for a standard integration, and write your own for a workflow that is specific to your team.',
    },
  ],
  terms: [
    {
      id: 'mcp-server',
      term: {
        es: 'servidor MCP',
        en: 'MCP server',
      },
      definition: {
        es: 'Programa que le ofrece a una aplicación de IA, como Claude Code, las herramientas y los datos de otro sistema.',
        en: 'A program that offers an AI application, such as Claude Code, the tools and data of another system.',
      },
    },
    {
      id: 'project-scope',
      term: {
        es: 'alcance de proyecto',
        en: 'project scope',
      },
      definition: {
        es: 'El de un servidor escrito en `.mcp.json`. Le llega a quien clona el repositorio.',
        en: 'The scope of a server written in `.mcp.json`. It reaches whoever clones the repository.',
      },
    },
    {
      id: 'user-scope',
      term: {
        es: 'alcance de usuario',
        en: 'user scope',
      },
      definition: {
        es: 'El de un servidor escrito en `~/.claude.json` para una sola persona, que lo tiene en todos sus proyectos.',
        en: 'The scope of a server written in `~/.claude.json` for one person, who has it in all their projects.',
      },
    },
    {
      id: 'environment-variable',
      term: {
        es: 'variable de entorno',
        en: 'environment variable',
      },
      definition: {
        es: 'Valor con nombre que se define en cada computadora, fuera del código. Sirve para guardar una clave sin escribirla en el repositorio.',
        en: 'A value with a name, set on each computer and outside the code. It can hold a key without writing it in the repository.',
      },
    },
    {
      id: 'variable-expansion',
      term: {
        es: 'expansión de variables de entorno',
        en: 'environment variable expansion',
      },
      definition: {
        es: 'Lo que hace Claude Code al leer `.mcp.json`: cambia `${NOMBRE}` por el valor de esa variable en la computadora.',
        en: 'What Claude Code does when it reads `.mcp.json`: it replaces `${NAME}` with the value of that variable on the computer.',
      },
    },
    {
      id: 'mcp-resource',
      term: { es: 'recurso', en: 'resource' },
      definition: {
        es: 'Contenido de solo lectura que ofrece un servidor MCP. Como catálogo, le muestra al agente qué datos hay.',
        en: 'Read-only content that an MCP server offers. Used as a catalog, it shows the agent what data there is.',
      },
    },
    {
      id: 'community-server',
      term: {
        es: 'servidor de la comunidad',
        en: 'community server',
      },
      definition: {
        es: 'Servidor MCP ya hecho, que otras personas publican y mantienen para un sistema que usan muchos equipos.',
        en: 'A ready-made MCP server that other people publish and maintain for a system many teams use.',
      },
    },
  ],
  practice: [
    {
      id: 'practice-brewery-recipes',
      type: 'single',
      objective: 'choose-scope',
      prompt: {
        es: 'En una cervecería, una programadora agregó el servidor MCP de las recetas con alcance de usuario. Lo necesitan las seis personas del proyecto, y solo a ella le aparece. ¿Qué cambio hace que les llegue a todas, y también a quien entre después?',
        en: 'At a brewery, a developer added the MCP server for the recipes with user scope. All six people on the project need it, and it shows up only for her. What change gets it to all of them, and to anyone who joins later?',
      },
      hint: {
        es: '¿Qué archivo le llega a cada persona cuando clona el repositorio?',
        en: 'Which file does each person get when they clone the repository?',
      },
      options: [
        {
          id: 'commit-project-file',
          text: {
            es: 'Pasar la entrada a `.mcp.json`, en la raíz del repositorio, y hacer commit.',
            en: 'Move the entry to `.mcp.json`, at the root of the repository, and commit.',
          },
          correct: true,
          why: {
            es: '`.mcp.json` viaja con el repositorio, así que el servidor llega con el clon. Si mañana cambia la dirección, bastará otro commit.',
            en: '`.mcp.json` travels with the repository, so the server arrives with the clone. If the address changes tomorrow, another commit is enough.',
          },
        },
        {
          id: 'send-home-file',
          text: {
            es: 'Enviar a los demás una copia de su `~/.claude.json`, con la entrada.',
            en: 'Send the others a copy of her `~/.claude.json`, with the entry in it.',
          },
          correct: false,
          why: {
            es: 'Quien entre después tendría que pedir la copia, y cada una cambiaría por su lado. Ese archivo guarda además los servidores personales de ella.',
            en: 'Whoever joins later would have to ask for the copy, and each one would change separately. That file also holds her personal servers.',
          },
        },
        {
          id: 'settings-file',
          text: {
            es: 'Escribir la entrada en `.claude/settings.json`, que también se comparte.',
            en: 'Write the entry in `.claude/settings.json`, which is shared as well.',
          },
          correct: false,
          why: {
            es: 'Claude Code no busca servidores MCP en `settings.json`.[^cc-debug-config] El archivo llegaría a todos, y el servidor a nadie.',
            en: 'Claude Code doesn’t look for MCP servers in `settings.json`.[^cc-debug-config] The file would reach everyone, and the server nobody.',
          },
        },
        {
          id: 'describe-in-claude-md',
          text: {
            es: 'Describir el servidor en `CLAUDE.md`, con su dirección y sus herramientas.',
            en: 'Describe the server in `CLAUDE.md`, with its address and its tools.',
          },
          correct: false,
          why: {
            es: 'Claude leería que el servidor existe y no podría llamarlo. `CLAUDE.md` le da instrucciones, pero no conecta servidores.',
            en: 'Claude would read that the server exists and couldn’t call it. `CLAUDE.md` gives it instructions but doesn’t connect servers.',
          },
        },
      ],
    },
    {
      id: 'practice-planetarium-old-token',
      type: 'single',
      objective: 'keep-secrets-out',
      prompt: {
        es: 'En un planetario, un token estuvo tres semanas escrito en `.mcp.json`. Hoy el equipo lo cambió por `${SKY_TOKEN}` e hizo commit, y todo funciona. El repositorio es privado y lo han clonado quince personas. ¿Qué falta por hacer?',
        en: 'At a planetarium, a token was written in `.mcp.json` for three weeks. Today the team replaced it with `${SKY_TOKEN}` and committed, and everything works. The repository is private and fifteen people have cloned it. What is left to do?',
      },
      hint: {
        es: 'Piense en lo que git guarda de las versiones anteriores de un archivo.',
        en: 'Think about what git keeps from the earlier versions of a file.',
      },
      options: [
        {
          id: 'revoke-token',
          text: {
            es: 'Anular el token que estuvo escrito y darle uno nuevo a cada persona.',
            en: 'Revoke the token that was written there and give each person a new one.',
          },
          correct: true,
          why: {
            es: 'El token sigue en el historial de git y en quince copias. Quien lo encuentre ahí podrá usarlo hasta que alguien lo anule.',
            en: 'The token is still in git’s history and in fifteen copies. Whoever finds it there can use it until somebody revokes it.',
          },
        },
        {
          id: 'ignore-file',
          text: {
            es: 'Agregar `.mcp.json` a `.gitignore`, para que el archivo no vuelva a subirse.',
            en: 'Add `.mcp.json` to `.gitignore`, so the file isn’t committed again.',
          },
          correct: false,
          why: {
            es: 'El archivo corregido ya no tiene ninguna clave, y compartirlo es lo que le da los servidores al equipo. El token viejo seguiría en el historial.',
            en: 'The corrected file no longer holds a key, and sharing it is what gives the team its servers. The old token would still be in the history.',
          },
        },
        {
          id: 'pull-again',
          text: {
            es: 'Pedir a las quince personas que actualicen su copia del repositorio.',
            en: 'Ask the fifteen people to update their copy of the repository.',
          },
          correct: false,
          why: {
            es: 'Recibirían el archivo nuevo y conservarían las versiones anteriores, que git guarda. El token viejo seguiría siendo válido.',
            en: 'They would get the new file and still have the earlier versions, which git keeps. The old token would still be valid.',
          },
        },
        {
          id: 'nothing-private',
          text: {
            es: 'Nada más: el repositorio es privado y el archivo ya quedó corregido.',
            en: 'Nothing else: the repository is private and the file has been corrected.',
          },
          correct: false,
          why: {
            es: 'Quince personas ya tienen el token, y quien reciba acceso después podrá leerlo en el historial. Que el repositorio sea privado no anula la clave.',
            en: 'Fifteen people already have the token, and anyone given access later can read it in the history. A private repository doesn’t cancel the key.',
          },
        },
      ],
    },
    {
      id: 'practice-funicular-description',
      type: 'single',
      objective: 'guide-tool-choice',
      prompt: {
        es: 'Una empresa que repara funiculares tiene una herramienta MCP, `find_procedure`, con los procedimientos vigentes. Su descripción dice «Procedimientos». Claude no la usa y busca con Grep en una carpeta de manuales viejos. ¿Cuál de estas descripciones corrige mejor el problema?',
        en: 'A company that repairs funicular railways has an MCP tool, `find_procedure`, with the procedures in force. Its description says “Procedures”. Claude doesn’t use it and searches a folder of old manuals with Grep. Which of these descriptions fixes the problem best?',
      },
      hint: {
        es: 'Busque la que le dice a Claude qué obtiene con la herramienta y en qué casos.',
        en: 'Look for the one that tells Claude what it gets from the tool and in which cases.',
      },
      options: [
        {
          id: 'what-and-when',
          text: {
            es: '«Busca el procedimiento vigente por pieza o por falla y devuelve sus pasos. Úsela para reparaciones: los manuales de la carpeta son viejos».',
            en: '“Finds the procedure in force by part or by fault and returns its steps. Use it for repairs: the manuals in the folder are old.”',
          },
          correct: true,
          why: {
            es: 'Dice qué busca, qué devuelve y por qué conviene más que la carpeta. Con esos datos, Claude puede compararla con Grep.',
            en: 'It says what the tool finds, what it returns and why it beats the folder. With that, Claude can compare it with Grep.',
          },
        },
        {
          id: 'shout',
          text: {
            es: '«IMPORTANTE: llame a esta herramienta antes que a cualquier otra. No use Grep en ninguna tarea relacionada con los funiculares».',
            en: '“IMPORTANT: call this tool before any other one. Do not use Grep in any task related to the funicular railways.”',
          },
          correct: false,
          why: {
            es: 'Da una orden y no explica qué hace la herramienta. Claude la llamaría también para buscar un texto en el código, donde Grep es la indicada.',
            en: 'It gives an order and doesn’t explain what the tool does. Claude would also call it to look for a text in the code, where Grep is the right tool.',
          },
        },
        {
          id: 'praise',
          text: {
            es: '«Herramienta avanzada de consulta de procedimientos, rápida y precisa, creada por el equipo técnico para mejorar el trabajo diario».',
            en: '“Advanced tool for consulting procedures, fast and precise, created by the technical team to improve everyday work.”',
          },
          correct: false,
          why: {
            es: 'Elogia la herramienta sin decir qué recibe ni qué devuelve. Claude sigue sin saber en qué supera a Grep.',
            en: 'It praises the tool without saying what it takes or what it returns. Claude still doesn’t know where it beats Grep.',
          },
        },
        {
          id: 'plumbing',
          text: {
            es: '«Llama al servicio interno de documentación, versión 2, y entrega el resultado en formato JSON, con un máximo de 5 segundos de espera».',
            en: '“Calls the internal documentation service, version 2, and delivers the result in JSON format, with a maximum wait of 5 seconds.”',
          },
          correct: false,
          why: {
            es: 'Cuenta cómo funciona la herramienta por dentro. A Claude le falta saber qué puede encontrar con ella y cuándo le conviene.',
            en: 'It tells how the tool works inside. What Claude lacks is what it can find with it and when it should.',
          },
        },
      ],
    },
    {
      id: 'practice-sound-archive',
      type: 'single',
      objective: 'offer-catalog',
      prompt: {
        es: 'Un archivo sonoro quiere que su agente haga dos cosas por medio de un servidor MCP: saber qué colecciones de grabaciones existen y generar una copia digital de una grabación. ¿Qué diseño conviene?',
        en: 'A sound archive wants its agent to do two things through an MCP server: know which collections of recordings exist, and create a digital copy of a recording. Which design fits best?',
      },
      hint: {
        es: 'Una de las dos cosas se lee. La otra cambia algo.',
        en: 'One of the two things is read. The other changes something.',
      },
      options: [
        {
          id: 'list-resource-copy-tool',
          text: {
            es: 'La lista de colecciones como recurso y la copia como herramienta.',
            en: 'The list of collections as a resource and the copy as a tool.',
          },
          correct: true,
          why: {
            es: 'La lista es contenido que orienta al agente, y generar la copia es una acción. Con la lista a la vista, el agente sabe qué puede copiar.',
            en: 'The list is content that helps the agent find its way, and creating the copy is an action. With the list in view, the agent knows what it can copy.',
          },
        },
        {
          id: 'list-tool-copy-resource',
          text: {
            es: 'La lista de colecciones como herramienta y la copia como recurso.',
            en: 'The list of collections as a tool and the copy as a resource.',
          },
          correct: false,
          why: {
            es: 'Un recurso ofrece contenido para leer, así que no puede generar una copia. La lista sí podría ser una herramienta, pero el agente tendría que llamarla para enterarse de que existe algo.',
            en: 'A resource offers content to read, so it can’t create a copy. The list could be a tool, but the agent would have to call it to learn that anything exists.',
          },
        },
        {
          id: 'both-resources',
          text: {
            es: 'La lista y la copia como recursos, para que el agente vea las dos.',
            en: 'The list and the copy as resources, so that the agent sees both.',
          },
          correct: false,
          why: {
            es: 'El agente podría leer las colecciones y no tendría cómo generar la copia. Lo que hace algo en otro sistema va en una herramienta.',
            en: 'The agent could read the collections and would have no way to create the copy. Whatever does something in another system goes in a tool.',
          },
        },
        {
          id: 'one-free-text-tool',
          text: {
            es: 'La lista y la copia en una herramienta que recibe texto libre.',
            en: 'The list and the copy in one tool that takes free text.',
          },
          correct: false,
          why: {
            es: 'El agente tendría que adivinar qué escribir para cada cosa, y seguiría explorando para saber qué colecciones hay. Una herramienta con un solo propósito es más clara.',
            en: 'The agent would have to guess what to write for each thing, and it would still explore to learn which collections there are. A tool with a single purpose is clearer.',
          },
        },
      ],
    },
    {
      id: 'practice-candle-tasks',
      type: 'single',
      objective: 'pick-server',
      prompt: {
        es: 'Una fábrica de velas lleva sus tareas en un programa muy conocido. Alguien propone escribir un servidor MCP propio para conectarlo con Claude Code. Existe uno de la comunidad que está bien mantenido, que la fábrica ya revisó y que hace todo lo que el equipo necesita. ¿Qué conviene?',
        en: 'A candle factory keeps its tasks in a well-known program. Somebody proposes writing their own MCP server to connect it to Claude Code. There is a community one that is well maintained, that the factory has already reviewed and that does everything the team needs. What fits best?',
      },
      hint: {
        es: 'Pregúntese cuántos otros equipos necesitan esa misma conexión.',
        en: 'Ask yourself how many other teams need that same connection.',
      },
      options: [
        {
          id: 'use-community',
          text: {
            es: 'Usar el de la comunidad y dedicar el tiempo a lo que es propio de la fábrica.',
            en: 'Use the community one and spend the time on what is specific to the factory.',
          },
          correct: true,
          why: {
            es: 'Es una integración estándar que otros ya mantienen. Un servidor propio repetiría ese trabajo, y habría que corregirlo cada vez que el programa cambie.',
            en: 'It is a standard integration that others already maintain. A server of their own would repeat that work and need fixing each time the program changes.',
          },
        },
        {
          id: 'own-names',
          text: {
            es: 'Escribir uno propio, con los nombres de herramientas que prefiere el equipo.',
            en: 'Write their own, with the tool names that the team prefers.',
          },
          correct: false,
          why: {
            es: 'Unos nombres más cómodos no compensan escribirlo y mantenerlo. Un servidor propio se justifica cuando el flujo de trabajo es solo de ese equipo.',
            en: 'Nicer names don’t make up for writing it and maintaining it. A server of your own is worth it when the workflow is specific to that team.',
          },
        },
        {
          id: 'own-for-token',
          text: {
            es: 'Escribir uno propio, para que el token pueda ir en una variable de entorno.',
            en: 'Write their own, so that the token can go in an environment variable.',
          },
          correct: false,
          why: {
            es: 'Claude Code expande las variables de `.mcp.json` sin importar quién escribió el servidor. Con el de la comunidad, el token también queda fuera de git.',
            en: 'Claude Code expands the variables in `.mcp.json` no matter who wrote the server. With the community one, the token stays out of git too.',
          },
        },
        {
          id: 'run-both',
          text: {
            es: 'Conectar el de la comunidad y uno propio, por si alguno de los dos falla.',
            en: 'Connect the community one and their own, in case one of the two fails.',
          },
          correct: false,
          why: {
            es: 'Claude tendría dos juegos de herramientas casi iguales y elegiría peor. Si falla el programa de tareas, además, dejan de servir los dos.',
            en: 'Claude would have two nearly identical sets of tools and would choose less well. Besides, if the task program fails, both stop working.',
          },
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'quiz-balloon-weather',
      type: 'single',
      objective: 'choose-scope',
      prompt: {
        es: 'Una empresa de paseos en globo comparte un `.mcp.json`. Un programador agregó ahí un servidor del clima que todavía falla a menudo. Él lo necesita en sus tres proyectos, y sus compañeros se quejan de que Claude lo usa en las sesiones de ellos. ¿Qué conviene hacer con ese servidor?',
        en: 'A company that runs hot-air balloon rides shares an `.mcp.json`. A developer added a weather server there that still fails often. He needs it in his three projects, and his coworkers complain that Claude uses it in their sessions. What should be done with that server?',
      },
      options: [
        {
          id: 'to-his-home',
          text: {
            es: 'Pasarlo al `~/.claude.json` del programador, con alcance de usuario.',
            en: 'Move it to the developer’s `~/.claude.json`, with user scope.',
          },
          correct: true,
          why: {
            es: 'Ese archivo está solo en su computadora y vale para todos sus proyectos. Cuando el servidor funcione bien, podrá volver a `.mcp.json`.',
            en: 'That file is only on his computer and covers all his projects. When the server works well, it can go back to `.mcp.json`.',
          },
        },
        {
          id: 'experimental-name',
          text: {
            es: 'Dejarlo en `.mcp.json` y llamarlo `experimental-weather`.',
            en: 'Leave it in `.mcp.json` and name it `experimental-weather`.',
          },
          correct: false,
          why: {
            es: 'El nombre avisa a las personas, y la entrada les sigue llegando a todas. Claude seguiría teniendo esas herramientas en las demás sesiones.',
            en: 'The name warns people, and the entry still reaches all of them. Claude would still have those tools in the other sessions.',
          },
        },
        {
          id: 'three-project-files',
          text: {
            es: 'Copiarlo en el `.mcp.json` de cada uno de sus tres proyectos.',
            en: 'Copy it to the `.mcp.json` of each of his three projects.',
          },
          correct: false,
          why: {
            es: 'Lo tendría él, y también todos los que trabajan en esos tres repositorios. `.mcp.json` comparte el servidor con quien clona.',
            en: 'He would have it, and so would everyone who works in those three repositories. `.mcp.json` shares the server with whoever clones.',
          },
        },
        {
          id: 'rule-in-claude-md',
          text: {
            es: 'Escribir en `CLAUDE.md` que solo él puede usar ese servidor.',
            en: 'Write in `CLAUDE.md` that only he may use that server.',
          },
          correct: false,
          why: {
            es: 'El servidor seguiría conectado en las sesiones de todos. Claude podría pasar por alto la instrucción y volver a llamarlo.',
            en: 'The server would still be connected in everyone’s sessions. Claude could miss the instruction and call it again.',
          },
        },
      ],
    },
    {
      id: 'quiz-riding-review',
      type: 'single',
      objective: 'choose-scope',
      prompt: {
        es: 'En una empresa de paseos a caballo, una pull request agrega tres entradas a `.mcp.json`. `tasks` es un servidor de la comunidad y pide `${TASKS_TOKEN}`. `stables` es de la empresa y pide `${STABLES_TOKEN}`. `my-notes` lee los apuntes personales del autor. ¿Qué comentario conviene dejar en la revisión?',
        en: 'At a company that runs horse rides, a pull request adds three entries to `.mcp.json`. `tasks` is a community server and asks for `${TASKS_TOKEN}`. `stables` belongs to the company and asks for `${STABLES_TOKEN}`. `my-notes` reads the author’s personal notes. Which comment should the reviewer leave?',
      },
      options: [
        {
          id: 'notes-home',
          text: {
            es: '«Pase `my-notes` a su `~/.claude.json`, porque solo le sirve a usted».',
            en: '“Move `my-notes` to your `~/.claude.json`, because it is only useful to you.”',
          },
          correct: true,
          why: {
            es: 'Un servidor personal no le sirve a quien clona el repositorio. Los otros dos son del equipo y dejan el token fuera de git, así que están bien donde están.',
            en: 'A personal server is no use to whoever clones the repository. The other two belong to the team and keep the token out of git, so they are fine where they are.',
          },
        },
        {
          id: 'real-token',
          text: {
            es: '«Escriba el valor de `TASKS_TOKEN`, para que funcione al clonar».',
            en: '“Write the value of `TASKS_TOKEN`, so that it works on cloning.”',
          },
          correct: false,
          why: {
            es: 'El valor quedaría en el historial de git. Cada persona define esa variable en su computadora, y el archivo la pide por su nombre.',
            en: 'The value would stay in git’s history. Each person sets that variable on their computer, and the file asks for it by name.',
          },
        },
        {
          id: 'one-per-session',
          text: {
            es: '«Deje una sola entrada, porque cada sesión usa un servidor MCP».',
            en: '“Leave a single entry, because each session uses one MCP server.”',
          },
          correct: false,
          why: {
            es: 'Una sesión tiene a la vez las herramientas de todos los servidores configurados. No hay que escoger uno por archivo.',
            en: 'A session has the tools of all the configured servers at the same time. Nobody has to pick one per file.',
          },
        },
        {
          id: 'stables-home',
          text: {
            es: '«Pase `stables` al `~/.claude.json` de cada uno, porque pide un token».',
            en: '“Move `stables` to each person’s `~/.claude.json`, because it needs a token.”',
          },
          correct: false,
          why: {
            es: 'Pedir un token no vuelve personal a un servidor. Con la variable de entorno, la configuración se comparte y la clave no.',
            en: 'Asking for a token doesn’t make a server personal. With the environment variable, the configuration is shared and the key isn’t.',
          },
        },
      ],
    },
    {
      id: 'quiz-kiln-token',
      type: 'single',
      objective: 'keep-secrets-out',
      prompt: {
        es: 'Nueve programadores de un taller de cerámica comparten por git un `.mcp.json` que conecta con el sistema de los hornos. Cada uno tiene su propio token, y la empresa no admite claves en el repositorio. ¿Qué conviene escribir en el archivo, en el lugar del token?',
        en: 'Nine developers at a ceramics workshop share, through git, an `.mcp.json` that connects to the kiln system. Each of them has their own token, and the company allows no keys in the repository. What should the file have where the token goes?',
      },
      options: [
        {
          id: 'reference',
          text: {
            es: '`${KILN_TOKEN}`, y que cada persona defina esa variable en su computadora.',
            en: '`${KILN_TOKEN}`, with each person setting that variable on their computer.',
          },
          correct: true,
          why: {
            es: 'Git guarda el nombre de la variable, y Claude Code pone el valor que encuentra en cada computadora. Así cada quien entra con su token.',
            en: 'Git keeps the variable’s name, and Claude Code fills in the value it finds on each computer. That way each person gets in with their own token.',
          },
        },
        {
          id: 'default-key',
          text: {
            es: '`${KILN_TOKEN:-kt-4471}`, para que funcione aunque alguien olvide la variable.',
            en: '`${KILN_TOKEN:-kt-4471}`, so that it works even if someone forgets the variable.',
          },
          correct: false,
          why: {
            es: '`kt-4471` es una clave escrita en el archivo, y entraría en git. Además, quien olvidara la variable entraría con un token ajeno sin enterarse.',
            en: '`kt-4471` is a key written in the file, and it would go into git. Besides, anyone who forgot the variable would get in with somebody else’s token without noticing.',
          },
        },
        {
          id: 'base64',
          text: {
            es: 'El token codificado en base64, para que nadie lo lea a simple vista.',
            en: 'The token encoded in base64, so that nobody can read it at a glance.',
          },
          correct: false,
          why: {
            es: 'Base64 es otra manera de escribir el mismo dato, y cualquiera puede deshacerla. La clave seguiría en el repositorio.',
            en: 'Base64 is another way to write the same data, and anyone can undo it. The key would still be in the repository.',
          },
        },
        {
          id: 'second-file',
          text: {
            es: 'La ruta de `tokens.json`, un archivo del repositorio con los nueve tokens.',
            en: 'The path to `tokens.json`, a file in the repository with the nine tokens.',
          },
          correct: false,
          why: {
            es: 'Las claves cambiarían de archivo y seguirían en git. Quien clone el repositorio tendría las nueve.',
            en: 'The keys would change files and still be in git. Whoever clones the repository would have all nine.',
          },
        },
      ],
    },
    {
      id: 'quiz-stained-glass-share',
      type: 'single',
      objective: 'keep-secrets-out',
      prompt: {
        es: 'En un taller de vitrales, una programadora probó durante un mes un servidor MCP que consulta las existencias de vidrio. Lo tiene en su `~/.claude.json`, con su token escrito en la entrada. Ya funciona bien, y los otros cinco programadores del proyecto también lo necesitan. ¿Cómo conviene pasárselo?',
        en: 'At a stained glass workshop, a developer spent a month trying out an MCP server that looks up how much glass is in stock. It is in her `~/.claude.json`, with her token written in the entry. It works well now, and the other five developers on the project need it too. How should she pass it on to them?',
      },
      options: [
        {
          id: 'project-variable',
          text: {
            es: 'Llevar la entrada a `.mcp.json` con `${GLASS_TOKEN}`, y que cada quien defina el suyo.',
            en: 'Move the entry to `.mcp.json` with `${GLASS_TOKEN}`, and have each person set their own.',
          },
          correct: true,
          why: {
            es: 'El servidor llega con el repositorio, y ningún token entra en git. Cada persona define `GLASS_TOKEN` en su computadora y entra con su propia clave.',
            en: 'The server arrives with the repository, and no token goes into git. Each person sets `GLASS_TOKEN` on their computer and gets in with a key of their own.',
          },
        },
        {
          id: 'project-as-is',
          text: {
            es: 'Llevar la entrada a `.mcp.json` tal como está, porque el servidor ya está probado.',
            en: 'Move the entry to `.mcp.json` as it is, because the server has already been tried out.',
          },
          correct: false,
          why: {
            es: 'Su token quedaría en git, al alcance de quien tenga el repositorio. El servidor ya puede compartirse, pero la clave no.',
            en: 'Her token would end up in git, within reach of anyone who has the repository. The server is ready to be shared, but the key isn’t.',
          },
        },
        {
          id: 'project-fill-in',
          text: {
            es: 'Llevar la entrada a `.mcp.json` sin el token, y que cada quien escriba el suyo ahí.',
            en: 'Move the entry to `.mcp.json` without the token, and have each person write theirs there.',
          },
          correct: false,
          why: {
            es: 'Los seis tendrían una clave escrita en un archivo que está en git, y cualquier commit descuidado la subiría. Una variable de entorno la deja fuera de ese archivo.',
            en: 'All six would have a key written in a file that is in git, and any careless commit would upload it. An environment variable keeps it out of that file.',
          },
        },
        {
          id: 'by-chat',
          text: {
            es: 'Enviarles la entrada por el chat, para que cada quien la agregue a su `~/.claude.json`.',
            en: 'Send them the entry over chat, so that each one adds it to their `~/.claude.json`.',
          },
          correct: false,
          why: {
            es: 'Quien entre después no la recibiría, y habría que repetir cada cambio en seis archivos. Además, la entrada lleva el token de ella, que quedaría en el chat.',
            en: 'Anyone who joins later wouldn’t get it, and each change would have to be repeated in six files. The entry also carries her token, which would stay in the chat.',
          },
        },
      ],
    },
    {
      id: 'quiz-aquarium-two-servers',
      type: 'single',
      objective: 'guide-tool-choice',
      prompt: {
        es: 'En un acuario, el servidor MCP de compras está en `.mcp.json`. La encargada tiene además, en su `~/.claude.json`, uno que lee sus notas de trabajo. En ese proyecto probó cada uno por separado, y los dos responden. Quiere pedirle a Claude, en un solo mensaje, que compare sus notas con las últimas compras. ¿Qué tiene que hacer antes?',
        en: 'At an aquarium, the purchasing MCP server is in `.mcp.json`. The manager also has one in her `~/.claude.json` that reads her work notes. In that project she tried each one separately, and both answer. She wants to ask Claude, in a single message, to compare her notes with the latest purchases. What does she have to do first?',
      },
      options: [
        {
          id: 'nothing-more',
          text: {
            es: 'Nada: su sesión ya tiene las herramientas de los dos servidores.',
            en: 'Nothing: her session already has the tools of both servers.',
          },
          correct: true,
          why: {
            es: 'Claude Code reúne las herramientas de todos los servidores configurados, sin importar en cuál de los dos archivos estén. Claude puede llamar a uno y después al otro para una misma respuesta.',
            en: 'Claude Code brings together the tools of all the configured servers, whichever of the two files they are in. Claude can call one and then the other for the same answer.',
          },
        },
        {
          id: 'same-file',
          text: {
            es: 'Pasar sus notas a `.mcp.json`, para que los dos estén en un archivo.',
            en: 'Move her notes to `.mcp.json`, so that both are in one file.',
          },
          correct: false,
          why: {
            es: 'Claude Code lee los dos archivos en la misma sesión. El cambio no le daría nada nuevo a ella, y el servidor de sus notas les llegaría a todos.',
            en: 'Claude Code reads both files in the same session. The change would give her nothing new, and the server with her notes would reach everyone.',
          },
        },
        {
          id: 'two-sessions',
          text: {
            es: 'Abrir una sesión con cada servidor y copiar el resultado de una a otra.',
            en: 'Open a session with each server and copy the result from one to the other.',
          },
          correct: false,
          why: {
            es: 'Haría a mano lo que una sola sesión puede hacer. Los servidores de una persona y los del proyecto están conectados al mismo tiempo.',
            en: 'She would do by hand what a single session can do. A person’s servers and the project’s are connected at the same time.',
          },
        },
        {
          id: 'switch-order',
          text: {
            es: 'Indicarle a Claude qué servidor activar primero y cuándo pasar al otro.',
            en: 'Tell Claude which server to activate first and when to move to the other.',
          },
          correct: false,
          why: {
            es: 'No hay un servidor activo que cambiar. Claude ve las herramientas de los dos y decide a cuál llamar en cada paso.',
            en: 'There is no active server to switch. Claude sees the tools of both and decides which to call at each step.',
          },
        },
      ],
    },
    {
      id: 'quiz-watch-parts',
      type: 'single',
      objective: 'guide-tool-choice',
      prompt: {
        es: 'En una relojería, la herramienta MCP `part_usage` muestra qué relojes llevan una pieza. Su descripción dice «Piezas», y Claude usaba Grep en su lugar. El equipo escribió en `CLAUDE.md` «Use primero las herramientas MCP». Ahora Claude llama a `part_usage` hasta para buscar un texto en el código. ¿Qué cambio corrige la causa de los dos problemas?',
        en: 'At a watchmaker’s, the MCP tool `part_usage` shows which watches use a part. Its description says “Parts”, and Claude was using Grep instead. The team wrote in `CLAUDE.md` “Use the MCP tools first”. Now Claude calls `part_usage` even to look for a text in the code. What change fixes the cause of both problems?',
      },
      options: [
        {
          id: 'drop-and-describe',
          text: {
            es: 'Quitar la orden y detallar en la descripción qué muestra la herramienta.',
            en: 'Remove the order and detail in the description what the tool shows.',
          },
          correct: true,
          why: {
            es: 'Claude se equivoca en los dos casos porque no sabe para qué sirve `part_usage`. Con una descripción completa puede usarla para las piezas y dejarle el texto a Grep.',
            en: 'Claude gets both cases wrong because it doesn’t know what `part_usage` is for. With a full description it can use it for parts and leave text to Grep.',
          },
        },
        {
          id: 'add-exceptions',
          text: {
            es: 'Dejar la orden y anotar en `CLAUDE.md` las tareas que son para Grep.',
            en: 'Keep the order and list in `CLAUDE.md` the tasks that are for Grep.',
          },
          correct: false,
          why: {
            es: 'La lista crecería con cada caso nuevo, y la descripción seguiría diciendo «Piezas». Claude no sabría qué hacer con lo que la lista no mencione.',
            en: 'The list would grow with each new case, and the description would still say “Parts”. Claude wouldn’t know what to do with anything the list leaves out.',
          },
        },
        {
          id: 'remove-grep',
          text: {
            es: 'Quitar la orden y también Grep, para que no compita con la herramienta.',
            en: 'Remove the order and Grep as well, so that it doesn’t compete with the tool.',
          },
          correct: false,
          why: {
            es: 'Sin Grep, Claude perdería la manera indicada de buscar un texto en el código. La confusión viene de una descripción que no dice nada.',
            en: 'Without Grep, Claude would lose the right way to look for a text in the code. The confusion comes from a description that says nothing.',
          },
        },
        {
          id: 'rename-only',
          text: {
            es: 'Dejar la orden y ponerle a la herramienta el nombre `part_usage_first`.',
            en: 'Keep the order and rename the tool to `part_usage_first`.',
          },
          correct: false,
          why: {
            es: 'El nombre repetiría la orden sin decir qué hace la herramienta. Claude la llamaría todavía más a menudo cuando no corresponde.',
            en: 'The name would repeat the order without saying what the tool does. Claude would call it even more often when it doesn’t fit.',
          },
        },
      ],
    },
    {
      id: 'quiz-origami-diagrams',
      type: 'single',
      objective: 'offer-catalog',
      prompt: {
        es: 'Una escuela de origami guarda los diagramas de 160 figuras en un servidor MCP. La herramienta `open_diagram` abre uno por su nombre, y su descripción dice con detalle qué recibe y qué devuelve. Cuando alguien pide una figura, el agente prueba nombres: ayer, nueve de sus doce llamadas respondieron «no existe». ¿Qué conviene cambiar?',
        en: 'An origami school keeps the diagrams of 160 figures in an MCP server. The `open_diagram` tool opens one by its name, and its description says in detail what it takes and what it returns. When somebody asks for a figure, the agent tries out names: yesterday, nine of its twelve calls answered “does not exist”. What should change?',
      },
      options: [
        {
          id: 'list-resource',
          text: {
            es: 'Publicar como recurso la lista de diagramas, con su nombre y su tema.',
            en: 'Publish the list of diagrams as a resource, with each name and subject.',
          },
          correct: true,
          why: {
            es: 'El agente no tiene dónde ver qué diagramas hay, y por eso adivina. Con el catálogo lee los nombres una vez y abre el que le pidieron.',
            en: 'The agent has nowhere to see which diagrams exist, so it guesses. With the catalog it reads the names once and opens the one it was asked for.',
          },
        },
        {
          id: 'longer-description',
          text: {
            es: 'Ampliar la descripción de `open_diagram` con un ejemplo de respuesta.',
            en: 'Extend the description of `open_diagram` with a sample answer.',
          },
          correct: false,
          why: {
            es: 'El agente ya elige la herramienta correcta y sabe qué devuelve. Le falta saber qué nombres existen, y un ejemplo de respuesta no se los dice.',
            en: 'The agent already picks the right tool and knows what it returns. What it lacks is which names exist, and a sample answer doesn’t tell it.',
          },
        },
        {
          id: 'retryable',
          text: {
            es: 'Marcar el «no existe» como un error que admite reintento.',
            en: 'Mark “does not exist” as an error that can be retried.',
          },
          correct: false,
          why: {
            es: 'Repetir la llamada con el mismo nombre daría la misma respuesta. Un reintento sirve para una falla pasajera, y ese diagrama no va a aparecer.',
            en: 'Repeating the call with the same name would get the same answer. A retry helps with a passing failure, and that diagram isn’t going to appear.',
          },
        },
        {
          id: 'split-by-level',
          text: {
            es: 'Dividir `open_diagram` en varias herramientas, una por cada nivel de dificultad.',
            en: 'Split `open_diagram` into several tools, one for each level of difficulty.',
          },
          correct: false,
          why: {
            es: 'El agente seguiría sin conocer los nombres y tendría que adivinar también el nivel. Más herramientas no le muestran qué diagramas hay.',
            en: 'The agent still wouldn’t know the names and would have to guess the level too. More tools don’t show it which diagrams exist.',
          },
        },
      ],
    },
    {
      id: 'quiz-door-cutting-plan',
      type: 'single',
      objective: 'pick-server',
      prompt: {
        es: 'Una carpintería que hace puertas a medida quiere conectar a Claude con su calendario, sus tareas, sus mensajes y su plan de cortes. Los tres primeros están en programas muy conocidos, con servidores MCP de la comunidad que la empresa ya revisó. El plan de cortes sale de un programa que hizo la propia empresa. Hay tiempo para escribir un solo servidor. ¿Cuál conviene escribir?',
        en: 'A workshop that makes custom doors wants to connect Claude to its calendar, its tasks, its messages and its cutting plan. The first three are in well-known programs, with community MCP servers that the company has already reviewed. The cutting plan comes from a program it made itself. There is time to write a single server. Which one should it write?',
      },
      options: [
        {
          id: 'cutting-plan',
          text: {
            es: 'El del plan de cortes, porque ese programa solo lo usa la empresa.',
            en: 'The one for the cutting plan, because only the company uses that program.',
          },
          correct: true,
          why: {
            es: 'Ese programa no existe fuera de la empresa, así que no habrá un servidor de la comunidad para él. Los servidores propios se reservan para un trabajo específico del equipo, como este.',
            en: 'That program doesn’t exist outside the company, so there will be no community server for it. Custom servers are kept for work specific to the team, like this.',
          },
        },
        {
          id: 'tasks',
          text: {
            es: 'El de las tareas, porque es el que más va a usar el equipo.',
            en: 'The one for the tasks, because it is the one the team will use most.',
          },
          correct: false,
          why: {
            es: 'Ya existe un servidor revisado para ese programa, y escribir otro repetiría el trabajo. Que se use mucho no lo hace específico de la empresa.',
            en: 'There is already a reviewed server for that program, and writing another would repeat the work. Heavy use doesn’t make it specific to the company.',
          },
        },
        {
          id: 'messages',
          text: {
            es: 'El de los mensajes, porque ahí está la información más confidencial.',
            en: 'The one for the messages, because they hold the most confidential information.',
          },
          correct: false,
          why: {
            es: 'La empresa ya revisó el servidor que los lee, y escribir otro no los protege por sí solo. Un dato confidencial obliga a averiguar quién mantiene el servidor, y eso ya se hizo.',
            en: 'The company has already reviewed the server that reads them, and writing another doesn’t protect them by itself. Confidential data calls for finding out who maintains the server, and that has been done.',
          },
        },
        {
          id: 'calendar',
          text: {
            es: 'El del calendario, porque es el más rápido de escribir y de probar.',
            en: 'The one for the calendar, because it is the quickest to write and try out.',
          },
          correct: false,
          why: {
            es: 'Gastaría el tiempo en algo que ya está resuelto. El plan de cortes seguiría sin conexión, y para él no hay un servidor de la comunidad.',
            en: 'It would spend the time on something already solved. The cutting plan would still have no connection, and there is no community server for it.',
          },
        },
      ],
    },
  ],
  flashcards: [
    {
      id: 'card-team-server',
      front: {
        es: '¿Dónde va un servidor MCP que usa todo el equipo?',
        en: 'Where does an MCP server go when the whole team uses it?',
      },
      back: {
        es: 'En `.mcp.json`, en la raíz del repositorio. Se guarda en git, como el código.',
        en: 'In `.mcp.json`, at the root of the repository. It is kept in git, like the code.',
      },
    },
    {
      id: 'card-own-server',
      front: {
        es: '¿Dónde va un servidor personal o experimental?',
        en: 'Where does a personal or experimental server go?',
      },
      back: {
        es: 'En `~/.claude.json`, que está en su computadora y no se comparte.',
        en: 'In `~/.claude.json`, which is on your computer and isn’t shared.',
      },
    },
    {
      id: 'card-token-reference',
      front: {
        es: '¿Qué se escribe en `.mcp.json` donde iría un token?',
        en: 'What do you write in `.mcp.json` where a token would go?',
      },
      back: {
        es: '`${NOMBRE}`. Cada persona define esa variable de entorno en su computadora.',
        en: '`${NAME}`. Each person sets that environment variable on their computer.',
      },
    },
    {
      id: 'card-leaked-token',
      front: {
        es: 'Un token llegó a git y alguien borró la línea. ¿Qué falta?',
        en: 'A token reached git and someone deleted the line. What is left to do?',
      },
      back: {
        es: 'Anularlo y pedir otro, porque sigue en el historial.',
        en: 'Revoke it and get another, because it is still in the history.',
      },
    },
    {
      id: 'card-several-servers',
      front: {
        es: 'Hay tres servidores configurados. ¿Cuáles puede usar Claude en una sesión?',
        en: 'Three servers are configured. Which ones can Claude use in a session?',
      },
      back: {
        es: 'Los tres. Sus herramientas están disponibles al mismo tiempo.',
        en: 'All three. Their tools are available at the same time.',
      },
    },
    {
      id: 'card-prefers-grep',
      front: {
        es: 'Claude usa Grep en lugar de su herramienta MCP, que es más capaz. ¿Qué cambia primero?',
        en: 'Claude uses Grep instead of your MCP tool, which is more capable. What do you change first?',
      },
      back: {
        es: 'La descripción: qué puede hacer la herramienta, qué devuelve y cuándo usarla.',
        en: 'The description: what the tool can do, what it returns and when to use it.',
      },
    },
    {
      id: 'card-resource',
      front: {
        es: '¿Para qué publica un servidor MCP un catálogo como recurso?',
        en: 'Why does an MCP server publish a catalog as a resource?',
      },
      back: {
        es: 'Para que el agente vea qué datos hay sin gastar llamadas en explorar.',
        en: 'So the agent sees what data there is without spending calls on exploring.',
      },
    },
    {
      id: 'card-community-or-own',
      front: {
        es: '¿Servidor de la comunidad o propio?',
        en: 'Community server or your own?',
      },
      back: {
        es: 'De la comunidad para una integración estándar. Propio para un flujo de trabajo específico del equipo.',
        en: 'Community for a standard integration. Your own for a workflow specific to the team.',
      },
    },
  ],
}
