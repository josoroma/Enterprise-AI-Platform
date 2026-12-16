import type { Lesson } from '@/lib/content/schema'

export const EXPLICIT_CRITERIA: Lesson = {
  id: 'explicit-criteria',
  title: {
    es: 'Un criterio concreto evita falsas alarmas',
    en: 'A concrete criterion prevents false alarms',
  },
  summary: {
    es: 'Arregle una revisión automática que ya nadie lee. Al terminar sabrá escribir qué debe informar Claude y qué debe omitir, cuándo apagar una categoría ruidosa y cómo definir la gravedad con código.',
    en: 'Fix an automatic review that nobody reads any more. By the end you’ll know how to write what Claude should report and what it should skip, when to turn a noisy category off, and how to define severity with code.',
  },
  minutes: 30,
  reviewed: '2026-12-16',
  objectives: [
    {
      id: 'tell-criterion-from-caution',
      text: {
        es: 'Distinguir un criterio que se puede comprobar de una instrucción vaga, y explicar por qué pedir cautela o confianza no lo reemplaza.',
        en: 'Tell a criterion that can be checked from a vague instruction, and explain why asking for caution or confidence doesn’t replace it.',
      },
      tasks: ['4.1'],
      sections: ['nobody-reads-it', 'caution-is-no-criterion'],
    },
    {
      id: 'list-report-and-skip',
      text: {
        es: 'Escribir qué categorías debe informar una revisión y cuáles debe omitir.',
        en: 'Write which categories a review should report and which it should skip.',
      },
      tasks: ['4.1'],
      sections: ['report-and-skip'],
    },
    {
      id: 'restore-trust',
      text: {
        es: 'Decidir qué categoría apagar por un tiempo y qué hacer antes de volver a encenderla.',
        en: 'Decide which category to turn off for a while, and what to do before turning it back on.',
      },
      tasks: ['4.1'],
      sections: ['nobody-reads-it', 'one-noisy-category'],
    },
    {
      id: 'define-severity',
      text: {
        es: 'Definir cada nivel de gravedad con una consecuencia y un ejemplo de código.',
        en: 'Define each severity level with a consequence and a code example.',
      },
      tasks: ['4.1'],
      sections: ['severity-with-code'],
    },
  ],
  sections: [
    {
      id: 'nobody-reads-it',
      title: {
        es: 'Nadie leyó el aviso que importaba',
        en: 'Nobody read the warning that mattered',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Violeta Arancibia dirige el equipo de Primer Timbre, la plataforma donde las familias de una ciudad piden cupo en las escuelas públicas. Cada cambio del código pasa por una pull request, una propuesta que el equipo revisa antes de integrarla. Claude la revisa primero y deja sus comentarios.',
            en: 'Violeta Arancibia leads the team behind Primer Timbre, the platform where the families of one city apply for places in public schools. Every change to the code goes through a pull request, a proposal the team reviews before merging it. Claude reviews it first and leaves its comments.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'En octubre, uno de esos comentarios avisó que un cálculo estaba al revés: tener un hermano en la escuela restaba puntos en lugar de sumarlos. Era cierto. También era el número 19 de 31, y casi todos los demás hablaban de nombres de variables y de comentarios del código. Nadie llegó a leerlo. Cuando se publicaron los cupos, 43 familias recibieron un «no» equivocado.',
            en: 'In October, one of those comments warned that a calculation was backwards: having a brother or sister at the school took points away instead of adding them. It was right. It was also number 19 of 31, and almost all the others were about variable names and comments in the code. Nobody got as far as reading it. When the places were announced, 43 families got a “no” by mistake.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Cada cosa que señala una revisión es un [[finding|hallazgo]] (finding). Si el equipo lo mira y no hay nada que corregir, es una [[false-positive|falsa alarma]] (false positive). Claude trabajaba con esta instrucción: «Revise el cambio, compruebe que los comentarios del código sean exactos y avise de los problemas que encuentre».',
            en: 'Each thing a review points out is a [[finding|finding]] (hallazgo). If the team looks at it and there is nothing to fix, it is a [[false-positive|false positive]], or false alarm (falsa alarma). Claude was working from this instruction: “Review the change, check that the comments in the code are accurate, and report any problems you find.”',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El laboratorio muestra otra semana de esa revisión: 25 hallazgos, de lunes a viernes. Suponga que el equipo deja de leer en la quinta falsa alarma. Pruebe primero las dos frases generales, «Sea conservador» y «Solo con confianza alta». Después apague categorías, una por una. Busque qué errores graves quedan sin leer. El segundo caso ocurre unos días después, cuando Violeta reescribe una de las instrucciones.',
            en: 'The lab shows another week of that review: 25 findings, Monday to Friday. Suppose the team stops reading at the fifth false alarm. Try the two general lines first, “Be conservative” and “Only high confidence”. Then turn categories off one at a time. Look for the serious bugs that go unread. The second case takes place a few days later, when Violeta rewrites one of the instructions.',
          },
        },
        {
          kind: 'lab',
          lab: {
            id: 'review-findings',
            patience: 5,
            categories: [
              {
                id: 'logic',
                name: { es: 'Lógica', en: 'Logic' },
                findings: [
                  { kind: 'minor', at: 2 },
                  { kind: 'false', at: 9 },
                  {
                    kind: 'serious',
                    at: 10,
                    text: {
                      es: 'La distancia a la escuela se cuenta dos veces',
                      en: 'The distance to the school is counted twice',
                    },
                  },
                  { kind: 'minor', at: 16 },
                  {
                    kind: 'serious',
                    at: 18,
                    text: {
                      es: 'El último cupo se asigna a dos alumnos',
                      en: 'The last place goes to two students',
                    },
                  },
                  { kind: 'minor', at: 24 },
                ],
              },
              {
                id: 'security',
                name: { es: 'Seguridad', en: 'Security' },
                findings: [
                  {
                    kind: 'serious',
                    at: 4,
                    text: {
                      es: 'Una familia puede abrir la ficha de otro alumno',
                      en: 'A family can open another student’s record',
                    },
                  },
                  { kind: 'false', at: 13 },
                  {
                    kind: 'serious',
                    at: 21,
                    text: {
                      es: 'El registro guarda documentos de identidad',
                      en: 'The log stores identity numbers',
                    },
                  },
                ],
              },
              {
                id: 'comments',
                name: { es: 'Comentarios del código', en: 'Code comments' },
                findings: [
                  { kind: 'false', at: 1 },
                  { kind: 'false', at: 3 },
                  { kind: 'false', at: 5 },
                  { kind: 'false', at: 7 },
                  { kind: 'false', at: 8 },
                  { kind: 'false', at: 11 },
                  { kind: 'minor', at: 12 },
                  { kind: 'false', at: 15 },
                  { kind: 'minor', at: 17 },
                  { kind: 'false', at: 20 },
                  { kind: 'false', at: 22 },
                ],
              },
              {
                id: 'style',
                name: { es: 'Estilo', en: 'Style' },
                findings: [
                  { kind: 'minor', at: 6 },
                  { kind: 'false', at: 14 },
                  { kind: 'minor', at: 19 },
                  { kind: 'false', at: 23 },
                  { kind: 'minor', at: 25 },
                ],
              },
            ],
            noisy: 'comments',
            lines: [
              {
                id: 'conservative',
                label: { es: 'Sea conservador', en: 'Be conservative' },
                hides: [3, 7, 11, 14, 18, 24],
              },
              {
                id: 'confident',
                label: {
                  es: 'Solo con confianza alta',
                  en: 'Only high confidence',
                },
                hides: [1, 5, 6, 10, 11, 13, 16, 20],
              },
            ],
            wordings: [
              {
                id: 'accurate',
                text: {
                  es: 'Compruebe que los comentarios del código sean exactos.',
                  en: 'Check that the comments in the code are accurate.',
                },
                keeps: [1, 3, 5, 7, 8, 11, 12, 15, 17, 20, 22],
                why: {
                  es: '«Exactos» puede ser cualquier cosa: la revisión señala también los comentarios breves, viejos o mal redactados.',
                  en: '“Accurate” can mean anything, so the review also flags comments that are short, old or badly worded.',
                },
              },
              {
                id: 'sure',
                text: {
                  es: 'Avise solo si está muy seguro de que un comentario está mal.',
                  en: 'Report a comment only if you are very sure that it is wrong.',
                },
                keeps: [3, 8, 15, 17, 22],
                why: {
                  es: 'Estar seguro no es un criterio. Quedan 4 falsas alarmas de comentarios, y un hallazgo real se calla.',
                  en: 'Being sure is not a criterion. 4 false alarms about comments remain, and a real finding goes silent.',
                },
              },
              {
                id: 'contradicts',
                text: {
                  es: 'Avise solo si el comentario dice algo que el código no hace. Omita los incompletos o mal redactados.',
                  en: 'Report a comment only when it says something the code does not do. Skip incomplete or badly worded ones.',
                },
                keeps: [12, 17],
                why: {
                  es: 'Dice qué informar y qué omitir, y se puede comprobar leyendo el código.',
                  en: 'It says what to report and what to skip, and reading the code can settle it.',
                },
              },
            ],
            today: {
              es: 'Hoy: ya nadie lee la revisión automática, y no hay tiempo de reescribir sus instrucciones.',
              en: 'Today: nobody reads the automatic review any more, and there is no time to rewrite its instructions.',
            },
            later: {
              es: 'Unos días después: ya hay tiempo. Violeta reescribe la instrucción de la categoría que había apagado.',
              en: 'A few days later: now there is time. Violeta rewrites the instruction of the category she had turned off.',
            },
            finding: {
              es: 'Una categoría ruidosa hacía que nadie leyera las buenas. Apagarla trajo de vuelta a los lectores, y un criterio que se puede comprobar permitió encenderla otra vez.',
              en: 'One noisy category kept everyone from reading the good ones. Turning it off brought the readers back, and a criterion that can be checked let it come back on.',
            },
          },
        },
      ],
    },
    {
      id: 'caution-is-no-criterion',
      title: {
        es: 'Pedir cautela no dice qué es un problema',
        en: 'Asking for caution doesn’t say what a problem is',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Claude puede estar muy seguro de que una variable se llama `x2` y de que el nombre no explica nada. Es verdad. Lo que no sabe es si al equipo de Violeta eso le importa. «Informe solo aquello de lo que esté muy seguro» le pregunta qué tan seguro está, y la duda era otra: qué cuenta como problema.',
            en: 'Claude can be very sure that a variable is called `x2` and that the name explains nothing. It’s true. What Claude doesn’t know is whether Violeta’s team cares. “Only report what you’re very confident about” asks how sure it is, when the open question was what counts as a problem.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La parte de los hallazgos que resultan ser problemas reales es la [[precision|precisión]] (precision). Si una revisión publica 40 y 10 lo son, su precisión es del 25%. Según la guía del examen, las instrucciones generales, como «sea conservador» (be conservative) o «informe solo hallazgos de alta confianza» (only report high-confidence findings), no la mejoran como lo hacen los criterios concretos por categoría (specific categorical criteria).[^ccar-f-guide]',
            en: 'The share of findings that turn out to be real problems is the review’s [[precision|precision]] (precisión). If a review posts 40 and 10 of them are real, its precision is 25%. According to the exam guide, general instructions such as “be conservative” or “only report high-confidence findings” don’t improve it the way specific categorical criteria (criterios concretos por categoría) do.[^ccar-f-guide]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'En el laboratorio, con números inventados, la precisión se llama «hallazgos reales». Cada frase general la subía del 48% al 53% y ocultaba un error grave. Apagar la categoría ruidosa la llevaba al 71%, con los cuatro errores graves a la vista.',
            en: 'In the lab, with invented numbers, precision is called “real findings”. Each general line raised it from 48% to 53% and hid a serious bug. Turning off the noisy category took it to 71%, with all four serious bugs in view.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Un [[explicit-criterion|criterio explícito]] (explicit criterion) dice qué tiene que pasar en el código para que algo sea un hallazgo. Para saber si el suyo lo es, déselo a un colega que no conozca el proyecto. Si no sabe qué señalar, Claude tampoco lo sabrá.[^api-prompting-best-practices]',
            en: 'An [[explicit-criterion|explicit criterion]] (criterio explícito) says what has to happen in the code for something to be a finding. To find out whether yours does, give it to a colleague who doesn’t know the project. If they can’t tell what to flag, neither can Claude.[^api-prompting-best-practices]',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'De la instrucción vaga al criterio. La primera fila es el ejemplo de la guía',
            en: 'From the vague instruction to the criterion. The first row is the guide’s example',
          },
          columns: [
            { es: 'Vaga', en: 'Vague' },
            { es: 'Se puede comprobar', en: 'Can be checked' },
          ],
          rows: [
            [
              {
                es: '«Compruebe que los comentarios del código sean exactos»',
                en: '“Check that comments are accurate”',
              },
              {
                es: '«Señale un comentario solo cuando lo que afirma contradiga lo que hace el código»[^ccar-f-guide]',
                en: '“Flag a comment only when what it claims contradicts what the code does”[^ccar-f-guide]',
              },
            ],
            [
              {
                es: '«Cuide los datos de los niños»',
                en: '“Take care of the children’s data”',
              },
              {
                es: '«Señale el nombre, el documento o la dirección de un niño escritos en un registro (log)»',
                en: '“Flag a child’s name, ID number or address written to a log”',
              },
            ],
            [
              {
                es: '«Avise de los errores importantes»',
                en: '“Report the important bugs”',
              },
              {
                es: '«Señale lo que dé a una familia un puntaje, una fecha o una respuesta equivocados»',
                en: '“Flag anything that gives a family a wrong score, date or answer”',
              },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'exam',
          title: {
            es: 'Pedir cautela es la respuesta que tienta',
            en: 'Asking for caution is the tempting answer',
          },
          body: {
            es: 'Cuando una revisión da muchas falsas alarmas, la guía espera que usted defina qué informar y qué omitir, en lugar de filtrar por la confianza del modelo.[^ccar-f-guide] La documentación de Claude Opus 4.8 y Claude Sonnet 5 agrega un riesgo. Con «sea conservador», la precisión suele subir, pero el modelo puede encontrar un error real y no informarlo.[^api-prompting-opus-4-8][^api-prompting-sonnet-5]',
            en: 'When a review gives many false positives, the guide expects you to define what to report and what to skip, instead of filtering by the model’s confidence.[^ccar-f-guide] The documentation for Claude Opus 4.8 and Claude Sonnet 5 adds a risk. With “be conservative”, precision typically rises, but the model may find a real bug and not report it.[^api-prompting-opus-4-8][^api-prompting-sonnet-5]',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-which-comment',
            type: 'single',
            objective: 'tell-criterion-from-caution',
            prompt: {
              es: 'Una empresa de ascensores quiere que Claude revise los comentarios de su código. La instrucción dice: «Señale un comentario solo cuando lo que afirma contradiga lo que hace el código». ¿Cuál de estos cuatro debe señalar?',
              en: 'An elevator company wants Claude to review the comments in its code. The instruction says: “Flag a comment only when what it claims contradicts what the code does.” Which of these four should it flag?',
            },
            options: [
              {
                id: 'five-or-fifteen',
                text: {
                  es: '`// avisa al técnico a los 5 minutos`, en una función que espera 15 y después avisa',
                  en: '`// calls the technician after 5 minutes`, in a function that waits 15 and then calls',
                },
                correct: true,
                why: {
                  es: 'El comentario dice 5 y el código espera 15: basta leer los dos para comprobarlo. Quien confíe en ese comentario creerá que el técnico recibe el aviso diez minutos antes.',
                  en: 'The comment says 5 and the code waits 15: reading both settles it. Anyone who trusts that comment will think the technician gets the call ten minutes earlier.',
                },
              },
              {
                id: 'incomplete',
                text: {
                  es: '`// guarda la avería`, en una función que la guarda y además le avisa al portero',
                  en: '`// saves the breakdown`, in a function that saves it and also tells the doorman',
                },
                correct: false,
                why: {
                  es: 'Lo que dice es cierto, aunque le falte una parte. Con «compruebe que los comentarios sean exactos», Claude podría señalarlo. Este criterio lo deja fuera.',
                  en: 'What it says is true, even if a part is missing. With “check that comments are accurate”, Claude might flag it. This criterion leaves it out.',
                },
              },
              {
                id: 'badly-written',
                text: {
                  es: '`// ordena los piso desde el 1`, mal escrito, en una función que los ordena así',
                  en: '`// sort the floor from 1 up`, badly written, in a function that sorts them that way',
                },
                correct: false,
                why: {
                  es: 'Está mal escrito, pero dice la verdad. Corregir la redacción sería otra categoría, y esta instrucción no la pide.',
                  en: 'It is badly written, but it tells the truth. Fixing the wording would be another category, and this instruction doesn’t ask for it.',
                },
              },
              {
                id: 'old-note',
                text: {
                  es: '`// idea de Teresa, 2019`, en una función que calcula el peso máximo de la cabina',
                  en: '`// idea by Teresa, 2019`, in a function that works out the maximum load of the cabin',
                },
                correct: false,
                why: {
                  es: 'No afirma nada sobre lo que hace el código, así que no puede contradecirlo. Claude puede estar muy seguro de que esa nota sobra, y aun así el criterio no la incluye.',
                  en: 'It claims nothing about what the code does, so it can’t contradict it. Claude can be very sure that the note is useless, and the criterion still doesn’t include it.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'report-and-skip',
      title: {
        es: 'Dos listas: qué informar y qué omitir',
        en: 'Two lists: what to report and what to skip',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Violeta repasó con el equipo los comentarios de un mes y preguntó por cada uno: «¿Lo corregimos?». De las respuestas salieron dos listas, que guardó en `REVIEW.md`, un archivo en la raíz del repositorio que Claude Code usa solo para las revisiones.[^cc-code-review-customize] Compare las líneas marcadas con «avise de los problemas que encuentre».',
            en: 'Violeta went through a month of comments with the team and asked about each one: “Did we fix it?” The answers gave her two lists, which she keeps in `REVIEW.md`, a file at the root of the repository that Claude Code uses only for reviews.[^cc-code-review-customize] Compare the marked lines with “report any problems you find”.',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'REVIEW.md, qué informar y qué omitir',
            en: 'REVIEW.md, what to report and what to skip',
          },
          code: {
            es: `# Instrucciones de revisión

## Informe
- Un puntaje, una fecha o un cupo distintos de los que
  describe docs/admission-rules.md
- El nombre, el documento o la dirección de un niño en
  un registro (log)
- Un comentario que afirma algo que el código no hace

## Omita
- Formato y orden de los imports: los corrige el linter
- Nombres cortos y otros gustos de estilo
- El bloque repetido en src/schools/: cada escuela tiene
  su propio archivo a propósito

## Evidencia
- Cite archivo:línea para todo lo que afirme sobre el
  código. No lo deduzca del nombre de una función`,
            en: `# Review instructions

## Report
- A score, a date or a place that differs from what
  docs/admission-rules.md describes
- A child's name, ID number or address written to
  a log
- A comment that claims something the code doesn't do

## Skip
- Formatting and import order: the linter fixes them
- Short names and other matters of style
- The repeated block in src/schools/: each school has
  its own file on purpose

## Evidence
- Cite file:line for every claim about the code. Don't
  infer it from the name of a function`,
          },
          highlight: [4, 5, 6, 7, 8, 11, 12, 13, 14],
        },
        {
          kind: 'text',
          body: {
            es: 'La primera lista nombra errores y fallas de seguridad. La segunda tiene dos clases de cosas: detalles de estilo (minor style), que aquí ya corrige un programa llamado linter, y costumbres del proyecto (local patterns), que desde fuera parecen un error. Escribir las dos listas es lo que pide la guía, en lugar de filtrar por la confianza del modelo. La confianza sirve después, para decidir qué hallazgos revisa una persona.[^ccar-f-guide]',
            en: 'The first list names bugs and security flaws. The second has two kinds of things: minor style (detalles de estilo), which here a program called a linter already fixes, and local patterns (costumbres del proyecto), which look like a mistake from outside. Writing both lists is what the guide asks for, instead of filtering by the model’s confidence. Confidence helps later, to decide which findings a person reviews.[^ccar-f-guide]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Lo que se omite también tiene que ser concreto. «No revise `src/schools/`» habría callado el bloque repetido y, con él, cualquier puntaje mal calculado en esa carpeta. Violeta omitió el patrón y dejó la carpeta dentro de la revisión.',
            en: 'What you skip has to be concrete too. “Don’t review `src/schools/`” would have silenced the repeated block and, with it, any wrong score in that folder. Violeta skipped the pattern and kept the folder in the review.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La última parte evita otra clase de falsa alarma: Claude a veces suponía qué hacía una función a partir de su nombre. Para esos casos, la documentación propone exigir que cite el archivo y la línea.[^cc-code-review-customize]',
            en: 'The last part prevents another kind of false alarm: Claude sometimes guessed what a function did from its name. For those cases, the documentation suggests requiring it to cite the file and the line.[^cc-code-review-customize]',
          },
        },
      ],
    },
    {
      id: 'one-noisy-category',
      title: {
        es: 'Una categoría ruidosa desacredita a las demás',
        en: 'One noisy category discredits the rest',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'En Primer Timbre, casi todos los hallazgos sobre puntajes eran correctos, y casi ninguno de los que hablaban de comentarios del código. El equipo no llevaba esa cuenta. Aprendió que abrir la revisión era perder el tiempo, y dejó de leer todos los avisos, también los de puntajes. La guía describe ese efecto: las categorías con muchas falsas alarmas minan la confianza en las que aciertan.[^ccar-f-guide]',
            en: 'At Primer Timbre, almost all the findings about scores were right, and almost none of the ones about comments in the code. The team wasn’t keeping count. It learned that opening the review was a waste of time, and stopped reading every warning, the ones about scores included. The guide describes that effect: categories with many false positives undermine confidence in the accurate ones.[^ccar-f-guide]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Reescribir un criterio y probarlo lleva días. Mientras tanto, cada falsa alarma nueva le da otra razón a la gente para no leer. Por eso la guía aconseja desactivar por un tiempo (temporarily disable) la categoría ruidosa y mejorar sus instrucciones mientras está apagada.[^ccar-f-guide] Así llegó Violeta a sus dos listas:',
            en: 'Rewriting a criterion and testing it takes days. Meanwhile, each new false alarm gives people one more reason not to read. That is why the guide advises you to temporarily disable the noisy category (desactivarla por un tiempo) and improve its instructions while it is off.[^ccar-f-guide] This is how Violeta got to her two lists:',
          },
        },
        {
          kind: 'list',
          ordered: true,
          items: [
            {
              es: '**Contar.** Por cada categoría, anotó cuántos hallazgos corrigió el equipo y cuántos descartó. El equipo de Claude Code también mide el ruido de su revisión por lo que la gente hace con cada comentario.[^eng-claude-code-review-team]',
              en: '**Count.** For each category, she wrote down how many findings the team fixed and how many it dismissed. The Claude Code team also measures the noise of its review by what people do with each comment.[^eng-claude-code-review-team]',
            },
            {
              es: '**Apagar.** Pasó los comentarios del código a la lista de omitir de `REVIEW.md`, que admite categorías enteras.[^cc-code-review-customize] Los puntajes y los datos de los niños siguieron encendidos.',
              en: '**Turn off.** She moved comments in the code to the skip list in `REVIEW.md`, which can hold whole categories.[^cc-code-review-customize] Scores and children’s data stayed on.',
            },
            {
              es: '**Reescribir.** Con las falsas alarmas a la vista, cambió «que sean exactos» por «que afirme algo que el código no hace».',
              en: '**Rewrite.** With the false alarms in front of her, she changed “are accurate” to “claims something the code doesn’t do”.',
            },
            {
              es: '**Probar.** Pasó el criterio nuevo por pull requests que el equipo ya había revisado, algunas sin ningún problema, y contó otra vez.',
              en: '**Test.** She ran the new criterion on pull requests the team had already reviewed, some with no problems at all, and counted again.',
            },
            {
              es: '**Encender.** La categoría volvió cuando casi todo lo que informaba merecía un arreglo.',
              en: '**Turn on.** The category came back when almost everything it reported deserved a fix.',
            },
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Apagarla tiene un precio: durante esos días, un comentario engañoso puede pasar sin aviso. Por eso se apaga la categoría que falla y no la revisión completa.',
            en: 'Turning it off has a price: during those days, a misleading comment can get through without a warning. That is why you turn off the category that fails and not the whole review.',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-unread-warning',
            type: 'single',
            objective: 'restore-trust',
            prompt: {
              es: 'Claude revisa el código que controla los semáforos de una ciudad. En enero solo comentaba los tiempos de cruce, y el equipo corrigió 13 de 14 avisos. En febrero empezó a comentar también la documentación: 90 avisos al mes, de los que sirven 7. En abril hubo otros 14 avisos de cruce, todos correctos, y el equipo corrigió 3. ¿Qué lo explica mejor?',
              en: 'Claude reviews the code that controls a city’s traffic lights. In January it commented only on crossing times, and the team fixed 13 of 14 warnings. In February it also started commenting on the documentation: 90 warnings a month, of which 7 are useful. In April there were 14 more warnings about crossing times, all of them right, and the team fixed 3. What explains it best?',
            },
            options: [
              {
                id: 'lost-credit',
                text: {
                  es: 'Las falsas alarmas sobre la documentación le quitaron crédito a toda la revisión.',
                  en: 'The false alarms about the documentation cost the whole review its credibility.',
                },
                correct: true,
                why: {
                  es: 'Los avisos de cruce siguen acertando, pero ahora llegan mezclados con 83 falsas alarmas al mes. El equipo aprendió que leer la revisión no vale la pena, y se pierde también los correctos.',
                  en: 'The warnings about crossing times are still right, but now they arrive mixed with 83 false alarms a month. The team learned that the review isn’t worth reading, and it misses the correct ones too.',
                },
              },
              {
                id: 'old-criterion',
                text: {
                  es: 'El criterio de los tiempos de cruce quedó desactualizado, y el equipo ya no confía en él.',
                  en: 'The criterion for crossing times is out of date, and the team no longer trusts it.',
                },
                correct: false,
                why: {
                  es: 'Los 14 avisos de abril eran correctos, así que ese criterio todavía funciona. Lo que cambió desde enero es lo que llega junto a ellos.',
                  en: 'The 14 warnings in April were right, so that criterion still works. What changed since January is what arrives along with them.',
                },
              },
              {
                id: 'no-severity',
                text: {
                  es: 'Los avisos de cruce no dicen su gravedad, y el equipo los deja para más adelante.',
                  en: 'The warnings about crossing times don’t state a severity, and the team leaves them for later.',
                },
                correct: false,
                why: {
                  es: 'Eso habría pasado también en enero, cuando el equipo corrigió 13 de 14. Una etiqueta de gravedad ayuda a ordenar mientras la gente todavía lee la revisión.',
                  en: 'That would have happened in January too, when the team fixed 13 of 14. A severity label helps people sort findings while they still read the review.',
                },
              },
              {
                id: 'few-comments',
                text: {
                  es: 'Claude comenta poco los tiempos de cruce, y el equipo no espera avisos sobre ellos.',
                  en: 'Claude comments little on crossing times, and the team doesn’t expect warnings about them.',
                },
                correct: false,
                why: {
                  es: 'En enero también fueron 14, y el equipo los leyó. Pocos avisos y casi todos correctos es lo que se busca.',
                  en: 'There were 14 in January too, and the team read them. A few warnings, almost all of them right, is what you want.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'severity-with-code',
      title: {
        es: 'La gravedad se define con consecuencias y código',
        en: 'Define severity with consequences and code',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Quedaba un problema. Claude ponía una [[severity|gravedad]] (severity) a cada hallazgo, y una fecha límite mal comparada salió como «alta» un lunes y como «baja» el jueves. Las instrucciones decían «indique la gravedad: alta, media o baja» y nada más. Cada revisión tenía que decidir otra vez qué significaba «alta».',
            en: 'One problem was left. Claude gave each finding a [[severity|severity]] (gravedad), and a deadline compared the wrong way came out as “high” one Monday and “low” that Thursday. The instructions said “give the severity: high, medium or low” and nothing else. Every review had to decide all over again what “high” meant.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La guía pide criterios de gravedad explícitos, con ejemplos de código concretos para cada nivel (concrete code examples for each severity level).[^ccar-f-guide] Así los escribió Violeta. Las líneas marcadas son los ejemplos.',
            en: 'The guide asks for explicit severity criteria, with concrete code examples for each level.[^ccar-f-guide] This is how Violeta wrote them. The marked lines are the examples.',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'REVIEW.md, la parte de la gravedad',
            en: 'REVIEW.md, the part about severity',
          },
          code: {
            es: `## Gravedad

### Alta
Una familia recibe un puntaje, una fecha o una respuesta
equivocados, o queda expuesto un dato de un niño.

    // debe sumar, y resta
    if (child.hasSibling) score -= 10

### Media
Falla con un dato posible, y la familia ve un error
en vez de una respuesta.

    // ¿y si no hay contactos?
    const phone = contacts[0].phone

### Baja
El resultado es correcto, pero el código hace trabajo
de más.

    // hace la misma cuenta dos veces
    if (countPlaces(id) > 0) return countPlaces(id)`,
            en: `## Severity

### High
A family gets a wrong score, date or answer,
or a child's data is exposed.

    // should add, and it subtracts
    if (child.hasSibling) score -= 10

### Medium
It fails on data that can happen, and the family sees
an error instead of an answer.

    // what if there are no contacts?
    const phone = contacts[0].phone

### Low
The result is right, but the code does more work than
it needs to.

    // does the same count twice
    if (countPlaces(id) > 0) return countPlaces(id)`,
          },
          highlight: [7, 8, 14, 15, 21, 22],
        },
        {
          kind: 'text',
          body: {
            es: 'Cada nivel dice qué consecuencia tiene el error, y el código muestra cómo se ve. En estos criterios no cuenta cuánto cuesta arreglarlo. El error de los hermanos se corrige con un signo, y su gravedad es alta porque deja a un niño sin cupo.',
            en: 'Each level says what the bug leads to, and the code shows what it looks like. In these criteria, how much work the fix takes doesn’t count. The sibling bug is fixed by changing one sign, and its severity is high because it costs a child a place.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Los niveles los elige cada equipo. Code Review, el servicio de revisión de Claude, usa tres: «Important», que conviene corregir antes de integrar; «Nit», un detalle menor; y «Pre-existing», un error que ya estaba antes de la pull request.[^cc-code-review-prs]',
            en: 'Each team chooses its levels. Code Review, Claude’s review service, uses three: “Important”, which should be fixed before merging; “Nit”, a minor issue; and “Pre-existing”, a bug that was there before the pull request.[^cc-code-review-prs]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Un mes después, la revisión de una pull request trajo dos hallazgos. Uno decía que un niño nacido el 29 de febrero quedaba fuera de su grado. Lo leyó la misma persona que había escrito el cambio, y lo corrigió antes de integrarlo.',
            en: 'A month later, the review of one pull request brought two findings. One said that a child born on February 29 was left out of their grade. The person who had written the change read it, and fixed it before merging.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Qué cambiar según lo que usted ve',
            en: 'What to change, depending on what you see',
          },
          columns: [
            { es: 'Lo que usted ve', en: 'What you see' },
            { es: 'La causa', en: 'The cause' },
            { es: 'El cambio', en: 'The change' },
          ],
          rows: [
            [
              {
                es: 'Muchos comentarios que son cuestión de gusto',
                en: 'Many comments that are a matter of taste',
              },
              {
                es: 'La instrucción no dice qué es un problema',
                en: 'The instruction doesn’t say what a problem is',
              },
              {
                es: 'Un criterio que se pueda comprobar',
                en: 'A criterion that can be checked',
              },
            ],
            [
              {
                es: 'Comentarios ciertos sobre algo que el equipo hace a propósito',
                en: 'True comments about something the team does on purpose',
              },
              {
                es: 'Claude no conoce esa costumbre',
                en: 'Claude doesn’t know about that pattern',
              },
              {
                es: 'Nombrarla en la lista de omitir',
                en: 'Name it in the skip list',
              },
            ],
            [
              {
                es: 'Nadie lee ni los avisos correctos',
                en: 'Nobody reads even the correct warnings',
              },
              {
                es: 'Una categoría con muchas falsas alarmas',
                en: 'One category with many false positives',
              },
              {
                es: 'Apagar esa categoría mientras se reescribe',
                en: 'Turn that category off while you rewrite it',
              },
            ],
            [
              {
                es: 'El mismo error recibe gravedades distintas',
                en: 'The same bug gets different severities',
              },
              {
                es: 'Los niveles no están definidos',
                en: 'The levels aren’t defined',
              },
              {
                es: 'Una consecuencia y un ejemplo de código por nivel',
                en: 'A consequence and a code example for each level',
              },
            ],
          ],
        },
      ],
    },
  ],
  takeaways: [
    {
      es: 'Un criterio explícito dice qué tiene que pasar para que algo sea un hallazgo. «Compruebe que sea bueno» no lo dice.',
      en: 'An explicit criterion says what has to happen for something to be a finding. “Check that it’s good” doesn’t.',
    },
    {
      es: '«Sea conservador» y «solo con alta confianza» no definen qué es un problema. Además, pueden callar un error real.',
      en: '“Be conservative” and “only with high confidence” don’t define what a problem is. They can also silence a real bug.',
    },
    {
      es: 'Escriba dos listas: qué informar (errores, seguridad) y qué omitir (estilo menor, costumbres del proyecto). Omita el patrón, no la carpeta entera.',
      en: 'Write two lists: what to report (bugs, security) and what to skip (minor style, local patterns). Skip the pattern, not the whole folder.',
    },
    {
      es: 'Una categoría con muchas falsas alarmas hace que nadie lea las que aciertan. Apáguela por un tiempo, reescriba su criterio, pruébelo y vuelva a encenderla.',
      en: 'A category with many false positives makes people stop reading the accurate ones. Turn it off for a while, rewrite its criterion, test it, and turn it back on.',
    },
    {
      es: 'Para que el mismo error reciba la misma gravedad, defina cada nivel con una consecuencia y un ejemplo de código.',
      en: 'For the same bug to get the same severity, define each level with a consequence and a code example.',
    },
  ],
  terms: [
    {
      id: 'finding',
      term: { es: 'hallazgo', en: 'finding' },
      definition: {
        es: 'Cada cosa que una revisión señala, con el lugar donde está y el problema que ve en ella.',
        en: 'Each thing a review points out, with the place where it is and the problem it sees there.',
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
    {
      id: 'precision',
      term: { es: 'precisión', en: 'precision' },
      definition: {
        es: 'De todo lo que una revisión señala, la parte que resulta ser un problema real. Con muchas falsas alarmas, baja.',
        en: 'Out of everything a review points out, the share that turns out to be a real problem. Many false positives bring it down.',
      },
    },
    {
      id: 'explicit-criterion',
      term: { es: 'criterio explícito', en: 'explicit criterion' },
      definition: {
        es: 'Regla que dice qué hecho convierte algo en un hallazgo, de modo que dos personas marquen lo mismo.',
        en: 'A rule that says which fact turns something into a finding, so that two people would flag the same things.',
      },
    },
    {
      id: 'severity',
      term: { es: 'gravedad', en: 'severity' },
      definition: {
        es: 'Nivel que indica cuánto daño causa un problema. Es constante cuando cada nivel tiene una consecuencia definida y un ejemplo.',
        en: 'A level that says how much harm a problem causes. It is consistent when each level has a defined consequence and an example.',
      },
    },
  ],
  practice: [
    {
      id: 'practice-gas-messages',
      type: 'single',
      objective: 'tell-criterion-from-caution',
      prompt: {
        es: 'Una distribuidora de gas quiere que Claude marque los mensajes urgentes de sus clientes, para enviar a un técnico. El criterio dice «marque como urgente lo que parezca grave». Antes de usarlo, dos empleadas lo aplicaron a los mismos 30 mensajes: una marcó 14 y la otra 5. ¿Qué conviene hacer primero?',
        en: 'A gas company wants Claude to mark its customers’ urgent messages, so that it can send a technician. The criterion says “mark as urgent anything that seems serious”. Before using it, two employees applied it to the same 30 messages: one marked 14 and the other 5. What should the company do first?',
      },
      hint: {
        es: 'Si dos personas leen lo mismo y responden distinto, piense qué les faltaba saber.',
        en: 'If two people read the same thing and answer differently, think about what they needed to know.',
      },
      options: [
        {
          id: 'name-the-signs',
          text: {
            es: 'Reescribirlo con señales que estén en el mensaje: olor a gas, una llama que no se apaga, mareos',
            en: 'Rewrite it with signs found in the message: a smell of gas, a flame that won’t go out, dizziness',
          },
          correct: true,
          why: {
            es: 'Cada empleada entendió «grave» a su manera, y a Claude le pasaría igual. Un olor a gas está en el mensaje o no está.',
            en: 'Each employee read “serious” in her own way, and so would Claude. A smell of gas is either in the message or it isn’t.',
          },
        },
        {
          id: 'one-reader',
          text: {
            es: 'Usarlo ya con Claude, porque un solo lector aplicará la misma medida a todos los mensajes',
            en: 'Start using it with Claude, because a single reader will apply the same measure to every message',
          },
          correct: false,
          why: {
            es: 'Un solo lector no arregla la medida, que sigue sin decir qué es grave. Claude puede enviar al técnico por una factura reclamada con enojo.',
            en: 'A single reader doesn’t fix the measure, which still doesn’t say what serious is. Claude may send the technician over an angry complaint about a bill.',
          },
        },
        {
          id: 'be-cautious',
          text: {
            es: 'Agregar «solo con mucha confianza», para quedarse con los mensajes en que las dos coincidieron',
            en: 'Add “only with high confidence”, to keep just the messages the two of them agreed on',
          },
          correct: false,
          why: {
            es: 'La confianza no separa el enojo del peligro. Una fuga contada con calma podría quedar sin marcar.',
            en: 'Confidence doesn’t separate anger from danger. A leak described calmly might go unmarked.',
          },
        },
        {
          id: 'score-out-of-ten',
          text: {
            es: 'Pedir a Claude una nota del 1 al 10 y enviar al técnico cuando el mensaje llegue a 8',
            en: 'Ask Claude for a score from 1 to 10 and send the technician when a message reaches 8',
          },
          correct: false,
          why: {
            es: 'La nota mide lo mismo sin decir qué es. Las dos empleadas tampoco habrían puesto los mismos números.',
            en: 'The score measures the same thing without saying what it is. The two employees wouldn’t have given the same numbers either.',
          },
        },
      ],
    },
    {
      id: 'practice-river-gauges',
      type: 'single',
      objective: 'list-report-and-skip',
      prompt: {
        es: 'Un programa mide el nivel de varios ríos. Cada medidor tiene su propio archivo en `gauges/`, y todos repiten a propósito un bloque de 15 líneas, porque se instalan por separado. Claude comenta esa repetición en cada pull request. También encontró ahí, el mes pasado, una fórmula equivocada. ¿Qué conviene escribir en las instrucciones?',
        en: 'A program measures the level of several rivers. Each gauge has its own file in `gauges/`, and all of them repeat a 15-line block on purpose, because they are installed separately. Claude comments on that repetition in every pull request. Last month it also found a wrong formula there. What should the instructions say?',
      },
      hint: {
        es: 'Busque la opción que calla lo que sobra y conserva lo que sirvió.',
        en: 'Look for the option that silences what is unwanted and keeps what helped.',
      },
      options: [
        {
          id: 'skip-pattern',
          text: {
            es: '«Omita el bloque de lectura repetido en `gauges/`: cada medidor se instala por separado»',
            en: '“Skip the repeated reading block in `gauges/`: each gauge is installed separately”',
          },
          correct: true,
          why: {
            es: 'Nombra la costumbre y el lugar, y deja el resto del archivo dentro de la revisión. Otra fórmula equivocada seguiría recibiendo su comentario.',
            en: 'It names the pattern and the place, and keeps the rest of the file in the review. Another wrong formula would still get its comment.',
          },
        },
        {
          id: 'skip-folder',
          text: {
            es: '«Omita todos los archivos de `gauges/`: el equipo ya conoce bien esa carpeta»',
            en: '“Skip all the files in `gauges/`: the team already knows that folder well”',
          },
          correct: false,
          why: {
            es: 'Calla la repetición y también los errores. La fórmula equivocada del mes pasado estaba en esa carpeta.',
            en: 'It silences the repetition and the bugs with it. Last month’s wrong formula was in that folder.',
          },
        },
        {
          id: 'sure-repetition',
          text: {
            es: '«Informe código repetido solo si está seguro de que la repetición es un problema»',
            en: '“Report repeated code only if you’re sure that the repetition is a problem”',
          },
          correct: false,
          why: {
            es: 'En muchos proyectos, 15 líneas repetidas son un problema, así que Claude puede estar seguro. Le falta saber que en este son a propósito.',
            en: 'In many projects, 15 repeated lines are a problem, so Claude can be sure. What it doesn’t know is that here they are on purpose.',
          },
        },
        {
          id: 'lower-severity',
          text: {
            es: '«Informe el código repetido con gravedad baja y póngalo al final de la revisión»',
            en: '“Report repeated code with low severity and put it at the end of the review”',
          },
          correct: false,
          why: {
            es: 'El equipo no va a corregirlo, así que el comentario sobra con cualquier gravedad. Seguiría llegando en cada pull request.',
            en: 'The team isn’t going to fix it, so the comment is unwanted at any severity. It would still arrive in every pull request.',
          },
        },
      ],
    },
    {
      id: 'practice-guess-from-name',
      type: 'single',
      objective: 'list-report-and-skip',
      prompt: {
        es: 'Un programa organiza torneos de ajedrez. Claude comentó que `previewPairings` solo muestra los emparejamientos y nunca los guarda, porque el nombre lleva la palabra «preview» (vista previa). La función sí los guarda, como se ve en la línea 22 del archivo. Es el cuarto hallazgo de este tipo en un mes. ¿Qué instrucción ataca la causa?',
        en: 'A program runs chess tournaments. Claude commented that `previewPairings` only shows the pairings and never saves them, going by the word “preview”. The function does save them, as line 22 of the file shows. It is the fourth finding of this kind in a month. Which instruction deals with the cause?',
      },
      hint: {
        es: 'Fíjese en qué se basó Claude para afirmar lo que afirmó.',
        en: 'Look at what Claude based its claim on.',
      },
      options: [
        {
          id: 'cite-line',
          text: {
            es: '«Cite archivo y línea para cada afirmación sobre lo que hace una función»',
            en: '“Cite the file and line for every claim about what a function does”',
          },
          correct: true,
          why: {
            es: 'Claude dedujo el comportamiento de un nombre. Para citar la línea tiene que ir al código, y ahí está la respuesta.[^cc-code-review-customize]',
            en: 'Claude inferred the behavior from a name. To cite the line, it has to go to the code, and the answer is there.[^cc-code-review-customize]',
          },
        },
        {
          id: 'add-confidence',
          text: {
            es: '«Escriba junto a cada afirmación su porcentaje de confianza, del 0 al 100»',
            en: '“Write your confidence next to every claim, as a percentage from 0 to 100”',
          },
          correct: false,
          why: {
            es: 'El porcentaje saldría de la misma suposición. Con un nombre tan claro, Claude puede estar muy seguro y equivocarse igual.',
            en: 'The percentage would come from the same guess. With a name that clear, Claude can be very sure and still be wrong.',
          },
        },
        {
          id: 'skip-preview',
          text: {
            es: '«Omita las funciones que tengan la palabra “preview” en el nombre»',
            en: '“Skip the functions that have the word ‘preview’ in their names”',
          },
          correct: false,
          why: {
            es: 'Calla este caso y deja los demás. El próximo nombre engañoso será otro, y un error real dentro de esas funciones pasaría sin aviso.',
            en: 'It silences this case and leaves the others. The next misleading name will be a different one, and a real bug in those functions would get through.',
          },
        },
        {
          id: 'read-carefully',
          text: {
            es: '«Lea el código con más atención y evite las conclusiones apresuradas»',
            en: '“Read the code more carefully and avoid jumping to conclusions”',
          },
          correct: false,
          why: {
            es: 'No dice qué cuenta como haber leído. Una cita sí se puede comprobar: la línea respalda la afirmación o no la respalda.',
            en: 'It doesn’t say what counts as having read it. A citation can be checked: the line either supports the claim or it doesn’t.',
          },
        },
      ],
    },
    {
      id: 'practice-which-to-turn-off',
      type: 'single',
      objective: 'restore-trust',
      prompt: {
        es: 'Un funicular vende sus pasajes en una aplicación que Claude revisa. El equipo contó un mes de hallazgos. Cobros: 9, y corrigió 8. Permisos: 14, y corrigió 12. Pruebas: 20, y corrigió 13. Documentación: 80, y corrigió 5. Casi nadie abre ya la revisión. ¿Qué decisión conviene?',
        en: 'A funicular railway sells its tickets in an app that Claude reviews. The team counted a month of findings. Charges: 9, of which it fixed 8. Permissions: 14, fixed 12. Tests: 20, fixed 13. Documentation: 80, fixed 5. Hardly anyone opens the review any more. Which decision makes sense?',
      },
      hint: {
        es: 'Reste: ¿de dónde salen casi todas las falsas alarmas?',
        en: 'Subtract: where do almost all the false alarms come from?',
      },
      options: [
        {
          id: 'only-docs',
          text: {
            es: 'Apagar la documentación, mejorar su criterio y dejar encendidas las otras tres',
            en: 'Turn documentation off, improve its criterion and leave the other three on',
          },
          correct: true,
          why: {
            es: 'De las 85 falsas alarmas, 75 son de documentación. Sin ella quedan 43 hallazgos, y 33 merecieron un arreglo: vuelve a valer la pena abrir la revisión.',
            en: 'Of the 85 false alarms, 75 are about documentation. Without it, 43 findings are left, and 33 of them deserved a fix: the review is worth opening again.',
          },
        },
        {
          id: 'docs-and-tests',
          text: {
            es: 'Apagar la documentación y las pruebas, y dejar las dos categorías que menos fallan',
            en: 'Turn documentation and tests off, and leave the two categories that fail least',
          },
          correct: false,
          why: {
            es: 'La categoría de pruebas acertó 13 veces de 20. Apagarla quita 7 falsas alarmas y, con ellas, 13 hallazgos que el equipo corrigió.',
            en: 'The tests category was right 13 times out of 20. Turning it off removes 7 false alarms and, with them, 13 findings the team fixed.',
          },
        },
        {
          id: 'whole-review',
          text: {
            es: 'Apagar la revisión completa y volver a encenderla con las cuatro mejoradas',
            en: 'Turn the whole review off and turn it back on with all four improved',
          },
          correct: false,
          why: {
            es: 'Cobros y permisos ya funcionan. Con la revisión apagada, nadie recibiría sus avisos, que son los más útiles.',
            en: 'Charges and permissions already work. With the review off, nobody would get their warnings, which are the most useful ones.',
          },
        },
        {
          id: 'cap-comments',
          text: {
            es: 'Dejar las cuatro encendidas y limitar la revisión a cinco hallazgos por cambio',
            en: 'Leave all four on and limit the review to five findings for each change',
          },
          correct: false,
          why: {
            es: 'El límite recorta la cantidad y conserva la mezcla: casi dos de cada tres hallazgos serían de documentación. Un cobro equivocado podría quedar fuera de los cinco.',
            en: 'The limit cuts the number and keeps the mix: almost two out of three findings would be about documentation. A wrong charge could be left out of the five.',
          },
        },
      ],
    },
    {
      id: 'practice-extra-day',
      type: 'single',
      objective: 'define-severity',
      prompt: {
        es: 'Una tienda alquila sillas de ruedas. Sus criterios dicen: «Alta: el cliente recibe un cobro o una fecha equivocados. Media: la página falla y muestra un error. Baja: el resultado es correcto, pero el código hace trabajo de más». Claude encontró que un alquiler que empieza el 31 de cualquier mes cobra un día de más. Se arregla en una línea. ¿Qué gravedad le toca?',
        en: 'A shop rents out wheelchairs. Its criteria say: “High: the customer gets a wrong charge or date. Medium: the page fails and shows an error. Low: the result is right, but the code does more work than it needs to.” Claude found that a rental starting on the 31st of any month is charged one extra day. The fix takes one line. Which severity does it get?',
      },
      hint: {
        es: 'Los criterios hablan de lo que recibe el cliente. Busque qué recibe aquí.',
        en: 'The criteria are about what the customer gets. Look for what they get here.',
      },
      options: [
        {
          id: 'high',
          text: {
            es: 'Alta, porque el cliente paga un día que no usó',
            en: 'High, because the customer pays for a day they didn’t use',
          },
          correct: true,
          why: {
            es: 'El criterio nombra esa consecuencia: un cobro equivocado. Eso basta para decidir, y otra persona llegaría al mismo nivel.',
            en: 'The criterion names that consequence: a wrong charge. That is enough to decide, and another person would reach the same level.',
          },
        },
        {
          id: 'medium',
          text: {
            es: 'Media, porque el programa falla solo con algunas fechas',
            en: 'Medium, because the program fails only on some dates',
          },
          correct: false,
          why: {
            es: 'En estos criterios, media es que la página muestre un error. Aquí la página funciona y cobra mal, así que puede que el cliente ni se entere.',
            en: 'In these criteria, medium means the page shows an error. Here the page works and charges the wrong amount, so the customer may not even notice.',
          },
        },
        {
          id: 'low-rare',
          text: {
            es: 'Baja, porque ocurre siete días al año como mucho',
            en: 'Low, because it happens on seven days a year at most',
          },
          correct: false,
          why: {
            es: 'La frecuencia no aparece en los criterios. A quien alquila un día 31 le cobran de más, aunque al resto no.',
            en: 'How often it happens isn’t in the criteria. Anyone who rents on a 31st is overcharged, even if nobody else is.',
          },
        },
        {
          id: 'low-quick-fix',
          text: {
            es: 'Baja, porque el arreglo cabe en una sola línea',
            en: 'Low, because the fix fits in a single line',
          },
          correct: false,
          why: {
            es: 'El largo del arreglo mide el trabajo del equipo y no el daño al cliente. Un error de una línea puede cobrar de más a cientos de personas.',
            en: 'The length of the fix measures the team’s work, not the harm to the customer. A one-line bug can overcharge hundreds of people.',
          },
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'quiz-subtitles',
      type: 'single',
      objective: 'tell-criterion-from-caution',
      prompt: {
        es: 'Una empresa traduce subtítulos de películas, y Claude los revisa antes de entregarlos. Con la instrucción «señale las traducciones malas» da 40 avisos por película, y los traductores aceptan 8. Casi todos los que rechazan proponen un sinónimo. ¿Qué conviene cambiar?',
        en: 'A company translates film subtitles, and Claude reviews them before delivery. With the instruction “flag bad translations” it gives 40 warnings per film, and the translators accept 8. Almost all the ones they reject suggest a synonym. What should they change?',
      },
      options: [
        {
          id: 'define-bad',
          text: {
            es: 'Decir qué es un error: el subtítulo cambia un dato, omite una negación o no cabe en la pantalla',
            en: 'Say what an error is: the subtitle changes a fact, drops a negation or doesn’t fit on the screen',
          },
          correct: true,
          why: {
            es: 'Nadie le ha dicho a Claude qué es una mala traducción, y por eso también señala los sinónimos. Con esos tres hechos, un sinónimo deja de ser un aviso.',
            en: 'Nobody has told Claude what a bad translation is, so it flags synonyms too. With those three facts, a synonym stops being a warning.',
          },
        },
        {
          id: 'more-conservative',
          text: {
            es: 'Agregar una línea a la instrucción: «sea conservador y señale solo lo que esté claramente mal»',
            en: 'Add a line to the instruction: “be conservative and flag only what is clearly a bad translation”',
          },
          correct: false,
          why: {
            es: 'Pide menos avisos y no dice cuáles, porque «claramente mal» tampoco está definido. Puede irse el aviso de una negación perdida y quedarse el de un sinónimo.',
            en: 'It asks for fewer warnings and doesn’t say which, because “clearly bad” isn’t defined either. The warning about a lost negation may go and the one about a synonym may stay.',
          },
        },
        {
          id: 'confidence-filter',
          text: {
            es: 'Pedir la confianza de cada aviso y borrar de manera automática los que no lleguen al 90%',
            en: 'Ask for the confidence of each warning and automatically delete those that don’t reach 90%',
          },
          correct: false,
          why: {
            es: 'Claude puede estar seguro de que un sinónimo suena mejor. El filtro lo dejaría pasar, y el traductor lo rechazaría como ahora.',
            en: 'Claude can be sure that a synonym sounds better. The filter would let it through, and the translator would reject it as before.',
          },
        },
        {
          id: 'send-more-context',
          text: {
            es: 'Enviar el guion completo con cada subtítulo, para que Claude conozca mejor toda la historia',
            en: 'Send the full script with every subtitle, so that Claude knows the whole story better',
          },
          correct: false,
          why: {
            es: 'El guion ayudaría si los avisos malentendieran la escena. Aquí entienden bien la frase y proponen otra palabra, que es un asunto de gusto.',
            en: 'The script would help if the warnings misread the scene. Here they understand the line and suggest another word, which is a matter of taste.',
          },
        },
      ],
    },
    {
      id: 'quiz-missing-warning',
      type: 'single',
      objective: 'tell-criterion-from-caution',
      prompt: {
        es: 'Una empresa riega jardines públicos con un programa que Claude revisa. Para recibir menos comentarios, el equipo agregó «informe solo lo grave». Un mes después, un jardín se inundó: el código sumaba litros y galones. El registro de esa revisión muestra que Claude vio la mezcla de unidades, la consideró un detalle y no la informó. ¿Qué lo explica mejor?',
        en: 'A company waters public gardens with a program that Claude reviews. To get fewer comments, the team added “report only what is serious”. A month later, a garden flooded: the code was adding liters to gallons. The log of that review shows that Claude saw the mixed units, took them for a detail and didn’t report them. What best explains what happened?',
      },
      options: [
        {
          id: 'serious-undefined',
          text: {
            es: 'La instrucción no decía qué consecuencias son graves, y Claude fijó el límite por su cuenta',
            en: 'The instruction didn’t say which consequences are serious, and Claude set the limit on its own',
          },
          correct: true,
          why: {
            es: 'Claude encontró el error y lo descartó, porque «grave» quedó a su juicio. Con «informe todo lo que cambie la cantidad de agua» habría tenido que incluirlo.',
            en: 'Claude found the bug and discarded it, because “serious” was left to its judgment. “Report anything that changes the amount of water” would have required it.',
          },
        },
        {
          id: 'cannot-see-units',
          text: {
            es: 'El modelo no reconoce bien los errores de unidades, y hace falta uno más capaz para esa tarea',
            en: 'The model doesn’t recognize unit errors well, and a more capable one is needed for that task',
          },
          correct: false,
          why: {
            es: 'El registro dice que sí vio la mezcla. Un modelo más capaz, con la misma instrucción, también tendría que adivinar qué es grave.',
            en: 'The log says it did see the mix. A more capable model with the same instruction would also have to guess what serious means.',
          },
        },
        {
          id: 'too-much-code',
          text: {
            es: 'El cambio tenía demasiado código, y Claude perdió de vista la suma al llegar al final',
            en: 'The change had too much code, and Claude lost sight of the addition by the time it finished',
          },
          correct: false,
          why: {
            es: 'Eso dejaría un registro sin mención de las unidades. Aquí aparecen, con la decisión de no informarlas.',
            en: 'That would leave a log with no mention of the units. Here they appear, along with the decision not to report them.',
          },
        },
        {
          id: 'needs-emphasis',
          text: {
            es: 'La instrucción estaba escrita sin énfasis, y Claude no le dio la importancia que tenía',
            en: 'The instruction was written without emphasis, and Claude didn’t give it the weight it deserved',
          },
          correct: false,
          why: {
            es: 'Claude la siguió: informó solo lo que le pareció grave. En mayúsculas habría pasado lo mismo.',
            en: 'Claude followed it: it reported only what seemed serious to it. In capital letters, the same thing would have happened.',
          },
        },
      ],
    },
    {
      id: 'quiz-hair-salon',
      type: 'single',
      objective: 'list-report-and-skip',
      prompt: {
        es: 'Una aplicación reserva turnos en peluquerías. El equipo quiere que Claude avise de turnos dobles y de datos de clientes expuestos. Un linter ya corrige el formato, y las funciones muy cortas son una costumbre del proyecto. Hoy casi todos los comentarios son de esas dos cosas. ¿Qué instrucciones convienen?',
        en: 'An app books appointments at hair salons. The team wants Claude to warn about double bookings and exposed customer data. A linter already fixes the formatting, and very short functions are a pattern of the project. Today almost all the comments are about those two things. Which instructions should it use?',
      },
      options: [
        {
          id: 'two-lists',
          text: {
            es: '«Informe turnos dobles y datos de clientes expuestos. Omita el formato y las funciones cortas»',
            en: '“Report double bookings and exposed customer data. Skip formatting and short functions”',
          },
          correct: true,
          why: {
            es: 'Dice las dos cosas que Claude no puede adivinar: qué busca el equipo y qué acepta. El ruido actual queda nombrado y fuera.',
            en: 'It says the two things Claude can’t guess: what the team is looking for and what it accepts. Today’s noise is named and left out.',
          },
        },
        {
          id: 'sort-by-priority',
          text: {
            es: '«Informe turnos dobles, datos expuestos, formato y funciones cortas, en ese orden de prioridad»',
            en: '“Report double bookings, exposed data, formatting and short functions, in that order of priority”',
          },
          correct: false,
          why: {
            es: 'El orden ayuda a leer, pero siguen llegando todos los comentarios que nadie va a corregir. Al final de la lista sobran igual.',
            en: 'The order helps reading, but all the comments nobody is going to fix keep arriving. They are just as unwanted at the end of the list.',
          },
        },
        {
          id: 'important-details',
          text: {
            es: '«Informe los problemas importantes para el negocio y omita los detalles que no aporten valor»',
            en: '“Report the problems that matter to the business and skip the details that add no value”',
          },
          correct: false,
          why: {
            es: 'Parece tener las dos listas y no nombra ninguna categoría. Para Claude, una función de dos líneas puede ser un problema importante.',
            en: 'It looks like it has both lists and names no category. To Claude, a two-line function may be a problem that matters.',
          },
        },
        {
          id: 'label-everything',
          text: {
            es: '«Informe todo lo que encuentre con su categoría, para que cada persona elija qué quiere leer»',
            en: '“Report everything you find with its category, so that each person can choose what to read”',
          },
          correct: false,
          why: {
            es: 'La etiqueta le pasa el trabajo de filtrar a cada lector, en cada pull request. Con tanto ruido, pronto dejarán de abrir la revisión.',
            en: 'The label hands the filtering to every reader, in every pull request. With that much noise, they will soon stop opening the review.',
          },
        },
      ],
    },
    {
      id: 'quiz-photo-archive',
      type: 'single',
      objective: 'list-report-and-skip',
      prompt: {
        es: 'Un archivo de fotos antiguas tiene en `scripts/` programas cortos que escribió gente sin experiencia. Claude comentaba su estilo, y el equipo agregó «no revise `scripts/`». El martes, uno de esos programas borró 300 fotos originales, por un error que estaba en el último cambio. ¿Cómo conviene corregir la instrucción?',
        en: 'An archive of old photographs keeps short programs in `scripts/`, written by people with little experience. Claude used to comment on their style, and the team added “don’t review `scripts/`”. On Tuesday one of those programs deleted 300 original photos, because of a bug in the latest change. How should they correct the instruction?',
      },
      options: [
        {
          id: 'style-only',
          text: {
            es: '«En `scripts/`, omita el estilo e informe lo que pueda borrar o cambiar una foto original»',
            en: '“In `scripts/`, skip style and report anything that could delete or change an original photo”',
          },
          correct: true,
          why: {
            es: 'Lo que molestaba era el estilo, y la instrucción anterior calló la carpeta entera. Esta omite una categoría y conserva la que protege las fotos.',
            en: 'What bothered people was the style, and the old instruction silenced the whole folder. This one skips a category and keeps the one that protects the photos.',
          },
        },
        {
          id: 'review-all-again',
          text: {
            es: '«Revise `scripts/` igual que las demás carpetas e informe todos los problemas que vea»',
            en: '“Review `scripts/` like any other folder and report all the problems you see in it”',
          },
          correct: false,
          why: {
            es: 'El próximo borrado recibiría su aviso, entre decenas de comentarios de estilo. Es la situación que llevó al equipo a callar la carpeta.',
            en: 'The next deletion would get its warning, among dozens of comments on style. That is the situation that led the team to silence the folder.',
          },
        },
        {
          id: 'skip-unless-severe',
          text: {
            es: '«No revise `scripts/`, salvo que el cambio le parezca delicado o fuera de lo común»',
            en: '“Don’t review `scripts/`, unless the change seems delicate or out of the ordinary to you”',
          },
          correct: false,
          why: {
            es: '«Delicado» y «fuera de lo común» dejan la decisión a Claude. El cambio del martes pudo parecer de rutina, porque no dice que se trata de borrar fotos.',
            en: '“Delicate” and “out of the ordinary” leave the decision to Claude. Tuesday’s change may have looked routine, since nothing says that deleting photos is what counts.',
          },
        },
        {
          id: 'move-scripts',
          text: {
            es: '«No revise `scripts/`», y pedir a una persona que lea esa carpeta una vez al mes',
            en: '“Don’t review `scripts/`”, and ask a person to read that folder once a month',
          },
          correct: false,
          why: {
            es: 'El error llegó en un cambio y borró las fotos ese martes. Una lectura mensual lo habría encontrado después del daño.',
            en: 'The bug came in with a change and deleted the photos that Tuesday. A monthly reading would have found it after the damage.',
          },
        },
      ],
    },
    {
      id: 'quiz-back-on',
      type: 'single',
      objective: 'restore-trust',
      prompt: {
        es: 'Una empresa asigna grúas a los autos averiados. Hace dos semanas apagó la categoría «rendimiento» de su revisión automática, porque casi todo lo que informaba era falso, y la gente volvió a leer los comentarios. El criterio nuevo ya está escrito. ¿Qué conviene hacer antes de encender la categoría para todos?',
        en: 'A company sends tow trucks to broken-down cars. Two weeks ago it turned off the “performance” category of its automatic review, because almost everything it reported was false, and people went back to reading the comments. The new criterion is written. What should the company do before turning the category on for everyone?',
      },
      options: [
        {
          id: 'try-known-cases',
          text: {
            es: 'Probarlo con pull requests ya revisadas, de problemas conocidos, y contar las falsas alarmas',
            en: 'Try it on pull requests already reviewed, whose problems are known, and count the false alarms',
          },
          correct: true,
          why: {
            es: 'Como ya se sabe qué tenía cada una, la cuenta dice si el criterio mejoró, y nadie pierde la confianza mientras tanto. Si falla, se corrige y se prueba otra vez.',
            en: 'Since it is known what each one contained, the count shows whether the criterion got better, and nobody loses trust in the meantime. If it fails, fix it and try again.',
          },
        },
        {
          id: 'on-and-ask',
          text: {
            es: 'Encenderla una semana para todo el equipo y preguntar después qué les pareció el resultado',
            en: 'Turn it on for the whole team for a week and ask them afterward what they thought of it',
          },
          correct: false,
          why: {
            es: 'Si el criterio todavía falla, la gente lo descubre leyendo falsas alarmas, justo cuando había vuelto a confiar. Eso se puede saber antes.',
            en: 'If the criterion still fails, people find out by reading false alarms, right when they had started to trust the review again. That can be known beforehand.',
          },
        },
        {
          id: 'ask-claude',
          text: {
            es: 'Pedir a Claude que lea el criterio nuevo y diga si producirá menos falsas alarmas que el anterior',
            en: 'Ask Claude to read the new criterion and say whether it will give fewer false alarms than the old one',
          },
          correct: false,
          why: {
            es: 'La opinión puede sugerir mejoras, pero no cuenta nada. Lo que hace falta es ver qué informa con código real.',
            en: 'Its opinion may suggest improvements, but it counts nothing. What is needed is to see what it reports on real code.',
          },
        },
        {
          id: 'high-confidence-first',
          text: {
            es: 'Encenderla solo para los hallazgos de alta confianza y bajar ese límite un poco cada semana',
            en: 'Turn it on only for high-confidence findings and lower that limit a little every week',
          },
          correct: false,
          why: {
            es: 'Nadie ha comprobado que la confianza de Claude separe aquí lo cierto de lo falso. Podría dejar pasar falsas alarmas muy seguras de sí mismas.',
            en: 'Nobody has checked that Claude’s confidence separates true from false here. It could let through false alarms that are very sure of themselves.',
          },
        },
      ],
    },
    {
      id: 'quiz-leases',
      type: 'single',
      objective: 'restore-trust',
      prompt: {
        es: 'Una inmobiliaria usa Claude para revisar contratos de alquiler. En marzo apagó los avisos sobre cláusulas confusas, porque casi ninguno servía, y las abogadas volvieron a leer los demás. En octubre, un inquilino ganó un reclamo por una cláusula que se podía entender de dos maneras. La categoría seguía apagada, con el mismo criterio de marzo. ¿Qué le faltó al plan?',
        en: 'A real estate agency uses Claude to review leases. In March it turned off the warnings about confusing clauses, because hardly any were useful, and the lawyers went back to reading the rest. In October, a tenant won a claim over a clause that could be understood in two ways. The category was still off, with the same criterion as in March. What was missing from the plan?',
      },
      options: [
        {
          id: 'rewrite-and-return',
          text: {
            es: 'Mejorar el criterio mientras la categoría estaba apagada, probarlo y volver a encenderla',
            en: 'Improving the criterion while the category was off, testing it and turning it back on',
          },
          correct: true,
          why: {
            es: 'Apagar una categoría es una medida temporal, que quita el ruido mientras se mejoran sus instrucciones.[^ccar-f-guide] Aquí nadie las tocó en siete meses, y un problema real pasó sin aviso.',
            en: 'Turning a category off is a temporary measure that removes the noise while its instructions are improved.[^ccar-f-guide] Here nobody touched them in seven months, and a real problem got through without a warning.',
          },
        },
        {
          id: 'never-off',
          text: {
            es: 'Dejarla encendida en marzo con todos sus avisos, para no perder los pocos que servían',
            en: 'Leaving it on in March with all its warnings, so as not to lose the few useful ones',
          },
          correct: false,
          why: {
            es: 'Las abogadas volvieron a leer cuando se fue el ruido. Con la categoría encendida, lo más probable es que tampoco hubieran visto este aviso, ni los buenos de las demás.',
            en: 'The lawyers went back to reading when the noise was gone. With the category on, they would most likely have missed this warning too, and the good ones from the rest.',
          },
        },
        {
          id: 'same-criterion-again',
          text: {
            es: 'Volver a encenderla en abril, cuando las abogadas ya habían vuelto a leer la revisión',
            en: 'Turning it back on in April, once the lawyers had gone back to reading the review',
          },
          correct: false,
          why: {
            es: 'Con el mismo criterio volverían las mismas falsas alarmas, y las abogadas dejarían de leer otra vez. Que haya lectores no mejora las instrucciones.',
            en: 'With the same criterion, the same false alarms would come back, and the lawyers would stop reading again. Having readers doesn’t improve the instructions.',
          },
        },
        {
          id: 'all-off',
          text: {
            es: 'Apagar también las demás categorías y encenderlas todas juntas, con criterios nuevos',
            en: 'Turning the other categories off too, and bringing them all back with new criteria',
          },
          correct: false,
          why: {
            es: 'Las demás daban avisos que las abogadas sí leían. Sin ellas, la inmobiliaria habría firmado contratos sin ninguna revisión durante meses.',
            en: 'The others gave warnings that the lawyers did read. Without them, the agency would have signed leases with no review at all for months.',
          },
        },
      ],
    },
    {
      id: 'quiz-all-critical',
      type: 'single',
      objective: 'define-severity',
      prompt: {
        es: 'Claude revisa el programa de los tableros de vuelos de un aeropuerto. Sus instrucciones piden «crítica, media o baja», sin más detalle. De 60 hallazgos, 47 llegaron como críticos: un vuelo con la puerta equivocada y una sombra mal dibujada llevan la misma etiqueta. El equipo quiere que la etiqueta le sirva para decidir qué arreglar primero. ¿Qué cambio ayuda más?',
        en: 'Claude reviews the program behind an airport’s flight boards. Its instructions ask for “critical, medium or low”, with no more detail. Of 60 findings, 47 came in as critical: a flight with the wrong gate and a badly drawn shadow carry the same label. The team wants the label to help it decide what to fix first. Which change helps most?',
      },
      options: [
        {
          id: 'consequence-and-code',
          text: {
            es: 'Decir en cada nivel qué le pasa al pasajero y mostrar el código de un error así',
            en: 'Say in each level what happens to the passenger and show the code of such a bug',
          },
          correct: true,
          why: {
            es: 'Hoy «crítica» significa lo que Claude decida en cada hallazgo. Con una consecuencia y un ejemplo, la puerta equivocada y la sombra caen en niveles distintos, y siempre en los mismos.',
            en: 'Today “critical” means whatever Claude decides for each finding. With a consequence and an example, the wrong gate and the shadow fall into different levels, and the same ones each time.',
          },
        },
        {
          id: 'limit-critical',
          text: {
            es: 'Limitar a cinco los hallazgos críticos y pasar los demás al nivel siguiente',
            en: 'Limit critical findings to five and move the others down to the next level',
          },
          correct: false,
          why: {
            es: 'Con seis puertas equivocadas, una bajaría a media por falta de sitio. El límite cambia la cantidad y sigue sin decir qué es crítico.',
            en: 'With six wrong gates, one would drop to medium for lack of room. The limit changes the number and still doesn’t say what critical is.',
          },
        },
        {
          id: 'fourth-level',
          text: {
            es: 'Agregar un cuarto nivel, «urgente», por encima de crítica, para lo que no puede esperar',
            en: 'Add a fourth level, “urgent”, above critical, for the things that can’t wait',
          },
          correct: false,
          why: {
            es: 'Sería otro nivel sin definir. Claude tendría que adivinar qué no puede esperar, igual que hoy adivina qué es crítico.',
            en: 'It would be one more undefined level. Claude would have to guess what can’t wait, the way it guesses today what is critical.',
          },
        },
        {
          id: 'reserve-critical',
          text: {
            es: 'Agregar que «crítica» se reserva para los problemas más serios de cada revisión',
            en: 'Add that “critical” is reserved for the most serious problems in each review',
          },
          correct: false,
          why: {
            es: '«Más serios» depende de qué más haya en esa revisión. En una semana tranquila, la sombra volvería a ser crítica.',
            en: '“Most serious” depends on what else is in that review. In a quiet week, the shadow would be critical again.',
          },
        },
      ],
    },
    {
      id: 'quiz-cold-rooms',
      type: 'single',
      objective: 'define-severity',
      prompt: {
        es: 'Un programa vigila las cámaras frías donde una exportadora guarda flores, y suena una alarma si sube la temperatura. El equipo escribe la definición de «gravedad alta» para la revisión de Claude. Quiere que ese nivel señale un riesgo para las flores, y que el mismo error lo reciba en todas las revisiones. ¿Qué definición lo consigue mejor?',
        en: 'A program watches the cold rooms where an exporter keeps flowers, and sounds an alarm if the temperature rises. The team is writing the definition of “high severity” for Claude’s review. It wants that level to mean a risk to the flowers, and the same bug to get it in every review. Which definition does that best?',
      },
      options: [
        {
          id: 'alarm-fails',
          text: {
            es: '«La alarma no suena o suena tarde. Ejemplo: `if (temp > 40)`, cuando el límite es 4»',
            en: '“The alarm doesn’t sound or sounds late. Example: `if (temp > 40)`, when the limit is 4”',
          },
          correct: true,
          why: {
            es: 'Dice una consecuencia que se puede comprobar y muestra cómo se ve en el código. Dos revisiones del mismo error llegan al mismo nivel.',
            en: 'It gives a consequence that can be checked and shows what it looks like in code. Two reviews of the same bug reach the same level.',
          },
        },
        {
          id: 'expert-would-fix',
          text: {
            es: '«Un error que un ingeniero con experiencia consideraría muy peligroso para las flores»',
            en: '“A bug that an experienced engineer would consider very dangerous for the flowers”',
          },
          correct: false,
          why: {
            es: 'Dos ingenieros no ven el mismo peligro, y Claude tendría que imaginar qué diría uno. Falta decir qué tiene que pasar para que las flores corran riesgo.',
            en: 'Two engineers don’t see the same danger, and Claude would have to imagine what one would say. It doesn’t say what has to happen for the flowers to be at risk.',
          },
        },
        {
          id: 'sure-and-central',
          text: {
            es: '«Un hallazgo con más del 90% de confianza en el archivo que mide la temperatura»',
            en: '“A finding with more than 90% confidence in the file that measures the temperature”',
          },
          correct: false,
          why: {
            es: 'La confianza dice qué tan seguro está Claude, y no cuánto daño hace el error. Un nombre mal escrito en ese archivo entraría como grave.',
            en: 'Confidence says how sure Claude is, not how much harm the bug does. A misspelled name in that file would count as high.',
          },
        },
        {
          id: 'complex-logic',
          text: {
            es: '«El arreglo toca más de cinco archivos. Ejemplo: `readSensor()`, que se usa en seis»',
            en: '“The fix touches more than five files. Example: `readSensor()`, which is used in six”',
          },
          correct: false,
          why: {
            es: 'Se puede comprobar, pero mide el trabajo del equipo y no el riesgo. Una alarma que nunca suena puede ser un número mal escrito en una sola línea, y quedaría fuera.',
            en: 'It can be checked, but it measures the team’s work and not the risk. An alarm that never sounds can be one mistyped number on a single line, and it would be left out.',
          },
        },
      ],
    },
  ],
  flashcards: [
    {
      id: 'card-explicit-criterion',
      front: {
        es: '¿Qué tiene un criterio explícito que no tiene «compruebe que sea bueno»?',
        en: 'What does an explicit criterion have that “check that it’s good” doesn’t?',
      },
      back: {
        es: 'Dice qué tiene que pasar para que algo sea un hallazgo. Por ejemplo: el comentario afirma algo que el código no hace.',
        en: 'It says what has to happen for something to be a finding. For example: the comment claims something the code doesn’t do.',
      },
    },
    {
      id: 'card-be-conservative',
      front: {
        es: '¿Por qué «sea conservador» no arregla una revisión con muchas falsas alarmas?',
        en: 'Why doesn’t “be conservative” fix a review with many false positives?',
      },
      back: {
        es: 'Porque no dice qué es un problema. Claude puede estar muy seguro de un asunto de gusto, y puede callar un error real.',
        en: 'Because it doesn’t say what a problem is. Claude can be very sure about a matter of taste, and it can silence a real bug.',
      },
    },
    {
      id: 'card-two-lists',
      front: {
        es: 'Según la guía, ¿qué informa una revisión y qué omite?',
        en: 'According to the guide, what does a review report and what does it skip?',
      },
      back: {
        es: 'Informa errores y problemas de seguridad. Omite el estilo menor y las costumbres del proyecto (local patterns).',
        en: 'It reports bugs and security problems. It skips minor style and local patterns.',
      },
    },
    {
      id: 'card-trust',
      front: {
        es: '¿Cómo afecta a las demás una categoría con muchas falsas alarmas?',
        en: 'How does a category with many false positives affect the others?',
      },
      back: {
        es: 'Les quita crédito. La gente deja de leer toda la revisión, también los avisos correctos.',
        en: 'It costs them their credibility. People stop reading the whole review, including the correct warnings.',
      },
    },
    {
      id: 'card-turn-off',
      front: {
        es: 'Una categoría da casi solo falsas alarmas y mejorarla llevará semanas. ¿Qué se hace primero?',
        en: 'A category gives almost only false positives, and improving it will take weeks. What comes first?',
      },
      back: {
        es: 'Apagar esa categoría por un tiempo (temporarily disable) y dejar las demás. Vuelve cuando el criterio nuevo pasa la prueba con casos conocidos.',
        en: 'Temporarily disable that category and leave the others on. It comes back when the new criterion does well on known cases.',
      },
    },
    {
      id: 'card-severity',
      front: {
        es: 'El mismo error sale como «alta» un día y «baja» otro. ¿Qué falta?',
        en: 'The same bug comes out “high” one day and “low” another. What is missing?',
      },
      back: {
        es: 'Definir cada nivel de gravedad con una consecuencia y un ejemplo de código.',
        en: 'A definition of each severity level, with a consequence and a code example.',
      },
    },
    {
      id: 'card-precision',
      front: {
        es: 'Una revisión publica 50 hallazgos y 20 son reales. ¿Cuál es su precisión (precision)?',
        en: 'A review posts 50 findings and 20 are real. What is its precision?',
      },
      back: {
        es: '40%: los reales entre todos los publicados. Las otras 30 son falsas alarmas (false positives).',
        en: '40%: the real ones out of all those posted. The other 30 are false positives.',
      },
    },
  ],
}
