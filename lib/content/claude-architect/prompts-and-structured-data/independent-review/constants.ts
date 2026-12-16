import type { Lesson } from '@/lib/content/schema'

export const INDEPENDENT_REVIEW: Lesson = {
  id: 'independent-review',
  title: {
    es: 'Quien escribió el código no es su mejor revisor',
    en: 'Whoever wrote the code isn’t its best reviewer',
  },
  summary: {
    es: 'Acompañe a Elías, que por la mañana le pide a Claude una calculadora de impuestos y por la tarde le pide que la revise. Al terminar sabrá preparar un revisor independiente, dividir una revisión grande en pasadas y usar la confianza de cada hallazgo para decidir quién lo mira.',
    en: 'Follow Elías, who asks Claude for a tax calculator in the morning and for a review of it in the afternoon. By the end you’ll be able to set up an independent reviewer, split a large review into passes, and use the confidence of each finding to decide who looks at it.',
  },
  minutes: 33,
  reviewed: '2026-12-16',
  objectives: [
    {
      id: 'explain-self-review',
      text: {
        es: 'Explicar por qué la sesión que escribió el código revisa peor sus propias decisiones.',
        en: 'Explain why the session that wrote the code is worse at reviewing its own decisions.',
      },
      tasks: ['4.6'],
      sections: ['same-session-approves'],
    },
    {
      id: 'set-up-independent-reviewer',
      text: {
        es: 'Preparar una instancia independiente: qué se le entrega y qué no debe recibir.',
        en: 'Set up an independent instance: what to hand it and what it should not receive.',
      },
      tasks: ['4.6'],
      sections: ['reviewer-without-the-history'],
    },
    {
      id: 'split-into-passes',
      text: {
        es: 'Dividir una revisión grande en una pasada por archivo y otra que siga los datos entre archivos.',
        en: 'Split a large review into one pass per file and another that follows the data across files.',
      },
      tasks: ['4.6'],
      sections: ['per-file-then-across'],
    },
    {
      id: 'route-by-confidence',
      text: {
        es: 'Usar la confianza de cada hallazgo para decidir si se publica o lo mira una persona.',
        en: 'Use the confidence of each finding to decide whether it gets posted or a person looks at it.',
      },
      tasks: ['4.6'],
      sections: ['confidence-beside-each-finding'],
    },
    {
      id: 'choose-the-change',
      text: {
        es: 'Reconocer por el síntoma qué parte de una revisión hay que cambiar.',
        en: 'Tell from the symptom which part of a review has to change.',
      },
      tasks: ['4.6'],
      sections: ['match-the-symptom'],
    },
  ],
  sections: [
    {
      id: 'same-session-approves',
      title: {
        es: 'La misma sesión vuelve a aprobar lo que decidió',
        en: 'The same session approves its own decision again',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Elías trabaja en una oficina de contadores. Una mañana, Claude Code le escribió en una sola sesión una calculadora de impuestos de ocho archivos. Por la tarde, antes de entregarla, Elías siguió en esa sesión y pidió una revisión. Fíjese en la razón que da Claude.',
            en: 'Elías works at an accounting firm. One morning, in a single session, Claude Code wrote him a tax calculator made of eight files. In the afternoon, before handing it over, Elías stayed in that session and asked for a review. Look at the reason Claude gives.',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'La petición de la tarde y la respuesta, en la misma sesión',
            en: 'The afternoon request and the answer, in the same session',
          },
          code: {
            es: `> Revise los ocho archivos
> y busque errores.

Revisé los ocho archivos y el
cálculo es correcto.
En rounding.py, cada línea del
impuesto se redondea por separado,
como decidimos esta mañana.
No encontré nada que corregir.`,
            en: `> Review the eight files
> and look for mistakes.

I reviewed the eight files and
the calculation is right.
In rounding.py, each line of the
tax is rounded on its own,
as we decided this morning.
I found nothing to fix.`,
          },
          highlight: [6, 7, 8],
        },
        {
          kind: 'text',
          body: {
            es: 'Los requisitos decían otra cosa: redondear solo el total. En la primera declaración de un cliente, el impuesto salió 3 pesos más alto. Claude había leído `rounding.py` y había visto el redondeo. Lo dio por bueno porque coincidía con la decisión de la mañana.',
            en: 'The requirements said something else: round only the total. On the first client’s return, the tax came out 3 pesos too high. Claude had read `rounding.py` and had seen the rounding. It accepted it because it matched the morning’s decision.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Una sesión conserva la conversación entera: lo que usted pidió, lo que Claude razonó y lo que decidió. Cuando revisa su propio código, lo lee con esas razones delante, y por eso es menos probable que dude de sus decisiones.[^ccar-f-guide] Esta [[self-review|revisión propia]] (self-review) puede atrapar descuidos y dejar pasar un error que nació de una idea equivocada.',
            en: 'A session keeps the whole conversation: what you asked for, what Claude reasoned and what it decided. When it reviews its own code, it reads it with those reasons in view, so it is less likely to question its decisions.[^ccar-f-guide] This kind of [[self-review|self-review]] (revisión propia) can catch slips and still miss a mistake that began as a wrong idea.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'En el laboratorio, cada fila es un archivo. Cada barra con número es una [[review-pass|pasada]] (pass), es decir, una lectura del código con un encargo concreto. Empiece con la sesión que escribió el código y pruebe las tres maneras de revisar. Después cambie quién revisa. Una de las opciones usa el razonamiento extendido (extended thinking), con el que Claude razona más antes de contestar. Siga el redondeo de `rounding.py` y busque la combinación que encuentra los cuatro problemas.',
            en: 'In the lab, each row is a file. Each numbered bar is a [[review-pass|pass]] (pasada), which is one reading of the code with a specific job. Start with the session that wrote the code and try the three ways to review. Then change who reviews. One of the options uses extended thinking (razonamiento extendido), in which Claude reasons for longer before it answers. Follow the rounding in `rounding.py` and look for the combination that finds all four problems.',
          },
        },
        {
          kind: 'lab',
          lab: {
            id: 'review-passes',
            files: [
              'input_form.py',
              'rounding.py',
              'rates.py',
              'brackets.py',
              'credits.py',
              'total.py',
              'receipt.py',
              'report.py',
            ],
            ways: ['all', 'files', 'both'],
            problems: [
              {
                id: 'negative-income',
                kind: 'local',
                files: ['input_form.py'],
                text: {
                  es: 'input_form.py acepta un ingreso negativo.',
                  en: 'input_form.py accepts a negative income.',
                },
              },
              {
                id: 'rounds-each-line',
                kind: 'assumed',
                files: ['rounding.py'],
                text: {
                  es: 'rounding.py redondea cada línea. Los requisitos piden redondear solo el total.',
                  en: 'rounding.py rounds every line. The requirements say to round only the total.',
                },
              },
              {
                id: 'rate-units',
                kind: 'between',
                files: ['rates.py', 'total.py'],
                text: {
                  es: 'rates.py da la tasa como 13 y total.py la espera como 0.13.',
                  en: 'rates.py gives the rate as 13, and total.py expects 0.13.',
                },
              },
              {
                id: 'bracket-limit',
                kind: 'local',
                files: ['brackets.py'],
                text: {
                  es: 'brackets.py no cobra nada si el ingreso cae justo en el límite de un tramo.',
                  en: 'brackets.py charges nothing when the income lands exactly on a bracket limit.',
                },
              },
            ],
            assumption: {
              es: 'Cada línea del impuesto se redondea por separado.',
              en: 'Each line of the tax is rounded on its own.',
            },
            finding: {
              es: 'Las pasadas resuelven la atención: cada archivo se lee bien y alguien mira cómo encajan. La sesión nueva resuelve otra cosa: como no conoce las razones de quien escribió el código, las pone en duda. Hicieron falta las dos.',
              en: 'The passes fix attention: every file is read well, and something checks how they fit. The new session fixes something else: it does not know the author’s reasons, so it questions them. It took both.',
            },
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Con las mismas nueve pasadas, la sesión que escribió el código encuentra tres problemas y una sesión nueva encuentra los cuatro. Pensar más no cambió nada, porque la idea del redondeo seguía en la conversación. El laboratorio simplifica: ahí, esa sesión nunca duda de su idea. En la realidad puede dudar, pero es menos probable.',
            en: 'With the same nine passes, the session that wrote the code finds three problems and a new session finds all four. Thinking more changed nothing, because the rounding idea was still in the conversation. The lab simplifies: in it, that session never questions its idea. In real life it may, but it is less likely to.',
          },
        },
      ],
    },
    {
      id: 'reviewer-without-the-history',
      title: {
        es: 'El revisor no debe heredar la conversación',
        en: 'The reviewer shouldn’t inherit the conversation',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Al día siguiente, Elías abrió una sesión nueva. Le dio el código, los requisitos y los tipos de error que debía buscar. No le contó cómo se había hecho la calculadora. Claude comparó `rounding.py` con los requisitos y avisó que el redondeo estaba mal.',
            en: 'The next day Elías opened a new session. He gave it the code, the requirements and the kinds of mistakes to look for. He didn’t tell it how the calculator had been made. Claude compared `rounding.py` with the requirements and reported that the rounding was wrong.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Esa sesión es una [[independent-instance|instancia independiente]] (independent instance). Puede ser el mismo modelo, siempre que empiece sin el razonamiento con el que se escribió el código. Para el examen, encuentra los problemas sutiles mejor que una instrucción de revisar el propio trabajo y mejor que el razonamiento extendido.[^ccar-f-guide] Esas dos alternativas siguen en la conversación original.',
            en: 'That session is an [[independent-instance|independent instance]] (instancia independiente). It can be the same model, as long as it starts without the reasoning that produced the code. For the exam, it finds subtle problems better than an instruction to review your own work, and better than extended thinking.[^ccar-f-guide] Those two alternatives stay in the original conversation.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Algunas formas de abrir una sesión traen el historial de la anterior. Antes de confiar en un revisor, averigüe qué recibe.',
            en: 'Some ways of opening a session bring along the history of the earlier one. Before you trust a reviewer, find out what it receives.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Qué recibe cada revisor y si sirve como revisor independiente',
            en: 'What each reviewer receives, and whether it works as an independent reviewer',
          },
          columns: [
            {
              es: 'Quién revisa',
              en: 'Who reviews',
            },
            {
              es: 'Qué recibe',
              en: 'What it receives',
            },
            {
              es: '¿Sirve?',
              en: 'Works?',
            },
          ],
          rows: [
            [
              {
                es: 'La misma sesión, con «revise su trabajo»',
                en: 'The same session, told “review your work”',
              },
              {
                es: 'Toda la conversación',
                en: 'The whole conversation',
              },
              {
                es: 'No',
                en: 'No',
              },
            ],
            [
              {
                es: '`--continue` o `--resume`',
                en: '`--continue` or `--resume`',
              },
              {
                es: 'La conversación que se retoma, completa[^cc-sessions]',
                en: 'The resumed conversation, complete[^cc-sessions]',
              },
              {
                es: 'No',
                en: 'No',
              },
            ],
            [
              {
                es: 'Una bifurcación, con `--fork-session`',
                en: 'A fork, with `--fork-session`',
              },
              {
                es: 'Una copia de esa conversación[^cc-sessions]',
                en: 'A copy of that conversation[^cc-sessions]',
              },
              {
                es: 'No',
                en: 'No',
              },
            ],
            [
              {
                es: 'Un `claude -p` nuevo',
                en: 'A new `claude -p`',
              },
              {
                es: 'Su encargo, lo que usted le entregue y `CLAUDE.md`[^cc-headless]',
                en: 'Its instructions, what you hand it and `CLAUDE.md`[^cc-headless]',
              },
              {
                es: 'Sí',
                en: 'Yes',
              },
            ],
            [
              {
                es: 'Un subagente (subagent) con contexto propio',
                en: 'A subagent (subagente) with its own context',
              },
              {
                es: 'El encargo que se le escribe y, casi siempre, `CLAUDE.md`[^cc-sub-agents]',
                en: 'The brief written for it and, in most cases, `CLAUDE.md`[^cc-sub-agents]',
              },
              {
                es: 'Sí',
                en: 'Yes',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'El encargo también puede llevar la idea equivocada. Si incluye un resumen en el que la sesión que escribió el código explica qué hizo y por qué, el revisor parte otra vez de esas razones. Entréguele el código, los requisitos y los criterios. Para comprobar un resultado no necesita la historia de cómo se hizo.[^eng-when-multi-agent] Hoy, el comando `/code-review` trabaja así: revisa los cambios en un subagente que no ha visto la conversación.[^cc-code-review-local]',
            en: 'The brief can carry the wrong idea too. If it includes a summary in which the session that wrote the code explains what it did and why, the reviewer starts from those reasons again. Hand it the code, the requirements and the criteria. To check a result, it doesn’t need the history of how it was made.[^eng-when-multi-agent] Today the `/code-review` command works this way: it reviews the changes in a subagent that hasn’t seen the conversation.[^cc-code-review-local]',
          },
        },
        {
          kind: 'callout',
          tone: 'exam',
          title: {
            es: 'La revisión propia ayuda mientras se escribe',
            en: 'Self-review helps while the code is being written',
          },
          body: {
            es: 'En el examen, la instancia independiente es la respuesta para juzgar un trabajo terminado.[^ccar-f-guide] En su trabajo, pedirle a Claude que compruebe lo que acaba de hacer también sirve para atrapar descuidos.[^api-prompting-best-practices] Con Claude Opus 5, la documentación aconseja quitar esa instrucción, porque el modelo ya se revisa sin que se lo pidan.[^api-prompting-opus-5]',
            en: 'On the exam, the independent instance is the answer for judging finished work.[^ccar-f-guide] At work, asking Claude to check what it has just done is also useful for catching slips.[^api-prompting-best-practices] With Claude Opus 5, the documentation advises removing that instruction, because the model already checks itself without being asked.[^api-prompting-opus-5]',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-forked-reviewer',
            type: 'single',
            objective: 'set-up-independent-reviewer',
            prompt: {
              es: 'Globos Cirro organiza vuelos en globo. Para revisar el código que escribió Claude, el equipo bifurca esa sesión con `--fork-session` y le pide a la copia que busque errores. La copia lee los requisitos, que permiten volar con viento de hasta 15 km/h. Aun así, aprueba un límite de 25. ¿Qué lo explica mejor?',
              en: 'Globos Cirro runs hot-air balloon flights. To review the code Claude wrote, the team forks that session with `--fork-session` and asks the copy to look for mistakes. The copy reads the requirements, which allow flights in winds of up to 15 km/h. Even so, it approves a limit of 25. What best explains it?',
            },
            options: [
              {
                id: 'copy-has-the-history',
                text: {
                  es: 'La copia conserva la conversación en la que Claude eligió ese límite.',
                  en: 'The copy keeps the conversation in which Claude chose that limit.',
                },
                correct: true,
                why: {
                  es: 'Bifurcar copia la conversación entera, así que la copia empieza con las razones por las que 25 parecía bien. Es menos probable que las ponga en duda que una sesión nueva con el código y los requisitos.',
                  en: 'Forking copies the whole conversation, so the copy starts with the reasons why 25 seemed fine. It is less likely to question them than a new session with the code and the requirements.',
                },
              },
              {
                id: 'same-model',
                text: {
                  es: 'La copia usa el mismo modelo, y un buen revisor tiene que ser otro distinto.',
                  en: 'The copy uses the same model, and a good reviewer has to be a different one.',
                },
                correct: false,
                why: {
                  es: 'El mismo modelo puede ser independiente si empieza sin esa conversación. Un modelo distinto que recibiera la copia también partiría de las razones de quien escribió.',
                  en: 'The same model can be independent if it starts without that conversation. A different model that received the copy would also start from the author’s reasons.',
                },
              },
              {
                id: 'too-little-thinking',
                text: {
                  es: 'La copia razonó poco, y con razonamiento extendido habría visto la diferencia.',
                  en: 'The copy reasoned too little, and extended thinking would have shown the difference.',
                },
                correct: false,
                why: {
                  es: 'Pensar más sobre la misma conversación parte de la misma idea. Para el examen, una instancia independiente encuentra estos errores mejor que el razonamiento extendido.',
                  en: 'Thinking more over the same conversation starts from the same idea. For the exam, an independent instance finds these mistakes better than extended thinking.',
                },
              },
              {
                id: 'copy-lost-context',
                text: {
                  es: 'La copia empieza vacía y no sabe por qué se escribió el código de esa manera.',
                  en: 'The copy starts empty and doesn’t know why the code was written that way.',
                },
                correct: false,
                why: {
                  es: 'Una bifurcación empieza con el historial completo. La que empieza vacía es una sesión nueva, y por eso hay que entregarle los requisitos.',
                  en: 'A fork starts with the full history. The one that starts empty is a new session, which is why you have to hand it the requirements.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'per-file-then-across',
      title: {
        es: 'Una pasada por archivo y otra entre archivos',
        en: 'One pass per file, then one across files',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'La sesión nueva encontró el redondeo, pero había leído los ocho archivos de una vez. Comentó a fondo los dos primeros y no dijo nada de `brackets.py`, donde un ingreso que cae justo en el límite de un tramo no pagaba impuesto.',
            en: 'The new session found the rounding, but it had read all eight files at once. It commented on the first two in depth and said nothing about `brackets.py`, where an income landing exactly on a bracket limit paid no tax.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Cuando una sola pasada cubre muchos archivos, la atención se reparte y algunos apenas reciben una mirada. Es la [[attention-dilution|dilución de la atención]] (attention dilution). También produce hallazgos que se contradicen: la revisión marca un código como error en un archivo y aprueba el mismo código en otro.[^ccar-f-guide] Una ventana de contexto (context window) más grande no lo corrige: caben más archivos, pero la atención se sigue repartiendo entre todos.[^ccar-f-guide]',
            en: 'When a single pass covers many files, attention gets spread out and some of them barely get a glance. This is [[attention-dilution|attention dilution]] (dilución de la atención). It also produces findings that contradict each other: the review marks some code as a mistake in one file and approves the same code in another.[^ccar-f-guide] A larger context window (ventana de contexto) doesn’t fix it: more files fit, but attention is still spread across all of them.[^ccar-f-guide]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La revisión se divide en dos partes. Una pasada por archivo busca errores locales, los que se ven leyendo solo ese archivo. Después, una [[integration-pass|pasada de integración]] (integration pass) sigue los datos de un archivo a otro.[^ccar-f-guide] En la calculadora, `rates.py` entregaba la tasa como 13 y `total.py` la esperaba como 0.13. Cada archivo, leído solo, parecía correcto.',
            en: 'The review is split into two parts. One pass per file looks for local mistakes, the ones you can see by reading only that file. Then an [[integration-pass|integration pass]] (pasada de integración) follows the data from one file to another.[^ccar-f-guide] In the calculator, `rates.py` returned the rate as 13 and `total.py` expected 0.13. Each file, read alone, looked correct.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Este es el script de Elías. Las líneas 5 a 10 revisan cada archivo en su propia sesión. Las líneas 13 a 15 abren otra, que recibe todos los cambios y los hallazgos anteriores, con un encargo distinto. Los requisitos y los tipos de error que interesan están en `requirements.md`, y cada sesión los recibe con `--append-system-prompt-file`.[^cc-cli-reference]',
            en: 'This is Elías’s script. Lines 5 to 10 review each file in a session of its own. Lines 13 to 15 open another one, which receives all the changes and the earlier findings, with a different job. The requirements and the kinds of mistakes that matter are in `requirements.md`, and each session receives them through `--append-system-prompt-file`.[^cc-cli-reference]',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'Una revisión por archivo y una entre archivos',
            en: 'One review per file and one across files',
          },
          code: {
            es: `range=origin/main...HEAD
: > findings.txt

# Por archivo: errores locales
git diff --name-only "$range" | while IFS= read -r file; do
  git diff "$range" -- "$file" \\
    | claude -p "Busque errores locales en este archivo." \\
      --append-system-prompt-file ./requirements.md \\
      >> findings.txt
done

# Entre archivos: unidades, formatos y nombres que no coinciden
{ git diff "$range"; cat findings.txt; } \\
  | claude -p "Siga cada dato de un archivo a otro." \\
    --append-system-prompt-file ./requirements.md`,
            en: `range=origin/main...HEAD
: > findings.txt

# Per file: local mistakes
git diff --name-only "$range" | while IFS= read -r file; do
  git diff "$range" -- "$file" \\
    | claude -p "Look for local mistakes in this file." \\
      --append-system-prompt-file ./requirements.md \\
      >> findings.txt
done

# Across files: units, formats and names that don't match
{ git diff "$range"; cat findings.txt; } \\
  | claude -p "Follow each value from one file to another." \\
    --append-system-prompt-file ./requirements.md`,
          },
          highlight: [7, 14],
        },
        {
          kind: 'text',
          body: {
            es: 'Hay dos atajos que no corrigen la causa. Exigir pull requests más pequeñas le pasa el trabajo al equipo. Publicar solo los hallazgos que se repiten en varias revisiones completas esconde errores reales que una sola de ellas alcanzó a ver.[^ccar-f-guide]',
            en: 'Two shortcuts leave the cause in place. Requiring smaller pull requests hands the work to the team. Posting only the findings that repeat across several complete reviews hides real mistakes that just one of them managed to see.[^ccar-f-guide]',
          },
        },
      ],
    },
    {
      id: 'confidence-beside-each-finding',
      title: {
        es: 'La confianza dice quién mira cada hallazgo',
        en: 'Confidence says who looks at each finding',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Las nueve pasadas dejaron 26 hallazgos (findings), entre ellos varias falsas alarmas. Elías no podía comprobarlos todos esa tarde. Agregó una [[verification-pass|pasada de verificación]] (verification pass): Claude vuelve al código con cada hallazgo, mira si el problema existe y escribe al lado cuánta confianza tiene.[^ccar-f-guide] Compare los dos números de este resultado.',
            en: 'The nine passes left 26 findings (hallazgos), several of them false alarms. Elías couldn’t check them all that afternoon. He added a [[verification-pass|verification pass]] (pasada de verificación): Claude goes back to the code with each finding, sees whether the problem is there, and writes its confidence beside it.[^ccar-f-guide] Compare the two numbers in this result.',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'Dos hallazgos después de la verificación',
            en: 'Two findings after the verification',
          },
          code: {
            es: `[
  {
    "file": "total.py",
    "issue": "Espera la tasa como 0.13 y recibe 13.",
    "confidence": 0.95,
    "reason": "rates.py devuelve 13 en la línea 12."
  },
  {
    "file": "receipt.py",
    "issue": "El recibo podría salir sin fecha.",
    "confidence": 0.4,
    "reason": "No encontré dónde se llena la fecha."
  }
]`,
            en: `[
  {
    "file": "total.py",
    "issue": "Expects the rate as 0.13 and receives 13.",
    "confidence": 0.95,
    "reason": "rates.py returns 13 on line 12."
  },
  {
    "file": "receipt.py",
    "issue": "The receipt might come out with no date.",
    "confidence": 0.4,
    "reason": "I couldn't find where the date is filled in."
  }
]`,
          },
          highlight: [5, 11],
        },
        {
          kind: 'text',
          body: {
            es: 'Con ese número, un programa hace el [[review-routing|reparto de la revisión]] (review routing). Los hallazgos de confianza alta se publican en la pull request. Los de confianza baja van a una persona, que decide si son reales. Borrarlos sería un error, porque una confianza baja solo dice que el revisor duda, y la duda puede ser sobre algo grave.',
            en: 'With that number, a program does the [[review-routing|review routing]] (reparto de la revisión). High-confidence findings get posted on the pull request. Low-confidence ones go to a person, who decides whether they are real. Deleting them would be a mistake, because low confidence only says that the reviewer has doubts, and the doubt may be about something serious.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La revisión sigue necesitando criterios. Ellos dicen qué debe informar Claude, y la confianza dice quién mira cada hallazgo. Pedir «solo hallazgos de confianza alta» no explica qué es un problema.[^ccar-f-guide]',
            en: 'The review still needs criteria. They say what Claude should report, and the confidence says who looks at each finding. Asking for “only high-confidence findings” doesn’t explain what a problem is.[^ccar-f-guide]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Falta saber qué número es alto. Lo pone el propio modelo, y un 0.9 puede no acertar nueve de cada diez veces. Para [[calibrate|calibrar]] (calibrate) la confianza, tome hallazgos que su equipo ya juzgó y compare cada número con lo que resultó cierto. Está calibrada si, entre los que llevan 0.8, cerca del 80% son reales.[^paper-sklearn-calibration] El límite para publicar sale de esa comparación.',
            en: 'You still need to know which number counts as high. The model sets it on its own, and a 0.9 may not be right nine times out of ten. To [[calibrate|calibrate]] (calibrar) the confidence, take findings your team has already judged and compare each number with what turned out to be true. It is calibrated if about 80% of the ones marked 0.8 are real.[^paper-sklearn-calibration] The threshold for posting comes from that comparison.',
          },
        },
        {
          kind: 'callout',
          tone: 'careful',
          title: {
            es: 'La confianza y la gravedad miden cosas distintas',
            en: 'Confidence and severity measure different things',
          },
          body: {
            es: 'La confianza dice qué tan probable es que el hallazgo sea real. La gravedad (severity) dice cuánto daño haría. Un 0.4 sobre el total del impuesto necesita una persona antes que un 0.95 sobre un texto mal alineado.',
            en: 'Confidence says how likely the finding is to be real. Severity (gravedad) says how much harm it would do. A 0.4 about the tax total needs a person sooner than a 0.95 about a misaligned label.',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-threshold-by-eye',
            type: 'single',
            objective: 'route-by-confidence',
            prompt: {
              es: 'Carruseles Abril revisa su código con Claude y recibe unos 70 hallazgos al día. Una persona alcanza a mirar 25. El script publica, sin que nadie los mire, los que tienen una confianza de 0.9 o más, un límite elegido a ojo. De los últimos 40 publicados, 17 eran falsos. ¿Qué conviene hacer primero?',
              en: 'Carruseles Abril reviews its code with Claude and gets about 70 findings a day. One person can look at 25. The script posts the ones with a confidence of 0.9 or more without anybody looking, a threshold somebody picked by eye. Of the last 40 posted, 17 were false. What should the team do first?',
            },
            options: [
              {
                id: 'compare-with-judged',
                text: {
                  es: 'Comparar la confianza con hallazgos ya juzgados y fijar el límite con eso.',
                  en: 'Compare it with findings already judged, and set the threshold from that.',
                },
                correct: true,
                why: {
                  es: 'Nadie sabe todavía qué significa un 0.9 en esta revisión. Los hallazgos que una persona ya juzgó muestran desde qué número acierta, y ahí va el límite.',
                  en: 'Nobody knows yet what a 0.9 means in this review. The findings a person has already judged show from which number it gets things right, and that is where the threshold goes.',
                },
              },
              {
                id: 'raise-by-eye',
                text: {
                  es: 'Subir el límite a 0.95 y seguir publicando sin mirar los que lo alcancen.',
                  en: 'Raise the threshold to 0.95 and keep posting the ones that reach it unseen.',
                },
                correct: false,
                why: {
                  es: 'Otro número elegido a ojo tiene el mismo problema. Los falsos pueden llevar 0.97, y el equipo lo sabría después de publicarlos.',
                  en: 'Another number picked by eye has the same problem. The false ones may be marked 0.97, and the team would find out after posting them.',
                },
              },
              {
                id: 'ask-for-strictness',
                text: {
                  es: 'Pedirle a Claude que reserve el 0.9 para los hallazgos que vea muy seguros.',
                  en: 'Ask Claude to keep 0.9 for the findings that it considers very certain.',
                },
                correct: false,
                why: {
                  es: 'La instrucción puede cambiar los números, pero nadie sabría si los nuevos aciertan más. Para saberlo haría falta la misma comparación.',
                  en: 'The instruction may change the numbers, but nobody would know whether the new ones are right more often. Finding out would take the same comparison.',
                },
              },
              {
                id: 'person-reads-all',
                text: {
                  es: 'Dejar de usar la confianza y enviar todos los hallazgos a la persona.',
                  en: 'Stop using the confidence and send all of the findings to the person.',
                },
                correct: false,
                why: {
                  es: 'Llegan 70 al día y la persona mira 25. Los otros 45 quedarían sin revisar, y nada diría cuáles conviene mirar antes.',
                  en: 'There are 70 a day and the person looks at 25. The other 45 would go unchecked, with nothing to say which ones to look at first.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'match-the-symptom',
      title: {
        es: 'El síntoma dice qué parte cambiar',
        en: 'The symptom tells you which part to change',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'La semana siguiente, Elías hizo otra calculadora de ocho archivos con el proceso completo. Claude la escribió en una sesión, nueve instancias nuevas hicieron las pasadas y otra verificó los hallazgos. Cada parte corrige un fallo distinto, y el síntoma muestra cuál falta.',
            en: 'The following week, Elías built another eight-file calculator with the whole process. Claude wrote it in one session, nine new instances did the passes, and another one verified the findings. Each part fixes a different failure, and the symptom shows which one is missing.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Del síntoma al cambio',
            en: 'From the symptom to the change',
          },
          columns: [
            {
              es: 'Síntoma',
              en: 'Symptom',
            },
            {
              es: 'Causa',
              en: 'Cause',
            },
            {
              es: 'Qué cambiar',
              en: 'What to change',
            },
          ],
          rows: [
            [
              {
                es: 'La revisión aprueba una decisión equivocada y repite sus razones',
                en: 'The review approves a wrong decision and repeats the reasons for it',
              },
              {
                es: 'El revisor conserva el razonamiento de quien escribió el código',
                en: 'The reviewer keeps the author’s reasoning',
              },
              {
                es: 'Una instancia nueva, con el código y los requisitos',
                en: 'A new instance, with the code and the requirements',
              },
            ],
            [
              {
                es: 'Unos archivos reciben mucho detalle y otros casi nada, o los comentarios se contradicen',
                en: 'Some files get a lot of detail and others almost none, or the comments contradict each other',
              },
              {
                es: 'Una sola pasada atiende demasiados archivos',
                en: 'A single pass covers too many files',
              },
              {
                es: 'Una pasada por archivo',
                en: 'One pass per file',
              },
            ],
            [
              {
                es: 'Cada archivo está bien y juntos fallan',
                en: 'Each file is fine and together they fail',
              },
              {
                es: 'Nadie sigue los datos entre archivos',
                en: 'Nothing follows the data across files',
              },
              {
                es: 'Una pasada de integración',
                en: 'An integration pass',
              },
            ],
            [
              {
                es: 'Hay más hallazgos de los que el equipo puede comprobar',
                en: 'There are more findings than the team can check',
              },
              {
                es: 'Nada distingue los seguros de los dudosos',
                en: 'Nothing separates the certain ones from the doubtful ones',
              },
              {
                es: 'Una pasada de verificación, con confianza en cada hallazgo',
                en: 'A verification pass, with a confidence on each finding',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Quién revisa y cómo se divide la revisión son dos decisiones distintas. En el laboratorio, la sesión que escribió el código siguió aprobando el redondeo con nueve pasadas, y la sesión nueva, con una sola, no vio el error de `brackets.py`. Si el cambio toca un solo archivo y ningún otro usa lo que cambió, no hay nada que integrar y basta con una pasada de una instancia nueva.',
            en: 'Who reviews and how the review is split are two separate decisions. In the lab, the session that wrote the code kept approving the rounding with nine passes, and the new session, with just one, missed the mistake in `brackets.py`. If the change touches a single file and no other file uses what changed, there is nothing to integrate, and one pass by a new instance is enough.',
          },
        },
      ],
    },
  ],
  takeaways: [
    {
      es: 'La sesión que escribió el código conserva sus razones, y es menos probable que las ponga en duda.',
      en: 'The session that wrote the code keeps its reasons, and is less likely to question them.',
    },
    {
      es: 'Una instancia independiente recibe el código, los requisitos y los criterios, sin la conversación ni las explicaciones de quien lo escribió.',
      en: 'An independent instance receives the code, the requirements and the criteria, without the conversation or the author’s explanations.',
    },
    {
      es: 'Pedir una revisión en la misma sesión, usar el razonamiento extendido (extended thinking) o bifurcar la sesión deja el razonamiento original delante del revisor.',
      en: 'Asking for a review in the same session, using extended thinking or forking the session leaves the original reasoning in front of the reviewer.',
    },
    {
      es: 'Una pasada por archivo busca errores locales. Una pasada de integración sigue los datos entre archivos.',
      en: 'One pass per file looks for local mistakes. An integration pass follows the data across files.',
    },
    {
      es: 'Una ventana de contexto más grande no corrige la dilución de la atención: caben más archivos, pero la atención se sigue repartiendo entre todos.',
      en: 'A larger context window doesn’t fix attention dilution: more files fit, but attention is still spread across all of them.',
    },
    {
      es: 'La confianza va al lado de cada hallazgo y decide quién lo mira. El límite se fija con hallazgos que personas ya juzgaron.',
      en: 'Confidence goes beside each finding and decides who looks at it. The threshold is set with findings that people have already judged.',
    },
  ],
  terms: [
    {
      id: 'self-review',
      term: {
        es: 'revisión propia',
        en: 'self-review',
      },
      definition: {
        es: 'Revisión que hace la misma sesión que produjo el trabajo, con toda la conversación y sus razones delante.',
        en: 'A review done by the same session that produced the work, with the whole conversation and its reasons in view.',
      },
    },
    {
      id: 'independent-instance',
      term: {
        es: 'instancia independiente',
        en: 'independent instance',
      },
      definition: {
        es: 'Una ejecución aparte de Claude, que empieza sin el razonamiento de quien hizo el trabajo. Recibe el resultado, los requisitos y los criterios.',
        en: 'A separate run of Claude that starts without the reasoning of whoever did the work. It receives the result, the requirements and the criteria.',
      },
    },
    {
      id: 'review-pass',
      term: {
        es: 'pasada',
        en: 'pass',
      },
      definition: {
        es: 'Una lectura del código con un encargo concreto. Una revisión puede tener varias.',
        en: 'One reading of the code with a specific job. A review can have several.',
      },
    },
    {
      id: 'attention-dilution',
      term: {
        es: 'dilución de la atención',
        en: 'attention dilution',
      },
      definition: {
        es: 'Lo que ocurre cuando una sola pasada cubre demasiado: unas partes se leen a fondo y otras apenas, y los hallazgos pueden contradecirse.',
        en: 'What happens when a single pass covers too much: some parts are read in depth and others barely, and the findings can contradict each other.',
      },
    },
    {
      id: 'integration-pass',
      term: {
        es: 'pasada de integración',
        en: 'integration pass',
      },
      definition: {
        es: 'Pasada que mira varios archivos juntos para comprobar que lo que uno entrega es lo que otro espera.',
        en: 'A pass that looks at several files together to check that what one returns is what another expects.',
      },
    },
    {
      id: 'verification-pass',
      term: {
        es: 'pasada de verificación',
        en: 'verification pass',
      },
      definition: {
        es: 'Pasada que vuelve al código con cada hallazgo, comprueba si el problema existe y escribe al lado su confianza.',
        en: 'A pass that goes back to the code with each finding, checks whether the problem is there and writes its confidence beside it.',
      },
    },
    {
      id: 'review-routing',
      term: {
        es: 'reparto de la revisión',
        en: 'review routing',
      },
      definition: {
        es: 'Regla que decide el destino de cada hallazgo según su confianza: se publica o lo mira una persona.',
        en: 'The rule that decides where each finding goes according to its confidence: it gets posted, or a person looks at it.',
      },
    },
    {
      id: 'calibrate',
      term: {
        es: 'calibrar',
        en: 'calibrate',
      },
      definition: {
        es: 'Comparar la confianza que da el modelo con lo que resultó cierto en casos ya juzgados, para saber qué vale cada número.',
        en: 'To compare the confidence the model gives with what turned out to be true in cases already judged, so you know what each number is worth.',
      },
    },
  ],
  practice: [
    {
      id: 'practice-thirty-minutes',
      type: 'single',
      objective: 'explain-self-review',
      prompt: {
        es: 'Claude escribió en un solo archivo el programa de citas de Peluquerías Trenza. Los requisitos dicen que un corte dura 45 minutos, y el código reserva 30. En la misma sesión, el equipo le pide tres veces que compare el código con los requisitos, y Claude los lee cada vez. Siempre responde que 30 minutos está bien, «por lo que acordamos al empezar». ¿Qué lo explica mejor?',
        en: 'Claude wrote the booking program for Peluquerías Trenza in a single file. The requirements say a haircut takes 45 minutes, and the code reserves 30. In the same session, the team asks three times for the code to be compared with the requirements, and Claude reads them each time. It always answers that 30 minutes is fine, “because of what we agreed at the start”. What best explains it?',
      },
      hint: {
        es: 'Fíjese en las palabras con las que Claude defiende los 30 minutos.',
        en: 'Look at the words Claude uses to defend the 30 minutes.',
      },
      options: [
        {
          id: 'keeps-its-reason',
          text: {
            es: 'La sesión conserva la razón por la que eligió 30 y vuelve a juzgar con ella.',
            en: 'The session keeps its reason for choosing 30 and judges with it again.',
          },
          correct: true,
          why: {
            es: 'La respuesta cita una decisión del principio, que sigue en la conversación. Con esa razón delante es menos probable que la sesión dude, aunque vuelva a leer el requisito.',
            en: 'The answer quotes a decision from the start, which is still in the conversation. With that reason in view the session is less likely to have doubts, even when it reads the requirement again.',
          },
        },
        {
          id: 'too-few-tries',
          text: {
            es: 'Tres revisiones son pocas, y la sesión acabaría por dudar con alguna más.',
            en: 'Three reviews are too few, and the session would come to doubt it with a few more.',
          },
          correct: false,
          why: {
            es: 'Cada intento empieza con la misma conversación y la misma razón. Insistir agrega mensajes y deja esa idea donde estaba.',
            en: 'Each attempt starts with the same conversation and the same reason. Insisting adds messages and leaves that idea where it was.',
          },
        },
        {
          id: 'requirements-gone',
          text: {
            es: 'La conversación creció mucho, y los requisitos ya no caben en el contexto.',
            en: 'The conversation grew a lot, and the requirements no longer fit in the context.',
          },
          correct: false,
          why: {
            es: 'Claude lee los requisitos cada vez, así que los tiene en el contexto. Una conversación larga puede perder detalles, pero aquí el dato está y la sesión lo descarta.',
            en: 'Claude reads the requirements each time, so it has them in context. A long conversation can lose details, but here the fact is present and the session dismisses it.',
          },
        },
        {
          id: 'attention-spread',
          text: {
            es: 'La atención se reparte entre demasiado código, y el dato queda sin leer.',
            en: 'Attention is spread over too much code, and the value goes unread.',
          },
          correct: false,
          why: {
            es: 'Hay un solo archivo, y Claude contesta sobre los 30 minutos, así que leyó el dato. La atención se diluye cuando una pasada cubre muchos archivos.',
            en: 'There is a single file, and Claude answers about the 30 minutes, so it did read the value. Attention gets diluted when one pass covers many files.',
          },
        },
      ],
    },
    {
      id: 'practice-second-command',
      type: 'single',
      objective: 'set-up-independent-reviewer',
      prompt: {
        es: 'En el pipeline de Mudanzas Colibrí, un paso escribe el código con `claude -p` y guarda en `$id` el identificador de esa sesión. El paso siguiente debe revisar los cambios con una instancia que no tenga el razonamiento del primero. Los requisitos están en `spec.md`. ¿Qué comando conviene para ese segundo paso?',
        en: 'In the pipeline at Mudanzas Colibrí, one step writes the code with `claude -p` and stores that session’s identifier in `$id`. The next step has to review the changes with an instance that doesn’t have the first one’s reasoning. The requirements are in `spec.md`. Which command fits that second step?',
      },
      hint: {
        es: 'Averigüe qué conversación abre cada comando.',
        en: 'Work out which conversation each command opens.',
      },
      options: [
        {
          id: 'new-run',
          text: {
            es: '`git diff main | claude -p "Compare estos cambios con spec.md"`',
            en: '`git diff main | claude -p "Compare these changes with spec.md"`',
          },
          correct: true,
          why: {
            es: 'Este `claude -p` empieza una sesión nueva. Recibe los cambios y sabe dónde están los requisitos, sin la conversación del primer paso.',
            en: 'This `claude -p` starts a new session. It receives the changes and knows where the requirements are, without the first step’s conversation.',
          },
        },
        {
          id: 'continue-last',
          text: {
            es: '`git diff main | claude -p --continue "Compare con spec.md"`',
            en: '`git diff main | claude -p --continue "Compare with spec.md"`',
          },
          correct: false,
          why: {
            es: '`--continue` abre la conversación más reciente del directorio, que es la del paso que escribió el código. El revisor tendría todo su razonamiento.',
            en: '`--continue` opens the most recent conversation in the directory, which belongs to the step that wrote the code. The reviewer would have all its reasoning.',
          },
        },
        {
          id: 'fork-the-author',
          text: {
            es: '`claude -p --resume "$id" --fork-session "Compare con spec.md"`',
            en: '`claude -p --resume "$id" --fork-session "Compare with spec.md"`',
          },
          correct: false,
          why: {
            es: 'Bifurcar deja intacta la sesión original y le da a la copia todo su historial. Sirve para probar otro camino desde el mismo punto, y aquí el revisor no debe partir de ese punto.',
            en: 'Forking leaves the original session untouched and gives the copy its whole history. It is for trying another path from the same point, and here the reviewer shouldn’t start from that point.',
          },
        },
        {
          id: 'resume-and-forget',
          text: {
            es: '`claude -p --resume "$id" "Olvide lo anterior y compare con spec.md"`',
            en: '`claude -p --resume "$id" "Forget the above and compare with spec.md"`',
          },
          correct: false,
          why: {
            es: '`--resume` trae la conversación completa, y pedirle a Claude que la olvide no la borra. El revisor seguiría teniendo delante las razones del primer paso.',
            en: '`--resume` brings back the whole conversation, and asking Claude to forget it doesn’t erase it. The reviewer would still have the first step’s reasons in view.',
          },
        },
      ],
    },
    {
      id: 'practice-two-failures',
      type: 'single',
      objective: 'split-into-passes',
      prompt: {
        es: 'Las pull requests de Teleférico Bruma cambian unos 18 archivos, y una instancia nueva los revisa todos de una vez. El mes pasado hubo dos fallos. Ocho archivos quedaron casi sin comentarios, y la revisión no vio que un archivo cambió el nombre de un campo que otro seguía leyendo. ¿Cómo conviene dividir la revisión?',
        en: 'Pull requests at Teleférico Bruma change about 18 files, and a new instance reviews them all at once. Two things went wrong last month. Eight files got almost no comments, and the review missed that one file had renamed a field another file was still reading. How should the review be split?',
      },
      hint: {
        es: 'Son dos fallos. Compruebe que la división corrige los dos.',
        en: 'There are two failures. Check that the split fixes both.',
      },
      options: [
        {
          id: 'file-then-across',
          text: {
            es: 'Una pasada por archivo y, al final, otra que siga los datos entre archivos.',
            en: 'One pass per file and, at the end, another that follows the data across files.',
          },
          correct: true,
          why: {
            es: 'Cada archivo recibe una lectura completa, y la última pasada compara lo que uno entrega con lo que otro espera. Así quedan cubiertos los dos fallos.',
            en: 'Each file gets a full reading, and the last pass compares what one returns with what another expects. That covers both failures.',
          },
        },
        {
          id: 'by-topic',
          text: {
            es: 'Una pasada de lógica sobre todos los archivos y, al final, otra de seguridad.',
            en: 'One pass on logic over all the files and, at the end, another on security.',
          },
          correct: false,
          why: {
            es: 'Cada pasada tendría un tema y leería otra vez 18 archivos juntos. La atención se repartiría en las dos, y ninguna tendría el encargo de seguir los campos.',
            en: 'Each pass would have a topic and would again read 18 files together. Attention would be spread out in both, and neither would have the job of following the fields.',
          },
        },
        {
          id: 'only-per-file',
          text: {
            es: 'Una pasada por archivo y, al final, un solo comentario con los hallazgos de todas.',
            en: 'One pass per file and, at the end, a single comment with the findings of them all.',
          },
          correct: false,
          why: {
            es: 'Esto corrige los archivos sin comentarios. El campo con otro nombre se escaparía de nuevo, porque cada archivo, leído solo, está bien.',
            en: 'This fixes the files with no comments. The renamed field would slip through again, because each file, read alone, is fine.',
          },
        },
        {
          id: 'by-halves',
          text: {
            es: 'Una pasada para los primeros nueve archivos y, al final, otra para los demás.',
            en: 'One pass for the first nine files and, at the end, another for the rest.',
          },
          correct: false,
          why: {
            es: 'Nueve archivos siguen compitiendo por la atención en cada pasada. Además, si los dos archivos del campo caen en mitades distintas, nada los compara.',
            en: 'Nine files still compete for attention in each pass. And if the two files with the field land in different halves, nothing compares them.',
          },
        },
      ],
    },
    {
      id: 'practice-one-grade',
      type: 'single',
      objective: 'route-by-confidence',
      prompt: {
        es: 'Claude revisa el código de Mapas Quetzal, y la pasada de verificación termina con una nota: «Confianza en esta revisión: 0.88». La última tenía 22 hallazgos, y 6 eran falsos. El equipo quiere que un programa publique los seguros y envíe los dudosos a una persona. ¿Qué hay que cambiar en la verificación?',
        en: 'Claude reviews the code at Mapas Quetzal, and the verification pass ends with a grade: “Confidence in this review: 0.88.” The last one had 22 findings, and 6 were false. The team wants a program to post the certain ones and send the doubtful ones to a person. What has to change in the verification?',
      },
      hint: {
        es: 'Piense qué dato necesita el programa para separar un hallazgo de otro.',
        en: 'Think about what the program needs in order to tell one finding from another.',
      },
      options: [
        {
          id: 'per-finding',
          text: {
            es: 'Que compruebe cada hallazgo y escriba al lado su confianza y la razón.',
            en: 'It should check each finding and note its confidence and reason beside it.',
          },
          correct: true,
          why: {
            es: 'El programa reparte hallazgos, así que necesita un número en cada uno. La nota general no dice cuáles son los 6 falsos. La razón ayuda a la persona que mire los dudosos.',
            en: 'The program routes findings, so it needs a number on each one. The overall grade doesn’t say which are the 6 false ones. The reason helps the person who looks at the doubtful ones.',
          },
        },
        {
          id: 'per-file',
          text: {
            es: 'Que ponga una confianza a cada archivo y explique cuáles le parecen dudosos.',
            en: 'It should give each file a confidence and explain which ones look doubtful.',
          },
          correct: false,
          why: {
            es: 'Un archivo puede tener un error seguro y una falsa alarma. Los dos llevarían el mismo número y acabarían en el mismo lugar.',
            en: 'One file can have a certain mistake and a false alarm. Both would carry the same number and end up in the same place.',
          },
        },
        {
          id: 'higher-bar',
          text: {
            es: 'Que publique la revisión solo si la nota general llega por lo menos a 0.95.',
            en: 'It should post the review only if the overall grade reaches at least 0.95.',
          },
          correct: false,
          why: {
            es: 'La revisión entera se publicaría o se quedaría fuera. Con una nota de 0.88, el equipo no vería 16 hallazgos ciertos.',
            en: 'The whole review would be posted or left out. With a grade of 0.88, the team wouldn’t see 16 true findings.',
          },
        },
        {
          id: 'average-two',
          text: {
            es: 'Que haga dos veces la revisión y entregue el promedio de las dos notas.',
            en: 'It should do the review twice and return the average of the two grades.',
          },
          correct: false,
          why: {
            es: 'El promedio también es un solo número para todos los hallazgos. El programa seguiría sin saber cuál publicar y cuál enviar a la persona.',
            en: 'The average is also a single number for all the findings. The program still wouldn’t know which to post and which to send to the person.',
          },
        },
      ],
    },
    {
      id: 'practice-planned-discount',
      type: 'single',
      objective: 'choose-the-change',
      prompt: {
        es: 'Claude escribe el sistema de boletos de Cines Jacaranda. Después, en la misma sesión y con los requisitos, hace una pasada por cada uno de los 12 archivos y otra entre archivos. Encuentra errores locales y datos que no coinciden. Pero aprueba que el descuento se aplique después del impuesto, «como se planeó», y los requisitos dicen que va antes. ¿Qué conviene cambiar?',
        en: 'Claude writes the ticket system for Cines Jacaranda. Then, in the same session and with the requirements, it does one pass for each of the 12 files and another across files. It finds local mistakes and data that doesn’t match. But it approves applying the discount after the tax, “as planned”, and the requirements say it goes before. What should change?',
      },
      hint: {
        es: 'Las pasadas ya cubren todo el código. Pregúntese quién las hace.',
        en: 'The passes already cover all the code. Ask yourself who is doing them.',
      },
      options: [
        {
          id: 'same-passes-new',
          text: {
            es: 'Hacer esas mismas pasadas con instancias nuevas, que reciban los requisitos.',
            en: 'Do those same passes with new instances that receive the requirements.',
          },
          correct: true,
          why: {
            es: 'La división funciona y el descuento se leyó. Se escapa porque quien revisa también lo planeó. Una instancia nueva lo compara con los requisitos sin conocer ese plan.',
            en: 'The split works and the discount was read. It slips through because the reviewer also planned it. A new instance compares it with the requirements without knowing that plan.',
          },
        },
        {
          id: 'smaller-passes',
          text: {
            es: 'Hacer una pasada por función, para que cada lectura cubra mucho menos código.',
            en: 'Do one pass per function, so that each reading covers much less code.',
          },
          correct: false,
          why: {
            es: 'Claude ya leyó esa parte y la defendió. Dividir más ayuda cuando algo pasa inadvertido, y aquí la sesión lo vio y lo aprobó.',
            en: 'Claude already read that part and defended it. Splitting further helps when something goes unnoticed, and here the session saw it and approved it.',
          },
        },
        {
          id: 'second-integration',
          text: {
            es: 'Hacer otra pasada entre archivos, dedicada a los descuentos y los impuestos.',
            en: 'Do another pass across files, devoted to the discounts and the taxes.',
          },
          correct: false,
          why: {
            es: 'La misma sesión volvería a mirar el descuento con el mismo plan en la conversación. Lo más probable es que lo apruebe otra vez.',
            en: 'The same session would look at the discount again with the same plan in the conversation. The likely result is another approval.',
          },
        },
        {
          id: 'distrust-prompt',
          text: {
            es: 'Hacer las pasadas con la instrucción de dudar de cada decisión ya tomada.',
            en: 'Do the passes with an instruction to doubt every decision already made.',
          },
          correct: false,
          why: {
            es: 'La instrucción puede ayudar un poco, pero el plan y sus razones siguen en la conversación. Para el examen, una instancia independiente es más eficaz que una instrucción de revisarse.',
            en: 'The instruction may help a little, but the plan and its reasons are still in the conversation. For the exam, an independent instance is more effective than an instruction to review yourself.',
          },
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'quiz-knows-every-reason',
      type: 'single',
      objective: 'explain-self-review',
      prompt: {
        es: 'Telescopios Quirón quiere encontrar decisiones equivocadas en el código que enfoca sus telescopios. Una ingeniera propone que lo revise la misma sesión de Claude que lo escribió, «porque conoce la razón de cada línea». ¿Qué problema tiene esa propuesta?',
        en: 'Telescopios Quirón wants to find wrong decisions in the code that focuses its telescopes. An engineer suggests having it reviewed by the same Claude session that wrote it, “because it knows the reason for every line”. What is the problem with that suggestion?',
      },
      options: [
        {
          id: 'reasons-in-the-way',
          text: {
            es: 'Con esas razones delante, es menos probable que la sesión dude de lo que decidió.',
            en: 'With those reasons in view, the session is less likely to question its decisions.',
          },
          correct: true,
          why: {
            es: 'Conocer las razones ayuda a explicar el código, pero estorba para juzgarlo. Si una razón estaba equivocada, la sesión la conserva y parte de ella.',
            en: 'Knowing the reasons helps explain the code, but it gets in the way of judging it. If a reason was wrong, the session keeps it and starts from it.',
          },
        },
        {
          id: 'forgets-reasons',
          text: {
            es: 'Al terminar de escribir, la sesión pierde esas razones y solo conserva el código.',
            en: 'Once it finishes writing, the session loses those reasons and keeps only the code.',
          },
          correct: false,
          why: {
            es: 'La sesión conserva la conversación, con lo que razonó y decidió. Por eso revisa peor sus propias decisiones.',
            en: 'The session keeps the conversation, with what it reasoned and decided. That is why it is worse at reviewing its own decisions.',
          },
        },
        {
          id: 'needs-more-thinking',
          text: {
            es: 'Sin el razonamiento extendido, la sesión no llega a examinar cada una de esas razones.',
            en: 'Without extended thinking, the session doesn’t get to examine each one of those reasons.',
          },
          correct: false,
          why: {
            es: 'Pensar más sobre la misma conversación parte de las mismas razones. Para el examen, una instancia que no las tiene encuentra los errores sutiles mejor que el razonamiento extendido.',
            en: 'Thinking more over the same conversation starts from the same reasons. For the exam, an instance without them finds subtle mistakes better than extended thinking.',
          },
        },
        {
          id: 'too-many-findings',
          text: {
            es: 'Por conocer tantos detalles, la sesión llenaría la revisión de falsas alarmas.',
            en: 'Knowing so many details, the session would fill the review with false alarms.',
          },
          correct: false,
          why: {
            es: 'El riesgo va en la otra dirección: aprobar algo que está mal. Las falsas alarmas se reducen con criterios concretos sobre qué informar.',
            en: 'The risk runs the other way: approving something that is wrong. False alarms are reduced with concrete criteria about what to report.',
          },
        },
      ],
    },
    {
      id: 'quiz-outside-auditor',
      type: 'single',
      objective: 'set-up-independent-reviewer',
      prompt: {
        es: 'En Kayaks Ñandú, la sesión que escribió el código recibe al final esta instrucción: «Actúe como una auditora externa que nunca ha visto este código». El tono cambia, pero siempre aprueba sus propias decisiones. ¿Qué cambio le da al equipo una auditora que no las conozca?',
        en: 'At Kayaks Ñandú, the session that wrote the code gets this instruction at the end: “Act as an outside auditor who has never seen this code.” The tone changes, but it always approves its own decisions. Which change gives the team an auditor that doesn’t know them?',
      },
      options: [
        {
          id: 'new-session',
          text: {
            es: 'Abrir una sesión nueva y entregarle solo el código, los requisitos y los criterios.',
            en: 'Open a new session and hand it only the code, the requirements and the criteria.',
          },
          correct: true,
          why: {
            es: 'La independencia depende de lo que el revisor tiene en el contexto. Una sesión nueva empieza sin las decisiones ni sus razones, y los requisitos le dicen con qué comparar.',
            en: 'Independence depends on what the reviewer has in context. A new session starts without the decisions or the reasons for them, and the requirements tell it what to compare with.',
          },
        },
        {
          id: 'compact-first',
          text: {
            es: 'Resumir la conversación con `/compact` y pedir la auditoría después, en esa sesión.',
            en: 'Summarize the conversation with `/compact` and ask for the audit afterward, in that session.',
          },
          correct: false,
          why: {
            es: 'El resumen sirve para seguir el trabajo, así que puede conservar lo que se decidió. La sesión perdería detalles y seguiría partiendo de su plan.',
            en: 'The summary is there to carry the work on, so it can keep what was decided. The session would lose details and still start from its plan.',
          },
        },
        {
          id: 'resume-tomorrow',
          text: {
            es: 'Cerrar la sesión y retomarla con `--resume` otro día, dedicada solo a la auditoría.',
            en: 'Close the session and pick it up with `--resume` another day, only for the audit.',
          },
          correct: false,
          why: {
            es: 'Retomar una sesión devuelve la conversación anterior completa. El tiempo que pasa no quita nada de ella.',
            en: 'Resuming a session brings back the whole earlier conversation. The time that goes by takes nothing out of it.',
          },
        },
        {
          id: 'role-in-file',
          text: {
            es: 'Escribir el papel de auditora en `CLAUDE.md`, para que la sesión lo tenga desde el inicio.',
            en: 'Write the auditor role in `CLAUDE.md`, so that the session has it from the start.',
          },
          correct: false,
          why: {
            es: 'El papel cambia la manera de contestar. La sesión seguiría teniendo delante todo lo que razonó al escribir.',
            en: 'The role changes the way it answers. The session would still have in view everything it reasoned while writing.',
          },
        },
      ],
    },
    {
      id: 'quiz-age-discount',
      type: 'single',
      objective: 'set-up-independent-reviewer',
      prompt: {
        es: 'En Heladería Ventisca, una instancia nueva revisa cada cambio y recibe solo las líneas cambiadas. Encuentra errores de programación. Pero aprobó un descuento desde los 60 años, cuando los requisitos dicen 65, porque nada en esas líneas permitía saberlo. ¿Qué conviene cambiar?',
        en: 'At Heladería Ventisca, a new instance reviews each change and receives only the changed lines. It finds programming mistakes. But it approved a discount from age 60 when the requirements say 65, because nothing in those lines could have told it. What should change?',
      },
      options: [
        {
          id: 'add-requirements',
          text: {
            es: 'Entregarle también los requisitos y pedirle que compare los cambios con ellos.',
            en: 'Hand it the requirements too, and ask it to compare the changes with them.',
          },
          correct: true,
          why: {
            es: 'Un revisor independiente necesita saber qué se pidió. Sin los requisitos, 60 le parece tan válido como 65.',
            en: 'An independent reviewer needs to know what was asked for. Without the requirements, 60 looks as valid as 65.',
          },
        },
        {
          id: 'add-conversation',
          text: {
            es: 'Entregarle también la conversación en la que se escribió, que cita los requisitos.',
            en: 'Hand it the conversation where it was written too, which quotes the requirements.',
          },
          correct: false,
          why: {
            es: 'Con los requisitos llegaría el razonamiento de quien escribió el código, y el revisor dejaría de ser independiente. Los requisitos se pueden entregar solos.',
            en: 'Along with the requirements would come the reasoning of whoever wrote the code, and the reviewer would stop being independent. The requirements can be handed over on their own.',
          },
        },
        {
          id: 'back-to-author',
          text: {
            es: 'Devolverle la revisión a la sesión que escribió el código, que leyó los requisitos.',
            en: 'Give the review back to the session that wrote the code, which read the requirements.',
          },
          correct: false,
          why: {
            es: 'Esa sesión los leyó y aun así escribió 60. Conserva la idea que la llevó a ese número, y es menos probable que la ponga en duda.',
            en: 'That session read them and still wrote 60. It keeps the idea that led it to that number, and is less likely to question it.',
          },
        },
        {
          id: 'guess-the-intent',
          text: {
            es: 'Pedirle que deduzca, de los nombres y los comentarios, qué debía hacer el código.',
            en: 'Ask it to work out, from the names and the comments, what the code was meant to do.',
          },
          correct: false,
          why: {
            es: 'Los nombres y los comentarios los escribió quien se equivocó. Si el comentario dice 60, el revisor lo daría por confirmado.',
            en: 'The names and the comments were written by whoever made the mistake. If the comment says 60, the reviewer would take it as confirmed.',
          },
        },
      ],
    },
    {
      id: 'quiz-which-needs-integration',
      type: 'single',
      objective: 'split-into-passes',
      prompt: {
        es: 'Librería Tejado revisará sus pull requests con una pasada por archivo y una de integración. El equipo reúne cuatro errores del año pasado para decidir qué busca cada una. ¿Cuál de ellos necesita la pasada de integración?',
        en: 'Librería Tejado will review its pull requests with one pass per file and an integration pass. The team gathers four mistakes from last year to decide what each one looks for. Which of them needs the integration pass?',
      },
      options: [
        {
          id: 'null-price',
          text: {
            es: '`prices.py` devuelve `null` si falta el precio, y `cart.py` lo suma como un número.',
            en: '`prices.py` returns `null` when there is no price, and `cart.py` adds it as a number.',
          },
          correct: true,
          why: {
            es: 'El error está entre lo que un archivo entrega y lo que el otro espera. Cada uno, leído solo, parece correcto, y la pasada de integración los mira juntos.',
            en: 'The mistake lies between what one file returns and what the other expects. Each one, read alone, looks correct, and the integration pass looks at them together.',
          },
        },
        {
          id: 'last-row',
          text: {
            es: '`orders.py` abre bien `orders.csv`, y su bucle se detiene antes de la última fila.',
            en: '`orders.py` opens `orders.csv` correctly, and its loop stops before the last row.',
          },
          correct: false,
          why: {
            es: 'El bucle está en `orders.py`, y leyéndolo se ve que se detiene antes de tiempo. Es un error local, para la pasada de ese archivo.',
            en: 'The loop is in `orders.py`, and reading it shows that it stops too soon. It is a local mistake, for that file’s own pass.',
          },
        },
        {
          id: 'logged-password',
          text: {
            es: '`login.py` escribe en `access.log` la contraseña del cliente cada vez que entra.',
            en: '`login.py` writes the customer’s password in `access.log` every time they sign in.',
          },
          correct: false,
          why: {
            es: 'La línea que escribe la contraseña está en `login.py` y es un error por sí sola. `access.log` es solo el lugar donde termina.',
            en: 'The line that writes the password is in `login.py` and is a mistake by itself. `access.log` is only where it ends up.',
          },
        },
        {
          id: 'reversed-dates',
          text: {
            es: '`returns.py` recibe bien dos fechas de `dates.py`, y las resta en el orden contrario.',
            en: '`returns.py` gets two correct dates from `dates.py`, and subtracts them the wrong way round.',
          },
          correct: false,
          why: {
            es: 'Lo que llega de `dates.py` es correcto. La resta al revés está en una línea de `returns.py`, y su propia pasada puede verla.',
            en: 'What comes from `dates.py` is correct. The reversed subtraction is on one line of `returns.py`, and that file’s own pass can see it.',
          },
        },
      ],
    },
    {
      id: 'quiz-one-short-file',
      type: 'single',
      objective: 'choose-the-change',
      prompt: {
        es: 'Claude agregó la tarifa de grupos al sistema de boletos del Museo Vapor. El cambio son 60 líneas de un solo archivo, y ningún otro archivo usa esa tarifa. Antes de publicarlo, el equipo quiere encontrar cualquier regla que Claude haya entendido mal. ¿Qué revisión conviene?',
        en: 'Claude added the group rate to the ticket system at Museo Vapor. The change is 60 lines in a single file, and no other file uses that rate. Before publishing it, the team wants to find any rule that Claude misunderstood. Which review fits?',
      },
      options: [
        {
          id: 'one-new-instance',
          text: {
            es: 'Una pasada de una instancia nueva, que reciba el cambio y los requisitos.',
            en: 'One pass by a new instance that receives the change and the requirements.',
          },
          correct: true,
          why: {
            es: 'Una sola lectura cubre 60 líneas, y no hay datos que seguir entre archivos. La independencia sigue haciendo falta: la instancia nueva compara la tarifa con los requisitos sin partir de las razones de quien la escribió.',
            en: 'A single reading covers 60 lines, and there is no data to follow across files. Independence is still needed: the new instance compares the rate with the requirements without starting from the author’s reasons.',
          },
        },
        {
          id: 'same-session-short',
          text: {
            es: 'Una pasada de la misma sesión, porque 60 líneas se leen con toda la atención.',
            en: 'One pass by the same session, because 60 lines can get its full attention.',
          },
          correct: false,
          why: {
            es: 'Un cambio corto evita que la atención se reparta, pero las razones de Claude siguen en la conversación. Si entendió mal una regla, es menos probable que lo note en esa sesión.',
            en: 'A short change keeps attention from being spread out, but Claude’s reasons are still in the conversation. If it misunderstood a rule, it is less likely to notice in that session.',
          },
        },
        {
          id: 'add-integration',
          text: {
            es: 'Una pasada de ese archivo y otra de integración, como en los cambios grandes.',
            en: 'One pass on that file and an integration pass, as with the large changes.',
          },
          correct: false,
          why: {
            es: 'La pasada de integración no tendría nada que comparar: cambia un solo archivo, y ningún otro usa la tarifa. Hace falta cuando un dato pasa de un archivo a otro.',
            en: 'The integration pass would have nothing to compare: a single file changes, and no other file uses the rate. It is needed when a value goes from one file to another.',
          },
        },
        {
          id: 'two-out-of-three',
          text: {
            es: 'Tres pasadas de instancias nuevas, para informar solo lo que se repita en dos.',
            en: 'Three passes by new instances, to report only what turns up in two of them.',
          },
          correct: false,
          why: {
            es: 'Una regla mal entendida que solo viera una de las tres quedaría sin informar. Exigir que un hallazgo se repita esconde errores reales.',
            en: 'A misunderstood rule that just one of the three noticed would go unreported. Requiring a finding to repeat hides real mistakes.',
          },
        },
      ],
    },
    {
      id: 'quiz-emergency-opening',
      type: 'single',
      objective: 'route-by-confidence',
      prompt: {
        es: 'En Paracaídas Vilano, un script borra los hallazgos con una confianza menor que 0.6 y publica los demás. El martes publicó un 0.97 sobre una etiqueta mal escrita y borró un 0.45 que decía: «la apertura de emergencia podría no activarse». Era cierto. Cada día hay unos 12 dudosos, y una persona puede mirar 15. ¿Qué conviene cambiar?',
        en: 'At Paracaídas Vilano, a script deletes findings with a confidence below 0.6 and posts the rest. On Tuesday it posted a 0.97 about a misspelled label and deleted a 0.45 that said, “the emergency opening might not trigger.” It was true. There are about 12 doubtful ones a day, and one person can look at 15. What should change?',
      },
      options: [
        {
          id: 'person-first-harm',
          text: {
            es: 'Enviar los dudosos a esa persona, que empieza por los que causarían más daño.',
            en: 'Send the doubtful ones to that person, starting with the most harmful.',
          },
          correct: true,
          why: {
            es: 'Una confianza baja dice que el revisor duda, y alguien tiene que mirar para resolverlo. Los 12 caben en su día, y la gravedad decide el orden.',
            en: 'Low confidence says the reviewer has doubts, and somebody has to look to settle them. The 12 fit in that person’s day, and severity decides the order.',
          },
        },
        {
          id: 'lower-the-bar',
          text: {
            es: 'Bajar el límite a 0.4 y publicar todo lo que lo alcance, sin otra comprobación.',
            en: 'Lower the threshold to 0.4 and post everything that reaches it, with no other check.',
          },
          correct: false,
          why: {
            es: 'El de 0.45 se publicaría sin que nadie resolviera la duda, entre más falsas alarmas. El siguiente aviso grave podría llevar 0.35.',
            en: 'The 0.45 would be posted without anybody settling the doubt, among more false alarms. The next serious warning could carry 0.35.',
          },
        },
        {
          id: 'mix-with-severity',
          text: {
            es: 'Pedir una confianza más alta para los hallazgos que podrían causar más daño.',
            en: 'Ask for a higher confidence on the findings that could do more harm.',
          },
          correct: false,
          why: {
            es: 'La confianza dejaría de decir qué tan probable es que el hallazgo sea real. La gravedad necesita su propio campo.',
            en: 'The confidence would stop saying how likely the finding is to be real. Severity needs a field of its own.',
          },
        },
        {
          id: 'verify-again',
          text: {
            es: 'Verificar los dudosos por segunda vez y borrar los que sigan por debajo de 0.6.',
            en: 'Verify the doubtful ones a second time and delete those still below 0.6.',
          },
          correct: false,
          why: {
            es: 'La segunda vez puede volver a dar 0.45, y el aviso se borraría igual. El script seguiría tratando la duda como si fuera una falsa alarma.',
            en: 'The second time may give 0.45 again, and the warning would be deleted just the same. The script would still treat a doubt as if it were a false alarm.',
          },
        },
      ],
    },
    {
      id: 'quiz-everything-is-certain',
      type: 'single',
      objective: 'route-by-confidence',
      prompt: {
        es: 'En Acuario Nácar, la pasada que busca errores le pone una confianza a cada hallazgo en el momento de escribirlo. En un mes, 190 de 200 llevaron 0.95, y 70 de esos eran falsos: Claude suponía algo que el código desmentía más abajo. El número no separa los ciertos de los falsos. ¿Qué conviene agregar?',
        en: 'At Acuario Nácar, the pass that looks for mistakes gives each finding a confidence at the moment it writes it. In a month, 190 out of 200 were marked 0.95, and 70 of those were false: Claude assumed something that the code contradicted further down. The number doesn’t separate the true ones from the false ones. What should be added?',
      },
      options: [
        {
          id: 'go-back-to-the-code',
          text: {
            es: 'Una pasada que vuelva al código con cada hallazgo y escriba su confianza y la razón.',
            en: 'A pass that checks each finding against the code and writes a confidence and a reason.',
          },
          correct: true,
          why: {
            es: 'Los 70 falsos se descubren leyendo el código otra vez, y nadie lo hacía. Esa pasada lo comprueba, y su confianza se apoya en lo que encontró. El límite se fija después, con hallazgos ya juzgados.',
            en: 'The 70 false ones come to light by reading the code again, and nothing was doing that. This pass checks, and its confidence rests on what it found. The threshold is set afterward, with findings already judged.',
          },
        },
        {
          id: 'finer-scale',
          text: {
            es: 'Una escala de 0 a 100 con diez niveles descritos, para que los números varíen más.',
            en: 'A scale from 0 to 100 with ten described levels, so that the numbers vary more.',
          },
          correct: false,
          why: {
            es: 'La escala cambia la forma de escribir el número. Nada volvería al código, y los 70 falsos podrían seguir arriba.',
            en: 'The scale changes how the number is written. Nothing would go back to the code, and the 70 false ones could stay at the top.',
          },
        },
        {
          id: 'quota',
          text: {
            es: 'Un máximo de cinco hallazgos con 0.95 por revisión, para que Claude elija los mejores.',
            en: 'A cap of five findings marked 0.95 per review, so that Claude only picks the best ones.',
          },
          correct: false,
          why: {
            es: 'Claude bajaría números para cumplir el máximo, sin comprobar nada. Algunos falsos quedarían entre los cinco y algunos ciertos perderían su 0.95.',
            en: 'Claude would lower numbers to stay under the cap, without checking anything. Some false ones would stay among the five, and some true ones would lose their 0.95.',
          },
        },
        {
          id: 'person-below',
          text: {
            es: 'Un límite de 0.95 para publicar, y una persona que mire los que queden por debajo.',
            en: 'A threshold of 0.95 for posting, and a person who looks at the ones below it.',
          },
          correct: false,
          why: {
            es: 'Ese límite deja pasar 190 de los 200, con los 70 falsos. Un límite sirve cuando el número separa los ciertos de los dudosos.',
            en: 'That threshold lets 190 of the 200 through, including the 70 false ones. A threshold works when the number separates the true ones from the doubtful ones.',
          },
        },
      ],
    },
    {
      id: 'quiz-reversed-order',
      type: 'single',
      objective: 'split-into-passes',
      prompt: {
        es: 'En Vinos Tapial, una instancia nueva revisa de una vez los 25 archivos de un cambio. Tiene los requisitos, y todo cabe de sobra en su ventana de contexto. Comenta a fondo los cinco primeros y casi nada de los demás. El equipo repite la revisión con los archivos en orden inverso, y entonces comenta a fondo los que antes iban al final. ¿Qué conviene cambiar?',
        en: 'At Vinos Tapial, a new instance reviews the 25 files of a change at once. It has the requirements, and everything fits in its context window with room to spare. It comments on the first five in depth and says almost nothing about the rest. The team repeats the review with the files in reverse order, and then it comments in depth on the ones that used to be last. What should change?',
      },
      options: [
        {
          id: 'own-pass',
          text: {
            es: 'Darle a cada archivo una pasada propia y terminar con una que siga los datos entre ellos.',
            en: 'Give each file its own pass and finish with one that follows the data between them.',
          },
          correct: true,
          why: {
            es: 'La atención depende del lugar que ocupa el archivo en la lista, señal de que una pasada cubre demasiado. Cada archivo necesita su lectura, y la última pasada mira lo que ocurre entre ellos.',
            en: 'Attention depends on where the file sits in the list, a sign that one pass covers too much. Each file needs its own reading, and the last pass looks at what happens between them.',
          },
        },
        {
          id: 'both-orders',
          text: {
            es: 'Revisar siempre los archivos en los dos órdenes y juntar los hallazgos de ambas veces.',
            en: 'Always review the files in both orders and join the findings from the two runs.',
          },
          correct: false,
          why: {
            es: 'Quedarían bien leídos los cinco primeros y los cinco últimos. Los 15 del medio seguirían casi sin comentarios.',
            en: 'The first five and the last five would be read well. The 15 in the middle would still get almost no comments.',
          },
        },
        {
          id: 'another-instance',
          text: {
            es: 'Pasarle la revisión a otra instancia, que no haya visto ninguna de las dos anteriores.',
            en: 'Hand the review to another instance, one that has seen neither of the earlier two.',
          },
          correct: false,
          why: {
            es: 'El revisor ya es independiente: no escribió el código. Otra instancia con los mismos 25 archivos de una vez repartiría la atención del mismo modo.',
            en: 'The reviewer is already independent: it didn’t write the code. Another instance with the same 25 files at once would spread its attention in the same way.',
          },
        },
        {
          id: 'bigger-window',
          text: {
            es: 'Usar un modelo con una ventana de contexto más grande, que lea los archivos juntos.',
            en: 'Use a model with a larger context window, one that reads all of the files together.',
          },
          correct: false,
          why: {
            es: 'Los 25 archivos ya caben, así que falta atención y no espacio. Una ventana más grande dejaría el mismo reparto.',
            en: 'The 25 files already fit, so what is short is attention, and room is plentiful. A larger window would leave it spread the same way.',
          },
        },
      ],
    },
  ],
  flashcards: [
    {
      id: 'card-why-self-review-fails',
      front: {
        es: '¿Por qué la sesión que escribió el código revisa peor sus decisiones?',
        en: 'Why is the session that wrote the code worse at reviewing its decisions?',
      },
      back: {
        es: 'Conserva el razonamiento con el que las tomó, y es menos probable que las ponga en duda.',
        en: 'It keeps the reasoning it made them with, and is less likely to question them.',
      },
    },
    {
      id: 'card-what-to-hand-over',
      front: {
        es: '¿Qué se le entrega a un revisor independiente?',
        en: 'What do you hand to an independent reviewer?',
      },
      back: {
        es: 'El código, los requisitos y los criterios. Ni la conversación ni las explicaciones de quien lo escribió.',
        en: 'The code, the requirements and the criteria. Neither the conversation nor the author’s explanations.',
      },
    },
    {
      id: 'card-fork',
      front: {
        es: 'Si bifurca la sesión que escribió el código, ¿la copia es un revisor independiente?',
        en: 'If you fork the session that wrote the code, is the copy an independent reviewer?',
      },
      back: {
        es: 'No. Empieza con una copia de toda la conversación.',
        en: 'No. It starts with a copy of the whole conversation.',
      },
    },
    {
      id: 'card-extended-thinking',
      front: {
        es: '¿Qué encuentra mejor los errores sutiles: pensar más en la misma sesión o una instancia nueva?',
        en: 'Which finds subtle mistakes better: thinking more in the same session, or a new instance?',
      },
      back: {
        es: 'Una instancia nueva, que no tiene el razonamiento original.',
        en: 'A new instance, which doesn’t have the original reasoning.',
      },
    },
    {
      id: 'card-two-kinds-of-pass',
      front: {
        es: '¿Qué busca la pasada por archivo, y qué busca la de integración?',
        en: 'What does the pass per file look for, and what does the integration pass look for?',
      },
      back: {
        es: 'La primera, errores locales, que se ven leyendo solo ese archivo. La segunda, datos que pasan de un archivo a otro y no coinciden.',
        en: 'The first, local mistakes, which you can see by reading only that file. The second, data that goes from one file to another and doesn’t match.',
      },
    },
    {
      id: 'card-contradictory-findings',
      front: {
        es: 'Una revisión marca un código como error en un archivo y aprueba el mismo código en otro. ¿Cuál es la causa probable?',
        en: 'A review marks some code as a mistake in one file and approves the same code in another. What is the likely cause?',
      },
      back: {
        es: 'Dilución de la atención (attention dilution): una sola pasada cubre demasiados archivos. Se corrige con una pasada por archivo y otra de integración.',
        en: 'Attention dilution (dilución de la atención): a single pass covers too many files. The fix is one pass per file and an integration pass.',
      },
    },
    {
      id: 'card-low-confidence',
      front: {
        es: '¿Qué se hace con un hallazgo de confianza baja?',
        en: 'What do you do with a low-confidence finding?',
      },
      back: {
        es: 'Lo mira una persona. Borrarlo puede esconder un error real.',
        en: 'A person looks at it. Deleting it can hide a real mistake.',
      },
    },
    {
      id: 'card-threshold',
      front: {
        es: '¿Cómo se fija el límite de confianza para publicar?',
        en: 'How do you set the confidence threshold for posting?',
      },
      back: {
        es: 'Comparando la confianza con hallazgos que personas ya juzgaron.',
        en: 'By comparing the confidence with findings that people have already judged.',
      },
    },
  ],
}
