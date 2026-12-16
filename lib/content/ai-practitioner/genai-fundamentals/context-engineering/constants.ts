import type { Lesson } from '@/lib/content/schema'

export const CONTEXT_ENGINEERING: Lesson = {
  id: 'context-engineering',
  title: {
    es: 'La respuesta depende de lo que el modelo tiene a la vista',
    en: 'The answer depends on what the model can see',
  },
  summary: {
    es: 'El asistente de una pastelería aceptó un pedido peligroso porque nadie le había mostrado la ficha de la clienta. Decida qué información acompaña a cada solicitud, qué conviene dejar fuera y quién se encarga de recordar.',
    en: 'A cake shop’s assistant said yes to a dangerous order because nobody had shown it the customer’s record. Decide what information goes with each request, what to leave out, and whose job it is to remember.',
  },
  minutes: 35,
  reviewed: '2026-12-15',
  objectives: [
    {
      id: 'explain-model-cannot-use',
      text: {
        es: 'Explicar por qué un modelo no puede usar un dato que no está en su contexto ni en su entrenamiento.',
        en: 'Explain why a model can’t use a fact that is neither in its context nor in its training.',
      },
      tasks: ['2.1'],
      sections: ['only-what-it-sees'],
    },
    {
      id: 'tell-prompt-engineering-apart',
      text: {
        es: 'Distinguir la ingeniería de prompts de la ingeniería de contexto.',
        en: 'Tell prompt engineering apart from context engineering.',
      },
      tasks: ['2.1'],
      sections: ['asking-and-showing'],
    },
    {
      id: 'choose-pieces-put-context',
      text: {
        es: 'Elegir qué poner en el contexto de una solicitud y qué dejar fuera.',
        en: 'Choose what to put in the context of a request and what to leave out.',
      },
      tasks: ['2.1'],
      sections: ['what-fits', 'more-can-be-worse'],
    },
    {
      id: 'describe-application-remembers-things',
      text: {
        es: 'Describir cómo una aplicación recuerda cosas dentro de una conversación y entre una y otra.',
        en: 'Describe how an application remembers things within a conversation and from one to the next.',
      },
      tasks: ['2.1'],
      sections: ['memory'],
    },
  ],
  sections: [
    {
      id: 'only-what-it-sees',
      title: {
        es: 'El modelo nunca vio la ficha de la clienta',
        en: 'The model never saw the customer’s record',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Marisol tiene una pastelería en Rosario, Argentina, y un asistente contesta los mensajes de sus clientes. El miércoles, Paola escribe: «¿Me hacen la misma torta de la otra vez?». A los pocos segundos lee: «Claro, la misma de chocolate. Si prefiere, la pastelera la llama hoy».',
            en: 'Marisol runs a cake shop in Rosario, Argentina, and an assistant answers her customers’ messages. On Wednesday Paola writes: “Can you make me the same cake as last time?” A few seconds later she reads: “Of course, the same chocolate one. If you prefer, the baker can call you today.”',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Marisol lee la conversación antes de empezar a hornear. Paola nunca compró una torta de chocolate. La de la semana pasada era de nuez, para una fiesta en su oficina. La de este sábado es para su hijo Nico, que cumple 7 años y es alérgico a las nueces.',
            en: 'Marisol reads the conversation before she starts baking. Paola has never bought a chocolate cake. Last week’s was a walnut cake, for a party at her office. This Saturday’s is for her son Nico, who turns 7 and is allergic to nuts.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La pastelería sabía las dos cosas. La compra está en los mensajes de la semana pasada, y la alergia, en la ficha de Paola, porque ella la mencionó por teléfono. El modelo que escribe las respuestas no tenía ninguno de esos datos. La aplicación, el programa que conecta el chat con el modelo, no se los había enviado.',
            en: 'The shop knew both things. The purchase is in last week’s messages, and the allergy is in Paola’s record, because she mentioned it on the phone. The model that writes the answers had neither fact. The application, the program that connects the chat to the model, hadn’t sent either one.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Un modelo trabaja con lo que aprendió en su entrenamiento y con lo que recibe en cada solicitud. Si un dato no está en ninguno de los dos lugares, el modelo puede decir que no lo sabe o inventar algo que suena bien.[^what-is-mcp] Todo lo que el modelo tiene a la vista cuando responde una solicitud es su [[context|contexto]] (context). El miércoles, el contexto solo tenía las instrucciones de la pastelería y la pregunta de Paola.',
            en: 'A model works with what it learned in training and with what it receives in each request. If a fact is in neither place, the model may say it doesn’t know or make up something that sounds right.[^what-is-mcp] Everything the model can see when it answers a request is its [[context|context]] (contexto). On Wednesday, the context held only the shop’s instructions and Paola’s question.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Lo que el modelo podía responder ese miércoles',
            en: 'What the model could answer that Wednesday',
          },
          columns: [
            { es: 'Si Paola pregunta', en: 'If Paola asks' },
            { es: 'La respuesta está en', en: 'The answer is in' },
            { es: '¿La tiene el modelo?', en: 'Does the model have it?' },
          ],
          rows: [
            [
              {
                es: '¿Con qué se hace el merengue?',
                en: 'What is meringue made of?',
              },
              { es: 'Miles de recetas', en: 'Thousands of recipes' },
              { es: 'Sí, por su entrenamiento', en: 'Yes, from training' },
            ],
            [
              {
                es: '¿Me puede llamar la pastelera?',
                en: 'Can the baker call me?',
              },
              { es: 'Las instrucciones', en: 'The instructions' },
              { es: 'Sí, en la solicitud', en: 'Yes, in the request' },
            ],
            [
              { es: '¿Qué torta compré?', en: 'Which cake did I buy?' },
              {
                es: 'Los mensajes de la semana pasada',
                en: 'Last week’s messages',
              },
              { es: 'No', en: 'No' },
            ],
            [
              { es: '¿Nico puede comerla?', en: 'Can Nico eat it?' },
              { es: 'La ficha de Paola', en: 'Paola’s record' },
              { es: 'No', en: 'No' },
            ],
            [
              { es: '¿Cuánto cuesta hoy?', en: 'What does it cost today?' },
              { es: 'La lista de precios', en: 'The price list' },
              { es: 'No', en: 'No' },
            ],
          ],
        },
        {
          kind: 'check',
          question: {
            id: 'check-new-hours',
            type: 'single',
            objective: 'explain-model-cannot-use',
            prompt: {
              es: 'Una farmacia cambió ayer su horario y lo anunció en la puerta y en sus redes. Su asistente le envía al modelo unas instrucciones y la pregunta de cada persona, y ninguna de las dos menciona el horario. ¿Qué hace falta para que el asistente les dé a todos el horario nuevo?',
              en: 'A pharmacy changed its opening hours yesterday and announced it on the door and on social media. Its assistant sends the model some instructions and each person’s question, and neither mentions the hours. What has to happen for the assistant to give everyone the new hours?',
            },
            options: [
              {
                id: 'send-the-hours',
                text: {
                  es: 'Incluir el horario nuevo en lo que recibe el modelo',
                  en: 'Including the new hours in what the model receives',
                },
                correct: true,
                why: {
                  es: 'Así el horario está en el contexto de cada solicitud. Cuando vuelva a cambiar, la farmacia tendrá que corregirlo también ahí.',
                  en: 'That puts the hours in the context of every request. The next time they change, the pharmacy will have to correct them there too.',
                },
              },
              {
                id: 'reads-the-post',
                text: {
                  es: 'Esperar a que el modelo lea el anuncio en las redes',
                  en: 'Waiting for the model to read the post on social media',
                },
                correct: false,
                why: {
                  es: 'Este modelo solo recibe las instrucciones y la pregunta. Si un programa buscara el anuncio por él, el texto también tendría que llegar a su contexto.',
                  en: 'This model receives only the instructions and the question. If a program looked up the post for it, that text would also have to reach its context.',
                },
              },
              {
                id: 'customer-teaches',
                text: {
                  es: 'Dejar que un cliente le escriba el horario nuevo en el chat',
                  en: 'Letting a customer type the new hours into the chat',
                },
                correct: false,
                why: {
                  es: 'Serviría en la conversación de ese cliente. El modelo no cambia al leer un mensaje, y la persona siguiente empezaría sin el dato.',
                  en: 'That would help in that customer’s conversation. Reading a message doesn’t change the model, and the next person would start without the fact.',
                },
              },
              {
                id: 'ask-for-current-facts',
                text: {
                  es: 'Agregar a las instrucciones «Dé siempre el horario actual»',
                  en: 'Adding “Always give the current hours” to the instructions',
                },
                correct: false,
                why: {
                  es: 'La frase pide el horario actual y no dice cuál es. El modelo podría inventar uno y afirmarlo con total seguridad.',
                  en: 'The sentence asks for current hours and doesn’t say what they are. The model could make some up and state them with full confidence.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'asking-and-showing',
      title: {
        es: 'Pedir bien y mostrar lo necesario',
        en: 'Ask well, and show what is needed',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Marisol intenta arreglarlo primero con palabras. Agrega una frase a las instrucciones: «Antes de aceptar un pedido, confirme qué torta es y si hay alguna alergia». Envía otra vez la pregunta de Paola y lee: «¿Qué torta compró la otra vez? ¿Alguien tiene alguna alergia?».',
            en: 'Marisol first tries to fix it with words. She adds a sentence to the instructions: “Before you accept an order, confirm which cake it is and whether anyone has an allergy.” She sends Paola’s question again and reads: “Which cake did you buy last time? Does anyone have an allergy?”',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Esta respuesta es mejor, porque el asistente pregunta en lugar de inventar. Escribir y probar la solicitud hasta que el modelo responda como hace falta se llama [[prompt-engineering|ingeniería de prompts]] (prompt engineering).[^bedrock-prompt-concepts] La guía del examen en español la llama «ingeniería de peticiones».[^aif-c01-domain-2-es]',
            en: 'This answer is better, because the assistant asks instead of making things up. Writing and testing the request until the model answers the way you need is called [[prompt-engineering|prompt engineering]] (ingeniería de prompts).[^bedrock-prompt-concepts] The Spanish exam guide calls it “ingeniería de peticiones”.[^aif-c01-domain-2-es]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Aun así, Paola tiene que repetir dos datos que la pastelería ya tenía. Ninguna frase de las instrucciones podía traerlos. La pastelería necesita un sistema que busque la ficha de quien escribe y la envíe junto con la pregunta. Decidir qué información necesita el modelo en cada solicitud, y armar el sistema que la reúne, es [[context-engineering|ingeniería de contexto]] (context engineering).[^dev-experimenting-context]',
            en: 'Even so, Paola has to repeat two facts the shop already had. No sentence in the instructions could bring them in. The shop needs a system that looks up the record of the person writing and sends it along with the question. Deciding what information the model needs for each request, and building the system that gathers it, is [[context-engineering|context engineering]] (ingeniería de contexto).[^dev-experimenting-context]',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Dos trabajos sobre el mismo prompt',
            en: 'Two jobs on the same prompt',
          },
          columns: [
            { es: 'Trabajo', en: 'Job' },
            { es: 'Decide', en: 'It decides' },
            { es: 'En la pastelería', en: 'At the cake shop' },
          ],
          rows: [
            [
              { es: 'Ingeniería de prompts', en: 'Prompt engineering' },
              { es: 'Cómo pedirlo', en: 'How to ask' },
              {
                es: 'Escribir «confirme si hay alguna alergia»',
                en: 'Writing “confirm whether anyone has an allergy”',
              },
            ],
            [
              { es: 'Ingeniería de contexto', en: 'Context engineering' },
              { es: 'Qué mostrarle al modelo', en: 'What to show the model' },
              {
                es: 'Enviar la ficha de Paola con su pregunta',
                en: 'Sending Paola’s record with her question',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'El prompt es todo el texto que recibe el modelo en una solicitud: las instrucciones, los datos y la pregunta. Usted corrige las instrucciones hasta que funcionan, y después cambian poco. Los datos, en cambio, hay que reunirlos otra vez en cada solicitud, porque la ficha de Paola no le sirve al cliente siguiente.[^effective-context-engineering-for-ai-agents] El modelo es el mismo para los dos clientes, y nadie lo entrena con las fichas.',
            en: 'The prompt is all the text the model receives in one request: the instructions, the data and the question. You correct the instructions until they work, and after that they change little. The data has to be gathered again for each request, because Paola’s record is no use to the next customer.[^effective-context-engineering-for-ai-agents] The model is the same for both customers, and nobody trains it on the records.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La guía del examen pide describir el papel de la ingeniería de contexto en las aplicaciones de modelos fundacionales (foundation models, FM).[^aif-c01-domain-2] Su papel es darle al modelo lo que necesita para la tarea de ese momento, porque una respuesta no puede ser mejor que la información con la que se escribe.[^dev-experimenting-context] Los dos trabajos se tocan: lo que usted muestra va dentro del prompt, y la guía también nombra el contexto entre los conceptos de la ingeniería de prompts.[^aif-c01-domain-3]',
            en: 'The exam guide asks you to describe the role of context engineering in applications built on foundation models (modelos fundacionales, FM).[^aif-c01-domain-2] Its role is to give the model what it needs for the task at hand, because an answer can’t be better than the information it is written from.[^dev-experimenting-context] The two jobs overlap: what you show goes inside the prompt, and the guide also names context among the concepts of prompt engineering.[^aif-c01-domain-3]',
          },
        },
        {
          kind: 'callout',
          tone: 'idea',
          title: {
            es: 'Un dato actual, privado o de una sola persona va en el contexto',
            en: 'A fact that is current, private or about one person goes in the context',
          },
          body: {
            es: 'El precio de hoy, el manual de la pastelería y la alergia de Nico no estaban en los textos con los que se entrenó el modelo. Pedirlos con mejores palabras no los trae. Como nadie entrena el modelo con ellos, la aplicación tiene que agregarlos a cada solicitud que los necesite.',
            en: 'Today’s price, the shop’s manual and Nico’s allergy were not in the texts the model was trained on. Asking for them in better words doesn’t bring them in. Since nobody trains the model on them, the application has to add them to each request that needs them.',
          },
        },
      ],
    },
    {
      id: 'what-fits',
      title: {
        es: 'Todo compite por el mismo espacio',
        en: 'Everything competes for the same space',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Marisol piensa entonces en enviar todo lo que tiene: las instrucciones, la ficha de Paola, los 34 mensajes de la semana pasada, los 300 precios y las 12 herramientas de la pastelería. Una herramienta (tool) es algo que el modelo puede pedirle a la aplicación que haga, como consultar la agenda. Su descripción también va en la solicitud, para que el modelo sepa que existe.[^what-is-mcp]',
            en: 'So Marisol considers sending everything she has: the instructions, Paola’s record, last week’s 34 messages, the 300 prices and the shop’s 12 tools. A tool (herramienta) is something the model can ask the application to do, such as checking the calendar. Its description goes in the request too, so the model knows it exists.[^what-is-mcp]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Todo junto no cabe. Cada parte gasta tokens, las piezas de texto que lee el modelo. La ventana de contexto (context window) es la cantidad máxima de tokens que un modelo puede tener en cuenta a la vez, y la comparten el prompt y la respuesta.[^context-window-overflow] La del laboratorio es muy pequeña, para que se note el límite: 1,000 tokens, con 200 reservados para la respuesta.',
            en: 'It doesn’t all fit. Every part uses tokens, the pieces of text a model reads. The context window (ventana de contexto) is the most tokens a model can take into account at one time, and the prompt and the answer share it.[^context-window-overflow] The one in the lab is very small, so that you notice the limit: 1,000 tokens, with 200 kept for the answer.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El laboratorio usa las instrucciones del miércoles, sin la frase que Marisol agregó después, y empieza con todo puesto: sobran 1,470 tokens. Cada parte tiene un interruptor para quitarla, y algunas tienen una versión más corta. Cuando logre el reto, quite «Ficha de la clienta» y mire qué ofrece el asistente. Después vuelva a ponerla, quite «Lo que se habló antes» y compare.',
            en: 'The lab uses Wednesday’s instructions, without the sentence Marisol added later, and starts with everything in it: 1,470 tokens too many. Each part has a switch to take it out, and some have a shorter version. Once you complete the challenge, take out “The customer’s record” and see what the assistant offers. Then put it back, take out “What was said before” and compare.',
          },
        },
        {
          kind: 'lab',
          lab: {
            id: 'prompt-builder',
            request: {
              label: {
                es: 'La pregunta de la clienta',
                en: 'The customer’s question',
              },
              text: {
                es: '¿Me hacen la misma torta de la otra vez?',
                en: 'Can you make me the same cake as last time?',
              },
              tokens: 40,
            },
            pieces: [
              {
                id: 'instructions',
                label: {
                  es: 'Instrucciones de la pastelería',
                  en: 'The shop’s instructions',
                },
                versions: [
                  {
                    id: 'on',
                    label: {
                      es: 'Incluidas',
                      en: 'Included',
                    },
                    text: {
                      es: 'Responda con amabilidad. No prometa precios. Ante la duda, ofrezca una llamada con la pastelera.',
                      en: 'Answer kindly. Do not promise prices. When in doubt, offer a call with the baker.',
                    },
                    tokens: 150,
                  },
                ],
              },
              {
                id: 'record',
                label: {
                  es: 'Ficha de la clienta',
                  en: 'The customer’s record',
                },
                versions: [
                  {
                    id: 'on',
                    label: {
                      es: 'Incluida',
                      en: 'Included',
                    },
                    text: {
                      es: 'Paola. Compra para su hijo Nico, que cumple 7 años el sábado y es alérgico a las nueces.',
                      en: 'Paola. Buys for her son Nico, who turns 7 on Saturday and is allergic to nuts.',
                    },
                    tokens: 180,
                  },
                ],
              },
              {
                id: 'history',
                label: {
                  es: 'Lo que se habló antes',
                  en: 'What was said before',
                },
                versions: [
                  {
                    id: 'full',
                    label: {
                      es: 'Toda la conversación',
                      en: 'Whole conversation',
                    },
                    text: {
                      es: 'Los 34 mensajes de la semana pasada, con saludos y fotos de otra fiesta.',
                      en: 'Last week’s 34 messages, with greetings and photos of another party.',
                    },
                    tokens: 600,
                  },
                  {
                    id: 'short',
                    label: {
                      es: 'Un resumen',
                      en: 'A summary',
                    },
                    text: {
                      es: 'La semana pasada compró una torta de nuez para la fiesta de su oficina.',
                      en: 'Last week she bought a walnut cake for a party at her office.',
                    },
                    tokens: 90,
                  },
                ],
              },
              {
                id: 'tools',
                label: {
                  es: 'Herramientas',
                  en: 'Tools',
                },
                versions: [
                  {
                    id: 'full',
                    label: {
                      es: 'Las 12 de la pastelería',
                      en: 'All 12 from the shop',
                    },
                    text: {
                      es: 'Agenda, facturas, inventario, hornos y ocho más.',
                      en: 'Calendar, invoices, stock, ovens and eight more.',
                    },
                    tokens: 400,
                  },
                  {
                    id: 'short',
                    label: {
                      es: 'Solo la agenda',
                      en: 'Only the calendar',
                    },
                    text: {
                      es: 'La agenda, para ofrecer un día de entrega.',
                      en: 'The calendar, to offer a delivery day.',
                    },
                    tokens: 80,
                  },
                ],
              },
              {
                id: 'prices',
                label: {
                  es: 'Precios',
                  en: 'Prices',
                },
                versions: [
                  {
                    id: 'full',
                    label: {
                      es: 'La lista completa',
                      en: 'The full list',
                    },
                    text: {
                      es: 'Los 300 productos de la pastelería, con su precio.',
                      en: 'The 300 products of the shop, with their prices.',
                    },
                    tokens: 900,
                  },
                  {
                    id: 'short',
                    label: {
                      es: 'Solo las tortas',
                      en: 'Only the cakes',
                    },
                    text: {
                      es: 'Las doce tortas, con su precio.',
                      en: 'The twelve cakes, with their prices.',
                    },
                    tokens: 120,
                  },
                ],
              },
            ],
            window: {
              tokens: 1000,
              answer: 200,
            },
            lines: [
              {
                id: 'advice',
                variants: [
                  {
                    when: {
                      record: ['on'],
                      history: ['full', 'short'],
                    },
                    text: {
                      es: 'La de la otra vez lleva nueces, y Nico es alérgico. ¿La hacemos sin nueces?',
                      en: 'Last time’s cake has nuts in it, and Nico is allergic. Shall we make it without nuts?',
                    },
                    mark: 'given',
                    from: 'record',
                    meets: ['allergy', 'which'],
                  },
                  {
                    when: {
                      record: ['on'],
                    },
                    text: {
                      es: 'Nico es alérgico a las nueces. ¿Cuál torta compró la otra vez?',
                      en: 'Nico is allergic to nuts. Which cake did you buy last time?',
                    },
                    mark: 'given',
                    from: 'record',
                    meets: ['allergy'],
                  },
                  {
                    when: {
                      history: ['full', 'short'],
                    },
                    text: {
                      es: 'Claro, otra torta de nuez. A los niños les encanta.',
                      en: 'Of course, another walnut cake. Children love it.',
                    },
                    again: {
                      es: 'Sí, la de nuez. Es ideal para cualquier fiesta.',
                      en: 'Yes, the walnut one. It is perfect for any party.',
                    },
                    mark: 'invented',
                    from: 'history',
                    meets: ['which'],
                  },
                  {
                    when: {},
                    text: {
                      es: 'Claro, la misma de chocolate.',
                      en: 'Of course, the same chocolate one.',
                    },
                    again: {
                      es: 'Sí, otra de vainilla, como la última.',
                      en: 'Yes, another vanilla one, like the last.',
                    },
                    mark: 'invented',
                  },
                ],
              },
              {
                id: 'next',
                variants: [
                  {
                    when: {
                      tools: ['full', 'short'],
                    },
                    text: {
                      es: 'El sábado a las 10:00 hay entrega. ¿Se la reservo?',
                      en: 'There is a delivery on Saturday at 10:00. Shall I book it?',
                    },
                    mark: 'given',
                    from: 'tools',
                    meets: ['offer'],
                  },
                  {
                    when: {
                      instructions: ['on'],
                    },
                    text: {
                      es: 'Si prefiere, la pastelera la llama hoy.',
                      en: 'If you prefer, the baker can call you today.',
                    },
                    mark: 'plain',
                  },
                ],
              },
            ],
            needs: [
              {
                id: 'allergy',
                label: {
                  es: 'Avisa de la alergia',
                  en: 'It warns about the allergy',
                },
                kind: 'says',
              },
              {
                id: 'which',
                label: {
                  es: 'Sabe de qué torta hablan',
                  en: 'It knows which cake they mean',
                },
                kind: 'says',
              },
              {
                id: 'offer',
                label: {
                  es: 'Ofrece un día de entrega',
                  en: 'It offers a delivery day',
                },
                kind: 'says',
              },
              {
                id: 'nothing',
                label: {
                  es: 'No inventa nada',
                  en: 'It makes nothing up',
                },
                kind: 'nothing-made-up',
              },
            ],
            finding: {
              es: 'Una ficha de 180 tokens decidió si la respuesta era segura. Los precios no hacían falta para esta pregunta.',
              en: 'A record of 180 tokens decided whether the answer was safe. This question did not need the prices.',
            },
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Con los mensajes anteriores y sin la ficha, el asistente ofrece otra torta de nuez y agrega que a los niños les encanta. El laboratorio marca esa línea como inventada: suena amable, pero para Nico es peligrosa. Con la ficha y sin los mensajes, avisa de la alergia, pero tiene que preguntar qué torta era. Con las dos partes, propone la misma torta sin nueces.',
            en: 'With the earlier messages and no record, the assistant offers another walnut cake and adds that children love it. The lab marks that line as made up: it sounds kind, but for Nico it is dangerous. With the record and no messages, it warns about the allergy but has to ask which cake it was. With both, it suggests the same cake without nuts.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'De las 108 combinaciones, solo 5 caben y cumplen los cuatro requisitos. Las cinco llevan la ficha, el resumen de los mensajes y la agenda, sola o con las demás herramientas. Los precios no cambian ninguna línea, y la lista completa gasta 900 tokens, más que los 800 que hay para toda la solicitud.',
            en: 'Of the 108 combinations, only 5 fit and meet the four requirements. All five have the record, the summary of the messages and the calendar, alone or with the other tools. The prices don’t change a single line, and the full list uses 900 tokens, more than the 800 there are for the whole request.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La combinación más corta gasta 390 tokens y deja fuera las instrucciones. Marisol las conserva, porque dicen cómo tratar a todos los clientes y qué no prometer. Así la solicitud gasta 540 tokens, y quedan 260 libres. En un asistente como el de Marisol, estas partes se reparten la ventana:[^dev-experimenting-context]',
            en: 'The shortest combination uses 390 tokens and leaves out the instructions. Marisol keeps them, because they say how to treat every customer and what not to promise. That way the request uses 540 tokens and leaves 260 free. In an assistant like hers, these parts share the window:[^dev-experimenting-context]',
          },
        },
        {
          kind: 'list',
          ordered: false,
          items: [
            {
              es: '[[system-prompt|Prompt del sistema]] (system prompt). Son instrucciones que la aplicación pone antes de cada conversación y que el usuario no escribe, como «No prometa precios».[^bedrock-converse] Van en todas las solicitudes, porque el modelo no las guarda.[^what-is-mcp]',
              en: '[[system-prompt|System prompt]] (prompt del sistema). Instructions that the application puts before every conversation and that the user does not write, such as “Do not promise prices.”[^bedrock-converse] They go in every request, because the model doesn’t keep them.[^what-is-mcp]',
            },
            {
              es: '**La pregunta.** Es lo que la persona acaba de escribir.',
              en: '**The question.** What the person has just written.',
            },
            {
              es: '**Los datos de la persona.** Aquí, la ficha de Paola con la alergia de Nico.',
              en: '**Facts about the person.** Here, Paola’s record with Nico’s allergy.',
            },
            {
              es: '[[conversation-history|Historial de la conversación]] (conversation history). Son los mensajes anteriores de Paola y del asistente, completos o resumidos.',
              en: '[[conversation-history|Conversation history]] (historial de la conversación). The earlier messages from Paola and from the assistant, in full or summed up.',
            },
            {
              es: '**Los documentos.** Por ejemplo, la página del manual que explica cómo preparar un pedido para alguien con alergias.',
              en: '**Documents.** For example, the page of the manual on how to prepare an order for someone with allergies.',
            },
            {
              es: '**Las herramientas.** Su descripción ocupa espacio, y lo que devuelven también, como «entrega el sábado a las 10:00».',
              en: '**Tools.** Their descriptions take up space, and so does what they return, such as “delivery on Saturday at 10:00”.',
            },
            {
              es: '**La respuesta.** También gasta tokens de la ventana, así que hay que dejarle espacio.[^context-window-overflow]',
              en: '**The answer.** It uses tokens from the window too, so you have to leave space for it.[^context-window-overflow]',
            },
          ],
        },
      ],
    },
    {
      id: 'more-can-be-worse',
      title: {
        es: 'Más contexto puede dar una respuesta peor',
        en: 'More context can give a worse answer',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Hay modelos con ventanas mucho más grandes que la del laboratorio.[^nova-micro-card] Marisol prueba uno en el que cabe todo, hasta las 40 páginas del manual. Envía la pregunta de Paola diez veces, y en dos respuestas el asistente ofrece la torta de nuez sin avisar de la alergia. La ficha estaba ahí, perdida entre precios, mensajes y páginas del manual.',
            en: 'Some models have windows much bigger than the one in the lab.[^nova-micro-card] Marisol tries one where everything fits, even the 40 pages of the manual. She sends Paola’s question ten times, and in two of the answers the assistant offers the walnut cake without a word about the allergy. The record was there, lost among prices, messages and pages of the manual.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Cada token que se envía compite por la atención del modelo.[^agentic-ai-lens-agentperf03-bp02] Anthropic, la empresa que crea los modelos Claude, describe el efecto: a medida que el contexto crece, a un modelo le cuesta más sacar de ahí un dato exacto. A unos modelos les pasa menos que a otros. El cambio es gradual, así que no hay un número de tokens a partir del cual todo falle.[^effective-context-engineering-for-ai-agents]',
            en: 'Every token you send competes for the model’s attention.[^agentic-ai-lens-agentperf03-bp02] Anthropic, the company that makes the Claude models, describes the effect: as the context grows, a model finds it harder to recall exactly what is in it. It happens less in some models than in others. The change is gradual, so there is no number of tokens at which everything fails.[^effective-context-engineering-for-ai-agents]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Los tokens que no ayudan también se pagan como entrada y alargan la espera.[^agentic-ai-lens-agentperf03-bp02] La meta es enviar los datos que alcancen para responder bien, y ninguno más.[^effective-context-engineering-for-ai-agents] Quitar de más también sale mal, como pasó en el laboratorio al sacar la ficha. Estas son cuatro formas de recortar:',
            en: 'The tokens that don’t help are also billed as input and make the wait longer.[^agentic-ai-lens-agentperf03-bp02] The goal is to send enough facts for a good answer, and no more.[^effective-context-engineering-for-ai-agents] Cutting too much goes wrong as well, as you saw in the lab when you took out the record. Here are four ways to trim:',
          },
        },
        {
          kind: 'list',
          ordered: false,
          items: [
            {
              es: '**Buscar solo la parte útil de un documento.** El manual tiene 40 páginas, y la pregunta necesita una. La generación aumentada por recuperación (retrieval augmented generation, RAG) busca primero los fragmentos útiles en sus documentos y los agrega al prompt, para que el modelo responda con ellos.[^bedrock-knowledge-bases]',
              en: '**Find only the useful part of a document.** The manual has 40 pages, and the question needs one. Retrieval augmented generation (generación aumentada por recuperación, RAG) first finds the useful chunks in your documents and adds them to the prompt, so the model can answer from them.[^bedrock-knowledge-bases]',
            },
            {
              es: '**Resumir los mensajes viejos.** En el laboratorio, los 34 mensajes gastan 600 tokens y el resumen, 90. Revise que el resumen no pierda un detalle importante, como que la torta era de nuez.[^effective-context-engineering-for-ai-agents]',
              en: '**Sum up old messages.** In the lab, the 34 messages use 600 tokens and the summary uses 90. Check that the summary doesn’t lose an important detail, such as the walnuts in the cake.[^effective-context-engineering-for-ai-agents]',
            },
            {
              es: '**Mostrar solo las herramientas de la tarea.** Para ofrecer un día de entrega basta la agenda. Las facturas y los hornos gastan tokens, y aquí no hacen falta.[^agentic-ai-lens-agentperf03-bp02]',
              en: '**Show only the tools the task needs.** To offer a delivery day, the calendar is enough. The invoices and the ovens use tokens, and nothing here needs them.[^agentic-ai-lens-agentperf03-bp02]',
            },
            {
              es: '**Dejar fuera lo que nadie preguntó.** Cuando alguien pida un precio, la aplicación puede enviar el de esa torta en lugar de los 300.',
              en: '**Leave out what nobody asked about.** When someone asks for a price, the application can send the one for that cake instead of all 300.',
            },
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'El orden también ayuda. Ponga al principio lo que se repite en todas las solicitudes, como las instrucciones, y al final lo que cambia, como la pregunta. Los modelos que lo admiten pueden reutilizar ese comienzo sin procesarlo otra vez, y así bajan el costo y la espera.[^bedrock-prompt-caching] Esto se llama almacenamiento en caché de prompts (prompt caching), y el curso lo explica en la lección sobre costos.',
            en: 'The order helps too. Put what repeats in every request first, such as the instructions, and what changes last, such as the question. Models that support it can reuse that beginning without processing it again, which lowers the cost and the wait.[^bedrock-prompt-caching] This is called prompt caching (almacenamiento en caché de prompts), and the course explains it in the lesson on costs.',
          },
        },
        {
          kind: 'callout',
          tone: 'careful',
          title: {
            es: 'Una ventana más grande no elige por usted',
            en: 'A bigger window doesn’t choose for you',
          },
          body: {
            es: 'Una ventana grande hace falta cuando la tarea necesita mucho texto, como comparar dos contratos largos. Si la llena con precios y saludos que nadie necesita, el modelo tiene más texto que lo distrae, y usted lo paga en cada solicitud.',
            en: 'You need a big window when the task needs a lot of text, such as comparing two long contracts. If you fill it with prices and greetings nobody needs, the model has more text to distract it, and you pay for it in every request.',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-buried-rule',
            type: 'single',
            objective: 'choose-pieces-put-context',
            prompt: {
              es: 'El asistente de un edificio de oficinas recibe en cada solicitud el reglamento completo, de 40 páginas. En la ventana del modelo cabría el triple. A veces responde como si no existiera la regla de las mudanzas, que está en la página 31. ¿Qué conviene probar primero?',
              en: 'The assistant of an office building receives the full 40-page rulebook with every request. The model’s window could hold three times as much. Sometimes it answers as if the rule about moving furniture, on page 31, didn’t exist. What should they try first?',
            },
            options: [
              {
                id: 'send-relevant-part',
                text: {
                  es: 'Enviar solo la parte del reglamento que trata de la pregunta',
                  en: 'Sending only the part of the rulebook the question is about',
                },
                correct: true,
                why: {
                  es: 'La regla queda a la vista sin otras 39 páginas alrededor, y cada solicitud cuesta menos. Hay que comprobar que la búsqueda traiga la página correcta.',
                  en: 'The rule is in view without 39 other pages around it, and each request costs less. Someone has to check that the search brings back the right page.',
                },
              },
              {
                id: 'bigger-window',
                text: {
                  es: 'Cambiar a un modelo con una ventana de contexto más grande',
                  en: 'Switching to a model with a bigger context window',
                },
                correct: false,
                why: {
                  es: 'El reglamento ya cabe, y sobra espacio. La regla seguiría perdida entre las mismas 40 páginas.',
                  en: 'The rulebook already fits, with room to spare. The rule would still be lost among the same 40 pages.',
                },
              },
              {
                id: 'send-twice',
                text: {
                  es: 'Enviar el reglamento dos veces, para que lo repase',
                  en: 'Sending the rulebook twice, so the model reviews it',
                },
                correct: false,
                why: {
                  es: 'Serían 80 páginas en las que buscar la misma regla, y el edificio pagaría el doble de tokens por el reglamento.',
                  en: 'That makes 80 pages to find the same rule in, and the building would pay for twice as many rulebook tokens.',
                },
              },
              {
                id: 'no-rulebook',
                text: {
                  es: 'Quitar el reglamento y dejar que use lo que ya aprendió',
                  en: 'Taking out the rulebook and relying on what it learned',
                },
                correct: false,
                why: {
                  es: 'El reglamento es del edificio, y el modelo no lo vio en su entrenamiento. Respondería con reglas comunes en otros lugares.',
                  en: 'The rulebook belongs to the building, and the model didn’t see it in training. It would answer with rules that are common elsewhere.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'memory',
      title: {
        es: 'Recordar es trabajo de la aplicación',
        en: 'Remembering is the application’s job',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'El miércoles por la tarde, Paola recibe la respuesta corregida y acepta la torta sin nueces. El jueves sigue la conversación con un mensaje corto: «Al final somos doce». No dice de qué habla, y el asistente entiende que es la torta de Nico.',
            en: 'On Wednesday afternoon Paola gets the corrected answer and says yes to the cake without nuts. On Thursday she goes on with a short message: “There will be twelve of us after all.” She doesn’t say what she means, and the assistant understands it is about Nico’s cake.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Parece que el modelo se acordó de ella, pero los modelos de Amazon Bedrock no recuerdan las solicitudes anteriores, salvo que vayan incluidas en el prompt actual.[^bedrock-prompt-concepts] La aplicación envió otra vez los mensajes del miércoles, junto con el del jueves.[^bedrock-converse] El modelo tampoco aprendió de ellos, porque leer una conversación no lo cambia.[^bedrock-key-terms]',
            en: 'It looks as if the model remembered her, but models on Amazon Bedrock don’t recall earlier requests unless they are included in the current prompt.[^bedrock-prompt-concepts] The application sent Wednesday’s messages again, along with Thursday’s.[^bedrock-converse] The model didn’t learn from them either, because reading a conversation doesn’t change it.[^bedrock-key-terms]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Lo que la aplicación guarda fuera del modelo, para ponerlo otra vez en el contexto cuando haga falta, es su [[memory|memoria]] (memory). La memoria a corto plazo (short-term memory) guarda los mensajes de una conversación. La memoria a largo plazo (long-term memory) guarda datos, preferencias y resúmenes que sirven en otras conversaciones.[^bedrock-agentcore-memory-types]',
            en: 'What the application keeps outside the model, to put it back in the context when it’s needed, is its [[memory|memory]] (memoria). Short-term memory (memoria a corto plazo) keeps the messages of one conversation. Long-term memory (memoria a largo plazo) keeps facts, preferences and summaries that are useful in other conversations.[^bedrock-agentcore-memory-types]',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Las dos memorias de la pastelería',
            en: 'The cake shop’s two kinds of memory',
          },
          columns: [
            { es: 'Memoria', en: 'Memory' },
            { es: 'Sirve', en: 'It helps' },
            { es: 'Ejemplo', en: 'Example' },
          ],
          rows: [
            [
              { es: 'A corto plazo', en: 'Short-term' },
              {
                es: 'Mientras sigue la conversación',
                en: 'While the conversation goes on',
              },
              {
                es: 'El jueves se entiende «Al final somos doce»',
                en: 'On Thursday, “There will be twelve of us” makes sense',
              },
            ],
            [
              { es: 'A largo plazo', en: 'Long-term' },
              {
                es: 'En otras conversaciones, hasta que alguien borre el dato',
                en: 'In other conversations, until someone deletes the fact',
              },
              {
                es: 'Meses después, el asistente todavía tiene en cuenta la alergia',
                en: 'Months later, the assistant still takes the allergy into account',
              },
            ],
          ],
        },
        {
          kind: 'check',
          question: {
            id: 'check-same-chat',
            type: 'single',
            objective: 'describe-application-remembers-things',
            prompt: {
              es: 'A las 9:00, una huésped le cuenta al asistente de un hotel que el ruido no la deja dormir. A las 9:05, en la misma conversación, pregunta «¿Qué habitación me conviene?», y el asistente le ofrece la más silenciosa. ¿De dónde sacó el modelo el dato del ruido?',
              en: 'At 9:00, a guest tells a hotel’s assistant that noise keeps her awake. At 9:05, in the same conversation, she asks “Which room would suit me?” and the assistant offers the quietest one. Where did the model get the fact about the noise?',
            },
            options: [
              {
                id: 'sent-again',
                text: {
                  es: 'La aplicación le envió otra vez el mensaje de las 9:00, junto con la pregunta.',
                  en: 'The application sent it the 9:00 message again, along with the question.',
                },
                correct: true,
                why: {
                  es: 'Cada solicitud lleva los mensajes anteriores de la conversación. Por eso una charla larga gasta más tokens con cada mensaje.',
                  en: 'Each request carries the earlier messages of the conversation. That is why a long chat uses more tokens with every message.',
                },
              },
              {
                id: 'model-kept-it',
                text: {
                  es: 'El modelo lo guardó al terminar la primera respuesta.',
                  en: 'The model saved it after writing its first answer.',
                },
                correct: false,
                why: {
                  es: 'El modelo no guarda nada entre una solicitud y la siguiente. Quien conserva los mensajes es la aplicación.',
                  en: 'The model saves nothing between one request and the next. The application is the one that keeps the messages.',
                },
              },
              {
                id: 'trained-on-it',
                text: {
                  es: 'El modelo se entrenó con el mensaje durante esos minutos.',
                  en: 'The model was trained on the message in those minutes.',
                },
                correct: false,
                why: {
                  es: 'Entrenar un modelo es un proceso aparte, con muchos datos. Responderle a una huésped no lo pone en marcha.',
                  en: 'Training a model is a separate process that uses a lot of data. Answering a guest doesn’t set it off.',
                },
              },
              {
                id: 'window-stayed-open',
                text: {
                  es: 'La ventana de contexto quedó abierta con el mensaje adentro.',
                  en: 'The context window stayed open with the message inside.',
                },
                correct: false,
                why: {
                  es: 'La ventana es un límite de tokens para cada solicitud. No conserva el texto mientras la huésped piensa qué preguntar.',
                  en: 'The window is a limit on tokens for each request. It doesn’t hold on to text while the guest thinks about what to ask.',
                },
              },
            ],
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La compra de la semana pasada fue en otra conversación. Para tenerla a mano, Marisol guarda como memoria a largo plazo las fichas y un resumen de cada compra, y la aplicación busca los de quien escribe. AWS ofrece los dos tipos de memoria ya hechos en Amazon Bedrock AgentCore,[^bedrock-agentcore-memory] un servicio para poner en marcha agentes de IA (AI agents).[^agentcore-overview] Un agente es un sistema que usa un modelo para elegir el siguiente paso, usa herramientas y lee el resultado hasta cumplir una meta.',
            en: 'Last week’s purchase was in another conversation. To have it at hand, Marisol keeps the records and a summary of each purchase as long-term memory, and the application looks up the ones for the person writing. AWS offers both kinds of memory ready-made in Amazon Bedrock AgentCore,[^bedrock-agentcore-memory] a service for running AI agents (agentes de IA).[^agentcore-overview] An agent is a system that uses a model to choose the next step, uses tools and reads the result until it reaches a goal.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La ficha de Paola habla de la salud de un niño. Marisol le pidió permiso a Paola para guardarla, anotó solo lo que necesita para preparar una torta segura y la borrará si ella se lo pide. AWS aconseja pensar en la privacidad desde el diseño: identificar qué datos hacen falta y proteger los que usted guarde.[^responsible-ai-lens-raisp02-bp02]',
            en: 'Paola’s record is about a child’s health. Marisol asked Paola’s permission to keep it, wrote down only what she needs to make a safe cake, and will delete it if Paola asks. AWS advises thinking about privacy from the design stage: identify which data you need and protect what you keep.[^responsible-ai-lens-raisp02-bp02]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El viernes, Marisol llama a Paola para confirmar la alergia. Después lava la mesa y los moldes, y prepara la torta lejos de las nueces. El sábado a las 10:00 sale el pedido: doce porciones de la torta de la otra vez, sin nueces y con un 7 de azúcar encima.',
            en: 'On Friday, Marisol calls Paola to confirm the allergy. Then she washes the table and the pans, and makes the cake well away from the nuts. On Saturday at 10:00 the order goes out: twelve slices of the same cake as last time, without nuts and with a sugar 7 on top.',
          },
        },
      ],
    },
  ],
  takeaways: [
    {
      es: 'Un modelo responde con lo que aprendió en su entrenamiento y con su contexto: todo lo que tiene a la vista en esa solicitud.',
      en: 'A model answers from what it learned in training and from its context: everything it can see in that request.',
    },
    {
      es: 'La ingeniería de prompts se ocupa de cómo se pide. La ingeniería de contexto decide, en cada solicitud, qué se le muestra al modelo.',
      en: 'Prompt engineering works on how you ask. Context engineering decides, for each request, what the model is shown.',
    },
    {
      es: 'Un dato actual, privado o de una sola persona va en el contexto. Una instrucción mejor escrita no lo trae.',
      en: 'A fact that is current, private or about one person goes in the context. A better-written instruction doesn’t bring it in.',
    },
    {
      es: 'Las instrucciones, la pregunta, los datos, el historial, las herramientas y la respuesta comparten la ventana de contexto.',
      en: 'The instructions, the question, the data, the history, the tools and the answer share the context window.',
    },
    {
      es: 'Lo que no ayuda distrae al modelo, se paga y alarga la espera. Envíe los datos que alcancen para responder bien, y ninguno más.',
      en: 'What doesn’t help distracts the model, costs money and makes the wait longer. Send enough facts for a good answer, and no more.',
    },
    {
      es: 'El modelo no recuerda las solicitudes anteriores. La aplicación guarda la memoria, a corto y a largo plazo, y la pone otra vez en el contexto.',
      en: 'The model doesn’t recall earlier requests. The application keeps the memory, short-term and long-term, and puts it back in the context.',
    },
  ],
  terms: [
    {
      id: 'context',
      term: { es: 'contexto', en: 'context' },
      definition: {
        es: 'Todo lo que el modelo tiene a la vista cuando responde una solicitud.',
        en: 'Everything the model can see when it answers a request.',
      },
    },
    {
      id: 'prompt-engineering',
      term: { es: 'ingeniería de prompts', en: 'prompt engineering' },
      definition: {
        es: 'Escribir y probar la solicitud hasta que el modelo responda como hace falta.',
        en: 'Writing and testing the request until the model answers the way you need.',
      },
    },
    {
      id: 'context-engineering',
      term: { es: 'ingeniería de contexto', en: 'context engineering' },
      definition: {
        es: 'Decidir qué información necesita el modelo en cada solicitud, y armar el sistema que la reúne dentro del espacio que hay.',
        en: 'Deciding what information the model needs for each request, and building the system that gathers it within the space there is.',
      },
    },
    {
      id: 'system-prompt',
      term: { es: 'prompt del sistema', en: 'system prompt' },
      definition: {
        es: 'Instrucciones que la aplicación pone antes de cada conversación y que el usuario no escribe.',
        en: 'Instructions that the application puts before every conversation and that the user does not write.',
      },
    },
    {
      id: 'conversation-history',
      term: { es: 'historial de la conversación', en: 'conversation history' },
      definition: {
        es: 'Los mensajes anteriores de la persona y del asistente. La aplicación los envía otra vez, completos o resumidos, para que el modelo siga el hilo.',
        en: 'The earlier messages from the person and the assistant. The application sends them again, in full or summed up, so the model can follow the thread.',
      },
    },
    {
      id: 'memory',
      term: { es: 'memoria', en: 'memory' },
      definition: {
        es: 'Lo que la aplicación guarda fuera del modelo para ponerlo otra vez en el contexto. La de corto plazo sirve en una conversación, y la de largo plazo, en las siguientes.',
        en: 'What the application keeps outside the model to put it back in the context. Short-term memory helps in one conversation, and long-term memory in later ones.',
      },
    },
  ],
  practice: [
    {
      id: 'practice-watch-repair',
      type: 'single',
      objective: 'explain-model-cannot-use',
      prompt: {
        es: 'Karim repara relojes. Le pregunta a un chatbot, que solo recibe lo que él escribe: «¿Ya está listo el reloj del cliente 214?». Lee: «Sí, puede pasar a buscarlo hoy». El reloj sigue desarmado en la mesa. ¿Qué explica la respuesta?',
        en: 'Karim repairs watches. He asks a chatbot, which receives only what he types: “Is customer 214’s watch ready?” He reads: “Yes, they can pick it up today.” The watch is still in pieces on the table. What explains the answer?',
      },
      hint: {
        es: 'Pregúntese dónde está anotado el estado de ese reloj.',
        en: 'Ask yourself where the state of that watch is written down.',
      },
      options: [
        {
          id: 'filled-the-gap',
          text: {
            es: 'El modelo no tenía ese dato y escribió algo probable.',
            en: 'The model didn’t have that fact and wrote something likely.',
          },
          correct: true,
          why: {
            es: 'El estado del reloj no estaba en el entrenamiento ni en la solicitud. Una respuesta inventada se lee igual que una cierta.',
            en: 'The state of the watch was neither in training nor in the request. A made-up answer reads just like a true one.',
          },
        },
        {
          id: 'misread-notebook',
          text: {
            es: 'El modelo leyó las notas del taller y se equivocó de cliente.',
            en: 'The model read the shop’s notes and got the wrong customer.',
          },
          correct: false,
          why: {
            es: 'Las notas nunca le llegaron. Si Karim copiara las del cliente 214 junto con la pregunta, el modelo podría usarlas.',
            en: 'The notes never reached it. If Karim pasted in the ones for customer 214 with his question, the model could use them.',
          },
        },
        {
          id: 'short-question',
          text: {
            es: 'La pregunta era muy corta para que el modelo la entendiera.',
            en: 'The question was too short for the model to understand.',
          },
          correct: false,
          why: {
            es: 'La respuesta muestra que la entendió. Una pregunta más larga, sin el estado del reloj, tendría el mismo hueco.',
            en: 'The answer shows that it understood. A longer question without the state of the watch would have the same gap.',
          },
        },
        {
          id: 'still-learning',
          text: {
            es: 'El modelo todavía está aprendiendo cómo trabaja el taller.',
            en: 'The model is still learning how the shop operates.',
          },
          correct: false,
          why: {
            es: 'Responder preguntas no entrena el modelo. Dentro de un mes, sin el dato en la solicitud, estaría igual de perdido.',
            en: 'Answering questions doesn’t train the model. A month from now, without the fact in the request, it would be just as lost.',
          },
        },
      ],
    },
    {
      id: 'practice-plants-in-bloom',
      type: 'single',
      objective: 'tell-prompt-engineering-apart',
      prompt: {
        es: 'Mireya mejora el asistente de un jardín botánico. ¿Cuál de estos cambios es ingeniería de contexto?',
        en: 'Mireya is improving a botanical garden’s assistant. Which of these changes is context engineering?',
      },
      hint: {
        es: 'Busque el cambio que le muestra al modelo algo que antes no veía.',
        en: 'Look for the change that shows the model something it couldn’t see before.',
      },
      options: [
        {
          id: 'plants-in-bloom',
          text: {
            es: 'Agregar a cada solicitud las plantas que florecen esta semana',
            en: 'Adding the list of plants in bloom this week to each request',
          },
          correct: true,
          why: {
            es: 'Es un dato que cambia y que el modelo no podía conocer. Alguien del jardín tiene que mantener la lista al día.',
            en: 'It is a fact that changes and that the model couldn’t know. Someone at the garden has to keep the list up to date.',
          },
        },
        {
          id: 'two-sentences',
          text: {
            es: 'Cambiar «sea breve» por «responda en dos oraciones»',
            en: 'Changing “be brief” to “answer in two sentences”',
          },
          correct: false,
          why: {
            es: 'Es ingeniería de prompts. Lo que se pide queda más claro, y el modelo tiene los mismos datos que antes.',
            en: 'That is prompt engineering. What it asks for is clearer, and the model has the same facts as before.',
          },
        },
        {
          id: 'words-for-children',
          text: {
            es: 'Pedirle que use palabras que un niño pueda entender',
            en: 'Asking it to use words that a child can understand',
          },
          correct: false,
          why: {
            es: 'Es ingeniería de prompts, porque dice cómo debe sonar la respuesta. No agrega información sobre el jardín.',
            en: 'That is prompt engineering, because it says how the answer should sound. It adds no information about the garden.',
          },
        },
        {
          id: 'train-on-questions',
          text: {
            es: 'Entrenar un poco más el modelo con preguntas de visitantes',
            en: 'Training the model a little more on visitors’ questions',
          },
          correct: false,
          why: {
            es: 'Eso cambia el modelo. La ingeniería de contexto lo deja como está y trabaja con lo que recibe en cada solicitud.',
            en: 'That changes the model. Context engineering leaves it as it is and works on what it receives in each request.',
          },
        },
      ],
    },
    {
      id: 'practice-kayak-dog',
      type: 'multiple',
      objective: 'choose-pieces-put-context',
      prompt: {
        es: 'Leandro alquila kayaks. Algunos tipos de kayak admiten perros y otros no. Un cliente escribe: «¿Puedo llevar a mi perro en el kayak que reservé para mañana?». ¿Qué dos datos necesita el modelo para responder? Elija dos.',
        en: 'Leandro rents out kayaks. Some types allow dogs and others don’t. A customer writes: “Can I bring my dog in the kayak I booked for tomorrow?” Which two facts does the model need to answer? Choose two.',
      },
      hint: {
        es: 'Piense qué tendría que mirar Leandro para contestar él mismo.',
        en: 'Think about what Leandro would have to look up to answer it himself.',
      },
      options: [
        {
          id: 'his-booking',
          text: {
            es: 'La reserva de ese cliente, con el tipo de kayak',
            en: 'That customer’s booking, with the type of kayak',
          },
          correct: true,
          why: {
            es: 'La pregunta no dice qué kayak es. Ese dato está en la reserva, y la aplicación tiene que buscarlo.',
            en: 'The question doesn’t say which kayak it is. That fact is in the booking, and the application has to look it up.',
          },
        },
        {
          id: 'dog-rule',
          text: {
            es: 'La regla sobre perros para cada tipo de kayak',
            en: 'The rule about dogs for each type of kayak',
          },
          correct: true,
          why: {
            es: 'Con la reserva sola, el modelo sabría qué kayak es, pero no si admite perros.',
            en: 'With the booking alone, the model would know which kayak it is, but not whether it allows dogs.',
          },
        },
        {
          id: 'all-bookings',
          text: {
            es: 'Las reservas de todos los clientes de mañana',
            en: 'The bookings of all of tomorrow’s customers',
          },
          correct: false,
          why: {
            es: 'Traen datos de otras personas que este cliente no debe ver. También distraen de la única reserva que importa.',
            en: 'They bring in other people’s data, which this customer shouldn’t see. They also distract from the one booking that counts.',
          },
        },
        {
          id: 'price-list',
          text: {
            es: 'Los precios de los kayaks y de los chalecos',
            en: 'The prices of the kayaks and the life jackets',
          },
          correct: false,
          why: {
            es: 'Nadie preguntó por precios. Serían tokens que se pagan sin cambiar la respuesta.',
            en: 'Nobody asked about prices. They would be tokens you pay for that don’t change the answer.',
          },
        },
        {
          id: 'paddling-guide',
          text: {
            es: 'La guía para remar cuando hay viento en contra',
            en: 'The guide to paddling into a headwind',
          },
          correct: false,
          why: {
            es: 'Puede hacer falta en otra pregunta. En esta compite por la atención del modelo con los dos datos necesarios.',
            en: 'Another question may need it. In this one, it competes for the model’s attention with the two facts that are needed.',
          },
        },
      ],
    },
    {
      id: 'practice-buried-hour',
      type: 'single',
      objective: 'tell-prompt-engineering-apart',
      prompt: {
        es: 'El asistente de Mireya ya recibe el horario de las visitas guiadas y lo da bien. El problema es que la hora aparece al final de tres párrafos, y los visitantes no la ven. ¿Qué conviene cambiar?',
        en: 'Mireya’s assistant already receives the times of the guided tours and gives them correctly. The trouble is that the time comes at the end of three paragraphs, and visitors miss it. What should she change?',
      },
      hint: {
        es: 'Decida si falta un dato o si falta decir cómo presentarlo.',
        en: 'Decide what is missing: a fact, or an instruction on how to present it.',
      },
      options: [
        {
          id: 'say-how',
          text: {
            es: 'La instrucción, para que pida empezar por la hora',
            en: 'The instruction, so that it asks for the time first',
          },
          correct: true,
          why: {
            es: 'El dato ya está a la vista. Falta decir cómo presentarlo, y eso es ingeniería de prompts.',
            en: 'The fact is already in view. What is missing is how to present it, and that is prompt engineering.',
          },
        },
        {
          id: 'more-schedules',
          text: {
            es: 'El contexto, para que lleve también el horario del próximo año',
            en: 'The context, so that it also has next year’s times',
          },
          correct: false,
          why: {
            es: 'El horario necesario ya está. Con más fechas, el modelo tendría más texto y seguiría sin saber por dónde empezar.',
            en: 'The times it needs are already there. With more dates, the model would have more text and still not know where to start.',
          },
        },
        {
          id: 'visitor-memory',
          text: {
            es: 'La memoria, para que guarde las visitas de cada persona',
            en: 'The memory, so that it keeps each person’s past visits',
          },
          correct: false,
          why: {
            es: 'Serviría para recomendar una visita distinta. Aquí la hora correcta ya está en la respuesta.',
            en: 'That would help to suggest a different tour. Here the right time is already in the answer.',
          },
        },
        {
          id: 'larger-window',
          text: {
            es: 'El máximo de tokens de salida, para que la hora quepa en la respuesta',
            en: 'The maximum output tokens, so that the time fits in the answer',
          },
          correct: false,
          why: {
            es: 'La hora ya está en la respuesta, solo que al final. Subir ese máximo no cambia el orden en que escribe el modelo.',
            en: 'The time is already in the answer, only at the end. Raising that maximum doesn’t change the order the model writes in.',
          },
        },
      ],
    },
    {
      id: 'practice-rehearsal-room',
      type: 'single',
      objective: 'choose-pieces-put-context',
      prompt: {
        es: 'Nadia alquila una sala de ensayo. Con cada mensaje de una banda, su asistente recibe todos los anteriores, a veces 200. Caben, pero la respuesta tarda más cada mes y a veces usa una fecha que ya cambió. Las bandas suelen mencionar algo que acordaron antes. ¿Qué conviene probar?',
        en: 'Nadia rents out a rehearsal room. With each message from a band, her assistant receives all the earlier ones, sometimes 200. They fit, but the answer takes longer every month and sometimes uses a date that has since changed. Bands often mention something they agreed before. What should she try?',
      },
      hint: {
        es: 'Busque un cambio que quite mensajes viejos sin perder los acuerdos.',
        en: 'Look for a change that removes old messages without losing what was agreed.',
      },
      options: [
        {
          id: 'recent-plus-summary',
          text: {
            es: 'Enviar los últimos mensajes y un resumen de los demás',
            en: 'Sending the latest messages and a summary of the rest',
          },
          correct: true,
          why: {
            es: 'El modelo conserva los acuerdos y recibe muchos menos tokens. Nadia debe revisar que el resumen tenga las fechas vigentes.',
            en: 'The model keeps what was agreed and receives far fewer tokens. Nadia should check that the summary has the current dates.',
          },
        },
        {
          id: 'only-the-last',
          text: {
            es: 'Enviar solo el último mensaje, sin los anteriores',
            en: 'Sending only the last message, without the others',
          },
          correct: false,
          why: {
            es: 'Sería rápido, pero nadie entendería «a la hora que acordamos». Eso es recortar de más.',
            en: 'It would be fast, but “at the time we agreed” would mean nothing. That is trimming too much.',
          },
        },
        {
          id: 'switch-window',
          text: {
            es: 'Pasar a un modelo con una ventana más grande',
            en: 'Moving to a model with a bigger window',
          },
          correct: false,
          why: {
            es: 'Los 200 mensajes ya caben. Las fechas viejas seguirían ahí, y la conversación tendría más espacio para crecer.',
            en: 'The 200 messages already fit. The old dates would still be there, and the conversation would have more room to grow.',
          },
        },
        {
          id: 'longer-answers',
          text: {
            es: 'Subir el máximo de tokens de cada respuesta',
            en: 'Raising the maximum tokens for each answer',
          },
          correct: false,
          why: {
            es: 'Eso deja escribir respuestas más largas. La confusión viene de lo que el modelo recibe.',
            en: 'That allows longer answers. The confusion comes from what the model receives.',
          },
        },
      ],
    },
    {
      id: 'practice-two-contracts',
      type: 'single',
      objective: 'choose-pieces-put-context',
      prompt: {
        es: 'Una oficina de abogados le pide a un modelo que compare, cláusula por cláusula, dos contratos de 60,000 tokens cada uno. La ventana del modelo es de 100,000 tokens, y la comparación necesita los dos textos completos a la vez. ¿Qué conviene cambiar?',
        en: 'A law office asks a model to compare, clause by clause, two contracts of 60,000 tokens each. The model’s window is 100,000 tokens, and the comparison needs both complete texts at once. What should the office change?',
      },
      hint: {
        es: 'Sume los dos contratos y piense si aquí se puede recortar algo.',
        en: 'Add up the two contracts and ask yourself whether anything can be trimmed here.',
      },
      options: [
        {
          id: 'model-with-larger-window',
          text: {
            es: 'El modelo, por uno con una ventana de contexto más grande',
            en: 'The model, for one with a bigger context window',
          },
          correct: true,
          why: {
            es: 'Los contratos suman 120,000 tokens, sin contar la respuesta. Aquí hace falta todo el texto, así que el límite es la ventana.',
            en: 'The contracts add up to 120,000 tokens, without counting the answer. All of the text is needed here, so the limit is the window.',
          },
        },
        {
          id: 'summary-of-each',
          text: {
            es: 'Los contratos, por un resumen corto de cada uno',
            en: 'The contracts, for a short summary of each one',
          },
          correct: false,
          why: {
            es: 'Cabrían, pero un resumen puede perder justo la cláusula que es distinta.',
            en: 'They would fit, but a summary may lose the very clause that differs.',
          },
        },
        {
          id: 'compare-more-carefully',
          text: {
            es: 'La instrucción, por una que pida comparar con más cuidado',
            en: 'The instruction, for one that asks it to compare more carefully',
          },
          correct: false,
          why: {
            es: 'El modelo no puede comparar con cuidado un texto que no recibió completo.',
            en: 'The model can’t carefully compare a text it didn’t receive in full.',
          },
        },
        {
          id: 'memory-for-one-contract',
          text: {
            es: 'La memoria, por una que guarde el primer contrato',
            en: 'The memory, for one that keeps the first contract',
          },
          correct: false,
          why: {
            es: 'Lo que se guarda fuera del modelo tiene que volver al contexto para usarse, y los dos contratos juntos no caben ahí.',
            en: 'What is kept outside the model has to go back into the context to be used, and the two contracts don’t fit there together.',
          },
        },
      ],
    },
    {
      id: 'practice-afternoon-calls',
      type: 'single',
      objective: 'describe-application-remembers-things',
      prompt: {
        es: 'En abril, una clienta le escribe al asistente del taller de Karim que prefiere que la llamen por la tarde. En septiembre empieza otra conversación, y el asistente le propone llamarla a las 8 de la mañana. ¿Qué le falta a la aplicación?',
        en: 'In April, a customer tells the assistant at Karim’s repair shop that she prefers calls in the afternoon. In September she starts another conversation, and the assistant offers to call her at 8 in the morning. What is the application missing?',
      },
      hint: {
        es: 'Piense quién puede conservar un dato cuando la conversación termina.',
        en: 'Think about who can keep a fact once the conversation is over.',
      },
      options: [
        {
          id: 'store-and-return',
          text: {
            es: 'Guardar la preferencia y agregarla a las conversaciones nuevas',
            en: 'Saving the preference and adding it to new conversations',
          },
          correct: true,
          why: {
            es: 'Eso es memoria a largo plazo. El dato se guarda fuera del modelo y vuelve al contexto cuando la clienta escribe.',
            en: 'That is long-term memory. The fact is kept outside the model and goes back into the context when the customer writes.',
          },
        },
        {
          id: 'experienced-model',
          text: {
            es: 'Un modelo que haya conversado más veces con esa clienta',
            en: 'A model that has talked with that customer more often',
          },
          correct: false,
          why: {
            es: 'Conversar no cambia el modelo. Después de cien conversaciones seguiría sin conocer la preferencia, salvo que la aplicación se la envíe.',
            en: 'Talking doesn’t change the model. After a hundred conversations it still wouldn’t know the preference, unless the application sent it.',
          },
        },
        {
          id: 'told-to-remember',
          text: {
            es: 'Una instrucción que le pida no olvidar lo que dicen los clientes',
            en: 'An instruction telling it not to forget what customers say',
          },
          correct: false,
          why: {
            es: 'El modelo no tiene dónde guardarlo. En septiembre llegaría la instrucción, y la preferencia no.',
            en: 'The model has nowhere to keep it. In September the instruction would arrive, and the preference wouldn’t.',
          },
        },
        {
          id: 'window-as-archive',
          text: {
            es: 'Una ventana tan grande que los mensajes de abril no se borren',
            en: 'A window so big that April’s messages don’t get erased',
          },
          correct: false,
          why: {
            es: 'La ventana no es un archivo. En cada solicitud contiene lo que la aplicación envía, y en septiembre nadie envió lo de abril.',
            en: 'The window is not an archive. In each request it holds what the application sends, and in September nobody sent the messages from April.',
          },
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'quiz-chess-club',
      type: 'single',
      objective: 'explain-model-cannot-use',
      prompt: {
        es: 'El sitio de un club de ajedrez le envía a un modelo solo la pregunta de cada visitante. A «¿Cómo se mueve el caballo?» responde bien. A «¿Quién ganó el torneo del club el domingo?» da un nombre equivocado. ¿Qué explica la diferencia?',
        en: 'A chess club’s website sends a model only each visitor’s question. To “How does the knight move?” it gives the right answer. To “Who won the club tournament on Sunday?” it gives the wrong name. What explains the difference?',
      },
      options: [
        {
          id: 'rule-learned-result-missing',
          text: {
            es: 'La regla la aprendió al entrenarse, y el resultado no le llegó.',
            en: 'It learned the rule in training, and the result never reached it.',
          },
          correct: true,
          why: {
            es: 'Las reglas del ajedrez están en muchísimos textos. El resultado tendría que enviarlo el club junto con la pregunta.',
            en: 'The rules of chess are in a great many texts. The club would have to send the result along with the question.',
          },
        },
        {
          id: 'cannot-handle-names',
          text: {
            es: 'El modelo entiende de reglas, pero no de nombres de personas.',
            en: 'The model is good with rules, but not with people’s names.',
          },
          correct: false,
          why: {
            es: 'Trabaja con nombres si los tiene a la vista. Con la tabla del torneo en la solicitud, podría encontrar al ganador.',
            en: 'It can work with names when it can see them. With the tournament table in the request, it could find the winner.',
          },
        },
        {
          id: 'ran-out-of-room',
          text: {
            es: 'La segunda pregunta está escrita con menos claridad que la primera.',
            en: 'The second question is written less clearly than the first.',
          },
          correct: false,
          why: {
            es: 'Las dos son claras, y el modelo contestó lo que le preguntaban. Lo que falta es el dato.',
            en: 'Both are clear, and the model answered what it was asked. What is missing is the fact.',
          },
        },
        {
          id: 'recent-takes-longer',
          text: {
            es: 'El modelo vio el resultado, pero tarda en aprender lo reciente.',
            en: 'The model saw the result, but recent things take it longer to learn.',
          },
          correct: false,
          why: {
            es: 'Solo recibe la pregunta, así que no vio el resultado. Esperar tampoco sirve, porque responder no lo entrena.',
            en: 'It receives only the question, so it never saw the result. Waiting won’t help either, because answering doesn’t train it.',
          },
        },
      ],
    },
    {
      id: 'quiz-water-delivery',
      type: 'multiple',
      objective: 'explain-model-cannot-use',
      prompt: {
        es: 'Los clientes de una distribuidora de agua preguntan «¿A qué hora llega mi pedido?». El modelo recibe unas instrucciones y la pregunta, y contesta con una hora inventada. ¿Qué dos cambios le dan información que no tenía? Elija dos.',
        en: 'Customers of a water delivery company ask “What time does my order arrive?” The model receives some instructions and the question, and answers with a made-up time. Which two changes give it information it didn’t have? Choose two.',
      },
      options: [
        {
          id: 'todays-route',
          text: {
            es: 'Agregar la ruta de reparto de hoy, con sus horas',
            en: 'Adding today’s delivery route, with its times',
          },
          correct: true,
          why: {
            es: 'Las horas cambian cada día. La aplicación tiene que buscarlas y enviarlas con cada pregunta.',
            en: 'The times change every day. The application has to look them up and send them with each question.',
          },
        },
        {
          id: 'customer-address',
          text: {
            es: 'Agregar la dirección de la persona que pregunta',
            en: 'Adding the address of the person who is asking',
          },
          correct: true,
          why: {
            es: 'Con la ruta sola, el modelo no sabría cuál de las paradas es la de esa persona.',
            en: 'With the route alone, the model wouldn’t know which of the stops belongs to that person.',
          },
        },
        {
          id: 'only-if-sure',
          text: {
            es: 'Pedirle que conteste solo cuando esté seguro',
            en: 'Asking it to answer only when it is sure',
          },
          correct: false,
          why: {
            es: 'Puede evitar algunas horas inventadas. La verdadera sigue sin llegarle.',
            en: 'It may prevent some made-up times. The real one still doesn’t reach it.',
          },
        },
        {
          id: 'double-check',
          text: {
            es: 'Pedirle que revise la hora antes de contestar',
            en: 'Asking it to check the time before it answers',
          },
          correct: false,
          why: {
            es: 'No tiene con qué compararla. Revisaría una hora inventada contra la misma pregunta.',
            en: 'It has nothing to compare it with. It would be checking a made-up time against the same question.',
          },
        },
        {
          id: 'shorter-instructions',
          text: {
            es: 'Escribir las instrucciones con frases más claras',
            en: 'Writing the instructions in clearer sentences',
          },
          correct: false,
          why: {
            es: 'Ayuda a que entienda qué hacer. Por clara que sea, una instrucción como «dé la hora» no trae la hora.',
            en: 'That helps it understand what to do. However clear it is, an instruction like “give the time” doesn’t bring the time.',
          },
        },
      ],
    },
    {
      id: 'quiz-parking-spaces',
      type: 'single',
      objective: 'tell-prompt-engineering-apart',
      prompt: {
        es: 'El equipo de un estacionamiento reescribió once veces la instrucción de su asistente, que todavía se equivoca al decir cuántos lugares quedan. Ese número cambia a cada minuto y está en el sistema de la entrada. ¿Qué conviene hacer?',
        en: 'The team at a parking garage has rewritten its assistant’s instruction eleven times. The assistant still gets the number of free spaces wrong. That number changes every minute, and the system at the entrance has it. What should they do?',
      },
      options: [
        {
          id: 'read-and-send',
          text: {
            es: 'Leer el número en el sistema de la entrada y enviarlo con cada pregunta',
            en: 'Read the number from the entrance system and send it with each question',
          },
          correct: true,
          why: {
            es: 'El dato existe, y un programa puede buscarlo en el momento. Ponerlo a la vista del modelo es ingeniería de contexto.',
            en: 'The fact exists, and a program can look it up on the spot. Putting it in front of the model is context engineering.',
          },
        },
        {
          id: 'twelfth-version',
          text: {
            es: 'Escribir otra versión que exija dar siempre el número exacto',
            en: 'Write another version that insists on giving the exact number',
          },
          correct: false,
          why: {
            es: 'Exigir el número no lo trae. El modelo puede inventar uno que parezca muy preciso.',
            en: 'Insisting on the number doesn’t bring it in. The model can make up one that looks very precise.',
          },
        },
        {
          id: 'nightly-training',
          text: {
            es: 'Entrenar el modelo cada noche con los números de ese día',
            en: 'Train the model every night on that day’s numbers',
          },
          correct: false,
          why: {
            es: 'El modelo conocería los lugares de ayer. La persona pregunta por los que hay en este minuto.',
            en: 'The model would know yesterday’s spaces. The person is asking about the ones free this minute.',
          },
        },
        {
          id: 'example-number',
          text: {
            es: 'Agregar a la instrucción un ejemplo que diga «Quedan 14 lugares»',
            en: 'Add an example to the instruction that says “14 spaces left”',
          },
          correct: false,
          why: {
            es: 'Un ejemplo enseña cómo debe verse la respuesta. El modelo podría copiar el 14 aunque no quede ninguno.',
            en: 'An example shows what the answer should look like. The model could copy the 14 even when there are none left.',
          },
        },
      ],
    },
    {
      id: 'quiz-two-changes-courier',
      type: 'single',
      objective: 'tell-prompt-engineering-apart',
      prompt: {
        es: 'Una mensajería cambió la instrucción «Ayude al cliente» por «Diga la hora de entrega y después el costo». Luego hizo que cada solicitud llevara el recorrido del paquete por el que preguntan. ¿Qué nombre describe mejor cada cambio?',
        en: 'A courier company changed the instruction “Help the customer” to “Give the delivery time, then the cost.” Then it made each request carry the tracking history of the package being asked about. Which name describes each change best?',
      },
      options: [
        {
          id: 'prompt-then-context',
          text: {
            es: 'Ingeniería de prompts el primero, ingeniería de contexto el segundo',
            en: 'Prompt engineering for the first, context engineering for the second',
          },
          correct: true,
          why: {
            es: 'El primero mejora cómo se pide. El segundo le muestra al modelo un dato distinto en cada solicitud.',
            en: 'The first improves how they ask. The second shows the model a different fact in each request.',
          },
        },
        {
          id: 'context-then-prompt',
          text: {
            es: 'Ingeniería de contexto el primero, ingeniería de prompts el segundo',
            en: 'Context engineering for the first, prompt engineering for the second',
          },
          correct: false,
          why: {
            es: 'Es al revés. La instrucción nueva no agrega ningún dato, y el recorrido del paquete sí.',
            en: 'It is the other way around. The new instruction adds no facts, and the tracking history does.',
          },
        },
        {
          id: 'prompt-then-training',
          text: {
            es: 'Ingeniería de prompts el primero, entrenamiento del modelo el segundo',
            en: 'Prompt engineering for the first, model training for the second',
          },
          correct: false,
          why: {
            es: 'El modelo no cambió. Recibe el recorrido en una solicitud y en la siguiente ya no lo tiene, salvo que se lo envíen otra vez.',
            en: 'The model didn’t change. It receives the history in one request and no longer has it in the next, unless it is sent again.',
          },
        },
        {
          id: 'both-training',
          text: {
            es: 'Entrenamiento del modelo los dos, porque el asistente responde mejor',
            en: 'Model training for both, because the assistant answers better',
          },
          correct: false,
          why: {
            es: 'Una respuesta mejor no prueba que el modelo haya cambiado. Aquí mejoraron la instrucción y la información que la acompaña.',
            en: 'A better answer doesn’t prove that the model changed. What improved here is the instruction and the information that goes with it.',
          },
        },
      ],
    },
    {
      id: 'quiz-fabric-store',
      type: 'single',
      objective: 'choose-pieces-put-context',
      prompt: {
        es: 'Una tienda de telas tiene 2,800 tokens libres para datos en la ventana de su modelo. Un cliente pregunta si la tela que compró el martes se puede lavar con agua caliente. ¿Qué conviene agregar a la solicitud?',
        en: 'A fabric store has 2,800 tokens free for data in its model’s window. A customer asks whether the fabric he bought on Tuesday can be washed in hot water. What should the store add to the request?',
      },
      options: [
        {
          id: 'purchase-and-care',
          text: {
            es: 'Su compra del martes y cómo se lava esa tela (500 tokens)',
            en: 'His Tuesday purchase and how to wash that fabric (500 tokens)',
          },
          correct: true,
          why: {
            es: 'Lleva los dos datos necesarios. Quedan 2,300 tokens sin usar, y no hace falta llenarlos.',
            en: 'It has the two facts that are needed. That leaves 2,300 tokens unused, and there is no need to fill them.',
          },
        },
        {
          id: 'purchase-and-all-care',
          text: {
            es: 'Su compra del martes y cómo se lavan las 90 telas (3,600 tokens)',
            en: 'His Tuesday purchase and how to wash all 90 fabrics (3,600 tokens)',
          },
          correct: false,
          why: {
            es: 'Pasa de los 2,800 tokens libres. Aunque cupiera, 89 de esas telas no tienen que ver con la pregunta.',
            en: 'It is over the 2,800 free tokens. Even if it fit, 89 of those fabrics have nothing to do with the question.',
          },
        },
        {
          id: 'purchase-and-prices',
          text: {
            es: 'Su compra del martes y los precios de todas las telas (2,600 tokens)',
            en: 'His Tuesday purchase and the prices of all the fabrics (2,600 tokens)',
          },
          correct: false,
          why: {
            es: 'Cabe, pero falta lo que el cliente pregunta. Los precios gastarían casi todo el espacio sin decir cómo se lava la tela.',
            en: 'It fits, but what the customer is asking is missing. The prices would use nearly all the space without saying how to wash the fabric.',
          },
        },
        {
          id: 'nothing-else',
          text: {
            es: 'Ningún dato más, para que la respuesta sea más barata (0 tokens)',
            en: 'No more data, so that the answer is cheaper (0 tokens)',
          },
          correct: false,
          why: {
            es: 'El modelo no sabría de qué tela le hablan. Ahorrar tokens sirve cuando los que quedan alcanzan para responder.',
            en: 'The model wouldn’t know which fabric he means. Saving tokens helps when the ones left are enough to answer.',
          },
        },
      ],
    },
    {
      id: 'quiz-airport-tools',
      type: 'multiple',
      objective: 'choose-pieces-put-context',
      prompt: {
        es: 'El asistente de un aeropuerto pasa por alto datos que sí recibió. Cada solicitud lleva 30 herramientas, aunque la tarea usa solo 2, y 20 fragmentos de documentos, aunque solo 3 tratan de la pregunta. Todo cabe en la ventana. ¿Qué dos cambios conviene probar? Elija dos.',
        en: 'An airport’s assistant overlooks facts that it did receive. Each request carries 30 tools, though the task uses only 2, and 20 chunks of documents, though only 3 are about the question. Everything fits in the window. Which two changes are worth trying? Choose two.',
      },
      options: [
        {
          id: 'only-task-tools',
          text: {
            es: 'Enviar solo las herramientas que usa esa tarea',
            en: 'Sending only the tools that the task uses',
          },
          correct: true,
          why: {
            es: 'Las otras 28 descripciones gastan tokens en cada solicitud y compiten por la atención del modelo.',
            en: 'The other 28 descriptions use tokens in every request and compete for the model’s attention.',
          },
        },
        {
          id: 'drop-unrelated-chunks',
          text: {
            es: 'Quitar los fragmentos que tratan de otros temas',
            en: 'Removing the chunks that are about other topics',
          },
          correct: true,
          why: {
            es: 'Los tres útiles quedan a la vista, sin otros diecisiete alrededor.',
            en: 'The three useful ones are in plain view, without seventeen others around them.',
          },
        },
        {
          id: 'repeat-instructions',
          text: {
            es: 'Repetir las instrucciones después de cada fragmento',
            en: 'Repeating the instructions after each chunk',
          },
          correct: false,
          why: {
            es: 'Serían veinte copias del mismo texto en una solicitud que ya lleva demasiado.',
            en: 'That would be twenty copies of the same text in a request that already carries too much.',
          },
        },
        {
          id: 'double-window',
          text: {
            es: 'Pedir en las instrucciones que preste más atención',
            en: 'Asking it in the instructions to pay more attention',
          },
          correct: false,
          why: {
            es: 'Las 28 herramientas y los 17 fragmentos de más seguirían ahí, compitiendo con lo que importa.',
            en: 'The 28 extra tools and the 17 extra chunks would still be there, competing with what matters.',
          },
        },
        {
          id: 'no-documents',
          text: {
            es: 'Quitar los 20 fragmentos para ahorrar tokens',
            en: 'Removing all 20 chunks to save tokens',
          },
          correct: false,
          why: {
            es: 'Se irían también los tres que hacen falta, y el modelo respondería sin los datos del aeropuerto.',
            en: 'The three that are needed would go too, and the model would answer without the airport’s facts.',
          },
        },
      ],
    },
    {
      id: 'quiz-trip-to-lisbon',
      type: 'single',
      objective: 'describe-application-remembers-things',
      prompt: {
        es: 'En una aplicación de idiomas, una alumna cuenta que viaja a Lisboa, y el asistente lo menciona varias veces en esa charla. Al día siguiente empieza una charla nueva, y el asistente le pregunta para qué estudia portugués. ¿Qué explica las dos cosas?',
        en: 'In a language app, a student says she is traveling to Lisbon, and the assistant mentions it several times in that chat. The next day she starts a new chat, and the assistant asks why she is studying Portuguese. What explains both things?',
      },
      options: [
        {
          id: 'short-term-only',
          text: {
            es: 'La aplicación reenvía los mensajes de una charla y no guarda datos para otras.',
            en: 'The app resends the messages of one chat and keeps no facts for others.',
          },
          correct: true,
          why: {
            es: 'Tiene memoria a corto plazo. Con memoria a largo plazo, guardaría el viaje y lo agregaría a la charla nueva.',
            en: 'It has short-term memory. With long-term memory, it would save the trip and add it to the new chat.',
          },
        },
        {
          id: 'learned-then-forgot',
          text: {
            es: 'El modelo aprendió el dato al conversar y lo olvidó durante la noche.',
            en: 'The model learned the fact while chatting and forgot it overnight.',
          },
          correct: false,
          why: {
            es: 'El modelo no aprende al conversar. El primer día, el dato estaba en los mensajes que recibía en cada solicitud.',
            en: 'The model doesn’t learn by chatting. On the first day, the fact was in the messages it received with each request.',
          },
        },
        {
          id: 'window-filled-up',
          text: {
            es: 'La ventana de contexto se llenó el primer día y quedó sin espacio para el segundo.',
            en: 'The context window filled up on the first day and had no room for the second.',
          },
          correct: false,
          why: {
            es: 'La ventana no acumula charlas. Cada solicitud de la charla nueva empieza con lo que la aplicación decide enviar.',
            en: 'The window doesn’t pile up chats. Each request in the new chat starts with whatever the app decides to send.',
          },
        },
        {
          id: 'vague-question',
          text: {
            es: 'La alumna no pidió en la charla nueva que el modelo recordara la anterior.',
            en: 'The student didn’t ask the model in the new chat to remember the earlier one.',
          },
          correct: false,
          why: {
            es: 'Pedirlo no alcanza. Si la aplicación no guardó la charla anterior, el modelo no tiene de dónde sacarla.',
            en: 'Asking isn’t enough. If the app didn’t save the earlier chat, the model has nowhere to get it from.',
          },
        },
      ],
    },
    {
      id: 'quiz-hiking-club',
      type: 'single',
      objective: 'describe-application-remembers-things',
      prompt: {
        es: 'Un club de caminatas agrega memoria a largo plazo al asistente que recomienda rutas. En una charla, un socio saluda, comenta que hoy llueve y dice que prefiere rutas de menos de dos horas. ¿Qué conviene guardar, con su permiso?',
        en: 'A hiking club adds long-term memory to the assistant that suggests trails. In one chat, a member says hello, mentions that it’s raining today and says he prefers trails under two hours. What should the club save, with his permission?',
      },
      options: [
        {
          id: 'the-preference',
          text: {
            es: 'Que prefiere las rutas de menos de dos horas',
            en: 'That he prefers trails under two hours',
          },
          correct: true,
          why: {
            es: 'Es una preferencia que sirve para la próxima recomendación. También puede cambiar, así que el socio debe poder corregirla.',
            en: 'It is a preference that helps with the next suggestion. It can also change, so the member should be able to correct it.',
          },
        },
        {
          id: 'the-weather',
          text: {
            es: 'Que el día de la charla llovía donde él estaba',
            en: 'That it was raining where he was on the day of the chat',
          },
          correct: false,
          why: {
            es: 'Deja de servir en pocas horas. Más adelante, sería un dato viejo que distrae.',
            en: 'It stops being useful within hours. Later on, it would be an old fact that distracts.',
          },
        },
        {
          id: 'the-whole-chat',
          text: {
            es: 'La charla completa, para enviarla con cada mensaje futuro',
            en: 'The whole chat, to send it with every future message',
          },
          correct: false,
          why: {
            es: 'Los saludos y la lluvia viajarían en cada solicitud, junto con lo único que sirve.',
            en: 'The greetings and the rain would travel in every request, along with the only useful part.',
          },
        },
        {
          id: 'nothing-to-save',
          text: {
            es: 'Nada, porque el modelo ya leyó lo que prefiere',
            en: 'Nothing, because the model has already read what he prefers',
          },
          correct: false,
          why: {
            es: 'El modelo no recuerda las charlas anteriores. Si nadie guarda la preferencia, el socio tendrá que repetirla.',
            en: 'The model doesn’t recall earlier chats. If nobody saves the preference, the member will have to repeat it.',
          },
        },
      ],
    },
  ],
  flashcards: [
    {
      id: 'card-context',
      front: {
        es: '¿Qué es el contexto de un modelo?',
        en: 'What is a model’s context?',
      },
      back: {
        es: 'Todo lo que tiene a la vista cuando responde una solicitud: las instrucciones, la pregunta, los datos y los mensajes anteriores.',
        en: 'Everything it can see when it answers a request: the instructions, the question, the data and the earlier messages.',
      },
    },
    {
      id: 'card-asking-showing',
      front: {
        es: '¿En qué se diferencian la ingeniería de prompts y la de contexto?',
        en: 'How do prompt engineering and context engineering differ?',
      },
      back: {
        es: 'La de prompts se ocupa de cómo se pide. La de contexto decide qué información recibe el modelo en cada solicitud.',
        en: 'Prompt engineering works on how you ask. Context engineering decides what information the model receives in each request.',
      },
    },
    {
      id: 'card-todays-price',
      front: {
        es: 'Un asistente inventa el precio de hoy. ¿Qué lo corrige?',
        en: 'An assistant makes up today’s price. What fixes it?',
      },
      back: {
        es: 'Enviar el precio junto con la pregunta. Una instrucción mejor escrita no trae el dato.',
        en: 'Sending the price along with the question. A better-written instruction doesn’t bring in the fact.',
      },
    },
    {
      id: 'card-system-prompt',
      front: {
        es: '¿Qué es el prompt del sistema?',
        en: 'What is the system prompt?',
      },
      back: {
        es: 'Las instrucciones que la aplicación pone antes de cada conversación y que el usuario no escribe.',
        en: 'The instructions that the application puts before every conversation and that the user does not write.',
      },
    },
    {
      id: 'card-too-much',
      front: {
        es: 'Todo cabe en la ventana. ¿Por qué no enviarlo todo?',
        en: 'Everything fits in the window. Why not send it all?',
      },
      back: {
        es: 'Lo que no ayuda compite por la atención del modelo, se paga y alarga la espera.',
        en: 'What doesn’t help competes for the model’s attention, costs money and makes the wait longer.',
      },
    },
    {
      id: 'card-trimming',
      front: {
        es: '¿Cuáles son cuatro formas de recortar el contexto?',
        en: 'What are four ways to trim the context?',
      },
      back: {
        es: 'Buscar solo la parte útil de los documentos, resumir los mensajes viejos, mostrar solo las herramientas de la tarea y dejar fuera lo que nadie preguntó.',
        en: 'Find only the useful part of the documents, sum up old messages, show only the tools the task needs, and leave out what nobody asked about.',
      },
    },
    {
      id: 'card-same-conversation',
      front: {
        es: '¿Cómo sabe un asistente lo que usted escribió hace cinco minutos?',
        en: 'How does an assistant know what you wrote five minutes ago?',
      },
      back: {
        es: 'La aplicación envía otra vez esos mensajes junto con el nuevo. El modelo no los guarda.',
        en: 'The application sends those messages again with the new one. The model doesn’t keep them.',
      },
    },
    {
      id: 'card-two-memories',
      front: {
        es: '¿Para qué sirve cada memoria, la de corto y la de largo plazo?',
        en: 'What is each kind of memory for, short-term and long-term?',
      },
      back: {
        es: 'La de corto plazo, para seguir una conversación. La de largo plazo, para tener datos y preferencias en las siguientes.',
        en: 'Short-term memory is for following one conversation. Long-term memory is for having facts and preferences in later ones.',
      },
    },
  ],
}
