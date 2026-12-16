import type { Lesson } from '@/lib/content/schema'

export const BREAKING_DOWN_WORK: Lesson = {
  id: 'breaking-down-work',
  title: {
    es: 'Divida el trabajo según cuánto sabe de él',
    en: 'Divide the work by how much you know about it',
  },
  summary: {
    es: 'Acompañe a Rubén mientras divide una revisión de 12 archivos y, después, un trabajo que nadie sabe por dónde empezar. Al terminar sabrá cuándo fijar los pasos de antemano y cuándo dejar que cada hallazgo decida el siguiente.',
    en: 'Follow Rubén as he divides a review of 12 files and then a job nobody knows how to start. By the end you’ll know when to fix the steps in advance and when to let each finding decide the next one.',
  },
  minutes: 35,
  reviewed: '2026-12-16',
  objectives: [
    {
      id: 'split-a-large-review',
      text: {
        es: 'Dividir una revisión grande en una pasada por archivo y otra entre archivos.',
        en: 'Split a large review into one pass per file and another across files.',
      },
      tasks: ['1.6'],
      sections: ['too-much-in-one-pass', 'each-file-then-across'],
    },
    {
      id: 'build-a-chain',
      text: {
        es: 'Ordenar los pasos de una cadena y poner un control entre ellos.',
        en: 'Put the steps of a chain in order, with a check between them.',
      },
      tasks: ['1.6'],
      sections: ['a-fixed-chain'],
    },
    {
      id: 'start-from-a-map',
      text: {
        es: 'Empezar una tarea abierta por un mapa y poner primero las partes de más impacto.',
        en: 'Start an open-ended task with a map, and put the parts with the most impact first.',
      },
      tasks: ['1.6'],
      sections: ['map-before-plan'],
    },
    {
      id: 'adapt-the-plan',
      text: {
        es: 'Cambiar el plan cuando aparece una dependencia o una pista nueva.',
        en: 'Change the plan when a new dependency or clue appears.',
      },
      tasks: ['1.6'],
      sections: ['map-before-plan'],
    },
    {
      id: 'choose-how-to-divide',
      text: {
        es: 'Elegir entre pasos fijos y pasos que se deciden con cada hallazgo.',
        en: 'Choose between fixed steps and steps that each finding decides.',
      },
      tasks: ['1.6'],
      sections: ['known-or-open', 'a-fixed-chain'],
    },
  ],
  sections: [
    {
      id: 'too-much-in-one-pass',
      title: {
        es: 'Doce archivos de una vez reparten la atención',
        en: 'Twelve files at once spread attention thin',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'El día de pago, el comprobante de una empleada decía que había trabajado 9,600 horas en el mes. Rubén mantiene el programa de nómina de una fábrica de escobas. El error venía de un cambio que él mismo había aprobado el miércoles, con la revisión de Claude al lado.',
            en: 'On payday, an employee’s payslip said she had worked 9,600 hours that month. Rubén looks after the payroll program of a broom factory. The mistake came from a change he had approved himself on Wednesday, with Claude’s review next to it.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El cambio había llegado como una pull request, una propuesta que alguien revisa antes de unirla al programa. Tocaba 12 archivos, y Rubén se los dio todos a Claude en un solo prompt. La revisión comentó a fondo los primeros y dijo muy poco de los del medio. En `salary.py` marcó como error que se cortaran los centavos, y en `bonuses.py` aprobó lo mismo.',
            en: 'The change had arrived as a pull request, a proposal somebody reviews before it is merged into the program. It touched 12 files, and Rubén gave them all to Claude in a single prompt. The review commented on the first ones in depth and said very little about the middle ones. In `salary.py` it flagged cutting the cents off as a mistake, and in `bonuses.py` it approved the same thing.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Eso fue una sola pasada (pass): Claude leyó todo y contestó una vez. El laboratorio le deja repartir la misma lectura en varias pasadas, o agrandar la ventana de contexto (context window), que es todo el texto que Claude puede tener a la vista en una solicitud.',
            en: 'That was a single pass (pasada): Claude read everything and answered once. The lab lets you spread the same reading over several passes, or enlarge the context window (ventana de contexto), which is all the text Claude can have in view in one request.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Cada fila es un archivo y se ilumina hasta donde Claude lo leyó. Cambie la forma de revisar hasta encontrar los 4 problemas. Fíjese en cuáles encuentra cada una y en qué archivos estaba lo que se le escapa.',
            en: 'Each row is a file, and it lights up as far as Claude read it. Change the way of reviewing until you find all 4 problems. Look at which ones each way finds, and which files held what it misses.',
          },
        },
        {
          kind: 'lab',
          lab: {
            id: 'review-passes',
            files: [
              'employees.py',
              'contracts.py',
              'salary.py',
              'overtime.py',
              'holidays.py',
              'sick_leave.py',
              'bonuses.py',
              'time_clock.py',
              'deductions.py',
              'payslip.py',
              'bank_file.py',
              'report.py',
            ],
            ways: ['all', 'bigger', 'files', 'both'],
            problems: [
              {
                id: 'no-start-date',
                kind: 'local',
                files: ['employees.py'],
                text: {
                  es: 'employees.py guarda a una persona sin fecha de ingreso.',
                  en: 'employees.py saves a person with no start date.',
                },
              },
              {
                id: 'cut-cents',
                kind: 'twin',
                files: ['salary.py', 'bonuses.py'],
                text: {
                  es: 'salary.py y bonuses.py cortan los centavos en vez de redondearlos.',
                  en: 'salary.py and bonuses.py cut the cents off instead of rounding them.',
                },
              },
              {
                id: 'last-day-twice',
                kind: 'local',
                files: ['sick_leave.py'],
                text: {
                  es: 'sick_leave.py cuenta dos veces el último día de la licencia.',
                  en: 'sick_leave.py counts the last day of leave twice.',
                },
              },
              {
                id: 'minutes-as-hours',
                kind: 'between',
                files: ['time_clock.py', 'payslip.py'],
                text: {
                  es: 'time_clock.py entrega minutos y payslip.py los lee como horas.',
                  en: 'time_clock.py gives minutes, and payslip.py reads them as hours.',
                },
              },
            ],
            finding: {
              es: 'Cada archivo recibió toda la atención en su propia pasada, y la última encontró lo que ningún archivo muestra por sí solo. Una ventana de contexto más grande no ayuda: lo que falta es atención, no espacio.',
              en: 'Each file got full attention in a pass of its own, and the last pass found what no file shows by itself. A larger context window does not help: what runs short is attention, not room.',
            },
          },
        },
        {
          kind: 'text',
          body: {
            es: 'En el laboratorio, la pasada única encuentra 1 problema de 4, y con una ventana más grande encuentra el mismo. Los 12 archivos ya cabían. Faltó atención, porque estaba repartida entre demasiadas cosas a la vez. La guía del examen lo llama [[attention-dilution|dilución de la atención]] (attention dilution).[^ccar-f-guide]',
            en: 'In the lab, the single pass finds 1 problem out of 4, and with a larger window it finds the same one. The 12 files already fit. Attention ran short, because it was spread over too many things at once. The exam guide calls it [[attention-dilution|attention dilution]] (dilución de la atención).[^ccar-f-guide]',
          },
        },
      ],
    },
    {
      id: 'each-file-then-across',
      title: {
        es: 'Primero cada archivo, después lo que pasa entre ellos',
        en: 'First each file, then what passes between them',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'En una [[per-file-pass|pasada por archivo]] (per-file pass), Claude lee uno solo, y todas las pasadas usan los mismos criterios. En el laboratorio, esas 12 pasadas encuentran 3 de los 4 problemas. Los centavos cortados aparecen ahora en los dos archivos, y también el último día de licencia, que `sick_leave.py` contaba dos veces.',
            en: 'In a [[per-file-pass|per-file pass]] (pasada por archivo), Claude reads just one, and every pass uses the same criteria. In the lab, those 12 passes find 3 of the 4 problems. The cut cents now show up in both files, and so does the last day of sick leave, which `sick_leave.py` was counting twice.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El que falta es el de las 9,600 horas. `time_clock.py` entrega minutos y `payslip.py` los lee como horas: 160 horas de trabajo son 9,600 minutos. Cada archivo está bien por separado, y ninguna de las 12 pasadas tiene los dos delante.',
            en: 'The one still missing is the 9,600 hours. `time_clock.py` gives minutes, and `payslip.py` reads them as hours: 160 hours of work are 9,600 minutes. Each file is right on its own, and none of the 12 passes has both in front of it.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Para eso hace falta una pasada más, la [[cross-file-pass|pasada entre archivos]] (cross-file integration pass). Va al final y sigue los datos de un archivo a otro.[^ccar-f-guide] Con ella, el laboratorio llega a 4 de 4 en 13 pasadas.',
            en: 'That takes one more pass, the [[cross-file-pass|cross-file integration pass]] (pasada entre archivos). It goes last and follows the data from one file to another.[^ccar-f-guide] With it, the lab gets to 4 of 4 in 13 passes.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Qué puede ver cada pasada',
            en: 'What each pass can see',
          },
          columns: [
            {
              es: 'Pasada',
              en: 'Pass',
            },
            {
              es: 'Qué encuentra',
              en: 'What it finds',
            },
            {
              es: 'Qué se le escapa',
              en: 'What it misses',
            },
          ],
          rows: [
            [
              {
                es: 'Una por archivo',
                en: 'One per file',
              },
              {
                es: 'Errores dentro de ese archivo, como una cuenta mal hecha o un caso olvidado',
                en: 'Mistakes inside that file, such as a wrong sum or a forgotten case',
              },
              {
                es: 'Que otro archivo espere el dato con otro nombre o en otra unidad',
                en: 'That another file expects the data under another name or in another unit',
              },
            ],
            [
              {
                es: 'Una entre archivos',
                en: 'One across files',
              },
              {
                es: 'Datos que no coinciden al pasar de un archivo a otro, y criterios distintos para el mismo caso',
                en: 'Data that doesn’t match as it goes from one file to another, and different criteria for the same case',
              },
              {
                es: 'El detalle de cada archivo, si nadie lo leyó antes por separado',
                en: 'The detail of each file, if nobody read it by itself first',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Para comparar, la última pasada tiene que saber qué entra y qué sale de cada archivo. Por eso Rubén pide que cada revisión anote, además de los problemas, qué datos recibe el archivo, cuáles entrega y en qué unidad.',
            en: 'To compare, the last pass has to know what goes into each file and what comes out. So Rubén asks each review to note, besides the problems, what data the file receives, what it gives and in which unit.',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-renamed-date',
            type: 'single',
            objective: 'split-a-large-review',
            prompt: {
              es: 'Cerámicas Taluma vende vajillas por internet. Claude revisó una pull request de nueve archivos en nueve pasadas, una por archivo, y no encontró problemas. Al unirla, el taller dejó de recibir fechas de entrega. En esa pull request, `cart.py` pasó a guardarlas como `delivery_date`, y `workshop.py`, otro de los nueve archivos, sigue buscando `ship_date`. ¿Qué le falta a la revisión?',
              en: 'Cerámicas Taluma sells tableware online. Claude reviewed a pull request of nine files in nine passes, one per file, and found no problems. Once it was merged, the workshop stopped getting delivery dates. In that pull request, `cart.py` began saving them as `delivery_date`, and `workshop.py`, another of the nine files, still looks for `ship_date`. What is the review missing?',
            },
            options: [
              {
                id: 'follow-the-data',
                text: {
                  es: 'Una pasada más, que siga los datos de un archivo a otro',
                  en: 'One more pass, which follows the data from file to file',
                },
                correct: true,
                why: {
                  es: 'El problema está entre los dos archivos, y ninguna pasada los vio juntos. Una pasada final que sabe qué entrega `cart.py` y qué espera `workshop.py` encuentra los dos nombres.',
                  en: 'The problem is between the two files, and no pass saw them together. A final pass that knows what `cart.py` gives and what `workshop.py` expects finds the two names.',
                },
              },
              {
                id: 'second-round',
                text: {
                  es: 'Otra ronda de nueve pasadas, con criterios más estrictos',
                  en: 'Another round of nine passes, with stricter criteria',
                },
                correct: false,
                why: {
                  es: 'Cada pasada volvería a ver un solo archivo, y por dentro los dos están bien. Unos criterios más estrictos ayudan con los errores que caben en un archivo.',
                  en: 'Each pass would see a single file again, and on the inside both are fine. Stricter criteria help with mistakes that fit in one file.',
                },
              },
              {
                id: 'all-nine-at-once',
                text: {
                  es: 'Una pasada única con los nueve, en lugar de las separadas',
                  en: 'A single pass with all nine, instead of the separate ones',
                },
                correct: false,
                why: {
                  es: 'Tendría los dos nombres a la vista, pero perdería la lectura a fondo de cada archivo. La atención se repartiría entre nueve. La pasada entre archivos se suma a las otras y no las reemplaza.',
                  en: 'It would have both names in view, but it would lose the close reading of each file. Attention would be spread over nine. The pass across files is added to the others and doesn’t replace them.',
                },
              },
              {
                id: 'mind-the-names',
                text: {
                  es: 'Una frase en cada pasada: «revise bien los nombres»',
                  en: 'A sentence in each pass: “check the names carefully”',
                },
                correct: false,
                why: {
                  es: 'La pasada de `cart.py` leería `delivery_date` y lo daría por bueno, porque no sabe qué nombre espera el otro archivo. La frase pide comparar con algo que Claude no tiene delante.',
                  en: 'The pass over `cart.py` would read `delivery_date` and accept it, because it doesn’t know which name the other file expects. The sentence asks for a comparison with something Claude doesn’t have in front of it.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'a-fixed-chain',
      title: {
        es: 'Una cadena sirve cuando ya conoce los pasos',
        en: 'A chain works when you already know the steps',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'La revisión de Rubén tiene ahora los mismos pasos en cada pull request, y él los puede escribir antes de abrirla. Una tarea dividida así, en pasos fijos donde cada llamada usa lo que produjo la anterior, es una cadena. La técnica se llama [[prompt-chaining|encadenar prompts]] (prompt chaining).[^eng-building-agents]',
            en: 'Rubén’s review now has the same steps for every pull request, and he can write them down before opening it. A task divided like this, into fixed steps where each call uses what the last one produced, is a chain. The technique is called [[prompt-chaining|prompt chaining]] (encadenar prompts).[^eng-building-agents]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Este es su programa. `ask_claude` es una función que él escribió: une en un prompt los textos que recibe y hace una llamada a Claude. Mire las líneas marcadas. La primera hace que cada pasada se ocupe de un solo archivo, y las otras dos detienen todo si una revisión no llegó.',
            en: 'This is his program. `ask_claude` is a function he wrote: it joins the texts it receives into one prompt and makes one call to Claude. Look at the marked lines. The first one makes each pass deal with a single file, and the other two stop everything if a review didn’t arrive.',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'La revisión de la pull request, en pasos fijos',
            en: 'The review of the pull request, in fixed steps',
          },
          code: {
            es: `notes = []
for path in changed_files:
    notes.append(ask_claude(
        f"Revise solo {path}.",
        criteria,  # los mismos
        "Anote qué entra y qué sale.",
        read(path),
    ))

if not all(notes):
    sys.exit("Falta una revisión")

report = ask_claude(
    "Siga los datos entre archivos.",
    "Compare unidades y criterios.",
    *notes,
)`,
            en: `notes = []
for path in changed_files:
    notes.append(ask_claude(
        f"Review only {path}.",
        criteria,  # always the same
        "Note what goes in and out.",
        read(path),
    ))

if not all(notes):
    sys.exit("A review is missing")

report = ask_claude(
    "Follow data between files.",
    "Compare units and criteria.",
    *notes,
)`,
          },
          highlight: [4, 10, 11],
        },
        {
          kind: 'text',
          body: {
            es: 'Las dos líneas que detienen todo son un [[gate|control]] (gate), código que revisa el resultado de un paso antes de empezar el siguiente.[^eng-building-agents] Sin él, la última pasada compararía 11 archivos, y el informe no diría que falta uno.',
            en: 'The two lines that stop everything are a [[gate|gate]] (control), code that checks the result of one step before the next one starts.[^eng-building-agents] Without it, the last pass would compare 11 files, and the report wouldn’t say that one is missing.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Un paso espera solo si usa el resultado de otro. Las 12 revisiones no dependen entre sí y pueden hacerse al mismo tiempo. La comparación va al final porque las usa todas. Una cadena hace más llamadas y tarda más que un solo prompt. A cambio, cada llamada se ocupa de una sola cosa.[^eng-prompting-2026]',
            en: 'A step waits only if it uses another one’s result. The 12 reviews don’t depend on each other and can run at the same time. The comparison goes last because it uses them all. A chain makes more calls and takes longer than a single prompt. In exchange, each call deals with one thing.[^eng-prompting-2026]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'También puede dividir por aspecto en lugar de por archivo. Una llamada revisa los cálculos, otra los permisos y otra los textos que lee el empleado. La última recibe los tres informes y escribe uno solo.',
            en: 'You can also divide by aspect instead of by file. One call reviews the calculations, another the permissions, and another the texts employees read. The last one receives the three reports and writes a single one.',
          },
        },
        {
          kind: 'callout',
          tone: 'exam',
          title: {
            es: 'En el examen, pasos previsibles piden una cadena',
            en: 'On the exam, predictable steps call for a chain',
          },
          body: {
            es: 'La guía elige encadenar prompts para una revisión con varios aspectos que ya se conocen.[^ccar-f-guide] En su trabajo, compruebe antes si una llamada ya lo hace bien. Los modelos actuales de Claude resuelven en una sola llamada la mayor parte del razonamiento de varios pasos. La cadena sigue sirviendo para ver los resultados intermedios o asegurar un orden.[^api-prompting-best-practices]',
            en: 'The guide chooses prompt chaining for a review with several aspects that are already known.[^ccar-f-guide] At work, check first whether one call already does it well. Claude’s current models handle most multistep reasoning in a single call. A chain is still useful for seeing the results in between or enforcing an order.[^api-prompting-best-practices]',
          },
        },
      ],
    },
    {
      id: 'map-before-plan',
      title: {
        es: 'Si no conoce los pasos, empiece por un mapa',
        en: 'If you don’t know the steps, start with a map',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Después le tocó la carpeta `legacy/`, el módulo viejo que calcula el pago final de quien deja la fábrica. No tenía pruebas (tests), el código que comprueba que otro código funciona. Rubén armó otra cadena, con un paso por archivo en el orden que recordaba. Se detuvo en el segundo paso: `letters.py` imprime el monto que calcula `final_pay.py`, y ese archivo era el último.',
            en: 'Next came the `legacy/` folder, the old module that works out the final pay of anyone who leaves the factory. It had no tests (pruebas), the code that checks that other code works. Rubén put together another chain, with one step per file in the order he remembered. It stopped at the second step: `letters.py` prints the amount that `final_pay.py` works out, and that file was the last one.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Había fijado los pasos sin conocer el módulo. Agregar pruebas a un código que nadie conoce es una [[open-ended-task|tarea abierta]] (open-ended task): usted sabe adónde quiere llegar, pero no por qué pasos. Para ella, la guía elige la [[dynamic-decomposition|descomposición dinámica]] (dynamic decomposition), en la que cada hallazgo decide las subtareas que siguen.[^ccar-f-guide] El orden es este:',
            en: 'He had fixed the steps without knowing the module. Adding tests to code nobody knows is an [[open-ended-task|open-ended task]] (tarea abierta): you know where you want to get to, but not through which steps. For it, the guide chooses [[dynamic-decomposition|dynamic decomposition]] (descomposición dinámica), where each finding decides the subtasks that follow.[^ccar-f-guide] This is the order:',
          },
        },
        {
          kind: 'list',
          ordered: true,
          items: [
            {
              es: '**Haga un mapa.** Claude recorre la carpeta y anota qué hace cada archivo y quién lo usa. Todavía no escribe ninguna prueba.',
              en: '**Make a map.** Claude goes through the folder and notes what each file does and what uses it. It doesn’t write any tests yet.',
            },
            {
              es: '**Busque las partes de más impacto** (high-impact areas). Son aquellas donde un error haría más daño o llegaría a más archivos.',
              en: '**Find the high-impact areas** (partes de más impacto). These are the ones where a mistake would do the most harm or reach the most files.',
            },
            {
              es: '**Escriba un plan con prioridades** (prioritized plan). Lo que más importa va primero, y si el tiempo se acaba, queda pendiente lo que menos importa.',
              en: '**Write a prioritized plan** (plan con prioridades). What matters most goes first, and if time runs out, what is left is what matters least.',
            },
            {
              es: '**Cambie el plan con lo que descubra.** Una dependencia (dependency), es decir, una parte que necesita otra para funcionar, puede agregar un paso o moverlo.',
              en: '**Change the plan with what you discover.** A dependency (dependencia), meaning a part that needs another one to work, can add a step or move one.',
            },
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Con el mapa hecho, el plan puso primero `final_pay.py`, porque un error ahí cambia lo que cobra una persona. Al escribir la primera prueba apareció la dependencia: `rates.py` lee las tasas en la base de datos de la empresa, y una prueba no debe tocarla. Mire las líneas marcadas: un paso que no estaba en el plan de la mañana, y la condición para parar.',
            en: 'With the map done, the plan put `final_pay.py` first, because a mistake there changes what a person gets paid. Writing the first test brought out the dependency: `rates.py` reads the rates from the company’s database, and a test shouldn’t touch it. Look at the marked lines: a step that wasn’t in the morning’s plan, and the condition for stopping.',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'El plan de Claude esa tarde',
            en: 'Claude’s plan that afternoon',
          },
          code: {
            es: `# Pruebas para legacy/

## Mapa
final_pay.py: lo usan 6 archivos
rates.py: da las tasas del año
vacation.py: cuenta días sin usar
letters.py: imprime la carta de pago

## Plan
1. NUEVO: rates.py, tasas ficticias
2. final_pay.py
3. vacation.py
4. letters.py, si queda tiempo

## Termina cuando
1 a 3 tengan pruebas que pasan`,
            en: `# Tests for legacy/

## Map
final_pay.py: 6 files use it
rates.py: gives the year’s rates
vacation.py: counts unused days
letters.py: prints the payment letter

## Plan
1. NEW: rates.py, with sample rates
2. final_pay.py
3. vacation.py
4. letters.py, if there is time

## Done when
1 to 3 have tests that pass`,
          },
          highlight: [10, 15, 16],
        },
        {
          kind: 'text',
          body: {
            es: 'El objetivo siguió igual y los pasos cambiaron. Una tarea abierta necesita también una condición para terminar, porque siempre habrá otra parte que mirar. Aquí es la lista de partes que deben tener pruebas. Un máximo de vueltas sirve de protección, por si Claude sigue sin avanzar.[^eng-building-agents]',
            en: 'The goal stayed the same and the steps changed. An open-ended task also needs a stopping condition, because there will always be another part to look at. Here it is the list of parts that must have tests. A maximum number of rounds is a safeguard, in case Claude keeps going without getting anywhere.[^eng-building-agents]',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-holiday-calendar',
            type: 'single',
            objective: 'adapt-the-plan',
            prompt: {
              es: 'Cinemateca Barranca le pidió a Claude que agregara pruebas a su programa viejo de préstamo de películas. Claude hizo un mapa y un plan de ocho partes, de la más importante a la menos. Al empezar por la primera, las multas, descubrió que usan un calendario de feriados que no estaba en el plan. Sin él, ninguna prueba de multas funciona. ¿Qué conviene hacer con el plan?',
              en: 'Cinemateca Barranca asked Claude to add tests to its old film lending program. Claude made a map and a plan with eight parts, from the most important to the least. When it started on the first one, late fees, it discovered that they use a holiday calendar that wasn’t in the plan. Without it, no test of the late fees works. What should happen to the plan?',
            },
            options: [
              {
                id: 'add-the-calendar',
                text: {
                  es: 'Poner el calendario antes de las multas y revisar el resto del orden',
                  en: 'Put the calendar before the late fees and review the rest of the order',
                },
                correct: true,
                why: {
                  es: 'Las multas siguen siendo lo más importante, y ahora se sabe que dependen del calendario. Un plan que se adapta agrega ese paso donde hace falta y comprueba si otras partes también lo usan.',
                  en: 'The late fees are still what matters most, and now it is known that they depend on the calendar. A plan that adapts adds that step where it is needed and checks whether other parts use it too.',
                },
              },
              {
                id: 'leave-fees-last',
                text: {
                  es: 'Seguir con las otras siete partes y dejar las multas para el final',
                  en: 'Go on with the other seven parts and leave the late fees for last',
                },
                correct: false,
                why: {
                  es: 'La parte más importante quedaría sin pruebas si el tiempo se acaba. Además, el calendario puede hacerle falta a alguna de las otras siete, y nadie lo habría comprobado.',
                  en: 'The most important part would be left untested if time ran out. One of the other seven might also need the calendar, and nobody would have checked.',
                },
              },
              {
                id: 'map-again',
                text: {
                  es: 'Descartar el plan y volver a hacer el mapa completo desde cero',
                  en: 'Throw the plan away and make the whole map again from scratch',
                },
                correct: false,
                why: {
                  es: 'Una dependencia nueva corrige el mapa en un punto y deja en pie lo demás. Empezar otra vez repetiría el trabajo sobre partes que ya se entienden.',
                  en: 'A new dependency corrects the map at one point and leaves the rest standing. Starting over would repeat the work on parts that are already understood.',
                },
              },
              {
                id: 'keep-the-order',
                text: {
                  es: 'Escribir igual las pruebas de multas, para no cambiar el orden del plan',
                  en: 'Write the late fee tests anyway, so the order of the plan doesn’t change',
                },
                correct: false,
                why: {
                  es: 'Esas pruebas no pueden funcionar sin el calendario. El plan decía lo que se sabía antes de abrir el código, y lo que aparece después lo corrige.',
                  en: 'Those tests can’t work without the calendar. The plan said what was known before opening the code, and what turns up later corrects it.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'known-or-open',
      title: {
        es: '¿Podría escribir hoy todos los pasos?',
        en: 'Could you write down every step today?',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Esa pregunta separa los dos diseños. Si puede escribir la lista antes de empezar, y sirve igual la próxima vez, use una cadena. Si cada paso depende de lo que apareció en el anterior, como al buscar la causa de un error, use la descomposición dinámica.[^ccar-f-guide]',
            en: 'That question separates the two designs. If you can write the list before you start, and it works just as well next time, use a chain. If each step depends on what turned up in the last one, as when you look for the cause of an error, use dynamic decomposition.[^ccar-f-guide]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Antes de dividir, vea si hace falta. Un trabajo corto con un solo objetivo suele caber en una llamada, y cada división cuesta tiempo y tokens.[^eng-building-agents] Reparta estos ocho trabajos: una sola llamada, una cadena o pasos que se deciden en el camino.',
            en: 'Before you divide, see whether you need to. A short job with a single goal usually fits in one call, and every split costs time and tokens.[^eng-building-agents] Sort these eight jobs: a single call, a chain, or steps decided along the way.',
          },
        },
        {
          kind: 'lab',
          lab: {
            id: 'sorting-tray',
            layout: 'columns',
            task: {
              es: 'Pregúntese si alguien podría escribir hoy la lista completa de pasos.',
              en: 'Ask yourself whether somebody could write the full list of steps today.',
            },
            groups: [
              {
                id: 'one',
                label: {
                  es: 'Una sola llamada',
                  en: 'A single call',
                },
                hint: {
                  es: 'Un objetivo y poco que leer',
                  en: 'One goal and little to read',
                },
              },
              {
                id: 'chain',
                label: {
                  es: 'Una cadena de pasos fijos',
                  en: 'A chain of fixed steps',
                },
                hint: {
                  es: 'Los mismos pasos cada vez',
                  en: 'The same steps every time',
                },
              },
              {
                id: 'open',
                label: {
                  es: 'Pasos según lo que aparezca',
                  en: 'Steps based on what turns up',
                },
                hint: {
                  es: 'Cada hallazgo decide el siguiente',
                  en: 'Each finding decides the next one',
                },
              },
            ],
            cards: [
              {
                id: 'large-review',
                text: {
                  es: 'Revisar una pull request de 12 archivos',
                  en: 'Review a pull request of 12 files',
                },
                group: 'chain',
                reason: {
                  es: 'Los pasos se conocen antes de empezar: cada archivo por separado y, después, lo que pasa de uno a otro.',
                  en: 'The steps are known before starting: each file by itself, and then what passes from one to another.',
                },
              },
              {
                id: 'reports-differ',
                text: {
                  es: 'Averiguar por qué dos reportes de ventas dan totales distintos',
                  en: 'Find out why two sales reports give different totals',
                },
                group: 'open',
                reason: {
                  es: 'Lo que muestre el primer reporte dice qué conviene mirar después.',
                  en: 'What the first report shows tells you what to look at next.',
                },
                nearMisses: [
                  {
                    group: 'chain',
                    why: {
                      es: 'Una lista fija de lugares serviría si la causa estuviera siempre en uno de ellos. Aquí nadie lo sabe.',
                      en: 'A fixed list of places would work if the cause were always in one of them. Here nobody knows.',
                    },
                  },
                ],
              },
              {
                id: 'notice-tone',
                text: {
                  es: 'Cambiar el tono de un aviso de dos párrafos',
                  en: 'Change the tone of a two-paragraph notice',
                },
                group: 'one',
                reason: {
                  es: 'Hay un solo objetivo y poco que leer. Dividirlo sumaría llamadas y espera.',
                  en: 'There is one goal and little to read. Splitting it would add calls and waiting.',
                },
                nearMisses: [
                  {
                    group: 'chain',
                    why: {
                      es: 'Podría separar el borrador de la corrección, pero el texto es corto y usted ve enseguida si quedó bien.',
                      en: 'You could separate the draft from the correction, but the text is short and you can see right away whether it came out well.',
                    },
                  },
                ],
              },
              {
                id: 'friday-surveys',
                text: {
                  es: 'Cada viernes, resumir las encuestas, agruparlas por tema y redactar el informe',
                  en: 'Every Friday, summarize the surveys, group them by topic and write the report',
                },
                group: 'chain',
                reason: {
                  es: 'Son tres pasos conocidos, y cada uno usa lo que produjo el anterior.',
                  en: 'These are three known steps, and each one uses what the last one produced.',
                },
                nearMisses: [
                  {
                    group: 'open',
                    why: {
                      es: 'Las encuestas cambian cada viernes, pero los pasos son los mismos.',
                      en: 'The surveys change every Friday, but the steps are the same.',
                    },
                  },
                ],
              },
              {
                id: 'old-program-tests',
                text: {
                  es: 'Agregar pruebas a un programa viejo que nadie conoce',
                  en: 'Add tests to an old program nobody knows',
                },
                group: 'open',
                reason: {
                  es: 'Primero hay que ver qué partes existen. El orden sale de ese mapa y cambia con cada dependencia.',
                  en: 'First you have to see which parts exist. The order comes out of that map and changes with each dependency.',
                },
                nearMisses: [
                  {
                    group: 'chain',
                    why: {
                      es: 'Tendría que escribir los pasos sin saber qué archivo depende de otro.',
                      en: 'You would have to write the steps without knowing which file depends on another.',
                    },
                  },
                ],
              },
              {
                id: 'complaint-or-question',
                text: {
                  es: 'Decir si un correo corto es una queja o una consulta',
                  en: 'Say whether a short email is a complaint or a question',
                },
                group: 'one',
                reason: {
                  es: 'Es una sola decisión sobre un texto corto.',
                  en: 'It is a single decision about a short text.',
                },
              },
              {
                id: 'invoice-sums',
                text: {
                  es: 'Sacar los montos de cada factura, comprobar que sumen el total y guardarlos',
                  en: 'Take the amounts from each invoice, check that they add up to the total and save them',
                },
                group: 'chain',
                reason: {
                  es: 'El orden no cambia, y entre sacar los montos y guardarlos hay un control que el código puede hacer.',
                  en: 'The order doesn’t change, and between taking the amounts and saving them there is a check that code can do.',
                },
                nearMisses: [
                  {
                    group: 'one',
                    why: {
                      es: 'Una llamada puede sacar los montos. Para comprobarlos antes de guardar hace falta parar en medio.',
                      en: 'One call can take the amounts. Checking them before saving means stopping in the middle.',
                    },
                  },
                ],
              },
              {
                id: 'slow-page',
                text: {
                  es: 'Descubrir qué cambio reciente hizo lenta una página',
                  en: 'Discover which recent change made a page slow',
                },
                group: 'open',
                reason: {
                  es: 'Cada medición descarta unas causas y señala dónde medir después.',
                  en: 'Each measurement rules out some causes and points to where to measure next.',
                },
                nearMisses: [
                  {
                    group: 'one',
                    why: {
                      es: 'Con una sola respuesta, Claude no puede medir, leer el resultado y volver a medir.',
                      en: 'With a single answer, Claude can’t measure, read the result and measure again.',
                    },
                  },
                ],
              },
            ],
            example: 'large-review',
            finding: {
              es: 'Los pasos se fijan de antemano cuando ya se conocen. Si cada hallazgo cambia lo que sigue, se deciden en el camino.',
              en: 'You fix the steps in advance when you already know them. If each finding changes what comes next, they are decided along the way.',
            },
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Un mismo trabajo puede tener partes de los dos tipos. Rubén revisa cada pull request con la cadena. Cuando el informe trae una diferencia que nadie entiende, buscar de dónde viene es una investigación aparte, y sus pasos dependen de lo que aparezca.',
            en: 'The same job can have parts of both kinds. Rubén reviews each pull request with the chain. When the report brings a difference nobody understands, finding where it comes from is a separate investigation, and its steps depend on what turns up.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Qué cambiar según lo que falla',
            en: 'What to change, depending on what fails',
          },
          columns: [
            {
              es: 'Lo que ve',
              en: 'What you see',
            },
            {
              es: 'Qué cambiar',
              en: 'What to change',
            },
          ],
          rows: [
            [
              {
                es: 'Unas partes comentadas a fondo y otras en una línea',
                en: 'Some parts reviewed in depth and others in one line',
              },
              {
                es: 'Una pasada por parte, con los mismos criterios',
                en: 'One pass per part, with the same criteria',
              },
            ],
            [
              {
                es: 'Cada archivo está bien por separado y juntos fallan',
                en: 'Each file is right on its own and they fail together',
              },
              {
                es: 'Una pasada final que siga los datos entre archivos',
                en: 'A final pass that follows the data between files',
              },
            ],
            [
              {
                es: 'Un paso trabajó con un resultado vacío',
                en: 'A step worked with an empty result',
              },
              {
                es: 'Un control en código antes de ese paso',
                en: 'A gate in code before that step',
              },
            ],
            [
              {
                es: 'Cada dependencia nueva rompe el plan',
                en: 'Each new dependency breaks the plan',
              },
              {
                es: 'Un mapa primero, y un plan que cambie con los hallazgos',
                en: 'A map first, and a plan that changes with the findings',
              },
            ],
            [
              {
                es: 'Un agente decide cada vez pasos que nunca cambian, y a veces se salta uno',
                en: 'An agent decides every time on steps that never change, and sometimes skips one',
              },
              {
                es: 'Una cadena con esos pasos fijos',
                en: 'A chain with those steps fixed',
              },
            ],
          ],
        },
      ],
    },
  ],
  takeaways: [
    {
      es: 'Si puede escribir los pasos antes de empezar, use una cadena (prompt chaining). Si cada hallazgo decide el siguiente, use la descomposición dinámica (dynamic decomposition).',
      en: 'If you can write the steps before you start, use a chain (prompt chaining). If each finding decides the next one, use dynamic decomposition.',
    },
    {
      es: 'Una revisión grande se divide en una pasada por archivo, para los errores locales, y otra entre archivos, para los datos que pasan de uno a otro.',
      en: 'A large review is split into one pass per file, for local mistakes, and another across files, for the data that goes from one to another.',
    },
    {
      es: 'Una ventana de contexto más grande da más espacio. La dilución de la atención se corrige leyendo menos en cada pasada.',
      en: 'A larger context window gives more room. Attention dilution is corrected by reading less in each pass.',
    },
    {
      es: 'Un control en código entre dos pasos detiene la cadena cuando falta un resultado.',
      en: 'A gate in code between two steps stops the chain when a result is missing.',
    },
    {
      es: 'Para agregar pruebas a un código que nadie conoce: mapa, partes de más impacto, plan con prioridades, y cambios al plan cuando aparezcan dependencias.',
      en: 'To add tests to code nobody knows: a map, the high-impact areas, a prioritized plan, and changes to the plan as dependencies appear.',
    },
  ],
  terms: [
    {
      id: 'attention-dilution',
      term: {
        es: 'dilución de la atención',
        en: 'attention dilution',
      },
      definition: {
        es: 'Lo que ocurre cuando Claude revisa demasiadas partes en una sola pasada: lee unas a fondo y otras por encima, y puede juzgar el mismo caso de dos maneras.',
        en: 'What happens when Claude reviews too many parts in a single pass: it reads some closely and skims others, and it may judge the same case in two ways.',
      },
    },
    {
      id: 'per-file-pass',
      term: {
        es: 'pasada por archivo',
        en: 'per-file pass',
      },
      definition: {
        es: 'Llamada que revisa un solo archivo, con los mismos criterios que las demás. Encuentra los errores locales, los que están dentro de ese archivo.',
        en: 'A call that reviews a single file, with the same criteria as the rest. It finds local mistakes, the ones inside that file.',
      },
    },
    {
      id: 'cross-file-pass',
      term: {
        es: 'pasada entre archivos',
        en: 'cross-file integration pass',
      },
      definition: {
        es: 'Llamada que va después de las pasadas por archivo y sigue los datos de uno a otro. Encuentra lo que no coincide entre archivos que por separado están bien.',
        en: 'A call that comes after the per-file passes and follows the data from one file to another. It finds what doesn’t match between files that are right on their own.',
      },
    },
    {
      id: 'prompt-chaining',
      term: {
        es: 'encadenar prompts',
        en: 'prompt chaining',
      },
      definition: {
        es: 'Dividir una tarea en pasos fijos, escritos de antemano, donde cada llamada usa lo que produjo la anterior.',
        en: 'Dividing a task into fixed steps, written in advance, where each call uses what the last one produced.',
      },
    },
    {
      id: 'gate',
      term: {
        es: 'control entre pasos',
        en: 'gate',
      },
      definition: {
        es: 'Código que comprueba el resultado de un paso de la cadena y solo deja empezar el siguiente si está completo.',
        en: 'Code that checks the result of one step in the chain and lets the next one start only if it is complete.',
      },
    },
    {
      id: 'open-ended-task',
      term: {
        es: 'tarea abierta',
        en: 'open-ended task',
      },
      definition: {
        es: 'Tarea con un objetivo conocido y unos pasos que nadie puede escribir antes de empezar, como averiguar la causa de un error.',
        en: 'A task with a known goal and steps that nobody can write down before starting, such as finding the cause of an error.',
      },
    },
    {
      id: 'dynamic-decomposition',
      term: {
        es: 'descomposición dinámica',
        en: 'dynamic decomposition',
      },
      definition: {
        es: 'Dividir una tarea sobre la marcha: lo que se descubre en un paso decide qué subtareas siguen y en qué orden.',
        en: 'Dividing a task along the way: what is discovered in one step decides which subtasks follow and in what order.',
      },
    },
  ],
  practice: [
    {
      id: 'practice-glossary-first',
      type: 'single',
      objective: 'build-a-chain',
      prompt: {
        es: 'Editorial Marimba traduce libros de cocina con Claude. Siempre hace lo mismo: saca una lista de ingredientes y utensilios, traduce los capítulos con esa lista y revisa que ningún utensilio tenga dos nombres. Hoy lo pide todo en un solo prompt, y los capítulos del medio traen palabras que no están en la lista. ¿Cómo conviene dividir el trabajo?',
        en: 'Editorial Marimba translates cookbooks with Claude. It always does the same thing: it makes a list of ingredients and utensils, translates the chapters with that list, and checks that no utensil has two names. Today it asks for everything in a single prompt, and the middle chapters have words that aren’t on the list. How should the work be divided?',
      },
      hint: {
        es: '¿Cambian los pasos de un libro a otro? ¿Cuál necesita el resultado de otro?',
        en: 'Do the steps change from one book to another? Which one needs another one’s result?',
      },
      options: [
        {
          id: 'three-step-chain',
          text: {
            es: 'Una cadena de tres pasos fijos, donde cada uno recibe lo del anterior',
            en: 'A chain of three fixed steps, where each one receives the last one’s result',
          },
          correct: true,
          why: {
            es: 'Los pasos son los mismos en cada libro y cada uno usa lo que produjo el anterior, así que se pueden fijar de antemano. Además, la editorial puede ver la lista antes de que empiece la traducción.',
            en: 'The steps are the same for every book and each one uses what the last one produced, so they can be fixed in advance. The publisher can also look at the list before the translation starts.',
          },
        },
        {
          id: 'agent-per-book',
          text: {
            es: 'Un agente que decida en cada libro qué pasos hacen falta y su orden',
            en: 'An agent that decides for each book which steps it needs and their order',
          },
          correct: false,
          why: {
            es: 'No hay nada que decidir, porque los tres pasos se repiten siempre. Un agente que los elige cada vez puede saltarse la revisión de nombres en algún libro.',
            en: 'There is nothing to decide, because the three steps are always the same. An agent that chooses them each time may skip the check of the names in some book.',
          },
        },
        {
          id: 'three-at-once',
          text: {
            es: 'Tres llamadas a la vez: la lista, la traducción y la revisión de nombres',
            en: 'Three calls at once: the list, the translation and the check of the names',
          },
          correct: false,
          why: {
            es: 'La traducción empezaría sin la lista, y la revisión no tendría nada que revisar. Solo pueden ir al mismo tiempo los pasos que no usan el resultado de otro.',
            en: 'The translation would start without the list, and the check would have nothing to check. Only steps that don’t use another one’s result can run at the same time.',
          },
        },
        {
          id: 'same-prompt-reordered',
          text: {
            es: 'El mismo prompt, con los pasos numerados y un recordatorio de la lista',
            en: 'The same prompt, with the steps numbered and a reminder about the list',
          },
          correct: false,
          why: {
            es: 'La misma llamada seguiría haciendo tres trabajos sobre el libro entero. El recordatorio puede ayudar algo, pero los capítulos del medio recibirían la misma atención repartida.',
            en: 'The same call would still do three jobs over the whole book. The reminder may help a little, but the middle chapters would get the same attention, spread thin.',
          },
        },
      ],
    },
    {
      id: 'practice-radio-silence',
      type: 'single',
      objective: 'choose-how-to-divide',
      prompt: {
        es: 'La aplicación de Radio Tornasol se queda en silencio unos segundos, a distintas horas y en distintos teléfonos. Nadie conoce la causa. Lo que muestra cada registro dice cuál conviene abrir después. La directora le da a Claude tres días para investigar. ¿Qué diseño conviene?',
        en: 'Radio Tornasol’s app goes silent for a few seconds, at different times and on different phones. Nobody knows the cause. What each log shows tells you which one to open next. The director gives Claude three days to investigate. Which design fits?',
      },
      hint: {
        es: 'Pregúntese si alguien podría escribir hoy la lista de registros que hay que abrir.',
        en: 'Ask yourself whether somebody could write today the list of logs to open.',
      },
      options: [
        {
          id: 'step-by-finding',
          text: {
            es: 'Un agente que elija cada paso según lo que encontró, hasta el tercer día',
            en: 'An agent that chooses each step from what it found, until the third day',
          },
          correct: true,
          why: {
            es: 'Cada registro decide cuál se abre después, y nadie puede escribir esa lista de antemano. Es una tarea abierta, que pide descomposición dinámica. El plazo le da una condición para terminar.',
            en: 'Each log decides which one is opened next, and nobody can write that list in advance. It is an open-ended task, which calls for dynamic decomposition. The deadline gives it a stopping condition.',
          },
        },
        {
          id: 'eight-fixed-steps',
          text: {
            es: 'Una cadena de ocho pasos, con un control en código después de cada uno',
            en: 'A chain of eight steps, with a gate in code after each one of them',
          },
          correct: false,
          why: {
            es: 'Alguien tendría que elegir hoy los ocho pasos sin saber adónde llevan las pistas. Los controles comprobarían que cada paso se hizo, aunque la causa esté en un registro que la cadena no abre.',
            en: 'Somebody would have to choose the eight steps today without knowing where the clues lead. The gates would check that each step was done, even if the cause is in a log the chain doesn’t open.',
          },
        },
        {
          id: 'eight-causes-at-once',
          text: {
            es: 'Ocho subagentes a la vez, cada uno con una causa probable por descartar',
            en: 'Eight subagents at once, each one with a likely cause to rule out',
          },
          correct: false,
          why: {
            es: 'Las ocho causas serían suposiciones, porque nadie conoce la verdadera. Lo que encuentre un subagente tampoco cambiaría lo que buscan los demás. Sirve cuando las causas posibles se conocen y se revisan por separado.',
            en: 'The eight causes would be guesses, because nobody knows the real one. What one subagent finds wouldn’t change what the others look for either. It works when the possible causes are known and can be checked separately.',
          },
        },
        {
          id: 'all-logs-in-one',
          text: {
            es: 'Una sola llamada con los registros de todos los teléfonos de esos días',
            en: 'A single call with the logs from all the phones for those days',
          },
          correct: false,
          why: {
            es: 'La atención se repartiría entre todos los registros, y casi ninguno tiene que ver con el silencio. Con una sola respuesta, Claude tampoco podría seguir una pista hasta el registro siguiente.',
            en: 'Attention would be spread over all the logs, and almost none of them has to do with the silence. With a single answer, Claude couldn’t follow a clue to the next log either.',
          },
        },
      ],
    },
    {
      id: 'practice-lease-annexes',
      type: 'single',
      objective: 'split-a-large-review',
      prompt: {
        es: 'Administradora Guayacán revisa con Claude el contrato de un centro comercial y sus 22 anexos, todo en un prompt. El informe comenta a fondo los primeros anexos y despacha muchos otros en una línea. Tampoco dice que el anexo 3 da 5 días para pagar sin multa y el 15 da 30. ¿Qué diseño corrige las dos fallas?',
        en: 'Administradora Guayacán uses Claude to review a shopping mall’s lease and its 22 annexes, all in one prompt. The report comments on the first annexes in depth and gives many others one line. It also doesn’t say that annex 3 gives 5 days to pay without a penalty and annex 15 gives 30. Which design corrects both faults?',
      },
      hint: {
        es: 'Una falla es el detalle desigual. La otra solo se nota al poner dos anexos lado a lado.',
        en: 'One fault is the uneven detail. The other shows only when you put two annexes side by side.',
      },
      options: [
        {
          id: 'one-each-and-across',
          text: {
            es: 'Una pasada por anexo, con los mismos criterios, y otra que los compare',
            en: 'One pass per annex, with the same criteria, and another that compares them',
          },
          correct: true,
          why: {
            es: 'Cada anexo recibe toda la atención en su pasada, y la última pone lado a lado lo que dice cada uno. Ahí se nota que uno da 5 días y otro da 30.',
            en: 'Each annex gets full attention in its own pass, and the last one puts side by side what each of them says. That is where the 5 days and the 30 days show up.',
          },
        },
        {
          id: 'two-halves',
          text: {
            es: 'Dos pasadas de once anexos cada una, y unir los dos informes al final',
            en: 'Two passes of eleven annexes each, joining the two reports at the end',
          },
          correct: false,
          why: {
            es: 'Once anexos en una pasada siguen siendo muchos. El 3 y el 15 caerían en mitades distintas, y unir los informes no los compara.',
            en: 'Eleven annexes in one pass are still a lot. Annexes 3 and 15 would fall in different halves, and joining the reports doesn’t compare them.',
          },
        },
        {
          id: 'ask-for-equal-detail',
          text: {
            es: 'El mismo prompt, con la orden de dar igual detalle a todos los anexos',
            en: 'The same prompt, with an order to give every annex the same detail',
          },
          correct: false,
          why: {
            es: 'Los comentarios podrían salir del mismo largo sin que Claude leyera mejor. La atención seguiría repartida entre 22 anexos, y nada pide comparar el 3 con el 15.',
            en: 'The comments might come out the same length without Claude reading any better. Attention would still be spread over 22 annexes, and nothing asks for 3 to be compared with 15.',
          },
        },
        {
          id: 'important-first',
          text: {
            es: 'El mismo prompt, con los anexos ordenados del más al menos importante',
            en: 'The same prompt, with the annexes in order from most to least important',
          },
          correct: false,
          why: {
            es: 'El orden elige qué anexos salen perjudicados, y los demás seguirían leídos por encima. Para saber cuáles importan más, además, alguien tendría que haberlos leído ya.',
            en: 'The order chooses which annexes lose out, and the rest would still be skimmed. To know which ones matter most, somebody would also have to have read them already.',
          },
        },
      ],
    },
    {
      id: 'practice-insect-catalog',
      type: 'single',
      objective: 'start-from-a-map',
      prompt: {
        es: 'El Insectario Ámbar quiere pasar a otra base de datos el programa de su catálogo, escrito hace quince años. Sus autores ya no están, y nadie sabe qué partes dependen de otras. Le encargan el trabajo a Claude, sin más instrucciones. ¿Por dónde conviene empezar?',
        en: 'Insectario Ámbar wants to move its catalog program, written fifteen years ago, to another database. Its authors are gone, and nobody knows which parts depend on which. They give the job to Claude, with no other instructions. Where should it start?',
      },
      hint: {
        es: 'Alguien tiene que elegir qué parte se mueve primero. ¿Qué le falta saber para elegir bien?',
        en: 'Somebody has to choose which part moves first. What do they still need to know to choose well?',
      },
      options: [
        {
          id: 'map-the-parts',
          text: {
            es: 'Por un mapa de las partes y sus dependencias, que decida el orden',
            en: 'With a map of the parts and their dependencies, to decide the order',
          },
          correct: true,
          why: {
            es: 'Nadie puede ordenar los pasos sin saber qué depende de qué, y eso es lo que da el mapa. De ahí sale un plan con prioridades, que cambia si aparece otra dependencia.',
            en: 'Nobody can put the steps in order without knowing what depends on what, and that is what the map gives. A prioritized plan comes out of it, and changes if another dependency appears.',
          },
        },
        {
          id: 'first-file-first',
          text: {
            es: 'Por el primer archivo, para entender el resto mientras avanza',
            en: 'With the first file, to understand the rest as it goes along',
          },
          correct: false,
          why: {
            es: 'El primer archivo puede depender de otro que todavía está en la base de datos vieja. Claude lo descubriría después de haberlo movido, y tendría que deshacer trabajo.',
            en: 'The first file may depend on another one that is still on the old database. Claude would discover that after moving it, and would have to undo work.',
          },
        },
        {
          id: 'full-plan-first',
          text: {
            es: 'Por un plan completo, archivo por archivo, antes de abrir el código',
            en: 'With a complete plan, file by file, before opening the code',
          },
          correct: false,
          why: {
            es: 'Ese plan se escribiría sin saber qué partes dependen de otras. El primer descubrimiento obligaría a rehacerlo. El plan conviene después del mapa, y con espacio para cambiar.',
            en: 'That plan would be written without knowing which parts depend on which. The first discovery would mean redoing it. The plan belongs after the map, with room to change.',
          },
        },
        {
          id: 'five-equal-parts',
          text: {
            es: 'Por repartir los archivos en cinco partes iguales, una por subagente',
            en: 'With the files split into five equal parts, one for each subagent',
          },
          correct: false,
          why: {
            es: 'Repartir por cantidad puede separar dos archivos que se necesitan, y dos subagentes los cambiarían sin saberlo. El mapa muestra qué partes se pueden mover por separado.',
            en: 'Splitting by quantity can separate two files that need each other, and two subagents would change them without knowing. The map shows which parts can be moved separately.',
          },
        },
      ],
    },
    {
      id: 'practice-empty-product-sheet',
      type: 'single',
      objective: 'build-a-chain',
      prompt: {
        es: 'La Agencia Pregón hace anuncios con una cadena: Claude saca los datos de la ficha de un producto, escribe el anuncio con ellos y lo traduce a cuatro idiomas. Ayer la ficha era una foto borrosa, y el primer paso devolvió una lista vacía. La cadena siguió y publicó datos inventados. La agencia quiere que, sin datos, no se escriba ningún anuncio. ¿Qué debe agregar?',
        en: 'Agencia Pregón makes ads with a chain: Claude takes the facts from a product sheet, writes the ad with them, and translates it into four languages. Yesterday the sheet was a blurry photo, and the first step returned an empty list. The chain went on and published made-up facts. The agency wants no ad to be written when there are no facts. What should it add?',
      },
      hint: {
        es: 'La lista vacía ya se conocía antes de escribir la primera palabra del anuncio.',
        en: 'The empty list was already known before the first word of the ad was written.',
      },
      options: [
        {
          id: 'stop-on-empty',
          text: {
            es: 'Un control en código, tras el primer paso, que pare si no hay datos',
            en: 'A gate in code, after the first step, that stops if there are no facts',
          },
          correct: true,
          why: {
            es: 'El código ve la lista vacía y no deja empezar el segundo paso, así que no hay anuncio que inventar. Puede avisar también que la ficha necesita otra foto.',
            en: 'The code sees the empty list and doesn’t let the second step start, so there is no ad to make up. It can also warn that the sheet needs another photo.',
          },
        },
        {
          id: 'tell-it-not-to',
          text: {
            es: 'Una instrucción en el segundo paso: «si faltan datos, no los invente»',
            en: 'An instruction in the second step: “if facts are missing, don’t make them up”',
          },
          correct: false,
          why: {
            es: 'El segundo paso se ejecutaría igual, y el resultado dependería de que Claude siga la instrucción. Conviene tenerla, pero la agencia pide que sin datos no se escriba nada, y eso lo asegura el código.',
            en: 'The second step would still run, and the result would depend on Claude following the instruction. It is worth having, but the agency wants nothing written without facts, and code is what guarantees that.',
          },
        },
        {
          id: 'check-at-the-end',
          text: {
            es: 'Un cuarto paso, que compare cada anuncio con los datos de la ficha',
            en: 'A fourth step, which compares each ad with the facts on the sheet',
          },
          correct: false,
          why: {
            es: 'Llegaría después de escribir y traducir un anuncio que no debía existir. Comparar al final ayuda con errores de redacción, y aquí el problema se conoce desde el primer paso.',
            en: 'It would come after writing and translating an ad that shouldn’t exist. Comparing at the end helps with writing mistakes, and here the problem is known from the first step.',
          },
        },
        {
          id: 'merge-the-steps',
          text: {
            es: 'Un solo prompt para los tres pasos, con la foto de la ficha a la vista',
            en: 'A single prompt for the three steps, with the photo of the sheet in view',
          },
          correct: false,
          why: {
            es: 'La foto seguiría borrosa, y ya no habría un punto intermedio donde comprobar la lista. Los pasos separados son los que dejan poner un control.',
            en: 'The photo would still be blurry, and there would be no point in between to check the list. Separate steps are what makes room for a gate.',
          },
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'quiz-only-approved',
      type: 'single',
      objective: 'split-a-large-review',
      prompt: {
        es: 'Autobuses Mirasol revisa cada pull request con una pasada por archivo y una final entre archivos. La final recibe una sola palabra por archivo: «aprobado» o «rechazado». La semana pasada aprobó un cambio en el que `fares.py` entrega el pasaje en centavos y `tickets.py` lo imprime como si fueran pesos. ¿Qué cambio le sirve a la pasada final?',
        en: 'Autobuses Mirasol reviews each pull request with one pass per file and a final one across files. The final pass receives a single word per file: “approved” or “rejected”. Last week it approved a change in which `fares.py` gives the fare in cents and `tickets.py` prints it as if it were pesos. Which change helps the final pass?',
      },
      options: [
        {
          id: 'inputs-and-outputs',
          text: {
            es: 'Recibir de cada archivo qué datos entran, cuáles salen y en qué unidad',
            en: 'Receiving what data goes into and out of each file, and in which unit',
          },
          correct: true,
          why: {
            es: 'La falla está en lo que pasa de un archivo a otro, y una palabra no lo cuenta. Con las entradas, las salidas y sus unidades, la pasada final ve centavos de un lado y pesos del otro.',
            en: 'The fault is in what passes from one file to another, and one word doesn’t tell it. With the inputs, the outputs and their units, the final pass sees cents on one side and pesos on the other.',
          },
        },
        {
          id: 'run-it-first',
          text: {
            es: 'Hacerse antes que las demás, para decirles qué buscar en cada archivo',
            en: 'Running before the others, to tell them what to look for in each file',
          },
          correct: false,
          why: {
            es: 'Empezaría sin ningún resultado que comparar. Las pasadas por archivo van primero, porque la final trabaja con lo que ellas anotan.',
            en: 'It would start with no results to compare. The per-file passes go first, because the final one works with what they note down.',
          },
        },
        {
          id: 'double-approval',
          text: {
            es: 'Recibir «aprobado» solo cuando dos pasadas del archivo coincidan en eso',
            en: 'Receiving “approved” only when two passes over the file agree on it',
          },
          correct: false,
          why: {
            es: 'Las dos pasadas mirarían el mismo archivo aislado y volverían a aprobarlo, porque por dentro está bien. Ninguna sabe en qué unidad lo lee el otro.',
            en: 'Both passes would look at the same isolated file and approve it again, because it is fine on the inside. Neither one knows which unit the other file reads.',
          },
        },
        {
          id: 'be-suspicious',
          text: {
            es: 'Tener la orden de dudar de cada «aprobado» y marcar los más sospechosos',
            en: 'Having orders to doubt each “approved” and flag the most suspicious ones',
          },
          correct: false,
          why: {
            es: 'Con una palabra por archivo, la pasada no tiene en qué basar la duda. Marcaría archivos al azar y podría dejar pasar los centavos otra vez.',
            en: 'With one word per file, the pass has nothing to base its doubt on. It would flag files at random and could let the cents through again.',
          },
        },
      ],
    },
    {
      id: 'quiz-room-to-spare',
      type: 'single',
      objective: 'split-a-large-review',
      prompt: {
        es: 'El Estadio Lucero le pide a Claude que revise, en un solo prompt, las 20 pantallas de su aplicación de entradas. Son de tamaño parecido y juntas ocupan un tercio de la ventana de contexto. Las del medio reciben comentarios de una línea, y en ellas quedan tres errores que se ven sin abrir otra pantalla. ¿Qué explica mejor el resultado?',
        en: 'Estadio Lucero asks Claude to review, in a single prompt, the 20 screens of its ticket app. They are similar in size, and together they take up a third of the context window. The middle ones get one-line comments, and three mistakes remain in them that can be seen without opening another screen. What best explains the result?',
      },
      options: [
        {
          id: 'attention-spread',
          text: {
            es: 'La atención se repartió entre 20 pantallas, aunque todas cabían',
            en: 'Attention was spread over 20 screens, even though they all fit',
          },
          correct: true,
          why: {
            es: 'Cabían todas, y aun así unas se leyeron a fondo y otras por encima. Es la dilución de la atención, y se corrige con una pasada por pantalla.',
            en: 'They all fit, and even so some were read closely and others were skimmed. That is attention dilution, and one pass per screen corrects it.',
          },
        },
        {
          id: 'window-ran-out',
          text: {
            es: 'La ventana de contexto se llenó antes de llegar a las del medio',
            en: 'The context window filled up before it reached the middle ones',
          },
          correct: false,
          why: {
            es: 'Las 20 pantallas ocupan un tercio de la ventana, así que sobraba espacio. Una ventana más grande dejaría el resultado casi igual.',
            en: 'The 20 screens take up a third of the window, so there was room to spare. A larger window would leave the result much the same.',
          },
        },
        {
          id: 'no-pass-across',
          text: {
            es: 'Faltó una pasada entre pantallas, que encuentra errores como esos',
            en: 'There was no pass across screens, which finds mistakes like those',
          },
          correct: false,
          why: {
            es: 'Esos tres errores se ven dentro de una sola pantalla, y los encuentra una pasada por pantalla. La pasada entre pantallas sirve para los datos que no coinciden de una a otra.',
            en: 'Those three mistakes can be seen inside a single screen, and a pass per screen finds them. The pass across screens is for data that doesn’t match from one to another.',
          },
        },
        {
          id: 'too-long-to-read',
          text: {
            es: 'Las del medio eran más largas, y Claude resumió lo que no alcanzó',
            en: 'The middle ones were longer, and Claude summed up what it couldn’t cover',
          },
          correct: false,
          why: {
            es: 'Todas tienen un tamaño parecido, así que el largo no distingue a las del medio. Lo que las distingue es el lugar que ocupan en una lectura de 20 pantallas seguidas.',
            en: 'They are all similar in size, so length doesn’t set the middle ones apart. What sets them apart is their place in a reading of 20 screens in a row.',
          },
        },
      ],
    },
    {
      id: 'quiz-which-job-is-open',
      type: 'single',
      objective: 'choose-how-to-divide',
      prompt: {
        es: 'Papel Vivo, una tienda de libros digitales, tiene cuatro trabajos para Claude. ¿En cuál conviene decidir los pasos a medida que aparecen los hallazgos?',
        en: 'Papel Vivo, a digital bookstore, has four jobs for Claude. In which one should the steps be decided as the findings appear?',
      },
      options: [
        {
          id: 'lost-notes',
          text: {
            es: 'Averiguar por qué algunos lectores pierden sus notas y otros las conservan',
            en: 'Finding out why some readers lose the notes in their books and others keep them',
          },
          correct: true,
          why: {
            es: 'Nadie sabe todavía dónde está la causa, y cada pista dice qué mirar después. Por eso los pasos no se pueden escribir hoy. Es el caso de la descomposición dinámica.',
            en: 'Nobody knows yet where the cause is, and each clue says what to look at next. So the steps can’t be written today. That is the case for dynamic decomposition.',
          },
        },
        {
          id: 'blurb-languages',
          text: {
            es: 'Traducir cada reseña a tres idiomas y revisar que el título no cambie',
            en: 'Translating each blurb into three languages and checking the title stays the same',
          },
          correct: false,
          why: {
            es: 'Traducir y revisar son dos pasos conocidos, iguales para todas las reseñas. Una cadena los hace siempre, y las tres traducciones pueden ir al mismo tiempo.',
            en: 'Translating and checking are two known steps, the same for every blurb. A chain always does both, and the three translations can run at the same time.',
          },
        },
        {
          id: 'contract-dates',
          text: {
            es: 'Sacar las fechas de cada contrato, comprobarlas y guardarlas en una tabla',
            en: 'Taking the dates from each contract, checking them and saving them in a table',
          },
          correct: false,
          why: {
            es: 'Los contratos cambian, pero los tres pasos no. Es una cadena, con un control en código entre sacar las fechas y guardarlas.',
            en: 'The contracts change, but the three steps don’t. It is a chain, with a gate in code between taking the dates and saving them.',
          },
        },
        {
          id: 'names-in-the-novel',
          text: {
            es: 'Corregir cada capítulo de una novela y comparar los nombres entre capítulos',
            en: 'Correcting each chapter of a novel and comparing the names across chapters',
          },
          correct: false,
          why: {
            es: 'Los pasos se conocen antes de abrir la novela: una pasada por capítulo y otra entre capítulos. Es la misma división que la de una pull request grande.',
            en: 'The steps are known before opening the novel: one pass per chapter and another across chapters. It is the same split as for a large pull request.',
          },
        },
      ],
    },
    {
      id: 'quiz-label-in-time',
      type: 'single',
      objective: 'build-a-chain',
      prompt: {
        es: 'Conservas Albatros prepara con Claude la etiqueta de cada producto. Una llamada lo clasifica. Otra busca los alérgenos y otra calcula la tabla nutricional; las dos usan la clasificación, y ninguna usa el resultado de la otra. La última escribe la etiqueta con todo lo anterior. El equipo quiere tenerla lo antes posible, sin perder ningún dato. ¿Qué orden conviene?',
        en: 'Conservas Albatros uses Claude to prepare the label of each product. One call classifies it. Another looks for allergens and another works out the nutrition table; both use the classification, and neither uses the other’s result. The last one writes the label with all of that. The team wants it as soon as possible, without losing any information. Which order fits?',
      },
      options: [
        {
          id: 'two-in-the-middle',
          text: {
            es: 'Clasificar; luego alérgenos y tabla al mismo tiempo; al final, la etiqueta',
            en: 'Classify; then allergens and table at the same time; the label last',
          },
          correct: true,
          why: {
            es: 'Cada paso espera solo lo que usa. Los alérgenos y la tabla necesitan la clasificación y no se necesitan entre sí, así que hacerlos juntos ahorra tiempo sin quitarle nada a la etiqueta.',
            en: 'Each step waits only for what it uses. The allergens and the table need the classification and don’t need each other, so running them together saves time and takes nothing away from the label.',
          },
        },
        {
          id: 'all-together',
          text: {
            es: 'Las cuatro al mismo tiempo, y unir los resultados cuando todas terminen',
            en: 'All four at the same time, joining the results when they have all finished',
          },
          correct: false,
          why: {
            es: 'La etiqueta se escribiría sin alérgenos ni tabla, porque todavía no existirían. Ir más rápido sirve solo entre pasos que no usan el resultado de otro.',
            en: 'The label would be written with no allergens and no table, because they wouldn’t exist yet. Going faster works only between steps that don’t use another one’s result.',
          },
        },
        {
          id: 'one-by-one',
          text: {
            es: 'Una tras otra: clasificar, alérgenos, tabla y etiqueta, sin juntar ninguna',
            en: 'One after another: classify, allergens, table and label, with none together',
          },
          correct: false,
          why: {
            es: 'La etiqueta saldría bien, pero más tarde. La tabla esperaría a los alérgenos sin usar nada de ellos, y el equipo tiene prisa.',
            en: 'The label would come out right, but later. The table would wait for the allergens without using anything from them, and the team is in a hurry.',
          },
        },
        {
          id: 'classify-later',
          text: {
            es: 'Alérgenos y tabla al mismo tiempo; luego clasificar; al final, la etiqueta',
            en: 'Allergens and table at the same time; then classify; the label last',
          },
          correct: false,
          why: {
            es: 'Los dos primeros usan la clasificación y empezarían sin ella. Tendrían que suponerla, y la etiqueta heredaría el error.',
            en: 'The first two use the classification and would start without it. They would have to guess it, and the label would inherit the mistake.',
          },
        },
      ],
    },
    {
      id: 'quiz-quote-measurements',
      type: 'single',
      objective: 'build-a-chain',
      prompt: {
        es: 'Carpintería Nogalito usa un solo prompt para leer el pedido de un cliente, calcular la madera y escribir el presupuesto. Cuando el precio sale mal, nadie sabe si falló la lectura o el cálculo. La dueña quiere ver las medidas, y corregirlas si hace falta, antes de que se calcule nada. ¿Qué diseño se lo da?',
        en: 'Carpintería Nogalito uses a single prompt to read a customer’s order, work out the wood and write the quote. When the price is wrong, nobody knows whether the reading or the calculation failed. The owner wants to see the measurements, and correct them if needed, before anything is calculated. Which design gives her that?',
      },
      options: [
        {
          id: 'chain-with-a-stop',
          text: {
            es: 'Una cadena de tres llamadas, con una pausa tras leer las medidas',
            en: 'A chain of three calls, with a pause after reading the measurements',
          },
          correct: true,
          why: {
            es: 'Con la lectura en su propia llamada, las medidas existen antes del cálculo, y la dueña puede corregirlas a tiempo. Guardar cada resultado muestra además qué paso falló.',
            en: 'With the reading in a call of its own, the measurements exist before the calculation, and the owner can correct them in time. Saving each result also shows which step failed.',
          },
        },
        {
          id: 'explain-afterward',
          text: {
            es: 'El mismo prompt, con las medidas explicadas debajo del presupuesto',
            en: 'The same prompt, with the measurements explained below the quote',
          },
          correct: false,
          why: {
            es: 'La explicación llegaría con el precio ya calculado. Ayuda a encontrar el error, pero la dueña quiere corregir antes del cálculo.',
            en: 'The explanation would arrive with the price already worked out. It helps to find the mistake, but the owner wants to correct before the calculation.',
          },
        },
        {
          id: 'two-quotes',
          text: {
            es: 'Dos presupuestos del mismo pedido, con un aviso si no coinciden',
            en: 'Two quotes for the same order, with a warning if they don’t match',
          },
          correct: false,
          why: {
            es: 'El aviso diría que algo falló, sin decir dónde. Si las dos llamadas leen mal la misma medida, los precios coinciden y no hay aviso.',
            en: 'The warning would say that something failed, without saying where. If both calls misread the same measurement, the prices match and there is no warning.',
          },
        },
        {
          id: 'agent-chooses-order',
          text: {
            es: 'Un agente que decida, en cada pedido, si primero lee o calcula',
            en: 'An agent that decides, for each order, whether to read or calculate first',
          },
          correct: false,
          why: {
            es: 'El orden no depende del pedido, porque para calcular siempre hacen falta las medidas. Un agente que lo elige puede saltarse justo la pausa que pide la dueña.',
            en: 'The order doesn’t depend on the customer’s order, because calculating always needs the measurements. An agent that chooses it can skip the very pause the owner is asking for.',
          },
        },
      ],
    },
    {
      id: 'quiz-what-to-test-first',
      type: 'single',
      objective: 'start-from-a-map',
      prompt: {
        es: 'Refugios Ceiba, una red de albergues de montaña, quiere pruebas para su sistema de reservas, que no tiene ninguna. Claude ya hizo el mapa. El cobro lo usan otras once partes y falló dos veces este mes. Las pantallas de ayuda cambian cada semana y no han fallado nunca. El reporte de 2019 es corto, y ya no lo abre nadie. El tiempo alcanza para un tercio del sistema. ¿Por dónde empieza el plan?',
        en: 'Refugios Ceiba, a network of mountain lodges, wants tests for its booking system, which has none. Claude has already made the map. Eleven other parts use the payments, which failed twice this month. The help screens change every week and have never failed. The 2019 report is short, and nobody opens it anymore. There is time for a third of the system. Where does the plan start?',
      },
      options: [
        {
          id: 'payments',
          text: {
            es: 'Por el cobro, del que dependen otras partes y que ya ha fallado',
            en: 'With the payments, which other parts depend on and which have failed',
          },
          correct: true,
          why: {
            es: 'Un error en el cobro llega a once partes más, y ya ocurrió dos veces. Es la zona de más impacto, y con tiempo para un tercio del sistema tiene que ir primero.',
            en: 'A mistake in the payments reaches eleven other parts, and it has already happened twice. It is the area with the most impact, and with time for a third of the system it has to go first.',
          },
        },
        {
          id: 'help-screens',
          text: {
            es: 'Por las pantallas de ayuda, que cambian más que ninguna otra parte',
            en: 'With the help screens, which change more than any other part',
          },
          correct: false,
          why: {
            es: 'Lo que cambia mucho merece atención cuando también falla o hace daño. Estas pantallas no han fallado nunca, y un error ahí no impide reservar ni cobrar.',
            en: 'What changes a lot deserves attention when it also fails or does harm. These screens have never failed, and a mistake there doesn’t stop anyone from booking or paying.',
          },
        },
        {
          id: 'a-little-everywhere',
          text: {
            es: 'Por una prueba en cada parte, para que ninguna quede sin cubrir',
            en: 'With one test in each part, so that none is left uncovered',
          },
          correct: false,
          why: {
            es: 'El cobro recibiría lo mismo que un reporte que nadie abre. Con tiempo para un tercio del sistema, repartir por igual deja poco probado lo que más daño hace.',
            en: 'The payments would get the same as a report nobody opens. With time for a third of the system, sharing it out equally leaves what does the most harm barely tested.',
          },
        },
        {
          id: 'old-report',
          text: {
            es: 'Por el reporte de 2019, que es corto y quedaría listo el primer día',
            en: 'With the 2019 report, which is short and would be done in a day',
          },
          correct: false,
          why: {
            es: 'Nadie lo abre, así que terminarlo pronto no evita ninguna falla. Ese día se le quita al cobro, que falló dos veces este mes.',
            en: 'Nobody opens it, so finishing it early prevents no failure. That day is taken from the payments, which failed twice this month.',
          },
        },
      ],
    },
    {
      id: 'quiz-the-same-date',
      type: 'single',
      objective: 'adapt-the-plan',
      prompt: {
        es: 'Algunas facturas de Aguas Manglar salieron por el doble. El plan de Claude es revisar los medidores, luego las lecturas y al final la impresión. Con los medidores nota algo: todas las facturas malas son posteriores al 3 de marzo, cuando alguien cambió el archivo de tarifas. Nadie ha abierto ese archivo todavía. ¿Qué conviene hacer ahora?',
        en: 'Some of Aguas Manglar’s bills came out at double the amount. Claude’s plan is to check the meters, then the readings and finally the printing. While on the meters it notices something: all the bad bills are from after March 3, when somebody changed the file of rates. Nobody has opened that file yet. What should happen now?',
      },
      options: [
        {
          id: 'rates-next',
          text: {
            es: 'Agregar al plan el archivo de tarifas y revisarlo antes que las lecturas',
            en: 'Add the file of rates to the plan and check it before the readings',
          },
          correct: true,
          why: {
            es: 'La fecha es la mejor pista que hay, y el plan no la tenía en cuenta. En una investigación abierta, un hallazgo puede crear una subtarea y pasarla adelante.',
            en: 'The date is the best clue there is, and the plan didn’t account for it. In an open investigation, a finding can create a subtask and move it to the front.',
          },
        },
        {
          id: 'finish-the-plan',
          text: {
            es: 'Terminar el plan en su orden y mirar las tarifas si no aparece nada',
            en: 'Finish the plan in its order and look at the rates if nothing turns up',
          },
          correct: false,
          why: {
            es: 'Las lecturas y la impresión se revisarían antes que la pista más clara. El orden se eligió cuando nadie sabía lo de la fecha.',
            en: 'The readings and the printing would be checked before the clearest clue. The order was chosen when nobody knew about the date.',
          },
        },
        {
          id: 'report-the-cause',
          text: {
            es: 'Cerrar la investigación e informar que la causa es el cambio de tarifas',
            en: 'Close the investigation and report that the cause is the change of rates',
          },
          correct: false,
          why: {
            es: 'Que las fechas coincidan es una pista, y nadie ha abierto el archivo para comprobarla. Ese mismo día pudo cambiar otra cosa.',
            en: 'Matching dates are a clue, and nobody has opened the file to confirm it. Something else may have changed that same day.',
          },
        },
        {
          id: 'list-every-cause',
          text: {
            es: 'Detenerse y escribir un plan nuevo con todas las causas posibles',
            en: 'Stop and write a new plan with all the possible causes',
          },
          correct: false,
          why: {
            es: 'Una lista de todo lo posible retrasa la única pista concreta. El plan actual sirve, con una subtarea más y otro orden.',
            en: 'A list of everything possible delays the only concrete clue. The current plan works, with one more subtask and another order.',
          },
        },
      ],
    },
    {
      id: 'quiz-thirty-fixed-steps',
      type: 'single',
      objective: 'start-from-a-map',
      prompt: {
        es: 'Mutual Arrayán quería pruebas para su programa viejo de reclamos, que ya nadie conoce. El equipo armó una cadena de 30 pasos, uno por archivo, en el orden de la carpeta. El paso 6 necesitaba datos que crea el archivo del paso 22, y el 9, los que crea el del 27. ¿En qué se equivocó el equipo?',
        en: 'Mutual Arrayán wanted tests for its old claims program, which nobody knows anymore. The team built a chain of 30 steps, one per file, in the order of the folder. Step 6 needed data created by the file in step 22, and step 9 needed data created by the one in step 27. Where did the team go wrong?',
      },
      options: [
        {
          id: 'no-map',
          text: {
            es: 'Fijó los pasos sin conocer el programa, en vez de empezar por un mapa',
            en: 'It fixed the steps without knowing the program, instead of starting with a map',
          },
          correct: true,
          why: {
            es: 'El orden de la carpeta no dice qué archivo depende de otro, y nadie lo sabía. Un mapa muestra esas dependencias, y un plan que cambia con los hallazgos las pone antes de lo que las necesita.',
            en: 'The order in the folder doesn’t say which file depends on another, and nobody knew. A map shows those dependencies, and a plan that changes with the findings puts them before what needs them.',
          },
        },
        {
          id: 'too-many-steps',
          text: {
            es: 'Dividió demasiado, en vez de agrupar los 30 archivos en diez pasos',
            en: 'It split too much, instead of grouping the 30 files into ten steps',
          },
          correct: false,
          why: {
            es: 'Con diez pasos en el mismo orden, el archivo 6 seguiría antes que el 22. El tamaño de los pasos no arregla un orden elegido sin conocer el programa.',
            en: 'With ten steps in the same order, file 6 would still come before file 22. The size of the steps doesn’t fix an order chosen without knowing the program.',
          },
        },
        {
          id: 'no-gates',
          text: {
            es: 'Encadenó sin controles, en vez de comprobar cada paso antes de seguir',
            en: 'It chained without gates, instead of checking each step before going on',
          },
          correct: false,
          why: {
            es: 'Un control habría detenido la cadena en el paso 6 y avisado antes. El orden seguiría mal, y el mismo aviso saldría en el paso 9.',
            en: 'A gate would have stopped the chain at step 6 and given an earlier warning. The order would still be wrong, and the same warning would come up at step 9.',
          },
        },
        {
          id: 'small-window',
          text: {
            es: 'Usó poca ventana, en vez de un modelo que lea los 30 archivos juntos',
            en: 'It used too small a window, instead of a model that reads all 30 files together',
          },
          correct: false,
          why: {
            es: 'Nada indica que faltara espacio. Con los 30 archivos a la vista y los mismos pasos fijos, el 6 seguiría yendo antes que el 22.',
            en: 'Nothing suggests that room ran short. With all 30 files in view and the same fixed steps, step 6 would still come before step 22.',
          },
        },
      ],
    },
  ],
  flashcards: [
    {
      id: 'card-when-to-chain',
      front: {
        es: '¿Cuándo conviene una cadena de pasos fijos (prompt chaining)?',
        en: 'When does a chain of fixed steps (prompt chaining) fit?',
      },
      back: {
        es: 'Cuando puede escribir los pasos antes de empezar y son los mismos cada vez.',
        en: 'When you can write the steps before you start and they are the same every time.',
      },
    },
    {
      id: 'card-when-dynamic',
      front: {
        es: '¿Cuándo conviene la descomposición dinámica (dynamic decomposition)?',
        en: 'When does dynamic decomposition fit?',
      },
      back: {
        es: 'En una tarea abierta, cuando lo que aparece en un paso decide el siguiente.',
        en: 'In an open-ended task, when what turns up in one step decides the next.',
      },
    },
    {
      id: 'card-signs-of-dilution',
      front: {
        es: '¿Qué señales deja la dilución de la atención en una revisión?',
        en: 'What signs does attention dilution leave in a review?',
      },
      back: {
        es: 'Unas partes comentadas a fondo y otras en una línea, y un mismo error marcado en un lugar y aprobado en otro.',
        en: 'Some parts covered in depth and others in one line, and the same mistake flagged in one place and approved in another.',
      },
    },
    {
      id: 'card-larger-window',
      front: {
        es: '¿Por qué una ventana de contexto más grande no corrige una revisión superficial?',
        en: 'Why doesn’t a larger context window correct a shallow review?',
      },
      back: {
        es: 'Da más espacio, y lo que falta es atención. Se corrige leyendo menos en cada pasada.',
        en: 'It gives more room, and what runs short is attention. You correct it by reading less in each pass.',
      },
    },
    {
      id: 'card-cross-file',
      front: {
        es: '¿Qué encuentra la pasada entre archivos que las demás no ven?',
        en: 'What does the cross-file pass find that the others can’t see?',
      },
      back: {
        es: 'Datos que cambian de nombre o de unidad entre dos archivos que por separado están bien.',
        en: 'Data that changes its name or unit between two files that are right on their own.',
      },
    },
    {
      id: 'card-gate',
      front: {
        es: '¿Qué hace un control (gate) entre dos pasos de una cadena?',
        en: 'What does a gate between two steps of a chain do?',
      },
      back: {
        es: 'Es código que comprueba un resultado y detiene la cadena si está vacío o incompleto.',
        en: 'It is code that checks a result and stops the chain if it is empty or incomplete.',
      },
    },
    {
      id: 'card-tests-for-old-code',
      front: {
        es: 'Va a agregar pruebas a un código viejo que nadie conoce. ¿En qué orden?',
        en: 'You are going to add tests to old code nobody knows. In what order?',
      },
      back: {
        es: 'Mapa de las partes, zonas de más impacto, plan con prioridades, y cambios al plan con cada dependencia que aparezca.',
        en: 'A map of the parts, the high-impact areas, a prioritized plan, and changes to the plan with each dependency that appears.',
      },
    },
  ],
}
