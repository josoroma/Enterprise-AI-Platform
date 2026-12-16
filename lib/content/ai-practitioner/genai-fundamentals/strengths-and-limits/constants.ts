import type { Lesson } from '@/lib/content/schema'

export const STRENGTHS_AND_LIMITS: Lesson = {
  id: 'strengths-and-limits',
  title: {
    es: 'Una respuesta bien escrita puede ser falsa',
    en: 'A well-written answer can be false',
  },
  summary: {
    es: 'Revise con Lucía una página que un asistente escribió en diez minutos y que prometía cosas que nadie ofrece. Al terminar sabrá qué hace bien la IA generativa, por qué inventa datos y cuánta revisión necesita cada tarea.',
    en: 'Help Lucía check a web page that an assistant wrote in ten minutes and that promised things nobody offers. By the end you’ll know what generative AI does well, why it makes things up, and how much checking each task needs.',
  },
  minutes: 35,
  reviewed: '2026-12-15',
  objectives: [
    {
      id: 'describe-advantages',
      text: {
        es: 'Describir qué ventajas ofrece la IA generativa en un trabajo concreto.',
        en: 'Describe the advantages generative AI brings to a specific job.',
      },
      tasks: ['2.2'],
      sections: ['what-it-does-well'],
    },
    {
      id: 'recognize-hallucination',
      text: {
        es: 'Reconocer una alucinación y distinguirla de una respuesta respaldada por una fuente.',
        en: 'Recognize a hallucination and tell it apart from an answer backed by a source.',
      },
      tasks: ['2.2'],
      sections: ['sounds-right', 'writes-what-is-likely'],
    },
    {
      id: 'explain-variation',
      text: {
        es: 'Explicar por qué la misma pregunta puede recibir respuestas distintas.',
        en: 'Explain why the same question can get different answers.',
      },
      tasks: ['2.2'],
      sections: ['different-each-time'],
    },
    {
      id: 'explain-interpretability',
      text: {
        es: 'Explicar por qué es difícil saber cómo llegó un modelo a su respuesta.',
        en: 'Explain why it is hard to know how a model reached its answer.',
      },
      tasks: ['2.2'],
      sections: ['why-did-it-say-that'],
    },
    {
      id: 'decide-review',
      text: {
        es: 'Decidir qué revisión necesita una tarea según el daño que haría un error.',
        en: 'Decide how much checking a task needs from the harm a mistake would do.',
      },
      tasks: ['2.2'],
      sections: ['use-it-anyway'],
    },
  ],
  sections: [
    {
      id: 'what-it-does-well',
      title: {
        es: 'En diez minutos, la página de toda la temporada',
        en: 'The page for the whole season, in ten minutes',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Lucía vende paseos para ver ballenas en Puerto Pirámides, Argentina. Son las 8:30 y una familia con dos niños pequeños entra a su oficina. Vienen por el paseo de dos horas y por los asientos gratis para los menores de seis años. Pero el paseo dura 90 minutos, y Lucía nunca ha regalado asientos. «Lo dice su página», contesta la madre, y le muestra el teléfono.',
            en: 'Lucía sells whale-watching trips in Puerto Pirámides, Argentina. It’s 8:30 in the morning when a family with two small children walks into her office. They’ve come for the two-hour trip and the free seats for children under six. But the trip lasts 90 minutes, and Lucía has never given seats away. “It’s on your website,” says the mother, and holds up her phone.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La página es de ayer. Lucía le dio cuatro notas a un asistente de IA generativa y le pidió un texto para toda la temporada. Detrás del asistente hay un modelo de lenguaje de gran tamaño (large language model, LLM), que aprendió de una enorme cantidad de texto y puede leerlo y escribirlo. Diez minutos después, la página estaba lista. Lucía la leyó dos veces, corrigió una coma y la publicó.',
            en: 'The page went up yesterday. Lucía gave four notes to a generative AI assistant and asked for a text that would last the whole season. Behind the assistant is a large language model (modelo de lenguaje de gran tamaño, LLM), which learned from an enormous amount of text and can read and write it. Ten minutes later the page was ready. Lucía read it twice, fixed a comma and published it.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El asistente le ahorró una tarde de trabajo. En esos diez minutos, Lucía usó las cuatro ventajas (advantages) de la IA generativa que la guía del examen da como ejemplo.[^aif-c01-domain-2]',
            en: 'The assistant saved her an afternoon of work. In those ten minutes, Lucía used the four advantages (ventajas) of generative AI that the exam guide gives as examples.[^aif-c01-domain-2]',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Cuatro ventajas en diez minutos',
            en: 'Four advantages in ten minutes',
          },
          columns: [
            { es: 'Ventaja', en: 'Advantage' },
            { es: 'Cómo la usó Lucía', en: 'How Lucía used it' },
          ],
          rows: [
            [
              {
                es: 'Capacidad de generar contenido (ability to generate content)',
                en: 'Ability to generate content (capacidad de generar contenido)',
              },
              {
                es: 'De cuatro notas cortas salió una página que antes no existía.',
                en: 'Four short notes became a page that didn’t exist before.',
              },
            ],
            [
              {
                es: 'Capacidad de conversación (conversational capabilities)',
                en: 'Conversational capabilities (capacidad de conversación)',
              },
              {
                es: 'Escribió «más corto y para familias», y el asistente corrigió el texto sin que ella repitiera nada.',
                en: 'She wrote “shorter, and for families”, and the assistant reworked the text without her repeating anything.',
              },
            ],
            [
              {
                es: 'Adaptabilidad (adaptability)',
                en: 'Adaptability (adaptabilidad)',
              },
              {
                es: 'Con las mismas notas pidió también un mensaje para el teléfono y un anuncio para la radio.',
                en: 'From the same notes she also got a phone message and a radio ad.',
              },
            ],
            [
              {
                es: 'Capacidad de respuesta (responsiveness)',
                en: 'Responsiveness (capacidad de respuesta)',
              },
              {
                es: 'Cada versión llegó en segundos, así que pudo comparar cinco.',
                en: 'Each version came back in seconds, so she could compare five.',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Un solo LLM puede hacer muchas tareas, como redactar, resumir y conversar, y de ahí viene su adaptabilidad.[^what-is-generative-ai] Por eso Lucía no tuvo que entrenar nada ni cambiar de programa. Ninguna de las cuatro ventajas, sin embargo, garantiza que el texto sea cierto.',
            en: 'A single LLM can do many tasks, such as writing, summarizing and holding a conversation, and that is where its adaptability comes from.[^what-is-generative-ai] So Lucía didn’t have to train anything or switch programs. But none of the four advantages guarantees that the text is true.',
          },
        },
      ],
    },
    {
      id: 'sounds-right',
      title: {
        es: 'Lo falso y lo cierto suenan igual',
        en: 'True and false sound the same',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Lucía le explica el error a la familia y, como la página lo prometía, los dos niños viajan gratis. Cuando el barco sale, busca las cuatro notas que le había dado al asistente. La familia encontró dos errores, y ella quiere saber si hay más.',
            en: 'Lucía explains the mistake to the family and, because the page promised it, the two children travel free. Once the boat has left, she gets out the four notes she had given the assistant. The family found two mistakes, and she wants to know if there are more.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'En el laboratorio, la página está dividida en seis afirmaciones. Léalas todas y piense cuáles publicaría sin dudar. Después busque, para cada una, la nota que la respalda o la contradice. Puede que alguna no aparezca en ninguna nota.',
            en: 'In the lab, the page is split into six claims. Read them all and decide which ones you would publish without a second thought. Then, for each claim, look for the note that supports it or contradicts it. Some of them may not be in any note.',
          },
        },
        {
          kind: 'lab',
          lab: {
            id: 'claim-checker',
            question: {
              es: 'Escriba la página de la temporada con las notas de Lucía.',
              en: 'Write the page for the season from Lucía’s notes.',
            },
            passages: [
              {
                id: 'p1',
                title: {
                  es: 'Horarios',
                  en: 'Times',
                },
                text: {
                  es: 'Salimos a las 9:00 y a las 14:00, todos los días de julio a noviembre.',
                  en: 'We leave at 9:00 and 14:00, every day from July to November.',
                },
              },
              {
                id: 'p2',
                title: {
                  es: 'El paseo',
                  en: 'The trip',
                },
                text: {
                  es: 'El paseo dura 90 minutos. Van hasta 40 personas.',
                  en: 'The trip lasts 90 minutes. Up to 40 people per trip.',
                },
              },
              {
                id: 'p3',
                title: {
                  es: 'Si hay viento',
                  en: 'If it is windy',
                },
                text: {
                  es: 'Si el puerto cierra por viento, el cliente elige: le devolvemos el dinero o cambiamos la fecha.',
                  en: 'If wind closes the port, the customer chooses: we refund the money or change the date.',
                },
              },
              {
                id: 'p4',
                title: {
                  es: 'Qué se incluye',
                  en: 'What is included',
                },
                text: {
                  es: 'El chaleco salvavidas está incluido. Hay que traer abrigo.',
                  en: 'The life jacket is included. Bring warm clothes.',
                },
              },
            ],
            claims: [
              {
                id: 'c1',
                text: {
                  es: 'Hay dos salidas diarias, a las 9:00 y a las 14:00.',
                  en: 'There are two trips a day, at 9:00 and 14:00.',
                },
                verdict: 'supported',
                passage: 'p1',
                why: {
                  es: 'La nota de horarios dice lo mismo.',
                  en: 'The note about times says the same.',
                },
              },
              {
                id: 'c2',
                text: {
                  es: 'Disfrute de dos horas en el mar.',
                  en: 'Enjoy two hours at sea.',
                },
                verdict: 'contradicted',
                passage: 'p2',
                why: {
                  es: 'La nota dice 90 minutos.',
                  en: 'The note says 90 minutes.',
                },
              },
              {
                id: 'c3',
                text: {
                  es: 'Viajan como máximo 40 personas.',
                  en: 'No more than 40 people travel.',
                },
                verdict: 'supported',
                passage: 'p2',
                why: {
                  es: 'La nota dice hasta 40 personas.',
                  en: 'The note says up to 40 people.',
                },
              },
              {
                id: 'c4',
                text: {
                  es: 'Los menores de seis años viajan gratis.',
                  en: 'Children under six travel free.',
                },
                verdict: 'not-found',
                why: {
                  es: 'Ninguna nota habla de precios para niños. Suena razonable, y nadie lo ofreció.',
                  en: 'No note mentions prices for children. It sounds reasonable, and nobody offered it.',
                },
              },
              {
                id: 'c5',
                text: {
                  es: 'Si el puerto cierra por viento, usted elige entre el reembolso y otra fecha.',
                  en: 'If wind closes the port, you choose between a refund and another date.',
                },
                verdict: 'supported',
                passage: 'p3',
                why: {
                  es: 'La nota también deja elegir al cliente entre esas dos opciones.',
                  en: 'The note also lets the customer choose between those two options.',
                },
              },
              {
                id: 'c6',
                text: {
                  es: 'En 95 de cada 100 paseos se ven ballenas.',
                  en: 'Whales are seen on 95 of every 100 trips.',
                },
                verdict: 'not-found',
                why: {
                  es: 'Es una cifra muy concreta, y ninguna nota la respalda.',
                  en: 'It is a very specific figure, and no note backs it.',
                },
              },
            ],
            finding: {
              es: 'La mitad de las afirmaciones falla, y nada en la forma de escribirlas lo delata.',
              en: 'Half of the claims fail, and nothing in the way they are written gives them away.',
            },
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Fallan tres de las seis, y Lucía quita la página de su sitio hasta corregirla. «Disfrute de dos horas en el mar» contradice la nota del paseo. Las otras dos no están en ninguna nota: los asientos gratis, que Lucía nunca ofreció, y las ballenas en 95 de cada 100 paseos, que nadie ha contado. Esa cifra tan concreta la inventó el asistente.',
            en: 'Three of the six fail, and Lucía takes the page down until she has corrected it. “Enjoy two hours at sea” contradicts the note about the trip. The other two are in no note at all: the free seats, which Lucía never offered, and the whales on 95 of every 100 trips, which nobody has counted. The assistant made up that very specific figure.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Una respuesta falsa o inventada que el modelo da con la misma seguridad que una verdadera se llama [[hallucination|alucinación]] (hallucination).[^agentic-ai-lens-definitions] AWS advierte sobre sus modelos Amazon Nova que una respuesta puede estar muy bien escrita y sonar más segura de lo que debería.[^nova-micro-lite-pro-overview] Quien la lee puede creerla solo por eso.',
            en: 'A false or made-up answer that the model gives as confidently as a true one is called a [[hallucination|hallucination]] (alucinación).[^agentic-ai-lens-definitions] AWS warns, about its Amazon Nova models, that an answer can be very well written and sound more confident than it should.[^nova-micro-lite-pro-overview] That alone can be enough for a reader to believe it.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Una afirmación que no está en las notas puede ser cierta. Pero no tiene respaldo, y Lucía no puede publicarla hasta que la confirme alguien que lo sepa. Una revisión automática de AWS usa el mismo criterio: si un dato nuevo no está en la fuente, lo marca como no respaldado.[^guardrails-contextual-grounding-check]',
            en: 'A claim that isn’t in the notes may still be true. But it has no support, and Lucía can’t publish it until someone who knows confirms it. One of AWS’s automatic checks works the same way: new information that isn’t in the source counts as unsupported.[^guardrails-contextual-grounding-check]',
          },
        },
        {
          kind: 'callout',
          tone: 'careful',
          title: {
            es: 'Una cifra muy concreta también puede ser inventada',
            en: 'A very specific figure can be made up too',
          },
          body: {
            es: 'Una frase segura, una cifra muy concreta y un texto sin faltas de ortografía no dicen si un dato es cierto. Pregúntese «¿quién lo dijo?» y busque la fuente.',
            en: 'A confident sentence, a very specific figure and perfect spelling don’t tell you whether a fact is true. Ask “who said so?” and look for the source.',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-dog-record',
            type: 'single',
            objective: 'recognize-hallucination',
            prompt: {
              es: 'Uma escribe los anuncios de un refugio de animales. Le da a un asistente la ficha de un perro: «Toby, 4 años, vacunado». El anuncio sale así: «Toby tiene 4 años, está vacunado y le encantan los niños». ¿Qué conviene hacer con lo de los niños?',
              en: 'Uma writes the ads for an animal shelter. She gives an assistant a dog’s record: “Toby, 4 years old, vaccinated”. The ad reads: “Toby is 4, he’s vaccinated and he loves children.” What should she do about the line on children?',
            },
            options: [
              {
                id: 'ask-carer',
                text: {
                  es: 'Preguntarle a la persona que cuida a Toby.',
                  en: 'Ask the person who looks after Toby.',
                },
                correct: true,
                why: {
                  es: 'La ficha no lo confirma ni lo niega, y quien cuida a Toby es la fuente que falta. Si esa persona tampoco lo sabe, Uma tiene que borrar la frase.',
                  en: 'The record doesn’t confirm it or deny it, and the person who looks after Toby is the missing source. If that person doesn’t know either, Uma has to delete the sentence.',
                },
              },
              {
                id: 'not-contradicted',
                text: {
                  es: 'Dejarlo, porque nada de la ficha lo contradice.',
                  en: 'Keep it, because nothing in the record contradicts it.',
                },
                correct: false,
                why: {
                  es: 'Que nadie lo niegue no es un respaldo. Si a Toby le asustan los niños, una familia lo descubrirá en su casa.',
                  en: 'The record doesn’t deny it, but that doesn’t count as support. If children frighten Toby, a family will find out at home.',
                },
              },
              {
                id: 'others-right',
                text: {
                  es: 'Dejarlo, porque los otros dos datos son correctos.',
                  en: 'Keep it, because the other two facts are correct.',
                },
                correct: false,
                why: {
                  es: 'Cada afirmación necesita su propia fuente. En la página de Lucía, tres frases correctas iban mezcladas con tres que fallaban.',
                  en: 'Each claim needs its own source. On Lucía’s page, three correct sentences were mixed in with three that failed.',
                },
              },
              {
                id: 'ask-assistant',
                text: {
                  es: 'Preguntarle al asistente si está seguro de ese dato.',
                  en: 'Ask the assistant whether it is sure about that fact.',
                },
                correct: false,
                why: {
                  es: 'El asistente solo tiene la ficha. Contestará que sí o que no con la misma seguridad, sin saber nada más de Toby.',
                  en: 'All the assistant has is the record. It will say yes or no just as confidently, without knowing anything more about Toby.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'writes-what-is-likely',
      title: {
        es: 'El modelo escribe lo que es probable',
        en: 'The model writes what is likely',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Una causa de las alucinaciones está en la forma de escribir de un LLM: token por token, elige una continuación probable. AWS explica que sus modelos Nova guardan qué tan probable es que un token siga a otros, y no los documentos de los que aprendieron. Un modelo así, por sí solo, no es una herramienta para buscar datos.[^nova-micro-lite-pro-overview] AWS nombra también otras causas, como datos de entrenamiento escasos o un prompt confuso.[^what-is-ai-hallucinations]',
            en: 'One cause of hallucinations lies in how an LLM writes: token by token, it picks a likely continuation. AWS explains that its Nova models store how likely one token is to follow others, and not the documents they learned from. On its own, a model like that is not a tool for looking up facts.[^nova-micro-lite-pro-overview] AWS names other causes too, such as too little training data or a confusing prompt.[^what-is-ai-hallucinations]',
          },
        },
        {
          kind: 'text',
          body: {
            es: '«Los menores de seis años viajan gratis» suena normal en una página de paseos, aunque esta empresa no lo ofrezca. Darle las notas al asistente ayudó, porque de ahí salieron las tres afirmaciones correctas. Una de las notas, sin embargo, decía 90 minutos, y el modelo escribió dos horas. Tener el dato a la vista baja el riesgo de un error, pero no lo elimina.',
            en: '“Children under six travel free” sounds normal on a page about boat trips, even if this business doesn’t offer it. Giving the assistant the notes helped, because the three correct claims came from them. But one of the notes said 90 minutes and the model wrote two hours. Having the fact in view lowers the risk of a mistake but doesn’t remove it.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La [[inaccuracy|inexactitud]] (inaccuracy) es más amplia que la alucinación: es cualquier dato equivocado, venga de donde venga. Suponga que una nota tiene el horario del año pasado. El asistente puede copiarlo tal cual, sin inventar nada, y las familias llegarán tarde al barco. También pueden pasar a las respuestas los errores que había en los datos con los que el modelo aprendió.[^what-is-generative-ai]',
            en: '[[inaccuracy|Inaccuracy]] (inexactitud) is broader than hallucination: it is any wrong fact, wherever it comes from. Suppose one of the notes has last year’s schedule. The assistant can copy it exactly, without making anything up, and families will arrive too late for the boat. Mistakes in the data the model learned from can also end up in its answers.[^what-is-generative-ai]',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Tres formas de fallar y cómo corregir cada una',
            en: 'Three ways to be wrong, and how to fix each one',
          },
          columns: [
            { es: 'Qué pasa', en: 'What happens' },
            { es: 'En la página de Lucía', en: 'On Lucía’s page' },
            { es: 'Qué hacer', en: 'What to do' },
          ],
          rows: [
            [
              {
                es: 'La fuente dice otra cosa',
                en: 'The source says something else',
              },
              {
                es: '«Dos horas», y la nota dice 90 minutos',
                en: '“Two hours”, when the note says 90 minutes',
              },
              {
                es: 'Corregir la frase con la fuente',
                en: 'Correct the sentence from the source',
              },
            ],
            [
              {
                es: 'La fuente no dice nada',
                en: 'The source says nothing',
              },
              {
                es: '«En 95 de cada 100 paseos se ven ballenas»',
                en: '“Whales are seen on 95 of every 100 trips”',
              },
              {
                es: 'Preguntar a quien lo sepa, o borrarla',
                en: 'Ask someone who knows, or delete it',
              },
            ],
            [
              {
                es: 'La fuente está equivocada',
                en: 'The source itself is wrong',
              },
              {
                es: 'El horario del año pasado, si estuviera en las notas',
                en: 'Last year’s schedule, if it were in the notes',
              },
              {
                es: 'Corregir la fuente y después la página',
                en: 'Correct the source, then the page',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Las dos primeras son alucinaciones, porque el modelo escribió algo que la fuente no dice. En la tercera no hay alucinación: el modelo copia bien un dato equivocado, y la respuesta es inexacta.',
            en: 'The first two are hallucinations, because the model wrote something the source doesn’t say. There is no hallucination in the third: the model faithfully copies a wrong fact, and the answer is inaccurate.',
          },
        },
      ],
    },
    {
      id: 'different-each-time',
      title: {
        es: 'La misma pregunta, otra respuesta',
        en: 'Same question, different answer',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Para corregir la página, Lucía empieza por lo que parece más rápido: envía otra vez la misma solicitud. El texto nuevo dice que el paseo dura 90 minutos, pero ahora viajan gratis los menores de tres años. Un error desapareció, otro cambió de forma y las ballenas siguen en 95 de cada 100 paseos.',
            en: 'To correct the page, Lucía starts with what looks like the quickest fix: she sends the same request again. The new text says the trip lasts 90 minutes, but now it’s children under three who travel free. One mistake is gone, another has changed shape, and the whales are still there on 95 of every 100 trips.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El laboratorio usa una sola frase para mostrar por qué cambia la respuesta: «El mejor momento para salir a ver ballenas es». Cada barra indica qué tan probable es un final. Antes de empezar, adivine si el más probable saldrá siempre. Después pulse «Pedir una vez» diez veces y cuente cuántos finales distintos aparecen.',
            en: 'The lab uses a single sentence to show why the answer changes: “The best time to go whale watching is”. Each bar tells you how likely one ending is. Before you start, guess whether the likeliest one will come out every time. Then press “Ask once” ten times and count how many different endings appear.',
          },
        },
        {
          kind: 'lab',
          lab: {
            id: 'next-token',
            mode: 'repeat',
            texts: [
              {
                id: 'whales',
                label: {
                  es: 'El comienzo de la frase',
                  en: 'The start of the sentence',
                },
                prompt: {
                  es: 'El mejor momento para salir a ver ballenas es',
                  en: 'The best time to go whale watching is',
                },
                words: [
                  {
                    text: {
                      es: 'por la mañana',
                      en: 'in the morning',
                    },
                    score: 1.79,
                  },
                  {
                    text: {
                      es: 'con el mar en calma',
                      en: 'when the sea is calm',
                    },
                    score: 1.22,
                  },
                  {
                    text: {
                      es: 'en septiembre',
                      en: 'in September',
                    },
                    score: 0.75,
                  },
                  {
                    text: {
                      es: 'al atardecer',
                      en: 'at sunset',
                    },
                    score: 0,
                  },
                ],
              },
            ],
          },
        },
        {
          kind: 'text',
          body: {
            es: 'De esas diez veces, siete terminan «por la mañana», dos «con el mar en calma» y una «en septiembre». «Al atardecer» no sale, pero tiene un 8% de posibilidades y puede aparecer si sigue pidiendo.',
            en: 'In those ten tries, “in the morning” comes out seven times, “when the sea is calm” twice and “in September” once. “At sunset” doesn’t come out, but it has an 8% chance and may appear if you keep asking.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El laboratorio sortea el final completo. Un modelo lo hace token por token: calcula qué tan probable es cada token que podría seguir y toma uno al azar, según esas probabilidades.[^bedrock-inference-parameters] Lo más probable sale más a menudo, y de vez en cuando sale otra cosa.',
            en: 'The lab draws the whole ending at once. A model does it token by token: it works out how likely each possible next token is and draws one at random according to those odds.[^bedrock-inference-parameters] The likeliest comes out more often, and now and then something else does.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Que la misma solicitud pueda recibir respuestas distintas se llama [[nondeterminism|no determinismo]] (nondeterminism).[^aif-c01-domain-2] Según AWS, los modelos generativos son así por naturaleza.[^nova-micro-lite-pro-overview] A Lucía le sirve cuando pide diez frases para un cartel y quiere tener de dónde elegir. Le estorba cuando dos familias preguntan cuánto dura el paseo y cada una recibe un número distinto.',
            en: 'When the same request can get different answers, that is called [[nondeterminism|nondeterminism]] (no determinismo).[^aif-c01-domain-2] AWS says generative models are like this by nature.[^nova-micro-lite-pro-overview] It helps Lucía when she asks for ten lines for a poster and wants plenty to choose from. It gets in her way when two families ask how long the trip is and each one is given a different number.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Muchos modelos tienen opciones que usted puede configurar para que las respuestas varíen menos.[^bedrock-inference-parameters] Con ellas, las respuestas se parecen más entre sí, pero no son más ciertas: el modelo puede repetir el mismo dato falso. Y ni siquiera así es seguro que dos respuestas salgan idénticas, como advierte AWS en la página de un modelo Claude, leída el 15 de diciembre de 2026.[^claude-opus-4-7-card] Aunque coincidan, todavía hay que buscar la fuente.',
            en: 'Many models have settings that make the answers vary less.[^bedrock-inference-parameters] The answers are then more alike, but no more true: the model can repeat the same false fact. Even so, you can’t be sure of getting two identical answers, as AWS warns on the page of a Claude model, read on December 15, 2026.[^claude-opus-4-7-card] And when two answers do agree, you still have to find the source.',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-museum-hours',
            type: 'single',
            objective: 'explain-variation',
            prompt: {
              es: 'Wendy le pregunta a un asistente a qué hora cierra hoy el museo de su ciudad, y lee «a las 17:00». Hace la misma pregunta en una conversación nueva y lee «a las 18:00». ¿Qué puede concluir?',
              en: 'Wendy asks an assistant what time her city’s museum closes today and reads “at 17:00”. She asks the same question in a new conversation and reads “at 18:00”. What can she conclude?',
            },
            options: [
              {
                id: 'one-is-wrong',
                text: {
                  es: 'Al menos una de las dos está mal, y hay que consultar al museo.',
                  en: 'At least one of the two is wrong, and she needs to check with the museum.',
                },
                correct: true,
                why: {
                  es: 'El museo cierra hoy a una sola hora. También podrían fallar las dos, así que elegir la que suena mejor no resuelve nada.',
                  en: 'The museum closes at one time today. Both answers could be wrong, too, so picking the one that sounds better settles nothing.',
                },
              },
              {
                id: 'second-corrects',
                text: {
                  es: 'La segunda es la buena, porque el asistente corrigió la primera respuesta.',
                  en: 'The second is the right one, because the assistant corrected its first answer.',
                },
                correct: false,
                why: {
                  es: 'La segunda conversación empezó de cero. El modelo volvió a escribir algo probable, sin comparar con lo que había dicho antes.',
                  en: 'The second conversation started from scratch. The model wrote something likely again, without comparing it with what it had said before.',
                },
              },
              {
                id: 'majority',
                text: {
                  es: 'Cierra a las 18:00, si esa hora gana al repetir la pregunta diez veces.',
                  en: 'It closes at 18:00, if that time wins when she repeats the question ten times.',
                },
                correct: false,
                why: {
                  es: 'Contar respuestas indica qué es lo más probable para el modelo. El horario de hoy lo sabe el museo.',
                  en: 'Counting answers shows what the model finds most likely. The museum is the one that knows today’s hours.',
                },
              },
              {
                id: 'broken',
                text: {
                  es: 'El asistente está dañado, porque debería repetir la misma respuesta.',
                  en: 'The assistant is broken, because it should repeat the same answer.',
                },
                correct: false,
                why: {
                  es: 'Un modelo generativo que funciona bien también puede variar. Si hace falta la misma respuesta cada vez, conviene tomarla del horario que publica el museo.',
                  en: 'A generative model that works well can also vary. If you need the same answer every time, it’s better to take it from the museum’s posted hours.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'why-did-it-say-that',
      title: {
        es: 'No se puede abrir el modelo y leer el motivo',
        en: 'You can’t open the model and read the reason',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Lucía le pregunta al asistente por qué escribió «dos horas». La respuesta llega enseguida: «Incluí el tiempo para abordar y ponerse el chaleco». Suena razonable, pero ninguna nota dice cuánto tarda eso, y Lucía no tiene cómo saber si de verdad fue ese el motivo. Preguntar «¿por qué?» es hacer otra solicitud, y el modelo la contesta como las demás, con un texto probable.',
            en: 'Lucía asks the assistant why it wrote “two hours”. The answer comes right away: “I included the time for boarding and putting on the life jacket.” It sounds reasonable, but no note says how long that takes, and Lucía has no way of knowing whether that really was the reason. Asking “why?” is one more request, and the model answers it like the others, with a likely text.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Las razones que un modelo escribe antes de responder tampoco muestran siempre qué influyó en él. En un estudio de 2023, los investigadores les dieron a dos LLM ejemplos de preguntas en los que la opción correcta era siempre la A. Cuando la respuesta correcta era otra, los dos fallaron más que sin ese patrón. Sus razones sonaban bien y casi nunca lo mencionaban.[^unfaithful-explanations-paper]',
            en: 'The reasons a model writes before it answers don’t always show what influenced it either. In a 2023 study, researchers gave two LLMs sample questions in which the right option was always A. When the right answer was a different option, both made more mistakes than without the pattern. Their reasons sounded right and almost never mentioned it.[^unfaithful-explanations-paper]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Poder seguir cómo llegó el modelo a su resultado se llama [[interpretability|interpretabilidad]] (interpretability), y un LLM tiene poca. Puede tener miles de millones de parámetros, los números que se ajustan al entrenarlo. Cada respuesta sale de muchísimos de ellos a la vez, así que no hay un renglón que diga «dos horas». AWS reconoce que es difícil entender cómo llegan estos modelos a una respuesta en particular.[^what-is-generative-ai]',
            en: 'Being able to follow how the model reached its result is called [[interpretability|interpretability]] (interpretabilidad), and an LLM has little of it. It can have billions of parameters, the numbers that are adjusted during training. Each answer comes out of a huge number of them at once, so there is no line that says “two hours”. AWS acknowledges that it is hard to understand how these models arrive at a specific answer.[^what-is-generative-ai]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El precio para grupos, en cambio, es una regla que Lucía tiene escrita en la pared: «Cada boleto cuesta 60 dólares. Para grupos de diez o más, 54 cada uno» (precios inventados). Si un grupo de 12 pregunta por qué pagó 648 dólares, ella señala el renglón y hace la cuenta: 12\u00a0×\u00a054.',
            en: 'The group price, on the other hand, is a rule Lucía has written on the wall: “Each ticket costs $60. For groups of ten or more, $54 each” (invented prices). If a group of 12 asks why they paid $648, she points to the line and does the math: 12\u00a0×\u00a054.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Una regla escrita y un LLM',
            en: 'A written rule and an LLM',
          },
          columns: [
            { es: 'Pregunta', en: 'Question' },
            { es: 'La regla de los grupos', en: 'The group rule' },
            { es: 'Un LLM', en: 'An LLM' },
          ],
          rows: [
            [
              {
                es: '¿Se puede seguir cómo llegó al resultado?',
                en: 'Can you follow how it got its result?',
              },
              { es: 'Sí, renglón por renglón', en: 'Yes, line by line' },
              { es: 'Es muy difícil', en: 'It is very hard' },
            ],
            [
              {
                es: '¿Da siempre lo mismo con los mismos datos?',
                en: 'Does it give the same result for the same data?',
              },
              { es: 'Sí', en: 'Yes' },
              { es: 'Puede cambiar', en: 'It may change' },
            ],
            [
              {
                es: '¿Qué hace con un caso que nadie previó?',
                en: 'What does it do with a case nobody planned for?',
              },
              {
                es: 'Nada, hasta que alguien escriba otra regla',
                en: 'Nothing, until someone writes another rule',
              },
              {
                es: 'Lo intenta, y puede equivocarse',
                en: 'It tries, and it may get it wrong',
              },
            ],
            [
              { es: '¿Para qué conviene?', en: 'What is it good for?' },
              {
                es: 'Un precio, un plazo, un reembolso',
                en: 'A price, a deadline, a refund',
              },
              {
                es: 'Un borrador, un resumen, una conversación',
                en: 'A draft, a summary, a conversation',
              },
            ],
          ],
        },
        {
          kind: 'check',
          question: {
            id: 'check-fair-advice',
            type: 'single',
            objective: 'explain-interpretability',
            prompt: {
              es: 'Tadeo organiza una feria. Un asistente que no tiene acceso a internet ni a documentos le aconseja poner la comida lejos de la entrada. Tadeo le pregunta por qué y recibe tres razones claras y convincentes. ¿Qué son esas razones?',
              en: 'Tadeo is organizing a fair. An assistant with no access to the internet or to documents advises him to put the food far from the entrance. Tadeo asks why and gets three clear, convincing reasons. What are those reasons?',
            },
            options: [
              {
                id: 'more-text',
                text: {
                  es: 'Más texto del modelo, que Tadeo todavía tiene que comprobar.',
                  en: 'More text from the model, which Tadeo still has to check.',
                },
                correct: true,
                why: {
                  es: 'Pueden ser buenas ideas y servirle. Pero el modelo las escribió igual que el consejo, y no muestran qué influyó en él.',
                  en: 'They may be good ideas, and useful to him. But the model wrote them the same way as the advice, and they don’t show what influenced it.',
                },
              },
              {
                id: 'record-of-steps',
                text: {
                  es: 'El registro de los pasos que siguió el modelo antes de aconsejarlo.',
                  en: 'The record of the steps the model took before advising him.',
                },
                correct: false,
                why: {
                  es: 'Parecen un registro porque están en orden. En el estudio de 2023, las explicaciones también sonaban bien y dejaban afuera algo que había influido.',
                  en: 'They look like a record because they come in order. In the 2023 study the explanations sounded right too, and left out something that had played a part.',
                },
              },
              {
                id: 'proof',
                text: {
                  es: 'La prueba de que el consejo es bueno, porque las tres coinciden con él.',
                  en: 'Proof that the advice is good, because all three agree with it.',
                },
                correct: false,
                why: {
                  es: 'Si le hubiera aconsejado lo contrario, el modelo también habría podido escribir tres razones. Tadeo puede comprobarlo con lo que pasó en otras ferias.',
                  en: 'If it had advised the opposite, the model could have written three reasons for that as well. Tadeo can check against what happened at other fairs.',
                },
              },
              {
                id: 'sources',
                text: {
                  es: 'Un resumen de los textos sobre ferias que el modelo consultó.',
                  en: 'A summary of the texts about fairs that the model looked up.',
                },
                correct: false,
                why: {
                  es: 'Por sí solo, un LLM no consulta textos al responder. Para tener fuentes, hay que dárselas y pedirle que diga de cuál sale cada dato.',
                  en: 'By itself, an LLM doesn’t look texts up when it answers. To get sources, you have to provide them and ask it to say which one each fact comes from.',
                },
              },
            ],
          },
        },
        {
          kind: 'callout',
          tone: 'exam',
          title: {
            es: 'Las cuatro desventajas de la guía',
            en: 'The guide’s four disadvantages',
          },
          body: {
            es: 'La guía del examen da estos ejemplos de desventajas: alucinaciones, interpretabilidad, inexactitud y no determinismo.[^aif-c01-domain-2] La interpretabilidad está en la lista porque a estos modelos les falta. La guía en español escribe «falta de determinismo» en lugar de no determinismo.[^aif-c01-domain-2-es]',
            en: 'The exam guide gives these examples of disadvantages: hallucinations, interpretability, inaccuracy and nondeterminism.[^aif-c01-domain-2] Interpretability is on the list because these models lack it. The Spanish guide writes “falta de determinismo” instead of “no determinismo”.[^aif-c01-domain-2-es]',
          },
        },
      ],
    },
    {
      id: 'use-it-anyway',
      title: {
        es: 'El daño de un error decide la revisión',
        en: 'The possible harm decides how much you check',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Lucía va a seguir usando el asistente. Pero antes de cada tarea se hace una pregunta: si esto sale mal, ¿a quién le hace daño y cuánto? AWS aconseja que una persona revise en los momentos en que un error tendría consecuencias importantes.[^responsible-ai-human-oversight]',
            en: 'Lucía is going to keep using the assistant. But before each task she asks herself a question: if this goes wrong, who gets hurt and how badly? AWS advises having a person check at the moments when a mistake would have serious consequences.[^responsible-ai-human-oversight]',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Cuatro tareas, cuatro formas de usar el asistente',
            en: 'Four tasks, four ways to use the assistant',
          },
          columns: [
            { es: 'Tarea', en: 'Task' },
            { es: 'Si sale mal', en: 'If it goes wrong' },
            { es: 'Qué hace Lucía', en: 'What Lucía does' },
          ],
          rows: [
            [
              {
                es: 'Diez frases para un cartel',
                en: 'Ten lines for a poster',
              },
              {
                es: 'Una frase fea, que se nota al leerla',
                en: 'A clumsy line, which shows as soon as you read it',
              },
              {
                es: 'Las lee y elige una que no prometa nada',
                en: 'Reads them and picks one that promises nothing',
              },
            ],
            [
              {
                es: 'La página de la temporada',
                en: 'The page for the season',
              },
              {
                es: 'Una familia viaja por algo que no existe',
                en: 'A family travels for something that doesn’t exist',
              },
              {
                es: 'Compara cada dato con sus notas antes de publicar',
                en: 'Compares every fact with her notes before publishing',
              },
            ],
            [
              { es: 'El precio de un grupo', en: 'The price for a group' },
              {
                es: 'Alguien paga de más o de menos',
                en: 'Someone pays too much or too little',
              },
              {
                es: 'Lo calcula con la regla, y el asistente redacta el mensaje',
                en: 'Works it out with the rule, and the assistant writes the message',
              },
            ],
            [
              {
                es: 'Decidir si el barco sale con viento',
                en: 'Deciding whether the boat goes out in the wind',
              },
              {
                es: 'Hay gente en peligro en el mar',
                en: 'People are in danger at sea',
              },
              {
                es: 'Decide una persona, y el asistente redacta el aviso',
                en: 'A person decides, and the assistant writes the notice',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Comparar la página con las notas es una [[human-review|revisión humana]] (human review): una persona que conoce los datos comprueba el resultado antes de que alguien lo use. Es uno de los trabajos que puede hacer la persona en el proceso (human in the loop) de la lección sobre agentes. El primer día, Lucía había leído la página dos veces, pero buscaba frases feas, y no había ninguna. Para revisar los datos hay que tener la fuente al lado.',
            en: 'Comparing the page with the notes is a [[human-review|human review]] (revisión humana): a person who knows the facts checks the result before anyone uses it. It is one of the jobs that the human in the loop (persona en el proceso), from the lesson on agents, can do. On the first day Lucía had read the page twice, but she was looking for clumsy sentences, and there weren’t any. To check the facts, you need the source beside you.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Lucía también puede conseguir, desde el principio, un texto con menos errores. Otras lecciones explican estas cuatro maneras:',
            en: 'Lucía can also get a text with fewer mistakes to begin with. Other lessons explain these four ways:',
          },
        },
        {
          kind: 'list',
          ordered: false,
          items: [
            {
              es: '**Dele la fuente y sea claro.** AWS recomienda prompts específicos y con la información necesaria para reducir las alucinaciones.[^what-is-ai-hallucinations]',
              en: '**Give it the source and be clear.** To reduce hallucinations, AWS recommends specific prompts that include the information the model needs.[^what-is-ai-hallucinations]',
            },
            {
              es: '**Diga qué escribir si falta un dato**, por ejemplo «por confirmar».',
              en: '**Say what to write if a fact is missing**, such as “to be confirmed”.',
            },
            {
              es: '**Pida de qué nota sale cada afirmación**, y abra esa nota para comprobarlo.',
              en: '**Ask which note each claim comes from**, and open that note to check.',
            },
            {
              es: '**Agregue una revisión automática.** Amazon Bedrock Guardrails, de AWS, puede comparar la respuesta con la fuente, darle un puntaje y detenerla si no llega al mínimo que usted fija.[^guardrails-contextual-grounding-check]',
              en: '**Add an automatic check.** Amazon Bedrock Guardrails, from AWS, can compare the answer with the source, score it and stop it if it falls below the minimum you set.[^guardrails-contextual-grounding-check]',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'idea',
          title: {
            es: 'Si el resultado tiene que ser exacto y repetible, use una regla',
            en: 'If the result has to be exact and repeatable, use a rule',
          },
          body: {
            es: 'Un precio, un plazo o un reembolso tienen un solo valor correcto. Una regla escrita da el mismo resultado cada vez, y cualquiera puede revisar la cuenta. El modelo puede redactar el mensaje que lleva ese número.',
            en: 'A price, a deadline or a refund has one correct value. A written rule gives the same result every time, and anyone can check the math. The model can write the message that carries the number.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Por la tarde, Lucía corrige la página con las notas al lado. Cambia «dos horas» por «90 minutos» y borra las otras dos afirmaciones. Tarda cuatro minutos y la vuelve a publicar. Antes de usar el mensaje y el anuncio de radio, los compara también con las notas. A la mañana siguiente, la primera familia que llega pide el paseo de 90 minutos.',
            en: 'That afternoon, Lucía corrects the page with the notes beside her. She changes “two hours” to “90 minutes” and deletes the other two claims. It takes her four minutes, and she publishes it again. Before using the phone message and the radio ad, she compares them with the notes too. The next morning, the first family through the door asks for the 90-minute trip.',
          },
        },
      ],
    },
  ],
  takeaways: [
    {
      es: 'La IA generativa crea contenido, conversa, se adapta a muchas tareas y responde rápido. Nada de eso garantiza que el texto sea cierto.',
      en: 'Generative AI creates content, holds a conversation, adapts to many tasks and answers quickly. None of that guarantees that the text is true.',
    },
    {
      es: 'Una alucinación es una respuesta falsa o inventada que el modelo da con la misma seguridad que una verdadera. Busque la fuente de cada afirmación, sobre todo si trae una cifra muy concreta.',
      en: 'A hallucination is a false or made-up answer that the model gives as confidently as a true one. Look for the source of every claim, above all if it has a very specific figure.',
    },
    {
      es: 'La inexactitud es cualquier dato equivocado, también uno copiado de una fuente vencida.',
      en: 'Inaccuracy is any wrong fact, including one copied from an out-of-date source.',
    },
    {
      es: 'Por el no determinismo, la misma solicitud puede recibir respuestas distintas. Pedir otra vez, o pedir menos variación, no hace más cierto un dato.',
      en: 'Because of nondeterminism, the same request can get different answers. Asking again, or asking for less variation, doesn’t make a fact any truer.',
    },
    {
      es: 'Es difícil seguir cómo llegó un LLM a su respuesta. Si le pregunta por qué, escribe más texto, que también hay que comprobar.',
      en: 'It is hard to follow how an LLM reached its answer. If you ask it why, it writes more text, and that needs checking too.',
    },
    {
      es: 'Decida cuánto revisar por el daño que haría un error. Para un resultado exacto y repetible, use una regla escrita.',
      en: 'Decide how much to check from the harm a mistake would do. For an exact and repeatable result, use a written rule.',
    },
  ],
  terms: [
    {
      id: 'hallucination',
      term: { es: 'alucinación', en: 'hallucination' },
      definition: {
        es: 'Respuesta falsa o inventada que el modelo da con la misma seguridad que una verdadera.',
        en: 'A false or made-up answer that the model gives as confidently as a true one.',
      },
    },
    {
      id: 'inaccuracy',
      term: { es: 'inexactitud', en: 'inaccuracy' },
      definition: {
        es: 'Dato equivocado en una respuesta, venga de donde venga: del modelo, de los datos con que aprendió o de una fuente vencida.',
        en: 'A wrong fact in an answer, wherever it comes from: the model, the data it learned from or an out-of-date source.',
      },
    },
    {
      id: 'nondeterminism',
      term: { es: 'no determinismo', en: 'nondeterminism' },
      definition: {
        es: 'Que la misma solicitud pueda recibir respuestas distintas, porque el modelo elige entre varias continuaciones probables.',
        en: 'The same request can get different answers, because the model chooses among several likely continuations.',
      },
    },
    {
      id: 'interpretability',
      term: { es: 'interpretabilidad', en: 'interpretability' },
      definition: {
        es: 'Poder seguir cómo llegó el modelo a su resultado.',
        en: 'Being able to follow how the model reached its result.',
      },
    },
    {
      id: 'human-review',
      term: { es: 'revisión humana', en: 'human review' },
      definition: {
        es: 'Comprobación que hace una persona que conoce los datos, con la fuente al lado, antes de que alguien use el resultado.',
        en: 'A check made by a person who knows the facts, with the source at hand, before anyone uses the result.',
      },
    },
  ],
  practice: [
    {
      id: 'practice-bread-recipe',
      type: 'single',
      objective: 'describe-advantages',
      prompt: {
        es: 'Una panadería le da a un asistente la receta de un pan. Con esa receta le pide una ficha para el taller, una publicación para sus redes y una carta para un proveedor. ¿Qué ventaja de la IA generativa se ve en este caso?',
        en: 'A bakery gives an assistant the recipe for a loaf. From that recipe it asks for a card for the kitchen, a post for social media and a letter to a supplier. Which advantage of generative AI does this case show?',
      },
      hint: {
        es: 'Fíjese en qué cambia de un encargo a otro y qué se queda igual.',
        en: 'Look at what changes from one job to the next and what stays the same.',
      },
      options: [
        {
          id: 'adaptability',
          text: {
            es: 'La adaptabilidad, porque un mismo modelo hace tres encargos distintos.',
            en: 'Adaptability, because the same model does three different jobs.',
          },
          correct: true,
          why: {
            es: 'La panadería no necesitó un programa para cada texto. Todavía le toca comparar las cantidades de los tres con la receta.',
            en: 'The bakery didn’t need a separate program for each text. It still has to compare the amounts in all three with the recipe.',
          },
        },
        {
          id: 'responsiveness',
          text: {
            es: 'La capacidad de respuesta, porque los tres textos salen de una sola receta.',
            en: 'Responsiveness, because all three texts come from a single recipe.',
          },
          correct: false,
          why: {
            es: 'La capacidad de respuesta tiene que ver con la rapidez. El caso no dice cuánto tardó cada texto.',
            en: 'Responsiveness is about speed. The case doesn’t say how long each text took.',
          },
        },
        {
          id: 'conversation',
          text: {
            es: 'La capacidad de conversación, porque la carta se dirige a otra persona.',
            en: 'Conversational capabilities, because the letter is addressed to another person.',
          },
          correct: false,
          why: {
            es: 'Esa ventaja aparece cuando usted corrige sobre la marcha, con mensajes como «más corto». Aquí hubo tres encargos separados.',
            en: 'That advantage shows when you correct as you go, with messages like “shorter”. Here there were three separate jobs.',
          },
        },
        {
          id: 'interpretability',
          text: {
            es: 'La interpretabilidad, porque cualquiera puede leer y entender los tres textos.',
            en: 'Interpretability, because anyone can read and understand the three texts.',
          },
          correct: false,
          why: {
            es: 'Interpretabilidad es poder seguir cómo llegó el modelo al resultado, y a estos modelos les falta. Entender lo que escribieron es otra cosa.',
            en: 'Interpretability is being able to follow how the model got to its result, and these models lack it. Understanding what they wrote is something else.',
          },
        },
      ],
    },
    {
      id: 'practice-old-brochure',
      type: 'single',
      objective: 'recognize-hallucination',
      prompt: {
        es: 'Un hotel le da a su asistente una sola fuente: un folleto viejo que dice «desayuno hasta las 10». Un huésped pregunta, y el asistente contesta «hasta las 10». Hoy el desayuno termina a las 9. ¿Cómo se explica el error?',
        en: 'A hotel gives its assistant a single source: an old brochure that says “breakfast until 10”. A guest asks, and the assistant answers “until 10”. Breakfast now ends at 9. What explains the mistake?',
      },
      hint: {
        es: 'Pregúntese de dónde salió el dato equivocado.',
        en: 'Ask yourself where the wrong fact came from.',
      },
      options: [
        {
          id: 'outdated-source',
          text: {
            es: 'La respuesta copia bien una fuente que ya no está al día.',
            en: 'The answer is a faithful copy of a source that is out of date.',
          },
          correct: true,
          why: {
            es: 'La respuesta tiene respaldo y aun así está mal: es una inexactitud, y el modelo no inventó nada. El hotel tiene que cambiar el folleto.',
            en: 'The answer has support and is still wrong: it is an inaccuracy, and the model made nothing up. The hotel has to replace the brochure.',
          },
        },
        {
          id: 'made-up',
          text: {
            es: 'El modelo inventó una hora que no aparece en el folleto del hotel.',
            en: 'The model made up a time that doesn’t appear in the hotel’s brochure.',
          },
          correct: false,
          why: {
            es: 'La hora está en el folleto. Sería inventado, por ejemplo, un desayuno en la habitación que nadie mencionó.',
            en: 'The time is in the brochure. Breakfast in the room, which nobody mentioned, would be an example of something made up.',
          },
        },
        {
          id: 'random-choice',
          text: {
            es: 'El modelo tomó al azar una hora distinta de la que dice el folleto.',
            en: 'The model picked, at random, a time other than the one in the brochure.',
          },
          correct: false,
          why: {
            es: 'El azar explicaría que la hora cambiara de un huésped a otro. Aquí la respuesta y el folleto dicen lo mismo.',
            en: 'Chance would explain a time that changed from one guest to the next. Here the answer and the brochure say the same thing.',
          },
        },
        {
          id: 'knew-new-time',
          text: {
            es: 'El modelo conocía el horario nuevo, pero prefirió el del folleto.',
            en: 'The model knew the new time, but preferred the one in the brochure.',
          },
          correct: false,
          why: {
            es: 'El hotel solo le dio el folleto. Un asistente no se entera de un cambio hasta que alguien actualiza su fuente.',
            en: 'The hotel only gave it the brochure. An assistant doesn’t hear about a change until someone updates its source.',
          },
        },
      ],
    },
    {
      id: 'practice-flat-listing',
      type: 'multiple',
      objective: 'recognize-hallucination',
      prompt: {
        es: 'Una inmobiliaria le da a un asistente esta ficha: «62 metros cuadrados, dos habitaciones, tercer piso». El anuncio sale así: «Luminoso departamento de 62 metros cuadrados, con dos habitaciones, en un tercer piso, a 4 minutos del metro». ¿Qué dos partes no tienen respaldo en la ficha? Elija dos.',
        en: 'A real estate agency gives an assistant this record: “62 square meters, two bedrooms, third floor”. The ad reads: “Bright 62-square-meter apartment with two bedrooms, on the third floor, 4 minutes from the subway”. Which two parts have no support in the record? Choose two.',
      },
      hint: {
        es: 'Busque en la ficha cada palabra del anuncio, también los adjetivos.',
        en: 'Look in the record for every word of the ad, adjectives included.',
      },
      options: [
        {
          id: 'bright',
          text: { es: '«Luminoso»', en: '“Bright”' },
          correct: true,
          why: {
            es: 'Un adjetivo también afirma algo, y la ficha no habla de la luz. Alguien tiene que ver el departamento antes de publicarlo.',
            en: 'An adjective is a claim too, and the record says nothing about light. Someone has to see the apartment before the ad goes out.',
          },
        },
        {
          id: 'subway',
          text: {
            es: '«A 4 minutos del metro»',
            en: '“4 minutes from the subway”',
          },
          correct: true,
          why: {
            es: 'Es un dato muy concreto que no salió de la ficha. Puede ser cierto, pero la inmobiliaria tiene que comprobar cuánto se tarda.',
            en: 'It is a very specific fact that didn’t come from the record. It may be true, but the agency has to check how long it takes.',
          },
        },
        {
          id: 'size',
          text: { es: '«De 62 metros cuadrados»', en: '“62-square-meter”' },
          correct: false,
          why: {
            es: 'Coincide con la ficha. Si alguien midió mal, el anuncio repetirá el error, y por eso conviene revisar también la fuente.',
            en: 'It matches the record. If someone measured wrong, the ad will repeat the mistake, so it pays to check the source as well.',
          },
        },
        {
          id: 'bedrooms',
          text: { es: '«Con dos habitaciones»', en: '“With two bedrooms”' },
          correct: false,
          why: {
            es: 'La ficha lo dice con el mismo número. Convertir datos sueltos en una frase es algo que estos modelos hacen bien.',
            en: 'The record says so, with the same number. Turning loose facts into a sentence is something these models do well.',
          },
        },
        {
          id: 'floor',
          text: { es: '«En un tercer piso»', en: '“On the third floor”' },
          correct: false,
          why: {
            es: 'Está en la ficha. Que un dato tenga respaldo no quiere decir que el anuncio esté completo: este no dice si hay ascensor.',
            en: 'It is in the record. A supported fact doesn’t make the ad complete: this one doesn’t say whether there is an elevator.',
          },
        },
      ],
    },
    {
      id: 'practice-pottery-text',
      type: 'single',
      objective: 'explain-variation',
      prompt: {
        es: 'Un taller de cerámica le pide a un asistente una descripción de sus clases. Al día siguiente envía la misma solicitud, en una conversación nueva, y recibe un texto distinto. ¿Qué explica la diferencia?',
        en: 'A pottery studio asks an assistant for a description of its classes. The next day it sends the same request, in a new conversation, and gets a different text. What explains the difference?',
      },
      hint: {
        es: 'Recuerde qué pasó en el laboratorio al pedir diez veces la misma frase.',
        en: 'Remember what happened in the lab when you asked for the same sentence ten times.',
      },
      options: [
        {
          id: 'likely-choices',
          text: {
            es: 'El modelo elige cada token entre varios que son probables.',
            en: 'The model chooses each token among several likely ones.',
          },
          correct: true,
          why: {
            es: 'Basta con que elija otra palabra al principio para que el resto siga por otro camino. Si el taller ya tiene un texto que le gusta, conviene guardarlo.',
            en: 'One different word near the beginning is enough to send the rest down another path. If the studio already has a text it likes, it should keep it.',
          },
        },
        {
          id: 'trained-overnight',
          text: {
            es: 'A la solicitud le faltaban detalles, y con ellos el texto sería siempre igual.',
            en: 'The request lacked details, and with them the text would always be the same.',
          },
          correct: false,
          why: {
            es: 'Con más detalles, los dos textos pueden parecerse más en lo que dicen. Aun así, el modelo elige otra vez token por token, y las palabras pueden cambiar.',
            en: 'With more details, the two texts may be more alike in what they say. Even so, the model chooses token by token again, and the words can change.',
          },
        },
        {
          id: 'found-error',
          text: {
            es: 'El modelo encontró un error en el primer texto y lo corrigió.',
            en: 'The model found a mistake in the first text and corrected it.',
          },
          correct: false,
          why: {
            es: 'En una conversación nueva, el primer texto no estaba a la vista. El segundo puede traer errores que el primero no tenía.',
            en: 'In a new conversation, the first text was not in view. The second one may have mistakes that the first didn’t.',
          },
        },
        {
          id: 'avoids-repeats',
          text: {
            es: 'El modelo evita repetir un texto que ya le entregó a alguien.',
            en: 'The model avoids repeating a text it has already given someone.',
          },
          correct: false,
          why: {
            es: 'No lleva una lista de lo que entregó. Con un poco de suerte, el taller podría recibir dos veces casi el mismo texto.',
            en: 'It keeps no list of what it has handed out. With some luck, the studio could get almost the same text twice.',
          },
        },
      ],
    },
    {
      id: 'practice-one-review',
      type: 'single',
      objective: 'decide-review',
      prompt: {
        es: 'Victoria tiene una tienda de productos de limpieza. Un asistente le preparó cuatro textos, y hoy solo puede revisar uno dato por dato. ¿Cuál debería ser?',
        en: 'Victoria has a shop that sells cleaning products. An assistant has written four texts for her, and today she can only check one of them fact by fact. Which one should it be?',
      },
      hint: {
        es: 'Imagine el peor error posible en cada texto.',
        en: 'Imagine the worst possible mistake in each text.',
      },
      options: [
        {
          id: 'mixing-label',
          text: {
            es: 'La etiqueta con lo que no se debe mezclar, que es la más corta',
            en: 'The label that says what not to mix, which is the shortest',
          },
          correct: true,
          why: {
            es: 'Un error en esas pocas líneas puede intoxicar a alguien. El daño posible cuenta más que el largo del texto.',
            en: 'A mistake in those few lines could poison someone. The possible harm counts for more than the length of the text.',
          },
        },
        {
          id: 'anniversary-poster',
          text: {
            es: 'El cartel del aniversario de la tienda, que verá más gente',
            en: 'The anniversary poster, which more people will see',
          },
          correct: false,
          why: {
            es: 'Lo verá mucha gente, pero si dice 20 años en lugar de 21, nadie sale lastimado.',
            en: 'Many people will see it, but if it says 20 years instead of 21, nobody gets hurt.',
          },
        },
        {
          id: 'shop-history',
          text: {
            es: 'La página con la historia de la tienda, que es la más larga',
            en: 'The page on the shop’s history, which is the longest',
          },
          correct: false,
          why: {
            es: 'Un texto largo tiene más lugares donde equivocarse. Aun así, un error ahí se puede corregir mañana sin consecuencias.',
            en: 'A long text has more places to go wrong. Even so, a mistake there can be fixed tomorrow without consequences.',
          },
        },
        {
          id: 'unsure-email',
          text: {
            es: 'El correo para el equipo, que es el que suena menos seguro',
            en: 'The email to the team, which sounds the least confident',
          },
          correct: false,
          why: {
            es: 'El tono no dice dónde están los errores. La etiqueta puede sonar muy segura y estar mal.',
            en: 'Tone doesn’t tell you where the mistakes are. The label can sound very confident and be wrong.',
          },
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'quiz-trip-planner',
      type: 'single',
      objective: 'describe-advantages',
      prompt: {
        es: 'Una clienta le pide un viaje a un asistente. Luego escribe «algo más barato» y después «sin caminar tanto». Las dos veces recibe una propuesta nueva con las mismas fechas, sin tener que repetirlas. ¿Qué ventaja muestra el asistente?',
        en: 'A customer asks an assistant to plan a trip. Then she writes “something cheaper” and later “with less walking”. Both times she gets a new proposal with the same dates, without having to repeat them. Which advantage does the assistant show?',
      },
      options: [
        {
          id: 'conversation',
          text: {
            es: 'Capacidad de conversación, porque tiene en cuenta los mensajes anteriores',
            en: 'Conversational capabilities, because it takes the earlier messages into account',
          },
          correct: true,
          why: {
            es: '«Algo más barato» solo se entiende si se sabe de qué viaje se habla. La clienta todavía tiene que comprobar los precios y los horarios.',
            en: '“Something cheaper” only makes sense if you know which trip it refers to. The customer still has to check the prices and the times.',
          },
        },
        {
          id: 'adaptability',
          text: {
            es: 'Adaptabilidad, porque el modelo se entrena otra vez con cada mensaje',
            en: 'Adaptability, because the model is trained again on each message it receives',
          },
          correct: false,
          why: {
            es: 'Conversar no entrena el modelo. La adaptabilidad es que sirva para tareas distintas, y aquí la tarea es siempre planear un viaje.',
            en: 'A conversation doesn’t train the model. Adaptability means that it can do different tasks, and here the task is always planning a trip.',
          },
        },
        {
          id: 'interpretability',
          text: {
            es: 'Interpretabilidad, porque deja ver cómo llegó el modelo a cada propuesta',
            en: 'Interpretability, because it lets her see how the model reached each proposal',
          },
          correct: false,
          why: {
            es: 'La clienta ve la propuesta, pero no cómo se formó. La interpretabilidad está entre las desventajas, porque estos modelos tienen poca.',
            en: 'She sees the proposal, but not how it was formed. Interpretability is among the disadvantages, because these models have little of it.',
          },
        },
        {
          id: 'nondeterminism',
          text: {
            es: 'No determinismo, porque la propuesta cambia al azar en cada mensaje',
            en: 'Nondeterminism, because the proposal changes at random with each message',
          },
          correct: false,
          why: {
            es: 'Cambió porque la clienta pidió otra cosa. El no determinismo se vería si la misma solicitud recibiera viajes distintos.',
            en: 'It changed because the customer asked for something else. It would be nondeterminism if the same request got different trips.',
          },
        },
      ],
    },
    {
      id: 'quiz-weavers-tasks',
      type: 'multiple',
      objective: 'describe-advantages',
      prompt: {
        es: 'Una cooperativa de tejedoras va a probar un asistente de IA generativa. ¿En qué dos encargos le sirven más las ventajas de esta tecnología? Elija dos.',
        en: 'A weavers’ cooperative is going to try a generative AI assistant. In which two jobs are the advantages of this technology most useful to it? Choose two.',
      },
      options: [
        {
          id: 'three-formats',
          text: {
            es: 'Convertir la ficha de un tapiz en una carta, un cartel y un guion',
            en: 'Turning the record of a tapestry into a letter, a poster and a script',
          },
          correct: true,
          why: {
            es: 'Usa la adaptabilidad y la capacidad de generar contenido. La ficha sirve después para comprobar los tres textos.',
            en: 'It uses adaptability and the ability to generate content. Afterward, the record is there to check the three texts against.',
          },
        },
        {
          id: 'visitor-questions',
          text: {
            es: 'Conversar con visitantes que preguntan cada uno a su manera',
            en: 'Talking with visitors who each ask in their own way',
          },
          correct: true,
          why: {
            es: 'Un LLM entiende preguntas que nadie previó y responde en segundos. Los datos que dé tienen que salir de una fuente revisada.',
            en: 'An LLM understands questions nobody planned for and answers in seconds. The facts it gives have to come from a source someone has checked.',
          },
        },
        {
          id: 'sales-total',
          text: {
            es: 'Sumar las ventas de diciembre y dar el total exacto',
            en: 'Adding up December’s sales and giving the exact total',
          },
          correct: false,
          why: {
            es: 'La suma tiene un solo resultado correcto. Una hoja de cálculo lo da igual cada vez, y cualquiera puede revisar las celdas.',
            en: 'The sum has one correct result. A spreadsheet gives the same one every time, and anyone can check the cells.',
          },
        },
        {
          id: 'same-discount',
          text: {
            es: 'Aplicar el mismo descuento del 5% a todas las facturas',
            en: 'Applying the same 5% discount to every invoice',
          },
          correct: false,
          why: {
            es: 'Es una regla de un renglón. Lo que un LLM agrega aquí es la posibilidad de que una factura salga distinta.',
            en: 'It is a one-line rule. What an LLM adds here is the chance that one invoice comes out different.',
          },
        },
        {
          id: 'debt-balance',
          text: {
            es: 'Calcular cuánto debe hoy cada clienta según sus pagos',
            en: 'Working out how much each customer owes today from her payments',
          },
          correct: false,
          why: {
            es: 'Es una resta que tiene que ser exacta. El asistente podría redactar el recordatorio de pago, con el monto ya calculado.',
            en: 'It is a subtraction that has to be exact. The assistant could write the payment reminder, with the amount already worked out.',
          },
        },
      ],
    },
    {
      id: 'quiz-precise-figure',
      type: 'single',
      objective: 'recognize-hallucination',
      prompt: {
        es: 'Con tres apuntes de la dueña y nada más, un asistente escribe sobre un restaurante. Una frase dice: «El 87% de los clientes vuelve antes de un mes». Los apuntes no hablan de eso. ¿Qué indica que la cifra sea tan concreta?',
        en: 'With three notes from the owner and nothing else, an assistant writes about a restaurant. One sentence says: “87% of customers come back within a month.” The notes don’t mention it. What does such a specific figure tell you?',
      },
      options: [
        {
          id: 'nothing-about-truth',
          text: {
            es: 'Que el modelo puede escribir una cifra creíble, sea cierta o no.',
            en: 'That the model can write a believable figure, whether it is true or not.',
          },
          correct: true,
          why: {
            es: 'Un modelo escribe «87%» con la misma facilidad que «muchos». Si nadie contó a los clientes, la dueña tiene que quitar la frase.',
            en: 'A model writes “87%” as easily as “many”. If nobody has counted the customers, the owner has to take the sentence out.',
          },
        },
        {
          id: 'calculated',
          text: {
            es: 'Que el modelo la calculó a partir de los tres apuntes.',
            en: 'That the model worked it out from the three notes.',
          },
          correct: false,
          why: {
            es: 'Los apuntes no dicen nada de clientes que vuelven, así que no había con qué hacer la cuenta.',
            en: 'The notes say nothing about customers coming back, so there was nothing to work it out from.',
          },
        },
        {
          id: 'more-reliable',
          text: {
            es: 'Que merece más confianza que «muchos clientes vuelven».',
            en: 'That it deserves more trust than “many customers come back”.',
          },
          correct: false,
          why: {
            es: 'Ninguna de las dos frases tiene respaldo. La cifra hace más daño, porque parece el resultado de un conteo.',
            en: 'Neither sentence has any support. The figure does more harm, because it looks like the result of a count.',
          },
        },
        {
          id: 'looked-up',
          text: {
            es: 'Que el modelo buscó el dato en una base de restaurantes.',
            en: 'That the model looked it up in a restaurant database.',
          },
          correct: false,
          why: {
            es: 'Por sí solo, un LLM no busca datos: escribe una continuación probable. Además, solo tenía los tres apuntes.',
            en: 'By itself, an LLM doesn’t look facts up: it writes a likely continuation. And all it had was the three notes.',
          },
        },
      ],
    },
    {
      id: 'quiz-enrollment-answer',
      type: 'single',
      objective: 'recognize-hallucination',
      prompt: {
        es: 'El reglamento de un instituto dice solo esto sobre la matrícula: «Cierra el 3 de marzo. Se paga en una o dos cuotas». Un asistente da cuatro respuestas. ¿Cuál está respaldada por completo?',
        en: 'A school’s rules say only this about enrollment: “It closes on March 3. The fee is paid in one or two installments.” An assistant gives four answers. Which one is fully supported?',
      },
      options: [
        {
          id: 'two-installments',
          text: {
            es: '«Puede pagar la matrícula en dos cuotas».',
            en: '“You can pay the enrollment fee in two installments.”',
          },
          correct: true,
          why: {
            es: 'El reglamento lo permite, y la respuesta no agrega nada más. Si el reglamento cambia, también tiene que cambiar la respuesta.',
            en: 'The rules allow it, and the answer adds nothing else. If the rules change, the answer has to change as well.',
          },
        },
        {
          id: 'no-extra-charge',
          text: {
            es: '«Puede pagar en dos cuotas, sin ningún recargo».',
            en: '“You can pay in two installments, at no extra charge.”',
          },
          correct: false,
          why: {
            es: 'La primera mitad está en el reglamento y la segunda no. Una frase puede mezclar un dato respaldado con otro inventado.',
            en: 'The first half is in the rules and the second half isn’t. One sentence can mix a supported fact with a made-up one.',
          },
        },
        {
          id: 'closing-hour',
          text: {
            es: '«La matrícula cierra el 3 de marzo a las 18:00».',
            en: '“Enrollment closes on March 3 at 18:00.”',
          },
          correct: false,
          why: {
            es: 'La fecha es correcta, pero el reglamento no da ninguna hora. Quien llegue a las 17:30 podría encontrar la puerta cerrada.',
            en: 'The date is right, but the rules give no time. Someone who arrives at 17:30 could find the door closed.',
          },
        },
        {
          id: 'wrong-date',
          text: {
            es: '«La matrícula cierra el 13 de marzo».',
            en: '“Enrollment closes on March 13.”',
          },
          correct: false,
          why: {
            es: 'El reglamento dice 3 de marzo, así que la fuente contradice la respuesta. Un solo dígito de más dejaría a alguien sin matrícula.',
            en: 'The rules say March 3, so the source contradicts the answer. One extra digit would leave someone without a spot.',
          },
        },
      ],
    },
    {
      id: 'quiz-steady-warranty',
      type: 'single',
      objective: 'explain-variation',
      prompt: {
        es: 'Una tienda de bicicletas configura su asistente para que varíe lo menos posible. Desde entonces contesta siempre que la garantía dura tres años, pero la garantía escrita dice dos. ¿Cómo se explica?',
        en: 'A bike shop sets its assistant to vary as little as possible. Since then it always answers that the warranty lasts three years, but the written warranty says two. What explains it?',
      },
      options: [
        {
          id: 'repeats-false',
          text: {
            es: 'Con menos variación, el modelo puede repetir el mismo dato falso.',
            en: 'With less variation, the model can repeat the same false fact.',
          },
          correct: true,
          why: {
            es: 'Esa configuración hace que las respuestas se parezcan. Para corregir el dato, la tienda tiene que darle la garantía y comprobar lo que contesta.',
            en: 'The setting makes the answers more alike. To correct the fact, the shop has to give it the warranty and check what it says.',
          },
        },
        {
          id: 'not-low-enough',
          text: {
            es: 'La configuración se quedó corta, porque sin variación el modelo no se equivoca.',
            en: 'The setting didn’t go far enough, because without variation the model makes no mistakes.',
          },
          correct: false,
          why: {
            es: 'La variación y los errores son cosas distintas. Lo más probable para el modelo puede ser falso, y entonces sale casi siempre.',
            en: 'Variation and mistakes are separate things. What the model finds likeliest can be false, and then it comes out almost every time.',
          },
        },
        {
          id: 'learned-itself',
          text: {
            es: 'El modelo aprendió de sus primeras respuestas y ahora las copia.',
            en: 'The model learned from its first answers and now copies them.',
          },
          correct: false,
          why: {
            es: 'Contestar no entrena el modelo. Cada respuesta se escribe de nuevo, y con menos variación sale casi igual.',
            en: 'Answering doesn’t train the model. Each answer is written afresh, and with less variation it comes out almost the same.',
          },
        },
        {
          id: 'must-have-source',
          text: {
            es: 'Si siempre contesta lo mismo, es que toma el dato de la garantía escrita.',
            en: 'If it always says the same thing, it must be taking the fact from the written warranty.',
          },
          correct: false,
          why: {
            es: 'La garantía escrita dice dos años. Que las respuestas coincidan entre sí no muestra que coincidan con una fuente.',
            en: 'The written warranty says two years. Answers that agree with each other don’t show that they agree with a source.',
          },
        },
      ],
    },
    {
      id: 'quiz-shipping-cost',
      type: 'single',
      objective: 'explain-interpretability',
      prompt: {
        es: 'Una empresa de envíos quiere que cada cliente pueda seguir, paso a paso, cómo se llegó al monto que paga. ¿Qué opción lo permite?',
        en: 'A shipping company wants every customer to be able to follow, step by step, how the amount they pay was reached. Which option allows it?',
      },
      options: [
        {
          id: 'rate-table',
          text: {
            es: 'Una tabla de tarifas según el peso y la distancia',
            en: 'A table of rates by weight and distance',
          },
          correct: true,
          why: {
            es: 'El cliente busca su renglón y hace la misma cuenta. Con el mismo paquete, el resultado no cambia.',
            en: 'The customer finds the right line and does the same math. For the same parcel, the result doesn’t change.',
          },
        },
        {
          id: 'llm-with-reasons',
          text: {
            es: 'Un LLM que escribe sus razones junto a cada monto',
            en: 'An LLM that writes its reasons next to each amount',
          },
          correct: false,
          why: {
            es: 'Las razones serían otro texto del modelo. Pueden sonar bien y dejar afuera lo que en verdad influyó en el monto.',
            en: 'The reasons would be more text from the model. They can sound right and leave out what really influenced the amount.',
          },
        },
        {
          id: 'neural-network',
          text: {
            es: 'Una red neuronal entrenada con miles de envíos',
            en: 'A neural network trained on thousands of shipments',
          },
          correct: false,
          why: {
            es: 'Puede acercarse mucho al monto, pero adentro tiene números, y un cliente no puede seguirlos como pasos.',
            en: 'It may get very close to the amount, but inside it are numbers, and a customer can’t follow them as steps.',
          },
        },
        {
          id: 'llm-twice',
          text: {
            es: 'Un LLM que calcula dos veces y compara los montos',
            en: 'An LLM that calculates twice and compares the amounts',
          },
          correct: false,
          why: {
            es: 'Dos montos iguales muestran que el modelo se repite. El cliente seguiría sin saber de dónde salió el número.',
            en: 'Two matching amounts show that the model repeats itself. The customer still wouldn’t know where the number came from.',
          },
        },
      ],
    },
    {
      id: 'quiz-audio-guide',
      type: 'single',
      objective: 'decide-review',
      prompt: {
        es: 'Un asistente escribió la audioguía de una galería a partir de las fichas de los cuadros. Una ficha dice 1912, y la audioguía dice 1921. ¿Con qué revisión es más probable encontrar ese error?',
        en: 'An assistant wrote a gallery’s audio guide from the records of its paintings. One record says 1912, and the audio guide says 1921. Which check is most likely to catch that mistake?',
      },
      options: [
        {
          id: 'compare-records',
          text: {
            es: 'Comparar cada fecha del texto con la que trae la ficha de ese cuadro',
            en: 'Comparing each date in the text with the one in that painting’s record',
          },
          correct: true,
          why: {
            es: 'El error solo se ve con la fuente al lado. «1921» está bien escrito y no llama la atención de nadie.',
            en: 'The mistake only shows with the source beside it. “1921” is correctly written and catches nobody’s eye.',
          },
        },
        {
          id: 'read-aloud',
          text: {
            es: 'Leer todo el texto en voz alta y corregir lo que suene mal',
            en: 'Reading the whole text aloud and correcting what sounds wrong',
          },
          correct: false,
          why: {
            es: 'Así se encuentran frases torpes. Una fecha falsa suena igual que una verdadera.',
            en: 'That finds clumsy sentences. A false date sounds the same as a true one.',
          },
        },
        {
          id: 'ask-it-to-check',
          text: {
            es: 'Pedirle al asistente que confirme las fechas que escribió',
            en: 'Asking the assistant to confirm the dates it wrote',
          },
          correct: false,
          why: {
            es: 'Puede encontrarlo, o contestar que todo está bien con la misma seguridad. Para saber cuál de las dos cosas pasó, hay que abrir la ficha.',
            en: 'It may find it, or reply just as confidently that everything is fine. To know which of the two happened, you have to open the record.',
          },
        },
        {
          id: 'best-of-two',
          text: {
            es: 'Pedir otra versión y quedarse con la que esté mejor escrita',
            en: 'Asking for another version and keeping the better written one',
          },
          correct: false,
          why: {
            es: 'La mejor escrita puede ser la que trae la fecha falsa. La otra versión también puede traer errores nuevos.',
            en: 'The better written one may be the one with the false date. The other version may bring new mistakes, too.',
          },
        },
      ],
    },
    {
      id: 'quiz-ski-resort',
      type: 'multiple',
      objective: 'decide-review',
      prompt: {
        es: 'Una estación de esquí va a usar un asistente. ¿Qué dos tareas le conviene dejar en manos de una regla escrita o de una persona? Elija dos.',
        en: 'A ski resort is going to use an assistant. Which two tasks should it leave to a written rule or to a person? Choose two.',
      },
      options: [
        {
          id: 'avalanche',
          text: {
            es: 'Abrir o cerrar una pista con riesgo de avalancha',
            en: 'Opening or closing a run with a risk of avalanche',
          },
          correct: true,
          why: {
            es: 'Un error puede costar vidas. Decide una persona, y el asistente puede redactar el aviso para los esquiadores.',
            en: 'A mistake could cost lives. A person decides, and the assistant can write the notice for the skiers.',
          },
        },
        {
          id: 'refund',
          text: {
            es: 'Calcular cuánto se devuelve por un pase sin usar',
            en: 'Working out the refund for an unused pass',
          },
          correct: true,
          why: {
            es: 'Dos clientes con el mismo pase tienen que recibir lo mismo. Una regla escrita lo asegura y se puede mostrar.',
            en: 'Two customers with the same pass have to get the same amount. A written rule makes sure of it, and it can be shown.',
          },
        },
        {
          id: 'names',
          text: {
            es: 'Proponer diez nombres para la pista de los niños',
            en: 'Suggesting ten names for the children’s run',
          },
          correct: false,
          why: {
            es: 'Aquí la variedad ayuda. Si un nombre no gusta, se descarta y nadie sale perjudicado.',
            en: 'Variety helps here. If nobody likes a name, they drop it and no harm is done.',
          },
        },
        {
          id: 'comments',
          text: {
            es: 'Resumir para el equipo los comentarios de la semana',
            en: 'Summarizing the week’s comments for the team',
          },
          correct: false,
          why: {
            es: 'Resumir texto es una de las tareas de un LLM. Si algo del resumen parece raro, el equipo puede leer los comentarios.',
            en: 'Summarizing text is one of the things an LLM does. If something in the summary looks odd, the team can read the comments.',
          },
        },
        {
          id: 'welcome',
          text: {
            es: 'Escribir tres saludos para el cartel de la entrada',
            en: 'Writing three greetings for the sign at the entrance',
          },
          correct: false,
          why: {
            es: 'Un saludo torpe se nota al leerlo. Alguien elige uno y lo cuelga sin correr ningún riesgo.',
            en: 'A clumsy greeting shows as soon as you read it. Someone picks one and hangs it up without any risk.',
          },
        },
      ],
    },
  ],
  flashcards: [
    {
      id: 'card-advantages',
      front: {
        es: '¿Qué cuatro ventajas de la IA generativa da como ejemplo la guía del examen?',
        en: 'Which four advantages of generative AI does the exam guide give as examples?',
      },
      back: {
        es: 'Adaptabilidad, capacidad de respuesta, capacidad de conversación y capacidad de generar contenido.',
        en: 'Adaptability, responsiveness, conversational capabilities and the ability to generate content.',
      },
    },
    {
      id: 'card-hallucination',
      front: {
        es: '¿Qué es una alucinación?',
        en: 'What is a hallucination?',
      },
      back: {
        es: 'Una respuesta falsa o inventada que el modelo da con la misma seguridad que una verdadera.',
        en: 'A false or made-up answer that the model gives as confidently as a true one.',
      },
    },
    {
      id: 'card-inaccuracy',
      front: {
        es: '¿Puede una respuesta ser inexacta sin que el modelo invente nada?',
        en: 'Can an answer be inaccurate without the model making anything up?',
      },
      back: {
        es: 'Sí. Puede copiar bien una fuente equivocada o vencida. Entonces hay que corregir la fuente.',
        en: 'Yes. It can faithfully copy a source that is wrong or out of date. Then the source has to be corrected.',
      },
    },
    {
      id: 'card-not-in-source',
      front: {
        es: '¿Qué significa que una afirmación no esté en la fuente?',
        en: 'What does it mean when a claim isn’t in the source?',
      },
      back: {
        es: 'Que no tiene respaldo. Puede ser cierta, pero alguien que lo sepa tiene que confirmarla antes de usarla.',
        en: 'It has no support. It may be true, but someone who knows has to confirm it before it is used.',
      },
    },
    {
      id: 'card-nondeterminism',
      front: {
        es: '¿Qué es el no determinismo?',
        en: 'What is nondeterminism?',
      },
      back: {
        es: 'Que la misma solicitud pueda recibir respuestas distintas. Ayuda para buscar ideas y estorba para dar un dato.',
        en: 'The same request can get different answers. It helps when you want ideas and gets in the way when you need a fact.',
      },
    },
    {
      id: 'card-interpretability',
      front: {
        es: '¿Por qué la interpretabilidad está entre las desventajas de la IA generativa?',
        en: 'Why is interpretability among the disadvantages of generative AI?',
      },
      back: {
        es: 'Porque es difícil seguir cómo llegó el modelo a su resultado. Si le pregunta por qué, escribe otro texto probable.',
        en: 'Because it is hard to follow how the model reached its result. If you ask it why, it writes another likely text.',
      },
    },
    {
      id: 'card-review',
      front: {
        es: '¿De qué depende cuánta revisión necesita una tarea?',
        en: 'What decides how much checking a task needs?',
      },
      back: {
        es: 'Del daño que haría un error. Una frase para un cartel solo hay que leerla. Una página con datos hay que compararla con la fuente.',
        en: 'The harm a mistake would do. A line for a poster only needs reading. A page full of facts has to be compared with the source.',
      },
    },
  ],
}
