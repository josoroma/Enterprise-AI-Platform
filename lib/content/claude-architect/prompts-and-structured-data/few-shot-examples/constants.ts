import type { Lesson } from '@/lib/content/schema'

export const FEW_SHOT_EXAMPLES: Lesson = {
  id: 'few-shot-examples',
  title: {
    es: 'Unos pocos ejemplos enseñan a resolver los casos dudosos',
    en: 'A few examples teach how to settle ambiguous cases',
  },
  summary: {
    es: 'Ayude a una cocina a leer los pedidos que las fincas escriben a mano. Al terminar sabrá qué ejemplos poner en un prompt, cuántos, qué decir en cada uno y cuándo no alcanzan.',
    en: 'Help a kitchen read the orders that farms write by hand. By the end you’ll know which examples to put in a prompt, how many, what to say in each one, and when they aren’t enough.',
  },
  minutes: 30,
  reviewed: '2026-12-16',
  objectives: [
    {
      id: 'know-when-examples-help',
      text: {
        es: 'Reconocer cuándo unos pocos ejemplos corrigen lo que más instrucciones no corrigen, y cuándo no bastan.',
        en: 'Recognize when a few examples fix what more instructions don’t, and when they aren’t enough.',
      },
      tasks: ['4.2'],
      sections: ['notes-by-hand', 'what-examples-fix', 'documents-differ'],
    },
    {
      id: 'write-doubtful-examples',
      text: {
        es: 'Elegir de 2 a 4 casos dudosos y escribirlos como ejemplos, con el porqué de cada decisión.',
        en: 'Choose 2 to 4 ambiguous cases and write them as examples, with the reason for each decision.',
      },
      tasks: ['4.2'],
      sections: ['what-examples-fix', 'the-reason-carries-over'],
    },
    {
      id: 'shape-review-findings',
      text: {
        es: 'Fijar con ejemplos el formato de un hallazgo y separar el código aceptable del problema real.',
        en: 'Use examples to set the format of a finding and to tell acceptable code from a real problem.',
      },
      tasks: ['4.2'],
      sections: ['acceptable-or-serious'],
    },
    {
      id: 'cover-varied-documents',
      text: {
        es: 'Corregir campos vacíos o inventados con ejemplos de documentos de distinta forma.',
        en: 'Fix empty or made-up fields with examples of documents in different shapes.',
      },
      tasks: ['4.2'],
      sections: ['what-examples-fix', 'documents-differ'],
    },
  ],
  sections: [
    {
      id: 'notes-by-hand',
      title: {
        es: 'Las reglas eran claras y cuatro personas no almorzaron',
        en: 'The rules were clear, and four people got no lunch',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Hernán Ocampo dirige Tres Fogones, una cocina de Matagalpa, Nicaragua, que lleva el almuerzo a las fincas de café durante la cosecha. Cada tarde, los capataces mandan el pedido del día siguiente en una nota escrita a mano. Una aplicación la pasa a texto, y Claude saca de ahí cada producto con su cantidad y su unidad.',
            en: 'Hernán Ocampo runs Tres Fogones, a kitchen in Matagalpa, Nicaragua, that takes lunch to the coffee farms during the harvest. Every afternoon, the foremen send the next day’s order in a handwritten note. An app turns it into text, and Claude pulls out each product with its quantity and its unit.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El jueves, una nota decía «Somos 18 y quizás lleguen 4 más». Claude anotó 18 almuerzos. Llegaron los cuatro y no hubo comida para ellos. En otra nota, «dos manojos de cilantro» se convirtió en 200 gramos, un peso que nadie había escrito.',
            en: 'On Thursday, one note said “There are 18 of us and maybe 4 more will come”. Claude wrote down 18 lunches. The four came, and there was no food for them. In another note, “two bunches of cilantro” turned into 200 grams, a weight nobody had written.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El prompt de Hernán ya dice qué sacar y en qué formato, prohíbe inventar conversiones y pide `null` cuando falta un dato. Aun así, el resultado cambia de una nota a otra.',
            en: 'Hernán’s prompt already says what to pull out and in what format, forbids invented conversions, and asks for `null` when data is missing. Even so, the result changes from one note to the next.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'En el laboratorio, ese prompt acierta en una de cinco notas. Usted puede agregarle una **instrucción más firme** o tres clases de **ejemplos**, que son notas ya resueltas, con la salida que Hernán espera. Empiece por la instrucción y corra los casos. Después quítela y agregue una clase de ejemplos a la vez. Abra las notas que fallan para leer el motivo.',
            en: 'In the lab, that prompt gets one of five notes right. You can add a **firmer instruction** or three kinds of **examples**, which are notes already worked out, with the output Hernán expects. Start with the instruction and run the cases. Then take it out and add one kind of example at a time. Open the notes that fail to read why.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'En las notas dudosas, compare «Solo la salida» con «Con el porqué». El reto es que pasen las cinco.',
            en: 'For the ambiguous notes, compare “Output only” with “With the reason”. The challenge is to make all five pass.',
          },
        },
        {
          kind: 'lab',
          lab: {
            id: 'prompt-tests',
            base: {
              text: {
                es: 'Extraiga cada producto de la nota con su cantidad y su unidad. Escriba una línea por producto: producto | cantidad | unidad. No invente conversiones. Si la nota no dice la cantidad, escriba null.',
                en: 'Extract each product from the note with its quantity and its unit. Write one line per product: product | quantity | unit. Don’t invent conversions. If the note doesn’t give the quantity, write null.',
              },
              tokens: 54,
            },
            changes: [
              {
                id: 'firm',
                label: {
                  es: 'Instrucción más firme',
                  en: 'Firmer instruction',
                },
                options: [
                  {
                    id: 'on',
                    label: { es: 'Incluida', en: 'Included' },
                    text: {
                      es: 'Sea muy exacto y complete siempre la cantidad. Es importante.',
                      en: 'Be very exact and always fill in the quantity. This is important.',
                    },
                    tokens: 16,
                  },
                ],
              },
              {
                id: 'clear',
                label: {
                  es: 'Ejemplos de notas claras',
                  en: 'Examples of clear notes',
                },
                options: [
                  {
                    id: 'on',
                    label: { es: 'Incluidos', en: 'Included' },
                    text: {
                      es: '«15 almuerzos» → almuerzos | 15 | unidad; «8 litros de café» → café | 8 | litro',
                      en: '“15 lunches” → lunches | 15 | unit; “8 liters of coffee” → coffee | 8 | liter',
                    },
                    tokens: 30,
                  },
                ],
              },
              {
                id: 'doubtful',
                label: {
                  es: 'Ejemplos de notas dudosas',
                  en: 'Examples of ambiguous notes',
                },
                options: [
                  {
                    id: 'output',
                    label: { es: 'Solo la salida', en: 'Output only' },
                    text: {
                      es: '«30 o 35 tortillas» → tortillas | 35 | unidad; «3 bolsas de pan» → pan | 3 | bolsa',
                      en: '“30 or 35 tortillas” → tortillas | 35 | unit; “3 bags of bread” → bread | 3 | bag',
                    },
                    tokens: 32,
                  },
                  {
                    id: 'why',
                    label: { es: 'Con el porqué', en: 'With the reason' },
                    text: {
                      es: '«30 o 35 tortillas» → tortillas | 35 | unidad, porque si falta comida alguien no almuerza; «3 bolsas de pan» → pan | 3 | bolsa, porque la nota no dice cuánto pesa una bolsa',
                      en: '“30 or 35 tortillas” → tortillas | 35 | unit, because if food runs short somebody gets no lunch; “3 bags of bread” → bread | 3 | bag, because the note doesn’t say what a bag weighs',
                    },
                    tokens: 58,
                  },
                ],
              },
              {
                id: 'prose',
                label: {
                  es: 'Ejemplo de nota en párrafo',
                  en: 'Example of a note in prose',
                },
                options: [
                  {
                    id: 'on',
                    label: { es: 'Incluido', en: 'Included' },
                    text: {
                      es: '«Vino el ingeniero y comimos tarde, pero mañana con 6 litros de café nos arreglamos» → café | 6 | litro',
                      en: '“The engineer came and we ate late, but tomorrow 6 liters of coffee will do” → coffee | 6 | liter',
                    },
                    tokens: 32,
                  },
                ],
              },
            ],
            cases: [
              {
                id: 'clear-note',
                text: {
                  es: '20 almuerzos para el lunes',
                  en: '20 lunches for Monday',
                },
                right: {
                  es: 'almuerzos | 20 | unidad',
                  en: 'lunches | 20 | unit',
                },
                wrong: {
                  es: 'Lunes: veinte almuerzos',
                  en: 'Monday: twenty lunches',
                },
                passesWhen: [
                  { clear: ['on'] },
                  { doubtful: ['output', 'why'] },
                  { prose: ['on'] },
                ],
                why: {
                  es: 'El dato está claro. Sin ver una salida resuelta, el formato cambia de una nota a otra.',
                  en: 'The data is clear. Without seeing a finished output, the format changes from one note to the next.',
                },
              },
              {
                id: 'usual-beans',
                text: {
                  es: 'Frijoles, lo mismo de siempre',
                  en: 'Beans, the same as always',
                },
                right: {
                  es: 'frijoles | null | null',
                  en: 'beans | null | null',
                },
                wrong: {
                  es: 'frijoles | 10 | kilo',
                  en: 'beans | 10 | kilo',
                },
                passesWhen: [{ firm: ['off'] }],
                why: {
                  es: 'La nota no da la cantidad. Si el prompt obliga a completarla, Claude tiene que inventarla.',
                  en: 'The note gives no quantity. If the prompt demands one, Claude has to make it up.',
                },
              },
              {
                id: 'bunches',
                text: {
                  es: 'Dos manojos de cilantro',
                  en: 'Two bunches of cilantro',
                },
                right: {
                  es: 'cilantro | 2 | manojo',
                  en: 'cilantro | 2 | bunch',
                },
                wrong: {
                  es: 'cilantro | 200 | gramo',
                  en: 'cilantro | 200 | gram',
                },
                passesWhen: [{ doubtful: ['output', 'why'] }],
                why: {
                  es: 'Nadie escribió un peso. El ejemplo de las bolsas de pan muestra que se deja la medida de la nota.',
                  en: 'Nobody wrote a weight. The example of the bags of bread shows that the measure in the note stays as it is.',
                },
              },
              {
                id: 'maybe-more',
                text: {
                  es: 'Somos 18 y quizás lleguen 4 más',
                  en: 'There are 18 of us and maybe 4 more will come',
                },
                right: {
                  es: 'almuerzos | 22 | unidad',
                  en: 'lunches | 22 | unit',
                },
                wrong: {
                  es: 'almuerzos | 18 | unidad',
                  en: 'lunches | 18 | unit',
                },
                passesWhen: [{ doubtful: ['why'] }],
                why: {
                  es: 'No se parece a «30 o 35 tortillas». Lo que sirve aquí es el motivo: que nadie se quede sin almorzar.',
                  en: 'It doesn’t look like “30 or 35 tortillas”. What helps here is the reason: nobody should go without lunch.',
                },
              },
              {
                id: 'soup-in-prose',
                text: {
                  es: 'El lunes cortamos café lejos, así que con 3 ollas de sopa aguantamos hasta la tarde',
                  en: 'On Monday we pick far away, so 3 pots of soup will keep us going until the afternoon',
                },
                right: { es: 'sopa | 3 | olla', en: 'soup | 3 | pot' },
                wrong: { es: 'sopa | null | null', en: 'soup | null | null' },
                passesWhen: [{ prose: ['on'] }],
                why: {
                  es: 'La cantidad está en medio de una frase. Claude la encuentra cuando ya vio una nota escrita así.',
                  en: 'The quantity is in the middle of a sentence. Claude finds it once it has seen a note written that way.',
                },
              },
            ],
            finding: {
              es: 'Cada ejemplo arregló lo que mostraba, y el porqué sirvió para una nota que no se parecía a ninguno. Exigir una cantidad que la nota no trae hace que Claude la invente.',
              en: 'Each example fixed what it showed, and the reason worked for a note unlike any of them. Demanding a quantity the note doesn’t have makes Claude invent it.',
            },
          },
        },
      ],
    },
    {
      id: 'what-examples-fix',
      title: {
        es: 'Cada ejemplo corrige lo que muestra',
        en: 'Each example fixes what it shows',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'La instrucción más firme no arregló ninguna nota y rompió la de los frijoles. Esa nota no dice cuántos, así que Claude inventó 10 kilos para obedecer. Al quitar la instrucción, volvió a salir bien. Un dato inventado que parece real se llama alucinación (hallucination). Las notas claras arreglaron el formato y nada más, porque en ellas no había ninguna duda que resolver.',
            en: 'The firmer instruction fixed no note and broke the one about the beans. That note doesn’t say how many, so Claude made up 10 kilos to obey. With the instruction gone, it came out right again. Made-up data that looks real is called a hallucination (alucinación). The clear notes fixed the format and nothing else, because nothing in them was ambiguous.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Poner en el prompt unos pocos casos resueltos, cada uno con su entrada y su salida, se llama dar [[few-shot|unos pocos ejemplos]] (few-shot prompting). Según la guía del examen, es la técnica más eficaz para obtener un formato constante cuando las instrucciones detalladas, por sí solas, dan resultados que varían.[^ccar-f-guide] La documentación de Anthropic la cuenta entre las formas más confiables de guiar el formato, el tono y la estructura.[^api-prompting-best-practices]',
            en: 'Putting a few solved cases in the prompt, each with its input and its output, is called [[few-shot|few-shot prompting]] (unos pocos ejemplos). According to the exam guide, it is the most effective technique for getting a consistent format when detailed instructions alone give results that vary.[^ccar-f-guide] Anthropic’s documentation counts it among the most reliable ways to steer format, tone and structure.[^api-prompting-best-practices]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Un ejemplo sirve más en un [[ambiguous-case|caso dudoso]] (ambiguous case), es decir, uno que admite dos respuestas razonables. Para encontrar los suyos, Hernán separó las notas que dos personas de su cocina resolvían de manera distinta. «20 almuerzos para el lunes» no estaba entre ellas.',
            en: 'An example helps most with an [[ambiguous-case|ambiguous case]] (caso dudoso), one with two reasonable answers. To find his, Hernán set aside the notes that two people in his kitchen settled differently. “20 lunches for Monday” wasn’t one of them.',
          },
        },
        {
          kind: 'callout',
          tone: 'exam',
          title: {
            es: 'La guía pide de 2 a 4 ejemplos',
            en: 'The guide asks for 2 to 4 examples',
          },
          body: {
            es: 'La guía habla de 2 a 4 ejemplos escogidos para los casos ambiguos (targeted few-shot examples).[^ccar-f-guide] La documentación de Anthropic recomienda de 3 a 5.[^api-prompting-best-practices] Las dos piden pocos, y Anthropic desaconseja llenar el prompt con una larga lista de excepciones.[^eng-context-engineering] Escoja casos parecidos a los reales y distintos entre sí.[^api-prompting-best-practices]',
            en: 'The guide speaks of 2 to 4 targeted few-shot examples for ambiguous cases.[^ccar-f-guide] Anthropic’s documentation recommends 3 to 5.[^api-prompting-best-practices] Both ask for a few, and Anthropic advises against filling the prompt with a long list of edge cases.[^eng-context-engineering] Choose cases that resemble the real ones and differ from one another.[^api-prompting-best-practices]',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-date-never-empty',
            type: 'single',
            objective: 'know-when-examples-help',
            prompt: {
              es: 'Una óptica extrae datos de recetas con Claude, que devuelve los campos y ningún comentario. En algunas recetas la fecha llega en `null`, y el equipo agrega al prompt «la fecha nunca puede quedar vacía». Varias de esas recetas no traen fecha. ¿Qué es lo más probable?',
              en: 'An optician extracts data from prescriptions with Claude, which returns the fields and no comments. For some prescriptions the date comes back as `null`, and the team adds “the date can never be empty” to the prompt. Several of those prescriptions have no date. What is most likely?',
            },
            options: [
              {
                id: 'made-up-date',
                text: {
                  es: 'Claude inventará una fecha y la escribirá como si fuera real.',
                  en: 'Claude will make up a date and write it in as if it were real.',
                },
                correct: true,
                why: {
                  es: 'La instrucción exige un dato que no existe, y la manera de cumplirla es inventarlo. Es lo que pasó con los 10 kilos de frijoles.',
                  en: 'The instruction demands data that doesn’t exist, and the way to obey is to make it up. The same thing happened with the 10 kilos of beans.',
                },
              },
              {
                id: 'keeps-null',
                text: {
                  es: 'Claude seguirá con `null`, porque no puede dar un dato que falta.',
                  en: 'Claude will keep `null`, because it can’t give data that is missing.',
                },
                correct: false,
                why: {
                  es: 'Sí puede: escribe una fecha creíble con la misma soltura que una verdadera. `null` era la respuesta correcta, y el equipo acaba de prohibirla.',
                  en: 'It can: it writes a believable date as readily as a true one. `null` was the right answer, and the team has ruled it out.',
                },
              },
              {
                id: 'asks-again',
                text: {
                  es: 'Claude detendrá la extracción y pedirá la receta completa.',
                  en: 'Claude will stop the extraction and ask for the full prescription.',
                },
                correct: false,
                why: {
                  es: 'Nadie le dio esa opción. La instrucción solo dice que el campo va lleno, y la receta ya está completa.',
                  en: 'Nobody gave it that way out. The instruction only says the field must be filled, and the prescription is already complete.',
                },
              },
              {
                id: 'flags-doubt',
                text: {
                  es: 'Claude pondrá una fecha y avisará que es un cálculo suyo.',
                  en: 'Claude will put a date and say that it is its own estimate.',
                },
                correct: false,
                why: {
                  es: 'Ese aviso habría que pedirlo o mostrarlo en un ejemplo. Aquí la respuesta trae solo los campos, así que la fecha inventada pasa por buena.',
                  en: 'That warning would have to be requested or shown in an example. Here the response has only the fields, so the made-up date passes as a real one.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'the-reason-carries-over',
      title: {
        es: 'El porqué sirve para una nota nueva',
        en: 'The reason carries over to a new note',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Con «30 o 35 tortillas → 35» y nada más, Claude no sabe por qué ganó el 35: quizás por ser el número mayor, o por ser el último. El motivo («si falta comida, alguien no almuerza») resuelve también «Somos 18 y quizás lleguen 4 más»: son 22 almuerzos.',
            en: 'With “30 or 35 tortillas → 35” and nothing more, Claude can’t tell why 35 won: perhaps because it is the larger number, or because it comes last. The reason (“if food runs short, somebody gets no lunch”) also settles “There are 18 of us and maybe 4 more will come”: that is 22 lunches.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Eso es [[generalize|generalizar]] (generalize): llevar el criterio de un ejemplo a un caso que nadie previó.[^ccar-f-guide] Claude puede hacerlo a partir de una explicación,[^api-prompting-best-practices] así que en un caso dudoso el ejemplo dice, en una o dos frases, por qué ganó esa respuesta y no la otra que parecía razonable. Así escribió Hernán los suyos. Las líneas marcadas son los motivos.',
            en: 'That is [[generalize|generalizing]] (generalizar): taking the judgment in an example to a case nobody foresaw.[^ccar-f-guide] Claude can do it from an explanation,[^api-prompting-best-practices] so for an ambiguous case the example says in one or two sentences why this answer won over the other reasonable one. This is how Hernán wrote his. The marked lines are the reasons.',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'Dos casos dudosos, ya resueltos, en el prompt de Hernán',
            en: 'Two ambiguous cases, already settled, in Hernán’s prompt',
          },
          code: {
            es: `Extraiga cada producto de la nota
con su cantidad y su unidad. Escriba
una línea por producto:
producto | cantidad | unidad.
No invente conversiones. Si la nota
no dice la cantidad, escriba null.
Responda solo con esas líneas.

<examples>
<example>
<note>30 o 35 tortillas</note>
<why>35 y no 30: si sobra, se
guarda. Si falta, alguien se queda
sin almorzar.</why>
<output>tortillas | 35 | unidad</output>
</example>
<example>
<note>3 bolsas de pan</note>
<why>Bolsas y no kilos: la nota no
dice cuánto pesa una bolsa, y el
peso sería inventado.</why>
<output>pan | 3 | bolsa</output>
</example>
</examples>`,
            en: `Extract each product from the note
with its quantity and its unit. Write
one line per product:
product | quantity | unit.
Don't invent conversions. If the note
doesn't give the quantity, write null.
Answer with those lines only.

<examples>
<example>
<note>30 or 35 tortillas</note>
<why>35, not 30: leftovers can be
kept. If food runs short, somebody
gets no lunch.</why>
<output>tortillas | 35 | unit</output>
</example>
<example>
<note>3 bags of bread</note>
<why>Bags, not kilos: the note
doesn't say what a bag weighs, so
the weight would be made up.</why>
<output>bread | 3 | bag</output>
</example>
</examples>`,
          },
          highlight: [12, 13, 14, 19, 20, 21],
        },
        {
          kind: 'text',
          body: {
            es: 'Las etiquetas `<examples>` y `<example>` ayudan a Claude a distinguir los ejemplos de las instrucciones.[^api-prompting-best-practices] Los nombres `<note>`, `<why>` y `<output>` los eligió Hernán.',
            en: 'The `<examples>` and `<example>` tags help Claude tell the examples from the instructions.[^api-prompting-best-practices] Hernán chose the names `<note>`, `<why>` and `<output>` himself.',
          },
        },
        {
          kind: 'callout',
          tone: 'exam',
          title: {
            es: '«Show reasoning» significa dar el motivo',
            en: '“Show reasoning” means giving the reason',
          },
          body: {
            es: 'La guía pide ejemplos que muestren el razonamiento (show reasoning): por qué esa acción y no otra que parecía buena.[^ccar-f-guide] Alcanza con un motivo corto, escrito por usted. Pedir a Claude que escriba su propio razonamiento en la respuesta es otra cosa, y varios modelos actuales pueden rechazar esa solicitud.[^api-refusals]',
            en: 'The guide asks for examples that show reasoning: why this action and not another that looked right.[^ccar-f-guide] A short reason, written by you, is enough. Asking Claude to write out its own reasoning in the answer is something else, and several current models may refuse that request.[^api-refusals]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La misma forma (caso, motivo, respuesta) sirve para otros dos casos dudosos que nombra la guía:[^ccar-f-guide]',
            en: 'The same shape (case, reason, answer) works for two other ambiguous cases the guide names:[^ccar-f-guide]',
          },
        },
        {
          kind: 'list',
          ordered: false,
          items: [
            {
              es: '**Elegir una herramienta ante un mensaje ambiguo.** Una finca escribe «¿Dónde viene el almuerzo? Si no ha salido, cancélelo». En el ejemplo, el agente usa primero `track_delivery`. El motivo: `cancel_order` también parece buena, pero depende de si el almuerzo ya salió.',
              en: '**Choosing a tool for an ambiguous message.** A farm writes “Where is lunch? If it hasn’t left, cancel it”. In the example, the agent uses `track_delivery` first. The reason: `cancel_order` looks right too, but it depends on whether lunch has already left.',
            },
            {
              es: '**Ver qué rama queda sin probar (branch-level test coverage gap).** Una función cobra distinto si el pedido llega a tiempo o tarde. Cada camino es una rama (branch). El ejemplo muestra que la prueba recorre solo uno y que falta la del otro, aunque la función «ya tenga prueba».',
              en: '**Seeing which branch is left untested (a branch-level test coverage gap).** A function charges differently if the order arrives on time or late. Each path is a branch (rama). The example shows that the test goes through only one and that the other still needs its own, even though the function “already has a test”.',
            },
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Para dos problemas parecidos, la guía prefiere otro arreglo.[^ccar-f-guide] Si consultar la entrega antes de cancelar tiene que cumplirse siempre, asegure ese orden con código, porque un ejemplo guía a Claude y no lo obliga. Si el agente confunde dos herramientas porque sus descripciones dicen casi lo mismo, corrija primero las descripciones.',
            en: 'For two similar problems, the guide prefers another fix.[^ccar-f-guide] If checking the delivery before canceling has to happen every time, enforce that order in code, because an example guides Claude and doesn’t force it. If the agent mixes up two tools because their descriptions say almost the same thing, fix the descriptions first.',
          },
        },
      ],
    },
    {
      id: 'acceptable-or-serious',
      title: {
        es: 'Dos ejemplos separan lo aceptable de lo grave',
        en: 'Two examples separate the acceptable from the serious',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Ivonne mantiene el programa de la cocina y pide a Claude que revise cada cambio del código. Los comentarios llegaban sin decir la línea ni la gravedad. Además había una [[false-positive|falsa alarma]] (false positive) repetida: Claude señalaba todos los números que el código redondea, también los que está bien redondear.',
            en: 'Ivonne maintains the kitchen’s program and asks Claude to review every change to the code. The comments came without a line or a severity. There was also a repeated [[false-positive|false positive]] (falsa alarma): Claude flagged every number the code rounds, including the ones that are fine to round.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Ella agregó al prompt estos dos ejemplos. Las dos líneas marcadas redondean un número, y solo una es un problema: `Math.floor` redondea siempre hacia abajo.',
            en: 'She added these two examples to the prompt. Both marked lines round a number, and only one is a problem: `Math.floor` always rounds down.',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'Un código aceptable y un hallazgo completo',
            en: 'A piece of acceptable code and a complete finding',
          },
          code: {
            es: `<example>
<code>// route.ts:41
km = Math.round(distance)</code>
<why>El número solo sale en la hoja
del chofer. Unos metros de más o de
menos no cambian nada.</why>
<finding>ninguno</finding>
</example>
<example>
<code>// purchase.ts:88
bags = Math.floor(kg / 5)</code>
<why>Para 23 kilos de arroz compra
4 bolsas de 5. Faltan 3 kilos, y
alguien se queda sin almorzar.</why>
<finding>
Lugar: purchase.ts:88
Problema: redondea hacia abajo y
  compra menos arroz del necesario
Gravedad: alta
Arreglo: redondear hacia arriba,
  con Math.ceil
</finding>
</example>`,
            en: `<example>
<code>// route.ts:41
km = Math.round(distance)</code>
<why>Only the driver's sheet shows
this number. A few meters either
way change nothing.</why>
<finding>none</finding>
</example>
<example>
<code>// purchase.ts:88
bags = Math.floor(kg / 5)</code>
<why>For 23 kilos of rice it buys
4 bags of 5. That is 3 kilos short,
and somebody gets no lunch.</why>
<finding>
Location: purchase.ts:88
Issue: it rounds down and buys
  less rice than is needed
Severity: high
Suggested fix: round up, with
  Math.ceil
</finding>
</example>`,
          },
          highlight: [3, 11],
        },
        {
          kind: 'text',
          body: {
            es: 'El segundo ejemplo fija el formato de un [[finding|hallazgo]] (finding) que sirve para actuar (actionable). Tiene los cuatro datos que menciona la guía: lugar (location), problema (issue), gravedad (severity) y arreglo propuesto (suggested fix).[^ccar-f-guide]',
            en: 'The second example sets the format of an actionable [[finding|finding]] (hallazgo). It has the four details the guide mentions: location, issue, severity and suggested fix.[^ccar-f-guide]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Según la guía, un caso aceptable junto a un problema real reduce las falsas alarmas y deja que Claude generalice.[^ccar-f-guide] Las dos líneas se parecen y la decisión cambia, así que Claude aprende qué preguntarse: ¿qué pasa si el número no es exacto? Una regla como «no comente la línea 41 de `route.ts`» callaría esa línea y ninguna otra.',
            en: 'According to the guide, an acceptable case beside a real problem reduces false positives and still lets Claude generalize.[^ccar-f-guide] The two lines look alike and the decision changes, so Claude learns what to ask: what happens if the number isn’t exact? A rule such as “don’t comment on line 41 of `route.ts`” would silence that line and no other.',
          },
        },
        {
          kind: 'callout',
          tone: 'careful',
          title: {
            es: 'Claude también copia lo que usted no quiso mostrar',
            en: 'Claude also copies what you didn’t mean to show',
          },
          body: {
            es: 'Los modelos recientes de Claude se fijan mucho en los detalles de un ejemplo.[^eng-prompting-2026] Si todos los ejemplos comparten un rasgo por casualidad, como el mismo producto o la misma gravedad, Claude puede tomarlo por regla. Varíe todo lo que no deba volverse regla.[^api-prompting-best-practices]',
            en: 'Recent Claude models pay close attention to the details of an example.[^eng-prompting-2026] If all your examples happen to share a feature, such as the same product or the same severity, Claude may take it for a rule. Vary whatever shouldn’t become a rule.[^api-prompting-best-practices]',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-all-high-severity',
            type: 'single',
            objective: 'shape-review-findings',
            prompt: {
              es: 'Un equipo que programa parquímetros dio a Claude tres hallazgos de ejemplo, todos de gravedad alta. El formato quedó bien, pero ahora hasta una falta de ortografía en un comentario llega con gravedad alta. ¿Qué conviene cambiar primero?',
              en: 'A team that programs parking meters gave Claude three example findings, all of high severity. The format came out right, but now even a spelling mistake in a comment is reported as high severity. What should they change first?',
            },
            options: [
              {
                id: 'vary-severity',
                text: {
                  es: 'Usar ejemplos de gravedad alta, media y baja, con el motivo de cada una.',
                  en: 'Use examples of high, medium and low severity, with the reason for each.',
                },
                correct: true,
                why: {
                  es: 'Los tres ejemplos comparten la gravedad, y Claude la copió como parte del formato. Al variarla y dar el motivo, aprende a decidirla.',
                  en: 'The three examples share a severity, and Claude copied it as part of the format. Vary it and give the reason, and Claude learns to decide it.',
                },
              },
              {
                id: 'more-high',
                text: {
                  es: 'Agregar otros tres ejemplos de problemas que sí merecen gravedad alta.',
                  en: 'Add three more examples of problems that do deserve high severity.',
                },
                correct: false,
                why: {
                  es: 'Con seis ejemplos de gravedad alta, el patrón pesa todavía más. A Claude le falta ver un problema que no sea grave.',
                  en: 'With six high-severity examples, the pattern weighs even more. What Claude hasn’t seen is a problem that isn’t serious.',
                },
              },
              {
                id: 'reserve-high',
                text: {
                  es: 'Escribir que la gravedad alta se reserva para los problemas importantes.',
                  en: 'Write that high severity is reserved for the problems that matter.',
                },
                correct: false,
                why: {
                  es: '«Importantes» no dice dónde está el límite, y los tres ejemplos siguen mostrando lo contrario.',
                  en: '“That matter” doesn’t say where the line is, and the three examples still show the opposite.',
                },
              },
              {
                id: 'drop-severity',
                text: {
                  es: 'Quitar la gravedad del formato y dejar que una persona la ponga después.',
                  en: 'Take severity out of the format and let a person fill it in later.',
                },
                correct: false,
                why: {
                  es: 'El equipo pierde un dato que Claude puede dar. El fallo está en los ejemplos, y ahí se corrige.',
                  en: 'The team loses information Claude can give. The fault is in the examples, and that is where to fix it.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'documents-differ',
      title: {
        es: 'El dato está, pero en otra parte del documento',
        en: 'The data is there, in another part of the document',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'La nota de la sopa decía «3 ollas» en medio de una frase, y Claude devolvió `null`. La del cilantro decía «dos manojos», y Claude inventó un peso. En el laboratorio, el ejemplo en párrafo arregló la primera. El de las bolsas de pan arregló la segunda, porque conserva la medida que trae la nota.',
            en: 'The note about the soup said “3 pots” in the middle of a sentence, and Claude returned `null`. The one about the cilantro said “two bunches”, and Claude made up a weight. In the lab, the example in prose fixed the first. The one about the bags of bread fixed the second, because it keeps the measure in the note.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La guía del examen recomienda dar ejemplos cuando los documentos tienen formas distintas. Así Claude deja menos campos vacíos e inventa menos datos.[^ccar-f-guide] Ponga un ejemplo de cada forma, todos con el mismo formato de salida.',
            en: 'The exam guide recommends giving examples when documents come in different shapes. Claude then leaves fewer fields empty and makes up less data.[^ccar-f-guide] Give one example of each shape, all with the same output format.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'El mismo dato, escrito de dos maneras',
            en: 'The same data, written in two ways',
          },
          columns: [
            { es: 'Dato', en: 'Data' },
            { es: 'Un documento lo trae', en: 'One document has it' },
            { es: 'Otro lo trae', en: 'Another has it' },
          ],
          rows: [
            [
              { es: 'Fuentes', en: 'Sources' },
              {
                es: 'En una bibliografía al final (bibliography)',
                en: 'In a bibliography (bibliografía) at the end',
              },
              {
                es: 'En [[inline-citation|citas dentro del texto]] (inline citations)',
                en: 'In [[inline-citation|inline citations]] (citas dentro del texto)',
              },
            ],
            [
              { es: 'Cómo se hizo un estudio', en: 'How a study was done' },
              {
                es: 'En su sección de métodos (methodology section)',
                en: 'In its methodology section (sección de métodos)',
              },
              {
                es: 'Repartido entre los resultados (embedded details)',
                en: 'As details embedded in the results (detalles repartidos)',
              },
            ],
            [
              { es: 'Cantidad', en: 'Quantity' },
              { es: 'En una lista, «2 kilos»', en: 'In a list, “2 kilos”' },
              {
                es: 'En una [[informal-measurement|medida informal]] (informal measurement), «dos manojos»',
                en: 'In an [[informal-measurement|informal measurement]] (medida informal), “two bunches”',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Si el dato no está en el documento, ningún ejemplo puede traerlo. Para ese caso, el ejemplo muestra `null` y el motivo.',
            en: 'If the data isn’t in the document, no example can supply it. For that case, the example shows `null` and the reason.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Los ejemplos tampoco garantizan la forma de cada respuesta. Un esquema (schema) dice qué campos espera otro programa y de qué tipo es cada uno. Para que todas las respuestas lo cumplan, use una [[structured-output|salida estructurada]] (structured output).[^api-increase-consistency] En el examen, eso se consigue con una herramienta que lleva un esquema JSON,[^ccar-f-guide] el tema de la próxima lección.',
            en: 'Examples don’t guarantee the shape of every response either. A schema (esquema) says which fields another program expects and the type of each one. To make every response match it, use [[structured-output|structured output]] (salida estructurada).[^api-increase-consistency] On the exam, you get that with a tool that has a JSON schema,[^ccar-f-guide] the subject of the next lesson.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Del síntoma al cambio',
            en: 'From the symptom to the change',
          },
          columns: [
            { es: 'Lo que usted ve', en: 'What you see' },
            { es: 'Lo que conviene cambiar', en: 'What to change' },
          ],
          rows: [
            [
              {
                es: 'El formato varía, aunque las instrucciones son detalladas',
                en: 'The format varies, although the instructions are detailed',
              },
              {
                es: 'Agregar ejemplos con la salida exacta',
                en: 'Add examples with the exact output',
              },
            ],
            [
              {
                es: 'Lo claro sale bien y lo dudoso cambia cada vez',
                en: 'Clear cases come out right and ambiguous ones keep changing',
              },
              {
                es: 'Dar de 2 a 4 ejemplos de casos dudosos, con el porqué',
                en: 'Give 2 to 4 examples of ambiguous cases, with the reason',
              },
            ],
            [
              {
                es: 'Solo acierta con frases parecidas a las del ejemplo',
                en: 'It is only right with phrases like those in the example',
              },
              {
                es: 'Decir el motivo y variar los ejemplos',
                en: 'State the reason and vary the examples',
              },
            ],
            [
              {
                es: 'Señala como problema un código aceptable',
                en: 'It flags acceptable code as a problem',
              },
              {
                es: 'Mostrar un caso aceptable junto a uno grave',
                en: 'Show an acceptable case beside a serious one',
              },
            ],
            [
              {
                es: 'Un campo llega en `null` y el dato sí está',
                en: 'A field comes back as `null` and the data is there',
              },
              {
                es: 'Agregar un ejemplo de documento con esa forma',
                en: 'Add an example of a document in that shape',
              },
            ],
            [
              {
                es: 'Aparece un dato que el documento no trae',
                en: 'Data appears that the document doesn’t have',
              },
              {
                es: 'Mostrar un ejemplo que conserva la medida o deja `null`',
                en: 'Show an example that keeps the measure or leaves `null`',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Hernán se quedó con tres ejemplos: los dos casos dudosos y la nota en párrafo. Antes de usarlos los probó con 40 notas viejas que no estaban en el prompt, y revisó a mano cada resultado. El lunes, una finca escribió «Somos 12 y, si arreglan el camión, 5 más». La cocina preparó 17 almuerzos.',
            en: 'Hernán kept three examples: the two ambiguous cases and the note in prose. Before using them, he tried them on 40 old notes that weren’t in the prompt, and checked every result by hand. On Monday, a farm wrote “There are 12 of us and, if they fix the truck, 5 more”. The kitchen made 17 lunches.',
          },
        },
      ],
    },
  ],
  takeaways: [
    {
      es: 'Si las instrucciones son detalladas y el resultado sigue cambiando, agregue unos pocos ejemplos (few-shot).',
      en: 'If the instructions are detailed and the result still changes, add a few examples (few-shot).',
    },
    {
      es: 'Use de 2 a 4 ejemplos de casos dudosos, distintos entre sí. Los casos claros solo enseñan el formato.',
      en: 'Use 2 to 4 examples of ambiguous cases, different from one another. Clear cases teach only the format.',
    },
    {
      es: 'Diga en cada ejemplo por qué eligió esa respuesta y no la otra posible. El motivo es lo que sirve para un caso nuevo.',
      en: 'In each example, say why you chose that answer over the other plausible one. The reason is what carries over to a new case.',
    },
    {
      es: 'Un caso aceptable junto a un problema real reduce las falsas alarmas. Un hallazgo con lugar, problema, gravedad y arreglo fija el formato.',
      en: 'An acceptable case beside a real problem cuts false positives. A finding with location, issue, severity and suggested fix sets the format.',
    },
    {
      es: 'Si un campo llega vacío y el dato está en el documento, agregue un ejemplo con esa forma de documento. Exigir que nunca quede vacío empuja a inventar.',
      en: 'If a field comes back empty and the data is in the document, add an example of a document in that shape. Demanding that it never be empty pushes the model to make things up.',
    },
    {
      es: 'Un ejemplo guía y no obliga. Si el JSON tiene que cumplir siempre un esquema, use una salida estructurada. Si un paso tiene que ocurrir siempre, asegúrelo con código.',
      en: 'An example guides and doesn’t force. If the JSON always has to match a schema, use structured output. If a step always has to happen, enforce it in code.',
    },
  ],
  terms: [
    {
      id: 'few-shot',
      term: {
        es: 'unos pocos ejemplos (few-shot)',
        en: 'few-shot prompting',
      },
      definition: {
        es: 'Poner en el prompt unos pocos casos resueltos, con su entrada y su salida, para que el modelo siga el mismo criterio. También se llama multishot prompting.',
        en: 'Putting a few solved cases in the prompt, with their input and output, so the model follows the same judgment. Also called multishot prompting.',
      },
    },
    {
      id: 'ambiguous-case',
      term: { es: 'caso dudoso', en: 'ambiguous case' },
      definition: {
        es: 'Caso con dos o más respuestas razonables, que dos personas podrían resolver de manera distinta.',
        en: 'A case with two or more reasonable answers, which two people might settle differently.',
      },
    },
    {
      id: 'generalize',
      term: { es: 'generalizar', en: 'generalize' },
      definition: {
        es: 'Aplicar a un caso nuevo el criterio aprendido en otros, aunque no se parezcan.',
        en: 'To apply the judgment learned from some cases to a new one, even if they don’t look alike.',
      },
    },
    {
      id: 'false-positive',
      term: { es: 'falsa alarma', en: 'false positive' },
      definition: {
        es: 'Aviso sobre algo que no es un problema.',
        en: 'A warning about something that isn’t a problem.',
      },
    },
    {
      id: 'finding',
      term: { es: 'hallazgo', en: 'finding' },
      definition: {
        es: 'Cada problema que reporta una revisión. Para poder actuar, dice dónde está, qué ocurre, qué tan grave es y cómo arreglarlo.',
        en: 'Each problem that a review reports. To be useful, it says where it is, what is wrong, how serious it is and how to fix it.',
      },
    },
    {
      id: 'inline-citation',
      term: { es: 'cita dentro del texto', en: 'inline citation' },
      definition: {
        es: 'Fuente nombrada en la misma frase que la usa, en lugar de en una lista al final (bibliografía).',
        en: 'A source named in the same sentence that uses it, instead of in a list at the end (a bibliography).',
      },
    },
    {
      id: 'informal-measurement',
      term: { es: 'medida informal', en: 'informal measurement' },
      definition: {
        es: 'Cantidad dicha sin una unidad exacta, como un manojo, una olla o «unos 30».',
        en: 'An amount given without an exact unit, such as a bunch, a pot or “about 30”.',
      },
    },
    {
      id: 'structured-output',
      term: { es: 'salida estructurada', en: 'structured output' },
      definition: {
        es: 'Respuesta con una forma fija que otro programa puede leer. Se consigue con una herramienta que lleva un esquema JSON. La API de Claude tiene además una función que se llama structured outputs.',
        en: 'A response in a fixed shape that another program can read. You get it with a tool that has a JSON schema. The Claude API also has a feature called structured outputs.',
      },
    },
  ],
  practice: [
    {
      id: 'practice-gym-summaries',
      type: 'single',
      objective: 'know-when-examples-help',
      prompt: {
        es: 'Una cadena de gimnasios resume con Claude los comentarios de sus socios. Las instrucciones dedican una página al formato. Aun así, unos resúmenes llegan en lista, otros en párrafos y otros sin el nombre de la sede. ¿Qué conviene cambiar primero?',
        en: 'A chain of gyms uses Claude to summarize its members’ comments. The instructions spend a page on the format. Even so, some summaries come as lists, others as paragraphs and others without the name of the branch. What should it change first?',
      },
      hint: {
        es: 'Claude ya recibió la descripción del formato. Piense en qué no ha visto todavía.',
        en: 'Claude already has a description of the format. Think about what it hasn’t seen yet.',
      },
      options: [
        {
          id: 'solved-summaries',
          text: {
            es: 'Incluir dos o tres comentarios con su resumen ya escrito en ese formato.',
            en: 'Include two or three comments with their summary already written in that format.',
          },
          correct: true,
          why: {
            es: 'La descripción ya es detallada y no bastó, así que falta mostrar el resultado. Para un formato que varía, la guía pone los ejemplos por delante de más instrucciones.[^ccar-f-guide]',
            en: 'The description is already detailed and wasn’t enough, so what is missing is to show the result. For a format that varies, the guide puts examples ahead of more instructions.[^ccar-f-guide]',
          },
        },
        {
          id: 'longer-description',
          text: {
            es: 'Ampliar la página del formato con más detalle sobre cada parte del resumen.',
            en: 'Extend the page on the format with more detail about each part of the summary.',
          },
          correct: false,
          why: {
            es: 'La página ya describe el formato, y con más texto lo seguiría describiendo sin mostrarlo. Un resumen terminado lo muestra completo de una vez.',
            en: 'The page already describes the format, and with more text it would go on describing it without showing it. A finished summary shows all of it at once.',
          },
        },
        {
          id: 'three-attempts',
          text: {
            es: 'Pedir cada resumen tres veces y quedarse con el que llegue más completo.',
            en: 'Ask for each summary three times and keep the one that comes back most complete.',
          },
          correct: false,
          why: {
            es: 'El prompt sigue sin mostrar el formato, así que los tres intentos pueden salir distintos. Además, se pagan tres solicitudes y alguien tiene que escoger.',
            en: 'The prompt still doesn’t show the format, so all three attempts may differ. You also pay for three requests, and somebody has to choose.',
          },
        },
        {
          id: 'mandatory-format',
          text: {
            es: 'Repetir al final del prompt que el formato es obligatorio en todos los resúmenes.',
            en: 'Repeat at the end of the prompt that the format is mandatory in every summary.',
          },
          correct: false,
          why: {
            es: 'Claude ya intenta seguir el formato, pero lo entiende de varias maneras. Una orden más firme no le dice cuál quiere usted.',
            en: 'Claude already tries to follow the format, but it reads it in several ways. A firmer order doesn’t say which one you want.',
          },
        },
      ],
    },
    {
      id: 'practice-elevator-calls',
      type: 'single',
      objective: 'write-doubtful-examples',
      prompt: {
        es: 'Una empresa que repara ascensores clasifica avisos en «urgente» o «puede esperar». Claude acierta con «hay una persona atrapada» y con «¿a qué hora abren?», pero cambia de respuesta con «hace un ruido raro en el piso 3». Hay lugar para tres ejemplos. ¿Cuáles conviene poner?',
        en: 'A company that repairs elevators sorts calls into “urgent” or “can wait”. Claude is right about “someone is trapped” and “what time do you open?”, but changes its answer for “it makes a strange noise on the 3rd floor”. There is room for three examples. Which ones should the company use?',
      },
      hint: {
        es: 'Busque en qué avisos la respuesta cambia de una vez a otra.',
        en: 'Look for the calls where the answer changes from one time to the next.',
      },
      options: [
        {
          id: 'noise-like-with-reason',
          text: {
            es: 'Tres avisos dudosos, como el del ruido, con la clase elegida y su motivo.',
            en: 'Three ambiguous calls, like the one about the noise, with the class chosen and its reason.',
          },
          correct: true,
          why: {
            es: 'Ahí es donde Claude duda, y un ejemplo corrige lo que muestra. El motivo le sirve después para otro ruido, una luz que parpadea o una puerta lenta.',
            en: 'That is where Claude hesitates, and an example fixes what it shows. The reason then serves for another noise, a flickering light or a slow door.',
          },
        },
        {
          id: 'trapped-people',
          text: {
            es: 'Tres avisos de personas atrapadas, con la clase «urgente» y el motivo de la prisa.',
            en: 'Three calls about trapped people, with the class “urgent” and the reason for the rush.',
          },
          correct: false,
          why: {
            es: 'Esos avisos ya salen bien. Son los más graves, pero repetirlos no le dice a Claude qué hacer con un ruido.',
            en: 'Those calls already come out right. They are the most serious, but repeating them doesn’t tell Claude what to do about a noise.',
          },
        },
        {
          id: 'random-month',
          text: {
            es: 'Tres avisos tomados al azar del último mes, para que reflejen el trabajo diario.',
            en: 'Three calls picked at random from last month, so that they reflect the daily work.',
          },
          correct: false,
          why: {
            es: 'El azar traerá sobre todo avisos claros, que son los más comunes. Con lugar solo para tres, cada ejemplo tiene que resolver una duda.',
            en: 'Chance will mostly bring clear calls, which are the most common. With room for only three, each example has to settle a question.',
          },
        },
        {
          id: 'both-classes',
          text: {
            es: 'Tres avisos dudosos, como el del ruido, con las dos clases posibles en cada uno.',
            en: 'Three ambiguous calls, like the one about the noise, with both of the possible classes on each.',
          },
          correct: false,
          why: {
            es: 'Un ejemplo con dos respuestas enseña a no decidir. Los casos están bien elegidos, pero falta la decisión y su motivo.',
            en: 'An example with two answers teaches not to decide. The cases are well chosen, but the decision and its reason are missing.',
          },
        },
      ],
    },
    {
      id: 'practice-vague-review-comments',
      type: 'single',
      objective: 'shape-review-findings',
      prompt: {
        es: 'Claude revisa el código de una aplicación de alquiler de herramientas y escribe comentarios como «el manejo de fechas podría fallar». Los programadores no saben en qué archivo está el problema, si urge ni qué hacer. ¿Qué corrige mejor esos comentarios?',
        en: 'Claude reviews the code of a tool rental app and writes comments such as “the date handling might fail”. The programmers can’t tell which file the problem is in, whether it is urgent or what to do. What fixes those comments best?',
      },
      hint: {
        es: 'Haga la lista de los datos que faltan para poder actuar.',
        en: 'List the details that are missing before someone can act.',
      },
      options: [
        {
          id: 'full-finding',
          text: {
            es: 'Un hallazgo de ejemplo con lugar, problema, gravedad y arreglo propuesto.',
            en: 'An example finding with its location, issue, severity and suggested fix.',
          },
          correct: true,
          why: {
            es: 'El ejemplo muestra los datos que faltan, en su orden y con el detalle esperado. Son los cuatro que nombra la guía para un hallazgo.[^ccar-f-guide]',
            en: 'The example shows the missing pieces, in order and with the detail you expect. They are the four the guide names for a finding.[^ccar-f-guide]',
          },
        },
        {
          id: 'be-concrete',
          text: {
            es: 'La instrucción de que cada comentario sea claro, concreto y útil para el equipo.',
            en: 'An instruction that each comment be clear, concrete and useful to the team.',
          },
          correct: false,
          why: {
            es: '«Concreto» no dice qué datos incluir. Claude puede creer que «el manejo de fechas podría fallar» ya lo es.',
            en: '“Concrete” doesn’t say what to include. Claude may well consider “the date handling might fail” concrete enough.',
          },
        },
        {
          id: 'good-code',
          text: {
            es: 'Un ejemplo de código bien escrito, para comparar con él cada cambio que llegue.',
            en: 'An example of well-written code, to compare with each change that comes in.',
          },
          correct: false,
          why: {
            es: 'Enseña cómo es un buen código, y lo que sale mal es el comentario. El ejemplo tiene que mostrar la salida que se quiere corregir.',
            en: 'It teaches what good code looks like, and what comes out wrong is the comment. The example has to show the output you want to fix.',
          },
        },
        {
          id: 'only-sure',
          text: {
            es: 'La instrucción de comentar solo los problemas de los que Claude esté seguro.',
            en: 'An instruction to comment only on the problems that Claude is sure about.',
          },
          correct: false,
          why: {
            es: 'Habría menos comentarios, igual de vagos. Esa orden tampoco dice qué es estar seguro ni qué datos lleva un hallazgo.',
            en: 'There would be fewer comments, just as vague. That order doesn’t say what being sure means, or what goes in a finding.',
          },
        },
      ],
    },
    {
      id: 'practice-deposit-in-clause',
      type: 'single',
      objective: 'cover-varied-documents',
      prompt: {
        es: 'Una inmobiliaria extrae el depósito de sus contratos de alquiler. Si el contrato trae una tabla de pagos, el dato sale bien. Si el depósito está en medio de una cláusula, el campo llega en `null`. ¿Qué conviene probar primero?',
        en: 'A real estate agency extracts the deposit from its rental contracts. If the contract has a payment table, the data comes out right. If the deposit is in the middle of a clause, the field comes back as `null`. What should it try first?',
      },
      hint: {
        es: 'Los dos contratos traen el dato. Compare dónde.',
        en: 'Both contracts have the data. Compare where.',
      },
      options: [
        {
          id: 'clause-example',
          text: {
            es: 'Agregar un contrato de ejemplo con el depósito en una cláusula y su salida.',
            en: 'Add an example contract with the deposit in a clause, and its output.',
          },
          correct: true,
          why: {
            es: 'El dato está en el documento y Claude no lo busca ahí. Un ejemplo con esa forma le muestra dónde más puede aparecer y qué devolver.',
            en: 'The data is in the document and Claude isn’t looking there. An example in that shape shows where else it can appear and what to return.',
          },
        },
        {
          id: 'forbid-null',
          text: {
            es: 'Indicar que el depósito es obligatorio y que el campo no admite `null`.',
            en: 'State that the deposit is required and that the field can’t be `null`.',
          },
          correct: false,
          why: {
            es: 'La exigencia no dice dónde buscar. Con un contrato que de verdad no tenga depósito, Claude tendría que inventarlo.',
            en: 'The demand doesn’t say where to look. For a contract that really has no deposit, Claude would have to make one up.',
          },
        },
        {
          id: 'repeat-until-full',
          text: {
            es: 'Repetir la extracción con el mismo prompt hasta que el campo llegue lleno.',
            en: 'Repeat the extraction with the same prompt until the field comes back filled.',
          },
          correct: false,
          why: {
            es: 'Nada cambia de un intento a otro, y cada uno se paga. Reintentar ayuda cuando se agrega información sobre el error.',
            en: 'Nothing changes from one attempt to the next, and you pay for each one. A retry helps when it adds information about the error.',
          },
        },
        {
          id: 'more-tables',
          text: {
            es: 'Agregar dos contratos de ejemplo con tabla de pagos, la forma más común.',
            en: 'Add two example contracts with a payment table, the most common shape.',
          },
          correct: false,
          why: {
            es: 'Los contratos con tabla ya salen bien. Más ejemplos iguales refuerzan la idea de que el depósito está en una tabla.',
            en: 'The contracts with a table already come out right. More of the same reinforces the idea that the deposit is in a table.',
          },
        },
      ],
    },
    {
      id: 'practice-car-rental-tool',
      type: 'single',
      objective: 'write-doubtful-examples',
      prompt: {
        es: 'El agente de una empresa de alquiler de autos tiene `find_booking`, que busca la reserva del cliente, y `list_free_cars`, que muestra los autos libres. Con los mensajes claros acierta. Con «para el viernes necesito uno más grande», unas veces empieza por una y otras veces por la otra. El equipo quiere que empiece por la reserva. ¿Qué ejemplo le enseña mejor a elegir?',
        en: 'A car rental company’s agent has `find_booking`, which looks up the customer’s booking, and `list_free_cars`, which shows the cars available. It gets clear messages right. Given “I need a bigger one for Friday”, it sometimes starts with one and sometimes with the other. The team wants it to start with the booking. Which example best teaches it how to choose?',
      },
      hint: {
        es: 'El agente tiene que poder aplicar lo aprendido a otro mensaje parecido.',
        en: 'The agent has to be able to apply what it learned to another, similar message.',
      },
      options: [
        {
          id: 'booking-with-reason',
          text: {
            es: 'Ese mensaje con `find_booking` y el motivo: «más grande» se compara con el auto reservado.',
            en: 'That message with `find_booking` and the reason: “bigger” compares with the car already booked.',
          },
          correct: true,
          why: {
            es: 'Muestra el caso dudoso, la herramienta elegida y por qué va antes que la otra. Con «¿hay uno más barato?», el mismo motivo lleva otra vez a la reserva.',
            en: 'It shows the ambiguous case, the tool chosen and why it goes before the other one. Given “is there a cheaper one?”, the same reason leads to the booking again.',
          },
        },
        {
          id: 'booking-no-reason',
          text: {
            es: 'Ese mensaje con `find_booking` y nada más, para no distraer al agente con más texto.',
            en: 'That message with `find_booking` and nothing else, so that extra text doesn’t distract the agent.',
          },
          correct: false,
          why: {
            es: 'Sin el motivo, el agente no sabe por qué `list_free_cars` no iba primero. Con «¿hay uno más barato?», puede volver a dudar.',
            en: 'Without the reason, the agent can’t tell why `list_free_cars` didn’t go first. Given “is there a cheaper one?”, it may hesitate again.',
          },
        },
        {
          id: 'team-preference',
          text: {
            es: 'Ese mensaje con `find_booking` y el motivo: el equipo quiere que empiece por la reserva.',
            en: 'That message with `find_booking` and the reason: the team wants it to start with the booking.',
          },
          correct: false,
          why: {
            es: 'Ese motivo no dice qué tiene el mensaje para empezar por la reserva. El agente podría buscar una hasta para quien pregunta por primera vez qué autos hay.',
            en: 'That reason doesn’t say what in the message points to the booking. The agent might look one up even for someone asking for the first time which cars there are.',
          },
        },
        {
          id: 'one-clear-each',
          text: {
            es: 'Dos mensajes claros, uno para cada herramienta, con el motivo por el que le toca esa.',
            en: 'Two clear messages, one for each tool, with the reason why that tool is the right one.',
          },
          correct: false,
          why: {
            es: 'Los mensajes claros ya salen bien. Al agente le falta ver qué hacer cuando las dos herramientas parecen buenas.',
            en: 'Clear messages already come out right. What the agent hasn’t seen is what to do when both tools look good.',
          },
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'quiz-lab-results-json',
      type: 'single',
      objective: 'know-when-examples-help',
      prompt: {
        es: 'Un laboratorio clínico recibe de Claude los resultados en JSON, con cuatro ejemplos en el prompt. De vez en cuando falta un campo o la llave de cierre, y el programa siguiente se detiene. El JSON tiene que cumplir un esquema en cada respuesta. ¿Qué cambio conviene hacer?',
        en: 'A clinical laboratory gets its results from Claude in JSON, with four examples in the prompt. Now and then a field or the closing brace is missing, and the next program stops. The JSON has to match a schema in every response. What should the laboratory change?',
      },
      options: [
        {
          id: 'schema-plus-examples',
          text: {
            es: 'Exigir el esquema con una salida estructurada y dejar los ejemplos para las dudas.',
            en: 'Require the schema with structured output and keep the examples for the ambiguous cases.',
          },
          correct: true,
          why: {
            es: 'Los ejemplos guían la respuesta sin asegurar su forma. Si el JSON tiene que cumplir siempre un esquema, la documentación de Anthropic pide una salida estructurada en lugar de más técnicas de prompt.[^api-increase-consistency]',
            en: 'Examples guide the response without guaranteeing its shape. If the JSON always has to match a schema, Anthropic’s documentation calls for structured output instead of more prompting techniques.[^api-increase-consistency]',
          },
        },
        {
          id: 'eight-examples',
          text: {
            es: 'Subir de cuatro a ocho ejemplos, cada uno con el JSON completo y todas sus llaves.',
            en: 'Go from four examples to eight, each one with the complete JSON and all its braces.',
          },
          correct: false,
          why: {
            es: 'Puede que falle menos, pero sigue sin haber garantía. El programa se detendrá con la primera respuesta incompleta.',
            en: 'It may fail less often, but there is still no guarantee. The program will stop at the first incomplete response.',
          },
        },
        {
          id: 'capital-letters',
          text: {
            es: 'Escribir en mayúsculas que la respuesta debe ser un JSON válido y sin campos faltantes.',
            en: 'Write in capital letters that the response must be valid JSON with no missing fields.',
          },
          correct: false,
          why: {
            es: 'Una orden más fuerte sigue siendo una petición. Los ejemplos ya muestran lo mismo, y aun así falla de vez en cuando.',
            en: 'A louder order is still a request. The examples already show the same thing, and it still fails now and then.',
          },
        },
        {
          id: 'describe-fields',
          text: {
            es: 'Describir cada campo con más detalle y repetir la descripción al final del prompt.',
            en: 'Describe each field in more detail and repeat the description at the end of the prompt.',
          },
          correct: false,
          why: {
            es: 'Una buena descripción no impide que una respuesta salga con una llave de menos. Sirve para que Claude sepa qué va en cada campo.',
            en: 'A good description doesn’t stop a response from coming out one brace short. It helps Claude know what goes in each field.',
          },
        },
      ],
    },
    {
      id: 'quiz-forty-five-rules',
      type: 'single',
      objective: 'know-when-examples-help',
      prompt: {
        es: 'Una empresa de mudanzas usa Claude para decidir qué objetos son frágiles. Cada semana alguien suma una regla al prompt. Ya hay 45, algunas se contradicen, y los objetos que ninguna regla nombra salen mal. ¿Qué conviene cambiar primero?',
        en: 'A moving company uses Claude to decide which objects are fragile. Every week somebody adds a rule to the prompt. There are now 45, some contradict each other, and the objects no rule names come out wrong. What should it change first?',
      },
      options: [
        {
          id: 'few-diverse',
          text: {
            es: 'Cambiar la lista por unos pocos ejemplos distintos entre sí, cada uno con su motivo.',
            en: 'Replace the list with a few examples that differ from one another, each with its reason.',
          },
          correct: true,
          why: {
            es: 'Una lista solo cubre lo que nombra, y los fallos están en lo que no nombra. Unos pocos ejemplos variados y con motivo dan un criterio para objetos nuevos.[^eng-context-engineering][^ccar-f-guide]',
            en: 'A list covers only what it names, and the failures are in what it doesn’t. A few varied examples with reasons give a criterion for new objects.[^eng-context-engineering][^ccar-f-guide]',
          },
        },
        {
          id: 'sort-rules',
          text: {
            es: 'Ordenar las 45 reglas por tipo de objeto y sumar cada semana las que vayan faltando.',
            en: 'Sort the 45 rules by type of object and add the missing ones week after week.',
          },
          correct: false,
          why: {
            es: 'La lista queda más limpia y sigue llegando tarde: cada objeto nuevo falla hasta que alguien escribe su regla.',
            en: 'The list gets tidier and still arrives late: each new object fails until somebody writes its rule.',
          },
        },
        {
          id: 'one-example-per-rule',
          text: {
            es: 'Convertir cada regla en un ejemplo con su motivo, hasta cubrir las 45 con ejemplos.',
            en: 'Turn each rule into an example with its reason, until examples cover all 45 of them.',
          },
          correct: false,
          why: {
            es: 'Es la misma lista con otra forma, más larga y con las mismas contradicciones. Hacen falta pocos ejemplos, escogidos porque enseñan algo distinto.',
            en: 'It is the same list in another form, longer and with the same contradictions. It takes few examples, chosen because each teaches something different.',
          },
        },
        {
          id: 'treat-as-fragile',
          text: {
            es: 'Pedir a Claude que sea prudente y trate como frágil todo objeto que no conozca.',
            en: 'Ask Claude to be cautious and treat as fragile every object it doesn’t know.',
          },
          correct: false,
          why: {
            es: 'Los errores cambian de lado: ahora una pesa de gimnasio viaja envuelta en espuma. Claude sigue sin saber qué hace frágil a un objeto.',
            en: 'The errors switch sides: now a gym weight travels wrapped in foam. Claude still doesn’t know what makes an object fragile.',
          },
        },
      ],
    },
    {
      id: 'quiz-washing-machine-warranty',
      type: 'single',
      objective: 'write-doubtful-examples',
      prompt: {
        es: 'Un taller de lavadoras separa los mensajes en «garantía» y «reparación pagada». Su prompt tiene como ejemplos tres mensajes dudosos, cada uno con su clase. Claude acierta con mensajes casi iguales y falla con situaciones nuevas, como una pieza que cambió el propio cliente. ¿Qué les falta a los ejemplos?',
        en: 'A washing machine workshop sorts messages into “warranty” and “paid repair”. Its prompt has three ambiguous messages as examples, each with its class. Claude is right about messages almost identical to those and wrong about new situations, such as a part the customer replaced. What are the examples missing?',
      },
      options: [
        {
          id: 'missing-reason',
          text: {
            es: 'El motivo por el que cada mensaje va en una clase y no en la otra.',
            en: 'The reason why each message goes in one class and not in the other.',
          },
          correct: true,
          why: {
            es: 'Sin el motivo, Claude compara palabras. Con «la garantía cubre defectos de fábrica», puede juzgar también la pieza que cambió el cliente.',
            en: 'Without the reason, Claude compares words. With “the warranty covers factory defects”, it can also judge the part the customer replaced.',
          },
        },
        {
          id: 'part-names',
          text: {
            es: 'Los nombres de las piezas más comunes, para reconocerlas en otros mensajes.',
            en: 'The names of the most common parts, to recognize them in other messages.',
          },
          correct: false,
          why: {
            es: 'La misma pieza puede entrar en la garantía o no, según qué la dañó. Reconocerla no decide la clase.',
            en: 'The same part may be covered or not, depending on what damaged it. Recognizing it doesn’t decide the class.',
          },
        },
        {
          id: 'rephrased-copies',
          text: {
            es: 'Otra copia de cada mensaje, escrita con palabras distintas y la misma clase.',
            en: 'Another copy of each message, written in different words and with the same class.',
          },
          correct: false,
          why: {
            es: 'Enseña más maneras de decir las mismas tres situaciones. La pieza cambiada por el cliente es otra situación, no otra redacción.',
            en: 'It teaches more ways of saying the same three situations. The part replaced by the customer is another situation, not another wording.',
          },
        },
        {
          id: 'follow-closely',
          text: {
            es: 'Una instrucción que pida a Claude seguir los ejemplos al pie de la letra.',
            en: 'An instruction that asks Claude to follow the examples to the letter.',
          },
          correct: false,
          why: {
            es: 'Claude ya los sigue demasiado de cerca: solo acierta cuando el mensaje es casi igual. Necesita el criterio que hay detrás.',
            en: 'Claude already follows them too closely: it is right only when the message is almost the same. It needs the judgment behind them.',
          },
        },
      ],
    },
    {
      id: 'quiz-untested-branch',
      type: 'single',
      objective: 'write-doubtful-examples',
      prompt: {
        es: 'Claude propone pruebas para un programa que reserva canchas. La función `cancelBooking` tiene una prueba que cancela a tiempo, y Claude la da por cubierta. Nadie prueba la rama que cobra una multa por cancelar tarde. ¿Qué ejemplo corrige mejor ese criterio?',
        en: 'Claude suggests tests for a program that books sports courts. The function `cancelBooking` has a test that cancels on time, and Claude considers it covered. Nobody tests the branch that charges a fee for canceling late. Which example best corrects that judgment?',
      },
      options: [
        {
          id: 'half-tested',
          text: {
            es: 'Otra función con una sola rama probada, la prueba que falta y por qué hace falta.',
            en: 'Another function with only one branch tested, the missing test and why it is needed.',
          },
          correct: true,
          why: {
            es: 'Muestra justo lo que Claude pasa por alto: hay una prueba y aun así falta otra. El motivo, que cada rama hace algo distinto, sirve para cualquier función.',
            en: 'It shows the exact point Claude misses: there is a test, and another is still missing. The reason, that each branch does something different, works for any function.',
          },
        },
        {
          id: 'no-tests',
          text: {
            es: 'Otra función sin ninguna prueba, con la lista completa de las que necesita.',
            en: 'Another function with no tests at all, with the full list of those it needs.',
          },
          correct: false,
          why: {
            es: 'Ahí no hay duda: si no hay pruebas, faltan todas. Claude se equivoca cuando ya existe una.',
            en: 'Nothing is ambiguous there: with no tests, they are all missing. Claude goes wrong when one already exists.',
          },
        },
        {
          id: 'fully-tested',
          text: {
            es: 'Otra función con todas sus ramas probadas y la respuesta «no falta ninguna».',
            en: 'Another function with all its branches tested and the answer “none missing”.',
          },
          correct: false,
          why: {
            es: 'No le enseña a ver una rama olvidada, que es lo que falla. Serviría junto a otro ejemplo, para que no proponga pruebas de más.',
            en: 'It doesn’t teach Claude to see a forgotten branch, which is what goes wrong. It would help beside another example, so that Claude doesn’t suggest needless tests.',
          },
        },
        {
          id: 'better-test',
          text: {
            es: 'La misma prueba de `cancelBooking`, mejor escrita y con un nombre más claro.',
            en: 'The same test for `cancelBooking`, better written and with a clearer name.',
          },
          correct: false,
          why: {
            es: 'La prueba mejorada sigue cancelando a tiempo, y la multa se queda sin probar. El ejemplo solo enseña estilo.',
            en: 'The improved test still cancels on time, and the fee remains untested. The example teaches only style.',
          },
        },
      ],
    },
    {
      id: 'quiz-ten-luggage-examples',
      type: 'single',
      objective: 'write-doubtful-examples',
      prompt: {
        es: 'Una aerolínea reparte quejas entre tres equipos. Claude dudaba con el equipaje que llega tarde, así que el prompt tiene diez ejemplos de equipaje. Ahora acierta con eso, pero cambia de respuesta en las quejas que mezclan un retraso con un cobro. Cada solicitud lleva todos los ejemplos y ya cuesta más de lo previsto. ¿Qué conviene hacer con los ejemplos?',
        en: 'An airline shares out complaints among three teams. Claude used to hesitate over late luggage, so the prompt has ten luggage examples. Now it gets those right, but it changes its answer for complaints that mix a delay with a charge. Every request carries all the examples and already costs more than planned. What should the airline do with the examples?',
      },
      options: [
        {
          id: 'spread-examples',
          text: {
            es: 'Dejar uno o dos de equipaje y sumar uno o dos de quejas mezcladas, con su motivo.',
            en: 'Keep one or two on luggage and add one or two mixed complaints, with their reason.',
          },
          correct: true,
          why: {
            es: 'Diez ejemplos de una misma duda dejan las demás sin mostrar. Con pocos y variados, cada uno resuelve una duda distinta.',
            en: 'Ten examples of one kind of case leave the others unseen. With a few varied ones, each settles a different question.',
          },
        },
        {
          id: 'ten-more',
          text: {
            es: 'Sumar diez ejemplos de quejas mezcladas, cada uno con el motivo del equipo elegido.',
            en: 'Add ten examples of mixed complaints, each one with the reason for the team it goes to.',
          },
          correct: false,
          why: {
            es: 'Uno o dos bien escogidos enseñan el mismo criterio. Veinte ejemplos alargan cada solicitud, y la próxima duda pediría otros diez.',
            en: 'One or two well-chosen ones teach the same judgment. Twenty examples lengthen every request, and the next hard case would call for ten more.',
          },
        },
        {
          id: 'rule-instead',
          text: {
            es: 'Quitar todos los ejemplos y describir con una regla las quejas mezcladas.',
            en: 'Remove all the examples and describe the mixed complaints with a rule.',
          },
          correct: false,
          why: {
            es: 'Los ejemplos resolvieron el equipaje, y sin ninguno esa duda puede volver. Lo que falla es que todos tratan de lo mismo.',
            en: 'The examples solved the luggage problem, and without them that problem may return. The trouble is that they are all about the same thing.',
          },
        },
        {
          id: 'apply-luggage',
          text: {
            es: 'Dejar los diez de equipaje y pedir a Claude que los aplique a las demás quejas.',
            en: 'Keep the ten on luggage and ask Claude to apply them to the other complaints.',
          },
          correct: false,
          why: {
            es: 'Una maleta tarde no dice qué equipo atiende un retraso con un cobro. El criterio que falta no está en esos ejemplos.',
            en: 'A late suitcase doesn’t say which team handles a delay with a charge. The missing judgment isn’t in those examples.',
          },
        },
      ],
    },
    {
      id: 'quiz-hard-coded-numbers',
      type: 'single',
      objective: 'shape-review-findings',
      prompt: {
        es: 'Claude revisa el programa de unas lavanderías y señala todo número escrito a mano en el código: los 60 minutos de una hora, que no cambian, y el precio del lavado, que cambia cada mes. El equipo quiere seguir viendo los del segundo tipo, también en archivos nuevos. Hay lugar para dos ejemplos, cada uno con su motivo. ¿Cuáles conviene poner?',
        en: 'Claude reviews a laundromat chain’s program and flags every number typed into the code: the 60 minutes in an hour, which don’t change, and the price of a wash, which changes every month. The team wants to keep seeing the second kind, in new files too. There is room for two examples, each with its reason. Which ones should it use?',
      },
      options: [
        {
          id: 'one-of-each',
          text: {
            es: 'Los 60 minutos, que se aceptan, y el precio del lavado, que se reporta.',
            en: 'The 60 minutes, which are accepted, and the price of a wash, which is reported.',
          },
          correct: true,
          why: {
            es: 'La pareja muestra dónde está el límite: si el número puede cambiar. Con ese criterio bajan las falsas alarmas y Claude juzga también archivos nuevos.[^ccar-f-guide]',
            en: 'The pair shows where the line is: whether the number can change. With that criterion false positives go down, and Claude can judge new files too.[^ccar-f-guide]',
          },
        },
        {
          id: 'two-accepted',
          text: {
            es: 'Los 60 minutos de una hora y las 24 horas de un día, que se aceptan.',
            en: 'The 60 minutes in an hour and the 24 hours in a day, which are accepted.',
          },
          correct: false,
          why: {
            es: 'Sin un número que se reporte, Claude puede creer que todos se aceptan y callar también los precios. Falta mostrar el otro lado del límite.',
            en: 'With no number that is reported, Claude may conclude that all of them are accepted and stop flagging prices too. The other side of the line is missing.',
          },
        },
        {
          id: 'two-reported',
          text: {
            es: 'El precio del lavado y el precio del secado, dos números que se reportan.',
            en: 'The price of a wash and the price of drying, two numbers that are reported.',
          },
          correct: false,
          why: {
            es: 'Los precios ya los señala bien. Sin un caso aceptable, los 60 minutos siguen pareciendo un error.',
            en: 'Claude already flags prices correctly. Without an acceptable case, the 60 minutes still look like a mistake.',
          },
        },
        {
          id: 'another-problem',
          text: {
            es: 'Los 60 minutos, que se aceptan, y una función sin pruebas, que se reporta.',
            en: 'The 60 minutes, which are accepted, and a function with no tests, which is reported.',
          },
          correct: false,
          why: {
            es: 'Una función sin pruebas es otra clase de problema y no muestra en qué se diferencia el 60 de un precio. El límite se ve cuando los dos casos se parecen.',
            en: 'A function with no tests is another kind of problem, and it doesn’t show how the 60 differs from a price. The line shows when the two cases look alike.',
          },
        },
      ],
    },
    {
      id: 'quiz-archaeology-sources',
      type: 'single',
      objective: 'cover-varied-documents',
      prompt: {
        es: 'Una revista de arqueología extrae las fuentes de cada artículo. Si el artículo termina con una bibliografía, la lista sale completa. Si nombra las fuentes dentro de las frases, la lista sale vacía. Los dos ejemplos del prompt son artículos con bibliografía. ¿Qué explica mejor el fallo?',
        en: 'An archaeology journal extracts the sources of each article. If the article ends with a bibliography, the list is complete. If it names the sources inside its sentences, the list is empty. Both examples in the prompt are articles with a bibliography. What best explains the failure?',
      },
      options: [
        {
          id: 'one-shape-shown',
          text: {
            es: 'Los ejemplos muestran una sola forma de citar, y Claude busca las fuentes ahí.',
            en: 'The examples show only one way of citing, and Claude looks for the sources there.',
          },
          correct: true,
          why: {
            es: 'Los ejemplos enseñaron también dónde mirar. Un artículo con citas dentro del texto (inline citations), con la misma salida, le muestra el otro lugar.',
            en: 'The examples also taught it where to look. An article with inline citations, with the same output, shows it the other place.',
          },
        },
        {
          id: 'not-enough-data',
          text: {
            es: 'Los artículos sin bibliografía no traen datos suficientes para sacar una fuente.',
            en: 'The articles without a bibliography don’t have enough data to pull out a source.',
          },
          correct: false,
          why: {
            es: 'Las fuentes están nombradas en las frases, así que el dato existe. Dejar la lista vacía sería correcto si el artículo no citara a nadie.',
            en: 'The sources are named in the sentences, so the data exists. An empty list would be right if the article cited nobody.',
          },
        },
        {
          id: 'too-few',
          text: {
            es: 'Dos ejemplos son pocos, y con cuatro bibliografías Claude entendería mejor la tarea.',
            en: 'Two examples are too few, and with four bibliographies Claude would understand the task better.',
          },
          correct: false,
          why: {
            es: 'Con bibliografía ya acierta. Dos ejemplos alcanzan si uno de ellos tiene la forma que falla.',
            en: 'With a bibliography it is already right. Two examples are enough if one of them has the shape that fails.',
          },
        },
        {
          id: 'not-required',
          text: {
            es: 'El prompt no dice que la lista de fuentes es obligatoria y no puede ir vacía.',
            en: 'The prompt doesn’t say that the list of sources is required and can’t be empty.',
          },
          correct: false,
          why: {
            es: 'Esa exigencia no enseña dónde buscar. Con un artículo sin fuentes, empujaría a Claude a inventar una.',
            en: 'That demand doesn’t teach it where to look. For an article with no sources, it would push Claude to make one up.',
          },
        },
      ],
    },
    {
      id: 'quiz-recycling-sacks',
      type: 'single',
      objective: 'cover-varied-documents',
      prompt: {
        es: 'Un centro de reciclaje registra cantidad, unidad y kilos a partir de mensajes como «una camioneta de cartón» o «dos sacos de latas». Claude llena los kilos con cifras que ningún mensaje trae. El centro puede pesar después lo que falte. ¿Qué ejemplo corrige mejor la extracción?',
        en: 'A recycling center records quantity, unit and kilos from messages such as “a truckload of cardboard” or “two sacks of cans”. Claude fills in the kilos with figures no message contains. The center can weigh later whatever is missing. Which example best fixes the extraction?',
      },
      options: [
        {
          id: 'keep-sacks',
          text: {
            es: '«Dos sacos de latas»: 2, saco, kilos `null`, porque el mensaje no da el peso.',
            en: '“Two sacks of cans”: 2, sack, kilos `null`, because the message gives no weight.',
          },
          correct: true,
          why: {
            es: 'Conserva lo que el mensaje dice y deja vacío lo que no dice. El motivo sirve igual para la camioneta, y el centro sabe qué le falta pesar.',
            en: 'It keeps what the message says and leaves empty what it doesn’t. The reason works for the truckload too, and the center knows what is left to weigh.',
          },
        },
        {
          id: 'average-sack',
          text: {
            es: '«Dos sacos de latas»: 2, saco, 24 kilos, porque un saco suele pesar unos 12.',
            en: '“Two sacks of cans”: 2, sack, 24 kilos, because a sack usually weighs about 12.',
          },
          correct: false,
          why: {
            es: 'Enseña a calcular un peso que nadie midió, que es el fallo que se quiere quitar. En el registro, esos 24 kilos parecen un dato real.',
            en: 'It teaches Claude to work out a weight nobody measured, which is the fault to remove. In the record, those 24 kilos look like real data.',
          },
        },
        {
          id: 'all-null',
          text: {
            es: '«Dos sacos de latas»: los tres campos en `null`, porque un saco no es exacto.',
            en: '“Two sacks of cans”: all three fields `null`, because a sack isn’t exact.',
          },
          correct: false,
          why: {
            es: 'Descarta datos que el mensaje sí trae: son dos y son sacos. Una medida informal no es un dato ausente.',
            en: 'It throws away data the message does have: there are two, and they are sacks. An informal measurement isn’t missing data.',
          },
        },
        {
          id: 'exact-message',
          text: {
            es: '«40 kilos de latas»: 40, kilo, 40 kilos, porque ese mensaje está completo.',
            en: '“40 kilos of cans”: 40, kilo, 40 kilos, because that message is complete.',
          },
          correct: false,
          why: {
            es: 'Con los mensajes completos no hay nada que corregir. Claude sigue sin ver qué hacer cuando el peso no está.',
            en: 'With complete messages there is nothing to fix. Claude still hasn’t seen what to do when the weight isn’t there.',
          },
        },
      ],
    },
  ],
  flashcards: [
    {
      id: 'card-when',
      front: {
        es: 'Las instrucciones son detalladas y el formato sigue cambiando. ¿Qué agrega?',
        en: 'The instructions are detailed and the format keeps changing. What do you add?',
      },
      back: {
        es: 'Unos pocos ejemplos (few-shot) con la salida exacta que espera.',
        en: 'A few examples (few-shot) with the exact output you expect.',
      },
    },
    {
      id: 'card-which',
      front: {
        es: '¿Cuántos ejemplos pide la guía, y de qué casos?',
        en: 'How many examples does the guide ask for, and of which cases?',
      },
      back: {
        es: 'De 2 a 4, de casos dudosos (ambiguous) y distintos entre sí.',
        en: 'From 2 to 4, of ambiguous cases that differ from one another.',
      },
    },
    {
      id: 'card-reason',
      front: {
        es: '¿Para qué sirve el porqué de un ejemplo?',
        en: 'What is the reason in an example for?',
      },
      back: {
        es: 'Para que Claude generalice: que aplique el criterio a un caso que no se parece al ejemplo.',
        en: 'So that Claude generalizes: it applies the judgment to a case that doesn’t look like the example.',
      },
    },
    {
      id: 'card-finding',
      front: {
        es: '¿Qué cuatro datos muestra un hallazgo de ejemplo?',
        en: 'Which four details does an example finding show?',
      },
      back: {
        es: 'Lugar, problema, gravedad y arreglo propuesto (location, issue, severity, suggested fix).',
        en: 'Location, issue, severity and suggested fix.',
      },
    },
    {
      id: 'card-false-alarm',
      front: {
        es: 'Claude señala código aceptable. ¿Qué ejemplos agrega?',
        en: 'Claude flags acceptable code. Which examples do you add?',
      },
      back: {
        es: 'Un par: un caso aceptable y un problema real, con el motivo de cada uno.',
        en: 'A pair: an acceptable case and a real problem, with the reason for each.',
      },
    },
    {
      id: 'card-null',
      front: {
        es: 'Un campo llega en `null` y el dato sí está en el documento. ¿Qué hace?',
        en: 'A field comes back as `null` and the data is in the document. What do you do?',
      },
      back: {
        es: 'Agrega un ejemplo de documento con esa forma: en párrafo, con citas en el texto o sin sección de métodos.',
        en: 'Add an example of a document in that shape: in prose, with inline citations, or without a methodology section.',
      },
    },
    {
      id: 'card-limit',
      front: {
        es: '¿Qué no garantizan los ejemplos?',
        en: 'What do examples not guarantee?',
      },
      back: {
        es: 'Que cada respuesta cumpla un esquema (para eso, salida estructurada) ni que un paso ocurra siempre (para eso, código).',
        en: 'That every response matches a schema (that takes structured output) or that a step always happens (that takes code).',
      },
    },
  ],
}
