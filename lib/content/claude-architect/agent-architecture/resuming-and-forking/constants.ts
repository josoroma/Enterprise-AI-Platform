import type { Lesson } from '@/lib/content/schema'

export const RESUMING_AND_FORKING: Lesson = {
  id: 'resuming-and-forking',
  title: {
    es: 'Retomar una sesión, bifurcarla o empezar otra',
    en: 'Resume a session, fork it or start another',
  },
  summary: {
    es: 'Averigüe con Celeste por qué Claude le propone código que ya no existe. Al terminar sabrá cuándo volver a una sesión por su nombre, cuándo bifurcarla para comparar dos caminos y cuándo conviene empezar otra con un resumen.',
    en: 'Find out with Celeste why Claude suggests code that no longer exists. By the end you’ll know when to return to a session by its name, when to fork it to compare two paths, and when a new one with a summary works better.',
  },
  minutes: 34,
  reviewed: '2026-12-16',
  objectives: [
    {
      id: 'resume-by-name',
      text: {
        es: 'Retomar una sesión concreta por su nombre y decir qué vuelve con ella y qué no.',
        en: 'Resume a specific session by its name, and say what comes back with it and what doesn’t.',
      },
      tasks: ['1.7'],
      sections: ['mondays-code', 'say-what-changed'],
    },
    {
      id: 'tell-what-changed',
      text: {
        es: 'Decirle a una sesión retomada qué archivos cambiaron, para que Claude revise esos y conserve lo demás.',
        en: 'Tell a resumed session which files changed, so that Claude checks those and keeps the rest.',
      },
      tasks: ['1.7'],
      sections: ['say-what-changed'],
    },
    {
      id: 'fork-to-compare',
      text: {
        es: 'Bifurcar una sesión con `fork_session` para comparar dos caminos que parten del mismo análisis.',
        en: 'Fork a session with `fork_session` to compare two paths that start from the same analysis.',
      },
      tasks: ['1.7'],
      sections: ['two-paths-one-analysis', 'symptom-and-remedy'],
    },
    {
      id: 'resume-or-start-again',
      text: {
        es: 'Elegir entre retomar una sesión y empezar otra con un resumen, según cuánto de lo que leyó Claude sigue siendo cierto.',
        en: 'Choose between resuming a session and starting another with a summary, based on how much of what Claude read is still true.',
      },
      tasks: ['1.7'],
      sections: ['start-again-with-a-summary', 'symptom-and-remedy'],
    },
  ],
  sections: [
    {
      id: 'mondays-code',
      title: {
        es: 'El miércoles, Claude seguía viendo el código del lunes',
        en: 'On Wednesday, Claude was still looking at Monday’s code',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Celeste mantiene el programa del almacén de un hospital. El informe de existencias tarda 40 minutos. El lunes le pidió a Claude Code, el programa de Anthropic que lee y edita el código de un proyecto, que buscara la causa. Claude leyó 12 archivos y la encontró: el informe consulta las existencias producto por producto.',
            en: 'Celeste looks after the software of a hospital’s supply warehouse. Its stock report takes 40 minutes. On Monday she asked Claude Code, Anthropic’s program that reads and edits a project’s code, to find out why. Claude read 12 files and found the cause: the report looks up the stock one product at a time.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El miércoles volvió a esa conversación y pidió la corrección. Claude escribió una sola consulta para todos los productos, que suma la columna `qty`. La columna ya no existía: esa mañana, un compañero la había separado en `qty_in` y `qty_out`. La consulta falló al primer intento.',
            en: 'On Wednesday she went back to that conversation and asked for the fix. Claude wrote a single query for all the products, which adds up the `qty` column. That column no longer existed: that morning, a colleague had split it into `qty_in` and `qty_out`. The query failed on the first try.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Una conversación guardada es una [[session|sesión]] (session). Tiene los mensajes, las llamadas a herramientas y sus resultados.[^sdk-sessions] Ahí están también los 12 archivos, porque cada lectura de Claude es el resultado de una herramienta. Al volver a la sesión, todo eso regresa como quedó el lunes.[^sdk-agent-loop] El archivo del disco cambió, y lo que hay en la conversación sigue igual.',
            en: 'A saved conversation is a [[session|session]] (sesión). It holds the messages, the tool calls and their results.[^sdk-sessions] The 12 files are in there too, because each file Claude reads is the result of a tool. When you return to the session, all of it comes back as it was on Monday.[^sdk-agent-loop] The file on disk changed, and what is in the conversation stayed the same.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Para seguir con un trabajo empezado, Celeste tiene tres caminos:',
            en: 'To go on with work she has already started, Celeste has three paths:',
          },
        },
        {
          kind: 'list',
          ordered: false,
          items: [
            {
              es: '[[resume|Retomar]] (resume): seguir en la misma sesión, con todo lo que Claude leyó y concluyó.[^cc-how-it-works]',
              en: '[[resume|Resume]] (retomar): go on in the same session, with everything Claude read and concluded.[^cc-how-it-works]',
            },
            {
              es: '[[fork|Bifurcar]] (fork): abrir otra sesión que empieza con una copia de la conversación. La original no cambia.[^sdk-sessions]',
              en: '[[fork|Fork]] (bifurcar): open another session that starts with a copy of the conversation. The original doesn’t change.[^sdk-sessions]',
            },
            {
              es: 'Empezar una sesión nueva con un [[structured-summary|resumen]] (summary): de la anterior, Claude solo sabe lo que usted escriba en él.',
              en: 'Start a new session with a [[structured-summary|summary]] (resumen): all Claude knows about the old one is what you write in it.',
            },
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'El laboratorio parte de esa sesión del lunes, que se llama `slow-report`, y plantea cinco situaciones. Resuelva cada una por separado: elija cómo seguir y compare lo que la sesión recuerda con lo que hay hoy en el disco (la franja gris). Cada hoja es un archivo, y una hoja con una cruz es una versión vieja que la sesión todavía cree vigente. En la del miércoles, retome primero sin avisar y después active «Decirle qué archivos cambiaron».',
            en: 'The lab starts from that Monday session, which is called `slow-report`, and sets out five situations. Solve each one on its own: choose how to go on, and compare what the session remembers with what is on disk today (the gray band). Each page is a file, and a page with a cross is an old version that the session still takes for current. In Wednesday’s, resume without a word first, and then turn on “Say which files changed”.',
          },
        },
        {
          kind: 'lab',
          lab: {
            id: 'session-tree',
            story: {
              es: 'Celeste usa Claude Code para arreglar un informe lento del almacén de un hospital.',
              en: 'Celeste is using Claude Code to fix a slow report at a hospital’s supply warehouse.',
            },
            session: 'slow-report',
            files: [
              'report.py',
              'stock.sql',
              'totals.py',
              'export.py',
              'orders.py',
              'products.py',
              'rooms.py',
              'suppliers.py',
              'expiry.py',
              'filters.py',
              'dates.py',
              'format.py',
            ],
            summary: {
              es: 'Resumen: el informe tardaba porque consultaba las existencias producto por producto. Compruebe si todavía lo hace.',
              en: 'Summary: the report was slow because it looked up the stock one product at a time. Check whether it still does.',
            },
            receives: { es: 'Lo que recibe Celeste', en: 'What Celeste gets' },
            cases: [
              {
                id: 'next-day',
                happened: {
                  es: 'Martes. Nadie tocó el código desde ayer. Celeste quiere que Claude corrija la consulta lenta que encontró.',
                  en: 'Tuesday. Nobody has touched the code since yesterday. Celeste wants Claude to fix the slow query it found.',
                },
                changed: [],
                ends: {
                  resume: {
                    gets: {
                      es: 'La consulta corregida, sin esperar otra lectura.',
                      en: 'The query fixed, with no second reading to wait for.',
                    },
                    why: {
                      es: 'Todo lo que Claude leyó ayer sigue siendo cierto, así que continúa donde quedó.',
                      en: 'Everything Claude read yesterday is still true, so it goes on where it stopped.',
                    },
                  },
                  fork: {
                    gets: {
                      es: 'La consulta corregida, y dos sesiones con historias distintas.',
                      en: 'The query fixed, and two sessions with different histories.',
                    },
                    why: {
                      es: 'El arreglo sale bien, pero hay un solo camino y nada que comparar. La sesión original no se entera del arreglo.',
                      en: 'The fix works, but there is only one path and nothing to compare. The original session never hears about the fix.',
                    },
                  },
                  fresh: {
                    gets: {
                      es: 'La consulta corregida, después de leer otra vez los 12 archivos.',
                      en: 'The query fixed, after reading the 12 files again.',
                    },
                    why: {
                      es: 'El arreglo sale bien, pero ningún archivo había cambiado. La sesión de ayer ya los tenía todos.',
                      en: 'The fix works, but no file had changed. Yesterday’s session already had them all.',
                    },
                  },
                },
              },
              {
                id: 'teammate',
                happened: {
                  es: 'Miércoles. Un compañero cambió stock.sql y export.py. Celeste quiere seguir con la misma corrección.',
                  en: 'Wednesday. A teammate changed stock.sql and export.py. Celeste wants to go on with the same fix.',
                },
                changed: ['stock.sql', 'export.py'],
                ends: {
                  resume: {
                    gets: {
                      es: 'Un cambio para una línea de stock.sql que su compañero ya borró.',
                      en: 'A change to a line of stock.sql that her teammate already deleted.',
                    },
                    why: {
                      es: 'Retomar es buena idea, pero Claude no sabe que dos archivos cambiaron. Dígale cuáles.',
                      en: 'Resuming is a good idea, but Claude doesn’t know that two files changed. Say which ones.',
                    },
                  },
                  told: {
                    gets: {
                      es: 'Una corrección que encaja con stock.sql como está hoy.',
                      en: 'A fix that fits stock.sql as it is today.',
                    },
                    why: {
                      es: 'Claude vuelve a leer solo los dos archivos que cambiaron. Los otros diez siguen siendo ciertos.',
                      en: 'Claude reads again only the two files that changed. The other ten are still true.',
                    },
                  },
                  fork: {
                    gets: {
                      es: 'Dos sesiones que recuerdan el stock.sql de ayer.',
                      en: 'Two sessions that remember yesterday’s stock.sql.',
                    },
                    why: {
                      es: 'La copia hereda lo que la sesión leyó, también los dos archivos que cambiaron. Además, Celeste sigue un solo camino.',
                      en: 'The fork inherits what the session read, the two changed files included. Besides, Celeste is following only one path.',
                    },
                  },
                  fresh: {
                    gets: {
                      es: 'La corrección, después de leer otra vez los 12 archivos.',
                      en: 'The fix, after reading the 12 files again.',
                    },
                    why: {
                      es: 'La corrección sale bien, pero diez de esos archivos seguían iguales. Bastaba con avisar de dos.',
                      en: 'The fix works, but ten of those files were still the same. Pointing out two was enough.',
                    },
                  },
                },
              },
              {
                id: 'two-fixes',
                happened: {
                  es: 'Jueves. Nada cambió. Hay dos arreglos posibles: A, un índice, o B, calcular los totales de noche. Celeste quiere comparar dos propuestas.',
                  en: 'Thursday. Nothing has changed. There are two possible fixes: A, an index, or B, totals worked out at night. Celeste wants to compare two proposals.',
                },
                changed: [],
                compares: true,
                ends: {
                  resume: {
                    gets: {
                      es: 'Una propuesta B que ya da por hecho el índice de la A.',
                      en: 'A proposal B that already takes the index from A for granted.',
                    },
                    why: {
                      es: 'Las dos propuestas salen de la misma conversación, y la primera influye en la segunda.',
                      en: 'Both proposals come out of the same conversation, and the first one colors the second.',
                    },
                  },
                  fork: {
                    gets: {
                      es: 'Dos propuestas independientes: una con el índice y otra con los totales.',
                      en: 'Two independent proposals: one with the index and one with the totals.',
                    },
                    why: {
                      es: 'Las dos parten del mismo análisis, y ninguna ve lo que se habla en la otra.',
                      en: 'Both start from the same analysis, and neither sees what is said in the other.',
                    },
                  },
                  fresh: {
                    gets: {
                      es: 'Dos propuestas independientes, después de leer 24 archivos en vez de ninguno.',
                      en: 'Two independent proposals, after reading 24 files instead of none.',
                    },
                    why: {
                      es: 'Las propuestas no se mezclan, pero cada sesión repite una lectura que ya estaba hecha y seguía siendo cierta.',
                      en: 'The proposals don’t mix, but each session repeats a reading that was already done and still true.',
                    },
                  },
                },
              },
              {
                id: 'after-fork',
                happened: {
                  es: 'Viernes. La copia probó la idea B y cambió report.py y totals.py. Celeste vuelve a la sesión original para seguir con la A.',
                  en: 'Friday. The fork tried idea B and changed report.py and totals.py. Celeste goes back to the original session to go on with A.',
                },
                changed: ['report.py', 'totals.py'],
                isForked: true,
                ends: {
                  resume: {
                    gets: {
                      es: 'Un índice pensado para el report.py de antes de la prueba.',
                      en: 'An index designed for report.py as it was before the test.',
                    },
                    why: {
                      es: 'Bifurcar copia la conversación, y los archivos del disco son los mismos para las dos sesiones. La original no sabe que la copia los cambió.',
                      en: 'A fork copies the conversation, and both sessions share the files on disk. The original doesn’t know that the fork changed them.',
                    },
                  },
                  told: {
                    gets: {
                      es: 'Un índice que encaja con report.py y totals.py como están hoy.',
                      en: 'An index that fits report.py and totals.py as they are today.',
                    },
                    why: {
                      es: 'Las dos sesiones comparten el disco, pero no la conversación. Con el aviso, la original vuelve a leer lo que la copia cambió.',
                      en: 'The two sessions share the disk but not the conversation. Once told, the original reads again what the fork changed.',
                    },
                  },
                  fork: {
                    gets: {
                      es: 'Una tercera sesión que tampoco sabe de los cambios.',
                      en: 'A third session that doesn’t know about the changes either.',
                    },
                    why: {
                      es: 'Las dos ideas ya tienen su sesión. Otra copia de la original hereda la lectura de antes de la prueba.',
                      en: 'Both ideas already have a session. Another fork of the original inherits what it read before the test.',
                    },
                  },
                  fresh: {
                    gets: {
                      es: 'El índice, después de leer otra vez los 12 archivos.',
                      en: 'The index, after reading the 12 files again.',
                    },
                    why: {
                      es: 'El índice sale bien, pero diez de esos archivos seguían iguales. Bastaba con avisar de dos.',
                      en: 'The index works, but ten of those files were still the same. Pointing out two was enough.',
                    },
                  },
                },
              },
              {
                id: 'rewrite',
                happened: {
                  es: 'Dos semanas después. El equipo reescribió el programa y cambió 10 de los 12 archivos. El informe sigue lento, y Celeste vuelve al problema.',
                  en: 'Two weeks later. The team rewrote the program and changed 10 of the 12 files. The report is still slow, and Celeste gets back to it.',
                },
                changed: [
                  'report.py',
                  'stock.sql',
                  'totals.py',
                  'export.py',
                  'orders.py',
                  'products.py',
                  'rooms.py',
                  'suppliers.py',
                  'expiry.py',
                  'filters.py',
                ],
                ends: {
                  resume: {
                    gets: {
                      es: 'Un arreglo para funciones que ya no existen.',
                      en: 'A fix for functions that no longer exist.',
                    },
                    why: {
                      es: 'Casi todo lo que recuerda la sesión es del programa anterior, y Claude responde con eso.',
                      en: 'Almost everything the session remembers is from the old program, and Claude answers from that.',
                    },
                  },
                  told: {
                    gets: {
                      es: 'Una respuesta que confunde el programa anterior con el de hoy.',
                      en: 'An answer that confuses the old program with today’s.',
                    },
                    why: {
                      es: 'Claude vuelve a leer diez archivos, y las diez versiones viejas siguen en la conversación. Queda muy poco que valga la pena conservar.',
                      en: 'Claude reads ten files again, and the ten old versions are still in the conversation. Very little is worth keeping.',
                    },
                  },
                  fork: {
                    gets: {
                      es: 'Dos sesiones que recuerdan un programa que ya no existe.',
                      en: 'Two sessions that remember a program that no longer exists.',
                    },
                    why: {
                      es: 'Bifurcar copia toda la historia, también lo que quedó desactualizado.',
                      en: 'A fork copies the whole history, what is out of date included.',
                    },
                  },
                  fresh: {
                    gets: {
                      es: 'Un arreglo para el programa de hoy, que parte de la causa ya encontrada.',
                      en: 'A fix for today’s program that builds on the cause already found.',
                    },
                    why: {
                      es: 'El resumen conserva lo que se aprendió. Los resultados viejos se quedan en la sesión anterior, y Claude lee el código actual.',
                      en: 'The summary keeps what was learned. The old results stay in the earlier session, and Claude reads the current code.',
                    },
                  },
                },
              },
            ],
            finding: {
              es: 'Retome si casi todo lo leído sigue siendo cierto, y diga qué cambió. Bifurque para comparar dos caminos desde el mismo análisis. Empiece otra sesión con un resumen si casi todo quedó desactualizado.',
              en: 'Resume when most of what was read is still true, and say what changed. Fork to compare two paths from the same analysis. Start a new session with a summary when most of it is out of date.',
            },
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Retomar sirvió mientras casi todo lo leído seguía siendo cierto, y el miércoles hizo falta nombrar dos archivos. El jueves, bifurcar dio dos propuestas independientes sin repetir la lectura. El viernes, la sesión original tampoco sabía nada de los cambios, aunque los había hecho su propia copia. Dos semanas después, con 10 de 12 archivos distintos, avisar ya no alcanzó, porque las versiones viejas seguían en la conversación.',
            en: 'Resuming worked while most of what had been read was still true, and on Wednesday it took naming two files. On Thursday, forking gave two independent proposals without repeating the reading. On Friday, the original session didn’t know about the changes either, although its own fork had made them. Two weeks later, with 10 of the 12 files changed, saying so was no longer enough, because the old versions were still in the conversation.',
          },
        },
      ],
    },
    {
      id: 'say-what-changed',
      title: {
        es: 'Vuelva por el nombre y diga qué cambió',
        en: 'Come back by name and say what changed',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'El lunes, Celeste empezó la sesión con un nombre, `slow-report`. Con él puede volver a esa conversación otro día. `claude --continue` habría abierto la más reciente de la carpeta, y el martes ella usó Claude ahí para otras dos cosas. Si una sesión empezó sin nombre, `/rename` se lo pone desde dentro.[^cc-sessions]',
            en: 'On Monday, Celeste started the session with a name, `slow-report`. With it she can return to that conversation another day. `claude --continue` would have opened the most recent one in the folder, and she had used Claude there for two other things on Tuesday. If a session started without a name, `/rename` gives it one from inside.[^cc-sessions]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El nombre la llevó a la conversación correcta, pero faltó un aviso. Esto es lo que debió escribir el miércoles. La línea 5 abre la sesión y empieza el mensaje. Las líneas 6 y 7 dicen lo que no está en la conversación: qué archivos cambiaron y cómo.',
            en: 'The name took her back to the right conversation, but one piece of news was missing. This is what she should have typed on Wednesday. Line 5 opens the session and starts the message. Lines 6 and 7 say what isn’t in the conversation: which files changed, and how.',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'La sesión con nombre, el lunes y el miércoles',
            en: 'The named session, on Monday and on Wednesday',
          },
          code: {
            es: `# El lunes, la sesión empieza con un nombre
claude -n slow-report

# El miércoles, vuelve a ella y avisa qué cambió
claude --resume slow-report "Desde el lunes cambiaron dos
archivos que usted leyó: stock.sql y export.py.
La columna qty ahora son dos, qty_in y qty_out.
Léalos otra vez, corrija lo que dependía de ellos
y conserve el resto de su análisis."`,
            en: `# On Monday, the session starts with a name
claude -n slow-report

# On Wednesday, she returns to it and says what changed
claude --resume slow-report "Since Monday, two files you read
have changed: stock.sql and export.py.
The qty column is now two, qty_in and qty_out.
Read them again, correct whatever depended on them
and keep the rest of your analysis."`,
          },
          highlight: [2, 5, 6, 7],
        },
        {
          kind: 'text',
          body: {
            es: 'Con ese mensaje, Claude relee dos archivos, corrige la parte del análisis que dependía de ellos y conserva lo que sabe de los otros diez. La guía llama a esto análisis dirigido (targeted re-analysis), y lo prefiere a explorar todo otra vez (full re-exploration).[^ccar-f-guide]',
            en: 'With that message, Claude rereads two files, corrects the part of the analysis that depended on them, and keeps what it knows about the other ten. The guide calls this targeted re-analysis (análisis dirigido), and prefers it to full re-exploration (explorar todo otra vez).[^ccar-f-guide]',
          },
        },
        {
          kind: 'callout',
          tone: 'careful',
          title: {
            es: '«El código cambió» no dice dónde mirar',
            en: '“The code changed” doesn’t say where to look',
          },
          body: {
            es: 'Con ese aviso, Claude tiene que buscar los cambios por su cuenta, releerlo todo o confiar en lo que ya tenía. Git le da a usted la lista de archivos que cambiaron. Compárela con los que Claude leyó y nombre los que estén en las dos.',
            en: 'With that warning, Claude has to hunt for the changes, reread everything or trust what it already had. Git gives you the list of files that changed. Compare it with the ones Claude read, and name those that are in both.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Con la sesión vuelve la conversación, y los archivos se quedan como están en el disco.[^sdk-sessions] Si alguien deshizo ayer un cambio de Claude, la conversación todavía lo da por hecho. Avísele también de eso.',
            en: 'The conversation comes back with the session, and the files stay as they are on disk.[^sdk-sessions] If somebody undid a change of Claude’s yesterday, the conversation still takes it as done. Tell Claude about that too.',
          },
        },
        {
          kind: 'callout',
          tone: 'exam',
          title: {
            es: 'En la terminal, un nombre. En el SDK, un ID',
            en: 'In the terminal, a name. In the SDK, an ID',
          },
          body: {
            es: 'La guía pide retomar con `--resume <session-name>`.[^ccar-f-guide] Ese comando de Claude Code acepta el nombre de la sesión o su ID.[^cc-cli-reference] El Agent SDK, la biblioteca de Anthropic para crear agentes, tiene una opción `resume` que recibe el ID.[^sdk-sessions]',
            en: 'The guide asks you to resume with `--resume <session-name>`.[^ccar-f-guide] That Claude Code command takes the session’s name or its ID.[^cc-cli-reference] The Agent SDK, Anthropic’s library for building agents, has a `resume` option that takes the ID.[^sdk-sessions]',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-fixed-twice',
            type: 'single',
            objective: 'tell-what-changed',
            prompt: {
              es: 'El jueves, Claude leyó 22 archivos del programa que mueve el proyector de un planetario y encontró un error en `projector.py`. El viernes, una compañera lo corrigió. El lunes, el programador retoma la sesión, y Claude propone corregir el mismo error. ¿Qué explica lo que pasó?',
              en: 'On Thursday, Claude read 22 files of the program that moves a planetarium’s projector, and found a bug in `projector.py`. On Friday, a colleague fixed it. On Monday, the developer resumes the session, and Claude suggests fixing the same bug. What explains this?',
            },
            options: [
              {
                id: 'old-reading',
                text: {
                  es: 'La sesión trae el archivo como estaba el jueves, y nadie le dijo a Claude que cambió.',
                  en: 'The session brings the file as it was on Thursday, and nobody told Claude it changed.',
                },
                correct: true,
                why: {
                  es: 'Al retomar, cada archivo vuelve como Claude lo leyó.[^sdk-agent-loop] En la conversación, `projector.py` tiene el error hasta que Claude lo lea otra vez. Bastaba con nombrarlo en el primer mensaje.',
                  en: 'Resuming brings back each file as Claude read it.[^sdk-agent-loop] In the conversation, `projector.py` has the bug until Claude reads it again. Naming it in the first message would have been enough.',
                },
              },
              {
                id: 'lost-reading',
                text: {
                  es: 'La sesión perdió lo que Claude había leído, y ahora responde con errores comunes.',
                  en: 'The session lost what Claude had read, and now it answers with common bugs.',
                },
                correct: false,
                why: {
                  es: 'Claude señala el mismo error en el mismo archivo, así que lo que leyó el jueves sigue ahí. Le falta saber que el archivo cambió después.',
                  en: 'Claude points to the same bug in the same file, so what it read on Thursday is still there. What it’s missing is that the file changed afterward.',
                },
              },
              {
                id: 'another-session',
                text: {
                  es: 'El comando abrió otra sesión, y en ella Claude no había leído todavía el archivo.',
                  en: 'The command opened another session, where Claude hadn’t read the file yet.',
                },
                correct: false,
                why: {
                  es: 'En una sesión donde no hubiera leído el archivo, Claude no conocería el error. Lo describe porque lo encontró el jueves, en esta misma conversación.',
                  en: 'In a session where it hadn’t read the file, Claude wouldn’t know about the bug. It describes it because it found it on Thursday, in this same conversation.',
                },
              },
              {
                id: 'too-many-files',
                text: {
                  es: 'Los 22 archivos llenan el contexto, y Claude confunde el corregido con el anterior.',
                  en: 'The 22 files fill the context, and Claude mixes up the fixed one with the old one.',
                },
                correct: false,
                why: {
                  es: 'Claude todavía no ha leído el archivo corregido, de modo que no tiene dos versiones que confundir. Con un solo archivo en la conversación pasaría lo mismo.',
                  en: 'Claude hasn’t read the fixed file yet, so it doesn’t have two versions to mix up. The same would happen with a single file in the conversation.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'two-paths-one-analysis',
      title: {
        es: 'Bifurque para comparar dos caminos desde el mismo análisis',
        en: 'Fork to compare two paths from the same analysis',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Con el análisis corregido, Celeste duda entre dos arreglos: agregar un índice a la base de datos o calcular los totales cada noche. Si pide los dos en la misma conversación, Claude escribe el segundo con el primero a la vista, y las ideas se mezclan. Si abre dos sesiones nuevas, paga dos veces por leer los 12 archivos, y cada una puede entender el problema de otra manera.',
            en: 'With the analysis corrected, Celeste can’t decide between two fixes: adding an index to the database, or working out the totals every night. If she asks for both in the same conversation, Claude writes the second with the first in view, and the ideas mix. If she opens two new sessions, she pays twice to have the 12 files read, and each one may understand the problem differently.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Al bifurcar, cada rama (branch) empieza con una copia del análisis y sigue por su cuenta. Ninguna ve lo que se escribe en la otra, y la sesión original queda como estaba.[^sdk-sessions] La guía lo propone para explorar caminos en paralelo (parallel exploration branches) desde un mismo análisis: por ejemplo, dos estrategias de pruebas (testing strategies) o dos maneras de reorganizar el código (refactoring).[^ccar-f-guide]',
            en: 'With a fork, each branch (rama) starts with a copy of the analysis and goes its own way. Neither sees what gets written in the other, and the original session stays as it was.[^sdk-sessions] The guide suggests it for parallel exploration branches (explorar caminos en paralelo) from one shared analysis: for example, two testing strategies or two ways of refactoring the code.[^ccar-f-guide]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Así se hace desde un programa, con el Agent SDK. `ANALYSIS_ID` es el ID de la sesión del análisis. En la línea 3, `resume` dice que la rama sale de ella. En la 4, `fork_session` pide una copia en lugar de seguir en la misma. Las líneas 13 y 14 abren las dos ramas.',
            en: 'This is how a program does it, with the Agent SDK. `ANALYSIS_ID` is the ID of the analysis session. On line 3, `resume` says the branch comes from it. On line 4, `fork_session` asks for a copy instead of going on in the same one. Lines 13 and 14 open the two branches.',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'Dos ramas de un análisis, en Python y sin las importaciones',
            en: 'Two branches of one analysis, in Python, without the imports',
          },
          code: {
            es: `async def explore(prompt):
    options = ClaudeAgentOptions(
        resume=ANALYSIS_ID,
        fork_session=True,
    )
    branch_id = None
    async for message in query(prompt=prompt, options=options):
        if isinstance(message, ResultMessage):
            branch_id = message.session_id
    return branch_id  # para retomar después esta rama

async def main():
    index = await explore("Proponga un arreglo con un índice.")
    nightly = await explore("Proponga calcular los totales de noche.")`,
            en: `async def explore(prompt):
    options = ClaudeAgentOptions(
        resume=ANALYSIS_ID,
        fork_session=True,
    )
    branch_id = None
    async for message in query(prompt=prompt, options=options):
        if isinstance(message, ResultMessage):
            branch_id = message.session_id
    return branch_id  # to resume this branch later

async def main():
    index = await explore("Propose a fix that uses an index.")
    nightly = await explore("Propose working out totals at night.")`,
          },
          highlight: [3, 4, 13, 14],
        },
        {
          kind: 'text',
          body: {
            es: 'Bifurque cuando termine el análisis, antes de pedir la primera propuesta. La copia trae todo lo que ya se dijo. Si ahí hay una propuesta escrita, la otra rama también la recibe.',
            en: 'Fork when the analysis ends, before you ask for the first proposal. The copy brings everything that has been said so far. If there is already a proposal in it, the other branch gets it too.',
          },
        },
        {
          kind: 'callout',
          tone: 'careful',
          title: {
            es: 'Se copia la conversación, y los archivos son los mismos',
            en: 'The conversation is copied, and the files are the same ones',
          },
          body: {
            es: 'Si las dos ramas editan código en una carpeta, cada una encuentra ahí los cambios de la otra.[^sdk-sessions] Antes de que editen, dele a cada una su carpeta, por ejemplo con un worktree de Git, que es otra copia de trabajo del mismo repositorio.[^cc-common-workflows]',
            en: 'If both branches edit code in one folder, each finds the other’s changes there.[^sdk-sessions] Before they edit, give each its own folder, for example with a Git worktree, which is another working copy of the same repository.[^cc-common-workflows]',
          },
        },
        {
          kind: 'callout',
          tone: 'exam',
          title: {
            es: 'El examen escribe `fork_session`',
            en: 'The exam writes `fork_session`',
          },
          body: {
            es: 'Así se llama en la guía y en Python.[^ccar-f-guide][^sdk-sessions] En TypeScript es `forkSession`. En la terminal, agregue `--fork-session` a `--resume`, o escriba `/branch` dentro de la sesión.[^cc-sessions] Con cualquiera de esos nombres se abre una sesión nueva que empieza con una copia del historial.',
            en: 'That is its name in the guide and in Python.[^ccar-f-guide][^sdk-sessions] In TypeScript it is `forkSession`. In the terminal, add `--fork-session` to `--resume`, or type `/branch` inside the session.[^cc-sessions] Under any of those names, it opens a new session that starts with a copy of the history.',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-edits-from-nowhere',
            type: 'single',
            objective: 'fork-to-compare',
            prompt: {
              es: 'Una programadora bifurca dos veces un análisis para probar dos diseños del programa que riega un vivero de árboles. Cada rama tiene su propio ID y edita código en la misma carpeta. Al rato, la segunda encuentra en `valves.py` cambios que ella no hizo. ¿Por qué?',
              en: 'A developer forks an analysis twice to try two designs for the program that waters a tree farm. Each branch has its own ID and edits code in the same folder. After a while, the second finds changes in `valves.py` that it didn’t make. Why?',
            },
            options: [
              {
                id: 'same-disk',
                text: {
                  es: 'La bifurcación separa las conversaciones, y las dos ramas editan los mismos archivos.',
                  en: 'The fork separates the conversations, and both branches edit the same files.',
                },
                correct: true,
                why: {
                  es: 'Lo que se copia es el historial. Los cambios de una rama quedan en el disco, y los ve cualquier sesión que trabaje en esa carpeta.[^sdk-sessions] Con una carpeta para cada rama, los cambios no se mezclan.',
                  en: 'What gets copied is the history. One branch’s changes stay on disk, and any session working in that folder sees them.[^sdk-sessions] With one folder per branch, the changes don’t mix.',
                },
              },
              {
                id: 'later-copy',
                text: {
                  es: 'La segunda rama se abrió después, y su copia trae los mensajes de la primera.',
                  en: 'The second branch was opened later, and its copy brings the first one’s messages.',
                },
                correct: false,
                why: {
                  es: 'Las dos copias salen de la sesión del análisis, que no recibe los mensajes de ninguna rama. Los cambios de `valves.py` llegaron por el disco.',
                  en: 'Both copies come from the analysis session, which gets no messages from either branch. The changes in `valves.py` arrived through the disk.',
                },
              },
              {
                id: 'through-the-original',
                text: {
                  es: 'La sesión original recibe los cambios de cada rama y los pasa a la otra.',
                  en: 'The original session receives each branch’s changes and passes them to the other.',
                },
                correct: false,
                why: {
                  es: 'La original queda como estaba cuando se hizo la copia.[^sdk-sessions] Cada rama es una sesión independiente y no le envía nada.',
                  en: 'The original stays as it was when the copy was made.[^sdk-sessions] Each branch is an independent session and sends nothing back to it.',
                },
              },
              {
                id: 'one-conversation',
                text: {
                  es: 'No hubo bifurcación, y las dos ramas escriben en una sola conversación.',
                  en: 'There was no fork, and both branches are writing to a single conversation.',
                },
                correct: false,
                why: {
                  es: 'Cada rama tiene su propio ID, señal de que son dos conversaciones. Sin la bifurcación compartirían uno solo.',
                  en: 'Each branch has its own ID, which means there are two conversations. Without a fork, they would share a single one.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'start-again-with-a-summary',
      title: {
        es: 'Si casi todo cambió, empiece otra sesión con un resumen',
        en: 'If almost everything changed, start another session with a summary',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Celeste eligió los totales de cada noche. Antes de que Claude terminara de programarlos, el almacén compró lectores de códigos de barras, y el equipo reescribió el programa. Dos semanas después habían cambiado 10 de los 12 archivos que Claude había leído, y el informe seguía lento.',
            en: 'Celeste chose the nightly totals. Before Claude finished programming them, the warehouse bought barcode scanners, and the team rewrote the program. Two weeks later, 10 of the 12 files Claude had read were different, and the report was still slow.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Si retoma `slow-report`, vuelven 10 archivos como eran antes: son [[stale-result|resultados desactualizados]] (stale tool results). Aunque Claude lea todo otra vez, las versiones viejas siguen en la conversación junto a las nuevas, y puede apoyarse en una vieja sin notarlo. Bifurcar tampoco las quita, porque la copia las trae.',
            en: 'If she resumes `slow-report`, 10 files come back the way they used to be: they are [[stale-result|stale tool results]] (resultados desactualizados). Even if Claude reads everything again, the old versions are still in the conversation next to the new ones, and it can rely on an old one without noticing. Forking doesn’t remove them either, because the copy brings them along.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'En ese caso, la guía considera más fiable una sesión nueva con un resumen estructurado (structured summary).[^ccar-f-guide] Este es el de Celeste. Las líneas 6 a 8 llevan lo que sigue siendo cierto, con una decisión y su motivo. Las líneas 11 y 12 dicen qué hay que leer. La causa que Claude encontró va en las líneas 14 y 15 como algo por comprobar, porque salió de un código que ya cambió.',
            en: 'In that case, the guide considers a new session with a structured summary (resumen estructurado) more reliable.[^ccar-f-guide] This is Celeste’s. Lines 6 to 8 carry what is still true, with a decision and its reason. Lines 11 and 12 say what has to be read. The cause Claude found goes on lines 14 and 15 as something to check, because it came from code that has since changed.',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'El primer mensaje de la sesión nueva',
            en: 'The first message of the new session',
          },
          code: {
            es: `Informe de existencias del almacén

Objetivo: que tarde menos de dos minutos. Hoy tarda 40.

Sigue siendo cierto:
- Farmacia necesita el informe impreso a las 7:00.
- Le bastan las existencias de la medianoche anterior.
- Por eso elegimos calcular los totales de noche, sin un índice.

Cambió, y hay que leerlo:
- Todos los archivos, menos dates.py y format.py.
- La carpeta scanner/, que es nueva.

Antes, el informe consultaba las existencias producto por producto.
Compruebe primero si todavía lo hace.`,
            en: `Stock report for the warehouse

Goal: have it take less than two minutes. Today it takes 40.

Still true:
- The pharmacy needs the report printed by 7:00 a.m.
- Stock levels from midnight are good enough for them.
- That is why we chose nightly totals over an index.

Changed, and has to be read:
- Every file except dates.py and format.py.
- The scanner/ folder, which is new.

The report used to look up the stock one product at a time.
Check first whether it still does.`,
          },
          highlight: [6, 7, 8, 11, 12, 14, 15],
        },
        {
          kind: 'text',
          body: {
            es: 'Deje fuera el código que Claude leyó en la sesión anterior. Si lo copia, los datos viejos entran también en la sesión nueva. Una conclusión que salió de ese código puede ir, si dice que hay que comprobarla.',
            en: 'Leave out the code Claude read in the old session. If you copy it, the old data gets into the new session too. A conclusion that came from that code can go in, if you say that it has to be checked.',
          },
        },
        {
          kind: 'callout',
          tone: 'idea',
          title: {
            es: 'Cuente los archivos que cambiaron, no los días',
            en: 'Count the files that changed, not the days',
          },
          body: {
            es: 'Lo que decide es cuánto de lo que Claude leyó sigue siendo cierto. La guía no da un número: retome cuando la mayor parte todavía vale (mostly valid).[^ccar-f-guide] Una sesión de hace tres semanas sirve si esos archivos siguen igual. Una de ayer sirve poco si anoche se reescribieron casi todos.',
            en: 'What decides is how much of what Claude read is still true. The guide gives no number: resume when what came before is mostly valid.[^ccar-f-guide] A session from three weeks ago is good if those files are the same. One from yesterday is of little use if almost all of them were rewritten last night.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La regla vale para cualquier herramienta, aunque no lea archivos.[^ccar-f-guide] Si el lunes Claude consultó el saldo de 200 cuentas y hoy casi todos son otros, esos resultados también están desactualizados. Lo que acordó con usted sobre las cuentas puede seguir vigente, y eso va en el resumen.',
            en: 'The rule holds for any tool, even one that doesn’t read files.[^ccar-f-guide] If Claude looked up the balance of 200 accounts on Monday and almost all of them are different today, those results are stale too. What it agreed with you about the accounts may still apply, and that goes into the summary.',
          },
        },
      ],
    },
    {
      id: 'symptom-and-remedy',
      title: {
        es: 'Cada error deja una señal distinta',
        en: 'Each mistake leaves a different sign',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Cuando algo sale mal con una sesión, busque la causa antes de elegir el remedio. Dos señales parecidas pueden pedir caminos distintos, como las dos primeras de la tabla.',
            en: 'When something goes wrong with a session, look for the cause before you choose the remedy. Two similar signs can call for different paths, like the first two in the table.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'De la señal al remedio',
            en: 'From the sign to the remedy',
          },
          columns: [
            { es: 'Lo que ve', en: 'What you see' },
            { es: 'La causa', en: 'The cause' },
            { es: 'Qué conviene', en: 'What to do' },
          ],
          rows: [
            [
              {
                es: 'Claude usa una función que ya no existe',
                en: 'Claude uses a function that no longer exists',
              },
              {
                es: 'Cambiaron unos pocos archivos de los que leyó',
                en: 'A few of the files it read have changed',
              },
              {
                es: 'Retomar y decirle cuáles',
                en: 'Resume and tell it which ones',
              },
            ],
            [
              {
                es: 'Claude mezcla funciones viejas y nuevas, aunque ya releyó el código',
                en: 'Claude mixes old and new functions, even after rereading the code',
              },
              {
                es: 'Cambió casi todo lo que había leído, y las dos versiones están en la conversación',
                en: 'Almost everything it had read changed, and both versions are in the conversation',
              },
              {
                es: 'Una sesión nueva con un resumen de lo que sigue siendo cierto',
                en: 'A new session with a summary of what is still true',
              },
            ],
            [
              {
                es: 'La segunda propuesta repite ideas de la primera',
                en: 'The second proposal repeats ideas from the first',
              },
              {
                es: 'Claude la escribió con la primera a la vista',
                en: 'Claude wrote it with the first one in view',
              },
              {
                es: 'Bifurcar al final del análisis, una rama por propuesta',
                en: 'Fork at the end of the analysis, one branch per proposal',
              },
            ],
            [
              {
                es: 'Cada mañana, Claude vuelve a leer los mismos archivos',
                en: 'Every morning, Claude reads the same files again',
              },
              {
                es: 'Se abre una sesión nueva cada día',
                en: 'A new session is opened each day',
              },
              {
                es: 'Ponerle nombre a la sesión y volver con `--resume`',
                en: 'Name the session and return with `--resume`',
              },
            ],
            [
              {
                es: 'Al volver a una sesión faltan mensajes',
                en: 'Messages are missing when you return to a session',
              },
              {
                es: 'Dos terminales la retomaron a la vez y escribieron en la misma conversación[^cc-sessions]',
                en: 'Two terminals resumed it at once and wrote to the same conversation[^cc-sessions]',
              },
              {
                es: 'Agregar `--fork-session` en cada terminal',
                en: 'Add `--fork-session` in each terminal',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Celeste usó los tres caminos con el mismo informe. Retomó el análisis cuando habían cambiado dos archivos, lo bifurcó para comparar dos arreglos y empezó otra sesión cuando el programa ya era otro. En la sesión nueva, el informe bajó de 40 minutos a uno.',
            en: 'Celeste used all three paths on the same report. She resumed the analysis when two files had changed, forked it to compare two fixes, and started another session once the program had been rewritten. In the new session, the report went from 40 minutes to one.',
          },
        },
      ],
    },
  ],
  takeaways: [
    {
      es: 'Retomar devuelve la conversación con todo lo que Claude leyó, tal como lo leyó. Los archivos quedan como están en el disco.',
      en: 'Resuming brings back the conversation with everything Claude read, the way it read it. The files stay as they are on disk.',
    },
    {
      es: '`claude --resume` con un nombre abre esa sesión. `claude --continue` abre la más reciente de la carpeta.',
      en: '`claude --resume` with a name opens that session. `claude --continue` opens the most recent one in the folder.',
    },
    {
      es: 'Si cambiaron unos pocos archivos de los que Claude leyó, retome la sesión y nómbrelos, para que relea esos y conserve lo demás.',
      en: 'If a few of the files Claude read have changed, resume the session and name them, so that it rereads those and keeps the rest.',
    },
    {
      es: '`fork_session` abre una sesión nueva con una copia del historial. Bifurque al final del análisis para comparar dos caminos que parten de lo mismo.',
      en: '`fork_session` opens a new session with a copy of the history. Fork at the end of the analysis to compare two paths with the same starting point.',
    },
    {
      es: 'La bifurcación copia la conversación. Dos ramas que editan en una carpeta trabajan sobre los mismos archivos.',
      en: 'A fork copies the conversation. Two branches that edit in one folder are working on the same files.',
    },
    {
      es: 'Si cambió casi todo lo que Claude leyó, empiece otra sesión con un resumen de lo que sigue siendo cierto. Los resultados desactualizados se quedan en la anterior.',
      en: 'If almost everything Claude read has changed, start another session with a summary of what is still true. The stale results stay in the old one.',
    },
  ],
  terms: [
    {
      id: 'session',
      term: { es: 'sesión', en: 'session' },
      definition: {
        es: 'Conversación guardada con Claude: los mensajes, las llamadas a herramientas, sus resultados y las respuestas. No incluye los archivos del disco.',
        en: 'A saved conversation with Claude: the messages, the tool calls, their results and the responses. It doesn’t include the files on disk.',
      },
    },
    {
      id: 'resume',
      term: { es: 'retomar', en: 'resume' },
      definition: {
        es: 'Volver a una sesión anterior y seguir en ella. Lo que Claude leyó regresa como estaba entonces, y los mensajes nuevos se agregan al final.',
        en: 'To return to an earlier session and go on in it. What Claude read comes back as it was then, and new messages are added at the end.',
      },
    },
    {
      id: 'fork',
      term: { es: 'bifurcar, bifurcación', en: 'fork' },
      definition: {
        es: 'Abrir una sesión nueva que empieza con una copia del historial de otra. La original no cambia. La guía llama ramas (branches) a las sesiones que salen así.',
        en: 'To open a new session that starts with a copy of another one’s history. The original doesn’t change. The guide calls the sessions that come out of it branches (ramas).',
      },
    },
    {
      id: 'stale-result',
      term: {
        es: 'resultado desactualizado',
        en: 'stale tool result',
      },
      definition: {
        es: 'Resultado de una herramienta que ya no es cierto, como lo que Claude leyó en un archivo que cambió después. Sigue en la conversación y vuelve al retomarla.',
        en: 'A tool’s result that is no longer true, such as what Claude read in a file that changed later. It is still in the conversation and comes back when you resume it.',
      },
    },
    {
      id: 'structured-summary',
      term: { es: 'resumen estructurado', en: 'structured summary' },
      definition: {
        es: 'Primer mensaje de una sesión nueva que lleva, en partes separadas, el objetivo, lo que sigue siendo cierto, las decisiones y lo que hay que leer otra vez.',
        en: 'The first message of a new session, with separate parts for the goal, what is still true, the decisions, and what has to be read again.',
      },
    },
    {
      id: 'targeted-re-analysis',
      term: { es: 'análisis dirigido', en: 'targeted re-analysis' },
      definition: {
        es: 'Revisar los archivos que cambiaron y lo que dependía de ellos, sin explorar otra vez todo el código.',
        en: 'Going over the files that changed and whatever depended on them, without exploring all the code again.',
      },
    },
  ],
  practice: [
    {
      id: 'practice-same-files-every-day',
      type: 'single',
      objective: 'resume-by-name',
      prompt: {
        es: 'El programador de una fábrica de quesos investiga un fallo en sus etiquetas. Cada mañana abre una sesión nueva de Claude Code, pega la última respuesta del día anterior y espera veinte minutos mientras Claude lee los mismos 30 archivos. El código no ha cambiado. ¿Qué conviene cambiar primero?',
        en: 'The developer at a cheese factory is investigating a fault in its labels. Every morning he opens a new Claude Code session, pastes the last answer from the day before and waits twenty minutes while Claude reads the same 30 files. The code hasn’t changed. What should he change first?',
      },
      hint: {
        es: 'Piense dónde quedó guardado lo que Claude leyó ayer.',
        en: 'Think about where yesterday’s reading was saved.',
      },
      options: [
        {
          id: 'name-and-resume',
          text: {
            es: 'Ponerle un nombre a la sesión y volver a ella cada mañana con `claude --resume`',
            en: 'Give the session a name and return to it every morning with `claude --resume`',
          },
          correct: true,
          why: {
            es: 'Lo que Claude leyó ya está en la sesión de ayer, y al retomarla vuelve con los mensajes.[^cc-sessions] Como el código no cambió, todo sigue siendo cierto y no hay nada que releer.',
            en: 'What Claude read is already in yesterday’s session, and it comes back with the messages when he resumes it.[^cc-sessions] Since the code hasn’t changed, all of it is still true and there is nothing to reread.',
          },
        },
        {
          id: 'paste-everything',
          text: {
            es: 'Pegar cada mañana la conversación completa, en lugar de la última respuesta',
            en: 'Paste the whole conversation every morning, instead of the last answer',
          },
          correct: false,
          why: {
            es: 'Claude tendría el texto en un solo mensaje, que crece cada día y que alguien arma a mano. La sesión guardada ya es esa conversación, con cada resultado en su lugar.',
            en: 'Claude would get the text in a single message that grows every day and that somebody has to put together by hand. The saved session is already that conversation, with each result in its place.',
          },
        },
        {
          id: 'files-in-claude-md',
          text: {
            es: 'Copiar los 30 archivos en el `CLAUDE.md` del proyecto, que se carga al empezar',
            en: 'Copy the 30 files into the project’s `CLAUDE.md`, which loads at the start',
          },
          correct: false,
          why: {
            es: 'Los 30 archivos se cargarían en todas las sesiones del equipo, también en las que tratan de otra cosa. La copia quedaría vieja con el primer cambio. `CLAUDE.md` sirve para instrucciones que todos necesitan.',
            en: 'The 30 files would load in every session the team opens, including the ones about something else. The copy would go out of date with the first change. `CLAUDE.md` is for instructions that everyone needs.',
          },
        },
        {
          id: 'faster-model',
          text: {
            es: 'Pasar a un modelo más rápido, para que leer los 30 archivos tome menos tiempo',
            en: 'Switch to a faster model, so that reading the 30 files takes less time',
          },
          correct: false,
          why: {
            es: 'La espera sería más corta y se repetiría cada mañana. Claude también volvería a sacar sus conclusiones desde cero, y podrían no coincidir con las de ayer.',
            en: 'The wait would be shorter, and it would still happen every morning. Claude would also draw its conclusions from scratch again, and they might not match yesterday’s.',
          },
        },
      ],
    },
    {
      id: 'practice-first-message',
      type: 'single',
      objective: 'tell-what-changed',
      prompt: {
        es: 'El viernes, Claude leyó 45 archivos del programa de una cadena de cines y explicó por qué algunos descuentos se aplican dos veces. Durante el fin de semana cambiaron tres de esos archivos. El lunes, la programadora retoma la sesión para pedir la corrección. ¿Qué primer mensaje le conviene escribir?',
        en: 'On Friday, Claude read 45 files of a cinema chain’s program and explained why some discounts are applied twice. Over the weekend, three of those files changed. On Monday, the developer resumes the session to ask for the fix. Which first message should she write?',
      },
      hint: {
        es: 'Claude necesita saber dónde mirar y qué puede dejar como está.',
        en: 'Claude needs to know where to look and what it can leave as it is.',
      },
      options: [
        {
          id: 'names-the-three',
          text: {
            es: '«Cambiaron `prices.py`, `coupons.py` y `checkout.py`. Léalos otra vez y revise lo que dependía de ellos».',
            en: '“`prices.py`, `coupons.py` and `checkout.py` have changed. Read them again and check what depended on them.”',
          },
          correct: true,
          why: {
            es: 'El mensaje dice qué cambió y qué hay que revisar. Claude relee tres archivos y conserva lo que sabe de los otros 42, que es el análisis dirigido (targeted re-analysis) de la guía.[^ccar-f-guide]',
            en: 'The message says what changed and what to check. Claude rereads three files and keeps what it knows about the other 42, which is what the guide calls targeted re-analysis.[^ccar-f-guide]',
          },
        },
        {
          id: 'vague-warning',
          text: {
            es: '«El código cambió durante el fin de semana. Téngalo en cuenta al escribir la corrección de los descuentos».',
            en: '“The code changed over the weekend. Keep that in mind when you write the fix for the discounts.”',
          },
          correct: false,
          why: {
            es: 'El aviso no dice dónde mirar. Claude tendría que buscar los cambios por su cuenta o releer los 45 archivos, y también puede escribir la corrección con una versión vieja sin darse cuenta.',
            en: 'The warning doesn’t say where to look. Claude would have to hunt for the changes or reread all 45 files, and it could also write the fix from an old version without noticing.',
          },
        },
        {
          id: 'check-your-analysis',
          text: {
            es: '«Revise con calma su análisis del viernes y dígame si todavía está de acuerdo con cada conclusión».',
            en: '“Go over your analysis from Friday carefully and tell me whether you still agree with each conclusion.”',
          },
          correct: false,
          why: {
            es: 'Claude compararía su análisis con lo que leyó el viernes, y los dos coinciden. El mensaje no menciona que algo cambió, así que la revisión puede confirmar lo que ya no es cierto.',
            en: 'Claude would compare its analysis with what it read on Friday, and the two agree. The message doesn’t mention that anything changed, so the review can confirm what is no longer true.',
          },
        },
        {
          id: 'forget-and-reread',
          text: {
            es: '«Olvide lo que leyó el viernes. Lea otra vez los 45 archivos y explique de nuevo el problema de los descuentos».',
            en: '“Forget what you read on Friday. Read all 45 files again and explain the problem with the discounts once more.”',
          },
          correct: false,
          why: {
            es: 'Claude llegaría a un análisis al día después de releer 42 archivos que seguían iguales. Además, la instrucción no borra nada: lo del viernes sigue en la conversación.',
            en: 'Claude would reach an up-to-date analysis after rereading 42 files that were the same. The instruction doesn’t delete anything either: what it read on Friday is still in the conversation.',
          },
        },
      ],
    },
    {
      id: 'practice-two-diagnoses',
      type: 'single',
      objective: 'fork-to-compare',
      prompt: {
        es: 'Un equipo quiere que sus drones gasten menos batería y compara dos planes: consultar menos el GPS o apagar la cámara a ratos. Pidió cada plan a una sesión nueva, y cada sesión leyó el código por su cuenta. En un plan, el GPS gasta la mitad de la batería. En el otro, una décima parte. No hay forma de compararlos, y el equipo quiere dos planes pensados por separado, sin que uno copie del otro. ¿Qué conviene hacer?',
        en: 'A team wants its drones to use less battery, and is comparing two plans: checking the GPS less often, or turning the camera off for stretches. It asked a new session for each plan, and each session read the code on its own. In one plan, the GPS uses half the battery. In the other, a tenth. There is no way to compare them, and the team wants two plans worked out separately, without one copying from the other. What should the team do?',
      },
      hint: {
        es: 'Los dos planes tienen que partir de las mismas cifras.',
        en: 'Both plans have to start from the same figures.',
      },
      options: [
        {
          id: 'analyze-then-fork',
          text: {
            es: 'Hacer un solo análisis del consumo y bifurcar esa sesión, con una rama para cada plan',
            en: 'Do one analysis of battery use and fork that session, with a branch for each plan',
          },
          correct: true,
          why: {
            es: 'Las dos ramas empiezan con los mismos archivos ya leídos y las mismas cifras.[^sdk-sessions] Las diferencias que queden vendrán de cada plan, y el código se lee una sola vez.',
            en: 'Both branches start with the same files already read and the same figures.[^sdk-sessions] Any difference left comes from each plan, and the code is read only once.',
          },
        },
        {
          id: 'same-reading-list',
          text: {
            es: 'Repetir las dos sesiones nuevas y darles la misma lista de archivos que deben leer',
            en: 'Run the two new sessions again and give them the same list of files to read',
          },
          correct: false,
          why: {
            es: 'Leerían lo mismo dos veces, y cada sesión sacaría su propia conclusión de esa lectura. Las cifras todavía podrían salir distintas, que es el problema que el equipo tiene hoy.',
            en: 'They would read the same thing twice, and each session would draw its own conclusion from it. The figures could still come out different, which is the problem the team has today.',
          },
        },
        {
          id: 'one-after-the-other',
          text: {
            es: 'Pedir los dos planes en una misma sesión, el de la cámara después del plan del GPS',
            en: 'Ask for both plans in one session, the camera plan after the one for the GPS',
          },
          correct: false,
          why: {
            es: 'Las cifras serían las mismas, pero Claude escribiría el segundo plan con el primero a la vista. Puede copiar sus decisiones, y el equipo ya no compararía dos ideas independientes.',
            en: 'The figures would be the same, but Claude would write the second plan with the first in view. It can copy decisions from it, and the team would no longer be comparing two independent ideas.',
          },
        },
        {
          id: 'hand-over-the-plan',
          text: {
            es: 'Darle el plan del GPS a la sesión de la cámara y pedirle que use las mismas cifras',
            en: 'Give the GPS plan to the camera session and ask it to use the same figures',
          },
          correct: false,
          why: {
            es: 'Con las cifras llegarían también las decisiones del otro plan. Y nadie sabe cuál de los dos diagnósticos es correcto: la segunda sesión heredaría el primero sin comprobarlo.',
            en: 'The other plan’s decisions would come along with its figures. And nobody knows which of the two diagnoses is right: the second session would inherit the first one without checking it.',
          },
        },
      ],
    },
    {
      id: 'practice-what-the-summary-carries',
      type: 'single',
      objective: 'resume-or-start-again',
      prompt: {
        es: 'Una fábrica de azulejos reescribió el programa que controla sus hornos. Cambiaron 52 de los 60 archivos que Claude había leído, y el equipo va a empezar una sesión nueva con un resumen. ¿Qué debe llevar ese resumen?',
        en: 'A tile factory rewrote the program that controls its kilns. Of the 60 files Claude had read, 52 changed, and the team is about to start a new session with a summary. What should that summary carry?',
      },
      hint: {
        es: 'Busque lo que sigue siendo cierto aunque el código sea otro.',
        en: 'Look for what is still true even though the code is different.',
      },
      options: [
        {
          id: 'goal-decisions-rereads',
          text: {
            es: 'El objetivo, las decisiones y sus motivos, lo que sigue vigente y qué hay que leer otra vez',
            en: 'The goal, the decisions and their reasons, what still applies and what to read again',
          },
          correct: true,
          why: {
            es: 'Así pasa a la sesión nueva lo que todavía vale y queda señalado lo que hay que comprobar. Claude lee el código actual con un punto de partida correcto.',
            en: 'That takes what still applies into the new session and marks what needs checking. Claude reads the current code with a correct starting point.',
          },
        },
        {
          id: 'old-file-contents',
          text: {
            es: 'El contenido de los 60 archivos que Claude leyó, para que no tenga que empezar desde cero',
            en: 'The contents of the 60 files Claude read, so that it doesn’t have to start from zero',
          },
          correct: false,
          why: {
            es: 'De esos archivos, 52 ya no son así. La sesión nueva empezaría con los mismos resultados desactualizados que el equipo quería dejar atrás.',
            en: 'Of those files, 52 are no longer like that. The new session would start with the same stale results the team wanted to leave behind.',
          },
        },
        {
          id: 'whole-transcript',
          text: {
            es: 'La conversación anterior completa, exportada a un archivo, para que no se pierda ningún detalle',
            en: 'The whole earlier conversation, exported to a file, so that no detail gets lost',
          },
          correct: false,
          why: {
            es: 'Con la conversación viajan también las versiones viejas de esos 52 archivos, sin nada que las distinga de lo que sigue vigente. El efecto sería casi el mismo que retomar la sesión.',
            en: 'The old versions of those 52 files travel with the conversation, with nothing to tell them apart from what still applies. The effect would be almost the same as resuming the session.',
          },
        },
        {
          id: 'last-proposal',
          text: {
            es: 'La última propuesta de código que escribió Claude, para que siga desde el punto en que quedó',
            en: 'The last piece of code Claude proposed, so that it can go on from where it stopped',
          },
          correct: false,
          why: {
            es: 'Esa propuesta usa funciones del programa anterior. Sin el objetivo ni los motivos de cada decisión, Claude no sabría qué parte conservar en el programa nuevo.',
            en: 'That proposal uses functions from the old program. Without the goal or the reasons behind each decision, Claude wouldn’t know which part to keep in the new one.',
          },
        },
      ],
    },
    {
      id: 'practice-three-quiet-weeks',
      type: 'single',
      objective: 'resume-or-start-again',
      prompt: {
        es: 'Hace tres semanas, Claude empezó a investigar por qué suena sin motivo la alarma de un acuario, y la investigación quedó a medias. Desde entonces nadie tocó el programa: Git no muestra cambios en los 38 archivos que Claude leyó. ¿Cómo conviene seguir?',
        en: 'Three weeks ago, Claude started investigating why an aquarium’s alarm goes off for no reason, and the investigation was left half done. Nobody has touched the program since: Git shows no changes in the 38 files Claude read. What is the best way to go on?',
      },
      hint: {
        es: 'Pregúntese cuánto de lo que Claude leyó dejó de ser cierto.',
        en: 'Ask yourself how much of what Claude read is no longer true.',
      },
      options: [
        {
          id: 'resume-as-is',
          text: {
            es: 'Retomar la sesión por su nombre y seguir la investigación donde quedó',
            en: 'Resume the session by its name and pick up the investigation where it stopped',
          },
          correct: true,
          why: {
            es: 'Los 38 archivos siguen igual, así que todo lo que Claude leyó todavía es cierto. No hay cambios que avisar ni archivos que releer.',
            en: 'The 38 files are the same, so everything Claude read is still true. There are no changes to point out and no files to reread.',
          },
        },
        {
          id: 'summary-because-old',
          text: {
            es: 'Empezar otra sesión con un resumen, porque la de hace tres semanas ya es vieja',
            en: 'Start another session with a summary, because the one from three weeks ago is old',
          },
          correct: false,
          why: {
            es: 'Lo que Claude leyó deja de valer cuando el archivo cambia, y aquí no cambió ninguno. El resumen dejaría fuera detalles de 38 archivos que todavía sirven.',
            en: 'What Claude read goes out of date when the file changes, and none of them did. The summary would leave out details from 38 files that are still useful.',
          },
        },
        {
          id: 'resume-and-reread-all',
          text: {
            es: 'Retomar la sesión y pedirle a Claude que lea otra vez los 38 archivos primero',
            en: 'Resume the session and ask Claude to read the 38 files again first',
          },
          correct: false,
          why: {
            es: 'Claude recibiría por segunda vez el mismo contenido. Conviene releer los archivos que cambiaron, y Git muestra que no hay ninguno.',
            en: 'Claude would get the same contents a second time. The files worth rereading are the ones that changed, and Git shows there are none.',
          },
        },
        {
          id: 'clean-start',
          text: {
            es: 'Empezar otra sesión sin nada de la anterior, para mirar el problema de nuevo',
            en: 'Start another session with nothing from the old one, to look at the problem afresh',
          },
          correct: false,
          why: {
            es: 'Claude tendría que leer de nuevo los 38 archivos y repetir lo que ya había descartado. Una mirada sin historial sirve para revisar un trabajo terminado, y este está a medias.',
            en: 'Claude would have to read the 38 files again and repeat what it had already ruled out. A look without any history is useful for reviewing finished work, and this is half done.',
          },
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'quiz-fix-that-vanished',
      type: 'single',
      objective: 'resume-by-name',
      prompt: {
        es: 'El viernes, Claude corrigió seis archivos del programa de una fábrica de pianos. El sábado, alguien descartó en esa carpeta los cambios que no estaban en Git. El lunes, el programador retoma la sesión, y Claude pasa al paso siguiente como si la corrección estuviera hecha. ¿Qué explica lo que pasó?',
        en: 'On Friday, Claude fixed six files in a piano factory’s program. On Saturday, somebody discarded the changes in that folder that weren’t in Git. On Monday, the developer resumes the session, and Claude moves on to the next step as if the fix were in place. What explains this?',
      },
      options: [
        {
          id: 'conversation-not-files',
          text: {
            es: 'Con la sesión vuelve la conversación, donde la corrección aparece hecha, y los archivos quedan como están.',
            en: 'The session brings back the conversation, where the fix is recorded as done, and the files stay as they are.',
          },
          correct: true,
          why: {
            es: 'Una sesión guarda los mensajes y los resultados de las herramientas, sin copiar la carpeta.[^sdk-sessions] Al retomarla, conviene decirle a Claude que esos seis archivos volvieron a la versión anterior.',
            en: 'A session saves the messages and the tool results, without copying the folder.[^sdk-sessions] On resuming it, he should tell Claude that those six files went back to the earlier version.',
          },
        },
        {
          id: 'resumed-a-copy',
          text: {
            es: 'El comando abrió una copia de la sesión, y los seis archivos corregidos se quedaron en la sesión original.',
            en: 'The command opened a copy of the session, and the six corrected files stayed behind in the original session.',
          },
          correct: false,
          why: {
            es: 'Retomar sigue en la misma sesión. La copia es lo que hace una bifurcación, y tampoco ella guarda archivos: los seis estaban en el disco, donde alguien los cambió el sábado.',
            en: 'Resuming goes on in the same session. Making a copy is what a fork does, and a fork doesn’t hold files either: the six were on disk, where somebody changed them on Saturday.',
          },
        },
        {
          id: 'restored-on-first-read',
          text: {
            es: 'La sesión restaura cada archivo cuando Claude lo lee, y el lunes todavía no había leído ninguno de los seis.',
            en: 'The session restores each file when Claude reads it, and on Monday it hadn’t read any of the six yet.',
          },
          correct: false,
          why: {
            es: 'Leer un archivo trae su contenido actual y no lo modifica. Si Claude leyera los seis el lunes, encontraría la versión sin corregir.',
            en: 'Reading a file brings in its current contents and doesn’t modify it. If Claude read the six on Monday, it would find the uncorrected version.',
          },
        },
        {
          id: 'detail-lost-in-summary',
          text: {
            es: 'Claude resumió la conversación al cerrarla, y en el resumen se perdió que los cambios no estaban en Git.',
            en: 'Claude summarized the conversation when it closed, and the summary left out that the changes weren’t in Git.',
          },
          correct: false,
          why: {
            es: 'Alguien descartó los cambios el sábado, con la sesión ya cerrada. Ningún historial, completo o resumido, podía contener algo que pasó después.',
            en: 'Somebody discarded the changes on Saturday, when the session was already closed. No history, whole or summarized, could contain something that happened later.',
          },
        },
      ],
    },
    {
      id: 'quiz-copy-every-morning',
      type: 'single',
      objective: 'resume-by-name',
      prompt: {
        es: 'El lunes, una programadora empezó la sesión `lift-sensor` para investigar un fallo en los telesillas de una estación de esquí. Desde el martes, cada mañana ejecuta `claude --resume lift-sensor --fork-session`. El jueves, Claude no sabe nada de lo que encontraron el martes y el miércoles. ¿Qué debe cambiar?',
        en: 'On Monday, a developer started the session `lift-sensor` to investigate a fault in a ski resort’s chairlifts. Every morning since Tuesday, she has run `claude --resume lift-sensor --fork-session`. On Thursday, Claude knows nothing about what they found on Tuesday and Wednesday. What should she change?',
      },
      options: [
        {
          id: 'drop-the-fork',
          text: {
            es: 'Quitar `--fork-session`, para que cada día siga en la misma sesión que el anterior',
            en: 'Drop `--fork-session`, so that each day goes on in the same session as the one before',
          },
          correct: true,
          why: {
            es: 'Esa opción abre cada mañana una copia nueva de lo que había el lunes, y los hallazgos del día quedan en la copia.[^cc-how-it-works] Sin ella, los mensajes se agregan a `lift-sensor`. Las copias del martes y del miércoles siguen guardadas y se pueden abrir.',
            en: 'That flag opens a new copy of Monday’s conversation every morning, and the day’s findings stay in the copy.[^cc-how-it-works] Without it, the messages are added to `lift-sensor`. Tuesday’s and Wednesday’s copies are still saved, and she can open them.',
          },
        },
        {
          id: 'bigger-window',
          text: {
            es: 'Pasar a un modelo con una ventana de contexto más grande, donde quepan los cuatro días',
            en: 'Switch to a model with a bigger context window, where all four days fit',
          },
          correct: false,
          why: {
            es: 'Los hallazgos del martes nunca estuvieron en la conversación del jueves. Una ventana más grande da espacio, y no trae lo que quedó en otra sesión.',
            en: 'Tuesday’s findings were never in Thursday’s conversation. A bigger window gives more room, and it doesn’t bring in what stayed in another session.',
          },
        },
        {
          id: 'ask-to-remember',
          text: {
            es: 'Escribir en `CLAUDE.md` que Claude debe tener presentes los hallazgos de los días anteriores',
            en: 'Write in `CLAUDE.md` that Claude must keep in mind the findings from the days before',
          },
          correct: false,
          why: {
            es: 'La instrucción llegaría cada mañana a una copia en la que esos hallazgos no están. Claude no puede tener presente algo que su conversación no contiene.',
            en: 'Every morning the instruction would reach a copy where those findings aren’t present. Claude can’t keep in mind something its conversation doesn’t contain.',
          },
        },
        {
          id: 'summarize-each-evening',
          text: {
            es: 'Pedirle a Claude cada tarde que cierre la sesión con un resumen de lo que encontraron ese día',
            en: 'Ask Claude every evening to close the session with a summary of what they found that day',
          },
          correct: false,
          why: {
            es: 'El resumen quedaría en la copia de ese día, y la mañana siguiente empezaría otra vez con la conversación del lunes. Tendría que pasarlo a mano a cada copia nueva.',
            en: 'The summary would stay in that day’s copy, and the next morning would start from Monday’s conversation again. She would have to carry it by hand into each new copy.',
          },
        },
      ],
    },
    {
      id: 'quiz-agent-after-a-release',
      type: 'single',
      objective: 'tell-what-changed',
      prompt: {
        es: 'Una empresa de semáforos tiene un agente, hecho con el Agent SDK, que responde dudas sobre su código. Después de cada despliegue, un programa retoma la sesión del agente con el mensaje «Continúe». Cada despliegue cambia entre dos y cuatro de los 60 archivos que el agente leyó, y el programa sabe cuáles. El agente sigue citando valores anteriores. ¿Qué cambio corrige la causa?',
        en: 'A traffic light company has an agent, built with the Agent SDK, that answers questions about its code. After each release, a program resumes the agent’s session with the message “Continue”. Each release changes between two and four of the 60 files the agent has read, and the program knows which. The agent keeps quoting old values. Which change fixes the cause?',
      },
      options: [
        {
          id: 'list-in-the-message',
          text: {
            es: 'Que el mensaje nombre los archivos del despliegue y pida leerlos otra vez',
            en: 'Have the message name the files in the release and ask to read them again',
          },
          correct: true,
          why: {
            es: 'El programa tiene el dato que le falta al agente. Con la lista, el agente relee entre dos y cuatro archivos y conserva lo que sabe de los demás.[^ccar-f-guide]',
            en: 'The program has the fact the agent is missing. With the list, the agent rereads two to four files and keeps what it knows about the rest.[^ccar-f-guide]',
          },
        },
        {
          id: 'stronger-instruction',
          text: {
            es: 'Que las instrucciones del agente adviertan que el código cambia a menudo',
            en: 'Have the agent’s instructions warn it that the code changes often',
          },
          correct: false,
          why: {
            es: 'La advertencia no dice qué archivos cambiaron en cada despliegue. El agente tendría que adivinar cuáles releer, y en su conversación los valores anteriores parecen correctos.',
            en: 'The warning doesn’t say which files changed in each release. The agent would have to guess which ones to reread, and in its conversation the old values look right.',
          },
        },
        {
          id: 'fork-each-time',
          text: {
            es: 'Que el programa agregue `fork_session=True`, para seguir en una copia al día',
            en: 'Have the program add `fork_session=True`, to go on in an up-to-date copy',
          },
          correct: false,
          why: {
            es: 'La copia trae el mismo historial, con los valores de antes del despliegue.[^sdk-sessions] Cambiaría el ID de la sesión, y el agente seguiría citando lo mismo.',
            en: 'The copy brings the same history, with the values from before the release.[^sdk-sessions] The session’s ID would change, and the agent would go on quoting the same thing.',
          },
        },
        {
          id: 'new-session-per-release',
          text: {
            es: 'Que cada despliegue abra una sesión nueva y el agente lea los 60 archivos',
            en: 'Have each release open a new session where the agent reads the 60 files',
          },
          correct: false,
          why: {
            es: 'Los valores serían correctos, a cambio de leer 60 archivos para enterarse de cuatro cambios. Empezar de nuevo conviene cuando cambió la mayor parte de lo leído.',
            en: 'The values would be right, at the price of reading 60 files to learn about four changes. Starting over pays off when most of what was read has changed.',
          },
        },
      ],
    },
    {
      id: 'quiz-one-of-forty',
      type: 'single',
      objective: 'tell-what-changed',
      prompt: {
        es: 'Claude leyó 28 archivos para averiguar por qué una casa de subastas cierra tarde algunas ventas. Esa semana cambiaron 40 archivos del proyecto. Uno, `closing_time.py`, es de los que Claude leyó. Los otros 39 son de la facturación, que no tiene que ver con el problema. ¿Cómo conviene seguir?',
        en: 'Claude read 28 files to find out why an auction house closes some sales late. That week, 40 files in the project changed. One, `closing_time.py`, is among those Claude read. The other 39 belong to invoicing, which has nothing to do with the problem. What is the best way to go on?',
      },
      options: [
        {
          id: 'name-the-one',
          text: {
            es: 'Retomar la sesión y pedirle a Claude que lea otra vez `closing_time.py`, porque cambió',
            en: 'Resume the session and ask Claude to read `closing_time.py` again, because it changed',
          },
          correct: true,
          why: {
            es: 'De los 28 archivos que Claude leyó, 27 siguen igual. Con ese aviso revisa el que cambió y lo que dependía de él, y conserva el resto del análisis.',
            en: 'Of the 28 files Claude read, 27 are the same. With that message it checks the one that changed and whatever depended on it, and keeps the rest of the analysis.',
          },
        },
        {
          id: 'too-many-changes',
          text: {
            es: 'Empezar otra sesión con un resumen, porque con 40 cambios el análisis ya no es fiable',
            en: 'Start another session with a summary, because after 40 changes the analysis isn’t reliable',
          },
          correct: false,
          why: {
            es: 'Casi todos esos cambios están en archivos que Claude no leyó ni necesita. El resumen perdería los detalles de 27 archivos que siguen siendo ciertos.',
            en: 'Almost all of those changes are in files Claude didn’t read and doesn’t need. The summary would lose the details of 27 files that are still true.',
          },
        },
        {
          id: 'read-all-forty',
          text: {
            es: 'Retomar la sesión y pedirle a Claude que lea los 40 archivos que cambiaron esa semana',
            en: 'Resume the session and ask Claude to read the 40 files that changed that week',
          },
          correct: false,
          why: {
            es: 'La conversación se llenaría con 39 archivos de facturación que no explican el cierre tardío. Conviene cruzar la lista de cambios con la de archivos leídos antes de pedir nada.',
            en: 'The conversation would fill up with 39 invoicing files that don’t explain the late closing. It is better to match the list of changes against the files already read before asking for anything.',
          },
        },
        {
          id: 'say-nothing',
          text: {
            es: 'Retomar la sesión y seguir sin avisar, porque un archivo de 28 cambia poco el análisis',
            en: 'Resume the session and say nothing, because one file in 28 hardly affects the analysis',
          },
          correct: false,
          why: {
            es: 'El problema trata de la hora de cierre, y ese es justo el archivo que cambió. Claude propondría una corrección para un código que ya es otro.',
            en: 'The problem is about the closing time, and that is exactly the file that changed. Claude would propose a fix for code that is now different.',
          },
        },
      ],
    },
    {
      id: 'quiz-two-terminals',
      type: 'single',
      objective: 'fork-to-compare',
      prompt: {
        es: 'La programadora de un club náutico retoma la sesión `berth-map` en dos terminales a la vez, para avanzar en dos tareas que necesitan el mismo análisis. Al día siguiente abre la sesión, y faltan respuestas de una de las tareas. ¿Qué debe hacer la próxima vez?',
        en: 'The developer at a yacht club resumes the session `berth-map` in two terminals at once, to make progress on two tasks that need the same analysis. The next day she opens the session, and answers from one of the tasks are missing. What should she do next time?',
      },
      options: [
        {
          id: 'fork-in-each',
          text: {
            es: 'Agregar `--fork-session` en cada terminal, para que cada tarea tenga su sesión',
            en: 'Add `--fork-session` in each terminal, so that each task has its own session',
          },
          correct: true,
          why: {
            es: 'Las dos terminales escribieron en la misma conversación, y así pueden perderse mensajes de una.[^cc-sessions] Con una bifurcación en cada terminal, las dos tareas tienen el análisis, y cada una guarda su trabajo.',
            en: 'Both terminals wrote to the same conversation, and that way messages from one can go missing.[^cc-sessions] With a fork in each terminal, both tasks have the analysis, and each saves its own work.',
          },
        },
        {
          id: 'close-in-order',
          text: {
            es: 'Cerrar una terminal antes de que termine la otra, para que la sesión se guarde bien',
            en: 'Close one terminal before the other finishes, so that the session is saved properly',
          },
          correct: false,
          why: {
            es: 'Claude Code guarda la conversación mientras usted trabaja, sin esperar al cierre.[^cc-sessions] El orden no importa cuando dos procesos escriben en el mismo lugar durante horas.',
            en: 'Claude Code saves the conversation while you work, without waiting for you to close it.[^cc-sessions] The order doesn’t matter when two processes write to the same place for hours.',
          },
        },
        {
          id: 'continue-in-the-second',
          text: {
            es: 'Usar `claude --continue` en la segunda terminal, para que abra el análisis por separado',
            en: 'Use `claude --continue` in the second terminal, so that it opens the analysis separately',
          },
          correct: false,
          why: {
            es: '`--continue` abre la sesión más reciente de la carpeta, que sería la misma `berth-map`.[^cc-sessions] Las dos terminales volverían a compartir la conversación.',
            en: '`--continue` opens the most recent session in the folder, which would be `berth-map` again.[^cc-sessions] Both terminals would go back to sharing the conversation.',
          },
        },
        {
          id: 'one-task-at-a-time',
          text: {
            es: 'Abrir una sesión nueva para la segunda tarea, y que Claude repita ahí el análisis',
            en: 'Open a new session for the second task, and have Claude repeat the analysis there',
          },
          correct: false,
          why: {
            es: 'No se perderían mensajes, pero Claude haría dos veces el mismo análisis y podría entenderlo de otra manera. La copia de la sesión le da a cada tarea el que ya existe.',
            en: 'No messages would be lost, but Claude would do the same analysis twice and might understand it differently. A copy of the session gives each task the one that already exists.',
          },
        },
      ],
    },
    {
      id: 'quiz-forked-too-late',
      type: 'single',
      objective: 'fork-to-compare',
      prompt: {
        es: 'En una sesión, Claude analizó el programa de una hemeroteca y propuso probarlo con datos grabados. El equipo quería comparar esa idea con otra estrategia de pruebas, independiente, y entonces bifurcó la sesión. Nadie ha tocado ningún archivo. La segunda estrategia también gira alrededor de los datos grabados. ¿Cuál es la causa?',
        en: 'In one session, Claude analyzed a newspaper archive’s program and proposed testing it with recorded data. The team wanted to compare that idea with another, independent testing strategy, so it then forked the session. Nobody has touched any files. The second strategy also revolves around recorded data. What is the cause?',
      },
      options: [
        {
          id: 'proposal-in-the-copy',
          text: {
            es: 'La copia trae la primera propuesta, porque se hizo después de que Claude la escribiera.',
            en: 'The copy brings the first proposal along, because it was made after Claude wrote it.',
          },
          correct: true,
          why: {
            es: 'Una bifurcación empieza con todo el historial que hay en ese momento.[^sdk-sessions] Para comparar dos estrategias independientes, las dos ramas deben salir del final del análisis, antes de la primera propuesta.',
            en: 'A fork starts with all the history there is at that moment.[^sdk-sessions] To compare two independent strategies, both branches have to start from the end of the analysis, before the first proposal.',
          },
        },
        {
          id: 'shared-folder',
          text: {
            es: 'Las dos sesiones comparten la carpeta, y la segunda encontró ahí la primera propuesta.',
            en: 'The two sessions share the folder, and the second one found the first proposal there.',
          },
          correct: false,
          why: {
            es: 'Es cierto que comparten los archivos, pero nadie ha escrito en ellos. La primera propuesta está en la conversación, y esa fue la que se copió.',
            en: 'They do share the files, but nobody has written to them. The first proposal is in the conversation, and the conversation is what was copied.',
          },
        },
        {
          id: 'still-connected',
          text: {
            es: 'La copia sigue conectada con la original, y recibe cada mensaje que Claude escribe en ella.',
            en: 'The copy is still connected to the original, and gets every message Claude writes there.',
          },
          correct: false,
          why: {
            es: 'Desde que se hace la copia, cada sesión sigue por su cuenta.[^sdk-sessions] Lo que tienen en común es lo que ya estaba escrito cuando se separaron.',
            en: 'Once the copy is made, each session goes its own way.[^sdk-sessions] What they have in common is what was already written when they separated.',
          },
        },
        {
          id: 'analysis-went-stale',
          text: {
            es: 'El análisis quedó desactualizado, y Claude repite lo último que todavía es cierto.',
            en: 'The analysis went stale, and Claude repeats the last thing that is still true.',
          },
          correct: false,
          why: {
            es: 'Nadie ha cambiado un archivo, así que el análisis vale igual que el primer día. Unos resultados desactualizados producirían errores sobre el código, y aquí las dos propuestas se parecen.',
            en: 'Nobody has changed a file, so the analysis is as good as it was on the first day. Stale results would lead to mistakes about the code, and here the two proposals are alike.',
          },
        },
      ],
    },
    {
      id: 'quiz-prices-of-another-day',
      type: 'single',
      objective: 'resume-or-start-again',
      prompt: {
        es: 'El lunes, un agente consultó 300 precios de un mercado de pescado y acordó con la compradora de un restaurante qué especies prefiere, qué calidad exige y qué proveedores evita. El viernes toca comprar otra vez. Esos criterios siguen igual, y todos los precios son otros. ¿Qué diseño es más fiable?',
        en: 'On Monday, an agent looked up 300 prices at a fish market and agreed with a restaurant’s buyer on which species she prefers, what quality she requires and which suppliers she avoids. On Friday it is time to buy again. Those criteria are the same, and every price is different. Which design is more reliable?',
      },
      options: [
        {
          id: 'criteria-in-a-summary',
          text: {
            es: 'Una sesión nueva que reciba los criterios en un resumen y consulte los precios del viernes',
            en: 'A new session that gets the criteria in a summary and looks up Friday’s prices',
          },
          correct: true,
          why: {
            es: 'Los 300 resultados del lunes dejaron de ser ciertos, y lo que todavía vale cabe en un resumen. La guía prefiere este camino a retomar una sesión con resultados desactualizados.[^ccar-f-guide]',
            en: 'Monday’s 300 results are no longer true, and what still applies fits in a summary. The guide prefers this path to resuming a session with stale results.[^ccar-f-guide]',
          },
        },
        {
          id: 'resume-and-warn',
          text: {
            es: 'La sesión del lunes, retomada con la instrucción de usar solo los precios del viernes',
            en: 'Monday’s session, resumed with the instruction to use only Friday’s prices',
          },
          correct: false,
          why: {
            es: 'Los 300 precios viejos seguirían en la conversación junto a los nuevos. La instrucción ayuda, pero el agente todavía puede tomar uno del lunes. Avisar conviene cuando cambió una parte pequeña.',
            en: 'The 300 old prices would still be in the conversation next to the new ones. The instruction helps, but the agent can still pick one from Monday. Pointing out changes works when only a small part changed.',
          },
        },
        {
          id: 'nothing-carried-over',
          text: {
            es: 'Una sesión nueva que no reciba nada de la anterior y consulte los precios del viernes',
            en: 'A new session that gets nothing from the old one and looks up Friday’s prices',
          },
          correct: false,
          why: {
            es: 'Los precios serían los correctos, y los criterios se habrían perdido. La compradora tendría que explicar otra vez qué especies prefiere y a quién no le compra.',
            en: 'The prices would be right, and the criteria would be gone. The buyer would have to explain again which species she prefers and who she doesn’t buy from.',
          },
        },
        {
          id: 'fork-monday',
          text: {
            es: 'Una bifurcación de la sesión del lunes, que empiece con los criterios ya acordados',
            en: 'A fork of Monday’s session, which starts with the criteria already agreed',
          },
          correct: false,
          why: {
            es: 'La copia trae los criterios y también los 300 precios viejos.[^sdk-sessions] Bifurcar sirve para probar dos caminos desde datos que todavía valen.',
            en: 'The copy brings the criteria and the 300 old prices too.[^sdk-sessions] Forking is for trying two paths from data that is still good.',
          },
        },
      ],
    },
    {
      id: 'quiz-rule-for-the-team',
      type: 'single',
      objective: 'resume-or-start-again',
      prompt: {
        es: 'El equipo de una fábrica de juguetes tiene esta regla: cuando entra un cambio al proyecto, se abandona la sesión y se abre otra con un resumen de un párrafo. Casi todos los cambios tocan uno o dos de los 50 archivos que Claude leyó. Claude pasa horas releyendo y pierde detalles que ya había encontrado. ¿Qué regla conviene en su lugar?',
        en: 'The team at a toy factory has this rule: when a change enters the project, the session is dropped and another one is opened with a one-paragraph summary. Almost all the changes touch one or two of the 50 files Claude has read. Claude spends hours rereading and loses details it had already found. Which rule would be better?',
      },
      options: [
        {
          id: 'by-how-much-changed',
          text: {
            es: 'Si cambió poco de lo leído, retomar la sesión y nombrar los archivos. Si cambió casi todo, abrir otra con un resumen.',
            en: 'If little of what was read changed, resume the session and name the files. If almost all did, open another with a summary.',
          },
          correct: true,
          why: {
            es: 'Lo que decide es cuánto de lo que Claude leyó sigue siendo cierto. Con uno o dos archivos de 50, retomar conserva los detalles, y Claude relee uno o dos archivos.[^ccar-f-guide]',
            en: 'What decides is how much of what Claude read is still true. With one or two files out of 50, resuming keeps the details, and Claude rereads one or two files.[^ccar-f-guide]',
          },
        },
        {
          id: 'by-the-calendar',
          text: {
            es: 'Durante la primera semana, retomar la sesión. A partir de la segunda, abrir otra con un resumen de lo encontrado.',
            en: 'During the first week, resume the session. From the second week on, open another one with a summary of the findings.',
          },
          correct: false,
          why: {
            es: 'El calendario no dice qué cambió. En cuatro días el equipo puede reescribir todo el proyecto, y en un mes puede no tocar ninguno de esos archivos.',
            en: 'The calendar doesn’t say what changed. In four days the team can rewrite the whole project, and in a month it may not touch any of those files.',
          },
        },
        {
          id: 'resume-no-matter-what',
          text: {
            es: 'Con cualquier cambio, pequeño o grande, retomar la sesión y pedirle a Claude que lea otra vez lo que cambió.',
            en: 'With any change, small or large, resume the session and ask Claude to read again whatever has changed.',
          },
          correct: false,
          why: {
            es: 'Funcionaría con los cambios de hoy. El día que alguien reescriba la mayoría de los 50 archivos, las versiones viejas quedarían en la conversación junto a las nuevas, y Claude podría mezclarlas.',
            en: 'It would work with today’s changes. The day somebody rewrites most of the 50 files, the old versions would stay in the conversation next to the new ones, and Claude could mix them up.',
          },
        },
        {
          id: 'longer-summary',
          text: {
            es: 'Abrir otra sesión con cada cambio, con un resumen más largo que incluya el código de los 50 archivos.',
            en: 'Open another session with each change, with a longer summary that includes the code of the 50 files.',
          },
          correct: false,
          why: {
            es: 'El resumen sería una copia del código, que queda vieja con el cambio siguiente. Habría que rehacerla cada vez, por uno o dos archivos, y dejaría de resumir lo que Claude había concluido.',
            en: 'The summary would be a copy of the code, which goes out of date with the next change. Somebody would have to redo it each time, for one or two files, and it would no longer summarize what Claude had concluded.',
          },
        },
      ],
    },
  ],
  flashcards: [
    {
      id: 'card-named-session',
      front: {
        es: '¿Con qué comando vuelve a una sesión concreta y no a la más reciente?',
        en: 'Which command takes you back to a specific session and not to the most recent one?',
      },
      back: {
        es: '`claude --resume` con su nombre. El nombre se pone con `claude -n` al empezar o con `/rename` después.',
        en: '`claude --resume` with its name. You set the name with `claude -n` at the start or with `/rename` later.',
      },
    },
    {
      id: 'card-what-returns',
      front: {
        es: 'Al retomar una sesión, ¿qué vuelve y qué no?',
        en: 'When you resume a session, what comes back and what doesn’t?',
      },
      back: {
        es: 'Vuelve la conversación, con todo lo que Claude leyó como estaba entonces. Los archivos del disco no cambian.',
        en: 'The conversation comes back, with everything Claude read as it was then. The files on disk don’t change.',
      },
    },
    {
      id: 'card-few-files-changed',
      front: {
        es: 'Cambiaron 2 de los 30 archivos que Claude había leído. ¿Cómo sigue?',
        en: 'Of the 30 files Claude had read, 2 changed. How do you go on?',
      },
      back: {
        es: 'Retome la sesión, diga cuáles son y pida que los lea otra vez. Claude conserva lo que sabe de los otros 28.',
        en: 'Resume the session, say which ones they are and ask Claude to read them again. It keeps what it knows about the other 28.',
      },
    },
    {
      id: 'card-most-files-changed',
      front: {
        es: 'Cambió casi todo lo que Claude había leído. ¿Por qué no basta con retomar y avisar?',
        en: 'Almost everything Claude had read changed. Why isn’t it enough to resume and say so?',
      },
      back: {
        es: 'Las versiones viejas siguen en la conversación junto a las nuevas. Es más fiable una sesión nueva con un resumen de lo que sigue siendo cierto.',
        en: 'The old versions are still in the conversation next to the new ones. A new session with a summary of what is still true is more reliable.',
      },
    },
    {
      id: 'card-fork-session',
      front: {
        es: '¿Qué hace `fork_session`?',
        en: 'What does `fork_session` do?',
      },
      back: {
        es: 'Abre una sesión nueva que empieza con una copia del historial. La original no cambia, y ninguna ve lo que se escribe después en la otra.',
        en: 'It opens a new session that starts with a copy of the history. The original doesn’t change, and neither sees what is written in the other afterward.',
      },
    },
    {
      id: 'card-when-to-fork',
      front: {
        es: 'Quiere dos propuestas independientes del mismo análisis. ¿En qué momento bifurca?',
        en: 'You want two independent proposals from the same analysis. When do you fork?',
      },
      back: {
        es: 'Al final del análisis, antes de pedir la primera. Si ya hay una escrita, la copia la trae.',
        en: 'At the end of the analysis, before asking for the first one. If one has already been written, the copy brings it along.',
      },
    },
    {
      id: 'card-fork-and-files',
      front: {
        es: 'Dos ramas de una bifurcación editan código en la misma carpeta. ¿Qué pasa?',
        en: 'Two branches of a fork edit code in the same folder. What happens?',
      },
      back: {
        es: 'Cada una encuentra los cambios de la otra, porque se copió la conversación y no los archivos. Dele a cada rama su carpeta.',
        en: 'Each one finds the other’s changes, because the conversation was copied and the files were not. Give each branch its own folder.',
      },
    },
    {
      id: 'card-structured-summary',
      front: {
        es: '¿Qué lleva el resumen de una sesión nueva, y qué se queda fuera?',
        en: 'What goes into the summary for a new session, and what stays out?',
      },
      back: {
        es: 'Lleva el objetivo, las decisiones con sus motivos, lo que sigue siendo cierto y lo que hay que leer otra vez. Fuera queda el código viejo.',
        en: 'It has the goal, the decisions and their reasons, what is still true, and what has to be read again. The old code stays out.',
      },
    },
  ],
}
