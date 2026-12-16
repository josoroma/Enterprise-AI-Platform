import type { Lesson } from '@/lib/content/schema'

export const WHAT_IS_AI: Lesson = {
  id: 'what-is-ai',
  title: {
    es: 'La IA es más que los chatbots',
    en: 'AI is more than chatbots',
  },
  summary: {
    es: 'Acompañe a Nayeli en la recepción de una clínica veterinaria donde a todos los programas les dicen «la IA». Al terminar podrá mirar un sistema y decir qué clase de IA es, o por qué no lo es.',
    en: 'Join Nayeli at the front desk of a veterinary clinic where every program gets called “the AI”. By the end you’ll be able to look at a system and say what kind of AI it is, or why it isn’t AI at all.',
  },
  minutes: 30,
  reviewed: '2026-12-15',
  objectives: [
    {
      id: 'place-system',
      text: {
        es: 'Clasificar un sistema como programa común, IA, machine learning, aprendizaje profundo o IA generativa.',
        en: 'Classify a system as an ordinary program, AI, machine learning, deep learning or generative AI.',
      },
      tasks: ['1.1'],
      sections: ['one-clinic', 'rings-inside-rings'],
    },
    {
      id: 'compare-fields',
      text: {
        es: 'Comparar en qué se parecen y en qué se diferencian la IA, el machine learning, el aprendizaje profundo y la IA generativa.',
        en: 'Compare how AI, machine learning, deep learning and generative AI are alike and how they differ.',
      },
      tasks: ['1.1'],
      sections: ['rings-inside-rings', 'two-questions'],
    },
    {
      id: 'recognize-tasks',
      text: {
        es: 'Reconocer cuándo una tarea es de visión artificial y cuándo es de procesamiento de lenguaje natural.',
        en: 'Recognize when a task is computer vision and when it is natural language processing.',
      },
      tasks: ['1.1'],
      sections: ['tasks-not-rings'],
    },
    {
      id: 'separate-agentic',
      text: {
        es: 'Distinguir un sistema que genera una respuesta de uno agéntico, que elige y ejecuta pasos.',
        en: 'Tell apart a system that generates an answer and an agentic one, which chooses and carries out steps.',
      },
      tasks: ['1.1'],
      sections: ['agents-act', 'two-questions'],
    },
  ],
  sections: [
    {
      id: 'one-clinic',
      title: {
        es: 'En una misma clínica hay varias clases de IA',
        en: 'One clinic uses several kinds of AI',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Nayeli atiende la recepción de una clínica veterinaria en Oaxaca, México. Un gato que llegó más tarde entra a consulta antes que un perro, y el dueño del perro pregunta: «¿Eso lo decidió una inteligencia artificial?». Nayeli no sabe qué contestarle.',
            en: 'Nayeli works at the front desk of a veterinary clinic in Oaxaca, Mexico. A cat that arrived later is seen before a dog, and the dog’s owner asks her, “Did an AI decide that?” Nayeli doesn’t know what to tell him.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La clínica usa ocho programas y a todos les dicen «la IA», igual que al chatbot con el que Nayeli conversa en su teléfono. Uno ordena las urgencias, otro envía recordatorios y otro le escribe a cada dueño un resumen de la consulta. Como no se hicieron igual, tampoco fallan igual.',
            en: 'The clinic uses eight programs, and people call all of them “the AI”, just like the chatbot Nayeli talks to on her phone. One ranks the urgent cases, another sends reminders, and another writes each owner a summary of the visit. They weren’t all made the same way, so they don’t all go wrong the same way.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La [[artificial-intelligence|inteligencia artificial]] (IA, o AI en inglés) reúne muchas técnicas para que una máquina haga tareas en las que una persona necesita criterio.[^ai-vs-machine-learning] Dentro de ella hay grupos más pequeños, uno adentro del otro. Esto distingue a cada uno:',
            en: '[[artificial-intelligence|Artificial intelligence]] (AI, or IA in Spanish) brings together many techniques for getting a machine to do tasks that take judgment when a person does them.[^ai-vs-machine-learning] Inside it there are smaller groups, one within another. This is what sets each one apart:',
          },
        },
        {
          kind: 'list',
          ordered: false,
          items: [
            {
              es: '**IA**: hace una tarea que pide criterio.',
              en: '**AI**: does a task that takes judgment.',
            },
            {
              es: '**Machine learning** (ML o aprendizaje automático): aprende de ejemplos.',
              en: '**Machine learning** (ML): learns from examples.',
            },
            {
              es: '**Aprendizaje profundo** (deep learning): usa una red neuronal (muchos cálculos pequeños conectados en capas) que tiene muchas capas.',
              en: '**Deep learning** (aprendizaje profundo): uses a neural network (many small calculations connected in layers) that has many layers.',
            },
            {
              es: '**IA generativa** (generative AI o GenAI): crea contenido nuevo.',
              en: '**Generative AI** (GenAI, or IA generativa): creates new content.',
            },
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'En el laboratorio, cada grupo es un círculo: ponga cada programa de la clínica en el más pequeño que le corresponda, como el resumen, que ya está en su lugar. Un programa que no es IA es un programa común y va afuera. Una pista: el aprendizaje profundo es más adecuado para imágenes, sonido y textos, y para los datos de una tabla suele bastar un programa más pequeño, que también aprende de ejemplos.[^deep-vs-machine-learning] Fíjese en cuál queda afuera y cuál es IA sin haber aprendido de ejemplos.',
            en: 'In the lab, each group is a circle: put each of the clinic’s programs in the smallest one it belongs to, like the summary, which is already in its place. A program that isn’t AI is an ordinary program, and it goes outside. A hint: deep learning is better suited to images, sound and text, and for data in a table, a smaller program that also learns from examples is usually enough.[^deep-vs-machine-learning] Notice which one stays outside and which one is AI without having learned from examples.',
          },
        },
        {
          kind: 'lab',
          lab: {
            id: 'sorting-tray',
            layout: 'rings',
            task: {
              es: 'Ponga cada programa en el círculo más pequeño que le corresponda, o afuera si no es IA.',
              en: 'Put each program in the smallest circle it belongs to, or outside if it is not AI.',
            },
            groups: [
              {
                id: 'ai',
                label: {
                  es: 'IA',
                  en: 'AI',
                },
                hint: {
                  es: 'Hace una tarea que pide criterio',
                  en: 'Does a task that takes judgment',
                },
              },
              {
                id: 'ml',
                label: {
                  es: 'Machine learning',
                  en: 'Machine learning',
                },
                hint: {
                  es: 'Aprende de ejemplos',
                  en: 'Learns from examples',
                },
              },
              {
                id: 'deep-learning',
                label: {
                  es: 'Aprendizaje profundo',
                  en: 'Deep learning',
                },
                hint: {
                  es: 'Usa redes de muchas capas',
                  en: 'Uses networks with many layers',
                },
              },
              {
                id: 'generative',
                label: {
                  es: 'IA generativa',
                  en: 'Generative AI',
                },
                hint: {
                  es: 'Crea contenido nuevo',
                  en: 'Creates new content',
                },
              },
            ],
            outside: {
              es: 'Programa común',
              en: 'Ordinary program',
            },
            cards: [
              {
                id: 'reminder',
                text: {
                  es: 'Envía un recordatorio 24 horas antes de cada cita',
                  en: 'Sends a reminder 24 hours before every appointment',
                },
                group: 'outside',
                reason: {
                  es: 'Sigue el reloj. No juzga, no predice y no crea nada.',
                  en: 'It follows the clock. It does not judge, predict or create anything.',
                },
                nearMisses: [
                  {
                    group: 'ai',
                    why: {
                      es: 'Solo mira la hora. No imita el criterio de nadie.',
                      en: 'It only reads the clock. It does not imitate anyone’s judgment.',
                    },
                  },
                ],
              },
              {
                id: 'triage-rules',
                text: {
                  es: 'Ordena las urgencias con 60 reglas que escribió la veterinaria',
                  en: 'Ranks urgent cases with 60 rules the vet wrote',
                },
                group: 'ai',
                reason: {
                  es: 'Imita el criterio de una experta con reglas escritas. Es IA, aunque no aprendió de ejemplos.',
                  en: 'It imitates an expert’s judgment with written rules. It is AI, although it did not learn from examples.',
                },
                nearMisses: [
                  {
                    group: 'outside',
                    why: {
                      es: 'Decidir qué urgencia va primero pide criterio, aunque el programa siga reglas.',
                      en: 'Deciding which urgent case goes first takes judgment, even if the program follows rules.',
                    },
                  },
                  {
                    group: 'ml',
                    why: {
                      es: 'Nadie le dio ejemplos: la veterinaria escribió las 60 reglas.',
                      en: 'Nobody gave it examples: the vet wrote the 60 rules.',
                    },
                  },
                ],
              },
              {
                id: 'no-shows',
                text: {
                  es: 'Estima qué citas se perderán, a partir de dos años de citas',
                  en: 'Estimates who will miss an appointment, from two years of appointments',
                },
                group: 'ml',
                reason: {
                  es: 'Aprendió de citas anteriores. Para una tabla de datos suele bastar un programa pequeño.',
                  en: 'It learned from past appointments. For a table of data, a small program is usually enough.',
                },
                nearMisses: [
                  {
                    group: 'outside',
                    why: {
                      es: 'Una persona necesitaría criterio para calcular quién va a faltar.',
                      en: 'A person would need judgment to work out who will not come.',
                    },
                  },
                  {
                    group: 'deep-learning',
                    why: {
                      es: 'Para una tabla suele bastar un programa pequeño, sin una red de capas.',
                      en: 'A small program is usually enough for a table, with no layered network.',
                    },
                  },
                ],
              },
              {
                id: 'client-groups',
                text: {
                  es: 'Forma grupos de clientes con visitas parecidas',
                  en: 'Groups clients with similar visits',
                },
                group: 'ml',
                reason: {
                  es: 'Sus ejemplos son visitas anteriores. Ninguna regla dice qué grupos hay.',
                  en: 'Its examples are past visits. No rule says what groups there are.',
                },
                nearMisses: [
                  {
                    group: 'outside',
                    why: {
                      es: 'Una persona necesitaría criterio para decidir qué clientes se parecen.',
                      en: 'A person would need judgment to decide which clients are alike.',
                    },
                  },
                  {
                    group: 'deep-learning',
                    why: {
                      es: 'Para comparar visitas suele bastar un programa pequeño, sin una red de capas.',
                      en: 'A small program is usually enough to compare visits, with no layered network.',
                    },
                  },
                ],
              },
              {
                id: 'x-ray',
                text: {
                  es: 'Señala en una radiografía las zonas que conviene revisar',
                  en: 'Marks the areas of an X-ray worth checking',
                },
                group: 'deep-learning',
                reason: {
                  es: 'Una red neuronal de muchas capas aprendió de miles de imágenes. Señala zonas; no crea nada.',
                  en: 'A neural network with many layers learned from thousands of images. It marks areas and creates nothing.',
                },
                nearMisses: [
                  {
                    group: 'outside',
                    why: {
                      es: 'Una persona necesitaría criterio para saber qué zonas revisar.',
                      en: 'A person would need judgment to know which areas to check.',
                    },
                  },
                  {
                    group: 'generative',
                    why: {
                      es: 'Marca zonas de una imagen que ya existía.',
                      en: 'It marks areas of an image that already existed.',
                    },
                  },
                ],
              },
              {
                id: 'dictation',
                text: {
                  es: 'Convierte en texto las notas de voz de la veterinaria',
                  en: 'Turns the vet’s voice notes into text',
                },
                group: 'deep-learning',
                reason: {
                  es: 'El reconocimiento de voz actual suele usar aprendizaje profundo. El resultado es lo que ella dijo.',
                  en: 'Speech recognition today usually uses deep learning. The result is what she said.',
                },
                nearMisses: [
                  {
                    group: 'outside',
                    why: {
                      es: 'Una persona tiene que entender lo que oye para escribirlo, y eso pide criterio.',
                      en: 'A person has to understand what they hear to write it down, and that takes judgment.',
                    },
                  },
                  {
                    group: 'generative',
                    why: {
                      es: 'El texto es lo que ella dijo. No hay nada nuevo.',
                      en: 'The text is what she said. Nothing in it is new.',
                    },
                  },
                ],
              },
              {
                id: 'summary',
                text: {
                  es: 'Redacta para el dueño un resumen de la consulta en palabras sencillas',
                  en: 'Writes the owner a summary of the visit in plain words',
                },
                group: 'generative',
                reason: {
                  es: 'Escribe un texto que antes no existía, a partir de las notas de la consulta.',
                  en: 'It writes a text that did not exist before, from the notes of the visit.',
                },
              },
              {
                id: 'poster',
                text: {
                  es: 'Dibuja un cartel para la campaña de vacunas',
                  en: 'Draws a poster for the vaccine campaign',
                },
                group: 'generative',
                reason: {
                  es: 'Crea una imagen nueva. La IA generativa también trabaja con imágenes.',
                  en: 'It creates a new image. Generative AI works with pictures too.',
                },
                nearMisses: [
                  {
                    group: 'outside',
                    why: {
                      es: 'Una persona necesitaría criterio para decidir qué dibujar.',
                      en: 'A person would need judgment to decide what to draw.',
                    },
                  },
                ],
              },
            ],
            example: 'summary',
            finding: {
              es: 'Cada programa de un círculo interior también está en todos los que lo rodean. Uno quedó afuera, y uno es IA sin haber aprendido de ejemplos.',
              en: 'A program in an inner circle is also inside every circle around it. One stayed outside, and one is AI without having learned from examples.',
            },
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Siete de los ocho programas son IA. Seis de esos siete aprendieron de ejemplos, cuatro usan aprendizaje profundo y dos crean contenido nuevo. Los números bajan porque cada grupo es una parte del anterior.',
            en: 'Seven of the eight programs are AI. Six of those seven learned from examples, four use deep learning, and two create new content. The numbers go down because each group is a part of the one before.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El recordatorio quedó afuera. Sigue una regla, igual que la lista de urgencias, pero la suya solo mira el reloj. La lista decide quién pasa primero, y para eso una persona necesita criterio. La frontera no siempre es tan clara. Cuando dude, piense qué tendría que saber una persona para hacer esa tarea.',
            en: 'The reminder stayed outside. It follows a rule, as the list of urgent cases does, but its rule only reads the clock. The list decides who goes first, and a person would need judgment for that. The line isn’t always that clear. When in doubt, think about what a person would need to know to do the task.',
          },
        },
      ],
    },
    {
      id: 'rings-inside-rings',
      title: {
        es: 'Cada campo está dentro de otro más amplio',
        en: 'Each field sits inside a wider one',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'La lista que hizo esperar al perro tiene 60 reglas que escribió la veterinaria, como «si al animal le cuesta respirar, pasa primero». Nadie le mostró ejemplos. Aun así es IA, porque imita las decisiones de una experta, y los sistemas de reglas son uno de los métodos de este campo.[^ai-vs-machine-learning] En los años ochenta ya eran conocidos algunos sistemas que imitaban las decisiones de un médico.[^what-is-ai]',
            en: 'The list that made the dog wait has 60 rules the vet wrote, such as “if the animal is struggling to breathe, it goes first”. Nobody showed it any examples. It is still AI, because it imitates an expert’s decisions, and rule-based systems are one of the methods in this field.[^ai-vs-machine-learning] Some systems that imitated a doctor’s decisions were already well known in the 1980s.[^what-is-ai]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Para predecir qué citas se van a perder, en cambio, nadie escribió reglas. Un programa revisó dos años de citas y encontró qué tenían en común las perdidas. Eso es [[machine-learning|machine learning]]: buscar patrones en datos anteriores y usarlos con casos nuevos.[^what-is-machine-learning] Lo que queda después de aprender de los ejemplos se llama [[model|modelo]] (model), y es lo que da las respuestas.',
            en: 'Nobody wrote any rules, though, for predicting which appointments will be missed. A program went through two years of appointments and found what the missed ones had in common. That is [[machine-learning|machine learning]]: finding patterns in past data and using them on new cases.[^what-is-machine-learning] What is left after learning from the examples is called a [[model|model]] (modelo), and it is what gives the answers.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Una radiografía no trae columnas que comparar, solo puntos grises. El programa que lee las radiografías es una [[neural-network|red neuronal]] (neural network): muchos cálculos pequeños organizados en capas, donde cada capa trabaja con lo que recibe de la anterior.[^what-is-neural-network] El machine learning que usa redes de muchas capas se llama [[deep-learning|aprendizaje profundo]].[^what-is-deep-learning]',
            en: 'An X-ray has no columns to compare, only gray dots. The program that reads X-rays is a [[neural-network|neural network]] (red neuronal): many small calculations arranged in layers, where each layer works with what the one before it passes on.[^what-is-neural-network] Machine learning that uses networks with many layers is called [[deep-learning|deep learning]].[^what-is-deep-learning]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El resumen para el dueño también sale de una red de muchas capas, pero el resultado es un texto que antes no existía. Por eso es [[generative-ai|IA generativa]], la que crea contenido nuevo, como textos, imágenes, videos o música.[^what-is-generative-ai] El resumen lo escribe un [[large-language-model|modelo de lenguaje de gran tamaño]] (large language model, LLM), que aprendió de una enorme cantidad de texto y puede leerlo y escribirlo.[^what-is-llm] El chatbot del teléfono de Nayeli está en este mismo círculo, el más pequeño.',
            en: 'The owner’s summary also comes out of a network with many layers, but the result is a text that didn’t exist before. That makes it [[generative-ai|generative AI]], the kind that creates new content, such as text, images, video or music.[^what-is-generative-ai] The summary is written by a [[large-language-model|large language model]] (LLM, modelo de lenguaje de gran tamaño), which learned from an enormous amount of text and can read and write it.[^what-is-llm] The chatbot on Nayeli’s phone is in this same circle, the smallest one.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Este curso prepara para un examen de Amazon Web Services (AWS), una empresa que vende servicios de computación por internet.[^what-is-cloud-computing] AWS describe la IA generativa como una forma muy avanzada de aprendizaje profundo,[^what-is-ai] que a su vez es una forma de machine learning. La relación va en un solo sentido: todo el machine learning es IA, pero no toda la IA es machine learning.[^ai-vs-machine-learning] Por eso un programa lleva también los nombres de los círculos que lo rodean, pero no los de adentro.',
            en: 'This course prepares you for an exam from Amazon Web Services (AWS), a company that sells computing services over the internet.[^what-is-cloud-computing] AWS describes generative AI as a very advanced form of deep learning,[^what-is-ai] which is itself a form of machine learning. The relationship only runs one way: all machine learning is AI, but not all AI is machine learning.[^ai-vs-machine-learning] So a program also goes by the names of the circles around it, but not by the names of the ones inside.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Los nombres que llevan cuatro programas de la clínica',
            en: 'The names four of the clinic’s programs go by',
          },
          columns: [
            {
              es: 'Programa',
              en: 'Program',
            },
            {
              es: 'Su círculo más pequeño',
              en: 'Its smallest circle',
            },
            {
              es: 'También es',
              en: 'It is also',
            },
          ],
          rows: [
            [
              {
                es: 'Lista de urgencias',
                en: 'List of urgent cases',
              },
              {
                es: 'IA',
                en: 'AI',
              },
              {
                es: 'Nada más',
                en: 'Nothing else',
              },
            ],
            [
              {
                es: 'Predicción de citas perdidas',
                en: 'Prediction of missed appointments',
              },
              {
                es: 'Machine learning',
                en: 'Machine learning',
              },
              {
                es: 'IA',
                en: 'AI',
              },
            ],
            [
              {
                es: 'Lector de radiografías',
                en: 'X-ray reader',
              },
              {
                es: 'Aprendizaje profundo',
                en: 'Deep learning',
              },
              {
                es: 'Machine learning e IA',
                en: 'Machine learning and AI',
              },
            ],
            [
              {
                es: 'Resumen para el dueño',
                en: 'Owner’s summary',
              },
              {
                es: 'IA generativa',
                en: 'Generative AI',
              },
              {
                es: 'Aprendizaje profundo, machine learning e IA',
                en: 'Deep learning, machine learning and AI',
              },
            ],
          ],
        },
        {
          kind: 'check',
          question: {
            id: 'check-mechanic-rules',
            type: 'single',
            objective: 'place-system',
            prompt: {
              es: 'Un taller de autos usa un programa que sugiere la causa de un ruido. Sigue 90 reglas que dictó la mecánica con más experiencia del taller. ¿Cómo lo describiría usted?',
              en: 'A car repair shop uses a program that suggests the cause of a noise. It follows 90 rules dictated by the shop’s most experienced mechanic. How would you describe it?',
            },
            options: [
              {
                id: 'ai-without-learning',
                text: {
                  es: 'Es IA, pero no machine learning, porque no aprendió de ejemplos.',
                  en: 'It is AI but not machine learning, because it didn’t learn from examples.',
                },
                correct: true,
                why: {
                  es: 'Imita el criterio de una experta con reglas escritas. Si aparece un ruido que nadie previó, alguien tiene que agregar otra regla.',
                  en: 'It imitates an expert’s judgment with written rules. If a noise turns up that nobody planned for, someone has to add another rule.',
                },
              },
              {
                id: 'mechanic-learned',
                text: {
                  es: 'Es machine learning, porque guarda lo que la mecánica aprendió en años.',
                  en: 'It is machine learning, because it holds what the mechanic learned over the years.',
                },
                correct: false,
                why: {
                  es: 'La que aprendió fue ella. El programa recibió las reglas ya hechas y no buscó ningún patrón en los datos.',
                  en: 'She is the one who learned. The program was given finished rules and didn’t look for any pattern in data.',
                },
              },
              {
                id: 'only-rules',
                text: {
                  es: 'Es un programa común, porque todo lo que hace está escrito en reglas.',
                  en: 'It is an ordinary program, because everything it does is written in rules.',
                },
                correct: false,
                why: {
                  es: 'El recordatorio de la clínica es un programa común porque solo mira la hora. Encontrar la causa de un ruido pide criterio, y los sistemas de reglas son un método de la IA.',
                  en: 'The clinic’s reminder is an ordinary program because it only reads the clock. Finding the cause of a noise takes judgment, and rule-based systems are one of AI’s methods.',
                },
              },
              {
                id: 'rules-as-layers',
                text: {
                  es: 'Es aprendizaje profundo, porque 90 reglas forman muchas capas.',
                  en: 'It is deep learning, because 90 rules make up many layers.',
                },
                correct: false,
                why: {
                  es: 'Las capas son de una red neuronal, que aprende de ejemplos. Una lista larga de reglas sigue siendo una lista.',
                  en: 'Layers belong to a neural network, which learns from examples. A long list of rules is still a list.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'tasks-not-rings',
      title: {
        es: 'Ver imágenes y entender el lenguaje son tareas',
        en: 'Seeing images and understanding language are tasks',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Los círculos separan los programas por su técnica y por si crean contenido nuevo. Otros dos nombres son de tareas, y sirven para programas de cualquier círculo. La [[computer-vision|visión artificial]] (computer vision) obtiene información de imágenes y videos.[^what-is-computer-vision] El [[natural-language-processing|procesamiento de lenguaje natural]] (natural language processing, NLP) trabaja con el lenguaje de las personas, escrito o hablado.[^what-is-nlp]',
            en: 'The circles sort programs by their technique and by whether they create new content. Two other names are for tasks, and they fit programs in any circle. [[computer-vision|Computer vision]] (visión artificial) gets information from images and video.[^what-is-computer-vision] [[natural-language-processing|Natural language processing]] (NLP, procesamiento de lenguaje natural) works with human language, written or spoken.[^what-is-nlp]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Para reconocer la tarea, mire qué entra y qué sale. Así quedan cuatro programas de la clínica:',
            en: 'To recognize the task, look at what goes in and what comes out. Here are four of the clinic’s programs:',
          },
        },
        {
          kind: 'list',
          ordered: false,
          items: [
            {
              es: '**Señalar zonas de una radiografía** es visión artificial. Entra una imagen y sale información sobre ella.',
              en: '**Marking areas of an X-ray** is computer vision. An image goes in and information about it comes out.',
            },
            {
              es: '**Redactar el resumen** es NLP. Entran las notas de la consulta y sale un texto que el dueño entiende.',
              en: '**Writing the summary** is NLP. The notes of the visit go in and a text the owner can follow comes out.',
            },
            {
              es: '**Pasar a texto las notas de voz** es reconocimiento de voz (speech recognition). AWS lo explica como parte del NLP,[^what-is-nlp] y la guía del examen lo nombra aparte.[^aif-c01-domain-1]',
              en: '**Turning voice notes into text** is speech recognition (reconocimiento de voz). AWS explains it as part of NLP,[^what-is-nlp] and the exam guide lists it separately.[^aif-c01-domain-1]',
            },
            {
              es: '**Dibujar el cartel de vacunas** es generación de imágenes. Entra una descripción y sale una imagen nueva.',
              en: '**Drawing the vaccine poster** is image generation. A description goes in and a new image comes out.',
            },
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Una misma tarea se puede hacer con técnicas de círculos distintos. Nayeli podría separar los correos urgentes con una lista de palabras que ella escriba, con un modelo que aprendió de correos anteriores o con un LLM. Los tres harían NLP.',
            en: 'The same task can be done with techniques from different circles. Nayeli could pick out the urgent emails with a list of words she writes herself, with a model that learned from earlier emails, or with an LLM. All three would be doing NLP.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Los filtros de correo no deseado y los chatbots sencillos de los años noventa ya hacían NLP. El aprendizaje profundo cambió este campo después, en la década de 2010.[^what-is-nlp]',
            en: 'Spam filters and basic chatbots were already doing NLP in the 1990s. Deep learning changed this field later, in the 2010s.[^what-is-nlp]',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-gallery-labels',
            type: 'single',
            objective: 'recognize-tasks',
            prompt: {
              es: 'Una galería usa un LLM para traducir al francés los textos que acompañan a sus cuadros. ¿Qué descripción es correcta?',
              en: 'A gallery uses an LLM to translate the texts next to its paintings into French. Which description is right?',
            },
            options: [
              {
                id: 'task-and-circle',
                text: {
                  es: 'NLP e IA generativa, porque trabaja con lenguaje y usa un LLM',
                  en: 'NLP and generative AI, because it works with language and uses an LLM',
                },
                correct: true,
                why: {
                  es: 'Los dos nombres pueden ir juntos. Uno nombra la tarea que hace el programa y el otro, el círculo en que está.',
                  en: 'The two names can go together. One names the task the program does, and the other the circle it is in.',
                },
              },
              {
                id: 'about-paintings',
                text: {
                  es: 'Visión artificial, porque los textos tratan de los cuadros',
                  en: 'Computer vision, because the texts are about the paintings',
                },
                correct: false,
                why: {
                  es: 'El tema son los cuadros, pero el programa no mira ninguno. Entra un texto en un idioma y sale en otro.',
                  en: 'The topic is paintings, but the program doesn’t look at any. Text goes in and text in another language comes out.',
                },
              },
              {
                id: 'generative-only',
                text: {
                  es: 'Solo IA generativa, porque usar un LLM es lo contrario del NLP',
                  en: 'Only generative AI, because using an LLM is the opposite of NLP',
                },
                correct: false,
                why: {
                  es: 'No son contrarios. Un LLM es IA generativa, y traducir es trabajar con el lenguaje de las personas.',
                  en: 'They aren’t opposites. An LLM is generative AI, and translating is working with human language.',
                },
              },
              {
                id: 'nlp-no-learning',
                text: {
                  es: 'NLP sin machine learning, porque traducir es una tarea',
                  en: 'NLP without machine learning, because translating is a task',
                },
                correct: false,
                why: {
                  es: 'El nombre de la tarea no dice cómo se hizo el programa. Este usa un LLM, que aprendió de una enorme cantidad de texto.',
                  en: 'The name of the task doesn’t say how the program was made. This one uses an LLM, which learned from an enormous amount of text.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'agents-act',
      title: {
        es: 'Un sistema agéntico elige los pasos para llegar a una meta',
        en: 'An agentic system chooses the steps toward a goal',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Se cancelan tres citas del martes. Nayeli le pide al programa de los resúmenes un mensaje para ofrecer esos espacios, y lo recibe en segundos. A ella todavía le toca decidir a quién escribirle, enviar los mensajes, leer las respuestas y anotar las citas.',
            en: 'Three of Tuesday’s appointments are canceled. Nayeli asks the program that writes the summaries for a message offering those slots, and gets it in seconds. She still has to decide whom to write to, send the messages, read the replies and book the appointments.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La clínica prueba entonces otro sistema. Nayeli le da una meta, «llene los espacios del martes», y el sistema hace esto:',
            en: 'So the clinic tries another system. Nayeli gives it a goal, “fill Tuesday’s empty slots”, and this is what it does:',
          },
        },
        {
          kind: 'list',
          ordered: true,
          items: [
            {
              es: 'Revisa la agenda y encuentra los tres espacios.',
              en: 'It checks the calendar and finds the three slots.',
            },
            {
              es: 'Busca mascotas con una vacuna atrasada y les escribe a tres dueños.',
              en: 'It looks for pets with an overdue vaccine and writes to three owners.',
            },
            {
              es: 'Lee las respuestas. Dos dueños aceptan, y una clienta dice que solo puede el miércoles.',
              en: 'It reads the replies. Two owners accept, and one says she can only come on Wednesday.',
            },
            {
              es: 'A ella le ofrece una hora del miércoles, y anota las tres citas.',
              en: 'It offers her a time on Wednesday, and books all three appointments.',
            },
            {
              es: 'Ve que el martes todavía tiene un espacio y le escribe a otro dueño.',
              en: 'It sees that Tuesday still has one empty slot and writes to another owner.',
            },
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Nadie le dictó esos pasos. El último dependió de una respuesta que nadie conocía al empezar. Esto es [[agentic-ai|IA agéntica]] (agentic AI): sistemas que reciben una meta y eligen los pasos para cumplirla.[^what-is-agentic-ai] A un sistema así también se le llama agente de IA (AI agent).',
            en: 'Nobody dictated those steps. The last one depended on a reply that nobody knew at the start. This is [[agentic-ai|agentic AI]] (IA agéntica): systems that are given a goal and choose the steps to reach it.[^what-is-agentic-ai] A system like this is also called an AI agent (agente de IA).',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'AWS llama autónomos a estos sistemas, porque pueden trabajar sin que una persona los supervise todo el tiempo.[^what-is-agentic-ai] La meta la fijan las personas.[^what-are-ai-agents] En la clínica también fijaron límites: el agente puede mover citas, pero no cambiar el orden de las urgencias.',
            en: 'AWS calls these systems autonomous, because they can work without a person supervising them all the time.[^what-is-agentic-ai] People set the goal.[^what-are-ai-agents] At the clinic they also set limits: the agent can move appointments, but it can’t change the order of the urgent cases.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La palabra «agéntico» describe cómo trabaja un sistema, así que no nombra un quinto círculo. El sistema suele tener adentro un LLM, que interpreta la meta y decide qué hacer después.[^what-is-agentic-ai] El de la clínica también tiene acceso a la agenda y a los mensajes, y así puede actuar.',
            en: 'The word “agentic” describes how a system works, so it doesn’t name a fifth circle. The system usually has an LLM inside, which interprets the goal and decides what to do next.[^what-is-agentic-ai] The clinic’s agent also has access to the calendar and the messages, so it can act.',
          },
        },
        {
          kind: 'callout',
          tone: 'careful',
          title: {
            es: 'Un chatbot que solo responde no es agéntico',
            en: 'A chatbot that only answers is not agentic',
          },
          body: {
            es: 'Un chatbot y un agente pueden usar el mismo LLM y escribir igual de bien. Mire qué pasa después de la respuesta. Si una persona tiene que copiar el mensaje y enviarlo, el programa solo escribió. Si el sistema lo envía, lee lo que le contestan y decide qué sigue, es agéntico.',
            en: 'A chatbot and an agent can use the same LLM and write equally well. Look at what happens after the answer. If a person has to copy the message and send it, the program only wrote. If the system sends it, reads the reply and decides what comes next, it is agentic.',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-moving-company',
            type: 'single',
            objective: 'separate-agentic',
            prompt: {
              es: 'Una empresa de mudanzas tiene cuatro programas. ¿Cuál es agéntico?',
              en: 'A moving company has four programs. Which one is agentic?',
            },
            options: [
              {
                id: 'finds-a-truck',
                text: {
                  es: 'Les pide a tres proveedores un camión para el sábado y, según lo que contestan, reserva uno o busca en otra parte.',
                  en: 'It asks three suppliers for a truck on Saturday and, depending on what they reply, books one or looks elsewhere.',
                },
                correct: true,
                why: {
                  es: 'Tiene una meta, el camión del sábado, y decide el paso siguiente con cada respuesta. Nadie le dijo de antemano dónde iba a reservar.',
                  en: 'It has a goal, the truck on Saturday, and decides the next step with each reply. Nobody told it beforehand where it would book.',
                },
              },
              {
                id: 'writes-the-email',
                text: {
                  es: 'Escribe un correo amable para pedir un camión cuando la encargada lo necesita, y ella lo revisa y lo envía.',
                  en: 'It writes a polite email asking for a truck whenever the manager needs one, and she checks it and sends it.',
                },
                correct: false,
                why: {
                  es: 'Es IA generativa: entrega un texto. Elegir al proveedor, enviar el correo y reservar le toca a la encargada.',
                  en: 'It is generative AI: it hands over a text. Choosing the supplier, sending the email and booking are left to the manager.',
                },
              },
              {
                id: 'friday-email',
                text: {
                  es: 'Cada viernes a las 5 les envía a los tres proveedores el mismo correo con los camiones que hacen falta esa semana.',
                  en: 'Every Friday at 5 it sends the three suppliers the same email with the number of trucks needed that week.',
                },
                correct: false,
                why: {
                  es: 'Actúa por su cuenta, pero siempre da el mismo paso a la misma hora. Lo que contesten no cambia lo que hace.',
                  en: 'It acts on its own, but it always takes the same step at the same time. The replies don’t change what it does.',
                },
              },
              {
                id: 'forecasts-trucks',
                text: {
                  es: 'Calcula cuántos camiones harán falta el próximo sábado, a partir de los datos de tres años de mudanzas.',
                  en: 'It works out how many trucks will be needed next Saturday, from three years of data about moves.',
                },
                correct: false,
                why: {
                  es: 'Es machine learning: encuentra un patrón y entrega un número. Conseguir los camiones le toca a otra persona.',
                  en: 'It is machine learning: it finds a pattern and gives a number. Getting the trucks is left to somebody else.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'two-questions',
      title: {
        es: 'Dos preguntas ayudan a distinguirlos',
        en: 'Two questions help tell them apart',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Un vendedor le ofrece a la clínica otro programa «con IA», y Nayeli le hace dos preguntas. La primera es si sigue reglas que escribió una persona o si aprendió de ejemplos. Si aprendió, usa machine learning. Si además es aprendizaje profundo, necesitó más datos y más equipo de cómputo, y por eso suele costar más.[^deep-vs-machine-learning]',
            en: 'A salesperson offers the clinic another “AI-powered” program, and Nayeli asks two questions. The first is whether it follows rules a person wrote or learned from examples. If it learned, it uses machine learning. If it is deep learning as well, it needed more data and more computing power, so it usually costs more.[^deep-vs-machine-learning]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La segunda pregunta es qué entrega. Un sistema de reglas da una decisión. Uno que aprendió de ejemplos puede dar una predicción, que es un cálculo sobre un caso nuevo: quién faltará mañana, qué zona de una radiografía conviene revisar o qué palabras se oyen en una nota de voz. También hay sistemas que entregan contenido nuevo o una serie de acciones, y cada resultado puede salir mal a su manera.',
            en: 'The second question is what it produces. A rule-based system gives a decision. One that learned from examples may give a prediction, which is a calculation about a new case: who won’t come tomorrow, which area of an X-ray is worth checking, or which words are heard in a voice note. Other systems produce new content or a series of actions, and each kind of result can go wrong in its own way.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Qué entrega cada clase de sistema y qué puede salir mal',
            en: 'What each kind of system produces and what can go wrong',
          },
          columns: [
            {
              es: 'Clase',
              en: 'Kind',
            },
            {
              es: 'Entrega',
              en: 'Produces',
            },
            {
              es: 'Qué puede salir mal',
              en: 'What can go wrong',
            },
          ],
          rows: [
            [
              {
                es: 'Reglas escritas',
                en: 'Written rules',
              },
              {
                es: 'Una decisión',
                en: 'A decision',
              },
              {
                es: 'Llega un caso que ninguna regla previó',
                en: 'A case comes in that no rule planned for',
              },
            ],
            [
              {
                es: 'Machine learning',
                en: 'Machine learning',
              },
              {
                es: 'Una predicción, o grupos de casos parecidos',
                en: 'A prediction, or groups of similar cases',
              },
              {
                es: 'Los ejemplos ya no se parecen a lo que pasa hoy',
                en: 'The examples no longer look like what happens today',
              },
            ],
            [
              {
                es: 'Aprendizaje profundo',
                en: 'Deep learning',
              },
              {
                es: 'Una predicción',
                en: 'A prediction',
              },
              {
                es: 'Llega una imagen muy distinta a las que vio',
                en: 'An image comes in that is very unlike the ones it saw',
              },
            ],
            [
              {
                es: 'IA generativa',
                en: 'Generative AI',
              },
              {
                es: 'Contenido nuevo',
                en: 'New content',
              },
              {
                es: 'Escribe algo falso que suena bien',
                en: 'It writes something false that sounds right',
              },
            ],
            [
              {
                es: 'IA agéntica',
                en: 'Agentic AI',
              },
              {
                es: 'Acciones',
                en: 'Actions',
              },
              {
                es: 'Da un paso equivocado, y ya está hecho',
                en: 'It takes a wrong step, and by then it is done',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Todos se parecen en algo: trabajan con datos y pueden equivocarse. Las personas eligen para qué se usa cada uno y responden por el resultado. En esta clínica, la veterinaria mira cada radiografía y confirma el orden de las urgencias.',
            en: 'They also have something in common: all of them work from data, and all of them can be wrong. People choose what each one is used for and answer for the result. At this clinic, the vet looks at every X-ray and confirms the order of the urgent cases.',
          },
        },
        {
          kind: 'callout',
          tone: 'idea',
          title: {
            es: 'El nombre más específico dice más',
            en: 'The most specific name says most',
          },
          body: {
            es: 'El chatbot del teléfono de Nayeli es IA, machine learning y aprendizaje profundo. Pero «IA generativa» dice más: lo que escribe es nuevo, y por eso hay que revisarlo. Si un sistema además actúa hacia una meta, diga también que es agéntico.',
            en: 'The chatbot on Nayeli’s phone is AI, machine learning and deep learning. But “generative AI” tells you more: what it writes is new, so somebody has to check it. If a system also acts toward a goal, say that it is agentic too.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'A la semana siguiente, el dueño del perro vuelve para un control y Nayeli ya tiene su respuesta: «Sí, una IA puso primero al gato. No aprendió sola: sigue reglas que escribió la doctora. Al gato le costaba respirar, y ella confirmó el orden».',
            en: 'The next week the dog’s owner comes back for a checkup, and now Nayeli has an answer: “Yes, an AI put the cat first. It didn’t learn on its own. It follows rules the vet wrote. The cat was struggling to breathe, and she confirmed the order.”',
          },
        },
        {
          kind: 'callout',
          tone: 'exam',
          title: {
            es: 'La guía en español no siempre usa las mismas palabras',
            en: 'The Spanish exam guide doesn’t always use the same words',
          },
          body: {
            es: 'La guía divide el examen en cinco áreas y las llama dominios.[^aif-c01-guide] El dominio 1 dice «IA agéntica» y «modelo de lenguaje de gran tamaño», como esta lección.[^aif-c01-domain-1-es] El dominio 2 dice «IA entre agencias» y «modelos de lenguajes grandes».[^aif-c01-domain-2-es] Significan lo mismo, y si presenta el examen en español puede encontrar cualquiera de las dos formas. Las siglas ML, NLP, LLM y GenAI quedan en inglés.[^aif-c01-domain-1-es]',
            en: 'The exam guide divides the exam into five areas and calls them domains.[^aif-c01-guide] For agentic AI and large language model, domain 1 of the Spanish guide says “IA agéntica” and “modelo de lenguaje de gran tamaño”, as this lesson does.[^aif-c01-domain-1-es] Domain 2 says “IA entre agencias” and “modelos de lenguajes grandes”.[^aif-c01-domain-2-es] They mean the same thing, and if you take the exam in Spanish you may find either form. The abbreviations ML, NLP, LLM and GenAI stay in English.[^aif-c01-domain-1-es]',
          },
        },
      ],
    },
  ],
  takeaways: [
    {
      es: 'La IA es el campo más amplio. Adentro está el machine learning; dentro de él, el aprendizaje profundo, y dentro de este, la IA generativa.',
      en: 'AI is the widest field. Inside it is machine learning, inside that is deep learning, and inside that is generative AI.',
    },
    {
      es: 'El machine learning aprende de ejemplos. El aprendizaje profundo usa redes neuronales de muchas capas. La IA generativa crea contenido nuevo.',
      en: 'Machine learning learns from examples. Deep learning uses neural networks with many layers. Generative AI creates new content.',
    },
    {
      es: 'Un sistema de reglas que imita el criterio de una persona es IA sin machine learning. Un programa que solo mira el reloj no es IA.',
      en: 'A rule-based system that imitates a person’s judgment is AI without machine learning. A program that only reads the clock is not AI.',
    },
    {
      es: 'Visión artificial y NLP nombran tareas: obtener información de imágenes y trabajar con el lenguaje. Cada tarea se puede hacer con técnicas distintas.',
      en: 'Computer vision and NLP name tasks: getting information from images and working with language. Each task can be done with different techniques.',
    },
    {
      es: 'Un sistema agéntico recibe una meta, elige los pasos y los ejecuta. Un chatbot que solo responde no es agéntico, aunque use el mismo LLM.',
      en: 'An agentic system is given a goal, chooses the steps and carries them out. A chatbot that only answers is not agentic, even if it uses the same LLM.',
    },
  ],
  terms: [
    {
      id: 'artificial-intelligence',
      term: {
        es: 'inteligencia artificial (IA)',
        en: 'artificial intelligence (AI)',
      },
      definition: {
        es: 'Campo amplio que reúne las técnicas para que una máquina haga tareas en las que una persona necesita criterio.',
        en: 'The broad field of techniques for getting a machine to do tasks that take judgment when a person does them.',
      },
    },
    {
      id: 'machine-learning',
      term: {
        es: 'machine learning (ML)',
        en: 'machine learning (ML)',
      },
      definition: {
        es: 'Parte de la IA en la que un programa aprende de ejemplos.',
        en: 'The part of AI in which a program learns from examples.',
      },
    },
    {
      id: 'model',
      term: {
        es: 'modelo',
        en: 'model',
      },
      definition: {
        es: 'Lo que queda después de aprender de los ejemplos. Es lo que da las respuestas.',
        en: 'What is left after learning from examples. It is what gives the answers.',
      },
    },
    {
      id: 'neural-network',
      term: {
        es: 'red neuronal',
        en: 'neural network',
      },
      definition: {
        es: 'Muchos cálculos pequeños conectados en capas. Cada capa trabaja con lo que recibe de la anterior.',
        en: 'Many small calculations connected in layers. Each layer works with what the one before it passes on.',
      },
    },
    {
      id: 'deep-learning',
      term: {
        es: 'aprendizaje profundo',
        en: 'deep learning',
      },
      definition: {
        es: 'Parte del machine learning que usa redes neuronales de muchas capas. Es más adecuado para imágenes, sonido y textos.',
        en: 'The part of machine learning that uses neural networks with many layers. It is better suited to images, sound and text.',
      },
    },
    {
      id: 'generative-ai',
      term: {
        es: 'IA generativa (GenAI)',
        en: 'generative AI (GenAI)',
      },
      definition: {
        es: 'Parte del aprendizaje profundo que crea contenido nuevo, como textos, imágenes, videos o música.',
        en: 'The part of deep learning that creates new content, such as text, images, video or music.',
      },
    },
    {
      id: 'large-language-model',
      term: {
        es: 'modelo de lenguaje de gran tamaño (LLM)',
        en: 'large language model (LLM)',
      },
      definition: {
        es: 'Modelo que aprendió de una enorme cantidad de texto y puede leerlo y escribirlo.',
        en: 'A model that learned from an enormous amount of text and can read and write it.',
      },
    },
    {
      id: 'computer-vision',
      term: {
        es: 'visión artificial',
        en: 'computer vision',
      },
      definition: {
        es: 'Obtener información de imágenes y videos.',
        en: 'Getting information from images and video.',
      },
    },
    {
      id: 'natural-language-processing',
      term: {
        es: 'procesamiento de lenguaje natural (NLP)',
        en: 'natural language processing (NLP)',
      },
      definition: {
        es: 'Trabajar con el lenguaje de las personas, escrito o hablado.',
        en: 'Working with human language, written or spoken.',
      },
    },
    {
      id: 'agentic-ai',
      term: {
        es: 'IA agéntica',
        en: 'agentic AI',
      },
      definition: {
        es: 'Sistemas que reciben una meta y eligen los pasos para cumplirla.',
        en: 'Systems that are given a goal and choose the steps to reach it.',
      },
    },
  ],
  practice: [
    {
      id: 'practice-oven-timer',
      type: 'single',
      objective: 'place-system',
      prompt: {
        es: 'El horno nuevo de la panadería de Adela se apaga solo a los 40 minutos. El folleto lo llama «horno con IA». ¿Qué es en realidad?',
        en: 'The new oven in Adela’s bakery switches itself off after 40 minutes. The brochure calls it an “AI oven”. What is it really?',
      },
      hint: {
        es: 'Piense qué tendría que notar una persona para saber que el pan está listo, y si el horno lo nota.',
        en: 'Think about what a person would notice to know the bread is ready, and whether the oven notices it.',
      },
      options: [
        {
          id: 'timer',
          text: {
            es: 'Un programa común, porque solo mide el tiempo.',
            en: 'An ordinary program, because it only measures time.',
          },
          correct: true,
          why: {
            es: 'Hace lo mismo al minuto 40, esté el pan listo o quemado. No compara nada ni imita el criterio de una panadera.',
            en: 'It does the same thing at minute 40 whether the bread is ready or burnt. It compares nothing and doesn’t imitate a baker’s judgment.',
          },
        },
        {
          id: 'works-alone',
          text: {
            es: 'IA, porque hace su trabajo sin que nadie lo vigile.',
            en: 'AI, because it does its job with nobody watching.',
          },
          correct: false,
          why: {
            es: 'Muchas máquinas trabajan solas. Un despertador suena sin ayuda de nadie, y para eso no necesita criterio.',
            en: 'Many machines work alone. An alarm clock goes off without any help, and that takes no judgment.',
          },
        },
        {
          id: 'learned-time',
          text: {
            es: 'Machine learning, porque aprendió cuánto tarda el pan.',
            en: 'Machine learning, because it learned how long bread takes.',
          },
          correct: false,
          why: {
            es: 'Alguien escribió el número 40. Para aprenderlo, el horno necesitaría ejemplos de panes bien y mal horneados.',
            en: 'Somebody typed in the number 40. To learn it, the oven would need examples of well-baked and badly baked bread.',
          },
        },
        {
          id: 'replaces-person',
          text: {
            es: 'IA, porque antes una persona miraba el reloj.',
            en: 'AI, because a person used to watch the clock.',
          },
          correct: false,
          why: {
            es: 'Reemplazar a una persona no basta. Mirar el reloj no pide criterio, y decidir si el pan está listo sí lo pide.',
            en: 'Replacing a person isn’t enough. Watching the clock takes no judgment, while deciding whether the bread is ready does.',
          },
        },
      ],
    },
    {
      id: 'practice-second-voice',
      type: 'single',
      objective: 'place-system',
      prompt: {
        es: 'Chidi dirige un coro. Le da una melodía a una aplicación y recibe una segunda voz que nadie había escrito. ¿Qué nombre describe mejor a la aplicación?',
        en: 'Chidi leads a choir. He gives an app a melody and gets back a second voice part that nobody had written. Which name describes the app best?',
      },
      hint: {
        es: 'Compare lo que Chidi entregó con lo que recibió.',
        en: 'Compare what Chidi gave the app with what he got back.',
      },
      options: [
        {
          id: 'creates-music',
          text: {
            es: 'IA generativa, porque el resultado es música nueva.',
            en: 'Generative AI, because the result is new music.',
          },
          correct: true,
          why: {
            es: 'El contenido nuevo puede ser texto, imagen, video o música. Aquí sale una parte que no estaba en la melodía de Chidi.',
            en: 'New content can be text, images, video or music. Here the result is a part that wasn’t in Chidi’s melody.',
          },
        },
        {
          id: 'only-text',
          text: {
            es: 'Aprendizaje profundo, porque la IA generativa solo hace textos.',
            en: 'Deep learning, because generative AI only makes text.',
          },
          correct: false,
          why: {
            es: 'Los chatbots escriben textos, y por eso son los más conocidos. La IA generativa también crea imágenes, videos y música.',
            en: 'Chatbots write text, which is why they are the best known. Generative AI also creates images, video and music.',
          },
        },
        {
          id: 'reads-notes',
          text: {
            es: 'Visión artificial, porque la aplicación lee una partitura.',
            en: 'Computer vision, because the app reads sheet music.',
          },
          correct: false,
          why: {
            es: 'La visión artificial obtiene información de imágenes. Podría leer la partitura, pero no escribir una voz nueva.',
            en: 'Computer vision gets information from images. It could read the sheet music, but it couldn’t write a new part.',
          },
        },
        {
          id: 'nobody-told',
          text: {
            es: 'IA agéntica, porque compone sin que nadie le dicte las notas.',
            en: 'Agentic AI, because it composes without being told the notes.',
          },
          correct: false,
          why: {
            es: 'Recibe una solicitud y entrega una respuesta. Para ser agéntica tendría que recibir una meta y elegir varios pasos.',
            en: 'It gets one request and gives one answer. To be agentic, it would have to be given a goal and choose several steps.',
          },
        },
      ],
    },
    {
      id: 'practice-supermarket',
      type: 'single',
      objective: 'recognize-tasks',
      prompt: {
        es: 'Un supermercado quiere probar la visión artificial. ¿Cuál de estas tareas le sirve para empezar?',
        en: 'A supermarket wants to try out computer vision. Which of these tasks could it start with?',
      },
      hint: {
        es: 'Fíjese en lo que recibe el programa en cada caso.',
        en: 'Look at what the program receives in each case.',
      },
      options: [
        {
          id: 'count-line',
          text: {
            es: 'Contar en el video cuántas personas hacen fila',
            en: 'Counting in the video how many people are in line',
          },
          correct: true,
          why: {
            es: 'Entra un video y sale un dato sobre lo que se ve. Con ese dato, la tienda puede abrir otra caja.',
            en: 'Video goes in and a fact about what it shows comes out. With that number, the store can open another register.',
          },
        },
        {
          id: 'sort-comments',
          text: {
            es: 'Separar las quejas de los elogios en los comentarios',
            en: 'Sorting complaints from praise in the comments',
          },
          correct: false,
          why: {
            es: 'Trabaja con lo que escriben los clientes, así que es NLP. No hay ninguna imagen que mirar.',
            en: 'It works with what customers write, so it is NLP. There is no image to look at.',
          },
        },
        {
          id: 'milk-forecast',
          text: {
            es: 'Calcular cuánta leche se venderá el próximo sábado',
            en: 'Working out how much milk will sell next Saturday',
          },
          correct: false,
          why: {
            es: 'El dato sale de una tabla de ventas. Es una predicción de machine learning, sin imágenes ni lenguaje.',
            en: 'The number comes from a table of sales. It is a machine learning prediction, with no images and no language.',
          },
        },
        {
          id: 'write-ad',
          text: {
            es: 'Escribir el anuncio semanal con la lista de ofertas',
            en: 'Writing the weekly ad from the list of offers',
          },
          correct: false,
          why: {
            es: 'Entra un texto y sale otro. Es una tarea de lenguaje, y la puede hacer la IA generativa.',
            en: 'Text goes in and another text comes out. It is a language task, and generative AI can do it.',
          },
        },
      ],
    },
    {
      id: 'practice-banknotes',
      type: 'single',
      objective: 'compare-fields',
      prompt: {
        es: 'Baltasar va a comprar una máquina que cuenta billetes. El folleto dice: «Detecta billetes falsos con aprendizaje profundo». ¿Qué más se puede afirmar sobre la máquina?',
        en: 'Baltasar is about to buy a machine that counts cash. The brochure says, “Detects counterfeit bills with deep learning.” What else can you say about the machine?',
      },
      hint: {
        es: 'Dibuje los círculos y busque cuáles rodean al aprendizaje profundo.',
        en: 'Draw the circles and see which ones go around deep learning.',
      },
      options: [
        {
          id: 'learned-from-notes',
          text: {
            es: 'Usa machine learning, así que aprendió de ejemplos.',
            en: 'It uses machine learning, so it learned from examples.',
          },
          correct: true,
          why: {
            es: 'El aprendizaje profundo es una parte del machine learning. Baltasar puede preguntar con qué billetes aprendió y si incluyen los más nuevos.',
            en: 'Deep learning is a part of machine learning. Baltasar can ask which bills it learned from, and whether they include the newest ones.',
          },
        },
        {
          id: 'prints-notes',
          text: {
            es: 'Es IA generativa y puede crear imágenes de billetes.',
            en: 'It is generative AI and can create images of bills.',
          },
          correct: false,
          why: {
            es: 'La IA generativa está dentro del aprendizaje profundo, y la relación no vale al revés. Esta máquina señala algo en un billete que ya existe.',
            en: 'Generative AI is inside deep learning, and the relationship doesn’t hold the other way around. This machine points something out on a bill that already exists.',
          },
        },
        {
          id: 'expert-rules',
          text: {
            es: 'Sigue reglas que escribió un grupo de expertos en billetes.',
            en: 'It follows rules written by a group of currency experts.',
          },
          correct: false,
          why: {
            es: 'Eso sería un sistema de reglas, que también es IA. Con aprendizaje profundo, los patrones salen de los ejemplos.',
            en: 'That would be a rule-based system, which is also AI. With deep learning, the patterns come from the examples.',
          },
        },
        {
          id: 'acts-alone',
          text: {
            es: 'Es agéntica y decide qué hacer con cada billete falso.',
            en: 'It is agentic and decides what to do with each counterfeit bill.',
          },
          correct: false,
          why: {
            es: 'El folleto solo dice cómo aprendió a detectarlos. Qué hacer con cada billete falso lo decide Baltasar.',
            en: 'The brochure only says how it learned to detect them. Baltasar decides what to do with each counterfeit bill.',
          },
        },
      ],
    },
    {
      id: 'practice-dark-room',
      type: 'single',
      objective: 'separate-agentic',
      prompt: {
        es: 'Dunia coordina las clases de un gimnasio. Se fue la luz en la sala de la clase de las 6, y un chatbot le redacta a Dunia el aviso para los alumnos. ¿Qué haría, en cambio, un sistema agéntico?',
        en: 'Dunia runs the class schedule at a gym. The power is out in the room for the 6 o’clock class, and a chatbot drafts the notice to the students for her. What would an agentic system do instead?',
      },
      hint: {
        es: 'Busque el sistema cuyo paso siguiente depende de lo que acaba de pasar.',
        en: 'Look for the system whose next step depends on what has just happened.',
      },
      options: [
        {
          id: 'finds-a-room',
          text: {
            es: 'Pedir otra sala, leer la respuesta y, si está ocupada, probar con la siguiente',
            en: 'Ask for another room, read the reply and, if it is taken, try the next one',
          },
          correct: true,
          why: {
            es: 'Tiene una meta, que haya clase, y decide el paso siguiente según lo que le contestan.',
            en: 'It has a goal, that the class goes ahead, and it decides the next step from the replies it gets.',
          },
        },
        {
          id: 'three-versions',
          text: {
            es: 'Redactar el aviso en tres tonos distintos para que Dunia escoja uno',
            en: 'Draft the notice in three different tones so that Dunia can choose one',
          },
          correct: false,
          why: {
            es: 'Es IA generativa: entrega más textos. A Dunia todavía le falta conseguir la sala.',
            en: 'It is generative AI: it produces more text. Dunia still has to find a room.',
          },
        },
        {
          id: 'same-notice',
          text: {
            es: 'Enviar el mismo aviso cada vez que alguien marque una clase como cancelada',
            en: 'Send the same notice every time somebody marks a class as canceled',
          },
          correct: false,
          why: {
            es: 'Es un paso fijo que alguien dejó programado. El sistema no elige nada.',
            en: 'It is a fixed step that somebody set up beforehand. The system chooses nothing.',
          },
        },
        {
          id: 'predict-attendance',
          text: {
            es: 'Calcular qué salas tendrán más alumnos a esa hora el próximo mes',
            en: 'Work out which rooms will have the most students at that time next month',
          },
          correct: false,
          why: {
            es: 'Es una predicción, y ayuda a planear. La clase de las 6 sigue sin sala.',
            en: 'It is a prediction, and it helps with planning. The 6 o’clock class still has no room.',
          },
        },
      ],
    },
    {
      id: 'practice-publisher',
      type: 'multiple',
      objective: 'compare-fields',
      prompt: {
        es: 'Una editorial usa dos programas. Uno calcula cuántos ejemplares se venderán, a partir de las ventas de libros anteriores. El otro escribe textos de contraportada con un LLM. ¿Qué dos cosas tienen en común? Elija dos.',
        en: 'A publisher uses two programs. One works out how many copies will sell, based on the sales of earlier books. The other writes back-cover text with an LLM. Which two things do they have in common? Choose two.',
      },
      hint: {
        es: 'Piense primero en cómo se hizo cada uno y después en lo que entrega.',
        en: 'Think first about how each one was made, and then about what it produces.',
      },
      options: [
        {
          id: 'both-learned',
          text: {
            es: 'Aprendieron de ejemplos.',
            en: 'They learned from examples.',
          },
          correct: true,
          why: {
            es: 'Uno aprendió de ventas y el otro, de una enorme cantidad de texto. Los dos están dentro del machine learning.',
            en: 'One learned from sales and the other from an enormous amount of text. Both are inside machine learning.',
          },
        },
        {
          id: 'both-can-fail',
          text: {
            es: 'Pueden dar un resultado equivocado.',
            en: 'They can give a wrong result.',
          },
          correct: true,
          why: {
            es: 'El pronóstico puede fallar con un tema que la editorial nunca vendió, y el texto puede prometer un capítulo que no existe. Alguien tiene que revisar los dos.',
            en: 'The forecast can miss on a topic the publisher has never sold, and the text can promise a chapter that doesn’t exist. Somebody has to check both.',
          },
        },
        {
          id: 'both-create',
          text: {
            es: 'Crean contenido que no existía.',
            en: 'They create content that didn’t exist.',
          },
          correct: false,
          why: {
            es: 'Eso lo hace solo el de las contraportadas. El otro entrega un número, que es una predicción.',
            en: 'Only the back-cover one does that. The other gives a number, which is a prediction.',
          },
        },
        {
          id: 'both-rules',
          text: {
            es: 'Siguen reglas que escribió la editorial.',
            en: 'They follow rules the publisher wrote.',
          },
          correct: false,
          why: {
            es: 'Nadie escribió reglas para calcular las ventas ni para redactar. Los patrones salieron de los datos.',
            en: 'Nobody wrote rules for forecasting sales or for writing. The patterns came from the data.',
          },
        },
        {
          id: 'both-act',
          text: {
            es: 'Eligen y ejecutan pasos hacia una meta.',
            en: 'They choose and carry out steps toward a goal.',
          },
          correct: false,
          why: {
            es: 'Eso haría un sistema agéntico. Estos dos entregan su resultado, y una persona decide qué sigue.',
            en: 'An agentic system would do that. These two give their result, and a person decides what comes next.',
          },
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'quiz-gas-chat',
      type: 'single',
      objective: 'place-system',
      prompt: {
        es: 'En la página de una compañía de gas hay un chat con cinco botones. Cada botón abre una respuesta que un empleado escribió el año pasado. Arriba dice «Nuestra IA generativa le responde». ¿Por qué el nombre está mal?',
        en: 'A gas company’s website has a chat with five buttons. Each button opens an answer that an employee wrote last year. The heading says, “Our generative AI answers you.” Why is the name wrong?',
      },
      options: [
        {
          id: 'already-written',
          text: {
            es: 'Porque muestra textos que ya estaban escritos.',
            en: 'Because it shows text that was already written.',
          },
          correct: true,
          why: {
            es: 'La IA generativa crea contenido nuevo. Aquí, todos los que tocan el mismo botón leen la misma respuesta del año pasado.',
            en: 'Generative AI creates new content. Here, everyone who taps the same button reads the same answer from last year.',
          },
        },
        {
          id: 'few-answers',
          text: {
            es: 'Porque cinco respuestas son muy pocas para una IA.',
            en: 'Because five answers are too few for an AI.',
          },
          correct: false,
          why: {
            es: 'Con 5,000 respuestas escritas de antemano pasaría lo mismo. La cantidad no convierte un texto guardado en uno nuevo.',
            en: 'With 5,000 answers written beforehand it would be the same. Quantity doesn’t turn a stored text into a new one.',
          },
        },
        {
          id: 'chats-never',
          text: {
            es: 'Porque un chat solo responde y no puede ser generativo.',
            en: 'Because a chat only answers and can’t be generative.',
          },
          correct: false,
          why: {
            es: 'Sí puede. El chatbot del teléfono de Nayeli responde con textos que escribe en ese momento, y es IA generativa.',
            en: 'It can. The chatbot on Nayeli’s phone answers with text it writes on the spot, and it is generative AI.',
          },
        },
        {
          id: 'images-only',
          text: {
            es: 'Porque la IA generativa crea imágenes y no textos.',
            en: 'Because generative AI creates images and not text.',
          },
          correct: false,
          why: {
            es: 'Crea las dos cosas, y también videos y música. Un LLM escribe textos.',
            en: 'It creates both, and video and music as well. An LLM writes text.',
          },
        },
      ],
    },
    {
      id: 'quiz-tiles',
      type: 'single',
      objective: 'place-system',
      prompt: {
        es: 'Una fábrica de azulejos le mostró a una red neuronal de muchas capas 30,000 fotos, unas con grietas y otras sin ellas. Ahora la red señala los azulejos rotos. ¿Cuál es el nombre más específico para este sistema?',
        en: 'A tile factory showed a neural network with many layers 30,000 photos, some with cracks and some without. Now the network points out the broken tiles. What is the most specific name for this system?',
      },
      options: [
        {
          id: 'deep-learning',
          text: {
            es: 'Aprendizaje profundo, porque aprendió con una red de muchas capas',
            en: 'Deep learning, because it learned with a network of many layers',
          },
          correct: true,
          why: {
            es: 'También es machine learning y es IA. El nombre más específico agrega con qué aprendió.',
            en: 'It is also machine learning, and it is AI. The most specific name adds what it learned with.',
          },
        },
        {
          id: 'machine-learning',
          text: {
            es: 'Machine learning, porque aprendió de ejemplos y no de reglas escritas',
            en: 'Machine learning, because it learned from examples and not from written rules',
          },
          correct: false,
          why: {
            es: 'Es cierto, pero hay un nombre que dice más. Su red de muchas capas lo pone en un círculo más pequeño.',
            en: 'That is true, but another name says more. Its network with many layers puts it in a smaller circle.',
          },
        },
        {
          id: 'generative-ai',
          text: {
            es: 'IA generativa, porque trabajó con miles de imágenes de azulejos',
            en: 'Generative AI, because it worked with thousands of images of tiles',
          },
          correct: false,
          why: {
            es: 'Trabajar con imágenes no basta. La red dice si hay una grieta en una foto, y no crea ninguna foto.',
            en: 'Working with images isn’t enough. The network says whether a photo shows a crack, and it creates no photos.',
          },
        },
        {
          id: 'agentic-ai',
          text: {
            es: 'IA agéntica, porque decide sin ayuda qué azulejos están rotos',
            en: 'Agentic AI, because it decides without help which tiles are broken',
          },
          correct: false,
          why: {
            es: 'Decir si hay una grieta es una sola respuesta. La red no recibe una meta ni elige una serie de pasos.',
            en: 'Saying whether there is a crack is one answer. The network isn’t given a goal and doesn’t choose a series of steps.',
          },
        },
      ],
    },
    {
      id: 'quiz-laundry',
      type: 'single',
      objective: 'compare-fields',
      prompt: {
        es: 'Una lavandería industrial decide qué máquina revisar primero con 40 reglas que escribió su técnico sobre ruidos, temblores y fugas. Va a cambiarlas por un sistema de machine learning. ¿Qué será distinto?',
        en: 'An industrial laundry decides which machine to service first with 40 rules its technician wrote about noises, shaking and leaks. It is going to replace them with a machine learning system. What will be different?',
      },
      options: [
        {
          id: 'from-past-data',
          text: {
            es: 'Los patrones saldrán de los datos de averías anteriores.',
            en: 'The patterns will come from data about past breakdowns.',
          },
          correct: true,
          why: {
            es: 'El técnico ya no escribe las reglas. El sistema busca qué tenían en común las máquinas que fallaron.',
            en: 'The technician no longer writes the rules. The system looks for what the machines that broke down had in common.',
          },
        },
        {
          id: 'first-ai',
          text: {
            es: 'La lavandería empezará a usar IA por primera vez.',
            en: 'The laundry will be using AI for the first time.',
          },
          correct: false,
          why: {
            es: 'Las 40 reglas ya imitaban el criterio del técnico, y eso es IA. Lo que cambia es el método.',
            en: 'The 40 rules already imitated the technician’s judgment, and that is AI. What changes is the method.',
          },
        },
        {
          id: 'no-mistakes',
          text: {
            es: 'Las averías ya no tomarán por sorpresa a la lavandería.',
            en: 'Breakdowns will no longer take the laundry by surprise.',
          },
          correct: false,
          why: {
            es: 'Aprender de datos no elimina los errores. Una lavadora de otra marca puede fallar de un modo que los datos no muestran.',
            en: 'Learning from data doesn’t remove mistakes. A washer of another brand can fail in a way the data doesn’t show.',
          },
        },
        {
          id: 'writes-manuals',
          text: {
            es: 'El sistema redactará un manual nuevo para cada máquina.',
            en: 'The system will write a new manual for each machine.',
          },
          correct: false,
          why: {
            es: 'Redactar es trabajo de la IA generativa. Este sistema entrega una predicción: qué máquina conviene revisar.',
            en: 'Writing is a job for generative AI. This system makes a prediction: which machine is worth servicing.',
          },
        },
      ],
    },
    {
      id: 'quiz-company-page',
      type: 'multiple',
      objective: 'compare-fields',
      prompt: {
        es: 'Una empresa describe sus sistemas en su página. ¿Qué dos frases son correctas? Elija dos.',
        en: 'A company describes its systems on its website. Which two sentences are correct? Choose two.',
      },
      options: [
        {
          id: 'rules-are-ai',
          text: {
            es: '«Nuestro programa contra plagas es IA, aunque sigue reglas escritas por agrónomos»',
            en: '“Our pest control program is AI, although it follows rules written by agronomists”',
          },
          correct: true,
          why: {
            es: 'Imita el criterio de especialistas. Es IA sin machine learning, porque no buscó patrones en datos.',
            en: 'It imitates the judgment of specialists. It is AI without machine learning, because it didn’t look for patterns in data.',
          },
        },
        {
          id: 'logos-are-ml',
          text: {
            es: '«Nuestro creador de logotipos es IA generativa, y por lo tanto machine learning»',
            en: '“Our logo maker is generative AI, and therefore machine learning”',
          },
          correct: true,
          why: {
            es: 'La IA generativa está dentro del aprendizaje profundo, y este, dentro del machine learning. El sistema aprendió de ejemplos.',
            en: 'Generative AI is inside deep learning, which is inside machine learning. The system learned from examples.',
          },
        },
        {
          id: 'ml-is-deep',
          text: {
            es: '«Nuestro pronóstico de ventas es machine learning, y por lo tanto aprendizaje profundo»',
            en: '“Our sales forecast is machine learning, and therefore deep learning”',
          },
          correct: false,
          why: {
            es: 'La relación va al revés. Un modelo pequeño que aprendió de una tabla es machine learning sin red de muchas capas.',
            en: 'The relationship runs the other way. A small model that learned from a table is machine learning with no network of many layers.',
          },
        },
        {
          id: 'deep-not-ml',
          text: {
            es: '«Nuestro lector de facturas usa aprendizaje profundo en lugar de machine learning»',
            en: '“Our invoice reader uses deep learning instead of machine learning”',
          },
          correct: false,
          why: {
            es: 'No hay que escoger entre los dos. El aprendizaje profundo es una forma de machine learning.',
            en: 'You don’t have to choose between the two. Deep learning is one form of machine learning.',
          },
        },
        {
          id: 'agentic-not-generative',
          text: {
            es: '«Nuestro asistente de viajes es agéntico, así que no tiene nada de IA generativa»',
            en: '“Our travel assistant is agentic, so there is no generative AI in it”',
          },
          correct: false,
          why: {
            es: '«Agéntico» dice cómo trabaja un sistema. Adentro suele haber un LLM que lee, escribe y decide el paso siguiente.',
            en: '“Agentic” says how a system works. Inside there is often an LLM that reads, writes and decides the next step.',
          },
        },
      ],
    },
    {
      id: 'quiz-insurer',
      type: 'single',
      objective: 'recognize-tasks',
      prompt: {
        es: 'Una aseguradora recibe miles de correos. Un programa lee cada uno y anota si la persona está molesta. ¿Cómo describiría usted ese trabajo?',
        en: 'An insurer gets thousands of emails. A program reads each one and notes whether the person is upset. How would you describe that work?',
      },
      options: [
        {
          id: 'language',
          text: {
            es: 'Procesamiento de lenguaje natural, porque interpreta lo que alguien escribió',
            en: 'Natural language processing, because it interprets what someone wrote',
          },
          correct: true,
          why: {
            es: 'Entra un texto y sale información sobre lo que dice. Sería la misma tarea con reglas, con un modelo pequeño o con un LLM.',
            en: 'Text goes in and information about what it says comes out. It would be the same task with rules, with a small model or with an LLM.',
          },
        },
        {
          id: 'vision',
          text: {
            es: 'Visión artificial, porque los correos aparecen primero en una pantalla',
            en: 'Computer vision, because the emails first appear on a screen',
          },
          correct: false,
          why: {
            es: 'El programa recibe el texto del correo. La visión artificial trabaja con imágenes, como una foto del auto chocado.',
            en: 'The program receives the text of the email. Computer vision works with images, such as a photo of the damaged car.',
          },
        },
        {
          id: 'agentic',
          text: {
            es: 'IA agéntica, porque revisa miles de correos sin que nadie se lo pida',
            en: 'Agentic AI, because it goes through thousands of emails without being asked',
          },
          correct: false,
          why: {
            es: 'Hace lo mismo con cada correo y deja una nota. No elige pasos: alguien de la aseguradora decide a quién llamar.',
            en: 'It does the same with every email and leaves a note. It doesn’t choose steps: someone at the insurer decides whom to call.',
          },
        },
        {
          id: 'speech',
          text: {
            es: 'Reconocimiento de voz, porque detecta el tono en que habla el cliente',
            en: 'Speech recognition, because it picks up the tone the customer speaks in',
          },
          correct: false,
          why: {
            es: 'El reconocimiento de voz pasa de audio a texto. Estos mensajes ya llegaron escritos.',
            en: 'Speech recognition goes from audio to text. These messages were already written when they arrived.',
          },
        },
      ],
    },
    {
      id: 'quiz-parking',
      type: 'single',
      objective: 'recognize-tasks',
      prompt: {
        es: 'Dos estacionamientos cuentan autos con una cámara. El primero compara cada imagen con una foto del lugar vacío. El segundo usa una red neuronal que aprendió de miles de fotos. ¿Qué se puede afirmar?',
        en: 'Two parking lots count cars with a camera. The first compares each image with a photo of the empty lot. The second uses a neural network that learned from thousands of photos. What can you say about them?',
      },
      options: [
        {
          id: 'same-task',
          text: {
            es: 'Los dos hacen visión artificial, con técnicas distintas.',
            en: 'Both do computer vision, with different techniques.',
          },
          correct: true,
          why: {
            es: 'La tarea es la misma: obtener de una imagen cuántos autos hay. Solo el segundo aprendió de ejemplos.',
            en: 'The task is the same: getting from an image how many cars there are. Only the second learned from examples.',
          },
        },
        {
          id: 'only-second',
          text: {
            es: 'Solo el segundo hace visión artificial, porque aprendió.',
            en: 'Only the second does computer vision, because it learned.',
          },
          correct: false,
          why: {
            es: 'Aprender tiene que ver con la técnica. El primero también obtiene un dato de la imagen, y esa es la tarea.',
            en: 'Learning has to do with the technique. The first one also gets a fact out of the image, and that is the task.',
          },
        },
        {
          id: 'both-deep',
          text: {
            es: 'Los dos usan aprendizaje profundo, porque miran fotos.',
            en: 'Both use deep learning, because they look at photos.',
          },
          correct: false,
          why: {
            es: 'El primero compara dos imágenes y no tiene ninguna red neuronal. Una tarea no obliga a usar cierta técnica.',
            en: 'The first compares two images and has no neural network. A task doesn’t force you to use a certain technique.',
          },
        },
        {
          id: 'second-generative',
          text: {
            es: 'El segundo hace IA generativa, porque usa una red neuronal.',
            en: 'The second does generative AI, because it uses a neural network.',
          },
          correct: false,
          why: {
            es: 'Una red neuronal también puede contar o señalar. Para ser IA generativa tendría que crear contenido nuevo.',
            en: 'A neural network can also count or point things out. To be generative AI, it would have to create new content.',
          },
        },
      ],
    },
    {
      id: 'quiz-restaurant',
      type: 'single',
      objective: 'separate-agentic',
      prompt: {
        es: 'Una cocinera usa dos sistemas con el mismo LLM. Al primero le pide el texto de un pedido, y ella lo envía al proveedor. Al segundo le dice «que no falte pescado el viernes». Este revisa el inventario, compara precios, compra y, si un proveedor falla, busca otro. ¿En qué se diferencian?',
        en: 'A chef uses two systems with the same LLM. She asks the first for the text of an order, and sends it to the supplier herself. She tells the second, “Make sure we have fish on Friday.” It checks the stock, compares prices, buys and, if a supplier can’t deliver, looks for another. How do they differ?',
      },
      options: [
        {
          id: 'chooses-steps',
          text: {
            es: 'El segundo elige los pasos y los ejecuta.',
            en: 'The second chooses the steps and carries them out.',
          },
          correct: true,
          why: {
            es: 'Recibió una meta, y lo que hace depende de lo que va encontrando. El primero entrega un texto y termina ahí.',
            en: 'It was given a goal, and what it does depends on what it finds along the way. The first writes a text and stops there.',
          },
        },
        {
          id: 'only-second-generative',
          text: {
            es: 'El segundo usa IA generativa y el primero no.',
            en: 'The second uses generative AI and the first doesn’t.',
          },
          correct: false,
          why: {
            es: 'Los dos tienen el mismo LLM. El primero también es IA generativa, porque escribió el texto del pedido.',
            en: 'Both have the same LLM. The first is generative AI too, because it wrote the text of the order.',
          },
        },
        {
          id: 'fixed-list',
          text: {
            es: 'El segundo sigue una lista fija de pasos de la cocinera.',
            en: 'The second follows the chef’s fixed list of steps.',
          },
          correct: false,
          why: {
            es: 'Ella solo le dio la meta. Buscar otro proveedor fue algo que el sistema decidió cuando el primero falló.',
            en: 'She only gave it the goal. Looking for another supplier is something the system decided when the first one couldn’t deliver.',
          },
        },
        {
          id: 'no-limits',
          text: {
            es: 'El segundo no necesita límites, porque ya conoce la meta.',
            en: 'The second needs no limits, because it already knows the goal.',
          },
          correct: false,
          why: {
            es: 'Con la misma meta puede comprar de más o comprar caro, y la compra ya está hecha. Necesita límites y una persona que responda por él.',
            en: 'With the same goal it can buy too much or pay too much, and by then the purchase is made. It needs limits and a person who answers for it.',
          },
        },
      ],
    },
    {
      id: 'quiz-repairs',
      type: 'multiple',
      objective: 'separate-agentic',
      prompt: {
        es: 'La administradora de un edificio prueba un sistema que recibe las quejas de los vecinos. ¿Qué dos comportamientos muestran que es agéntico? Elija dos.',
        en: 'A building manager is trying out a system that receives the residents’ complaints. Which two behaviors show that it is agentic? Choose two.',
      },
      options: [
        {
          id: 'another-plumber',
          text: {
            es: 'Si el plomero no puede ir, le escribe a otro y acuerda la hora.',
            en: 'If the plumber can’t come, it writes to another one and agrees on a time.',
          },
          correct: true,
          why: {
            es: 'Cambia de plan según la respuesta y sigue hacia la meta, que es arreglar la fuga.',
            en: 'It changes its plan because of the reply and keeps going toward the goal, which is fixing the leak.',
          },
        },
        {
          id: 'photo-or-visit',
          text: {
            es: 'Elige si pide una foto o envía a alguien, sin seguir una lista de pasos.',
            en: 'It decides whether to ask for a photo or send someone, with no list of steps to follow.',
          },
          correct: true,
          why: {
            es: 'Elige el paso siguiente con lo que sabe en ese momento. Si una tabla dijera qué hacer con cada queja, solo seguiría reglas.',
            en: 'It chooses the next step from what it knows at that moment. If a table said what to do with each complaint, it would only be following rules.',
          },
        },
        {
          id: 'polite-reply',
          text: {
            es: 'Contesta cada queja con un mensaje amable y bien escrito.',
            en: 'It answers each complaint with a polite, well-written message.',
          },
          correct: false,
          why: {
            es: 'Un chatbot de IA generativa hace lo mismo. La fuga sigue ahí hasta que una persona actúe.',
            en: 'A generative AI chatbot does the same. The leak is still there until a person acts.',
          },
        },
        {
          id: 'monthly-receipt',
          text: {
            es: 'Envía el recibo de mantenimiento el primer día de cada mes.',
            en: 'It sends the maintenance bill on the first day of every month.',
          },
          correct: false,
          why: {
            es: 'Sigue el calendario. Da el mismo paso todos los meses, pase lo que pase.',
            en: 'It follows the calendar. It takes the same step every month, whatever happens.',
          },
        },
        {
          id: 'elevator-risk',
          text: {
            es: 'Calcula qué ascensor tiene más riesgo de fallar este año.',
            en: 'It works out which elevator is most likely to break down this year.',
          },
          correct: false,
          why: {
            es: 'Es una predicción de machine learning. Una persona decide después si llama al técnico.',
            en: 'It is a machine learning prediction. A person then decides whether to call the technician.',
          },
        },
      ],
    },
  ],
  flashcards: [
    {
      id: 'card-rings',
      front: {
        es: '¿Cómo se relacionan la IA, el machine learning, el aprendizaje profundo y la IA generativa?',
        en: 'How are AI, machine learning, deep learning and generative AI related?',
      },
      back: {
        es: 'Cada uno está dentro del anterior. La IA es el más amplio y la IA generativa, el más pequeño.',
        en: 'Each one is inside the one before. AI is the widest and generative AI is the smallest.',
      },
    },
    {
      id: 'card-ai-without-learning',
      front: {
        es: '¿Puede un sistema ser IA sin machine learning?',
        en: 'Can a system be AI without machine learning?',
      },
      back: {
        es: 'Sí. Un sistema de reglas que imita el criterio de una persona experta es IA y no aprendió de ejemplos.',
        en: 'Yes. A rule-based system that imitates an expert’s judgment is AI and didn’t learn from examples.',
      },
    },
    {
      id: 'card-automatic',
      front: {
        es: 'Un programa envía un aviso cada lunes a las 8. ¿Es IA?',
        en: 'A program sends a notice every Monday at 8. Is it AI?',
      },
      back: {
        es: 'No. Es automático, pero solo mira el reloj. La tarea no pide criterio.',
        en: 'No. It is automatic, but it only reads the clock. The task takes no judgment.',
      },
    },
    {
      id: 'card-model',
      front: {
        es: '¿Qué es un modelo?',
        en: 'What is a model?',
      },
      back: {
        es: 'Lo que queda después de aprender de los ejemplos. Es lo que da las respuestas.',
        en: 'What is left after learning from examples. It is what gives the answers.',
      },
    },
    {
      id: 'card-deep',
      front: {
        es: '¿Qué agrega el aprendizaje profundo al machine learning?',
        en: 'What does deep learning add to machine learning?',
      },
      back: {
        es: 'Redes neuronales de muchas capas. Cada capa trabaja con lo que recibe de la anterior.',
        en: 'Neural networks with many layers. Each layer works with what the one before it passes on.',
      },
    },
    {
      id: 'card-llm',
      front: {
        es: '¿Qué es un modelo de lenguaje de gran tamaño (LLM)?',
        en: 'What is a large language model (LLM)?',
      },
      back: {
        es: 'Un modelo que aprendió de una enorme cantidad de texto y puede leerlo y escribirlo.',
        en: 'A model that learned from an enormous amount of text and can read and write it.',
      },
    },
    {
      id: 'card-tasks',
      front: {
        es: '¿Qué hacen la visión artificial y el NLP?',
        en: 'What do computer vision and NLP do?',
      },
      back: {
        es: 'La visión artificial obtiene información de imágenes y videos. El NLP trabaja con el lenguaje de las personas. Son tareas, y cada una admite varias técnicas.',
        en: 'Computer vision gets information from images and video. NLP works with human language. They are tasks, and each one can be done with several techniques.',
      },
    },
    {
      id: 'card-agentic',
      front: {
        es: '¿Qué hace agéntico a un sistema?',
        en: 'What makes a system agentic?',
      },
      back: {
        es: 'Recibe una meta, elige los pasos y los ejecuta. Lo que hace depende de lo que va encontrando.',
        en: 'It is given a goal, chooses the steps and carries them out. What it does depends on what it finds along the way.',
      },
    },
  ],
}
