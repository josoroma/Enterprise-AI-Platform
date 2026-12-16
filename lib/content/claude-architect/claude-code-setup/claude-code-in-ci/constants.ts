import type { Lesson } from '@/lib/content/schema'

export const CLAUDE_CODE_IN_CI: Lesson = {
  id: 'claude-code-in-ci',
  title: {
    es: 'Claude Code sin nadie frente al teclado',
    en: 'Claude Code with nobody at the keyboard',
  },
  summary: {
    es: 'Arme el comando con el que Claude Code revisa cada cambio de un proyecto sin que nadie lo atienda. Al terminar sabrá por qué un trabajo se queda esperando, cómo publicar hallazgos sin repetirlos y dónde escribir lo que Claude tiene que saber.',
    en: 'Build the command that has Claude Code review every change to a project with nobody attending it. By the end you’ll know why a job gets stuck, how to post findings without repeating them, and where to write what Claude has to know.',
  },
  minutes: 34,
  reviewed: '2026-12-16',
  objectives: [
    {
      id: 'run-unattended',
      text: {
        es: 'Ejecutar Claude Code en un pipeline sin que espere a una persona ni corra sin límite.',
        en: 'Run Claude Code in a pipeline so that it doesn’t wait for a person or go on without a limit.',
      },
      tasks: ['3.6'],
      sections: ['nobody-can-answer', 'fields-or-an-error'],
    },
    {
      id: 'read-findings',
      text: {
        es: 'Obtener hallazgos con campos que un script pueda leer, y distinguir una revisión limpia de una que falló.',
        en: 'Get findings with fields a script can read, and tell a clean review from one that failed.',
      },
      tasks: ['3.6'],
      sections: ['fields-or-an-error'],
    },
    {
      id: 'avoid-repeats',
      text: {
        es: 'Evitar que cada push repita los mismos comentarios, y revisar con una sesión que no escribió el código.',
        en: 'Keep each push from repeating the same comments, and review with a session that didn’t write the code.',
      },
      tasks: ['3.6'],
      sections: ['no-memory'],
    },
    {
      id: 'give-context',
      text: {
        es: 'Dar a una corrida el contexto que necesita para proponer pruebas útiles que todavía no existen.',
        en: 'Give a run the context it needs to propose useful tests that don’t exist yet.',
      },
      tasks: ['3.6'],
      sections: ['context-for-tests'],
    },
    {
      id: 'place-instructions',
      text: {
        es: 'Elegir entre `CLAUDE.md`, `REVIEW.md` y las opciones del prompt del sistema para cada instrucción.',
        en: 'Choose between `CLAUDE.md`, `REVIEW.md` and the system prompt flags for each instruction.',
      },
      tasks: ['3.6'],
      sections: ['review-only-rules'],
    },
  ],
  sections: [
    {
      id: 'nobody-can-answer',
      title: {
        es: 'En un pipeline nadie puede contestar',
        en: 'In a pipeline, nobody can answer',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Jonás cuida un mapa abierto de rutas para bicicletas. Los voluntarios le mandan cambios, y él los revisaba todos de noche. Quiso que Claude Code, el agente de Anthropic que lee un repositorio y trabaja en él, hiciera una primera revisión y dejara comentarios.',
            en: 'Jonás looks after an open map of bicycle routes. Volunteers send him changes, and he used to review them all at night. He wanted Claude Code, Anthropic’s agent that reads a repository and works in it, to do a first review and leave comments.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Cada cambio llega como una pull request, una propuesta que alguien revisa antes de unirla al proyecto. Cuando el autor envía código (push), una máquina ejecuta sola una serie de pasos, el pipeline: arma el mapa, corre las pruebas (tests) y avisa si algo falla. Eso se llama [[continuous-integration|integración continua]] (continuous integration, CI).',
            en: 'Each change arrives as a pull request, a proposal that somebody reviews before it is merged into the project. When the author sends code (a push), a machine runs a series of steps by itself, the pipeline: it builds the map, runs the tests and reports anything that fails. That is called [[continuous-integration|continuous integration]] (integración continua), or CI.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Jonás agregó un paso con el comando que usaba en su computadora: `cat change.diff | claude "Revise este cambio."`. El archivo `change.diff` tiene las líneas que cambian. Al día siguiente, el paso llevaba 40 minutos sin avanzar y sin decir por qué.',
            en: 'Jonás added a step with the command he used on his own computer: `cat change.diff | claude "Review this change."`. The file `change.diff` has the lines that change. The next day, the step had sat still for 40 minutes without saying why.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El laboratorio usa tres palabras. Un [[finding|hallazgo]] (finding) es un problema que encontró la revisión. Un [[json-schema|esquema]] (JSON Schema) dice qué campos lleva una respuesta en JSON y de qué tipo es cada uno. Una [[turn|vuelta]] (turn) es una respuesta de Claude con las herramientas que pide en ella, y una revisión toma varias.[^sdk-agent-loop]',
            en: 'The lab uses three words. A [[finding|finding]] (hallazgo) is a problem the review found. A [[json-schema|schema]] (esquema), written in JSON Schema, says which fields a JSON answer has and what type each one is. A [[turn|turn]] (vuelta) is one response from Claude with the tools it asks for in it, and a review takes several.[^sdk-agent-loop]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Arme el comando de Jonás. Hay cuatro problemas y tres piezas posibles para cada uno. Elija una y mire hasta dónde llegan las tres corridas: el primer push, el segundo y uno con un mapa enorme. Pruebe también alguna de las frases para el prompt y fíjese en qué cambia. El reto es que el mismo comando sirva para las tres.',
            en: 'Build Jonás’s command. There are four problems, with three possible pieces for each. Choose one and see how far the three runs get: the first push, the second, and one with a huge map. Try one of the sentences for the prompt too, and notice what it changes. The challenge is to make the same command work for all three.',
          },
        },
        {
          kind: 'lab',
          lab: {
            id: 'command-run',
            story: {
              es: 'Jonás cuida un mapa abierto de rutas para bicicletas que mantienen voluntarios. En cada push, el pipeline corre este comando sin nadie al teclado, y un script comenta la respuesta en la pull request.',
              en: 'Jonás looks after an open map of bicycle routes that volunteers maintain. On every push, the pipeline runs this command with nobody at the keyboard, and a script posts the answer on the pull request.',
            },
            file: 'change.diff',
            prompt: { es: 'Revise este cambio.', en: 'Review this change.' },
            problems: [
              {
                id: 'start',
                says: {
                  es: 'El trabajo lleva 40 minutos sin avanzar. Nadie sabe qué espera.',
                  en: 'The job has sat still for 40 minutes. Nobody knows what it is waiting for.',
                },
                options: [
                  {
                    id: 'ask',
                    label: {
                      es: 'Una frase en el prompt',
                      en: 'A sentence in the prompt',
                    },
                    adds: {
                      sentence: {
                        es: 'No haga preguntas.',
                        en: 'Do not ask questions.',
                      },
                    },
                    why: {
                      es: 'La frase cambia lo que Claude intenta hacer. El comando sigue abriendo una sesión interactiva, y la sesión espera a que alguien escriba.',
                      en: 'The sentence changes what Claude tries to do. The command still opens an interactive session, and the session waits for somebody to type.',
                    },
                  },
                  {
                    id: 'print',
                    label: {
                      es: 'Responder y salir, sin sesión',
                      en: 'Answer and exit, with no session',
                    },
                    adds: { flags: ['-p'] },
                    why: {
                      es: 'Con -p, Claude Code corre en modo no interactivo: hace el trabajo, escribe la respuesta y termina. No queda una sesión que espere a nadie.',
                      en: 'With -p, Claude Code runs in non-interactive mode: it does the work, prints the answer and exits. No session is left waiting for anybody.',
                    },
                  },
                  {
                    id: 'timeout',
                    label: {
                      es: 'Cortar a los 10 minutos',
                      en: 'Cut it off after 10 minutes',
                    },
                    adds: { before: 'timeout 10m' },
                    why: {
                      es: 'El trabajo ya no espera para siempre, pero se corta sin haber revisado nada. La sesión seguía esperando a una persona.',
                      en: 'The job no longer waits forever, but it is cut off with nothing reviewed. The session was still waiting for a person.',
                    },
                  },
                ],
              },
              {
                id: 'output',
                says: {
                  es: 'El script no sabe en qué línea va cada comentario.',
                  en: 'The script cannot tell which line each comment belongs on.',
                },
                options: [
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
                      es: 'Cada hallazgo llega en structured_output con los campos de su esquema: archivo, línea y mensaje. El script comenta en la línea sin interpretar frases.',
                      en: 'Each finding arrives in structured_output with the fields of your schema: file, line and message. The script comments on the line without parsing sentences.',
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
                        es: 'Responda en JSON.',
                        en: 'Answer in JSON.',
                      },
                    },
                    why: {
                      es: 'Claude lo intenta, pero nada revisa la forma. Basta un saludo antes del JSON, o un campo con otro nombre, para que el script falle.',
                      en: 'Claude tries, but nothing checks the shape. A greeting before the JSON, or a field with another name, is enough for the script to fail.',
                    },
                  },
                  {
                    id: 'json',
                    label: {
                      es: 'La respuesta dentro de un JSON',
                      en: 'The answer inside a JSON object',
                    },
                    adds: { flags: ['--output-format json'] },
                    why: {
                      es: 'El objeto trae datos de la corrida, pero los hallazgos siguen siendo un texto dentro del campo result. Falta decir qué campos tiene cada uno.',
                      en: 'The object has data about the run, but the findings are still one text inside the result field. It does not say which fields each one has.',
                    },
                  },
                ],
              },
              {
                id: 'context',
                says: {
                  es: 'En el segundo push, Claude comenta otra vez lo que ya había comentado.',
                  en: 'On the second push, Claude comments again on what it had already commented.',
                },
                options: [
                  {
                    id: 'model',
                    label: {
                      es: 'Un modelo más capaz',
                      en: 'A more capable model',
                    },
                    adds: { flags: ['--model opus'] },
                    why: {
                      es: 'Un modelo más capaz tampoco vio la revisión anterior. Encuentra otra vez los mismos problemas y los comenta de nuevo.',
                      en: 'A more capable model did not see the earlier review either. It finds the same problems again and posts them again.',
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
                        es: 'No repita comentarios.',
                        en: 'Do not repeat comments.',
                      },
                    },
                    why: {
                      es: 'Cada corrida empieza de cero. Claude no sabe qué comentó la anterior, así que no puede saber qué sería repetir.',
                      en: 'Every run starts from zero. Claude does not know what the last one commented, so it cannot know what would be a repeat.',
                    },
                  },
                  {
                    id: 'earlier',
                    label: {
                      es: 'Darle los hallazgos anteriores',
                      en: 'Give it the earlier findings',
                    },
                    adds: {
                      file: 'previous.json',
                      sentence: {
                        es: 'Informe solo lo nuevo o lo que siga sin arreglar.',
                        en: 'Report only what is new or still not fixed.',
                      },
                    },
                    why: {
                      es: 'Ahora Claude tiene con qué comparar. Separa lo nuevo de lo que sigue abierto, y el script no comenta dos veces lo mismo.',
                      en: 'Now Claude has something to compare with. It tells what is new from what is still open, and the script does not post the same thing twice.',
                    },
                  },
                ],
              },
              {
                id: 'limits',
                says: {
                  es: 'Una corrida pasó la noche leyendo un mapa enorme y no terminó.',
                  en: 'One run spent the night reading a huge map and never finished.',
                },
                options: [
                  {
                    id: 'low',
                    label: {
                      es: 'Un tope de 3 vueltas',
                      en: 'A cap of 3 turns',
                    },
                    adds: { flags: ['--max-turns 3'] },
                    why: {
                      es: 'Detiene la corrida sin fin y también las buenas, que necesitan 7 y 6 vueltas. El tope las corta antes de que den la respuesta.',
                      en: 'It stops the endless run and the good ones too, which need 7 and 6 turns. The cap cuts them off before they give their answer.',
                    },
                  },
                  {
                    id: 'caps',
                    label: {
                      es: 'Topes de 15 vueltas y 1 dólar',
                      en: 'Caps of 15 turns and $1',
                    },
                    adds: {
                      flags: ['--max-turns 15', '--max-budget-usd 1.00'],
                    },
                    why: {
                      es: 'Las corridas normales terminan antes de los topes. La del mapa enorme se detiene en la vuelta 15 con un error, y el pipeline se entera.',
                      en: 'The normal runs finish before the caps. The one with the huge map stops at turn 15 with an error, and the pipeline finds out.',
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
                        es: 'No tarde demasiado.',
                        en: 'Do not take too long.',
                      },
                    },
                    why: {
                      es: 'Es una petición, y nada obliga a cumplirla. Mientras Claude crea que le falta algo por leer, la corrida sigue y sigue gastando.',
                      en: 'It is a request, and nothing enforces it. While Claude thinks there is more to read, the run goes on and goes on spending.',
                    },
                  },
                ],
              },
            ],
            runs: [
              {
                id: 'first',
                name: {
                  es: 'Primer push: una ruta nueva',
                  en: 'First push: a new route',
                },
                turns: 7,
                turnCost: 0.05,
                fresh: 3,
                known: 0,
              },
              {
                id: 'second',
                name: {
                  es: 'Segundo push, con arreglos',
                  en: 'Second push, with fixes',
                },
                turns: 6,
                turnCost: 0.05,
                fresh: 1,
                known: 2,
              },
              {
                id: 'huge',
                name: {
                  es: 'Push con un mapa enorme',
                  en: 'A push with a huge map',
                },
                turnCost: 0.05,
                fresh: 0,
                known: 0,
              },
            ],
            finding: {
              es: 'Un mismo comando sirve para las tres corridas: -p para que nadie tenga que contestar, un esquema para que el script lea, los hallazgos anteriores para no repetir y dos topes para la que no termina.',
              en: 'One command serves all three runs: -p so nobody has to answer, a schema so the script can read, the earlier findings so nothing is repeated, and two caps for the run that never ends.',
            },
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El comando de Jonás abría una sesión interactiva con esa primera pregunta ya escrita.[^cc-cli-reference] En su computadora, él leía la respuesta y cerraba la sesión. En el pipeline no había nadie. Con `-p`, o `--print`, que es la misma opción, Claude Code trabaja en [[non-interactive-mode|modo no interactivo]] (non-interactive mode): hace la tarea, escribe la respuesta y termina. Tampoco espera permisos: si una herramienta necesita una aprobación que nadie dio antes, la rechaza.[^cc-headless]',
            en: 'Jonás’s command opened an interactive session with that first question already typed in.[^cc-cli-reference] On his computer, he read the answer and closed the session. In the pipeline there was nobody. With `-p`, or `--print`, which is the same flag, Claude Code works in [[non-interactive-mode|non-interactive mode]] (modo no interactivo): it does the task, prints the answer and exits. It doesn’t wait for permissions either: if a tool needs an approval nobody gave beforehand, it denies it.[^cc-headless]',
          },
        },
        {
          kind: 'callout',
          tone: 'exam',
          title: {
            es: 'Si el pipeline espera a una persona, falta -p',
            en: 'If the pipeline waits for a person, -p is missing',
          },
          body: {
            es: 'Esa es la respuesta de la guía.[^ccar-f-guide] Hoy, sin `-p`, el comando también puede detenerse con un error porque no encuentra un teclado, o correr solo porque su salida va a un archivo.[^cc-errors] Lo que pase depende de la máquina, así que ponga `-p` en todos sus pipelines.',
            en: 'That is the guide’s answer.[^ccar-f-guide] Today, without `-p`, the command can also stop with an error because it finds no keyboard, or run by itself because its output goes to a file.[^cc-errors] What happens depends on the machine, so put `-p` in all your pipelines.',
          },
        },
      ],
    },
    {
      id: 'fields-or-an-error',
      title: {
        es: 'El pipeline recibe campos o recibe un error',
        en: 'The pipeline gets fields, or it gets an error',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Con `-p`, la revisión terminaba y dejaba un párrafo: «Encontré dos problemas. La ruta 14 cruza el río donde no hay puente, y…». Una persona lo entiende. El script que publica los comentarios necesita cada hallazgo con su archivo, su línea y su mensaje.',
            en: 'With `-p`, the review finished and left a paragraph: “I found two problems. Route 14 crosses the river where there is no bridge, and…” A person understands that. The script that posts the comments needs each finding with its file, its line and its message.',
          },
        },
        {
          kind: 'text',
          body: {
            es: '`--output-format json` envuelve ese párrafo en un objeto con datos de la corrida, y el texto queda entero en el campo `result`.[^cc-headless] Al sumarle `--json-schema`, Claude Code comprueba la respuesta contra su esquema y entrega la salida estructurada (structured output) en otro campo, `structured_output`.[^cc-cli-reference][^cc-headless] El script recorre esos hallazgos y publica cada uno como comentario en su línea (inline comment). La opción recibe el esquema mismo, y no la ruta de un archivo, así que el comando lo lee con `$(cat schema.json)`.[^cc-errors]',
            en: '`--output-format json` wraps that paragraph in an object with data about the run, and the text stays in one piece in the `result` field.[^cc-headless] When you add `--json-schema`, Claude Code checks the answer against your schema and delivers the structured output (salida estructurada) in another field, `structured_output`.[^cc-cli-reference][^cc-headless] The script goes through those findings and posts each one as a comment on its line (an inline comment). The flag takes the schema itself, and not the path of a file, so the command reads it with `$(cat schema.json)`.[^cc-errors]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La corrida del mapa enorme no acababa nunca. Claude sigue hasta que da el trabajo por terminado, y ni las vueltas ni el gasto tienen límite si usted no lo pone. `--max-turns` es un tope de vueltas y `--max-budget-usd`, uno de dinero. Al llegar a cualquiera de los dos, la corrida se detiene con un error y sin respuesta final.[^sdk-agent-loop]',
            en: 'The run with the huge map never ended. Claude goes on until it considers the work done, and neither the turns nor the spend has a limit unless you set one. `--max-turns` is a cap on turns and `--max-budget-usd` is a cap on money. When either one is reached, the run stops with an error and no final answer.[^sdk-agent-loop]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Ponga los topes por encima de lo que pide una corrida normal, que en este mapa son 6 o 7 vueltas. El tope de dinero se compara con un costo estimado después de cada respuesta, así que el total puede pasarse un poco.[^sdk-agent-loop]',
            en: 'Set the caps above what a normal run needs, which for this map is 6 or 7 turns. The cap on money is compared with an estimated cost after each response, so the total can go slightly over.[^sdk-agent-loop]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Así quedó el script. Las líneas 8 a 13 son el comando que armó en el laboratorio. Si la revisión falla, la 2 y la 17 detienen todo antes de que la última publique los comentarios.',
            en: 'This is how the script turned out. Lines 8 to 13 are the command you built in the lab. If the review fails, lines 2 and 17 stop everything before the last one posts the comments.',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'review.sh, el paso de revisión del pipeline',
            en: 'review.sh, the review step of the pipeline',
          },
          code: {
            es: `#!/usr/bin/env bash
set -eo pipefail   # si un comando falla, el script se detiene
prompt="Revise este cambio. Informe solo lo nuevo o lo que siga
sin arreglar, y ponga new o still_open en status."

git diff origin/main...HEAD > change.diff
# previous.json: hallazgos anteriores (vacío en la primera corrida)
cat previous.json change.diff \\
  | claude -p "$prompt" \\
      --output-format json \\
      --json-schema "$(cat schema.json)" \\
      --max-turns 15 \\
      --max-budget-usd 1.00 \\
  > run.json

# jq lee el JSON, y falla si no trae los campos del esquema
jq -e '.structured_output' run.json > current.json
node post-comments.mjs current.json`,
            en: `#!/usr/bin/env bash
set -eo pipefail   # if a command fails, the script stops
prompt="Review this change. Report only what is new or still
not fixed, and put new or still_open in status."

git diff origin/main...HEAD > change.diff
# previous.json: earlier findings (empty on the first run)
cat previous.json change.diff \\
  | claude -p "$prompt" \\
      --output-format json \\
      --json-schema "$(cat schema.json)" \\
      --max-turns 15 \\
      --max-budget-usd 1.00 \\
  > run.json

# jq reads the JSON, and fails if the schema fields are missing
jq -e '.structured_output' run.json > current.json
node post-comments.mjs current.json`,
          },
          highlight: [2, 8, 9, 10, 11, 12, 13, 17],
        },
        {
          kind: 'text',
          body: {
            es: 'Todo comando deja un número al terminar, el [[exit-code|código de salida]] (exit code). Claude Code deja 0 si la corrida acaba bien y otro número si falla. También puede acabar sin `structured_output`, por ejemplo cuando Claude no acepta la tarea, y por eso la línea 17 comprueba que el campo esté.[^cc-headless] Un 0 no dice que el código revisado esté bien. Si un hallazgo grave debe impedir la unión (merge), pida la gravedad en el esquema y haga que el script la lea.',
            en: 'Every command returns a number when it ends, its [[exit-code|exit code]] (código de salida). Claude Code returns 0 if the run ends well and another number if it fails. It can also end without `structured_output`, for example when Claude declines the task, and that is why line 17 checks that the field is there.[^cc-headless] A 0 doesn’t say that the reviewed code is fine. If a serious finding must block the merge, add the severity to the schema and have the script read it.',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-cut-run',
            type: 'single',
            objective: 'read-findings',
            prompt: {
              es: 'En una empresa de tranvías, un script lee los hallazgos de `claude -p` en `structured_output`. Si el campo no está, anota «sin hallazgos» y marca la revisión en verde. El martes, una corrida llegó a su tope de vueltas, la pull request quedó en verde y un error pasó a producción. ¿Qué conviene cambiar?',
              en: 'At a tram company, a script reads the findings of `claude -p` in `structured_output`. If the field is missing, it writes “no findings” and marks the review green. On Tuesday, a run reached its cap on turns, the pull request went green and a bug got to production. What should the company change?',
            },
            options: [
              {
                id: 'fail-the-job',
                text: {
                  es: 'El script: si la corrida falla o falta el campo, el trabajo tiene que fallar también.',
                  en: 'The script: if the run fails or the field is missing, the job has to fail as well.',
                },
                correct: true,
                why: {
                  es: 'La corrida se cortó sin dar respuesta, y el script leyó ese vacío como una buena noticia. El código de salida y el campo ausente avisaban del fallo.',
                  en: 'The run was cut off without an answer, and the script read that gap as good news. The exit code and the missing field both signaled the failure.',
                },
              },
              {
                id: 'remove-the-cap',
                text: {
                  es: 'El tope: quitar `--max-turns`, para que ninguna corrida se corte antes de dar sus hallazgos.',
                  en: 'The cap: remove `--max-turns`, so that no run is cut off before it gives its findings.',
                },
                correct: false,
                why: {
                  es: 'El script seguiría marcando en verde cualquier otro fallo, como una caída de la red. Si el tope corta revisiones normales, conviene subirlo.',
                  en: 'The script would still mark any other failure green, such as a network outage. If the cap cuts off normal reviews, it should be raised.',
                },
              },
              {
                id: 'required-field',
                text: {
                  es: 'El esquema: marcar los hallazgos como obligatorios, para que el campo llegue en cada corrida.',
                  en: 'The schema: mark the findings as required, so that the field arrives in every run.',
                },
                correct: false,
                why: {
                  es: 'Una corrida cortada no da respuesta final, y el esquema solo puede comprobar una respuesta que existe. El campo faltaría igual.',
                  en: 'A run that is cut off gives no final answer, and the schema can only check an answer that exists. The field would still be missing.',
                },
              },
              {
                id: 'ask-for-partial',
                text: {
                  es: 'El prompt: pedirle a Claude que entregue lo que tenga un poco antes de llegar al tope.',
                  en: 'The prompt: ask Claude to hand over what it has shortly before it reaches the cap.',
                },
                correct: false,
                why: {
                  es: 'Nada asegura que Claude lo haga a tiempo. Y con un fallo de otra clase, el script volvería a anotar «sin hallazgos».',
                  en: 'Nothing guarantees that Claude does it in time. And with a failure of another kind, the script would write “no findings” again.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'no-memory',
      title: {
        es: 'Cada corrida empieza sin recuerdos',
        en: 'Every run starts with no memory',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Antes de `previous.json`, los avisos volvían a partir del segundo push. Claude señalaba otra vez, con otras palabras, problemas que ya había comentado, y los voluntarios dejaron de leer. Si usted no le indica otra cosa, cada `claude -p` abre una sesión nueva, que no sabe qué publicó la anterior.',
            en: 'Before `previous.json`, the warnings came back from the second push on. Claude pointed out again, in different words, problems it had already commented on, and the volunteers stopped reading. Unless you tell it otherwise, each `claude -p` opens a new session, which doesn’t know what the last one posted.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Hacen falta dos cosas a la vez: entregarle los hallazgos anteriores y pedirle solo lo nuevo o lo que siga sin arreglar.[^ccar-f-guide] Al acabar cada corrida, el pipeline guarda `current.json`, y la siguiente lo recibe con el nombre de `previous.json`. La instrucción va en el prompt.',
            en: 'It takes two things together: give Claude the earlier findings, and ask only for what is new or still not fixed.[^ccar-f-guide] When each run ends, the pipeline saves `current.json`, and the next run gets it under the name `previous.json`. The instruction goes in the prompt.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El esquema de Jonás tiene además un campo `status`. El script abre un comentario para cada `new`. Los `still_open` ya tienen el suyo, y siguen en la lista hasta que alguien los arregle.',
            en: 'Jonás’s schema also has a `status` field. The script opens a comment for each `new` one. The `still_open` ones already have theirs, and they stay on the list until somebody fixes them.',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-lost-bug',
            type: 'single',
            objective: 'avoid-repeats',
            prompt: {
              es: 'Una app de patinetas eléctricas entrega a cada corrida los hallazgos de la anterior, con esta instrucción: «Informe solo problemas nuevos». En el primer push, Claude avisó que el viaje se cobraba dos veces. El autor no lo arregló. En el segundo, la lista salió vacía y alguien aprobó el cambio. ¿Qué conviene cambiar?',
              en: 'An electric scooter app gives each run the findings of the last one, with this instruction: “Report only new problems.” On the first push, Claude warned that the ride was charged twice. The author didn’t fix it. On the second, the list came back empty and somebody approved the change. What should the team change?',
            },
            options: [
              {
                id: 'ask-for-open-too',
                text: {
                  es: 'La instrucción: pedir lo nuevo y también lo anterior que siga sin arreglar.',
                  en: 'The instruction: ask for what is new and also for earlier problems still not fixed.',
                },
                correct: true,
                why: {
                  es: 'Claude hizo lo que decía la instrucción, porque el cobro doble ya no era nuevo. Con lo pendiente marcado aparte, no hay comentarios repetidos y la lista no sale vacía.',
                  en: 'Claude did what the instruction said, because the double charge was no longer new. If pending problems carry their own mark, no comment is repeated and the list isn’t empty.',
                },
              },
              {
                id: 'drop-the-findings',
                text: {
                  es: 'Los datos: no entregar hallazgos anteriores, para que cada corrida revise sin influencias.',
                  en: 'The data: give no earlier findings, so that each run reviews without being influenced.',
                },
                correct: false,
                why: {
                  es: 'Volvería el cobro doble, junto con todos los problemas que ya tienen comentario. En cada push, los autores recibirían otra vez los mismos avisos.',
                  en: 'The double charge would come back, along with every problem that already has a comment. On each push, authors would get the same warnings again.',
                },
              },
              {
                id: 'resume-first-review',
                text: {
                  es: 'La sesión: retomar con `--resume` la del primer push, para que Claude recuerde su aviso.',
                  en: 'The session: pick up the one from the first push with `--resume`, so Claude remembers its warning.',
                },
                correct: false,
                why: {
                  es: 'Claude ya conocía el aviso, porque venía en los hallazgos. Con la misma instrucción, también callaría desde la sesión retomada.',
                  en: 'Claude already knew about the warning, because it came with the findings. With the same instruction, it would stay silent in the resumed session too.',
                },
              },
              {
                id: 'better-model',
                text: {
                  es: 'El modelo: pasar a uno más capaz, que note por su cuenta la gravedad del cobro doble.',
                  en: 'The model: move to a more capable one that notices by itself how serious the double charge is.',
                },
                correct: false,
                why: {
                  es: 'La instrucción deja fuera ese problema, por grave que sea. Un modelo más capaz la seguiría igual, o con más cuidado.',
                  en: 'The instruction leaves that problem out, however serious it is. A more capable model would follow it just the same, or more carefully.',
                },
              },
            ],
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Empezar sin recuerdos también tiene una ventaja. Zoraida, una voluntaria, escribió con Claude la función que une dos rutas. Le pidió a esa misma sesión que revisara el trabajo, y no encontró nada. La revisión del pipeline vio que la función mandaba a los ciclistas en sentido contrario por una calle.',
            en: 'Starting with no memory has an advantage too. Zoraida, a volunteer, used Claude to write the function that joins two routes. She asked that same session to review the work, and it found nothing. The review in the pipeline saw that the function sent riders the wrong way down a one-way street.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La sesión que escribe el código conserva las razones de cada decisión, y las cuestiona menos. Una instancia de revisión independiente (independent review instance) revisa mejor: es una sesión nueva, que recibe el cambio sin la conversación en la que se escribió.[^ccar-f-guide]',
            en: 'The session that writes the code keeps the reasons for each decision, and questions them less. An independent review instance (instancia de revisión independiente) reviews better: it is a new session, which gets the change without the conversation it was written in.[^ccar-f-guide]',
          },
        },
        {
          kind: 'text',
          body: {
            es: '`--continue` y `--resume` cargan una conversación anterior.[^cc-headless] Si cargan la del autor, el revisor ya no es independiente. Además, la conversación queda en la máquina donde ocurrió, y una corrida en otra máquina no la encuentra.[^sdk-sessions] `previous.json` lleva los hallazgos y deja fuera la conversación.',
            en: '`--continue` and `--resume` load an earlier conversation.[^cc-headless] If they load the author’s, the reviewer is no longer independent. Also, the conversation stays on the machine where it took place, and a run on another machine doesn’t find it.[^sdk-sessions] `previous.json` carries the findings and leaves the conversation out.',
          },
        },
      ],
    },
    {
      id: 'context-for-tests',
      title: {
        es: 'Una prueba útil sale de conocer el proyecto',
        en: 'A useful test comes from knowing the project',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Con la revisión en marcha, Jonás agregó otro trabajo: Claude propone pruebas para el código que cambia. La primera pull request recibió 14. Nueve repetían casos que ya estaban en `tests/routes.test.ts`. Otras tres comprobaban que una función devolvía el mismo nombre que recibía.',
            en: 'With the review up and running, Jonás added another job: Claude proposes tests for the code that changes. The first pull request got 14. Nine repeated cases that were already in `tests/routes.test.ts`. Another three checked that a function returned the same name it was given.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Claude repitió nueve porque el comando entregaba el cambio y nada más, y no podía saber qué estaba cubierto. Ahora entrega también el archivo con las pruebas que ya existen, y el prompt pide solo los casos que ese archivo no cubre.[^ccar-f-guide]',
            en: 'Claude repeated nine because the command handed over the change and nothing else, and it couldn’t tell what was covered. Now it also hands over the file with the tests that already exist, and the prompt asks only for cases that file doesn’t cover.[^ccar-f-guide]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Las otras tres venían de no conocer los criterios. Nadie le había dicho a Claude qué prueba vale la pena en este mapa ni qué [[fixture|fixtures]] hay, es decir, qué datos de prueba ya están preparados. Eso va en `CLAUDE.md`, el archivo de instrucciones del repositorio, que `claude -p` carga igual que una sesión interactiva.[^ccar-f-guide][^cc-headless] Las líneas 5 a 9 responden a las dos cosas.',
            en: 'The other three came from not knowing the criteria. Nobody had told Claude which tests are worth having for this map, or which [[fixture|fixtures]] there are, meaning test data that is already prepared. That goes in `CLAUDE.md`, the repository’s instructions file, which `claude -p` loads just as an interactive session does.[^ccar-f-guide][^cc-headless] Lines 5 to 9 answer both questions.',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'CLAUDE.md, la parte sobre pruebas',
            en: 'CLAUDE.md, the part about tests',
          },
          code: {
            es: `# Mapa de rutas

## Pruebas
- Usamos Vitest, con un archivo por módulo en \`tests/\`.
- Una prueba vale la pena si falla cuando un ciclista
  recibiría una ruta equivocada.
- No pruebe funciones que solo devuelven un dato.
- Use los mapas de \`tests/fixtures/\`: \`riverTown\`, con un
  río y dos puentes, y \`hillTown\`, con cuestas.`,
            en: `# Route map

## Tests
- We use Vitest, with one file per module in \`tests/\`.
- A test is worth having if it fails when a rider would
  get a wrong route.
- Don’t test functions that only return a value.
- Use the maps in \`tests/fixtures/\`: \`riverTown\`, with a
  river and two bridges, and \`hillTown\`, with slopes.`,
          },
          highlight: [5, 6, 7, 8, 9],
        },
        {
          kind: 'text',
          body: {
            es: 'La máquina del pipeline trabaja con una copia del repositorio. Recibe el `CLAUDE.md` que está ahí, y no el que usted guarda en `~/.claude/CLAUDE.md`, que es personal.[^cc-memory] Si Claude sigue las normas en su computadora y en el pipeline no, mire primero en cuál de los dos están escritas.',
            en: 'The pipeline’s machine works on a copy of the repository. It gets the `CLAUDE.md` that is there, and not the one you keep in `~/.claude/CLAUDE.md`, which is personal.[^cc-memory] If Claude follows the standards on your computer and not in the pipeline, look first at which of the two they are written in.',
          },
        },
      ],
    },
    {
      id: 'review-only-rules',
      title: {
        es: 'REVIEW.md vale para revisar y CLAUDE.md, para todo',
        en: 'REVIEW.md is for reviews, and CLAUDE.md is for everything',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'La revisión todavía dejaba comentarios inútiles sobre `tiles/`, una carpeta que genera un programa, y sobre formato, que otro paso ya corrige. Jonás iba a escribir en `CLAUDE.md` que no mirara eso. Pero Claude lee ese archivo en todas las tareas, y la línea estorbaría cuando alguien le pidiera arreglar algo en `tiles/`.',
            en: 'The review still left useless comments about `tiles/`, a folder that a program generates, and about formatting, which another step already fixes. Jonás was about to write in `CLAUDE.md` not to look at any of that. But Claude reads that file in every task, and the line would get in the way when somebody asked it to fix something in `tiles/`.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Lo que vale solo para revisar va en `REVIEW.md`, en la raíz del repositorio: qué es grave, qué no se comenta y qué se comprueba cada vez. Los criterios que valen para todo el trabajo quedan en `CLAUDE.md`, que la revisión también lee.[^cc-code-review-customize] En el archivo de Jonás, las líneas 8 a 10 quitan los comentarios inútiles.',
            en: 'What applies only to reviews goes in `REVIEW.md`, at the root of the repository: what is serious, what not to comment on and what to check every time. Criteria that apply to all the work stay in `CLAUDE.md`, which the review reads too.[^cc-code-review-customize] In Jonás’s file, lines 8 to 10 remove the useless comments.',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'REVIEW.md, en la raíz del repositorio',
            en: 'REVIEW.md, at the root of the repository',
          },
          code: {
            es: `# Instrucciones de revisión

## Qué es grave
Una ruta por donde no se puede pasar, o un cambio que borra
rutas de otra ciudad. Estilo y nombres son menores.

## Qué no comentar
- \`tiles/\`, que genera un programa
- Formato, que ya corrige otro paso del pipeline
- Más de cinco detalles menores en una revisión

## Qué comprobar cada vez
- Cada ruta nueva dice de dónde salieron sus datos
- Cada hallazgo cita archivo y línea`,
            en: `# Review instructions

## What is serious
A route where nobody can ride, or a change that deletes the
routes of another city. Style and names are minor.

## What not to comment on
- \`tiles/\`, which a program generates
- Formatting, which another step of the pipeline fixes
- More than five minor details in one review

## What to check every time
- Every new route says where its data came from
- Every finding cites a file and a line`,
          },
          highlight: [8, 9, 10],
        },
        {
          kind: 'callout',
          tone: 'exam',
          title: {
            es: 'Quién lee REVIEW.md',
            en: 'Who reads REVIEW.md',
          },
          body: {
            es: 'Para el examen, `REVIEW.md` son las instrucciones del repositorio que valen solo para la revisión de código. Si una pregunta no lo menciona, los criterios de revisión van en `CLAUDE.md`, junto a las normas de pruebas y los fixtures.[^ccar-f-guide] Hoy `REVIEW.md` lo leen Code Review, el servicio que revisa pull requests en GitHub, y el comando `/code-review`.[^cc-code-review-customize] La documentación no dice que lo lea un `claude -p` con un prompt propio, como el de Jonás. Por eso él se lo entrega con una opción.',
            en: 'For the exam, `REVIEW.md` holds the repository’s instructions for code review only. If a question doesn’t mention it, the review criteria go in `CLAUDE.md`, next to the testing standards and the fixtures.[^ccar-f-guide] Today `REVIEW.md` is read by Code Review, the service that reviews pull requests on GitHub, and by the `/code-review` command.[^cc-code-review-customize] The documentation doesn’t say that a `claude -p` with a prompt of your own reads it, as in Jonás’s case. So he passes it in with a flag.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Esa opción es `--append-system-prompt-file REVIEW.md`. El [[system-prompt|prompt del sistema]] (system prompt) son las instrucciones con las que Claude Code empieza a trabajar. `--append-system-prompt` les suma un texto al final, y con `-file` el texto sale de un archivo. `--system-prompt` las reemplaza todas, también las de seguridad y las de uso de herramientas. Reemplazarlas conviene cuando el agente no programa.[^cc-cli-reference]',
            en: 'That flag is `--append-system-prompt-file REVIEW.md`. The [[system-prompt|system prompt]] (prompt del sistema) is the set of instructions Claude Code starts working with. `--append-system-prompt` adds a text at the end of them, and with `-file` the text comes from a file. `--system-prompt` replaces them all, including the ones about safety and about using tools. Replace them when the agent doesn’t write code.[^cc-cli-reference]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La opción `--bare` hace que el comando arranque más rápido, porque no carga `CLAUDE.md` ni los hooks (funciones que se ejecutan solas en un momento fijo). La documentación la recomienda para scripts que no necesitan hooks. Si la usa, entregue las normas del proyecto con `--append-system-prompt-file`.[^cc-headless]',
            en: 'The `--bare` flag makes the command start faster, because it doesn’t load `CLAUDE.md` or the hooks (functions that run by themselves at a fixed moment). The documentation recommends it for scripts that don’t need hooks. If you use it, hand over the project’s standards with `--append-system-prompt-file`.[^cc-headless]',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Qué cambiar según lo que se ve en el pipeline',
            en: 'What to change, by what you see in the pipeline',
          },
          columns: [
            { es: 'Lo que se ve', en: 'What you see' },
            { es: 'Causa', en: 'Cause' },
            { es: 'Qué cambiar', en: 'What to change' },
          ],
          rows: [
            [
              {
                es: 'El trabajo no avanza ni termina',
                en: 'The job doesn’t move or end',
              },
              {
                es: 'Se abrió una sesión interactiva',
                en: 'An interactive session opened',
              },
              { es: '`-p`', en: '`-p`' },
            ],
            [
              {
                es: 'El script no sabe en qué línea comentar',
                en: 'The script can’t tell which line to comment on',
              },
              {
                es: 'La respuesta es un texto',
                en: 'The answer is prose',
              },
              {
                es: '`--output-format json` con `--json-schema`',
                en: '`--output-format json` with `--json-schema`',
              },
            ],
            [
              {
                es: 'Una corrida sigue horas o gasta de más',
                en: 'A run goes on for hours or overspends',
              },
              { es: 'No tiene topes', en: 'It has no caps' },
              {
                es: '`--max-turns` y `--max-budget-usd`',
                en: '`--max-turns` and `--max-budget-usd`',
              },
            ],
            [
              {
                es: 'Cada push repite los comentarios',
                en: 'Every push repeats the comments',
              },
              {
                es: 'La corrida no conoce la anterior',
                en: 'The run doesn’t know about the last one',
              },
              {
                es: 'Entregar los hallazgos anteriores y pedir lo nuevo o lo no arreglado',
                en: 'Hand over the earlier findings and ask for what is new or not fixed',
              },
            ],
            [
              {
                es: 'La revisión aprueba todo lo que hace Claude',
                en: 'The review approves everything Claude does',
              },
              {
                es: 'Revisa la sesión que lo escribió',
                en: 'The session that wrote it does the review',
              },
              {
                es: 'Una sesión nueva, sin `--continue` ni `--resume`',
                en: 'A new session, without `--continue` or `--resume`',
              },
            ],
            [
              {
                es: 'Propone pruebas que ya existen',
                en: 'It proposes tests that already exist',
              },
              {
                es: 'No recibió las que hay',
                en: 'It never got the ones there are',
              },
              {
                es: 'Entregar los archivos de pruebas',
                en: 'Hand over the test files',
              },
            ],
            [
              {
                es: 'Propone pruebas que nadie quiere',
                en: 'It proposes tests nobody wants',
              },
              {
                es: 'No conoce los criterios ni los fixtures',
                en: 'It doesn’t know the criteria or the fixtures',
              },
              {
                es: 'Escribirlos en `CLAUDE.md`',
                en: 'Write them in `CLAUDE.md`',
              },
            ],
            [
              {
                es: 'Comenta lo que al equipo no le importa',
                en: 'It comments on things the team doesn’t care about',
              },
              {
                es: 'Faltan instrucciones para revisar',
                en: 'There are no instructions for reviewing',
              },
              {
                es: 'Escribirlas en `REVIEW.md`',
                en: 'Write them in `REVIEW.md`',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Un sábado llegó una ruta nueva por el valle. El trabajo terminó solo y dejó un comentario en la línea donde la ruta cruzaba un canal sin puente. La autora lo corrigió, y el segundo push no repitió nada. Jonás leyó el cambio completo y lo aprobó antes de cenar.',
            en: 'One Saturday a new route through the valley came in. The job finished by itself and left a comment on the line where the route crossed a canal with no bridge. The author fixed it, and the second push repeated nothing. Jonás read the whole change and approved it before dinner.',
          },
        },
      ],
    },
  ],
  takeaways: [
    {
      es: 'Ponga `-p` (o `--print`) en todo pipeline, para que Claude Code responda y termine sin esperar a una persona.',
      en: 'Put `-p` (or `--print`) in every pipeline, so that Claude Code answers and exits without waiting for a person.',
    },
    {
      es: '`--output-format json` con `--json-schema` da hallazgos con campos que un script puede leer. Sin el esquema, la respuesta es un texto dentro de un objeto JSON.',
      en: '`--output-format json` with `--json-schema` gives findings with fields a script can read. Without the schema, the answer is still one text inside a JSON object.',
    },
    {
      es: '`--max-turns` y `--max-budget-usd` detienen la corrida que no acaba. Póngalos por encima de lo normal, y trate como un fallo la corrida que se cortó.',
      en: '`--max-turns` and `--max-budget-usd` stop the run that never ends. Set them above the normal figures, and treat a run that was cut off as a failure.',
    },
    {
      es: 'Contra los comentarios repetidos, entregue los hallazgos anteriores y pida lo nuevo o lo que siga sin arreglar. Contra las pruebas repetidas, entregue las que ya existen.',
      en: 'Against repeated comments, hand over the earlier findings and ask for what is new or still not fixed. Against repeated tests, hand over the ones that already exist.',
    },
    {
      es: 'La sesión que escribió el código lo cuestiona menos. Revise con una sesión nueva, que reciba el cambio y los criterios.',
      en: 'The session that wrote the code questions it less. Review with a new session that gets the change and the criteria.',
    },
    {
      es: '`CLAUDE.md` guarda el contexto del proyecto, como las normas de pruebas y los fixtures. `REVIEW.md` vale solo para revisar. `--append-system-prompt` agrega instrucciones y `--system-prompt` las reemplaza todas.',
      en: '`CLAUDE.md` holds the project’s context, such as testing standards and fixtures. `REVIEW.md` applies only to reviews. `--append-system-prompt` adds instructions and `--system-prompt` replaces them all.',
    },
  ],
  terms: [
    {
      id: 'continuous-integration',
      term: {
        es: 'integración continua (CI)',
        en: 'continuous integration (CI)',
      },
      definition: {
        es: 'Costumbre de comprobar cada cambio en cuanto llega, con una serie de pasos que una máquina ejecuta sola. Esa serie es el pipeline.',
        en: 'The practice of checking every change as soon as it arrives, with a series of steps that a machine runs by itself. That series is the pipeline.',
      },
    },
    {
      id: 'non-interactive-mode',
      term: { es: 'modo no interactivo', en: 'non-interactive mode' },
      definition: {
        es: 'Forma de ejecutar Claude Code con `-p` o `--print`: hace la tarea, escribe la respuesta y termina, sin abrir una sesión para conversar.',
        en: 'A way to run Claude Code with `-p` or `--print`: it does the task, prints the answer and exits, without opening a session to talk in.',
      },
    },
    {
      id: 'finding',
      term: { es: 'hallazgo', en: 'finding' },
      definition: {
        es: 'Problema que encontró una revisión de código. Para publicarlo en su lugar hacen falta el archivo, la línea y un mensaje.',
        en: 'A problem that a code review found. Posting it in the right place takes the file, the line and a message.',
      },
    },
    {
      id: 'json-schema',
      term: { es: 'esquema (JSON Schema)', en: 'schema (JSON Schema)' },
      definition: {
        es: 'Descripción de los campos que debe tener un dato en JSON, con el tipo de cada uno. Sirve para comprobar la forma de una respuesta, y no si lo que dice es cierto.',
        en: 'A description of the fields some JSON data must have, with the type of each one. It checks the shape of an answer, and not whether what it says is true.',
      },
    },
    {
      id: 'turn',
      term: { es: 'vuelta', en: 'turn' },
      definition: {
        es: 'Una respuesta de Claude junto con las herramientas que pide en ella. Es lo que cuenta `--max-turns`, y la respuesta final también suma una.',
        en: 'One response from Claude together with the tools it asks for in it. It is what `--max-turns` counts, and the final answer adds one too.',
      },
    },
    {
      id: 'exit-code',
      term: { es: 'código de salida', en: 'exit code' },
      definition: {
        es: 'Número que deja un programa al terminar. Cero quiere decir que acabó bien, y cualquier otro, que falló.',
        en: 'The number a program returns when it ends. Zero means it ended well, and any other number means it failed.',
      },
    },
    {
      id: 'fixture',
      term: { es: 'fixture', en: 'fixture' },
      definition: {
        es: 'Datos de prueba ya preparados, como un mapa pequeño con un río, que varias pruebas usan sin tener que inventar otros.',
        en: 'Test data prepared in advance, such as a small map with a river, that several tests use instead of making up their own.',
      },
    },
    {
      id: 'system-prompt',
      term: { es: 'prompt del sistema', en: 'system prompt' },
      definition: {
        es: 'Instrucciones que el modelo recibe antes que su pregunta. Claude Code trae las suyas, sobre cómo programar, usar herramientas y cuidar la seguridad.',
        en: 'Instructions the model gets before your question. Claude Code comes with its own, about how to program, use tools and keep things safe.',
      },
    },
  ],
  practice: [
    {
      id: 'practice-works-on-laptop',
      type: 'single',
      objective: 'run-unattended',
      prompt: {
        es: 'Una radio comunitaria programó para cada noche el comando `claude "Resuma los errores de hoy"`. Elsa lo había ejecutado en su computadora, leyó el resumen y salió. En el servidor, Claude respondió a los dos minutos y después no pasó nada. A la hora, la plataforma canceló el trabajo. ¿Qué explica mejor la diferencia?',
        en: 'A community radio station scheduled the command `claude "Summarize today’s errors"` for every night. Elsa had run it on her computer, read the summary and left. On the server, Claude answered after two minutes and then nothing happened. An hour in, the platform canceled the job. What best explains the difference?',
      },
      hint: {
        es: 'Compare lo que pasó después de la respuesta en cada lugar.',
        en: 'Compare what happened after the answer in each place.',
      },
      options: [
        {
          id: 'session-left-open',
          text: {
            es: 'El comando abre una sesión, y en el servidor nadie la cierra como hizo Elsa.',
            en: 'The command opens a session, and on the server nobody closes it the way Elsa did.',
          },
          correct: true,
          why: {
            es: 'Sin `-p`, `claude` con un prompt abre una sesión interactiva que empieza con esa pregunta.[^cc-cli-reference] Responde y se queda esperando la siguiente. Con `-p` escribe la respuesta y termina.',
            en: 'Without `-p`, `claude` with a prompt opens an interactive session that starts with that question.[^cc-cli-reference] It answers and waits for the next one. With `-p` it prints the answer and exits.',
          },
        },
        {
          id: 'no-turn-cap',
          text: {
            es: 'Al comando le falta un tope de vueltas, y Claude siguió buscando errores.',
            en: 'The command has no cap on turns, and Claude went on looking for errors.',
          },
          correct: false,
          why: {
            es: 'Después de la respuesta no hubo más actividad, así que Claude no estaba trabajando. Un tope de vueltas sirve cuando la corrida sigue y sigue.',
            en: 'There was no more activity after the answer, so Claude wasn’t working. A cap on turns helps when a run goes on and on.',
          },
        },
        {
          id: 'missing-claude-md',
          text: {
            es: 'El servidor no tiene el `CLAUDE.md` de Elsa, que le dice a Claude cuándo terminar.',
            en: 'The server doesn’t have Elsa’s `CLAUDE.md`, which tells Claude when to finish.',
          },
          correct: false,
          why: {
            es: '`CLAUDE.md` orienta lo que Claude hace durante la sesión. Que el programa se cierre o siga abierto depende de cómo se ejecutó el comando.',
            en: '`CLAUDE.md` guides what Claude does during the session. Whether the program closes or stays open depends on how the command was run.',
          },
        },
        {
          id: 'longer-log',
          text: {
            es: 'El servidor guarda más errores, y Claude necesita más de una hora para resumirlos.',
            en: 'The server keeps more errors, and Claude needs more than an hour to summarize them.',
          },
          correct: false,
          why: {
            es: 'El resumen ya estaba hecho a los dos minutos. Darle más tiempo al trabajo solo alargaría la espera.',
            en: 'The summary was already done after two minutes. Giving the job more time would only make the wait longer.',
          },
        },
      ],
    },
    {
      id: 'practice-text-in-result',
      type: 'single',
      objective: 'read-findings',
      prompt: {
        es: 'Una revista de crucigramas revisa su código con `claude -p "Revise este cambio" --output-format json`. El script abre el JSON, pero en `result` encuentra un párrafo con tres hallazgos mezclados. El equipo quiere un comentario por hallazgo, en su línea. ¿Qué conviene cambiar?',
        en: 'A crossword magazine reviews its code with `claude -p "Review this change" --output-format json`. The script opens the JSON, but in `result` it finds a paragraph with three findings mixed together. The team wants one comment per finding, on its line. What should they change?',
      },
      hint: {
        es: 'El objeto JSON llega bien. Fíjese en qué parte de él sigue siendo prosa.',
        en: 'The JSON object arrives fine. Look at which part of it is still prose.',
      },
      options: [
        {
          id: 'add-schema',
          text: {
            es: 'Agregar `--json-schema` con archivo, línea y mensaje, y leer `structured_output`.',
            en: 'Add `--json-schema` with file, line and message, and read `structured_output`.',
          },
          correct: true,
          why: {
            es: 'El formato `json` solo envuelve la respuesta. El esquema define los campos de cada hallazgo, y Claude Code comprueba que la respuesta los cumpla.[^cc-headless]',
            en: 'The `json` format only wraps the answer. The schema defines the fields of each finding, and Claude Code checks that the answer follows them.[^cc-headless]',
          },
        },
        {
          id: 'ask-for-list',
          text: {
            es: 'Pedir en el prompt que el párrafo llegue como una lista JSON, y leerla desde `result`.',
            en: 'Ask in the prompt for the paragraph to arrive as a JSON list, and read it from `result`.',
          },
          correct: false,
          why: {
            es: 'Nada comprobaría lo que llega en `result`. Una frase antes de la lista, o un campo con otro nombre, rompería el script.',
            en: 'Nothing would check what arrives in `result`. A sentence before the list, or a field with another name, would break the script.',
          },
        },
        {
          id: 'regular-expression',
          text: {
            es: 'Buscar en `result` los nombres de archivo y los números de línea con una expresión regular.',
            en: 'Look for the file names and line numbers in `result` with a regular expression.',
          },
          correct: false,
          why: {
            es: 'Claude no siempre escribe la línea igual. Si mañana dice «cerca del final del archivo», ese hallazgo se perdería.',
            en: 'Claude doesn’t always write the line the same way. If tomorrow it says “near the end of the file”, that finding would be lost.',
          },
        },
        {
          id: 'stream-json',
          text: {
            es: 'Cambiar a `--output-format stream-json`, para recibir cada hallazgo en una línea aparte.',
            en: 'Switch to `--output-format stream-json`, to receive each finding on a separate line.',
          },
          correct: false,
          why: {
            es: 'Ese formato pone en cada línea un suceso de la corrida mientras ocurre.[^cc-headless] La respuesta que describe los hallazgos seguiría en prosa.',
            en: 'That format puts one event of the run on each line as it happens.[^cc-headless] The answer that describes the findings would still be prose.',
          },
        },
      ],
    },
    {
      id: 'practice-cap-too-low',
      type: 'single',
      objective: 'run-unattended',
      prompt: {
        es: 'Una ludoteca agregó `--max-turns 4` a su revisión después de que una corrida pasara la noche leyendo archivos. Desde entonces, casi todas las revisiones terminan con un error y sin hallazgos. Antes del cambio, una revisión normal tomaba entre 8 y 11 vueltas. ¿Qué conviene hacer?',
        en: 'A toy library added `--max-turns 4` to its review after one run spent the night reading files. Since then, almost every review ends with an error and no findings. Before the change, a normal review took between 8 and 11 turns. What should the team do?',
      },
      hint: {
        es: 'Compare el tope con lo que necesita una revisión que sale bien.',
        en: 'Compare the cap with what a successful review needs.',
      },
      options: [
        {
          id: 'raise-the-cap',
          text: {
            es: 'Subir el tope a 20 vueltas, para que corte solo las corridas fuera de lo normal.',
            en: 'Raise the cap to 20 turns, so that it cuts off only the runs that are out of the ordinary.',
          },
          correct: true,
          why: {
            es: 'El tope protege contra la corrida que no acaba, y con 4 vueltas detiene también las buenas. Una corrida cortada no da respuesta final.[^sdk-agent-loop]',
            en: 'The cap protects against the run that never ends, and at 4 turns it stops the good ones too. A run that is cut off gives no final answer.[^sdk-agent-loop]',
          },
        },
        {
          id: 'fit-in-four',
          text: {
            es: 'Dejar el tope en 4 y pedir en el prompt una revisión que quepa en esas vueltas.',
            en: 'Leave the cap at 4 and ask in the prompt for a review that fits in those turns.',
          },
          correct: false,
          why: {
            es: 'Claude tendría que dejar archivos sin leer para cumplir. La revisión terminaría, y lo que no leyó quedaría sin comentarios.',
            en: 'Claude would have to leave files unread to comply. The review would finish, and whatever it didn’t read would get no comments.',
          },
        },
        {
          id: 'words-for-the-cap',
          text: {
            es: 'Quitar el tope y pedir en el prompt que Claude no lea más archivos de los necesarios.',
            en: 'Remove the cap and ask in the prompt that Claude read no more files than it needs.',
          },
          correct: false,
          why: {
            es: 'Una frase orienta a Claude y no detiene nada. Si le parece necesario leer mil archivos, la corrida volvería a durar toda la noche.',
            en: 'A sentence guides Claude and stops nothing. If it thinks it needs to read a thousand files, the run would last all night again.',
          },
        },
        {
          id: 'retry-on-error',
          text: {
            es: 'Dejar el tope en 4 y repetir la corrida de forma automática cuando acabe con un error.',
            en: 'Leave the cap at 4 and repeat the run automatically whenever it ends with an error.',
          },
          correct: false,
          why: {
            es: 'Cada repetición empezaría de cero y se cortaría en la misma vuelta. El equipo pagaría varias corridas sin recibir ningún hallazgo.',
            en: 'Each repeat would start from zero and be cut off at the same turn. The team would pay for several runs and get no findings.',
          },
        },
      ],
    },
    {
      id: 'practice-tests-nobody-keeps',
      type: 'single',
      objective: 'give-context',
      prompt: {
        es: 'Una app para ligas de bolos pide a Claude pruebas para el código de cada pull request. Casi todas comprueban que un campo guarda lo que se le puso, y cada una inventa su propia liga, aunque hay ligas de ejemplo en `tests/fixtures/`. El equipo borra nueve de cada diez. ¿Qué conviene hacer primero?',
        en: 'An app for bowling leagues asks Claude for tests of the code in each pull request. Almost all of them check that a field keeps what was put in it, and each one makes up its own league, although there are sample leagues in `tests/fixtures/`. The team deletes nine out of ten. What should they do first?',
      },
      hint: {
        es: '¿Dónde puede leer Claude lo que este equipo considera una buena prueba?',
        en: 'Where can Claude read what this team considers a good test?',
      },
      options: [
        {
          id: 'standards-in-claude-md',
          text: {
            es: 'Escribir en el `CLAUDE.md` del repositorio qué prueba vale la pena y qué ligas usar.',
            en: 'Write in the repository’s `CLAUDE.md` which tests are worth having and which leagues to use.',
          },
          correct: true,
          why: {
            es: 'Claude no conoce los criterios del equipo ni sabe que hay ligas preparadas. La guía del examen pone en `CLAUDE.md` las normas de pruebas, los criterios y los fixtures.[^ccar-f-guide]',
            en: 'Claude doesn’t know the team’s criteria or that there are leagues ready to use. The exam guide puts testing standards, criteria and fixtures in `CLAUDE.md`.[^ccar-f-guide]',
          },
        },
        {
          id: 'ask-for-more',
          text: {
            es: 'Pedir el triple de pruebas en cada corrida y dejar que el equipo elija las mejores.',
            en: 'Ask for three times as many tests in each run and let the team pick the best ones.',
          },
          correct: false,
          why: {
            es: 'Llegarían más pruebas con el mismo defecto, porque a Claude le seguiría faltando el criterio. El equipo pasaría más tiempo borrando.',
            en: 'More tests would arrive with the same flaw, because Claude would still be missing the criteria. The team would spend more time deleting.',
          },
        },
        {
          id: 'schema-for-tests',
          text: {
            es: 'Agregar `--json-schema`, para que cada prueba llegue con un campo que explique su motivo.',
            en: 'Add `--json-schema`, so that each test arrives with a field that explains its reason.',
          },
          correct: false,
          why: {
            es: 'El esquema ordena la respuesta y no mejora las pruebas. Llegaría la misma prueba trivial, con un motivo bien escrito.',
            en: 'The schema tidies the answer and doesn’t improve the tests. The same trivial test would arrive, with a well-written reason.',
          },
        },
        {
          id: 'standards-in-review-md',
          text: {
            es: 'Crear un `REVIEW.md` que explique qué pruebas acepta el equipo y cuáles descarta.',
            en: 'Create a `REVIEW.md` that explains which tests the team accepts and which it discards.',
          },
          correct: false,
          why: {
            es: 'Ese archivo guía la revisión de código, y aquí Claude escribe pruebas. Lo que vale para esa y otras tareas va en `CLAUDE.md`.[^cc-code-review-customize]',
            en: 'That file guides code review, and here Claude is writing tests. What applies to that and other tasks goes in `CLAUDE.md`.[^cc-code-review-customize]',
          },
        },
      ],
    },
    {
      id: 'practice-one-rule',
      type: 'single',
      objective: 'place-instructions',
      prompt: {
        es: 'En una agencia de paseos en globo, un trabajo del pipeline corregía código con `claude -p` y lo hacía bien. Alguien quiso las explicaciones en portugués y agregó `--system-prompt "Explique cada cambio en portugués"`. Ahora llegan en portugués, pero Claude usa peor las herramientas y olvida cuidados de seguridad que antes tenía. ¿Qué conviene cambiar?',
        en: 'At a hot-air balloon agency, a pipeline job fixed code with `claude -p` and did it well. Somebody wanted the explanations in Portuguese and added `--system-prompt "Explain each change in Portuguese"`. Now they arrive in Portuguese, but Claude handles its tools worse and skips safety precautions it used to take. What should the agency change?',
      },
      hint: {
        es: 'Piense en qué había en ese lugar antes de la frase nueva.',
        en: 'Think about what was in that place before the new sentence.',
      },
      options: [
        {
          id: 'append-instead',
          text: {
            es: 'Dar la misma frase con `--append-system-prompt`, en lugar de `--system-prompt`.',
            en: 'Give the same sentence with `--append-system-prompt` instead of `--system-prompt`.',
          },
          correct: true,
          why: {
            es: '`--system-prompt` quitó todas las instrucciones de Claude Code y dejó una sola frase. La otra opción la agrega al final y conserva las demás.[^cc-cli-reference]',
            en: '`--system-prompt` removed all of Claude Code’s instructions and left a single sentence. The other flag adds it at the end and keeps the rest.[^cc-cli-reference]',
          },
        },
        {
          id: 'rewrite-the-rest',
          text: {
            es: 'Dejar `--system-prompt` y escribir también ahí los cuidados que Claude olvidó.',
            en: 'Keep `--system-prompt` and write the precautions Claude skipped in there as well.',
          },
          correct: false,
          why: {
            es: 'El equipo tendría que adivinar y mantener a mano unas instrucciones que ya venían con Claude Code. Para sumar una regla, basta con agregarla.',
            en: 'The team would have to guess and maintain by hand instructions that already came with Claude Code. To include one more rule, appending it is enough.',
          },
        },
        {
          id: 'more-turns',
          text: {
            es: 'Subir `--max-turns`, para que Claude tenga tiempo de revisar lo que hizo con cada herramienta.',
            en: 'Raise `--max-turns`, so that Claude has time to check what it did with each tool.',
          },
          correct: false,
          why: {
            es: 'Más vueltas no devuelven las instrucciones que se perdieron. Claude revisaría su trabajo con la misma guía incompleta.',
            en: 'More turns don’t bring back the instructions that were lost. Claude would check its work with the same incomplete guidance.',
          },
        },
        {
          id: 'remind-in-prompt',
          text: {
            es: 'Agregar al prompt que siga usando las herramientas con los cuidados de siempre.',
            en: 'Add to the prompt that it should go on using the tools with the usual precautions.',
          },
          correct: false,
          why: {
            es: 'Los cuidados de siempre estaban en las instrucciones que el reemplazo quitó. La frase los menciona, pero no dice cuáles eran.',
            en: 'The usual precautions were in the instructions that the replacement removed. The sentence mentions them, but doesn’t say what they were.',
          },
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'quiz-same-comments',
      type: 'single',
      objective: 'avoid-repeats',
      prompt: {
        es: 'Una fábrica de trineos revisa cada push con `claude -p` en una máquina nueva, que se borra al terminar. Para no repetir avisos, un script calla los que caen en una línea que ya tiene comentario. Ayer un autor agregó funciones al principio de un archivo, el código se corrió 60 líneas y volvieron a salir siete avisos viejos. ¿Qué diseño corrige la causa?',
        en: 'A sled maker reviews each push with `claude -p` on a new machine, which is deleted at the end. To avoid repeats, a script drops any warning on a line that already has a comment. Yesterday an author added functions at the top of a file, the code moved down 60 lines and seven old warnings were posted again. Which design fixes the cause?',
      },
      options: [
        {
          id: 'carry-the-findings',
          text: {
            es: 'Guardar los hallazgos en otro lugar y dárselos a la corrida siguiente, para que comente solo lo nuevo y liste aparte lo que siga sin arreglar.',
            en: 'Keep the findings somewhere else and give them to the next run, so that it comments only on what is new and lists separately what is still not fixed.',
          },
          correct: true,
          why: {
            es: 'El script compara números de línea, y esos números cambian cuando el código se mueve. Con la lista anterior y esa instrucción, Claude compara problemas y separa lo nuevo de lo que ya tiene comentario.[^ccar-f-guide]',
            en: 'The script compares line numbers, and those change when the code moves. With the earlier list and that instruction, Claude compares problems and tells what is new from what already has a comment.[^ccar-f-guide]',
          },
        },
        {
          id: 'continue-last',
          text: {
            es: 'Agregar `--continue` al comando, para que cada corrida retome la conversación anterior y recuerde los comentarios que ya publicó.',
            en: 'Add `--continue` to the command, so that each run picks up the last conversation and remembers the comments it already posted.',
          },
          correct: false,
          why: {
            es: 'La conversación se guarda en la máquina donde ocurrió, y aquí esa máquina se borra.[^sdk-sessions] La corrida siguiente no encontraría nada que retomar.',
            en: 'The conversation is kept on the machine where it took place, and here that machine is deleted.[^sdk-sessions] The next run would find nothing to pick up.',
          },
        },
        {
          id: 'wider-margin',
          text: {
            es: 'Dar al script un margen de 100 líneas, para que reconozca un aviso viejo aunque el código se haya corrido dentro del archivo.',
            en: 'Give the script a margin of 100 lines, so that it recognizes an old warning even if the code has moved within the file.',
          },
          correct: false,
          why: {
            es: 'Un cambio más grande pasaría de ese margen. Y el script callaría también un problema nuevo, si está cerca de uno que ya tiene comentario.',
            en: 'A bigger change would go past that margin. And the script would also drop a new problem, if it is close to one that already has a comment.',
          },
        },
        {
          id: 'mention-earlier-review',
          text: {
            es: 'Decir en el prompt que ya hubo otras revisiones, y que Claude debe callar lo que probablemente ya se haya comentado.',
            en: 'Say in the prompt that there have been other reviews, and that Claude should leave out what has probably been commented on already.',
          },
          correct: false,
          why: {
            es: 'Claude sabría que hubo revisiones y no qué dijeron. Tendría que adivinar, y podría callar un problema nuevo.',
            en: 'Claude would know that there were reviews and not what they said. It would have to guess, and it could leave out a new problem.',
          },
        },
      ],
    },
    {
      id: 'quiz-few-costly-turns',
      type: 'single',
      objective: 'run-unattended',
      prompt: {
        es: 'Un centro que vigila volcanes usa `claude -p` con `--max-turns 20`. Una corrida normal toma 9 vueltas y cuesta 40 centavos. La del lunes tomó 12 vueltas y costó 15 dólares, porque Claude leyó registros enormes en cada una. El equipo quiere que Claude Code detenga por sí mismo una corrida así. ¿Qué conviene agregar?',
        en: 'A center that monitors volcanoes uses `claude -p` with `--max-turns 20`. A normal run takes 9 turns and costs 40 cents. Monday’s took 12 turns and cost $15, because Claude read huge records in each one. The team wants Claude Code itself to stop a run like that. What should they add?',
      },
      options: [
        {
          id: 'budget-cap',
          text: {
            es: '`--max-budget-usd`, con un monto por encima de lo que cuesta una corrida normal.',
            en: '`--max-budget-usd`, with an amount above what a normal run costs.',
          },
          correct: true,
          why: {
            es: 'Las 12 vueltas cabían en el tope, y lo que se disparó fue el gasto. Esta opción compara el costo estimado después de cada respuesta y detiene la corrida con un error.[^sdk-agent-loop]',
            en: 'The 12 turns were within the cap, and what shot up was the spend. This flag compares the estimated cost after each response and stops the run with an error.[^sdk-agent-loop]',
          },
        },
        {
          id: 'nine-turns',
          text: {
            es: '`--max-turns 9`, para que ninguna corrida pase de lo que toma una corrida normal.',
            en: '`--max-turns 9`, so that no run goes past what a normal run takes.',
          },
          correct: false,
          why: {
            es: 'Nueve vueltas con registros enormes costarían unos 11 dólares, muy por encima de los 40 centavos. Y una corrida buena que necesite diez acabaría sin respuesta.',
            en: 'Nine turns with huge records would cost about $11, far above the 40 cents. And a good run that needs ten would end without an answer.',
          },
        },
        {
          id: 'job-time-limit',
          text: {
            es: 'Un límite de diez minutos para el trabajo, en la configuración del pipeline.',
            en: 'A ten-minute limit for the job, in the configuration of the pipeline.',
          },
          correct: false,
          why: {
            es: 'Ese límite mide minutos, y unas pocas vueltas muy caras pueden caber en ellos. Además, lo aplica la plataforma, y el equipo quiere que lo haga Claude Code.',
            en: 'That limit measures minutes, and a few very expensive turns can fit in them. Also, the platform applies it, and the team wants Claude Code to do it.',
          },
        },
        {
          id: 'rule-in-claude-md',
          text: {
            es: 'Una línea en `CLAUDE.md` que prohíba leer registros de más de cien megabytes.',
            en: 'A line in `CLAUDE.md` that forbids reading records of more than a hundred megabytes.',
          },
          correct: false,
          why: {
            es: 'Claude trata de seguir esa línea, pero nada lo obliga.[^cc-memory] Y el próximo gasto alto puede venir de otra causa, que la línea no menciona.',
            en: 'Claude tries to follow that line, but nothing makes it.[^cc-memory] And the next high spend may come from another cause, which the line doesn’t mention.',
          },
        },
      ],
    },
    {
      id: 'quiz-tests-already-exist',
      type: 'single',
      objective: 'give-context',
      prompt: {
        es: 'Un trabajo del pipeline de una escuela de escalada entrega a Claude el cambio y pide casos de prueba. El `CLAUDE.md` del repositorio ya explica qué casos valen la pena, y los que llegan son buenos. Pero 11 de cada 15 ya están en `tests/bookings.test.ts`, con otro nombre. ¿Qué conviene cambiar?',
        en: 'A pipeline job at a climbing school hands Claude the change and asks for test cases. The repository’s `CLAUDE.md` already explains which cases are worth having, and the ones that arrive are good. But 11 out of every 15 are already in `tests/bookings.test.ts`, under another name. What should the school change?',
      },
      options: [
        {
          id: 'include-the-tests',
          text: {
            es: 'Incluir ese archivo en lo que recibe la corrida y pedir solo los casos que no cubre.',
            en: 'Include that file in what the run receives and ask only for cases it doesn’t cover.',
          },
          correct: true,
          why: {
            es: 'La corrida no recibe nada que diga qué está cubierto. `CLAUDE.md` explica qué casos valen, y el archivo de pruebas muestra cuáles ya existen.[^ccar-f-guide]',
            en: 'The run receives nothing that says what is covered. `CLAUDE.md` explains which cases are worth having, and the test file shows which ones already exist.[^ccar-f-guide]',
          },
        },
        {
          id: 'ask-for-original',
          text: {
            es: 'Agregar a `CLAUDE.md` que ya hay muchas pruebas y que los casos deben ser originales.',
            en: 'Add to `CLAUDE.md` that there are already many tests and that cases must be original.',
          },
          correct: false,
          why: {
            es: 'Claude sabría que hay muchas pruebas y no cuáles. Para proponer algo distinto, tiene que ver lo que ya está escrito.',
            en: 'Claude would know that there are many tests and not which ones. To propose something different, it has to see what is already written.',
          },
        },
        {
          id: 'filter-by-name',
          text: {
            es: 'Comparar los nombres de los casos nuevos con los del archivo y descartar los iguales.',
            en: 'Compare the names of the new cases with those in the file and discard the matches.',
          },
          correct: false,
          why: {
            es: 'Los casos repetidos llegan con otro nombre, así que el filtro los dejaría pasar.',
            en: 'The repeated cases arrive under another name, so the filter would let them through.',
          },
        },
        {
          id: 'only-four',
          text: {
            es: 'Pedir solo cuatro casos por corrida, los que Claude considere más importantes.',
            en: 'Ask for only four cases per run, the ones Claude considers most important.',
          },
          correct: false,
          why: {
            es: 'Es probable que el equipo ya haya escrito las pruebas más importantes. Llegarían menos casos, y los cuatro podrían estar repetidos.',
            en: 'The team has probably written the most important tests already. Fewer cases would arrive, and all four could be repeats.',
          },
        },
      ],
    },
    {
      id: 'quiz-word-blocks-merge',
      type: 'single',
      objective: 'read-findings',
      prompt: {
        es: 'Una app para pagar peajes impide unir una pull request cuando la respuesta de `claude -p` contiene la palabra «grave». Ayer bloqueó un cambio por la frase «no hay nada grave», y dejó pasar otro del que Claude dijo «se pierden pagos de los conductores». ¿Qué diseño corrige la causa?',
        en: 'An app for paying tolls blocks the merge of a pull request when the answer of `claude -p` contains the word “serious”. Yesterday it blocked a change because of the sentence “there is nothing serious”, and it let through another one of which Claude said “drivers’ payments are lost”. Which design fixes the cause?',
      },
      options: [
        {
          id: 'severity-field',
          text: {
            es: 'Un esquema con un campo de gravedad de valores fijos, y un script que decida con ese campo.',
            en: 'A schema with a severity field that has fixed values, and a script that decides by that field.',
          },
          correct: true,
          why: {
            es: 'El campo dice la gravedad sin depender de cómo esté escrita la frase. El script lo lee, y si hay un hallazgo grave termina con un código distinto de 0 para impedir la unión.',
            en: 'The field gives the severity however the sentence is worded. The script reads it, and if there is a serious finding it ends with a code other than 0 to block the merge.',
          },
        },
        {
          id: 'use-the-exit-code',
          text: {
            es: 'Un script que impida la unión cuando `claude -p` termine con un código de salida distinto de 0.',
            en: 'A script that blocks the merge when `claude -p` ends with an exit code other than 0.',
          },
          correct: false,
          why: {
            es: 'Ese código dice si la corrida falló.[^cc-headless] Una revisión que encuentra pagos perdidos puede acabar bien, con 0, y el cambio pasaría.',
            en: 'That code says whether the run failed.[^cc-headless] A review that finds lost payments can end well, with 0, and the change would go through.',
          },
        },
        {
          id: 'more-words',
          text: {
            es: 'Una lista más larga de palabras de alarma, con excepciones para frases como «nada grave».',
            en: 'A longer list of alarm words, with exceptions for phrases such as “nothing serious”.',
          },
          correct: false,
          why: {
            es: 'Claude puede decir lo mismo de muchas maneras, y cada una pediría otra palabra u otra excepción. La decisión seguiría dependiendo de la redacción.',
            en: 'Claude can say the same thing in many ways, and each one would need another word or another exception. The decision would still depend on the wording.',
          },
        },
        {
          id: 'reserve-the-word',
          text: {
            es: 'Una instrucción para que Claude escriba «grave» solo ante un problema que deba impedir la unión.',
            en: 'An instruction for Claude to write “serious” only about a problem that should block the merge.',
          },
          correct: false,
          why: {
            es: 'Nada comprueba que Claude la cumpla en cada respuesta. Bastaría una cita del código con esa palabra para impedir una unión sin motivo.',
            en: 'Nothing checks that Claude follows it in every answer. A quote from the code with that word in it would be enough to block a merge for no reason.',
          },
        },
      ],
    },
    {
      id: 'quiz-generated-files',
      type: 'single',
      objective: 'place-instructions',
      prompt: {
        es: 'Un estudio que hace un karaoke para teléfonos usa Code Review, la revisión de código de Claude, en sus pull requests. De cada 30 comentarios, 22 hablan de `src/generated/`, que escribe un programa, o de formato, que corrige otro paso. El equipo quiere seguir usando Claude en esa carpeta para otras tareas. ¿Qué conviene hacer?',
        en: 'A studio that makes a karaoke app for phones uses Code Review, Claude’s code review, on its pull requests. Out of every 30 comments, 22 are about `src/generated/`, which a program writes, or about formatting, which another step fixes. The team wants to go on using Claude in that folder for other tasks. What should they do?',
      },
      options: [
        {
          id: 'review-md',
          text: {
            es: 'Escribir en un `REVIEW.md`, en la raíz, que no se comenten esa carpeta ni el formato.',
            en: 'Write in a `REVIEW.md`, at the root, not to comment on that folder or on formatting.',
          },
          correct: true,
          why: {
            es: '`REVIEW.md` guarda lo que vale solo para revisar, como qué omitir y qué es grave.[^cc-code-review-customize] Las demás tareas en esa carpeta no lo reciben.',
            en: '`REVIEW.md` holds what applies only to reviews, such as what to skip and what is serious.[^cc-code-review-customize] The other tasks in that folder don’t get it.',
          },
        },
        {
          id: 'claude-md',
          text: {
            es: 'Escribir en el `CLAUDE.md` de la raíz que Claude no mire esa carpeta ni el formato.',
            en: 'Write in the `CLAUDE.md` at the root that Claude should not look at that folder or at formatting.',
          },
          correct: false,
          why: {
            es: 'Claude lee `CLAUDE.md` en todas las tareas. La línea estorbaría cuando alguien le pida trabajar en esa carpeta, que es lo que el equipo quiere conservar.',
            en: 'Claude reads `CLAUDE.md` in every task. The line would get in the way when somebody asks it to work in that folder, which is what the team wants to keep.',
          },
        },
        {
          id: 'deny-rule',
          text: {
            es: 'Agregar al proyecto una regla de permisos que impida a Claude leer esa carpeta.',
            en: 'Add a permission rule to the project that stops Claude from reading that folder.',
          },
          correct: false,
          why: {
            es: 'La regla cerraría la carpeta para todas las tareas, y el equipo quiere usarla. Los comentarios sobre formato seguirían llegando.',
            en: 'The rule would close the folder to every task, and the team wants to use it. The comments about formatting would go on arriving.',
          },
        },
        {
          id: 'fewer-comments',
          text: {
            es: 'Pedir a la revisión que comente menos y que dé prioridad a los problemas importantes.',
            en: 'Ask the review to comment less and to give priority to the important problems.',
          },
          correct: false,
          why: {
            es: 'Esa frase no dice qué carpeta ni qué clase de comentario sobra. Podrían perderse avisos útiles y quedar varios sobre formato.',
            en: 'That sentence doesn’t say which folder or which kind of comment is unwanted. Useful warnings could be lost while several about formatting stay.',
          },
        },
      ],
    },
    {
      id: 'quiz-approves-own-work',
      type: 'single',
      objective: 'avoid-repeats',
      prompt: {
        es: 'En un fabricante de telares, un paso del pipeline corrige con `claude -p` las pruebas que fallan. El paso siguiente revisa esa corrección con `claude -p --continue`, para aprovechar que Claude ya conoce el código. En dos meses aprobó todas las correcciones, también cuatro que solo ocultaban el fallo. ¿Qué conviene cambiar?',
        en: 'At a loom manufacturer, one pipeline step fixes failing tests with `claude -p`. The next step reviews that fix with `claude -p --continue`, to make use of what Claude already knows about the code. In two months it approved every fix, including four that only hid the failure. What should they change?',
      },
      options: [
        {
          id: 'fresh-session',
          text: {
            es: 'Revisar en una sesión nueva, que reciba el cambio y los criterios de revisión.',
            en: 'Review in a new session, which gets the change and the review criteria.',
          },
          correct: true,
          why: {
            es: '`--continue` trae la conversación en la que Claude decidió cada corrección, y quien tomó esas decisiones las cuestiona menos. Una sesión sin ese pasado las juzga por el código.[^ccar-f-guide]',
            en: '`--continue` brings the conversation in which Claude decided each fix, and whoever made those decisions questions them less. A session without that past judges them by the code.[^ccar-f-guide]',
          },
        },
        {
          id: 'be-very-critical',
          text: {
            es: 'Pedir al segundo paso que sea muy crítico y que encuentre al menos un fallo cada vez.',
            en: 'Ask the second step to be very critical and to find at least one flaw every time.',
          },
          correct: false,
          why: {
            es: 'La revisión seguiría partiendo de las razones del autor. Y obligada a encontrar un fallo, puede señalar uno donde no lo hay.',
            en: 'The review would still start from the author’s reasons. And if it has to find a flaw, it may point to one where there is none.',
          },
        },
        {
          id: 'resume-by-id',
          text: {
            es: 'Usar `--resume` con el identificador de la primera sesión, en lugar de `--continue`.',
            en: 'Use `--resume` with the identifier of the first session, instead of `--continue`.',
          },
          correct: false,
          why: {
            es: 'Las dos opciones cargan la misma conversación. `--continue` toma la más reciente y `--resume`, la que usted nombra.[^cc-headless] El revisor seguiría siendo el autor.',
            en: 'Both flags load the same conversation. `--continue` takes the most recent one and `--resume` takes the one you name.[^cc-headless] The reviewer would still be the author.',
          },
        },
        {
          id: 'more-review-turns',
          text: {
            es: 'Dar más vueltas al segundo paso, para que vuelva a leer todos los archivos que cambió.',
            en: 'Give the second step more turns, so that it reads all the files it changed again.',
          },
          correct: false,
          why: {
            es: 'Claude leería los mismos archivos con las mismas suposiciones. Las cuatro correcciones malas no pasaron por falta de vueltas.',
            en: 'Claude would read the same files with the same assumptions. The four bad fixes didn’t get through for lack of turns.',
          },
        },
      ],
    },
    {
      id: 'quiz-standards-on-one-laptop',
      type: 'single',
      objective: 'give-context',
      prompt: {
        es: 'En una pista de hielo, Claude escribe las pruebas como pide el equipo cuando Ovidio lo usa en su computadora. El pipeline ejecuta `claude -p`, sin más opciones, sobre una copia limpia del repositorio. Ahí las pruebas no siguen ninguna de esas normas. ¿Cuál es la causa más probable?',
        en: 'At an ice rink, Claude writes tests the way the team wants when Ovidio uses it on his computer. The pipeline runs `claude -p`, with no other flags, on a clean copy of the repository. There, the tests follow none of those standards. What is the most likely cause?',
      },
      options: [
        {
          id: 'personal-file',
          text: {
            es: 'Las normas están en `~/.claude/CLAUDE.md`, en la computadora de Ovidio.',
            en: 'The standards are in `~/.claude/CLAUDE.md`, on Ovidio’s computer.',
          },
          correct: true,
          why: {
            es: 'La copia limpia trae lo que hay en el repositorio, y ese archivo es personal.[^cc-memory] Si el equipo pasa las normas al `CLAUDE.md` del proyecto, las reciben Ovidio y el pipeline.',
            en: 'The clean copy has what is in the repository, and that file is personal.[^cc-memory] If the team moves the standards to the project’s `CLAUDE.md`, both Ovidio and the pipeline get them.',
          },
        },
        {
          id: 'print-skips-claude-md',
          text: {
            es: 'Con `-p`, Claude Code no carga el `CLAUDE.md` del proyecto y atiende solo al prompt.',
            en: 'With `-p`, Claude Code doesn’t load the project’s `CLAUDE.md` and goes only by the prompt.',
          },
          correct: false,
          why: {
            es: '`claude -p` carga `CLAUDE.md` igual que una sesión interactiva. Deja de hacerlo si el comando lleva `--bare`, y aquí no lo lleva.[^cc-headless]',
            en: '`claude -p` loads `CLAUDE.md` just as an interactive session does. It stops doing so if the command has `--bare`, and here it doesn’t.[^cc-headless]',
          },
        },
        {
          id: 'needs-review-md',
          text: {
            es: 'Falta un `REVIEW.md`, que es donde un pipeline busca las normas de pruebas.',
            en: 'There is no `REVIEW.md`, which is where a pipeline looks for the testing standards.',
          },
          correct: false,
          why: {
            es: '`REVIEW.md` guía la revisión de código, y este trabajo escribe pruebas. Las normas de pruebas son contexto del proyecto y van en su `CLAUDE.md`.[^ccar-f-guide]',
            en: '`REVIEW.md` guides code review, and this job writes tests. Testing standards are project context and go in its `CLAUDE.md`.[^ccar-f-guide]',
          },
        },
        {
          id: 'few-turns',
          text: {
            es: 'Sin `--max-turns`, Claude acaba la corrida antes de llegar a leer las normas.',
            en: 'Without `--max-turns`, Claude ends the run before it gets to read the standards.',
          },
          correct: false,
          why: {
            es: 'Sin esa opción no hay ningún tope de vueltas.[^cc-cli-reference] Además, Claude Code carga `CLAUDE.md` al empezar, antes de la primera respuesta.',
            en: 'Without that flag there is no cap on turns at all.[^cc-cli-reference] Claude Code also loads `CLAUDE.md` at the start, before the first response.',
          },
        },
      ],
    },
    {
      id: 'quiz-not-a-programmer',
      type: 'single',
      objective: 'place-instructions',
      prompt: {
        es: 'Una asociación de consumidores quiere que `claude -p` lea cartas y decida a qué oficina va cada una. El agente no toca código. El equipo ya escribió todas sus instrucciones, incluidas las de seguridad, y no quiere que empiece como un asistente de programación. ¿Cómo conviene dárselas?',
        en: 'A consumers’ association wants `claude -p` to read letters and decide which office each one goes to. The agent doesn’t touch code. The team has already written all its instructions, including the ones about safety, and doesn’t want it to start out as a coding assistant. How should they provide them?',
      },
      options: [
        {
          id: 'replace',
          text: {
            es: 'Con `--system-prompt`, que pone ese texto en lugar de las instrucciones de Claude Code.',
            en: 'With `--system-prompt`, which puts that text in place of Claude Code’s instructions.',
          },
          correct: true,
          why: {
            es: 'Este agente tiene otro oficio, y las instrucciones de fábrica son para programar. Al reemplazarlas, el equipo responde por todo lo que la tarea necesita, y aquí ya lo escribió.[^cc-cli-reference]',
            en: 'This agent has another job, and the built-in instructions are for programming. By replacing them, the team takes charge of everything the task needs, and here it has already written it.[^cc-cli-reference]',
          },
        },
        {
          id: 'append',
          text: {
            es: 'Con `--append-system-prompt`, que suma ese texto a las instrucciones de Claude Code.',
            en: 'With `--append-system-prompt`, which adds that text to Claude Code’s instructions.',
          },
          correct: false,
          why: {
            es: 'El agente empezaría como un asistente de programación, con otro oficio al final. Esa opción conviene para sumar reglas cuando Claude sigue trabajando en código.[^cc-cli-reference]',
            en: 'The agent would start out as a coding assistant, with another job at the end. That flag fits when you want to add rules and Claude is still working on code.[^cc-cli-reference]',
          },
        },
        {
          id: 'in-review-md',
          text: {
            es: 'Con un `REVIEW.md` en la raíz, que Claude sigue cuando revisa cada carta que llega.',
            en: 'With a `REVIEW.md` at the root, which Claude follows when it reviews each letter that arrives.',
          },
          correct: false,
          why: {
            es: '`REVIEW.md` da instrucciones para revisar código en un repositorio.[^ccar-f-guide] Leer cartas y elegir una oficina es otra tarea.',
            en: '`REVIEW.md` gives instructions for reviewing code in a repository.[^ccar-f-guide] Reading letters and choosing an office is another task.',
          },
        },
        {
          id: 'in-the-schema',
          text: {
            es: 'Con `--json-schema`, que obliga a Claude a seguir el proceso descrito en ese texto.',
            en: 'With `--json-schema`, which makes Claude follow the process described in that text.',
          },
          correct: false,
          why: {
            es: 'Un esquema define los campos de la respuesta, como la oficina elegida. No explica cómo leer una carta, y Claude seguiría con las instrucciones para programar.',
            en: 'A schema defines the fields of the answer, such as the chosen office. It doesn’t explain how to read a letter, and Claude would still have the instructions for programming.',
          },
        },
      ],
    },
  ],
  flashcards: [
    {
      id: 'card-print',
      front: {
        es: '¿Qué hace `-p` (o `--print`) en un pipeline?',
        en: 'What does `-p` (or `--print`) do in a pipeline?',
      },
      back: {
        es: 'Ejecuta Claude Code en modo no interactivo: hace la tarea, escribe la respuesta y termina.',
        en: 'It runs Claude Code in non-interactive mode: it does the task, prints the answer and exits.',
      },
    },
    {
      id: 'card-fields',
      front: {
        es: 'Un script debe publicar cada hallazgo en su línea. ¿Qué opciones necesita el comando?',
        en: 'A script has to post each finding on its line. Which flags does the command need?',
      },
      back: {
        es: '`--output-format json` con `--json-schema`. El script lee los campos en `structured_output`.',
        en: '`--output-format json` with `--json-schema`. The script reads the fields in `structured_output`.',
      },
    },
    {
      id: 'card-caps',
      front: {
        es: '¿Qué mide cada tope, `--max-turns` y `--max-budget-usd`?',
        en: 'What does each cap measure, `--max-turns` and `--max-budget-usd`?',
      },
      back: {
        es: 'El primero, las vueltas. El segundo, el gasto estimado. Al llegar a uno de ellos, la corrida acaba con un error.',
        en: 'The first measures turns. The second measures estimated spend. When one is reached, the run ends with an error.',
      },
    },
    {
      id: 'card-repeats',
      front: {
        es: 'Cada push repite los mismos comentarios. ¿Qué le falta a la corrida?',
        en: 'Every push repeats the same comments. What is the run missing?',
      },
      back: {
        es: 'Los hallazgos anteriores, con la instrucción de informar solo lo nuevo o lo que siga sin arreglar.',
        en: 'The earlier findings, with the instruction to report only what is new or still not fixed.',
      },
    },
    {
      id: 'card-own-work',
      front: {
        es: '¿Por qué la revisión va en una sesión que no escribió el código?',
        en: 'Why does the review go in a session that didn’t write the code?',
      },
      back: {
        es: 'La que lo escribió conserva las razones de sus decisiones y las cuestiona menos.',
        en: 'The one that wrote it keeps the reasons for its decisions and questions them less.',
      },
    },
    {
      id: 'card-tests',
      front: {
        es: 'Claude propone pruebas repetidas y otras que nadie quiere. ¿Qué le da usted?',
        en: 'Claude proposes repeated tests and others nobody wants. What do you give it?',
      },
      back: {
        es: 'Para no repetir, las pruebas que ya existen. Para que valgan la pena, un `CLAUDE.md` con los criterios y los fixtures.',
        en: 'To avoid repeats, the tests that already exist. To make them worth having, a `CLAUDE.md` with the criteria and the fixtures.',
      },
    },
    {
      id: 'card-two-files',
      front: {
        es: '¿Qué va en `REVIEW.md` y qué en `CLAUDE.md`?',
        en: 'What goes in `REVIEW.md` and what goes in `CLAUDE.md`?',
      },
      back: {
        es: 'En `REVIEW.md`, lo que vale solo para revisar: qué es grave y qué omitir. En `CLAUDE.md`, lo que vale para todo el trabajo.',
        en: 'In `REVIEW.md`, what applies only to reviews: what is serious and what to skip. In `CLAUDE.md`, what applies to all the work.',
      },
    },
    {
      id: 'card-system-prompt',
      front: {
        es: '¿En qué se diferencian `--append-system-prompt` y `--system-prompt`?',
        en: 'How do `--append-system-prompt` and `--system-prompt` differ?',
      },
      back: {
        es: 'El primero agrega texto a las instrucciones de Claude Code. El segundo las reemplaza todas, también las de seguridad.',
        en: 'The first adds text to Claude Code’s instructions. The second replaces them all, including the ones about safety.',
      },
    },
  ],
}
