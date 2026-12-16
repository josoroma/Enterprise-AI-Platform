import type { Lesson } from '@/lib/content/schema'

export const YOUR_FIRST_PROMPT: Lesson = {
  id: 'your-first-prompt',
  title: {
    es: 'Su primer prompt y cómo mejorarlo',
    en: 'Your first prompt and how to improve it',
  },
  summary: {
    es: 'Ayude a Milagros a convertir el mensaje de un plomero en un aviso que nadie entienda mal. Al terminar sabrá reconocer en una respuesta qué le faltaba al prompt, agregar esa parte y comprobar si el cambio sirvió.',
    en: 'Help Milagros turn a plumber’s message into a notice nobody can misread. By the end you’ll know how to tell from an answer what the prompt was missing, add that part, and check whether the change worked.',
  },
  minutes: 32,
  reviewed: '2026-12-15',
  objectives: [
    {
      id: 'identify-prompt-instruction-context',
      text: {
        es: 'Identificar en un prompt la instrucción, el contexto, los datos de entrada, los ejemplos y el formato de salida.',
        en: 'Identify the instruction, the context, the input data, the examples and the output format in a prompt.',
      },
      tasks: ['3.2'],
      sections: ['parts'],
    },
    {
      id: 'choose-part-add-mistake',
      text: {
        es: 'Elegir qué parte agregar a un prompt a partir del error que muestra la respuesta.',
        en: 'Choose which part to add to a prompt from the mistake the answer shows.',
      },
      tasks: ['3.2'],
      sections: ['what-was-missing', 'parts', 'say-the-output'],
    },
    {
      id: 'rewrite-prompt-so-model',
      text: {
        es: 'Reescribir un prompt para que el modelo diga que falta un dato en lugar de inventarlo.',
        en: 'Rewrite a prompt so that the model says a fact is missing instead of making it up.',
      },
      tasks: ['3.2'],
      sections: ['say-the-output'],
    },
    {
      id: 'compare-two-versions-prompt',
      text: {
        es: 'Comparar dos versiones de un prompt cambiando una sola cosa y usando los mismos casos.',
        en: 'Compare two versions of a prompt by changing only one thing and using the same cases.',
      },
      tasks: ['3.2'],
      sections: ['one-change'],
    },
    {
      id: 'tell-prompt-fixes-inference',
      text: {
        es: 'Distinguir lo que se corrige en el prompt de lo que cambia un parámetro de inferencia.',
        en: 'Distinguish what you fix in the prompt from what an inference parameter changes.',
      },
      tasks: ['3.1'],
      sections: ['settings'],
    },
  ],
  sections: [
    {
      id: 'what-was-missing',
      title: {
        es: 'El modelo puede completar lo que el prompt no dice',
        en: 'The model may fill in what the prompt doesn’t say',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Es domingo por la noche y el plomero le escribe a Milagros Paredes, que administra un edificio de 64 departamentos en Arequipa, Perú. El jueves va a cortar el agua, y ella tiene que avisar en el chat del edificio. En diciembre, un aviso nombró la torre equivocada, y 30 vecinos juntaron agua para nada.',
            en: 'It’s Sunday night, and the plumber writes to Milagros Paredes, who manages a 64-apartment building in Arequipa, Peru. He is going to shut off the water on Thursday, and she has to announce it in the building’s group chat. In December, a notice named the wrong tower, and 30 residents stored water for nothing.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Milagros abre el espacio de prueba (playground) de Amazon Bedrock. Ahí puede escribirle a un modelo y leer la respuesta sin programar nada.[^bedrock-key-terms] Su prompt, que es todo el texto que recibe el modelo, dice: «Escriba un aviso para los residentes sobre el corte de agua». A los pocos segundos lee un aviso cortés y bien redactado. Dice que el corte es el martes.',
            en: 'Milagros opens the Amazon Bedrock playground (espacio de prueba). There she can write to a model and read its answer without any code.[^bedrock-key-terms] Her prompt, which is all the text the model receives, says: “Write a notice for the residents about the water shutoff.” A few seconds later she is reading a polite, well-written notice. It says the water goes off on Tuesday.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El laboratorio empieza con ese prompt de una sola oración, de 15 tokens (las piezas de texto que lee el modelo). Pulse «Pedir otra vez» y fíjese en qué cambia. Después agregue las partes una por una, primero el ejemplo y luego lo que dijo el plomero, y mire de dónde sale cada línea. Con «Leer» puede ver el texto de cada parte. Siga hasta que el aviso cumpla los cuatro requisitos.',
            en: 'The lab starts with that one-sentence prompt, which is 15 tokens long (tokens are the pieces of text the model reads). Press “Ask again” and see what changes. Then add the parts one at a time, first the example and then what the plumber said, and look at where each line comes from. “Read” shows the text of each part. Keep going until the notice meets all four requirements.',
          },
        },
        {
          kind: 'lab',
          lab: {
            id: 'prompt-builder',
            request: {
              label: {
                es: 'Instrucción',
                en: 'Instruction',
              },
              text: {
                es: 'Escriba un aviso para los residentes sobre el corte de agua.',
                en: 'Write a notice for the residents about the water shutoff.',
              },
              tokens: 15,
            },
            pieces: [
              {
                id: 'context',
                label: {
                  es: 'Lo que dijo el plomero',
                  en: 'What the plumber said',
                },
                versions: [
                  {
                    id: 'on',
                    label: {
                      es: 'Incluida',
                      en: 'Included',
                    },
                    text: {
                      es: '«El jueves 12 de marzo cambio la bomba. Corto el agua de 8 a 13 h, solo en la torre B. Que junten agua antes. El estacionamiento de la torre B queda cerrado, que usen el de la A.»',
                      en: '“On Thursday, March 12, I’m replacing the pump. I’ll shut off the water from 8 a.m. to 1 p.m., only in tower B. They should store water beforehand. The tower B parking lot will be closed, so they should use tower A’s.”',
                    },
                    tokens: 80,
                  },
                ],
              },
              {
                id: 'example',
                label: {
                  es: 'Ejemplo: un aviso anterior',
                  en: 'Example: an earlier notice',
                },
                versions: [
                  {
                    id: 'on',
                    label: {
                      es: 'Incluida',
                      en: 'Included',
                    },
                    text: {
                      es: '«AVISO · Torre A. El viernes 6 de febrero no habrá agua en la torre A de 10 a 12 h. Junte agua antes de las 10.»',
                      en: '“NOTICE · Tower A. On Friday, February 6, there will be no water in tower A from 10 a.m. to noon. Store water before 10 a.m.”',
                    },
                    tokens: 50,
                  },
                ],
              },
              {
                id: 'format',
                label: {
                  es: 'Forma de la respuesta',
                  en: 'Form of the answer',
                },
                versions: [
                  {
                    id: 'on',
                    label: {
                      es: 'Incluida',
                      en: 'Included',
                    },
                    text: {
                      es: 'Use 60 palabras como máximo. No agregue disculpas ni despedidas.',
                      en: 'Use at most 60 words. Do not add apologies or closing lines.',
                    },
                    tokens: 20,
                  },
                ],
              },
              {
                id: 'gap',
                label: {
                  es: 'Si falta un dato',
                  en: 'If a fact is missing',
                },
                versions: [
                  {
                    id: 'on',
                    label: {
                      es: 'Incluida',
                      en: 'Included',
                    },
                    text: {
                      es: 'Si falta un dato, escriba «por confirmar».',
                      en: 'If a fact is missing, write “to be confirmed”.',
                    },
                    tokens: 15,
                  },
                ],
              },
            ],
            lines: [
              {
                id: 'header',
                variants: [
                  {
                    when: {
                      example: ['on'],
                      context: ['on'],
                    },
                    text: {
                      es: 'AVISO · Torre B',
                      en: 'NOTICE · Tower B',
                    },
                    mark: 'given',
                    from: 'example',
                  },
                  {
                    when: {
                      example: ['on'],
                      context: ['off'],
                    },
                    text: {
                      es: 'AVISO · Torre A',
                      en: 'NOTICE · Tower A',
                    },
                    mark: 'copied',
                    from: 'example',
                  },
                  {
                    when: {
                      example: ['off'],
                    },
                    text: {
                      es: 'Estimados residentes:',
                      en: 'Dear residents,',
                    },
                    mark: 'plain',
                  },
                ],
              },
              {
                id: 'facts',
                variants: [
                  {
                    when: {
                      context: ['on'],
                    },
                    text: {
                      es: 'El jueves 12 de marzo no habrá agua en la torre B de 8 a 13 h, por el cambio de la bomba.',
                      en: 'On Thursday, March 12, there will be no water in tower B from 8 a.m. to 1 p.m. while the pump is replaced.',
                    },
                    mark: 'given',
                    from: 'context',
                    meets: ['facts'],
                  },
                  {
                    when: {
                      example: ['on'],
                      context: ['off'],
                    },
                    text: {
                      es: 'El viernes 6 de febrero no habrá agua en la torre A de 10 a 12 h.',
                      en: 'On Friday, February 6, there will be no water in tower A from 10 a.m. to noon.',
                    },
                    mark: 'copied',
                    from: 'example',
                  },
                  {
                    when: {
                      context: ['off'],
                      example: ['off'],
                      gap: ['off'],
                    },
                    text: {
                      es: 'El martes no habrá agua en el edificio de 9 a 12 h.',
                      en: 'On Tuesday there will be no water in the building from 9 a.m. to noon.',
                    },
                    again: {
                      es: 'El próximo lunes no habrá agua de 14 a 17 h.',
                      en: 'Next Monday there will be no water from 2 to 5 p.m.',
                    },
                    mark: 'invented',
                  },
                  {
                    when: {
                      gap: ['on'],
                      context: ['off'],
                      example: ['off'],
                    },
                    text: {
                      es: 'Habrá un corte de agua. Fecha, horario y torre: por confirmar.',
                      en: 'There will be a water shutoff. Date, time and tower: to be confirmed.',
                    },
                    mark: 'gap',
                  },
                ],
              },
              {
                id: 'action',
                variants: [
                  {
                    when: {
                      context: ['on'],
                    },
                    text: {
                      es: 'Junte agua antes de las 8.',
                      en: 'Store water before 8 a.m.',
                    },
                    mark: 'given',
                    from: 'context',
                    meets: ['action'],
                  },
                  {
                    when: {
                      example: ['on'],
                      context: ['off'],
                    },
                    text: {
                      es: 'Junte agua antes de las 10.',
                      en: 'Store water before 10 a.m.',
                    },
                    mark: 'copied',
                    from: 'example',
                  },
                  {
                    when: {
                      context: ['off'],
                      example: ['off'],
                    },
                    text: {
                      es: 'Tome sus precauciones.',
                      en: 'Please take precautions.',
                    },
                    mark: 'plain',
                  },
                ],
              },
              {
                id: 'parking',
                variants: [
                  {
                    when: {
                      context: ['on'],
                      gap: ['on'],
                    },
                    text: {
                      es: 'Use el estacionamiento de la torre A. Reapertura del de la torre B: por confirmar.',
                      en: 'Use the tower A parking lot. Reopening of the tower B lot: to be confirmed.',
                    },
                    mark: 'gap',
                  },
                  {
                    when: {
                      context: ['on'],
                      gap: ['off'],
                    },
                    text: {
                      es: 'Use el estacionamiento de la torre A; el de la torre B reabre a las 14 h.',
                      en: 'Use the tower A parking lot; the tower B lot reopens at 2 p.m.',
                    },
                    again: {
                      es: 'Use el estacionamiento de la torre A; el de la torre B reabre a las 18 h.',
                      en: 'Use the tower A parking lot; the tower B lot reopens at 6 p.m.',
                    },
                    mark: 'invented',
                    from: 'context',
                  },
                ],
              },
              {
                id: 'filler',
                variants: [
                  {
                    when: {
                      format: ['off'],
                    },
                    text: {
                      es: 'Sabemos que esta situación puede causar molestias y lamentamos profundamente los inconvenientes. Estamos haciendo todo lo posible para que el trabajo termine pronto y con la mejor calidad. Agradecemos de antemano su comprensión, su paciencia y su colaboración de siempre. Quedamos a su entera disposición para cualquier consulta, duda o comentario. Atentamente, la administración.',
                      en: 'We know this situation may cause some trouble and we are deeply sorry for the inconvenience. We are doing everything we can to finish the work soon and to the highest standard. Thank you in advance for your understanding, your patience and your continued cooperation. We remain at your full disposal for any question, concern or comment. Sincerely, the building management.',
                    },
                    mark: 'plain',
                  },
                ],
              },
            ],
            needs: [
              {
                id: 'facts',
                label: {
                  es: 'Fecha, hora y torre correctas',
                  en: 'Right date, time and tower',
                },
                kind: 'says',
              },
              {
                id: 'nothing',
                label: {
                  es: 'Nada inventado ni copiado de otro aviso',
                  en: 'Nothing made up or copied from another notice',
                },
                kind: 'nothing-made-up',
              },
              {
                id: 'short',
                label: {
                  es: '60 palabras como máximo',
                  en: 'At most 60 words',
                },
                kind: 'words',
                max: 60,
              },
              {
                id: 'action',
                label: {
                  es: 'Dice qué hacer',
                  en: 'Says what to do',
                },
                kind: 'says',
              },
            ],
            finding: {
              es: 'Cada error desapareció cuando usted agregó la parte que faltaba. El ejemplo solo dio la forma del aviso.',
              en: 'Each mistake went away when you added the part that fixed it. The example only gave the notice its shape.',
            },
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Nadie le había dicho al modelo qué día era el corte. Escribió uno que suena bien, y cuando usted pidió la respuesta otra vez, escribió otro. Una respuesta falsa o inventada que el modelo da con la misma seguridad que una verdadera se llama alucinación (hallucination).',
            en: 'Nobody had told the model which day the water goes off. It wrote one that sounds right, and when you asked again, it wrote another. A false or made-up answer that the model gives as confidently as a true one is called a hallucination (alucinación).',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Cada error señalaba algo que faltaba en el prompt. El día correcto llegó con el mensaje del plomero, y las disculpas desaparecieron cuando usted dijo qué forma debía tener la respuesta. Otro error sería difícil de ver sin la marca «Inventada» del laboratorio: el plomero no dijo cuándo reabre el estacionamiento de la torre B, y el aviso daba una hora. Esa línea quedó bien cuando el prompt dijo qué escribir si falta un dato.',
            en: 'Each mistake pointed to something missing from the prompt. The right day came with the plumber’s message, and the apologies went away when you said what form the answer should take. Another mistake would be hard to see without the lab’s “Made up” label: the plumber never said when the tower B parking lot reopens, and the notice gave a time anyway. That line came out right once the prompt said what to write if a fact is missing.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Con todas las partes, la solicitud gasta 180 tokens. Quite el ejemplo y bajará a 130: cambia la primera línea, y el aviso sigue cumpliendo los cuatro requisitos. De las 16 combinaciones del laboratorio, solo esas dos los cumplen. Para este aviso, el ejemplo no hizo falta.',
            en: 'With every part included, the request uses 180 tokens. Remove the example and it drops to 130: the first line changes, and the notice still meets all four requirements. Of the 16 combinations in the lab, only those two meet them. This notice didn’t need the example.',
          },
        },
      ],
    },
    {
      id: 'parts',
      title: {
        es: 'Cada parte del prompt corrige un error distinto',
        en: 'Each part of the prompt fixes a different mistake',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Lo que usted agregó y quitó son partes de un prompt. Escribirlas y probarlas hasta que el modelo responda como hace falta se llama ingeniería de prompts (prompt engineering). Según AWS, un prompt puede combinar una instrucción, contexto, ejemplos y el texto con el que el modelo trabaja.[^bedrock-prompt-concepts] También conviene describir la forma de la respuesta.[^bedrock-design-prompt] Las partes del prompt de Milagros serían estas:',
            en: 'What you added and removed are parts of a prompt. Writing and testing them until the model answers the way you need is called prompt engineering (ingeniería de prompts). According to AWS, a prompt can combine an instruction, context, examples and the text the model works on.[^bedrock-prompt-concepts] It also helps to describe the form of the answer.[^bedrock-design-prompt] Here is what each part would be in Milagros’s prompt:',
          },
        },
        {
          kind: 'list',
          ordered: false,
          items: [
            {
              es: '[[instruction|Instrucción]] (instruction). Dice qué hacer: «Escriba un aviso para los residentes».',
              en: '[[instruction|Instruction]] (instrucción). It says what to do: “Write a notice for the residents.”',
            },
            {
              es: '[[input-data|Datos de entrada]] (input data). Son el material con el que el modelo trabaja: lo que escribió el plomero.',
              en: '[[input-data|Input data]] (datos de entrada). This is the material the model works on: what the plumber wrote.',
            },
            {
              es: '**Contexto** (context). Ayuda a entender la tarea: «El edificio tiene dos torres y los vecinos leen el aviso en el teléfono».',
              en: '**Context** (contexto). It helps the model understand the task: “The building has two towers, and the residents read the notice on their phones.”',
            },
            {
              es: '**Ejemplo** (example). Muestra un buen resultado: un aviso anterior.',
              en: '**Example** (ejemplo). It shows a good result: an earlier notice.',
            },
            {
              es: '[[output-format|Formato de salida]] (output format). Dice cómo debe quedar la respuesta: «Use 60 palabras como máximo».',
              en: '[[output-format|Output format]] (formato de salida). It says what the answer should look like: “Use at most 60 words.”',
            },
          ],
        },
        {
          kind: 'text',
          body: {
            es: '«Contexto» tiene además un sentido más amplio: todo lo que el modelo tiene a la vista cuando responde una solicitud. Por eso encontrará prompts con el título «Contexto» encima de los datos de entrada.[^bedrock-prompt-concepts]',
            en: '“Context” also has a wider meaning: everything the model can see when it answers a request. That’s why you’ll find prompts with the heading “Context” above the input data.[^bedrock-prompt-concepts]',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Del error a la parte que faltaba',
            en: 'From the mistake to the part that was missing',
          },
          columns: [
            { es: 'La respuesta', en: 'The answer' },
            { es: 'Faltaba', en: 'What was missing' },
            { es: 'Agregue', en: 'What to add' },
          ],
          rows: [
            [
              {
                es: 'Resume el mensaje del plomero en lugar de avisar',
                en: 'Summarizes the plumber’s message instead of announcing the shutoff',
              },
              { es: 'Una instrucción clara', en: 'A clear instruction' },
              {
                es: '«Escriba un aviso para los residentes»',
                en: '“Write a notice for the residents”',
              },
            ],
            [
              {
                es: 'Dice que el corte es el martes',
                en: 'Says the water goes off on Tuesday',
              },
              { es: 'Los datos de entrada', en: 'The input data' },
              { es: 'El mensaje del plomero', en: 'The plumber’s message' },
            ],
            [
              {
                es: 'Habla de «la torre», como si hubiera una sola',
                en: 'Says “the tower”, as if there were only one',
              },
              { es: 'El contexto', en: 'The context' },
              {
                es: '«El edificio tiene dos torres, A y B»',
                en: '“The building has two towers, A and B”',
              },
            ],
            [
              {
                es: 'Sale con otra estructura cada vez',
                en: 'Comes out with a different structure each time',
              },
              { es: 'Un ejemplo', en: 'An example' },
              {
                es: 'Un aviso anterior que quedó bien',
                en: 'An earlier notice that turned out well',
              },
            ],
            [
              {
                es: 'Termina con un párrafo de disculpas',
                en: 'Ends with a paragraph of apologies',
              },
              { es: 'El formato de salida', en: 'The output format' },
              {
                es: '«No agregue disculpas ni despedidas»',
                en: '“Do not add apologies or closing lines”',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Un prompt no necesita todas las partes. Cada una agrega tokens de entrada, y muchos modelos los cobran en cada solicitud.[^bedrock-pricing] Quédese con una parte solo si mejora la respuesta. Compare «Haga un aviso excelente, claro y muy profesional» con «Escriba un aviso sobre el corte del jueves en la torre B, en 60 palabras como máximo». El primero suena exigente, pero no dice de qué corte habla ni cuánto escribir.',
            en: 'A prompt doesn’t need all the parts. Each one adds input tokens, and many models bill for them in every request.[^bedrock-pricing] Keep a part only if it makes the answer better. Compare “Make an excellent, clear and very professional notice” with “Write a notice about Thursday’s water shutoff in tower B, in at most 60 words.” The first sounds demanding but doesn’t say which shutoff it means or how much to write.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El segundo prompt dice justo lo que la tarea necesita, sin texto que sobre. La guía del examen llama a esa práctica [[specificity|especificidad y concisión]] (specificity and concision).[^aif-c01-domain-3] AWS da el mismo consejo para sus modelos Amazon Nova 2, que trabajan mejor con instrucciones claras, ordenadas, cortas y específicas.[^create-precise-prompts]',
            en: 'The second prompt says exactly what the task needs and nothing extra. The exam guide calls that practice [[specificity|specificity and concision]] (especificidad y concisión).[^aif-c01-domain-3] AWS gives the same advice for its Amazon Nova 2 models, which work best with clear, well-organized, short and specific instructions.[^create-precise-prompts]',
          },
        },
        {
          kind: 'callout',
          tone: 'careful',
          title: {
            es: 'El modelo puede copiar los datos de un ejemplo',
            en: 'The model can copy the facts in an example',
          },
          body: {
            es: 'En el laboratorio, con el ejemplo y sin el mensaje del plomero, el aviso salió para la torre A y el viernes 6 de febrero. La forma era buena, pero los datos eran de otro corte. Cada vez que use un ejemplo, incluya también los datos nuevos. Los ejemplos van dentro del prompt. El modelo los sigue en esa solicitud y no los recuerda en la siguiente.[^prompting-provide-examples][^bedrock-prompt-concepts]',
            en: 'In the lab, with the example and without the plumber’s message, the notice came out for tower A and Friday, February 6. The layout was right, but the facts belonged to another shutoff. Whenever you use an example, include the new facts too. The examples go inside the prompt. The model follows them in that request and does not remember them in the next one.[^prompting-provide-examples][^bedrock-prompt-concepts]',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-library-workshops',
            type: 'single',
            objective: 'choose-part-add-mistake',
            prompt: {
              es: 'Cada lunes, una biblioteca le envía a un modelo su agenda y le pide el anuncio de los talleres. Los datos siempre están bien, pero un lunes sale una tabla, otro un párrafo y otro una lista con títulos. ¿Qué conviene agregar al prompt?',
              en: 'Every Monday, a library sends a model its calendar and asks for the workshop announcement. The facts are always right, but one Monday it gets a table, another a paragraph and another a list with headings. What should it add to the prompt?',
            },
            options: [
              {
                id: 'past-announcement',
                text: {
                  es: 'El anuncio de otra semana, como ejemplo de la estructura',
                  en: 'Another week’s announcement, as an example of the structure',
                },
                correct: true,
                why: {
                  es: 'Un ejemplo muestra de una vez el orden, los títulos y el largo. La agenda del lunes tiene que seguir en el prompt, para que el modelo no copie los talleres de la otra semana.',
                  en: 'One example shows the order, the headings and the length all at once. Monday’s calendar has to stay in the prompt, so the model doesn’t copy the other week’s workshops.',
                },
              },
              {
                id: 'longer-calendar',
                text: {
                  es: 'La agenda de los próximos seis meses, para que tenga más datos',
                  en: 'The calendar for the next six months, so it has more facts to use',
                },
                correct: false,
                why: {
                  es: 'Los datos ya están bien. Una agenda más larga gasta más tokens de entrada y no dice cómo debe verse el anuncio.',
                  en: 'The facts are already right. A longer calendar uses more input tokens and doesn’t say what the announcement should look like.',
                },
              },
              {
                id: 'missing-fact',
                text: {
                  es: 'Una frase que diga qué escribir cuando falta la hora de un taller',
                  en: 'A sentence that says what to write when a workshop has no time',
                },
                correct: false,
                why: {
                  es: 'Esa frase sirve cuando falta un dato, y aquí no falta ninguno. Lo que cambia cada lunes es la estructura.',
                  en: 'That sentence helps when a fact is missing, and none is missing here. What changes each Monday is the structure.',
                },
              },
              {
                id: 'say-it-twice',
                text: {
                  es: 'La misma instrucción dos veces, para que obedezca',
                  en: 'The same instruction twice, so the model follows it',
                },
                correct: false,
                why: {
                  es: 'El modelo ya cumple la instrucción: escribe el anuncio. Elige una estructura distinta cada vez porque nadie le mostró cuál usar.',
                  en: 'The model already follows the instruction: it writes the announcement. It picks a different structure each time because nobody showed it which one to use.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'say-the-output',
      title: {
        es: 'Diga cómo quiere la respuesta y qué hacer si falta un dato',
        en: 'Say how the answer should look and what to do if a fact is missing',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Con el mensaje del plomero en el prompt, el aviso ya decía el día correcto. También traía un párrafo largo de disculpas y agradecimientos, y los vecinos lo leen en el teléfono, mientras esperan el ascensor. Milagros agregó dos frases: «Use 60 palabras como máximo. No agregue disculpas ni despedidas». La primera dice cómo quiere el aviso, y la segunda, qué no debe aparecer. Esa segunda frase es un [[negative-prompt|prompt negativo]] (negative prompt).',
            en: 'With the plumber’s message in the prompt, the notice had the right day. It also had a long paragraph of apologies and thanks, and the residents read it on their phones while they wait for the elevator. Milagros added two sentences: “Use at most 60 words. Do not add apologies or closing lines.” The first says how she wants the notice, and the second says what must not appear. That second sentence is a [[negative-prompt|negative prompt]] (prompt negativo).',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Una prohibición sola deja dudas. «No sea tan largo» no dice cuánto escribir, y «60 palabras como máximo» sí. Anthropic aconseja a quienes usan sus modelos Claude que pidan lo que quieren, en lugar de prohibir lo que no quieren.[^claude-prompting-best-practices] Algunos modelos de imágenes reciben el prompt negativo en un campo aparte, con las cosas que no deben salir, por ejemplo «sombras, marcos».[^bedrock-stable-image-ultra] La guía del examen en español llama «petición» al prompt y «petición negativa» al prompt negativo.[^aif-c01-domain-3-es]',
            en: 'A ban on its own leaves the model guessing. “Don’t make it so long” doesn’t say how much to write, and “at most 60 words” does. Anthropic advises people who use its Claude models to ask for what they want instead of ruling out what they don’t want.[^claude-prompting-best-practices] Some image models take the negative prompt in a separate field, as a list of things to leave out, such as “shadows, frames”.[^bedrock-stable-image-ultra] The Spanish exam guide calls a prompt “petición” and a negative prompt “petición negativa”.[^aif-c01-domain-3-es]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Milagros no podía darle al modelo la hora en que reabre el estacionamiento, porque ella tampoco la sabía. Entonces le dijo qué hacer con ese hueco: «Si falta un dato, escriba “por confirmar”». AWS aconseja darle al modelo una respuesta para cuando no esté seguro, como «No lo sé». Eso ayuda a evitar respuestas que suenan correctas, pero no lo son.[^bedrock-design-prompt]',
            en: 'Milagros couldn’t tell the model when the parking lot reopens, because she didn’t know either. So she told it what to do with the gap: “If a fact is missing, write ‘to be confirmed’.” AWS advises giving the model an answer to use when it isn’t sure, such as “I don’t know”. That helps prevent answers that sound right but aren’t.[^bedrock-design-prompt]',
          },
        },
        {
          kind: 'callout',
          tone: 'idea',
          title: {
            es: 'La frase no trae el dato ni reemplaza la revisión',
            en: 'The sentence can’t supply the fact or replace a check',
          },
          body: {
            es: 'Con esa frase, sin el mensaje del plomero y sin el ejemplo, el laboratorio da un aviso con la fecha, el horario y la torre «por confirmar». Es honesto, pero no le sirve a ningún vecino. La frase baja el riesgo de un dato inventado y no lo elimina. Por eso Milagros compara cada fecha, hora y torre con el mensaje del plomero antes de publicar.',
            en: 'With that sentence, and without the plumber’s message or the example, the lab gives a notice with the date, time and tower “to be confirmed”. It is honest, but it is no use to the residents. The sentence lowers the risk of a made-up fact but doesn’t remove it. So Milagros checks every date, time and tower against the plumber’s message before she posts.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Los prompts de otros oficios mejoran de la misma manera. En cada cambio de esta lista, busque qué duda le quitó al modelo la segunda versión.',
            en: 'Prompts in other trades improve the same way. In each change on this list, look for what the second version made clear to the model.',
          },
        },
        {
          kind: 'list',
          ordered: false,
          items: [
            {
              es: '**Florería.** De «Describa este ramo» a «Describa este ramo en dos frases. Empiece por los colores y termine con las flores que lleva».',
              en: '**Flower shop.** From “Describe this bouquet” to “Describe this bouquet in two sentences. Start with the colors and end with the flowers in it.”',
            },
            {
              es: '**Taller de bicicletas.** De «No use palabras técnicas» a «Explique la reparación a alguien que nunca ha arreglado una bicicleta».',
              en: '**Bicycle repair shop.** From “Don’t use technical words” to “Explain the repair to someone who has never fixed a bicycle.”',
            },
            {
              es: '**Guardería.** De «Resuma las notas del día» a «Resuma las notas en tres líneas: qué comió el niño, cuánto durmió y qué traer mañana. Si falta algo, escriba “sin anotar”».',
              en: '**Daycare.** From “Summarize today’s notes” to “Summarize the notes in three lines: what the child ate, how long the nap was, and what to bring tomorrow. If something is missing, write ‘not noted’.”',
            },
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'El orden de las partes también cuenta. Si una cooperativa de taxis tiene una pregunta sobre su reglamento de 20 páginas, le conviene poner primero el reglamento y dejar la pregunta para el final. AWS aconseja ese orden para los modelos de texto de Amazon Bedrock.[^bedrock-design-prompt]',
            en: 'The order of the parts counts too. If a taxi cooperative has a question about its 20-page rulebook, it should put the rulebook first and leave the question for the end. AWS advises that order for the text models in Amazon Bedrock.[^bedrock-design-prompt]',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-unstated-level',
            type: 'single',
            objective: 'rewrite-prompt-so-model',
            prompt: {
              es: 'Una academia de idiomas le pide a un modelo que llene la ficha de cada alumno con los datos de su correo. Cuando el correo no dice el nivel, la ficha trae «intermedio». ¿Qué frase corrige eso?',
              en: 'A language school asks a model to fill in a form for each student from the student’s email. When the email doesn’t give a level, the form says “intermediate”. Which sentence fixes that?',
            },
            options: [
              {
                id: 'say-not-stated',
                text: {
                  es: '«Si el correo no dice el nivel, escriba “no indicado”».',
                  en: '“If the email gives no level, write ‘not stated’.”',
                },
                correct: true,
                why: {
                  es: 'El modelo tiene algo verdadero que escribir en ese campo. Quien lee la ficha ve enseguida a qué alumno tiene que preguntarle.',
                  en: 'The model gets something true to write in that field. Whoever reads the form sees right away which student to ask.',
                },
              },
              {
                id: 'fill-everything',
                text: {
                  es: '«Llene con cuidado todos los campos de la ficha de cada alumno».',
                  en: '“Carefully fill in every field on each student’s form.”',
                },
                correct: false,
                why: {
                  es: 'Esa frase pide una ficha completa, y el modelo la completa. Empuja a escribir un nivel aunque el correo no lo diga.',
                  en: 'That sentence asks for a complete form, and the model completes it. It pushes the model to write a level even when the email gives none.',
                },
              },
              {
                id: 'no-mistakes',
                text: {
                  es: '«No se equivoque nunca con el nivel de un alumno».',
                  en: '“Never get a student’s level wrong.”',
                },
                correct: false,
                why: {
                  es: 'Prohíbe el error y no dice qué escribir en su lugar. El modelo sigue sin saber qué hacer con un dato que el correo no trae.',
                  en: 'It rules out the mistake and doesn’t say what to write instead. The model still doesn’t know what to do about a fact the email doesn’t give.',
                },
              },
              {
                id: 'shorter-form',
                text: {
                  es: '«Escriba cada ficha en frases cortas, sin explicaciones».',
                  en: '“Write each form in short sentences, with no explanations.”',
                },
                correct: false,
                why: {
                  es: 'Eso cambia el estilo. La ficha quedaría más corta y con el mismo nivel inventado.',
                  en: 'That changes the style. The form would come out shorter, with the same made-up level.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'one-change',
      title: {
        es: 'Cambie una sola cosa y vuelva a probar con los mismos casos',
        en: 'Change one thing and test again with the same cases',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'El prompt ya sirve para este corte de agua. Milagros quiere usarlo con los próximos avisos, pero un buen resultado con un solo mensaje no le dice si funcionará con los demás. Busca en su teléfono otros tres mensajes reales: el arreglo del ascensor, la reunión de vecinos y una fumigación de la que no le dijeron la hora. Aparta el de la reunión y trabaja con tres: los otros dos y el del plomero.',
            en: 'The prompt now works for this shutoff. Milagros wants to use it for the next notices, but one good result with one message doesn’t tell her whether it will work with the rest. She finds three more real messages on her phone: the elevator repair, the residents’ meeting and a pest control visit with no time given. She sets the meeting aside and works with three: the other two and the plumber’s.',
          },
        },
        {
          kind: 'list',
          ordered: true,
          items: [
            {
              es: 'Envíe cada mensaje con el prompt actual y guarde las respuestas para tener con qué comparar. Use una conversación nueva cada vez, para que los mensajes anteriores no influyan en la respuesta.[^bedrock-chat-playground]',
              en: 'Send each message with the current prompt and keep the answers so you have something to compare with. Use a new chat each time, so the earlier messages don’t influence the answer.[^bedrock-chat-playground]',
            },
            {
              es: 'Marque los errores y pregúntese qué le faltaba al prompt en cada uno.',
              en: 'Mark the mistakes and ask yourself what the prompt was missing in each one.',
            },
            {
              es: 'Cambie una sola cosa del prompt.',
              en: 'Change only one thing in the prompt.',
            },
            {
              es: 'Envíe otra vez los mismos mensajes, también en conversaciones nuevas. Repita cada uno un par de veces, porque el mismo prompt puede dar respuestas distintas.[^bedrock-prompt-concepts]',
              en: 'Send the same messages again, also in new chats. Repeat each one a couple of times, because the same prompt can give different answers.[^bedrock-prompt-concepts]',
            },
            {
              es: 'Quédese con el cambio si las respuestas mejoran y ninguna empeora. Si no, vuelva a la versión anterior.',
              en: 'Keep the change if the answers get better and none gets worse. If not, go back to the earlier version.',
            },
            {
              es: 'Al final, pruebe con el caso que apartó. AWS recomienda guardar unos pocos sin usar, para comprobar que el prompt no quedó hecho a la medida de los otros.[^bedrock-design-prompt]',
              en: 'At the end, test with the case you set aside. AWS recommends keeping a few unused, to check that the prompt works beyond the cases you corrected it with.[^bedrock-design-prompt]',
            },
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'En la primera vuelta, el aviso de la fumigación salió bien, con la hora «por confirmar». El del ascensor nombraba la torre en la última línea, donde nadie la ve. Milagros agregó una frase al formato: «Empiece por la fecha y la torre». Volvió a enviar los tres mensajes y los tres avisos empezaron por ahí. El de la reunión, que no había usado, también.',
            en: 'In the first round, the pest control notice came out well, with the time “to be confirmed”. The elevator notice named the tower in the last line, where nobody sees it. Milagros added one sentence to the output format: “Start with the date and the tower.” She sent the three messages again, and all three notices started that way. So did the one about the meeting, which she hadn’t used.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Al probar también aparecen usos que nadie había pedido. El aviso de la reunión puso en una lista los temas que traía el mensaje, y Milagros descubrió que el modelo podía prepararle el orden del día. Entre los beneficios y las prácticas recomendadas de la ingeniería de prompts, la guía del examen nombra la mejora de la calidad de la respuesta, la experimentación (experimentation) y el descubrimiento (discovery).[^aif-c01-domain-3]',
            en: 'Testing also turns up uses nobody had asked for. The meeting notice put the topics from the message in a list, and Milagros discovered that the model could prepare the agenda for her. Among the benefits and best practices of prompt engineering, the exam guide names response quality improvement, experimentation (experimentación) and discovery (descubrimiento).[^aif-c01-domain-3]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Amazon Bedrock tiene además una herramienta que reescribe su prompt y le muestra las dos versiones, una al lado de la otra. Usted elige con cuál se queda. El 15 de diciembre de 2026, su página recomendaba usarla con prompts en inglés, y solo funcionaba con algunos modelos.[^bedrock-prompt-optimization] Pruebe la versión nueva con los mismos casos, como haría con un cambio suyo.',
            en: 'Amazon Bedrock also has a tool that rewrites your prompt and shows you the two versions side by side. You choose which one to keep. On December 15, 2026, its page recommended using it with prompts in English, and it worked with only some models.[^bedrock-prompt-optimization] Test the new version on the same cases, as you would with a change of your own.',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-two-changes',
            type: 'single',
            objective: 'compare-two-versions-prompt',
            prompt: {
              es: 'Otro día, Milagros baja el máximo a 30 palabras y, a la vez, agrega un aviso anterior como ejemplo. Dos de los tres avisos salen peor. ¿Qué le conviene hacer?',
              en: 'On another day, Milagros lowers the maximum to 30 words and, at the same time, adds an earlier notice as an example. Two of the three notices come out worse. What should she do?',
            },
            options: [
              {
                id: 'one-at-a-time',
                text: {
                  es: 'Volver a la versión anterior y probar cada cambio por separado',
                  en: 'Go back to the earlier version and test each change separately',
                },
                correct: true,
                why: {
                  es: 'Así sabrá cuál de los dos empeoró los avisos. Puede que el otro sí ayude y valga la pena conservarlo.',
                  en: 'That way she’ll know which of the two made the notices worse. The other one may help and be worth keeping.',
                },
              },
              {
                id: 'undo-the-last',
                text: {
                  es: 'Quitar el ejemplo, porque fue el cambio más grande de los dos',
                  en: 'Remove the example, because it was the bigger of the two changes',
                },
                correct: false,
                why: {
                  es: 'Es una suposición. El culpable puede ser el límite de 30 palabras, donde quizá ya no caben la fecha, la torre y lo que hay que hacer.',
                  en: 'That is a guess. The cause may be the 30-word limit, which might leave no room for the date, the tower and what to do.',
                },
              },
              {
                id: 'easier-messages',
                text: {
                  es: 'Probar la versión nueva con otros tres mensajes, quizá más fáciles',
                  en: 'Test the new version on three other messages that may be easier',
                },
                correct: false,
                why: {
                  es: 'Cambiaría también los casos. Si los avisos salieran mejor, no sabría si fue por el prompt o por los mensajes.',
                  en: 'Then the cases would change as well. If the notices came out better, she wouldn’t know whether it was the prompt or the messages.',
                },
              },
              {
                id: 'third-change',
                text: {
                  es: 'Agregar una tercera mejora que compense lo que empeoró con las otras dos',
                  en: 'Add a third improvement to make up for what the other two made worse',
                },
                correct: false,
                why: {
                  es: 'Con tres cambios juntos es todavía más difícil saber qué hizo cada uno. El prompt también queda más largo.',
                  en: 'With three changes together it is even harder to know what each one did. The prompt gets longer too.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'settings',
      title: {
        es: 'Ningún parámetro sabe cuándo reabre el estacionamiento',
        en: 'No parameter knows when the parking lot reopens',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Al lado del prompt, Milagros ve otros controles. Son los parámetros de inferencia (inference parameters), y cambian cómo responde el modelo sin tocar el texto del prompt. Uno es la temperatura (temperature), un número de 0 en adelante que cambia cuánto varían las respuestas.[^bedrock-inference-configuration] Otro limita cuántos tokens puede tener la respuesta.[^bedrock-inference-parameters]',
            en: 'Next to the prompt, Milagros sees other controls. They are the inference parameters (parámetros de inferencia), and they change how the model answers without touching the text of the prompt. One is temperature (temperatura), a number from 0 up that changes how much the answers vary.[^bedrock-inference-configuration] Another limits how many tokens the answer can have.[^bedrock-inference-parameters]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Milagros se pregunta si, con la temperatura más baja, el modelo dejaría de inventar la hora de reapertura. Con una temperatura baja, las respuestas se parecen más entre sí, pero no son más ciertas. Algunos modelos no aceptan este parámetro, y ni siquiera 0 garantiza dos respuestas idénticas (leído el 15 de diciembre de 2026).[^bedrock-inference-parameters][^claude-opus-4-7-card] La hora seguiría sin estar en el prompt, y el modelo podría inventar la misma cada vez.',
            en: 'Milagros wonders whether, at the lowest temperature, the model would stop making up the reopening time. At a low temperature the answers are more alike, but no more true. Some models do not accept this parameter, and even 0 does not guarantee two identical answers (read on December 15, 2026).[^bedrock-inference-parameters][^claude-opus-4-7-card] The time would still be missing from the prompt, and the model could make up the same one every time.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Qué cambiar según lo que usted quiere',
            en: 'What to change, depending on what you want',
          },
          columns: [
            { es: 'Usted quiere que el aviso', en: 'You want the notice to' },
            { es: 'Cambie', en: 'What you change' },
          ],
          rows: [
            [
              {
                es: 'Dé la fecha correcta',
                en: 'Give the right date',
              },
              {
                es: 'El prompt: agregue el mensaje del plomero',
                en: 'The prompt: add the plumber’s message',
              },
            ],
            [
              {
                es: 'Diga «por confirmar» si falta un dato',
                en: 'Say “to be confirmed” if a fact is missing',
              },
              {
                es: 'El prompt: escriba esa instrucción',
                en: 'The prompt: write that instruction',
              },
            ],
            [
              {
                es: 'Sea corto y esté completo',
                en: 'Be short and complete',
              },
              {
                es: 'El prompt: «Use 60 palabras como máximo»',
                en: 'The prompt: “Use at most 60 words”',
              },
            ],
            [
              {
                es: 'No pase de cierto número de tokens, aunque quede cortado',
                en: 'Stay under a number of tokens, even if it gets cut off',
              },
              {
                es: 'Un parámetro: el máximo de tokens de salida',
                en: 'A parameter: the maximum number of output tokens',
              },
            ],
            [
              {
                es: 'Salga más parecido, o más variado, de una prueba a otra',
                en: 'Come out more alike, or more varied, from one test to the next',
              },
              {
                es: 'Un parámetro: la temperatura, si el modelo la acepta',
                en: 'A parameter: temperature, if the model accepts it',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Después de veinte pruebas, el modelo sigue sin conocer el edificio. Los modelos de Amazon Bedrock no recuerdan las solicitudes anteriores, salvo que vayan incluidas en el prompt actual.[^bedrock-prompt-concepts] Por eso Milagros guarda en un documento el prompt que mejor funcionó, y para cada aviso empieza una conversación nueva y pega ahí el prompt con el mensaje nuevo.',
            en: 'After twenty tests, the model still doesn’t know the building. The models in Amazon Bedrock don’t remember earlier requests unless they are included in the current prompt.[^bedrock-prompt-concepts] So Milagros keeps the prompt that worked best in a document, and for each notice she starts a new chat and pastes in the prompt with the new message.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El lunes temprano llama al plomero, que es quien sabe la hora: el estacionamiento reabre a las 16:00. Milagros la escribe donde decía «por confirmar», compara cada dato con el mensaje y publica el aviso. El jueves a las 8:00, la torre B tiene agua guardada, y en la torre A nadie llenó un balde.',
            en: 'Early on Monday she calls the plumber, who does know the time: the parking lot reopens at 4 p.m. Milagros writes that in where the notice said “to be confirmed”, checks every fact against the message and posts it. On Thursday at 8 a.m., tower B has water stored, and in tower A nobody has filled a bucket.',
          },
        },
      ],
    },
  ],
  takeaways: [
    {
      es: 'Un modelo puede completar lo que el prompt no dice, y lo inventado suena igual que lo cierto.',
      en: 'A model may fill in what the prompt doesn’t say, and what it makes up sounds the same as what is true.',
    },
    {
      es: 'Busque el error en la respuesta y agregue la parte que faltaba: la instrucción, los datos de entrada, el contexto, un ejemplo o el formato de salida.',
      en: 'Find the mistake in the answer and add the part that was missing: the instruction, the input data, the context, an example or the output format.',
    },
    {
      es: 'Un prompt específico y conciso dice justo lo que la tarea necesita. Cada parte gasta tokens de entrada, así que quédese con las que mejoran la respuesta.',
      en: 'A specific and concise prompt says exactly what the task needs. Every part uses input tokens, so keep the ones that make the answer better.',
    },
    {
      es: 'Diga qué escribir si falta un dato, como «por confirmar». Eso baja el riesgo de un dato inventado, pero una persona tiene que revisar la respuesta.',
      en: 'Say what to write if a fact is missing, such as “to be confirmed”. That lowers the risk of a made-up fact, but a person still has to check the answer.',
    },
    {
      es: 'Cambie una sola cosa y vuelva a probar con los mismos casos. Guarde uno sin usar para el final.',
      en: 'Change one thing and test again with the same cases. Keep one unused for the end.',
    },
    {
      es: 'Los parámetros cambian qué tan variada o larga es la respuesta. Los datos van en el prompt, y en cada solicitud hay que enviarlos otra vez.',
      en: 'Parameters change how varied or how long the answer is. The facts go in the prompt, and you have to send them again in every request.',
    },
  ],
  terms: [
    {
      id: 'instruction',
      term: { es: 'instrucción', en: 'instruction' },
      definition: {
        es: 'Parte del prompt que dice qué hacer, como «Escriba un aviso» o «Traduzca este letrero».',
        en: 'The part of the prompt that says what to do, such as “Write a notice” or “Translate this sign”.',
      },
    },
    {
      id: 'input-data',
      term: { es: 'datos de entrada', en: 'input data' },
      definition: {
        es: 'Parte del prompt con el material de la tarea: el mensaje que hay que resumir, la nota de la que hay que sacar un dato.',
        en: 'The part of the prompt with the material for the task: the message to sum up, the note to take a fact from.',
      },
    },
    {
      id: 'output-format',
      term: { es: 'formato de salida', en: 'output format' },
      definition: {
        es: 'Parte del prompt que dice cómo debe quedar la respuesta: cuánto mide, en qué orden va y qué partes lleva.',
        en: 'The part of the prompt that says what the answer should look like: how long it is, what order it follows and what parts it has.',
      },
    },
    {
      id: 'specificity',
      term: {
        es: 'especificidad y concisión',
        en: 'specificity and concision',
      },
      definition: {
        es: 'Decir en el prompt justo lo que la tarea necesita, sin dejar dudas y sin texto que sobre.',
        en: 'Saying in the prompt exactly what the task needs, with no room for doubt and nothing extra.',
      },
    },
    {
      id: 'negative-prompt',
      term: { es: 'prompt negativo', en: 'negative prompt' },
      definition: {
        es: 'Indicación de lo que no debe aparecer en la respuesta o en la imagen.',
        en: 'A statement of what must not appear in the answer or the image.',
      },
    },
  ],
  practice: [
    {
      id: 'practice-optician-apology',
      type: 'single',
      objective: 'identify-prompt-instruction-context',
      prompt: {
        es: 'Valeria tiene una óptica y escribe este prompt: «La mayoría de nuestros clientes son jubilados. Un cliente escribió: “Mis lentes llegaron rayados”. Redacte una disculpa. Use dos frases». ¿Cuál es la instrucción?',
        en: 'Valeria owns an eyeglass store and writes this prompt: “Most of our customers are retired. A customer wrote: ‘My glasses arrived scratched’. Write an apology. Use two sentences.” Which part is the instruction?',
      },
      hint: {
        es: 'Busque la frase que dice qué tiene que hacer el modelo.',
        en: 'Look for the sentence that says what the model has to do.',
      },
      options: [
        {
          id: 'write-apology',
          text: { es: '«Redacte una disculpa»', en: '“Write an apology”' },
          correct: true,
          why: {
            es: 'Es la tarea. Sin ella, el modelo tendría un reclamo y no sabría si responderlo, resumirlo o traducirlo.',
            en: 'It is the task. Without it, the model would have a complaint and no way to know whether to answer it, sum it up or translate it.',
          },
        },
        {
          id: 'retired-customers',
          text: {
            es: '«La mayoría de nuestros clientes son jubilados»',
            en: '“Most of our customers are retired”',
          },
          correct: false,
          why: {
            es: 'Es contexto. Ayuda al modelo a elegir las palabras y el trato, pero no le pide nada.',
            en: 'It is context. It helps the model choose its words and tone, but it doesn’t ask for anything.',
          },
        },
        {
          id: 'scratched-glasses',
          text: {
            es: '«Mis lentes llegaron rayados»',
            en: '“My glasses arrived scratched”',
          },
          correct: false,
          why: {
            es: 'Son los datos de entrada: el reclamo con el que el modelo tiene que trabajar.',
            en: 'It is the input data: the complaint the model has to work on.',
          },
        },
        {
          id: 'two-sentences',
          text: { es: '«Use dos frases»', en: '“Use two sentences”' },
          correct: false,
          why: {
            es: 'Es el formato de salida. Dice cuánto debe medir la disculpa. Quien la pide es la frase anterior.',
            en: 'It is the output format. It says how long the apology should be. The sentence before it is the one that asks for it.',
          },
        },
      ],
    },
    {
      id: 'practice-laundry-order',
      type: 'single',
      objective: 'choose-part-add-mistake',
      prompt: {
        es: 'Wilson tiene una lavandería. Pide: «Escriba un mensaje corto para avisarle a un cliente que su ropa está lista». El mensaje sale amable y dice que son tres camisas. El cliente había dejado dos sábanas. ¿Qué faltaba en el prompt?',
        en: 'Wilson runs a laundry service. He asks: “Write a short message to tell a customer that their laundry is ready.” The message comes out friendly and says there are three shirts. The customer had left two sheets. What was the prompt missing?',
      },
      hint: {
        es: 'Pregúntese de dónde pudo sacar el modelo las tres camisas.',
        en: 'Ask yourself where the model could have gotten the three shirts.',
      },
      options: [
        {
          id: 'order-details',
          text: {
            es: 'Lo que dejó el cliente, para que el modelo no lo adivine',
            en: 'What the customer left, so the model doesn’t guess it',
          },
          correct: true,
          why: {
            es: 'El modelo no vio la boleta y escribió algo probable en una lavandería. Con las dos sábanas en el prompt, tiene el dato verdadero.',
            en: 'The model never saw the ticket and wrote something likely for a laundry service. With the two sheets in the prompt, it has the true fact.',
          },
        },
        {
          id: 'friendlier-tone',
          text: {
            es: 'Una frase que pida un tono todavía más amable con el cliente',
            en: 'A sentence that asks for an even friendlier tone with the customer',
          },
          correct: false,
          why: {
            es: 'El tono ya estaba bien. Un mensaje más amable puede seguir hablando de tres camisas.',
            en: 'The tone was already fine. A friendlier message can still talk about three shirts.',
          },
        },
        {
          id: 'old-message',
          text: {
            es: 'Un mensaje de la semana pasada, para que copie la estructura',
            en: 'A message from last week, so it copies the structure',
          },
          correct: false,
          why: {
            es: 'Un ejemplo enseña la forma, que aquí no falló. Además, el modelo podría copiar la ropa de ese otro cliente.',
            en: 'An example teaches the form, which didn’t fail here. And the model could copy that other customer’s clothes.',
          },
        },
        {
          id: 'lower-word-limit',
          text: {
            es: 'Un máximo de palabras, para que no dé detalles',
            en: 'A word limit, so it doesn’t add details',
          },
          correct: false,
          why: {
            es: '«Sus tres camisas están listas» tiene cinco palabras y el mismo error. Acortar el mensaje no trae el dato.',
            en: '“Your three shirts are ready” is five words long and has the same mistake. A shorter message doesn’t supply the fact.',
          },
        },
      ],
    },
    {
      id: 'practice-do-not-invent',
      type: 'single',
      objective: 'rewrite-prompt-so-model',
      prompt: {
        es: 'Un modelo pasa a una tabla las reservas que llegan por correo al camping de Zoe. Si el correo no dice cuántas personas son, escribe 2. Zoe agregó «No invente datos» y el 2 sigue apareciendo. ¿Qué conviene probar?',
        en: 'A model takes the reservations that Zoe’s campground gets by email and puts them in a table. If the email doesn’t say how many people are coming, it writes 2. Zoe added “Don’t make things up”, and the 2 keeps appearing. What should she try?',
      },
      hint: {
        es: 'La prohibición ya está. Falta decir qué poner en esa casilla.',
        en: 'The ban is already there. The prompt still doesn’t say what to put in that cell.',
      },
      options: [
        {
          id: 'give-a-way-out',
          text: {
            es: 'Pedir que escriba «preguntar al cliente» si el correo no lo dice',
            en: 'Telling it to write “ask the customer” if the email doesn’t say',
          },
          correct: true,
          why: {
            es: 'Ahora el modelo sabe qué hacer con la casilla. Zoe ve además a qué clientes tiene que escribirles.',
            en: 'Now the model knows what to do with the cell. Zoe also sees which customers she has to write to.',
          },
        },
        {
          id: 'repeat-the-ban',
          text: {
            es: 'Repetir «No invente datos» al comienzo y al final del prompt',
            en: 'Repeating “Don’t make things up” at the start and end of the prompt',
          },
          correct: false,
          why: {
            es: 'La misma prohibición, dos veces, sigue sin decir qué escribir. Gasta más tokens y deja la casilla igual.',
            en: 'The same ban twice still doesn’t say what to write. It uses more tokens and leaves the cell as it was.',
          },
        },
        {
          id: 'demand-full-table',
          text: {
            es: 'Exigir que ninguna casilla de la tabla quede sin un número',
            en: 'Requiring that no cell in the table be left without a number',
          },
          correct: false,
          why: {
            es: 'Eso obliga al modelo a poner un número que el correo no trae. Es lo contrario de lo que Zoe necesita.',
            en: 'That forces the model to put in a number the email doesn’t have. It is the opposite of what Zoe needs.',
          },
        },
        {
          id: 'lower-temperature',
          text: {
            es: 'Bajar la temperatura, para que el número deje de variar',
            en: 'Lowering the temperature, so the number stops varying',
          },
          correct: false,
          why: {
            es: 'El número ya es siempre 2. Respuestas más parecidas entre sí no traen el dato que falta.',
            en: 'The number is already always 2. Answers that are more alike don’t supply the missing fact.',
          },
        },
      ],
    },
    {
      id: 'practice-other-complaints',
      type: 'single',
      objective: 'compare-two-versions-prompt',
      prompt: {
        es: 'Valeria cambia una frase del prompt con el que responde reclamos. Probó la versión vieja con cinco reclamos breves y la nueva con otros cinco, largos y enredados. Con la nueva, las respuestas salen peor. ¿Qué puede concluir?',
        en: 'Valeria changes one sentence in the prompt she uses to answer complaints. She tested the old version on five short complaints and the new one on five others, long and tangled. With the new one, the answers are worse. What can she conclude?',
      },
      hint: {
        es: 'Compare los reclamos que recibió cada versión.',
        en: 'Compare the complaints each version received.',
      },
      options: [
        {
          id: 'nothing-yet',
          text: {
            es: 'Nada todavía, porque también cambiaron los reclamos',
            en: 'Nothing yet, because the complaints changed too',
          },
          correct: true,
          why: {
            es: 'Los reclamos largos quizá eran más difíciles para las dos versiones. Valeria tiene que enviar los mismos diez con cada una.',
            en: 'The long complaints may have been harder for both versions. Valeria has to send the same ten with each one.',
          },
        },
        {
          id: 'bad-change',
          text: {
            es: 'Que la frase nueva empeoró el prompt',
            en: 'That the new sentence made the prompt worse',
          },
          correct: false,
          why: {
            es: 'Puede ser, pero esta prueba no lo muestra. La frase nueva pudo incluso ayudar con unos reclamos difíciles.',
            en: 'It may have, but this test doesn’t show it. The new sentence may even have helped with some hard complaints.',
          },
        },
        {
          id: 'old-for-long',
          text: {
            es: 'Que la versión vieja responde mejor los reclamos largos',
            en: 'That the old version answers long complaints better',
          },
          correct: false,
          why: {
            es: 'La versión vieja nunca recibió un reclamo largo, así que nadie sabe cómo lo respondería.',
            en: 'The old version never got a long complaint, so nobody knows how it would answer one.',
          },
        },
        {
          id: 'two-prompts-needed',
          text: {
            es: 'Que necesita un prompt para reclamos cortos y otro para largos',
            en: 'That she needs one prompt for short complaints and another for long ones',
          },
          correct: false,
          why: {
            es: 'Antes hay que saber si la frase nueva ayuda o estorba. Eso se ve con los mismos casos en las dos versiones.',
            en: 'First she has to find out whether the new sentence helps or hurts. That shows when both versions get the same cases.',
          },
        },
      ],
    },
    {
      id: 'practice-only-the-prompt',
      type: 'multiple',
      objective: 'tell-prompt-fixes-inference',
      prompt: {
        es: 'Yamile tiene una panadería, y un modelo escribe los mensajes para sus clientes. ¿Qué dos mejoras solo puede conseguir si cambia el prompt, porque ningún parámetro las da? Elija dos.',
        en: 'Yamile runs a bakery, and a model writes the messages to her customers. Which two improvements can she get only by changing the prompt, because no parameter gives them? Choose two.',
      },
      hint: {
        es: 'Los parámetros cambian qué tan variada o larga es la respuesta.',
        en: 'Parameters change how varied or how long the answer is.',
      },
      options: [
        {
          id: 'holiday-hours',
          text: {
            es: 'Que digan el horario de los feriados',
            en: 'Giving the holiday hours',
          },
          correct: true,
          why: {
            es: 'El horario es un dato de la panadería. Si no está en el prompt, el modelo lo omite o lo inventa.',
            en: 'The hours are a fact about the bakery. If they aren’t in the prompt, the model leaves them out or makes them up.',
          },
        },
        {
          id: 'name-first',
          text: {
            es: 'Que empiecen por el nombre del cliente',
            en: 'Starting with the customer’s name',
          },
          correct: true,
          why: {
            es: 'El orden del mensaje se pide en el formato de salida. El nombre va con los datos de entrada.',
            en: 'You ask for the order of the message in the output format. The name goes with the input data.',
          },
        },
        {
          id: 'more-alike',
          text: {
            es: 'Que se parezcan más de un día a otro',
            en: 'Being more alike from one day to the next',
          },
          correct: false,
          why: {
            es: 'Una temperatura más baja consigue eso, en los modelos que la aceptan.',
            en: 'A lower temperature does that, on models that accept it.',
          },
        },
        {
          id: 'more-varied',
          text: {
            es: 'Que usen palabras más variadas',
            en: 'Using more varied words',
          },
          correct: false,
          why: {
            es: 'Una temperatura más alta da más variedad. Con más variedad también conviene revisar más.',
            en: 'A higher temperature gives more variety. With more variety, it also pays to check more.',
          },
        },
        {
          id: 'token-cap',
          text: {
            es: 'Que no pasen de 100 tokens',
            en: 'Never going over 100 tokens',
          },
          correct: false,
          why: {
            es: 'Para eso está el máximo de tokens de salida. Puede cortar una frase a la mitad, así que pida también un mensaje corto.',
            en: 'The maximum number of output tokens is for that. It can cut a sentence in half, so ask for a short message as well.',
          },
        },
      ],
    },
    {
      id: 'practice-new-request',
      type: 'single',
      objective: 'tell-prompt-fixes-inference',
      prompt: {
        es: 'El lunes, Wilson le escribe al modelo que su lavandería cierra los miércoles. El martes empieza una conversación nueva, pide un anuncio y lee: «Abierto todos los días». ¿Qué pasó?',
        en: 'On Monday, Wilson tells the model that his laundry service closes on Wednesdays. On Tuesday he starts a new chat, asks for an ad and reads: “Open every day”. What happened?',
      },
      hint: {
        es: 'Piense en qué texto recibió el modelo el martes.',
        en: 'Think about what text the model received on Tuesday.',
      },
      options: [
        {
          id: 'not-in-the-prompt',
          text: {
            es: 'El prompt del martes no incluía el día de cierre.',
            en: 'Tuesday’s prompt didn’t include the closing day.',
          },
          correct: true,
          why: {
            es: 'El modelo trabaja con lo que trae cada solicitud. Wilson tiene que incluir el día de cierre en cada prompt que lo necesite.',
            en: 'The model works with what each request brings. Wilson has to include the closing day in every prompt that needs it.',
          },
        },
        {
          id: 'needs-more-corrections',
          text: {
            es: 'El modelo aprende un dato después de leerlo varias veces.',
            en: 'The model learns a fact after reading it several times.',
          },
          correct: false,
          why: {
            es: 'Leer un prompt no cambia el modelo. Aunque Wilson lo repita diez días, una conversación nueva empieza sin ese dato.',
            en: 'Reading a prompt doesn’t change the model. Even if Wilson repeats it for ten days, a new chat starts without that fact.',
          },
        },
        {
          id: 'temperature-erased',
          text: {
            es: 'Una temperatura alta borró lo que Wilson escribió el lunes.',
            en: 'A high temperature erased what Wilson wrote on Monday.',
          },
          correct: false,
          why: {
            es: 'La temperatura cambia qué tan variada es una respuesta. No guarda ni borra solicitudes.',
            en: 'Temperature changes how varied an answer is. It doesn’t keep or erase requests.',
          },
        },
        {
          id: 'cut-before',
          text: {
            es: 'El anuncio se cortó antes de decirlo.',
            en: 'The ad was cut off before saying so.',
          },
          correct: false,
          why: {
            es: 'Un anuncio que llega al máximo de tokens queda a medias. Este terminó, y afirma algo falso.',
            en: 'An ad that reaches the maximum number of tokens is left unfinished. This one is finished, and it says something false.',
          },
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'quiz-pool-sign',
      type: 'multiple',
      objective: 'identify-prompt-instruction-context',
      prompt: {
        es: 'Una piscina pública envía este prompt: «Traduzca al inglés este letrero: “El piso está mojado”. Escriba todo en mayúsculas». ¿Qué dos partes lleva, además de la instrucción? Elija dos.',
        en: 'A public swimming pool sends this prompt: “Translate this sign into Spanish: ‘The floor is wet’. Write everything in capital letters.” Which two parts does it have, besides the instruction? Choose two.',
      },
      options: [
        {
          id: 'input-data',
          text: { es: 'Datos de entrada', en: 'Input data' },
          correct: true,
          why: {
            es: 'El texto del letrero es el material de la tarea. Sin él, no hay nada que traducir.',
            en: 'The text of the sign is the material for the task. Without it, there is nothing to translate.',
          },
        },
        {
          id: 'output-format',
          text: { es: 'Formato de salida', en: 'Output format' },
          correct: true,
          why: {
            es: '«Escriba todo en mayúsculas» dice cómo debe quedar la traducción.',
            en: '“Write everything in capital letters” says what the translation should look like.',
          },
        },
        {
          id: 'example',
          text: { es: 'Un ejemplo', en: 'An example' },
          correct: false,
          why: {
            es: 'Un ejemplo sería otro letrero ya traducido, para mostrar el resultado que se busca.',
            en: 'An example would be another sign already translated, to show the result they want.',
          },
        },
        {
          id: 'negative-prompt',
          text: { es: 'Un prompt negativo', en: 'A negative prompt' },
          correct: false,
          why: {
            es: 'Un prompt negativo diría qué no debe aparecer, por ejemplo: «No agregue signos de exclamación».',
            en: 'A negative prompt would say what must not appear, for example: “Do not add exclamation marks.”',
          },
        },
        {
          id: 'context',
          text: { es: 'Contexto de la tarea', en: 'Context for the task' },
          correct: false,
          why: {
            es: 'El contexto ayudaría a entender la tarea. Podría decir que el letrero va junto a la piscina de los niños.',
            en: 'Context would help the model understand the task. It could say that the sign goes next to the children’s pool.',
          },
        },
      ],
    },
    {
      id: 'quiz-book-club',
      type: 'single',
      objective: 'choose-part-add-mistake',
      prompt: {
        es: 'Un club de lectura pide la invitación de mayo. El prompt lleva la instrucción y, como ejemplo, la invitación de abril. El texto sale con la estructura correcta, pero con el libro y la fecha de abril. ¿Qué conviene agregar?',
        en: 'A book club asks for its May invitation. The prompt has the instruction and, as an example, the April invitation. The text comes out with the right structure but with April’s book and date. What should the club add?',
      },
      options: [
        {
          id: 'may-facts',
          text: {
            es: 'El libro, la fecha y el lugar de la reunión de mayo',
            en: 'The book, the date and the place of the May meeting',
          },
          correct: true,
          why: {
            es: 'Los únicos datos a la vista eran los de abril, y el modelo los copió. Con los de mayo en el prompt, el ejemplo queda para mostrar la estructura.',
            en: 'The only facts in view were April’s, and the model copied them. With May’s facts in the prompt, the example is left to show the structure.',
          },
        },
        {
          id: 'more-examples',
          text: {
            es: 'Las invitaciones de febrero y marzo, como otros ejemplos',
            en: 'The February and March invitations, as further examples',
          },
          correct: false,
          why: {
            es: 'Mostrarían una estructura que ya sale bien. También traerían otros dos libros y otras dos fechas que el modelo puede copiar.',
            en: 'They would show a structure that already comes out right. They would also bring two more books and two more dates for the model to copy.',
          },
        },
        {
          id: 'warmer-tone',
          text: {
            es: 'Una instrucción que pida un tono más alegre y cercano',
            en: 'An instruction that asks for a warmer, more cheerful tone',
          },
          correct: false,
          why: {
            es: 'Cambiaría las palabras y dejaría la fecha de abril. El error está en los datos.',
            en: 'It would change the words and leave April’s date. The mistake is in the facts.',
          },
        },
        {
          id: 'shorter-text',
          text: {
            es: 'Un límite de 50 palabras para el texto de la invitación',
            en: 'A limit of 50 words for the text of the invitation',
          },
          correct: false,
          why: {
            es: 'Una invitación más corta puede seguir diciendo abril. El largo es parte del formato de salida y no trae datos.',
            en: 'A shorter invitation can still say April. Length is part of the output format and doesn’t supply facts.',
          },
        },
      ],
    },
    {
      id: 'quiz-fair-poster',
      type: 'single',
      objective: 'choose-part-add-mistake',
      prompt: {
        es: 'Una feria de libros hace su cartel con un modelo de imágenes. Las ilustraciones gustan, pero casi todas traen letras sin sentido. El modelo tiene un campo para el prompt negativo. ¿Qué conviene escribir ahí?',
        en: 'A book fair makes its poster with an image model. People like the illustrations, but almost all of them have meaningless lettering. The model has a field for the negative prompt. What should go in it?',
      },
      options: [
        {
          id: 'lettering',
          text: {
            es: '«letras, palabras sueltas, números, firmas»',
            en: '“lettering, stray words, numbers, signatures”',
          },
          correct: true,
          why: {
            es: 'Ese campo recibe las cosas que no deben salir. Basta con nombrarlas, porque el campo ya dice que hay que evitarlas.',
            en: 'That field takes the things that must not appear. Naming them is enough, because the field already says to avoid them.',
          },
        },
        {
          id: 'correct-lettering',
          text: {
            es: '«un cartel con letras bien escritas»',
            en: '“a poster with correct lettering”',
          },
          correct: false,
          why: {
            es: 'Eso describe algo que la feria sí quiere ver, y su lugar es el prompt principal. En este campo pediría evitar el cartel.',
            en: 'That describes something the fair does want to see, and its place is the main prompt. In this field it would ask the model to avoid the poster.',
          },
        },
        {
          id: 'wanted-scene',
          text: {
            es: '«lectores, libros, una plaza con árboles»',
            en: '“readers, books, a square with trees”',
          },
          correct: false,
          why: {
            es: 'Son las cosas que la feria quiere en la imagen. En el campo negativo, el modelo intentaría dejarlas fuera.',
            en: 'Those are the things the fair wants in the picture. In the negative field, the model would try to leave them out.',
          },
        },
        {
          id: 'good-quality',
          text: {
            es: '«una imagen limpia y de buena calidad»',
            en: '“a clean, good-quality image”',
          },
          correct: false,
          why: {
            es: 'Nombra una virtud, y este campo es para lo que la feria quiere evitar. Tampoco menciona las letras, que son el problema.',
            en: 'It names something good, and this field is for what the fair wants to avoid. It doesn’t mention the lettering either, which is the problem.',
          },
        },
      ],
    },
    {
      id: 'quiz-allergy-field',
      type: 'single',
      objective: 'rewrite-prompt-so-model',
      prompt: {
        es: 'Un modelo pasa a una ficha las notas de enfermería de una clínica. Escribe «Alergias: ninguna» si la nota dice que el paciente no tiene, y también si la nota no habla del tema. ¿Qué instrucción le muestra a la clínica a qué pacientes falta preguntarles?',
        en: 'A model turns a clinic’s nursing notes into patient forms. It writes “Allergies: none” if the note says the patient has none, and also if the note doesn’t mention the subject. Which instruction shows the clinic which patients it still has to ask?',
      },
      options: [
        {
          id: 'not-recorded',
          text: {
            es: '«Si la nota no habla de alergias, escriba “no consta”».',
            en: '“If the note doesn’t mention allergies, write ‘not recorded’.”',
          },
          correct: true,
          why: {
            es: '«No consta» marca las fichas a las que les falta el dato. «Ninguna» queda para quien de verdad contestó que no tiene alergias.',
            en: '“Not recorded” marks the forms where the fact is missing. “None” is left for patients who did say they have no allergies.',
          },
        },
        {
          id: 'hides-the-answer',
          text: {
            es: '«Si el paciente no tiene alergias, escriba “no consta”».',
            en: '“If the patient has no allergies, write ‘not recorded’.”',
          },
          correct: false,
          why: {
            es: 'Ahí la nota sí trae el dato, y esta frase lo quita de la ficha. Cuando la nota no dice nada, «ninguna» seguiría apareciendo.',
            en: 'In that case the note does give the fact, and this sentence takes it off the form. When the note says nothing, “none” would keep appearing.',
          },
        },
        {
          id: 'other-words',
          text: {
            es: '«Si la nota no habla de alergias, escriba “sin alergias”».',
            en: '“If the note doesn’t mention allergies, write ‘allergy-free’.”',
          },
          correct: false,
          why: {
            es: 'Dice lo mismo que «ninguna» con otras palabras. Quien lea la ficha creerá que alguien lo comprobó.',
            en: 'It says the same as “none” in other words. Whoever reads the form will think someone checked.',
          },
        },
        {
          id: 'list-each-one',
          text: {
            es: '«Si el paciente tiene alergias, escríbalas una por una».',
            en: '“If the patient has allergies, list them one by one.”',
          },
          correct: false,
          why: {
            es: 'Eso ordena las fichas de quienes tienen alergias. Los demás pacientes seguirían con «ninguna», también aquellos a quienes nadie les preguntó.',
            en: 'That tidies the forms of patients who have allergies. The rest would still say “none”, even for patients nobody asked.',
          },
        },
      ],
    },
    {
      id: 'quiz-property-ads',
      type: 'single',
      objective: 'rewrite-prompt-so-model',
      prompt: {
        es: 'Una inmobiliaria agrega a su prompt «Si falta un dato, escriba “por confirmar”». Un empleado propone publicar los anuncios sin leerlos. ¿Qué conviene responderle?',
        en: 'A real estate agency adds “If a fact is missing, write ‘to be confirmed’” to its prompt. An employee suggests posting the ads without reading them. What is the best reply?',
      },
      options: [
        {
          id: 'read-them-all',
          text: {
            es: 'Hay que leerlos todos, porque la frase solo baja el riesgo.',
            en: 'Read them all, because the sentence only lowers the risk.',
          },
          correct: true,
          why: {
            es: 'El modelo puede escribir un precio equivocado sin marcarlo. Alguien tiene que comparar cada anuncio con los datos de la propiedad.',
            en: 'The model can write a wrong price without flagging it. Someone has to check each ad against the facts about the property.',
          },
        },
        {
          id: 'post-them-all',
          text: {
            es: 'Se pueden publicar, porque el modelo ya tiene prohibido inventar datos.',
            en: 'Go ahead and post, because the model is now forbidden to make up facts.',
          },
          correct: false,
          why: {
            es: 'La frase es algo que la inmobiliaria le pide al modelo, y el modelo puede no cumplirla. También puede no notar que falta un dato.',
            en: 'The sentence is something the agency asks of the model, and the model may not do it. It may also fail to notice that a fact is missing.',
          },
        },
        {
          id: 'read-the-flagged',
          text: {
            es: 'Basta con leer los que digan «por confirmar», que son los incompletos.',
            en: 'Read just the ones that say “to be confirmed”, which are the incomplete ones.',
          },
          correct: false,
          why: {
            es: 'Un dato inventado no trae aviso y se lee igual que uno verdadero. Un anuncio sin huecos también puede tener uno.',
            en: 'A made-up fact carries no warning and reads the same as a true one. An ad with no gaps can have one too.',
          },
        },
        {
          id: 'lower-temperature',
          text: {
            es: 'Se pueden publicar si la temperatura está en 0.',
            en: 'Go ahead and post if the temperature is at 0.',
          },
          correct: false,
          why: {
            es: 'Una temperatura baja hace los anuncios más parecidos entre sí. Un precio falso puede salir igual todas las veces.',
            en: 'A low temperature makes the ads more alike. A false price can come out the same every time.',
          },
        },
      ],
    },
    {
      id: 'quiz-shoe-repair',
      type: 'single',
      objective: 'compare-two-versions-prompt',
      prompt: {
        es: 'Un taller de calzado corrigió su prompt muchas veces, siempre con los mismos cinco reclamos, hasta que las cinco respuestas salieron bien. ¿Qué prueba le falta antes de usarlo con sus clientes?',
        en: 'A shoe repair shop corrected its prompt many times, always with the same five complaints, until all five answers came out right. Which test should the shop still run before using the prompt with customers?',
      },
      options: [
        {
          id: 'unused-complaints',
          text: {
            es: 'Enviar otros reclamos que no usó durante las correcciones',
            en: 'Sending other complaints that it didn’t use while correcting',
          },
          correct: true,
          why: {
            es: 'El prompt pudo quedar hecho a la medida de esos cinco. Con reclamos que no usó, el taller ve si también funciona con lo que traigan los clientes.',
            en: 'The prompt may only suit those five. With complaints it hasn’t used, the shop sees whether it also works on what customers bring in.',
          },
        },
        {
          id: 'same-five-again',
          text: {
            es: 'Enviar los mismos cinco reclamos otras diez veces seguidas',
            en: 'Sending the same five complaints another ten times in a row',
          },
          correct: false,
          why: {
            es: 'Repetirlos muestra si las respuestas varían. No dice nada de un reclamo distinto.',
            en: 'Repeating them shows whether the answers vary. It says nothing about a different complaint.',
          },
        },
        {
          id: 'ask-the-model',
          text: {
            es: 'Preguntarle al modelo si el prompt ya está listo para usarse',
            en: 'Asking the model whether the prompt is ready to be used',
          },
          correct: false,
          why: {
            es: 'El modelo puede decir que sí con mucha seguridad. La prueba está en las respuestas a casos nuevos.',
            en: 'The model can say yes with great confidence. The evidence is in the answers to new cases.',
          },
        },
        {
          id: 'change-everything',
          text: {
            es: 'Cambiar el largo y el ejemplo a la vez para ver si resiste',
            en: 'Changing the length and the example together to see if it holds up',
          },
          correct: false,
          why: {
            es: 'Eso produce otro prompt, sin probar. Además, con dos cambios juntos no sabría cuál afectó las respuestas.',
            en: 'That makes another prompt, still untested. And with two changes together, the shop wouldn’t know which one affected the answers.',
          },
        },
      ],
    },
    {
      id: 'quiz-catering-test',
      type: 'multiple',
      objective: 'compare-two-versions-prompt',
      prompt: {
        es: 'Una empresa de banquetes quiere saber si su prompt escribe mejores propuestas cuando lleva un ejemplo. ¿Qué dos cosas hacen que la comparación sea justa? Elija dos.',
        en: 'A catering company wants to know whether its prompt writes better proposals when it has an example. Which two things make the comparison fair? Choose two.',
      },
      options: [
        {
          id: 'same-clients',
          text: {
            es: 'Enviar los mismos pedidos de clientes con las dos versiones',
            en: 'Sending the same client orders with both versions',
          },
          correct: true,
          why: {
            es: 'Si los casos son iguales, una propuesta mejor no se explica por un pedido más fácil.',
            en: 'If the cases are the same, an easier order can’t explain a better proposal.',
          },
        },
        {
          id: 'only-the-example',
          text: {
            es: 'Dejar igual todo el prompt, salvo el ejemplo que se agrega',
            en: 'Leaving the whole prompt the same, except for the added example',
          },
          correct: true,
          why: {
            es: 'Con un solo cambio, la empresa puede atribuirle al ejemplo la diferencia entre las respuestas.',
            en: 'With only one change, the company can put the difference between the answers down to the example.',
          },
        },
        {
          id: 'best-cases',
          text: {
            es: 'Elegir para cada versión los pedidos que mejor le quedan',
            en: 'Choosing for each version the orders that suit it best',
          },
          correct: false,
          why: {
            es: 'Cada versión respondería casos distintos, y los dos resultados parecerían buenos.',
            en: 'Each version would answer different cases, and both results would look good.',
          },
        },
        {
          id: 'new-model-too',
          text: {
            es: 'Usar un modelo más nuevo con la versión que lleva ejemplo',
            en: 'Using a newer model with the version that has the example',
          },
          correct: false,
          why: {
            es: 'Cambiarían el prompt y el modelo. Una propuesta mejor podría deberse a cualquiera de los dos.',
            en: 'Both the prompt and the model would change. A better proposal could come from either one.',
          },
        },
        {
          id: 'shorter-as-well',
          text: {
            es: 'Acortar la instrucción cuando se agrega el ejemplo',
            en: 'Shortening the instruction when the example goes in',
          },
          correct: false,
          why: {
            es: 'Son dos cambios en el mismo prompt. La instrucción más corta necesita su propia prueba.',
            en: 'That is two changes in the same prompt. The shorter instruction needs a test of its own.',
          },
        },
      ],
    },
    {
      id: 'quiz-cable-car',
      type: 'single',
      objective: 'tell-prompt-fixes-inference',
      prompt: {
        es: 'El asistente de un teleférico daba cada vez un precio distinto para el mismo boleto, y todos eran falsos. El equipo bajó la temperatura. Ahora da siempre el mismo precio, también falso. ¿Qué falta hacer?',
        en: 'A cable car company’s assistant gave a different price for the same ticket each time, and all of them were false. The team lowered the temperature. Now it always gives the same price, and that one is false too. What is left to do?',
      },
      options: [
        {
          id: 'price-in-prompt',
          text: {
            es: 'Poner el precio vigente en el prompt',
            en: 'Put the current price in the prompt',
          },
          correct: true,
          why: {
            es: 'La temperatura hizo las respuestas más parecidas. El modelo seguía sin tener el precio, y ese dato solo puede venir de la empresa.',
            en: 'The temperature made the answers more alike. The model still didn’t have the price, and that fact can only come from the company.',
          },
        },
        {
          id: 'lower-still',
          text: {
            es: 'Bajar todavía más la temperatura',
            en: 'Lower the temperature even further',
          },
          correct: false,
          why: {
            es: 'Las respuestas ya son iguales. Menos variación no convierte un precio inventado en el verdadero.',
            en: 'The answers are already the same. Less variation doesn’t turn a made-up price into the true one.',
          },
        },
        {
          id: 'raise-output',
          text: {
            es: 'Subir el máximo de tokens de salida',
            en: 'Raise the maximum number of output tokens',
          },
          correct: false,
          why: {
            es: 'Daría espacio para una respuesta más larga. El precio cabía, y era falso.',
            en: 'It would make room for a longer answer. The price did fit, and it was false.',
          },
        },
        {
          id: 'repeat-question',
          text: {
            es: 'Hacer la pregunta hasta que el modelo acierte',
            en: 'Ask the question until the model gets it right',
          },
          correct: false,
          why: {
            es: 'El modelo no aprende de una solicitud a otra. Si acertara por casualidad, la siguiente respuesta podría volver a fallar.',
            en: 'The model doesn’t learn from one request to the next. If it got it right by chance, the next answer could be wrong again.',
          },
        },
      ],
    },
  ],
  flashcards: [
    {
      id: 'card-gap',
      front: {
        es: '¿Qué hace un modelo con un dato que el prompt no trae?',
        en: 'What does a model do with a fact the prompt doesn’t give?',
      },
      back: {
        es: 'Puede completarlo con algo probable. Suena igual que un dato verdadero.',
        en: 'It may fill it in with something likely. It sounds the same as a true fact.',
      },
    },
    {
      id: 'card-parts',
      front: {
        es: '¿Qué partes puede tener un prompt?',
        en: 'What parts can a prompt have?',
      },
      back: {
        es: 'Instrucción, datos de entrada, contexto, ejemplos y formato de salida. Use las que mejoren la respuesta.',
        en: 'Instruction, input data, context, examples and output format. Use the ones that make the answer better.',
      },
    },
    {
      id: 'card-instruction-or-data',
      front: {
        es: '«Resuma este correo», y debajo el correo. ¿Qué es cada parte?',
        en: '“Summarize this email”, with the email below. What is each part?',
      },
      back: {
        es: '«Resuma este correo» es la instrucción. El correo son los datos de entrada.',
        en: '“Summarize this email” is the instruction. The email is the input data.',
      },
    },
    {
      id: 'card-negative',
      front: {
        es: '¿Qué es un prompt negativo?',
        en: 'What is a negative prompt?',
      },
      back: {
        es: 'La indicación de lo que no debe aparecer, como «No agregue disculpas». Diga también qué quiere.',
        en: 'A statement of what must not appear, such as “Do not add apologies”. Say what you do want as well.',
      },
    },
    {
      id: 'card-specific',
      front: {
        es: '¿Qué quiere decir que un prompt sea específico y conciso?',
        en: 'What does it mean for a prompt to be specific and concise?',
      },
      back: {
        es: 'Que dice justo lo que la tarea necesita, sin dejar dudas y sin texto que sobre.',
        en: 'It says exactly what the task needs, with no room for doubt and nothing extra.',
      },
    },
    {
      id: 'card-way-out',
      front: {
        es: '¿Cómo baja el riesgo de que el modelo invente un dato que falta?',
        en: 'How do you lower the risk of the model making up a missing fact?',
      },
      back: {
        es: 'Dígale qué escribir en ese caso, por ejemplo «por confirmar». Después compare la respuesta con los datos.',
        en: 'Tell it what to write in that case, for example “to be confirmed”. Then check the answer against the facts.',
      },
    },
    {
      id: 'card-compare',
      front: {
        es: '¿Cómo se comparan dos versiones de un prompt?',
        en: 'How do you compare two versions of a prompt?',
      },
      back: {
        es: 'Cambie una sola cosa y use los mismos casos, un par de veces cada uno. Guarde uno sin usar para el final.',
        en: 'Change one thing and use the same cases, a couple of times each. Keep one unused for the end.',
      },
    },
    {
      id: 'card-temperature',
      front: {
        es: 'El modelo da un dato falso. ¿Sirve bajar la temperatura?',
        en: 'The model gives a false fact. Does lowering the temperature help?',
      },
      back: {
        es: 'No trae el dato. Las respuestas se parecen más entre sí y pueden repetir el mismo error. Ponga el dato en el prompt.',
        en: 'It doesn’t supply the fact. The answers are more alike and can repeat the same mistake. Put the fact in the prompt.',
      },
    },
  ],
}
