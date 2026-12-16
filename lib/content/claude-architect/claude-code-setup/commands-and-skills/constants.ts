import type { Lesson } from '@/lib/content/schema'

export const COMMANDS_AND_SKILLS: Lesson = {
  id: 'commands-and-skills',
  title: {
    es: 'Una skill guarda un procedimiento para cuando haga falta',
    en: 'A skill keeps a procedure for when you need it',
  },
  summary: {
    es: 'Un equipo pega el mismo mensaje largo cada dos semanas, hasta que una copia vieja arruina una entrega. Al terminar sabrá convertir ese mensaje en un comando o en una skill, decidir quién la recibe, ejecutarla sin que llene la conversación y distinguirla de lo que va en CLAUDE.md.',
    en: 'A team pastes the same long message every two weeks, until an old copy spoils a release. By the end you’ll know how to turn that message into a command or a skill, decide who gets it, run it without filling up the conversation, and tell it apart from what belongs in CLAUDE.md.',
  },
  minutes: 30,
  reviewed: '2026-12-16',
  objectives: [
    {
      id: 'choose-location',
      text: {
        es: 'Elegir la carpeta de un comando o de una skill según quién deba tenerla: todo el equipo o una sola persona.',
        en: 'Choose the folder for a command or a skill by who should have it: the whole team or one person.',
      },
      tasks: ['3.2'],
      sections: ['travels-with-the-code', 'personal-variant'],
    },
    {
      id: 'isolate-output',
      text: {
        es: 'Decidir cuándo una skill necesita `context: fork` y pasarle lo que no puede ver.',
        en: 'Decide when a skill needs `context: fork`, and give it what it can’t see.',
      },
      tasks: ['3.2'],
      sections: ['reads-elsewhere'],
    },
    {
      id: 'configure-frontmatter',
      text: {
        es: 'Configurar `argument-hint` y `allowed-tools` para que la skill reciba los datos que espera y trabaje con las herramientas que necesita.',
        en: 'Set `argument-hint` and `allowed-tools` so a skill gets the values it expects and works with the tools it needs.',
      },
      tasks: ['3.2'],
      sections: ['three-settings'],
    },
    {
      id: 'skill-or-claude-md',
      text: {
        es: 'Elegir entre una skill y `CLAUDE.md` para guardar una instrucción.',
        en: 'Choose between a skill and `CLAUDE.md` as the place for an instruction.',
      },
      tasks: ['3.2'],
      sections: ['always-or-sometimes'],
    },
  ],
  sections: [
    {
      id: 'travels-with-the-code',
      title: {
        es: 'El procedimiento del equipo viaja con el código',
        en: 'The team’s procedure travels with the code',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Fabián trabaja en un programa con el que los campings toman reservas y las cobran. Cada dos semanas sale una versión, y él prepara las notas de la versión (release notes): qué cambió y a quién le sirve. Abre Claude Code, el agente que lee el repositorio y cambia archivos, y le pega un mensaje de treinta líneas que guarda en un chat.',
            en: 'Fabián works on a program that campsites use to take bookings and charge for them. A new version comes out every two weeks, and he prepares the release notes (notas de la versión): what changed and who it helps. He opens Claude Code, the agent that reads the repository and changes files, and pastes in a thirty-line message he keeps in a chat.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'En sus vacaciones le tocó a Elisa, que está en su equipo y tenía una copia del año anterior. Le faltaba la línea que deja fuera los cambios internos. Tres campings llamaron para preguntar qué significaba «refactor de `rate-cache`».',
            en: 'While he was on vacation, the notes fell to Elisa, a teammate with a copy from the year before. It was missing the line that leaves out internal changes. Three campsites called to ask what “refactor `rate-cache`” meant.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Al volver, Fabián acortó el mensaje y lo guardó en el repositorio, en la carpeta `.claude/commands/`. El nombre del archivo, `release-notes.md`, se convierte en un [[slash-command|comando]] (slash command): quien escribe `/release-notes` le envía a Claude ese texto.[^cc-skills] Como el archivo está en git, todo el equipo tiene la misma copia.',
            en: 'When he got back, Fabián shortened the message and saved it in the repository, in the `.claude/commands/` folder. The file’s name, `release-notes.md`, becomes a [[slash-command|slash command]] (comando): whoever types `/release-notes` sends Claude that text.[^cc-skills] Because the file is in git, the whole team has the same copy.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Lo que se escribe después del nombre es el [[argument|argumento]] (argument), y ocupa el lugar de `$ARGUMENTS`. Con `/release-notes v4.2`, Claude lee «v4.2» en la línea 3.',
            en: 'What you type after the name is the [[argument|argument]] (argumento), and it takes the place of `$ARGUMENTS`. With `/release-notes v4.2`, Claude reads “v4.2” on line 3.',
          },
        },
        {
          kind: 'code',
          caption: {
            es: '.claude/commands/release-notes.md',
            en: '.claude/commands/release-notes.md',
          },
          code: {
            es: `Escriba el borrador de las notas de la versión.

Versión anterior e indicaciones de hoy: $ARGUMENTS

1. Lea los commits y las pull requests desde esa versión.
2. Deje fuera los cambios internos.
3. Agrupe lo demás en Nuevo, Mejorado y Corregido.
4. Explique cada cambio en una frase que entienda un camping.`,
            en: `Write the draft of the release notes.

Previous version and today's requests: $ARGUMENTS

1. Read the commits and pull requests since that version.
2. Leave out internal changes.
3. Group the rest into New, Improved and Fixed.
4. Explain each change in one sentence a campsite would understand.`,
          },
          highlight: [3],
        },
        {
          kind: 'text',
          body: {
            es: 'Después el equipo quiso agregar una plantilla, y un comando es un solo archivo. Fabián lo convirtió en una [[skill|skill]]: una carpeta, `.claude/skills/release-notes/`, con las instrucciones en un archivo llamado `SKILL.md` y la plantilla al lado.[^cc-skills] Un archivo suelto en `.claude/skills/` no se carga; tiene que ser una carpeta con su `SKILL.md`.[^cc-debug-config] El equipo sigue escribiendo `/release-notes`, y Claude también puede usar la skill por su cuenta cuando la tarea coincide con su descripción.[^cc-skills]',
            en: 'Later the team wanted to add a template, and a command is a single file. Fabián turned it into a [[skill|skill]]: a folder, `.claude/skills/release-notes/`, with the instructions in a file called `SKILL.md` and the template next to it.[^cc-skills] A loose file in `.claude/skills/` doesn’t load; it has to be a folder with its own `SKILL.md`.[^cc-debug-config] The team still types `/release-notes`, and Claude can also use the skill on its own when the task matches its description.[^cc-skills]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'En el examen, un comando para todo el equipo va en `.claude/commands/`, dentro del repositorio.[^ccar-f-guide] Esa carpeta sigue funcionando. Hoy un comando y una skill crean el mismo `/nombre`, y la documentación aconseja escribir como skill lo que sea nuevo.[^cc-skills]',
            en: 'On the exam, a command for the whole team goes in `.claude/commands/`, inside the repository.[^ccar-f-guide] That folder still works. Today a command and a skill create the same `/name`, and the documentation advises writing anything new as a skill.[^cc-skills]',
          },
        },
      ],
    },
    {
      id: 'reads-elsewhere',
      title: {
        es: 'La skill lee en otra ventana y devuelve el resultado',
        en: 'The skill reads in another window and returns the result',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Dos semanas después, las exportaciones salían con el día cambiado. Fabián buscaba la causa con Claude y, en la misma sesión, escribió `/release-notes v4.2`. El borrador salió bien, pero al volver al error Claude ya no sabía en qué archivo estaba. Todo lo que Claude recibe para responder tiene que caber en su [[context-window|ventana de contexto]] (context window).[^cc-context-window]',
            en: 'Two weeks later, the exports were coming out with the wrong day. Fabián was looking for the cause with Claude and, in the same session, typed `/release-notes v4.2`. The draft came out fine, but when he went back to the bug, Claude no longer knew which file it was in. Everything Claude receives in order to answer has to fit in its [[context-window|context window]] (ventana de contexto).[^cc-context-window]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El laboratorio repite esa sesión en seis turnos, con una fila para cada uno. Avance sin activar nada hasta el turno 6 y mire en «Lo que Claude sabe ahora» qué quedó de la causa del error. Después pruebe las dos opciones, una por una y juntas, hasta que Claude termine con todo lo que necesita. La primera ejecuta la skill en otra ventana, y la segunda agrega una frase al argumento.',
            en: 'The lab replays that session in six turns, with one row for each. Go to turn 6 without turning anything on, and look under “What Claude knows now” for what is left of the cause of the bug. Then try the two options, one at a time and together, until Claude ends up with everything it needs. The first runs the skill in another window, and the second adds a phrase to the argument.',
          },
        },
        {
          kind: 'lab',
          lab: {
            id: 'context-window',
            story: {
              es: 'Cada dos semanas, Fabián prepara las notas de la versión con la skill /release-notes, que lee todos los cambios. Hoy lo hace en mitad de otro trabajo, en la misma sesión de Claude Code.',
              en: 'Every two weeks, Fabián prepares the release notes with the skill /release-notes, which reads every change. Today he does it in the middle of other work, in the same Claude Code session.',
            },
            capacity: 40000,
            whenFull: 'compact',
            instructions: 5000,
            tools: 4000,
            summary: 2500,
            turns: [
              {
                id: 'plan',
                title: {
                  es: 'El plan de hoy',
                  en: 'Today’s plan',
                },
                text: {
                  es: 'Fabián cuenta qué hará hoy y avisa que el pago a plazos no se anuncia hasta el 18.',
                  en: 'Fabián says what he’ll do today. Installments are not to be announced until the 18th.',
                },
                messages: 1200,
                fact: {
                  id: 'installments',
                  from: 'messages',
                  name: {
                    es: 'el pago a plazos',
                    en: 'installments',
                  },
                  exact: {
                    es: 'No se anuncia hasta el 18',
                    en: 'Not announced until the 18th',
                  },
                  lost: {
                    es: 'La skill no lo sabe, y el borrador lo anuncia',
                    en: 'The skill doesn’t know, and the draft announces them',
                  },
                },
              },
              {
                id: 'bug',
                title: {
                  es: 'El error de fechas',
                  en: 'The date bug',
                },
                text: {
                  es: 'Las exportaciones salen con el día cambiado. Claude lee cuatro archivos y encuentra la causa.',
                  en: 'Exports come out with the wrong day. Claude reads four files and finds the cause.',
                },
                messages: 1100,
                result: {
                  tokens: 7200,
                  note: {
                    es: '4 archivos',
                    en: '4 files',
                  },
                },
                fact: {
                  id: 'cause',
                  from: 'result',
                  name: {
                    es: 'la causa del error',
                    en: 'the cause of the bug',
                  },
                  exact: {
                    es: 'Está en export-dates.ts, línea 88',
                    en: 'It’s in export-dates.ts, line 88',
                  },
                  vague: {
                    es: 'Un problema con las fechas',
                    en: 'A problem with dates',
                  },
                },
              },
              {
                id: 'format',
                title: {
                  es: 'El formato anterior',
                  en: 'The old format',
                },
                text: {
                  es: 'Fabián decide conservar el formato anterior hasta junio, porque un cliente lo usa.',
                  en: 'Fabián decides to keep the old format until June, because one client uses it.',
                },
                messages: 900,
                fact: {
                  id: 'format',
                  from: 'messages',
                  name: {
                    es: 'el formato anterior',
                    en: 'the old format',
                  },
                  exact: {
                    es: 'Se conserva hasta junio, por un cliente',
                    en: 'It stays until June, for one client',
                  },
                  vague: {
                    es: 'Se decidió algo sobre los formatos',
                    en: 'Something was decided about formats',
                  },
                },
              },
              {
                id: 'notes',
                title: {
                  es: '/release-notes',
                  en: '/release-notes',
                },
                text: {
                  es: 'La skill lee 46 commits y 31 pull requests, y entrega un borrador de las notas.',
                  en: 'The skill reads 46 commits and 31 pull requests, and delivers a draft of the notes.',
                },
                messages: 900,
                result: {
                  tokens: 18500,
                  note: {
                    es: '77 cambios',
                    en: '77 changes',
                  },
                },
              },
              {
                id: 'edit',
                title: {
                  es: 'Un retoque',
                  en: 'A small edit',
                },
                text: {
                  es: 'Fabián pide un primer párrafo más corto, y Claude lo reescribe.',
                  en: 'Fabián asks for a shorter first paragraph, and Claude rewrites it.',
                },
                messages: 900,
              },
              {
                id: 'fix',
                title: {
                  es: 'De vuelta al error',
                  en: 'Back to the bug',
                },
                text: {
                  es: 'Vuelven al error de fechas. Claude corrige el archivo y agrega una prueba.',
                  en: 'They go back to the date bug. Claude fixes the file and adds a test.',
                },
                messages: 1300,
                result: {
                  tokens: 5200,
                  note: {
                    es: '3 archivos',
                    en: '3 files',
                  },
                },
              },
            ],
            apart: {
              label: {
                es: 'Ejecutar la skill con context: fork',
                en: 'Run the skill with context: fork',
              },
              turn: 'notes',
              name: {
                es: 'La ventana de la skill',
                en: 'The skill’s window',
              },
              own: 9600,
              returns: 900,
            },
            brief: {
              label: {
                es: 'Decirle en el argumento: «sin el pago a plazos»',
                en: 'Tell it in the argument: “leave out installments”',
              },
              fact: 'installments',
              tokens: 40,
            },
            finding: {
              es: 'La skill leyó los 77 cambios en su propia ventana y devolvió solo el borrador. Como empieza sin ver la conversación, lo que tenía que saber fue en el argumento.',
              en: 'The skill read the 77 changes in its own window and returned only the draft. It starts without seeing the conversation, so what it had to know went in the argument.',
            },
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Sin activar ninguna opción, los 77 cambios que leyó la skill se quedan en la conversación, aunque Fabián solo quería el borrador. Cuando la ventana se llena, Claude Code resume la conversación para hacer espacio.[^cc-context-window] En el resumen del laboratorio queda «un problema con las fechas», sin el archivo ni la línea.',
            en: 'With neither option on, the 77 changes the skill read stay in the conversation, although all Fabián wanted was the draft. When the window fills up, Claude Code summarizes the conversation to make room.[^cc-context-window] The lab’s summary keeps “a problem with dates”, without the file or the line.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Con `context: fork`, Claude Code inicia un [[subagent|subagente]] (subagent), un agente con su propia ventana, y le da como tarea el contenido de `SKILL.md`. A la conversación vuelve su resultado.[^cc-skills] La guía del examen habla de un contexto aislado (isolated sub-agent context) y lo recomienda para dos clases de skill: las que producen mucho texto, como el análisis de un repositorio (codebase analysis), y las que exploran, como una lluvia de ideas (brainstorming) para comparar alternativas.[^ccar-f-guide]',
            en: 'With `context: fork`, Claude Code starts a [[subagent|subagent]] (subagente), an agent with its own window, and gives it the content of `SKILL.md` as its task. Its result comes back to the conversation.[^cc-skills] The exam guide calls this an isolated sub-agent context, and recommends it for two kinds of skill: those that produce a lot of text, such as a codebase analysis, and those that explore, such as brainstorming to compare alternatives.[^ccar-f-guide]',
          },
        },
        {
          kind: 'text',
          body: {
            es: '«Fork» suena a copia de la conversación, pero el subagente no recibe ninguna.[^cc-skills] Por eso, con esa sola opción, el borrador anuncia el pago a plazos, que Fabián todavía no quería dar a conocer. Hay que decírselo a la skill al llamarla: `/release-notes v4.2 sin el pago a plazos`. Lo que cambia en cada ejecución va en el argumento, y lo que vale para todas va en `SKILL.md`.',
            en: '“Fork” sounds like a copy of the conversation, but the subagent doesn’t get one.[^cc-skills] That’s why, with that option alone, the draft announces the installment plan, which Fabián wasn’t ready to make public. He has to tell the skill when he calls it: `/release-notes v4.2 leave out installments`. What changes from run to run goes in the argument, and what holds for every run goes in `SKILL.md`.',
          },
        },
        {
          kind: 'callout',
          tone: 'careful',
          title: {
            es: 'Dos skills que deben quedarse en la conversación',
            en: 'Two skills that should stay in the conversation',
          },
          body: {
            es: 'Una skill que depende de lo hablado, como «resuma lo que decidimos hoy», empezaría sin saber qué se decidió. Y una que solo tiene normas, como una guía de estilo, deja al subagente sin una tarea que hacer.[^cc-skills]',
            en: 'A skill that depends on what was said, such as “summarize what we decided today”, would start without knowing what was decided. And one that holds only guidelines, such as a style guide, leaves the subagent with no task to do.[^cc-skills]',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-decision-record',
            type: 'single',
            objective: 'isolate-output',
            prompt: {
              es: 'En una cadena de peluquerías, la skill `/record-decision` redacta un acta con lo que el equipo acaba de discutir con Claude durante una hora. Alguien le agregó `context: fork` para ahorrar espacio. Desde entonces, las actas hablan de decisiones que nadie tomó. ¿Qué cambio conviene?',
              en: 'At a chain of hair salons, the `/record-decision` skill writes up what the team has just spent an hour discussing with Claude. Someone added `context: fork` to it to save space. Since then, the records describe decisions nobody made. What should change?',
            },
            options: [
              {
                id: 'remove-fork',
                text: {
                  es: 'Quitar `context: fork`, para que la skill se ejecute dentro de la conversación.',
                  en: 'Remove `context: fork`, so the skill runs inside the conversation.',
                },
                correct: true,
                why: {
                  es: 'El acta sale de la discusión, y el subagente empieza sin verla. Una skill puede ejecutarse aparte cuando tiene todo lo que necesita en sus instrucciones y en los archivos.',
                  en: 'The record comes out of the discussion, and the subagent starts without seeing it. A skill can run apart when it has everything it needs in its instructions and in the files.',
                },
              },
              {
                id: 'read-carefully',
                text: {
                  es: 'Escribir en `SKILL.md` que repase toda la discusión antes de redactar el acta.',
                  en: 'Write in `SKILL.md` that it must go over the whole discussion before it writes.',
                },
                correct: false,
                why: {
                  es: 'El subagente no tiene la discusión, así que no puede repasarla. Más insistencia no le da un texto que nunca recibió.',
                  en: 'The subagent doesn’t have the discussion, so it can’t go over it. Insisting doesn’t give it a text it never received.',
                },
              },
              {
                id: 'paste-everything',
                text: {
                  es: 'Pegar en el argumento la discusión completa cada vez que alguien use la skill.',
                  en: 'Paste the whole discussion into the argument each time somebody uses the skill.',
                },
                correct: false,
                why: {
                  es: 'Una hora de discusión volvería a entrar en la conversación, copiada a mano. El argumento sirve para un dato corto, y aquí la skill lo necesita todo.',
                  en: 'An hour of discussion would enter the conversation a second time, copied by hand. The argument suits a short piece of information, and this skill needs all of it.',
                },
              },
              {
                id: 'bigger-window',
                text: {
                  es: 'Elegir un modelo con más ventana de contexto, para que quepa la discusión.',
                  en: 'Choose a model with a larger context window, so the discussion fits.',
                },
                correct: false,
                why: {
                  es: 'La ventana del subagente está casi vacía, y la discusión no llega a ella. El tamaño no cambia lo que recibe.',
                  en: 'The subagent’s window is nearly empty, and the discussion never reaches it. Its size doesn’t change what it receives.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'three-settings',
      title: {
        es: 'Los ajustes van al principio de SKILL.md',
        en: 'The settings go at the top of SKILL.md',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Los ajustes de una skill van al principio de `SKILL.md`, entre dos líneas de `---`. Ese bloque se llama [[frontmatter|frontmatter]], y debajo están las instrucciones. `description` le dice a Claude para qué sirve la skill y cuándo usarla.[^cc-skills] En la de Fabián, fíjese en las líneas 5, 6 y 7, y en la última.',
            en: 'A skill’s settings go at the top of `SKILL.md`, between two lines of `---`. That block is called [[frontmatter|frontmatter]], and the instructions are below it. `description` tells Claude what the skill is for and when to use it.[^cc-skills] In Fabián’s, look at lines 5, 6 and 7, and at the last one.',
          },
        },
        {
          kind: 'code',
          caption: {
            es: '.claude/skills/release-notes/SKILL.md',
            en: '.claude/skills/release-notes/SKILL.md',
          },
          code: {
            es: `---
name: release-notes
description: Escribe el borrador de las notas de la versión. Úsela
  cuando alguien pida preparar una entrega.
argument-hint: "[versión anterior] [qué dejar fuera]"
context: fork
allowed-tools: Read Write Bash(git log *) Bash(gh pr view *)
---

Escriba el borrador de las notas de la versión.

Versión anterior e indicaciones de hoy: $ARGUMENTS

1. Lea los commits y las pull requests desde esa versión.
2. Deje fuera los cambios internos y lo que digan las indicaciones.
3. Siga el orden de template.md, que está junto a este archivo.
4. Guarde el borrador en docs/release-draft.md y muéstrelo.

Si falta la versión anterior, no la suponga. Responda qué falta.`,
            en: `---
name: release-notes
description: Writes the draft of the release notes. Use it when
  someone asks to prepare a release.
argument-hint: "[previous version] [what to leave out]"
context: fork
allowed-tools: Read Write Bash(git log *) Bash(gh pr view *)
---

Write the draft of the release notes.

Previous version and today's requests: $ARGUMENTS

1. Read the commits and pull requests since that version.
2. Leave out internal changes and whatever the requests say.
3. Follow the order in template.md, which is next to this file.
4. Save the draft in docs/release-draft.md and show it.

If the previous version is missing, don't guess. Say what is missing.`,
          },
          highlight: [5, 6, 7, 19],
        },
        {
          kind: 'text',
          body: {
            es: 'Antes de que existiera esa última línea, Saúl, un compañero, escribió `/release-notes` sin nada más, y el borrador mezcló cambios de tres versiones. `argument-hint` es una pista (hint) que dice qué datos espera la skill. En el examen, es el campo que le pide esos datos a quien la llama sin argumentos.[^ccar-f-guide] Hoy Claude Code muestra esa pista mientras se escribe el comando, y la skill se ejecuta aunque falte el dato.[^cc-skills] Por eso las instrucciones dicen qué hacer en ese caso.',
            en: 'Before that last line existed, Saúl, another teammate, typed `/release-notes` and nothing else, and the draft mixed changes from three versions. `argument-hint` is a hint that says which values the skill expects. On the exam, it is the field that asks for those values when someone calls the skill without arguments.[^ccar-f-guide] Today Claude Code shows that hint while you type the command, and the skill runs even if the value is missing.[^cc-skills] That’s why the instructions say what to do then.',
          },
        },
        {
          kind: 'text',
          body: {
            es: '`allowed-tools` nombra las herramientas con las que trabaja la skill. `Read` lee archivos, `Write` los escribe y `Bash` ejecuta comandos de la terminal.[^cc-tools-reference] Entre paréntesis va el comando: `Bash(git log *)` deja leer el historial, y `Bash` sin paréntesis incluiría también los comandos que borran.[^cc-permissions] A una skill que solo crea archivos le basta con `Read Write`, sin ningún comando que borre carpetas.',
            en: '`allowed-tools` names the tools the skill works with. `Read` reads files, `Write` writes them and `Bash` runs terminal commands.[^cc-tools-reference] The command goes in parentheses: `Bash(git log *)` lets it read the history, while `Bash` without parentheses would also include the commands that delete.[^cc-permissions] For a skill that only creates files, `Read Write` is enough, with no command that deletes folders.',
          },
        },
        {
          kind: 'callout',
          tone: 'exam',
          title: {
            es: '¿`allowed-tools` limita o aprueba?',
            en: 'Does `allowed-tools` limit or approve?',
          },
          body: {
            es: 'Si el examen pregunta qué campo limita las herramientas de una skill, para evitar acciones destructivas, la respuesta es `allowed-tools`.[^ccar-f-guide] En el producto de hoy, Claude usa las de la lista sin pedir permiso, y las demás siguen sus permisos normales. Para impedir una están el campo `disallowed-tools` y las reglas `deny`.[^cc-skills] En los dos casos, escriba en la lista solo lo que la skill necesita.',
            en: 'If the exam asks which field limits a skill’s tools, to prevent destructive actions, the answer is `allowed-tools`.[^ccar-f-guide] In today’s product, Claude uses the listed tools without asking for permission, and the others follow their normal permissions. To block one, there are the `disallowed-tools` field and `deny` rules.[^cc-skills] Either way, list only what the skill needs.',
          },
        },
        {
          kind: 'text',
          body: {
            es: '`context: fork` no protege los archivos. El subagente trabaja en el mismo proyecto, y lo que cambie se queda cambiado.[^cc-skills] Revise también cómo escribe cada campo: `allowed_tools`, con guion bajo, se ignora sin ningún aviso. Los comandos de `.claude/commands/` admiten estos mismos tres campos.[^cc-skills]',
            en: '`context: fork` doesn’t protect your files. The subagent works in the same project, and whatever it changes stays changed.[^cc-skills] Check how you spell each field, too: `allowed_tools`, with an underscore, is ignored without a warning. Commands in `.claude/commands/` accept these same three fields.[^cc-skills]',
          },
        },
      ],
    },
    {
      id: 'personal-variant',
      title: {
        es: 'Su variante personal lleva otro nombre',
        en: 'Your personal variant gets another name',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Elisa atiende a los campings de Brasil y quería las notas en portugués. Si editaba la skill del repositorio, la cambiaba para todos. Creó la suya en su carpeta personal, `~/.claude/skills/release-notes-pt/`.[^cc-skills] El signo `~` es la carpeta de cada persona en su computadora, y git no la copia.',
            en: 'Elisa looks after the campsites in Brazil and wanted the notes in Portuguese. If she edited the skill in the repository, she would change it for everyone. She made her own in her home folder, `~/.claude/skills/release-notes-pt/`.[^cc-skills] The `~` sign is each person’s folder on their own computer, and git doesn’t copy it.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'La carpeta decide quién recibe el comando o la skill',
            en: 'The folder decides who gets the command or skill',
          },
          columns: [
            { es: 'Alcance y carpetas', en: 'Scope and folders' },
            { es: 'Quién lo tiene', en: 'Who has it' },
          ],
          rows: [
            [
              {
                es: '[[project-scope|De proyecto]] (project scope): `.claude/commands/` y `.claude/skills/`, en el repositorio',
                en: '[[project-scope|Project scope]] (alcance de proyecto): `.claude/commands/` and `.claude/skills/`, in the repository',
              },
              {
                es: 'Todo el que clona o actualiza el repositorio',
                en: 'Everyone who clones or updates the repository',
              },
            ],
            [
              {
                es: '[[user-scope|De usuario]] (user scope): `~/.claude/commands/` y `~/.claude/skills/`',
                en: '[[user-scope|User scope]] (alcance de usuario): `~/.claude/commands/` and `~/.claude/skills/`',
              },
              {
                es: 'Solo usted, en todos sus proyectos',
                en: 'Only you, in all your projects',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'La guía del examen aconseja darle otro nombre a la variante personal, para no afectar a los compañeros.[^ccar-f-guide] A Elisa también le conviene. Si la suya se llamara `release-notes`, para ella reemplazaría a la del proyecto.[^cc-skills] Con `release-notes-pt` tiene las dos.',
            en: 'The exam guide advises giving a personal variant a different name, so teammates aren’t affected.[^ccar-f-guide] It helps Elisa as well. If hers were called `release-notes`, it would replace the project’s skill for her.[^cc-skills] With `release-notes-pt` she has both.',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-only-his-menu',
            type: 'single',
            objective: 'choose-location',
            prompt: {
              es: 'En una cadena de heladerías, Tadeo creó el comando `/new-flavor` y avisó al equipo. Todos actualizaron su copia del repositorio. A él le aparece el comando y a los demás no. ¿Qué explica mejor la diferencia?',
              en: 'At a chain of ice cream shops, Tadeo created the `/new-flavor` command and told the team. Everyone updated their copy of the repository. He can see the command, and the others can’t. What best explains the difference?',
            },
            options: [
              {
                id: 'in-home-folder',
                text: {
                  es: 'El archivo está en la carpeta `~/.claude/commands/` de Tadeo, que git no copia.',
                  en: 'The file is in Tadeo’s `~/.claude/commands/` folder, which git doesn’t copy.',
                },
                correct: true,
                why: {
                  es: 'Esa carpeta acompaña a Tadeo en todos sus proyectos y no entra en el repositorio. Para que el equipo tenga el comando, el archivo va en `.claude/commands/` del proyecto, con un commit.',
                  en: 'That folder follows Tadeo to all his projects and isn’t part of the repository. For the team to have the command, the file goes in the project’s `.claude/commands/`, with a commit.',
                },
              },
              {
                id: 'copy-by-hand',
                text: {
                  es: 'El archivo está en `.claude/commands/`, y falta que cada persona lo copie en su carpeta.',
                  en: 'The file is in `.claude/commands/`, and each person still has to copy it to their folder.',
                },
                correct: false,
                why: {
                  es: 'Si estuviera ahí y con un commit, les habría llegado al actualizar. De esa carpeta nadie tiene que copiar nada.',
                  en: 'If it were there and committed, they would have received it when they updated. Nobody has to copy anything from that folder.',
                },
              },
              {
                id: 'not-in-claude-md',
                text: {
                  es: 'El `CLAUDE.md` del proyecto no menciona el comando, y sin eso queda oculto para los demás.',
                  en: 'The project’s `CLAUDE.md` doesn’t mention the command, so it stays hidden from the others.',
                },
                correct: false,
                why: {
                  es: 'Claude Code encuentra los comandos en sus carpetas. `CLAUDE.md` guarda instrucciones y no define comandos, así que mencionarlo no cambiaría nada.',
                  en: 'Claude Code finds commands in their folders. `CLAUDE.md` holds instructions and doesn’t define commands, so a mention would change nothing.',
                },
              },
              {
                id: 'no-description',
                text: {
                  es: 'El archivo no tiene `description`, y sin ella el menú solo lo muestra a quien lo creó.',
                  en: 'The file has no `description`, and without one the menu shows it only to its author.',
                },
                correct: false,
                why: {
                  es: 'El menú muestra el comando a toda persona que tenga el archivo, con `description` o sin ella. Quién lo recibe depende de la carpeta.',
                  en: 'The menu shows the command to anyone who has the file, with a `description` or without. Who gets it depends on the folder.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'always-or-sometimes',
      title: {
        es: 'CLAUDE.md es para todas las sesiones; una skill, para algunas',
        en: 'CLAUDE.md is for every session; a skill is for some of them',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Para no depender de que alguien recordara el comando, Saúl copió el procedimiento en `CLAUDE.md`, el archivo de instrucciones que Claude recibe en cada sesión. Desde ese día, Claude leía cómo escribir las notas hasta para cambiar el color de un botón. Cuando el equipo corrigió la skill, la copia de `CLAUDE.md` siguió como estaba.',
            en: 'So that nobody would have to remember the command, Saúl copied the procedure into `CLAUDE.md`, the file of instructions that Claude receives in every session. From that day on, Claude read how to write the notes even when it was changing the color of a button. When the team corrected the skill, the copy in `CLAUDE.md` stayed as it was.',
          },
        },
        {
          kind: 'text',
          body: {
            es: '`CLAUDE.md` se carga en todas las sesiones, y ahí van las normas que valen para todo el trabajo.[^ccar-f-guide] Una skill se carga cuando hace falta. Al empezar, Claude recibe su nombre y su descripción, y las instrucciones entran cuando usted o Claude la usan.[^cc-skills] Ahí va el procedimiento de una tarea concreta, como las notas de cada dos semanas.',
            en: '`CLAUDE.md` loads in every session, and it is the place for standards that hold for all the work.[^ccar-f-guide] A skill loads when it’s needed. At the start, Claude gets its name and description, and the instructions come in when you or Claude use it.[^cc-skills] That is where the procedure for one task goes, such as the notes every two weeks.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'También pasa al revés. El equipo tenía en una skill la norma de guardar los precios en centavos, que vale para todo el código. En las sesiones en que nadie la llamaba ni Claude la consideraba pertinente, los precios salían con decimales. Esa norma pasó a `CLAUDE.md`.',
            en: 'It goes wrong the other way around, too. The team kept a rule in a skill, “store prices in cents”, that holds for all the code. In sessions where nobody called it and Claude didn’t think it was relevant, prices came out with decimals. That rule moved to `CLAUDE.md`.',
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
            { es: 'Causa', en: 'Cause' },
            { es: 'Qué cambiar', en: 'What to change' },
          ],
          rows: [
            [
              {
                es: 'Solo su autor tiene el comando',
                en: 'Only its author has the command',
              },
              {
                es: 'Está en su `~/.claude/`',
                en: 'It is in their `~/.claude/`',
              },
              {
                es: 'Pasarlo a `.claude/` del proyecto, con un commit',
                en: 'Move it to the project’s `.claude/`, with a commit',
              },
            ],
            [
              {
                es: 'Después de una skill, Claude olvida lo hablado',
                en: 'After a skill runs, Claude forgets what was said',
              },
              {
                es: 'Lo que leyó llenó la conversación',
                en: 'What it read filled up the conversation',
              },
              {
                es: 'Agregar `context: fork`',
                en: 'Add `context: fork`',
              },
            ],
            [
              {
                es: 'Una skill ignora algo que usted dijo antes',
                en: 'A skill ignores something you said earlier',
              },
              {
                es: 'Se ejecuta aparte y no ve la conversación',
                en: 'It runs apart and can’t see the conversation',
              },
              {
                es: 'Decirlo en el argumento',
                en: 'Say it in the argument',
              },
            ],
            [
              {
                es: 'La gente olvida un dato al llamarla',
                en: 'People forget a value when they call it',
              },
              {
                es: 'Nada muestra qué espera',
                en: 'Nothing shows what it expects',
              },
              {
                es: 'Agregar `argument-hint` y decir qué hacer si falta',
                en: 'Add `argument-hint` and say what to do if it’s missing',
              },
            ],
            [
              {
                es: 'Una skill borra lo que no debía',
                en: 'A skill deletes something it shouldn’t',
              },
              {
                es: 'Su lista tiene herramientas que no necesita',
                en: 'Its list has tools it doesn’t need',
              },
              {
                es: 'Reducir `allowed-tools`',
                en: 'Shorten `allowed-tools`',
              },
            ],
            [
              {
                es: 'Cada sesión carga pasos que casi nunca se usan',
                en: 'Every session loads steps that are seldom used',
              },
              {
                es: 'El procedimiento está en `CLAUDE.md`',
                en: 'The procedure is in `CLAUDE.md`',
              },
              {
                es: 'Pasarlo a una skill',
                en: 'Move it to a skill',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Saúl borró su copia, y la siguiente entrega le tocó a él. Escribió `/release-notes v4.3` y siguió con un formulario de reservas, porque, en la terminal, una skill con `context: fork` trabaja en segundo plano.[^cc-skills] Cuando volvió a mirar, el borrador estaba en la conversación. Esa semana no llamó ningún camping.',
            en: 'Saúl deleted his copy, and the next release was his. He typed `/release-notes v4.3` and went on with a booking form, because, in the terminal, a skill with `context: fork` works in the background.[^cc-skills] The next time he looked, the draft was in the conversation. No campsites called that week.',
          },
        },
      ],
    },
  ],
  takeaways: [
    {
      es: 'Un comando o una skill para todo el equipo va en `.claude/commands/` o `.claude/skills/`, dentro del repositorio. Lo suyo va en las mismas carpetas de `~/.claude/`.',
      en: 'A command or skill for the whole team goes in `.claude/commands/` or `.claude/skills/`, inside the repository. Your own go in the same folders under `~/.claude/`.',
    },
    {
      es: 'Si cambia una skill del equipo a su gusto, guarde la variante en `~/.claude/skills/` con otro nombre.',
      en: 'If you adapt a team skill to your taste, keep the variant in `~/.claude/skills/` under another name.',
    },
    {
      es: '`context: fork` ejecuta la skill en un subagente, y a la conversación vuelve el resultado. Sirve para skills que leen mucho o exploran alternativas.',
      en: '`context: fork` runs a skill in a subagent, and the result comes back to the conversation. Use it for skills that read a lot or explore alternatives.',
    },
    {
      es: 'Una skill con `context: fork` no ve lo que usted habló con Claude. Lo de hoy va en el argumento, y lo que vale para todas las ejecuciones, en `SKILL.md`.',
      en: 'A skill with `context: fork` can’t see what you discussed with Claude. Today’s details go in the argument, and what holds for every run goes in `SKILL.md`.',
    },
    {
      es: '`argument-hint` muestra qué datos espera la skill. `allowed-tools` nombra las herramientas con las que trabaja: ponga solo las que necesita.',
      en: '`argument-hint` shows which values the skill expects. `allowed-tools` names the tools it works with: list only the ones it needs.',
    },
    {
      es: '`CLAUDE.md` se carga en cada sesión y guarda normas que valen para todo. Una skill guarda el procedimiento de una tarea y se carga cuando hace falta.',
      en: '`CLAUDE.md` loads in every session and holds standards that apply to everything. A skill holds the procedure for one task and loads when it’s needed.',
    },
  ],
  terms: [
    {
      id: 'slash-command',
      term: { es: 'comando', en: 'slash command' },
      definition: {
        es: 'Un mensaje guardado en un archivo, que se envía a Claude al escribir `/` y el nombre del archivo.',
        en: 'A message saved in a file, which you send to Claude by typing `/` and the name of the file.',
      },
    },
    {
      id: 'argument',
      term: { es: 'argumento', en: 'argument' },
      definition: {
        es: 'Lo que se escribe después del nombre de un comando o una skill, como `v4.2`. Ocupa el lugar de `$ARGUMENTS` en las instrucciones.',
        en: 'What you type after the name of a command or skill, such as `v4.2`. It takes the place of `$ARGUMENTS` in the instructions.',
      },
    },
    {
      id: 'skill',
      term: { es: 'skill', en: 'skill' },
      definition: {
        es: 'Una carpeta con instrucciones para una tarea, en un archivo `SKILL.md`, y otros archivos si hacen falta. Se carga cuando usted la llama o cuando Claude la considera pertinente.',
        en: 'A folder with the instructions for a task, in a file called `SKILL.md`, and other files if needed. It loads when you call it or when Claude finds it relevant.',
      },
    },
    {
      id: 'frontmatter',
      term: { es: 'frontmatter', en: 'frontmatter' },
      definition: {
        es: 'El bloque de ajustes al principio de un archivo, entre dos líneas de `---`. En una skill dice, por ejemplo, qué herramientas usa.',
        en: 'The block of settings at the top of a file, between two lines of `---`. In a skill it says, for example, which tools it uses.',
      },
    },
    {
      id: 'context-window',
      term: {
        es: 'ventana de contexto',
        en: 'context window',
      },
      definition: {
        es: 'Todo lo que el modelo puede tener presente al responder: instrucciones, conversación y archivos leídos. Tiene un límite.',
        en: 'Everything the model can keep in view when it answers: instructions, conversation and the files it has read. It has a limit.',
      },
    },
    {
      id: 'subagent',
      term: { es: 'subagente', en: 'subagent' },
      definition: {
        es: 'Un agente que hace una tarea en su propia ventana de contexto y devuelve el resultado a quien se la encargó.',
        en: 'An agent that does a task in its own context window and returns the result to whoever gave it the task.',
      },
    },
    {
      id: 'project-scope',
      term: {
        es: 'alcance de proyecto',
        en: 'project scope',
      },
      definition: {
        es: 'Vale para todo el que trabaja en un repositorio, porque el archivo está en él y viaja con git.',
        en: 'It applies to everyone who works in a repository, because the file is in it and travels with git.',
      },
    },
    {
      id: 'user-scope',
      term: {
        es: 'alcance de usuario',
        en: 'user scope',
      },
      definition: {
        es: 'Vale para una sola persona, en todos sus proyectos, porque el archivo está en su carpeta personal.',
        en: 'It applies to one person, in all their projects, because the file is in their home folder.',
      },
    },
  ],
  practice: [
    {
      id: 'practice-weekly-hours',
      type: 'single',
      objective: 'choose-location',
      prompt: {
        es: 'Una programadora de una agencia de traducción trabaja en tres repositorios. Cada viernes le pide a Claude Code un resumen de sus propias horas, con el mismo mensaje. Quiere un comando para eso en los tres, sin que les aparezca a sus compañeros. ¿Dónde lo guarda?',
        en: 'A developer at a translation agency works in three repositories. Every Friday she asks Claude Code for a summary of her own hours, with the same message. She wants a command for it in all three, without it showing up for her teammates. Where does she keep it?',
      },
      hint: {
        es: 'Cuente a cuántas personas les sirve y en cuántos proyectos.',
        en: 'Count how many people need it, and in how many projects.',
      },
      options: [
        {
          id: 'home-commands',
          text: {
            es: 'En `~/.claude/commands/`, dentro de su carpeta personal.',
            en: 'In `~/.claude/commands/`, inside her home folder.',
          },
          correct: true,
          why: {
            es: 'Esa carpeta vale para todos sus proyectos en esa computadora y no viaja con git. Un solo archivo le da el comando en los tres repositorios.',
            en: 'That folder applies to all her projects on that computer and doesn’t travel with git. One file gives her the command in all three repositories.',
          },
        },
        {
          id: 'each-repository',
          text: {
            es: 'En `.claude/commands/` de cada uno de los tres repositorios.',
            en: 'In `.claude/commands/` in each of the three repositories.',
          },
          correct: false,
          why: {
            es: 'Con git les llegaría a sus compañeros, y ella tendría tres copias que mantener. Es el lugar de un comando que le sirve a todo el equipo.',
            en: 'Git would deliver it to her teammates, and she would have three copies to maintain. That is the place for a command the whole team needs.',
          },
        },
        {
          id: 'busiest-repository',
          text: {
            es: 'En `.claude/commands/` del repositorio en el que más trabaja.',
            en: 'In `.claude/commands/` in the repository where she works most.',
          },
          correct: false,
          why: {
            es: 'Lo recibiría todo el equipo de ese repositorio, y a ella le faltaría en los otros dos.',
            en: 'Everyone in that repository would get it, and she wouldn’t have it in the other two.',
          },
        },
        {
          id: 'home-claude-md',
          text: {
            es: 'En el `~/.claude/CLAUDE.md` de su carpeta personal, como instrucción.',
            en: 'In the `~/.claude/CLAUDE.md` in her home folder, as an instruction.',
          },
          correct: false,
          why: {
            es: 'Ese texto se cargaría en todas sus sesiones, aunque el resumen se hace una vez por semana. Además, `CLAUDE.md` no crea comandos.',
            en: 'That text would load in all her sessions, although the summary happens once a week. Besides, `CLAUDE.md` doesn’t create commands.',
          },
        },
      ],
    },
    {
      id: 'practice-discarded-ideas',
      type: 'single',
      objective: 'isolate-output',
      prompt: {
        es: 'Un planetario usa una skill que propone doce maneras de organizar una pantalla, las compara y recomienda una. Después de ejecutarla, Claude mezcla en el código partes de las once ideas descartadas. La skill no necesita nada de lo hablado antes. ¿Qué cambio ataca la causa?',
        en: 'A planetarium uses a skill that proposes twelve ways to lay out a screen, compares them and recommends one. After it runs, Claude mixes pieces of the eleven discarded ideas into the code. The skill needs nothing from the earlier conversation. Which change addresses the cause?',
      },
      hint: {
        es: 'Piense dónde quedan escritas las once ideas que nadie eligió.',
        en: 'Think about where the eleven ideas nobody chose end up.',
      },
      options: [
        {
          id: 'fork-the-skill',
          text: {
            es: 'Agregar `context: fork` a la skill, para que a la conversación llegue solo la recomendada.',
            en: 'Add `context: fork` to the skill, so only the recommended one reaches the conversation.',
          },
          correct: true,
          why: {
            es: 'Un subagente escribe y compara las doce ideas en su propia ventana, y devuelve el resultado. Claude sigue con una sola idea delante.',
            en: 'A subagent writes and compares the twelve ideas in its own window, and returns the result. Claude goes on with a single idea in front of it.',
          },
        },
        {
          id: 'fewer-ideas',
          text: {
            es: 'Pedir en la skill tres ideas en lugar de doce, para que Claude tenga menos que mezclar.',
            en: 'Ask the skill for three ideas instead of twelve, so Claude has less to mix in.',
          },
          correct: false,
          why: {
            es: 'Dos ideas descartadas seguirían en la conversación, y el equipo tendría menos de donde elegir.',
            en: 'Two discarded ideas would still be in the conversation, and the team would have fewer to choose from.',
          },
        },
        {
          id: 'ask-to-forget',
          text: {
            es: 'Escribir en `CLAUDE.md` que Claude olvide las ideas que la skill haya descartado.',
            en: 'Write in `CLAUDE.md` that Claude must forget the ideas the skill has discarded.',
          },
          correct: false,
          why: {
            es: 'Una instrucción no borra lo que ya está en el contexto. Claude recibiría las once ideas otra vez en cada turno.',
            en: 'An instruction doesn’t erase what is already in the context. Claude would receive the eleven ideas again on every turn.',
          },
        },
        {
          id: 'read-only',
          text: {
            es: 'Poner `allowed-tools: Read` en la skill, para que sus ideas no lleguen al código.',
            en: 'Set `allowed-tools: Read` in the skill, so its ideas never get into the code.',
          },
          correct: false,
          why: {
            es: 'El código lo escribe Claude después, fuera de la skill. Las herramientas de la skill no cambian lo que queda en la conversación.',
            en: 'Claude writes the code afterward, outside the skill. The skill’s tools don’t change what stays in the conversation.',
          },
        },
      ],
    },
    {
      id: 'practice-what-to-type',
      type: 'single',
      objective: 'configure-frontmatter',
      prompt: {
        es: 'En una relojería en línea, la skill `/price-tag` escribe la etiqueta de precio de un reloj para un país. Las personas nuevas no saben qué poner después del nombre. Unas abren `SKILL.md` para averiguarlo, y otras la llaman sin nada y Claude supone el reloj y el país. ¿Qué cambio conviene?',
        en: 'At an online watch store, the `/price-tag` skill writes a watch’s price tag for one country. New people don’t know what to type after the name. Some open `SKILL.md` to find out, and others call it with nothing and Claude guesses the watch and the country. What should change?',
      },
      hint: {
        es: 'La persona tiene que ver los datos mientras escribe, y la skill tiene que saber qué hacer si aun así falta uno.',
        en: 'A person has to see the values while typing, and the skill has to know what to do if one is missing anyway.',
      },
      options: [
        {
          id: 'hint-and-rule',
          text: {
            es: 'Nombrar los dos datos en `argument-hint` e indicar en la skill que pida el que falte.',
            en: 'Name both values in `argument-hint`, and tell the skill to ask for a missing one.',
          },
          correct: true,
          why: {
            es: 'La pista aparece mientras se escribe el comando, y nadie tiene que abrir el archivo. La instrucción cubre los casos en que alguien no la mire.',
            en: 'The hint appears while the command is being typed, and nobody has to open the file. The instruction covers the times nobody looks at it.',
          },
        },
        {
          id: 'explain-in-description',
          text: {
            es: 'Explicar los dos datos en `description` y dejar que Claude deduzca el que no encuentre.',
            en: 'Explain both values in `description`, and let Claude work out the one it can’t find.',
          },
          correct: false,
          why: {
            es: 'Deducir un dato que falta es lo que hoy sale mal. `description` le dice a Claude para qué sirve la skill y cuándo usarla.',
            en: 'Working out a missing value is what goes wrong today. `description` tells Claude what the skill is for and when to use it.',
          },
        },
        {
          id: 'fixed-country',
          text: {
            es: 'Fijar en la skill el país donde más se vende y corregir a mano las etiquetas de los demás.',
            en: 'Fix the best-selling country in the skill, and correct the tags for the others by hand.',
          },
          correct: false,
          why: {
            es: 'Cada etiqueta de otro país saldría mal sin que nada avisara, y seguiría sin saberse qué reloj es. Un valor fijo sirve cuando casi siempre acierta y un error cuesta poco.',
            en: 'Every tag for another country would come out wrong with no warning, and the watch would still be unknown. A fixed value works when it is nearly always right and a mistake costs little.',
          },
        },
        {
          id: 'example-in-body',
          text: {
            es: 'Poner en las instrucciones de `SKILL.md` un ejemplo de cómo llamarla con los dos datos.',
            en: 'Put an example of how to call it with both values in the instructions in `SKILL.md`.',
          },
          correct: false,
          why: {
            es: 'Ese ejemplo lo recibe Claude, cuando la skill ya está en marcha. Quien escribe el comando no lo ve, a menos que abra el archivo, como hacen hoy algunos.',
            en: 'Claude is the one who gets that example, once the skill is already running. The person typing the command doesn’t see it unless they open the file, as some do today.',
          },
        },
      ],
    },
    {
      id: 'practice-optional-standards',
      type: 'single',
      objective: 'skill-or-claude-md',
      prompt: {
        es: 'El equipo de un viñedo guardó en la skill `/style` tres normas que valen para todo el código: nombres en inglés, pesos en gramos y fechas en UTC. En las sesiones en que nadie la llama, Claude guarda a veces los pesos en kilos. ¿Qué conviene hacer?',
        en: 'A vineyard’s team keeps three standards that apply to all its code in the `/style` skill: names in English, weights in grams and dates in UTC. In sessions where nobody calls it, Claude sometimes stores weights in kilos. What should the team do?',
      },
      hint: {
        es: '¿En cuántas sesiones hacen falta esas tres normas?',
        en: 'In how many sessions are those three standards needed?',
      },
      options: [
        {
          id: 'move-to-claude-md',
          text: {
            es: 'Pasar las tres normas al `CLAUDE.md` del proyecto, que llega a todas las sesiones.',
            en: 'Move the three standards to the project’s `CLAUDE.md`, which reaches every session.',
          },
          correct: true,
          why: {
            es: 'Lo que vale para todo el código tiene que estar presente sin que nadie lo pida. Una skill depende de que alguien la llame o de que Claude la considere pertinente.',
            en: 'What applies to all the code has to be there without anybody asking. A skill depends on someone calling it, or on Claude finding it relevant.',
          },
        },
        {
          id: 'remind-people',
          text: {
            es: 'Acordar con el equipo que cada sesión empiece escribiendo `/style`, y recordarlo cada semana.',
            en: 'Agree with the team to start each session by typing `/style`, with a weekly reminder.',
          },
          correct: false,
          why: {
            es: 'Funcionaría mientras nadie lo olvide, y ya se está olvidando. `CLAUDE.md` se carga sin que nadie haga nada.',
            en: 'It would work as long as nobody forgets, and people are already forgetting. `CLAUDE.md` loads without anyone doing anything.',
          },
        },
        {
          id: 'fork-standards',
          text: {
            es: 'Agregar `context: fork` a la skill, para que las normas no se pierdan en la conversación.',
            en: 'Add `context: fork` to the skill, so the standards don’t get lost in the conversation.',
          },
          correct: false,
          why: {
            es: 'Las normas irían a la ventana de un subagente sin tarea. La conversación donde se escribe el código seguiría sin ellas.',
            en: 'The standards would go to the window of a subagent with no task. The conversation where the code is written would still lack them.',
          },
        },
        {
          id: 'copy-to-homes',
          text: {
            es: 'Copiar la skill en la carpeta `~/.claude/skills/` de cada persona, para que todos la tengan.',
            en: 'Copy the skill to each person’s `~/.claude/skills/` folder, so that everyone has it.',
          },
          correct: false,
          why: {
            es: 'Ya la tienen todos, y el problema es que no siempre se carga. Con las copias, además, cada persona acabaría con una versión distinta.',
            en: 'Everyone has it already, and the trouble is that it doesn’t always load. With copies, each person would also end up with a different version.',
          },
        },
      ],
    },
    {
      id: 'practice-shortest-tool-list',
      type: 'single',
      objective: 'configure-frontmatter',
      prompt: {
        es: 'Una escuela de manejo prepara una skill que ejecuta las pruebas del proyecto con `npm test` y escribe un resumen en un archivo. No quiere aprobar cada paso a mano, ni que la skill tenga aprobado otro comando de la terminal. ¿Qué conviene poner en `allowed-tools`?',
        en: 'A driving school is preparing a skill that runs the project’s tests with `npm test` and writes a summary in a file. It doesn’t want to approve each step by hand, or to have any other terminal command approved for the skill. What should `allowed-tools` hold?',
      },
      hint: {
        es: 'Anote qué hace la skill y busque la lista que nombra eso y nada más.',
        en: 'Write down what the skill does, and look for the list that names that and nothing more.',
      },
      options: [
        {
          id: 'one-command',
          text: {
            es: '`Read`, `Write` y `Bash(npm test *)`',
            en: '`Read`, `Write` and `Bash(npm test *)`',
          },
          correct: true,
          why: {
            es: 'Nombra las dos herramientas de archivos y un solo comando, el que ejecuta las pruebas. Los demás comandos quedan fuera de la lista.',
            en: 'It names the two file tools and a single command, the one that runs the tests. Every other command stays off the list.',
          },
        },
        {
          id: 'all-commands',
          text: {
            es: '`Read`, `Write` y `Bash`, sin paréntesis',
            en: '`Read`, `Write` and `Bash`, with no parentheses',
          },
          correct: false,
          why: {
            es: '`Bash` sin paréntesis aprueba cualquier comando, también los que borran archivos. La escuela quiere uno solo.',
            en: '`Bash` without parentheses approves any command, including the ones that delete files. The school wants just one.',
          },
        },
        {
          id: 'files-only',
          text: {
            es: '`Read` y `Write`, sin `Bash`',
            en: '`Read` and `Write`, without `Bash`',
          },
          correct: false,
          why: {
            es: 'Deja fuera `npm test`, y sin ese comando aprobado la skill no puede terminar sola. Esta lista sirve para una skill que trabaja solo con archivos.',
            en: 'It leaves out `npm test`, and without that command approved the skill can’t finish on its own. This list suits a skill that works only with files.',
          },
        },
        {
          id: 'all-npm',
          text: {
            es: '`Read`, `Write` y `Bash(npm *)`',
            en: '`Read`, `Write` and `Bash(npm *)`',
          },
          correct: false,
          why: {
            es: 'El asterisco después de `npm` incluye también otros comandos, como `npm publish`, que publica un paquete. La skill solo necesita ejecutar las pruebas.',
            en: 'The asterisk after `npm` also takes in other commands, such as `npm publish`, which publishes a package. The skill only needs to run the tests.',
          },
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'quiz-three-checks-missing',
      type: 'single',
      objective: 'choose-location',
      prompt: {
        es: 'En una empresa de sorteos benéficos, la skill `/audit-draw` del repositorio revisa cada sorteo con ocho controles. En la computadora de Berta se ejecutan cinco. Ella tiene en `~/.claude/skills/` una versión más corta, con el mismo nombre, para sus borradores, y necesita usar las dos. ¿Qué conviene hacer?',
        en: 'At a company that runs charity raffles, the repository’s `/audit-draw` skill puts each draw through eight checks. On Berta’s computer, five of them run. She has a shorter version in `~/.claude/skills/`, with the same name, for her drafts, and she needs to use both. What should she do?',
      },
      options: [
        {
          id: 'rename-hers',
          text: {
            es: 'Darle otro nombre a la suya, por ejemplo `/audit-draw-draft`.',
            en: 'Give hers another name, for example `/audit-draw-draft`.',
          },
          correct: true,
          why: {
            es: 'Con el mismo nombre, la personal ocupa para Berta el lugar de la del proyecto, y por eso le faltan tres controles. Con otro nombre puede llamar a cualquiera de las dos.',
            en: 'With the same name, Berta’s personal skill takes the place of the project’s, so she misses three checks. With another name she can call either one.',
          },
        },
        {
          id: 'share-hers',
          text: {
            es: 'Pasar la suya a `.claude/skills/` del repositorio, junto a la común.',
            en: 'Move hers to `.claude/skills/` in the repository, next to the shared one.',
          },
          correct: false,
          why: {
            es: 'Ahí les llegaría a todos una versión que solo usa Berta. Y para estar junto a la común necesitaría de todos modos otro nombre.',
            en: 'There everyone would get a version that only Berta uses. And to sit next to the shared one, it would need another name anyway.',
          },
        },
        {
          id: 'shorten-shared',
          text: {
            es: 'Quitarle tres controles a la común, para que las dos revisen lo mismo.',
            en: 'Take three checks out of the shared one, so both check the same things.',
          },
          correct: false,
          why: {
            es: 'El equipo perdería tres controles por los borradores de una persona. La skill común está bien, y lo que choca es el nombre.',
            en: 'The team would lose three checks over one person’s drafts. The shared skill is fine, and what clashes is the name.',
          },
        },
        {
          id: 'explain-in-claude-md',
          text: {
            es: 'Explicar en su `~/.claude/CLAUDE.md` cuándo debe usarse cada una.',
            en: 'Explain in her `~/.claude/CLAUDE.md` when each one should be used.',
          },
          correct: false,
          why: {
            es: 'Las dos seguirían respondiendo a `/audit-draw`, y para Berta se ejecutaría la personal. Una instrucción no separa dos nombres iguales.',
            en: 'Both would still answer to `/audit-draw`, and for Berta the personal one would run. An instruction doesn’t separate two identical names.',
          },
        },
      ],
    },
    {
      id: 'quiz-delivery-letter',
      type: 'single',
      objective: 'choose-location',
      prompt: {
        es: 'Un astillero escribe con Claude Code una carta de entrega por cada barco. El procedimiento tiene instrucciones y una plantilla de dos páginas, y las cuatro personas que la preparan deben usar la misma versión. Se entregan tres barcos al año. ¿Dónde conviene guardarlo?',
        en: 'A shipyard uses Claude Code to write a delivery letter for each boat. The procedure has instructions and a two-page template, and the four people who prepare it must use the same version. Three boats are delivered a year. Where should it go?',
      },
      options: [
        {
          id: 'project-skill-folder',
          text: {
            es: 'En la carpeta `.claude/skills/delivery-letter/` del repositorio, con `SKILL.md` y la plantilla.',
            en: 'In the repository’s `.claude/skills/delivery-letter/` folder, with `SKILL.md` and the template.',
          },
          correct: true,
          why: {
            es: 'Una skill es una carpeta, así que la plantilla va junto a las instrucciones. Como viaja con el repositorio, una corrección les llega a las cuatro personas.',
            en: 'A skill is a folder, so the template goes next to the instructions. Since it travels with the repository, a correction reaches all four people.',
          },
        },
        {
          id: 'loose-file',
          text: {
            es: 'En el archivo `.claude/skills/delivery-letter.md` del repositorio, con la plantilla pegada al final.',
            en: 'In the repository’s `.claude/skills/delivery-letter.md` file, with the template pasted at the end.',
          },
          correct: false,
          why: {
            es: 'Claude Code busca ahí carpetas con un `SKILL.md` dentro, y un archivo suelto no se carga. Un archivo único funciona en `.claude/commands/`.',
            en: 'Claude Code looks there for folders with a `SKILL.md` inside, and a loose file doesn’t load. A single file works in `.claude/commands/`.',
          },
        },
        {
          id: 'each-home-folder',
          text: {
            es: 'En la carpeta `~/.claude/skills/delivery-letter/` de cada persona, con `SKILL.md` y la plantilla.',
            en: 'In each person’s `~/.claude/skills/delivery-letter/` folder, with `SKILL.md` and the template.',
          },
          correct: false,
          why: {
            es: 'Serían cuatro copias, y una corrección en una no llega a las demás. Esa carpeta es para lo que usa una sola persona.',
            en: 'That makes four copies, and a correction in one doesn’t reach the others. That folder is for what one person uses.',
          },
        },
        {
          id: 'inside-claude-md',
          text: {
            es: 'En el archivo `CLAUDE.md` del repositorio, con la plantilla completa en una sección propia.',
            en: 'In the repository’s `CLAUDE.md` file, with the whole template in a section of its own.',
          },
          correct: false,
          why: {
            es: 'Las cuatro tendrían la misma versión, pero todas las sesiones del año cargarían dos páginas que se usan tres veces.',
            en: 'All four would have the same version, but every session of the year would load two pages that get used three times.',
          },
        },
      ],
    },
    {
      id: 'quiz-which-skill-apart',
      type: 'single',
      objective: 'isolate-output',
      prompt: {
        es: 'El equipo de una plataforma de ajedrez tiene cuatro skills y quiere usar `context: fork` donde más ayude. ¿En cuál conviene?',
        en: 'The team behind a chess platform has four skills and wants to use `context: fork` where it helps most. Which one should get it?',
      },
      options: [
        {
          id: 'game-logs',
          text: {
            es: 'La que lee 400 registros de partidas y devuelve las cinco fallas más repetidas.',
            en: 'The one that reads 400 game logs and returns the five most common failures.',
          },
          correct: true,
          why: {
            es: 'Lee mucho, devuelve poco y no depende de lo hablado. A la conversación llegan cinco fallas, sin los 400 registros.',
            en: 'It reads a lot, returns a little and doesn’t depend on what was said. Five failures reach the conversation, without the 400 logs.',
          },
        },
        {
          id: 'agreed-tasks',
          text: {
            es: 'La que convierte en una lista de tareas lo que se acaba de acordar con Claude.',
            en: 'The one that turns what has just been agreed with Claude into a list of tasks.',
          },
          correct: false,
          why: {
            es: 'Su materia prima es la conversación, y un subagente empezaría sin verla. Esta debe ejecutarse donde ocurrió el acuerdo.',
            en: 'Its raw material is the conversation, and a subagent would start without seeing it. This one has to run where the agreement was made.',
          },
        },
        {
          id: 'code-standards',
          text: {
            es: 'La que reúne las normas de nombres que Claude sigue mientras escribe código.',
            en: 'The one that collects the naming rules Claude follows while it writes code.',
          },
          correct: false,
          why: {
            es: 'Son normas sin una tarea, así que el subagente no tendría qué hacer. Hacen falta en la conversación donde se escribe el código.',
            en: 'They are rules with no task, so the subagent would have nothing to do. They are needed in the conversation where the code gets written.',
          },
        },
        {
          id: 'screen-title',
          text: {
            es: 'La que cambia el título de una pantalla en un archivo de 20 líneas ya abierto.',
            en: 'The one that changes the title of a screen in a 20-line file that is already open.',
          },
          correct: false,
          why: {
            es: 'Lee muy poco, así que casi no hay nada que sacar de la conversación. Un subagente agregaría espera sin liberar espacio.',
            en: 'It reads very little, so there is hardly anything to keep out of the conversation. A subagent would add waiting without freeing up space.',
          },
        },
      ],
    },
    {
      id: 'quiz-ignored-folder',
      type: 'single',
      objective: 'isolate-output',
      prompt: {
        es: 'En un acuario, la skill `/find-unused` tiene `context: fork`: revisa 600 archivos y lista el código que nadie usa. Antes de llamarla, Irma le dijo a Claude que hoy dejara fuera `tanks/`, porque otra persona la está cambiando. La lista llegó llena de archivos de `tanks/`. ¿Qué conviene hacer?',
        en: 'At an aquarium, the `/find-unused` skill has `context: fork`: it goes through 600 files and lists the code nobody uses. Before calling it, Irma told Claude to leave out `tanks/` today, because someone else is changing it. The list came back full of files from `tanks/`. What should she do?',
      },
      options: [
        {
          id: 'say-in-argument',
          text: {
            es: 'Llamarla otra vez y decir en el argumento que deje fuera `tanks/`.',
            en: 'Call it again and say in the argument that it should leave out `tanks/`.',
          },
          correct: true,
          why: {
            es: 'El subagente recibe la skill y su argumento, sin la conversación. Como la excepción vale solo hoy, el argumento es su lugar.',
            en: 'The subagent receives the skill and its argument, without the conversation. Since the exception is only for today, it belongs in the argument.',
          },
        },
        {
          id: 'drop-the-fork',
          text: {
            es: 'Quitarle `context: fork` para que vea lo que ya se dijo en la sesión.',
            en: 'Take out `context: fork` so it can see what was already said in the session.',
          },
          correct: false,
          why: {
            es: 'Vería el aviso, pero la lectura de 600 archivos entraría en la conversación. Es un precio alto por pasarle un dato corto.',
            en: 'It would see the request, but reading 600 files would land in the conversation. That is a high price for passing on one short fact.',
          },
        },
        {
          id: 'repeat-in-chat',
          text: {
            es: 'Repetirle el aviso a Claude, con el motivo, y llamarla igual que antes.',
            en: 'Tell Claude again, with the reason, and call the skill the same way.',
          },
          correct: false,
          why: {
            es: 'El aviso volvería a quedarse en la conversación, que el subagente no recibe. Agregar el motivo no cambia eso.',
            en: 'The request would stay in the conversation again, and the subagent doesn’t get that. Adding the reason doesn’t change it.',
          },
        },
        {
          id: 'edit-the-skill',
          text: {
            es: 'Escribir en `SKILL.md` que la carpeta `tanks/` queda fuera de la revisión.',
            en: 'Write in `SKILL.md` that the `tanks/` folder is left out of the review.',
          },
          correct: false,
          why: {
            es: 'Arreglaría lo de hoy, y la carpeta seguiría sin revisarse cuando el cambio termine. En `SKILL.md` va lo que vale para todas las ejecuciones.',
            en: 'It would fix today’s list, and the folder would still be skipped once the change is done. `SKILL.md` is for what holds on every run.',
          },
        },
      ],
    },
    {
      id: 'quiz-three-requirements-one-skill',
      type: 'single',
      objective: 'configure-frontmatter',
      prompt: {
        es: 'Una revista de crucigramas prepara una skill con tres requisitos. Primero, que las 200 pistas que lee no llenen la conversación. Segundo, que quien la llame vea que espera un tema y un nivel. Tercero, que lea y escriba archivos sin pedir permiso cada vez, y sin ningún comando de la terminal aprobado. ¿Qué campos corresponden, en ese orden?',
        en: 'A crossword magazine is preparing a skill with three requirements. First, the 200 clues it reads must not fill up the conversation. Second, whoever calls it should see that it expects a topic and a level. Third, it should read and write files without asking each time, with no terminal command approved. Which fields fit, in that order?',
      },
      options: [
        {
          id: 'fork-hint-tools',
          text: {
            es: '`context: fork`, `argument-hint` y `allowed-tools: Read Write`',
            en: '`context: fork`, `argument-hint` and `allowed-tools: Read Write`',
          },
          correct: true,
          why: {
            es: 'El primero lleva la lectura a otra ventana, el segundo muestra los datos que espera la skill y el tercero nombra las herramientas con las que trabaja.',
            en: 'The first moves the reading to another window, the second shows the values the skill expects, and the third names the tools it works with.',
          },
        },
        {
          id: 'fork-description-bash',
          text: {
            es: '`context: fork`, `description` y `allowed-tools: Read Write Bash`',
            en: '`context: fork`, `description` and `allowed-tools: Read Write Bash`',
          },
          correct: false,
          why: {
            es: '`description` le sirve a Claude para decidir cuándo usar la skill, y no está hecha para mostrar los datos a quien escribe el comando. `Bash`, además, aprueba cualquier comando.',
            en: '`description` helps Claude decide when to use the skill, and it isn’t meant to show the values to whoever is typing the command. `Bash` also approves any command.',
          },
        },
        {
          id: 'tools-hint-fork',
          text: {
            es: '`allowed-tools: Read Write`, `argument-hint` y `context: fork`',
            en: '`allowed-tools: Read Write`, `argument-hint` and `context: fork`',
          },
          correct: false,
          why: {
            es: 'El primero y el tercero están cambiados. Limitar las herramientas no saca las pistas de la conversación, y `context: fork` no aprueba ninguna herramienta.',
            en: 'The first and the third are swapped. Limiting the tools doesn’t keep the clues out of the conversation, and `context: fork` doesn’t approve any tool.',
          },
        },
        {
          id: 'hint-description-tools',
          text: {
            es: '`argument-hint`, `description` y `allowed-tools: Read Write`',
            en: '`argument-hint`, `description` and `allowed-tools: Read Write`',
          },
          correct: false,
          why: {
            es: '`argument-hint` cumple el segundo requisito, y aquí ocupa el lugar del primero. Sin `context: fork`, las 200 pistas se quedarían en la conversación.',
            en: '`argument-hint` meets the second requirement, and here it sits in the place of the first. Without `context: fork`, the 200 clues would stay in the conversation.',
          },
        },
      ],
    },
    {
      id: 'quiz-fork-is-no-shield',
      type: 'single',
      objective: 'configure-frontmatter',
      prompt: {
        es: 'Una quesería tiene una skill que quita frases viejas de sus archivos de traducción. Tiene `context: fork` y `allowed-tools: Read Write Bash`. Su autor decía que trabajar aparte la hacía segura. Ayer borró con un comando una carpeta de traducciones en uso. ¿Qué explica el daño, y qué conviene cambiar?',
        en: 'A cheese maker has a skill that removes old phrases from its translation files. It has `context: fork` and `allowed-tools: Read Write Bash`. Its author used to say that running apart made it safe. Yesterday it ran a command that deleted a folder of translations in use. What explains the damage, and what should change?',
      },
      options: [
        {
          id: 'same-files',
          text: {
            es: 'Se separa la conversación, pero los archivos son los mismos. Hay que sacar `Bash` de la lista.',
            en: 'What runs apart is the conversation, and the files are the same. Take `Bash` off the list.',
          },
          correct: true,
          why: {
            es: 'El subagente tiene su propia ventana, pero trabaja en el mismo proyecto. Para quitar frases le basta con leer y escribir, y `Bash` le dejaba aprobado cualquier comando.',
            en: 'The subagent has its own window, but it works in the same project. Reading and writing are enough to remove phrases, and `Bash` left any command approved.',
          },
        },
        {
          id: 'blind-subagent',
          text: {
            es: 'El subagente no vio la conversación. Hay que quitar `context: fork` para que la tenga en cuenta.',
            en: 'The subagent didn’t see the conversation. Remove `context: fork` so it takes that into account.',
          },
          correct: false,
          why: {
            es: 'Dentro de la conversación tendría las mismas herramientas aprobadas, y el comando se habría ejecutado igual. Lo que sobra es `Bash`.',
            en: 'Inside the conversation it would have the same tools approved, and the command would have run just the same. What doesn’t belong is `Bash`.',
          },
        },
        {
          id: 'old-copy',
          text: {
            es: 'La skill trabajó con una copia vieja de los archivos. Hay que llamarla en una sesión nueva.',
            en: 'The skill worked on an old copy of the files. It should be called in a new session.',
          },
          correct: false,
          why: {
            es: '`context: fork` no hace ninguna copia de los archivos. En una sesión nueva trabajaría sobre los mismos, con los mismos permisos.',
            en: '`context: fork` doesn’t copy the files. In a new session it would work on the same ones, with the same permissions.',
          },
        },
        {
          id: 'missing-hint',
          text: {
            es: 'Nadie le dijo qué carpetas se usan. Hay que nombrarlas en `argument-hint` para protegerlas.',
            en: 'Nobody told it which folders are in use. Name them in `argument-hint` to protect them.',
          },
          correct: false,
          why: {
            es: '`argument-hint` es una pista para la persona que escribe el comando, y no protege ninguna carpeta. `Bash` seguiría en la lista.',
            en: '`argument-hint` is a hint for the person typing the command, and it doesn’t protect any folder. `Bash` would still be on the list.',
          },
        },
      ],
    },
    {
      id: 'quiz-what-leaves-claude-md',
      type: 'single',
      objective: 'skill-or-claude-md',
      prompt: {
        es: 'El `CLAUDE.md` de una joyería en línea pasó de 80 a 300 líneas. El equipo quiere dejar en él lo que hace falta en cualquier sesión. ¿Qué parte conviene pasar a una skill?',
        en: 'The `CLAUDE.md` of an online jewelry store went from 80 to 300 lines. The team wants to keep in it what any session needs. Which part should move to a skill?',
      },
      options: [
        {
          id: 'new-country-steps',
          text: {
            es: 'Los 14 pasos para abrir la tienda en otro país, que se siguen dos veces al año.',
            en: 'The 14 steps for opening the store in another country, followed twice a year.',
          },
          correct: true,
          why: {
            es: 'Es el procedimiento de una tarea concreta, y casi ninguna sesión lo necesita. En una skill, los pasos se cargan cuando alguien abre un país.',
            en: 'It is the procedure for one task, and hardly any session needs it. In a skill, the steps load when someone opens a country.',
          },
        },
        {
          id: 'rounding-rules',
          text: {
            es: 'Las reglas para redondear precios, que valen para todo el código de la tienda.',
            en: 'The rules for rounding prices, which apply to all of the store’s code.',
          },
          correct: false,
          why: {
            es: 'Valen para todo el código, así que deben estar aunque nadie las pida. En una skill faltarían en las sesiones que no la usan.',
            en: 'They apply to all the code, so they have to be there even if nobody asks. In a skill they would be missing from sessions that don’t use it.',
          },
        },
        {
          id: 'build-and-test',
          text: {
            es: 'Los comandos para compilar y ejecutar las pruebas, que se usan todos los días.',
            en: 'The commands for building the project and running the tests, used every day.',
          },
          correct: false,
          why: {
            es: 'Son un par de líneas que sirven en casi cualquier sesión. Sacarlas ahorra muy poco, y Claude dejaría de tenerlas a mano.',
            en: 'They are a couple of lines that help in nearly any session. Taking them out saves very little, and Claude would no longer have them at hand.',
          },
        },
        {
          id: 'folder-map',
          text: {
            es: 'La descripción de las carpetas, con la que Claude sabe dónde va cada cosa.',
            en: 'The description of the folders, which tells Claude where each thing belongs.',
          },
          correct: false,
          why: {
            es: 'Orienta a Claude en cualquier tarea, desde el primer mensaje. Es un dato del proyecto, y los pasos de una tarea son otra cosa.',
            en: 'It guides Claude in any task, from the first message. It is a fact about the project, which is different from the steps of a task.',
          },
        },
      ],
    },
    {
      id: 'quiz-two-copies',
      type: 'single',
      objective: 'skill-or-claude-md',
      prompt: {
        es: 'En una estación de esquí, los pasos para cerrar la temporada están en la skill `/close-season` y también en `CLAUDE.md`. Hace un mes alguien corrigió la skill. Ayer, Claude mezcló pasos de las dos versiones. La temporada se cierra una vez al año. ¿Qué conviene hacer para que no se repita?',
        en: 'At a ski resort, the steps for closing the season are in the `/close-season` skill and also in `CLAUDE.md`. A month ago someone corrected the skill. Yesterday, Claude mixed steps from both versions. The season closes once a year. What should the team do so it doesn’t happen again?',
      },
      options: [
        {
          id: 'keep-the-skill',
          text: {
            es: 'Borrar los pasos de `CLAUDE.md` y dejarlos en la skill, ya corregida.',
            en: 'Delete the steps from `CLAUDE.md` and keep them in the corrected skill.',
          },
          correct: true,
          why: {
            es: 'Con una sola copia no hay versiones que mezclar. Y la skill se carga el día del cierre, así que esos pasos no ocupan lugar el resto del año.',
            en: 'With a single copy there are no versions to mix. And the skill loads on the day of the closing, so its steps take up no room the rest of the year.',
          },
        },
        {
          id: 'sync-the-copy',
          text: {
            es: 'Copiar los pasos corregidos en `CLAUDE.md`, para que las dos versiones coincidan.',
            en: 'Copy the corrected steps into `CLAUDE.md`, so that the two versions match.',
          },
          correct: false,
          why: {
            es: 'Hoy quedarían iguales, y la próxima corrección volvería a separarlas. Todas las sesiones seguirían cargando pasos que se usan una vez al año.',
            en: 'They would match today, and the next correction would pull them apart again. Every session would still load steps that are used once a year.',
          },
        },
        {
          id: 'keep-claude-md',
          text: {
            es: 'Borrar la skill y dejar los pasos corregidos en `CLAUDE.md`, en una sección.',
            en: 'Delete the skill and keep the corrected steps in a section of `CLAUDE.md`.',
          },
          correct: false,
          why: {
            es: 'También deja una sola copia, pero se carga en todas las sesiones del año por un cierre. Un procedimiento así es lo que guarda bien una skill.',
            en: 'That leaves a single copy too, but it loads in every session of the year for the sake of one closing. A procedure like this is what a skill is good for.',
          },
        },
        {
          id: 'declare-priority',
          text: {
            es: 'Escribir en `CLAUDE.md` que, si hay diferencias, manda lo que diga la skill.',
            en: 'Write in `CLAUDE.md` that, if they differ, what the skill says comes first.',
          },
          correct: false,
          why: {
            es: 'Claude seguiría recibiendo las dos versiones y tendría que compararlas en cada paso. Es más seguro que reciba una.',
            en: 'Claude would still receive both versions and have to compare them at each step. It is safer to give it one.',
          },
        },
      ],
    },
  ],
  flashcards: [
    {
      id: 'card-team-command',
      front: {
        es: '¿Dónde va un comando que debe tener todo el equipo?',
        en: 'Where does a command for the whole team go?',
      },
      back: {
        es: 'En `.claude/commands/`, dentro del repositorio. Llega con git.',
        en: 'In `.claude/commands/`, inside the repository. Git delivers it.',
      },
    },
    {
      id: 'card-personal-variant',
      front: {
        es: 'Quiere su propia variante de una skill del equipo. ¿Dónde la crea y con qué nombre?',
        en: 'You want your own variant of a team skill. Where do you create it, and under what name?',
      },
      back: {
        es: 'En `~/.claude/skills/`, con otro nombre. El equipo no la recibe y usted conserva las dos.',
        en: 'In `~/.claude/skills/`, under another name. The team doesn’t get it, and you keep both.',
      },
    },
    {
      id: 'card-context-fork',
      front: {
        es: '¿Qué hace `context: fork` en una skill?',
        en: 'What does `context: fork` do in a skill?',
      },
      back: {
        es: 'La ejecuta en un subagente, con su propia ventana de contexto. A la conversación vuelve el resultado.',
        en: 'It runs it in a subagent, with its own context window. The result comes back to the conversation.',
      },
    },
    {
      id: 'card-when-to-fork',
      front: {
        es: '¿Qué dos clases de skill conviene ejecutar con `context: fork`?',
        en: 'Which two kinds of skill should run with `context: fork`?',
      },
      back: {
        es: 'Las que producen mucho texto, como analizar un repositorio, y las que exploran, como proponer alternativas.',
        en: 'Those that produce a lot of text, such as analyzing a codebase, and those that explore, such as proposing alternatives.',
      },
    },
    {
      id: 'card-what-fork-misses',
      front: {
        es: 'Una skill con `context: fork` ignoró algo que usted le dijo a Claude. ¿Por qué?',
        en: 'A skill with `context: fork` ignored something you told Claude. Why?',
      },
      back: {
        es: 'No ve la conversación. Dígalo en el argumento, o en `SKILL.md` si vale para todas las ejecuciones.',
        en: 'It can’t see the conversation. Say it in the argument, or in `SKILL.md` if it holds for every run.',
      },
    },
    {
      id: 'card-argument-hint',
      front: {
        es: 'El equipo olvida qué datos pide una skill. ¿Qué campo los muestra?',
        en: 'The team forgets which values a skill needs. Which field shows them?',
      },
      back: {
        es: '`argument-hint`. Escriba también en la skill qué hacer si falta uno.',
        en: '`argument-hint`. Also write in the skill what to do when one is missing.',
      },
    },
    {
      id: 'card-allowed-tools',
      front: {
        es: '¿En qué campo van las herramientas con las que trabaja una skill?',
        en: 'Which field holds the tools a skill works with?',
      },
      back: {
        es: 'En `allowed-tools`. Ponga solo las que necesita: `Read Write` si trabaja con archivos, sin `Bash`.',
        en: '`allowed-tools`. List only what it needs: `Read Write` if it works with files, without `Bash`.',
      },
    },
    {
      id: 'card-skill-or-claude-md',
      front: {
        es: '¿Qué va en `CLAUDE.md` y qué va en una skill?',
        en: 'What goes in `CLAUDE.md`, and what goes in a skill?',
      },
      back: {
        es: 'En `CLAUDE.md`, las normas que valen para todo: se cargan en cada sesión. En una skill, el procedimiento de una tarea, que se carga al usarla.',
        en: 'In `CLAUDE.md`, the standards that apply to everything: they load in every session. In a skill, the procedure for one task, which loads when it’s used.',
      },
    },
  ],
}
