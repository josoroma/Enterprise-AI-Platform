import type { Lesson } from '@/lib/content/schema'

export const GENAI_COSTS: Lesson = {
  id: 'genai-costs',
  title: {
    es: 'El costo depende de los tokens, la prisa y el volumen',
    en: 'Cost depends on tokens, urgency and volume',
  },
  summary: {
    es: 'Un periódico digital paga de la misma forma un chat, donde alguien espera, y unos resúmenes que pueden tardar. ¿Cómo conviene pagar cada trabajo, qué sube y qué baja la cuenta de un modelo y a qué se renuncia con cada ahorro?',
    en: 'An online newspaper pays in the same way for a chat, where somebody is waiting, and for summaries that can take their time. What is the best way to pay for each job, what raises and lowers the bill for a model, and what do you give up for each saving?',
  },
  minutes: 35,
  reviewed: '2026-12-15',
  objectives: [
    {
      id: 'predict-cost-and-wait',
      text: {
        es: 'Predecir cómo cambian el costo y la espera al cambiar los tokens, el volumen o el modelo.',
        en: 'Predict how cost and wait change when the tokens, the volume or the model change.',
      },
      tasks: ['2.3'],
      sections: ['what-moves-the-bill', 'repeated-part'],
    },
    {
      id: 'choose-how-to-pay',
      text: {
        es: 'Elegir cómo pagar un modelo según la prisa y la regularidad del trabajo.',
        en: 'Choose how to pay for a model based on how urgent and how steady the work is.',
      },
      tasks: ['2.3'],
      sections: ['can-it-wait', 'reserving'],
    },
    {
      id: 'explain-region-choices',
      text: {
        es: 'Explicar qué cambia al elegir una Región, repartir las solicitudes entre varias o tener un respaldo.',
        en: 'Explain what changes when you choose a Region, spread requests over several or keep a backup.',
      },
      tasks: ['2.3'],
      sections: ['where-it-runs'],
    },
    {
      id: 'list-custom-model-costs',
      text: {
        es: 'Enumerar los costos que agrega un modelo personalizado.',
        en: 'List the costs that a custom model adds.',
      },
      tasks: ['2.3'],
      sections: ['custom-model-costs'],
    },
  ],
  sections: [
    {
      id: 'what-moves-the-bill',
      title: {
        es: 'Una solicitud cuesta muy poco y doscientas mil ya se notan',
        en: 'One request costs very little, and two hundred thousand add up',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Los lectores de un periódico digital de Asunción, Paraguay, hacen sus preguntas en un chat, y un modelo las contesta. Por la noche, el mismo modelo resume notas del archivo. Está en Amazon Bedrock, el servicio de AWS que da acceso a modelos de varias empresas,[^what-is-bedrock] y la cuenta le llega a Graciela, la directora. El mes de las elecciones, el chat recibirá el doble de preguntas.',
            en: 'Readers of an online newspaper in Asunción, Paraguay, ask their questions in a chat, and a model answers them. At night, the same model summarizes articles from the archive. It runs on Amazon Bedrock, the AWS service that gives access to models from several companies,[^what-is-bedrock] and the bill goes to Graciela, the director. In election month, the chat will get twice as many questions.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Un token es una pieza de texto que el modelo lee o escribe como una unidad. Cada solicitud del chat lleva 1,500 tokens con las reglas del periódico y 500 de texto nuevo: la pregunta y una nota del día. La respuesta tiene unos 250. Con los precios inventados de esta lección, un millón de tokens de entrada cuesta 1 dólar y un millón de salida, 4. Cada solicitud sale en 0.003 dólares, y las 200,000 de este mes, en 600.',
            en: 'A token is a piece of text that the model reads or writes as one unit. Each request in the chat carries 1,500 tokens with the newspaper’s rules and 500 of new text: the question and one of the day’s articles. The answer has about 250. At this lesson’s invented prices, a million input tokens cost $1 and a million output tokens cost $4. Each request comes to $0.003, and this month’s 200,000 come to $600.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Hoy Graciela paga todo en Estándar, la primera de estas cuatro formas de pagar:',
            en: 'Today Graciela pays for everything on Standard, the first of these four ways to pay:',
          },
        },
        {
          kind: 'list',
          ordered: false,
          items: [
            {
              es: '**Estándar** (Standard): paga los tokens que usa, y nada cuando nadie pregunta. Es una forma de [[on-demand|pago por uso]] (on-demand).[^choosing-generative-ai-service]',
              en: '**Standard** (Estándar): you pay for the tokens you use, and nothing when nobody asks. This is one kind of [[on-demand|on-demand]] pricing (pago por uso).[^choosing-generative-ai-service]',
            },
            {
              es: '**Prioridad** (Priority): también es pago por uso, con un precio más alto por token, y su solicitud pasa antes que las demás.[^bedrock-service-tiers]',
              en: '**Priority** (Prioridad): this is on-demand pricing too, at a higher price per token, and your request goes ahead of the others.[^bedrock-service-tiers]',
            },
            {
              es: '**Por lotes** (batch): entrega muchos prompts juntos, en archivos, y recibe las respuestas más tarde.[^bedrock-batch-inference] Cada token cuesta menos.[^bedrock-pricing]',
              en: '**Batch** (por lotes): you submit many prompts at once, in files, and get the answers later.[^bedrock-batch-inference] Each token costs less.[^bedrock-pricing]',
            },
            {
              es: '**Capacidad reservada** (reserved capacity): paga un monto fijo por cierta cantidad de trabajo, la use o no.[^bedrock-provisioned-throughput]',
              en: '**Reserved capacity** (capacidad reservada): you pay a fixed amount for a certain quantity of work, whether you use it or not.[^bedrock-provisioned-throughput]',
            },
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'En el laboratorio, cada forma de pagar es una línea. Con el chat de lectores cargado, mueva el control «Solicitudes al mes», busque desde qué número conviene reservar y responda con ese valor. Cargue luego los resúmenes nocturnos y mire lo que cuestan por lotes. Al final vuelva al chat y encienda «Guardar en caché la parte repetida». La caché guarda las reglas para leerlas a un precio menor. Fíjese si ahora hacen falta más o menos solicitudes para que convenga reservar.',
            en: 'In the lab, each way of paying is a line. With the reader chat loaded, move the “Requests a month” slider, find the number from which reserving pays off and answer with that value. Then load the nightly summaries and see what they cost in batch. Finally, go back to the chat and turn on “Cache the repeated part”. The cache keeps the rules so they can be read at a lower price. See whether reserving now takes more requests or fewer to pay off.',
          },
        },
        {
          kind: 'lab',
          lab: {
            id: 'cost-meter',
            volume: { max: 800000, step: 10000, start: 200000 },
            tokens: {
              price: { input: 1, cached: 0.1, output: 4 },
              fresh: { min: 100, max: 4000 },
              answer: { min: 50, max: 1000 },
            },
            plans: [
              {
                id: 'standard',
                name: { es: 'Estándar', en: 'Standard' },
                note: {
                  es: 'Paga cada token.',
                  en: 'You pay for each token.',
                },
                timesTokens: 1,
              },
              {
                id: 'priority',
                name: { es: 'Prioridad', en: 'Priority' },
                note: {
                  es: 'Pasa primero cuando hay mucho tráfico.',
                  en: 'It goes first when traffic is heavy.',
                },
                timesTokens: 1.75,
              },
              {
                id: 'batch',
                name: { es: 'Por lotes', en: 'Batch' },
                note: {
                  es: 'A mitad de precio, con la respuesta más tarde.',
                  en: 'Half the price, with the answer later.',
                },
                timesTokens: 0.5,
                isDelayed: true,
              },
              {
                id: 'reserved',
                name: { es: 'Capacidad reservada', en: 'Reserved capacity' },
                note: {
                  es: 'Cuesta lo mismo se use o no, y tiene un tope.',
                  en: 'It costs the same whether you use it or not, and it has a limit.',
                },
                monthly: 900,
                timesTokens: 0,
              },
            ],
            jobs: [
              {
                id: 'chat',
                label: { es: 'Chat de lectores', en: 'Reader chat' },
                requests: 200000,
                repeated: 1500,
                fresh: 500,
                answer: 250,
                isLive: true,
              },
              {
                id: 'nightly',
                label: { es: 'Resúmenes nocturnos', en: 'Nightly summaries' },
                requests: 10000,
                repeated: 0,
                fresh: 3000,
                answer: 300,
                isLive: false,
              },
              {
                id: 'election',
                label: { es: 'Mes de elecciones', en: 'Election month' },
                requests: 400000,
                repeated: 1500,
                fresh: 500,
                answer: 250,
                isLive: true,
              },
            ],
            goal: 'reserved',
            finding: {
              es: 'Reservar cuesta 900 dólares con cualquier volumen del gráfico. En Estándar cada solicitud suma, y con 300,000 la cuenta llega a esos mismos 900. Con más, conviene reservar.',
              en: 'Reserving costs $900 at any volume on the chart. On Standard every request adds to the bill, and at 300,000 it reaches the same $900. With more, reserving costs less.',
            },
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Con 200,000 solicitudes y sin la caché, Estándar es la más barata de las opciones que responden en el momento: 600 dólares. Reservar cuesta 900 y Prioridad, 1,050. Con 300,000, Estándar también llega a 900. De ahí en adelante conviene reservar, siempre que el trabajo quepa en la capacidad contratada. Cuando usted paga por token, cuatro cosas mueven la cuenta:',
            en: 'At 200,000 requests and without the cache, Standard is the cheapest of the choices that answer right away: $600. Reserving costs $900 and Priority $1,050. At 300,000, Standard reaches $900 too. From there on reserving costs less, as long as the work fits in the capacity you bought. When you pay by the token, four things move the bill:',
          },
        },
        {
          kind: 'list',
          ordered: false,
          items: [
            {
              es: '**Lo que envía.** Un prompt más largo cuesta más y suele retrasar el comienzo de la respuesta.[^bedrock-latency-guide]',
              en: '**What you send.** A longer prompt costs more and usually delays the start of the answer.[^bedrock-latency-guide]',
            },
            {
              es: '**Lo que recibe.** Si las respuestas pasan de 250 a 500 tokens, el mes cuesta 800 dólares en lugar de 600, y cada respuesta tarda más en terminar.[^bedrock-latency-guide]',
              en: '**What you get back.** If the answers go from 250 to 500 tokens, the month costs $800 instead of $600, and each answer takes longer to finish.[^bedrock-latency-guide]',
            },
            {
              es: '**Cuántas veces.** Con el doble de solicitudes iguales, la cuenta se duplica.',
              en: '**How many times.** With twice as many requests of the same kind, the bill doubles.',
            },
            {
              es: '**Qué modelo usa.** Cada uno tiene sus precios.[^bedrock-pricing] Uno más pequeño suele responder antes, y a veces escribe peor.[^bedrock-latency-guide] Pruebe los dos con las mismas preguntas antes de cambiar.',
              en: '**Which model you use.** Each one has its own prices.[^bedrock-pricing] A smaller one usually answers sooner and sometimes writes worse.[^bedrock-latency-guide] Try both on the same questions before you switch.',
            },
          ],
        },
      ],
    },
    {
      id: 'repeated-part',
      title: {
        es: 'Lo que se repite en cada solicitud puede costar menos',
        en: 'What repeats in every request can cost less',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Las reglas del periódico son idénticas en todas las solicitudes. Graciela paga cada mes 200,000 lecturas del mismo texto. Algunos modelos admiten el [[prompt-caching|almacenamiento en caché de prompts]] (prompt caching): reutilizan el comienzo que se repite.[^bedrock-prompt-caching] La guía del examen en español lo llama «almacenamiento en caché de peticiones».[^aif-c01-domain-3-es]',
            en: 'The newspaper’s rules are identical in every request, and Graciela pays for the model to read them 200,000 times a month. Some models support [[prompt-caching|prompt caching]] (almacenamiento en caché de prompts): they reuse the beginning that repeats.[^bedrock-prompt-caching] The Spanish exam guide calls it “almacenamiento en caché de peticiones”.[^aif-c01-domain-3-es]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Leer las reglas de la caché cuesta menos, y la respuesta puede empezar antes.[^bedrock-prompt-caching] En el laboratorio, esa lectura cuesta la décima parte.',
            en: 'Reading the rules from the cache costs less, and the answer can start sooner.[^bedrock-prompt-caching] In the lab, that reading costs a tenth as much.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Una solicitud del chat, en dólares',
            en: 'One request in the chat, in dollars',
          },
          columns: [
            { es: 'Parte', en: 'Part' },
            { es: 'Sin caché', en: 'No cache' },
            { es: 'Con caché', en: 'With cache' },
          ],
          rows: [
            [
              {
                es: 'Reglas que se repiten: 1,500 tokens',
                en: 'Rules that repeat: 1,500 tokens',
              },
              { es: '0.0015', en: '0.0015' },
              { es: '0.00015', en: '0.00015' },
            ],
            [
              { es: 'Texto nuevo: 500 tokens', en: 'New text: 500 tokens' },
              { es: '0.0005', en: '0.0005' },
              { es: '0.0005', en: '0.0005' },
            ],
            [
              { es: 'Respuesta: 250 tokens', en: 'Answer: 250 tokens' },
              { es: '0.0010', en: '0.0010' },
              { es: '0.0010', en: '0.0010' },
            ],
            [
              { es: 'Total', en: 'Total' },
              { es: '0.0030', en: '0.0030' },
              { es: '0.00165', en: '0.00165' },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Si todas las solicitudes leen las reglas de la caché, el chat baja de 600 a 330 dólares al mes. Es el mejor caso, porque AWS no garantiza que siempre las encuentren ahí.[^bedrock-prompt-caching] La pregunta y la respuesta cuestan lo mismo que antes, porque son distintas cada vez. Como pagar por token ahora sale más barato, hacen falta más solicitudes para que convenga reservar: en el laboratorio, 550,000.',
            en: 'If every request reads the rules from the cache, the chat drops from $600 to $330 a month. That is the best case, because AWS doesn’t guarantee that a request will always find them there.[^bedrock-prompt-caching] The question and the answer cost the same as before, because they are different every time. Now that paying by the token is cheaper, it takes more requests for reserving to pay off: in the lab, 550,000.',
          },
        },
        {
          kind: 'callout',
          tone: 'careful',
          title: {
            es: 'La caché ayuda cuando el mismo comienzo vuelve pronto',
            en: 'The cache helps when the same beginning comes back soon',
          },
          body: {
            es: 'El comienzo tiene que ser idéntico y llegar a un largo mínimo. Por eso las reglas van primero y la pregunta, al final. Lo guardado se borra después de un rato sin uso, que en muchos modelos era de cinco minutos el 15 de diciembre de 2026. En algunos modelos, guardarlo cuesta más que la entrada normal, un gasto que el laboratorio no incluye. Y la caché no funciona con los trabajos por lotes.[^bedrock-prompt-caching]',
            en: 'The beginning has to be identical and reach a minimum length. That is why the rules go first and the question last. What is saved gets deleted after a while without use, which for many models was five minutes as of December 15, 2026. On some models, saving it costs more than normal input, an expense that the lab leaves out. And the cache doesn’t work with batch jobs.[^bedrock-prompt-caching]',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-tool-rental',
            type: 'single',
            objective: 'predict-cost-and-wait',
            prompt: {
              es: 'El asistente de una tienda que alquila herramientas empieza cada solicitud con los mismos 2,000 tokens de tarifas y reglas. Después va la pregunta del cliente, y el modelo escribe la respuesta. La tienda enciende la caché de prompts. ¿Qué parte puede costar menos?',
              en: 'The assistant at a tool rental shop starts every request with the same 2,000 tokens of rates and rules. The customer’s question comes next, and the model writes the answer. The shop turns on prompt caching. Which part can cost less?',
            },
            options: [
              {
                id: 'repeated-rules',
                text: {
                  es: 'Las tarifas y las reglas, cuando el modelo las lee de la caché.',
                  en: 'The rates and rules, when the model reads them from the cache.',
                },
                correct: true,
                why: {
                  es: 'Son el comienzo que se repite, y leerlo de la caché tiene un precio más bajo. Conviene que las solicitudes lleguen con frecuencia, para que lo guardado no se borre.',
                  en: 'They are the beginning that repeats, and reading it from the cache has a lower price. It helps if requests come often, so that what is saved isn’t deleted.',
                },
              },
              {
                id: 'copied-answer',
                text: {
                  es: 'La respuesta, porque el modelo la copia de otra anterior.',
                  en: 'The answer, because the model copies it from an earlier one.',
                },
                correct: false,
                why: {
                  es: 'La caché guarda el comienzo del prompt. El modelo escribe cada respuesta de nuevo, y sus tokens se cobran como salida.',
                  en: 'The cache keeps the beginning of the prompt. The model writes each answer anew, and its tokens are billed as output.',
                },
              },
              {
                id: 'new-question',
                text: {
                  es: 'La pregunta, porque llega después de las reglas guardadas.',
                  en: 'The question, because it comes after the saved rules.',
                },
                correct: false,
                why: {
                  es: 'La pregunta cambia con cada cliente, así que no puede leerse de la caché. Se paga como entrada normal.',
                  en: 'The question changes with each customer, so it can’t be read from the cache. It is billed as normal input.',
                },
              },
              {
                id: 'whole-request',
                text: {
                  es: 'Toda la solicitud, porque baja el precio del modelo.',
                  en: 'The whole request, because the model’s price drops.',
                },
                correct: false,
                why: {
                  es: 'El precio menor es para los tokens que se leen de la caché. El resto de la solicitud cuesta lo de siempre.',
                  en: 'The lower price is for the tokens read from the cache. The rest of the request costs what it always did.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'can-it-wait',
      title: {
        es: 'Lo que puede esperar cuesta menos',
        en: 'Work that can wait costs less',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Un lector que pregunta a las ocho de la noche espera la respuesta frente a la pantalla. Los resúmenes del archivo tienen hasta la mañana siguiente. Graciela paga los dos trabajos al mismo precio, y en el segundo compra una rapidez que nadie usa.',
            en: 'A reader who asks at eight in the evening waits for the answer in front of the screen. The archive summaries have until the next morning. Graciela pays the same price for both jobs, and in the second one she is buying speed that nobody uses.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La guía del examen llama a esa rapidez capacidad de respuesta (responsiveness).[^aif-c01-domain-2][^aif-c01-domain-2-es] Depende de la latencia (latency), el tiempo que pasa entre la solicitud y la respuesta. En Amazon Bedrock, cada solicitud puede llevar su propio [[service-tier|nivel de servicio]] (service tier): Prioridad, Estándar o Flex.[^bedrock-service-tiers] Flex es una quinta forma de pagar, y no está en el laboratorio. La inferencia por lotes (batch inference) procesa juntos muchos casos guardados, cuando nadie espera.',
            en: 'The exam guide calls that speed responsiveness (capacidad de respuesta).[^aif-c01-domain-2][^aif-c01-domain-2-es] It depends on latency (latencia), the time between the request and the answer. In Amazon Bedrock, each request can carry its own [[service-tier|service tier]] (nivel de servicio): Priority, Standard or Flex.[^bedrock-service-tiers] Flex is a fifth way to pay, and it isn’t in the lab. Batch inference (inferencia por lotes) processes many saved cases together, when nobody is waiting.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Cuánto cuesta la prisa en Amazon Bedrock',
            en: 'What urgency costs in Amazon Bedrock',
          },
          columns: [
            { es: 'Opción', en: 'Option' },
            { es: 'Qué recibe', en: 'What you get' },
            { es: 'Cada token', en: 'Each token' },
          ],
          rows: [
            [
              { es: 'Prioridad', en: 'Priority' },
              {
                es: 'Su solicitud pasa antes que las de los otros dos niveles',
                en: 'Your request goes ahead of those on the other two tiers',
              },
              { es: '75% más que Estándar', en: '75% more than Standard' },
            ],
            [
              { es: 'Estándar', en: 'Standard' },
              {
                es: 'Un servicio parejo para el trabajo diario. Es el nivel que se usa si usted no elige otro',
                en: 'Steady service for everyday work. It is the tier you get unless you choose another',
              },
              { es: 'Precio de referencia', en: 'Reference price' },
            ],
            [
              { es: 'Flex', en: 'Flex' },
              {
                es: 'Una respuesta que puede tardar más',
                en: 'An answer that may take longer',
              },
              { es: '50% menos', en: '50% less' },
            ],
            [
              { es: 'Por lotes', en: 'Batch' },
              {
                es: 'Todas las respuestas juntas, cuando termina el trabajo',
                en: 'All the answers together, when the job finishes',
              },
              { es: '50% menos', en: '50% less' },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Son los porcentajes que daba la página de precios para varios modelos el 15 de diciembre de 2026.[^bedrock-pricing] No todos los modelos tienen todas las opciones.[^bedrock-service-tiers] Flex recibe las solicitudes una por una. Un trabajo por lotes avanza cuando hay capacidad libre y tiene un plazo, de 24 horas si usted no pone otro. AWS no garantiza que termine.[^capacity-limits-cost-optimization]',
            en: 'Those are the percentages the pricing page gave for several models on December 15, 2026.[^bedrock-pricing] Not every model has every option.[^bedrock-service-tiers] Flex takes requests one by one. A batch job moves forward when there is spare capacity and has a deadline, 24 hours unless you set another. AWS doesn’t guarantee that it will finish.[^capacity-limits-cost-optimization]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Graciela pasa los resúmenes a lotes, y en el laboratorio bajan de 42 a 21 dólares al mes. A cambio, alguien tiene que revisar cada mañana si el trabajo terminó y volver a enviar lo que falte.',
            en: 'Graciela moves the summaries to batch, and in the lab they go from $42 to $21 a month. In exchange, someone has to check every morning whether the job finished and send again whatever is missing.',
          },
        },
        {
          kind: 'callout',
          tone: 'careful',
          title: {
            es: 'Un descuento por esperar no sirve para un chat',
            en: 'A discount for waiting is no use in a chat',
          },
          body: {
            es: 'Por lotes, cada token del chat costaría la mitad, y la respuesta llegaría cuando el lector ya se hubiera ido. Con Flex también puede demorar. Antes de elegir el precio más bajo, pregúntese quién está esperando.',
            en: 'In batch, each token of the chat would cost half as much, and the answer would arrive after the reader had left. With Flex it can be late too. Before you choose the lowest price, ask who is waiting.',
          },
        },
      ],
    },
    {
      id: 'reserving',
      title: {
        es: 'Reservar conviene cuando la capacidad se usa',
        en: 'Reserving pays off when the capacity gets used',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'A Graciela le preocupa la noche de las elecciones. Con el pago por uso, nadie le aparta un lugar: si la demanda sube de golpe, una solicitud puede esperar o ser rechazada.[^bedrock-capacity-best-practices]',
            en: 'Election night worries Graciela. With on-demand pricing, no capacity is set aside for her: if demand jumps, a request may wait or be rejected.[^bedrock-capacity-best-practices]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Para apartar capacidad, Amazon Bedrock tenía dos opciones el 15 de diciembre de 2026. El nivel Reservado (Reserved) se contrata por uno o tres meses.[^bedrock-service-tiers] El [[provisioned-throughput|rendimiento aprovisionado]] (Provisioned Throughput) se cobra por hora, y cada hora cuesta menos si usted se compromete por uno o seis meses.[^bedrock-provisioned-throughput]',
            en: 'To set capacity aside, Amazon Bedrock had two options on December 15, 2026. The Reserved tier (nivel Reservado) is bought for one or three months.[^bedrock-service-tiers] [[provisioned-throughput|Provisioned Throughput]] (rendimiento aprovisionado) is billed by the hour, and each hour costs less if you commit to one or six months.[^bedrock-provisioned-throughput]',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Dos formas de pagar el mismo modelo',
            en: 'Two ways to pay for the same model',
          },
          columns: [
            { es: 'Pregunta', en: 'Question' },
            { es: 'Pago por uso', en: 'On-demand' },
            { es: 'Capacidad reservada', en: 'Reserved capacity' },
          ],
          rows: [
            [
              { es: '¿Qué paga?', en: 'What do you pay?' },
              { es: 'Cada token', en: 'Each token' },
              {
                es: 'Un monto fijo por cierto número de tokens por minuto',
                en: 'A fixed amount for a certain number of tokens per minute',
              },
            ],
            [
              { es: '¿Y si nadie pregunta?', en: 'And if nobody asks?' },
              { es: 'Nada', en: 'Nothing' },
              { es: 'El mismo monto', en: 'The same amount' },
            ],
            [
              { es: '¿Y en una hora pico?', en: 'And at a busy hour?' },
              {
                es: 'Puede esperar o recibir un rechazo',
                en: 'You may wait or be turned away',
              },
              {
                es: 'Tiene apartado lo que contrató',
                en: 'What you bought is set aside for you',
              },
            ],
            [
              {
                es: '¿Con qué tráfico conviene?',
                en: 'Which traffic suits it?',
              },
              {
                es: 'Poco, nuevo o con altibajos',
                en: 'Low, new or uneven',
              },
              {
                es: 'Alto y parejo, de día y de noche',
                en: 'High and steady, day and night',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Reservar ayuda a subir la [[availability|disponibilidad]] (availability), que es la parte del tiempo en que un servicio funciona cuando alguien lo necesita.[^understanding-availability] El nivel Reservado, por ejemplo, tiene como meta responder el 99.5% del tiempo.[^bedrock-service-tiers] En un mes de 30 días, el 0.5% que falta son 3.6 horas. Las respuestas no mejoran, porque las escribe el mismo modelo.',
            en: 'Reserving helps raise [[availability|availability]] (disponibilidad), the share of the time that a service works when people need it.[^understanding-availability] The Reserved tier, for example, aims to respond 99.5% of the time.[^bedrock-service-tiers] In a 30-day month, the missing 0.5% is 3.6 hours. The answers don’t get any better, because the same model writes them.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Para comparar el precio, vuelva al laboratorio, apague la caché si la dejó encendida y cargue «Mes de elecciones». Las 400,000 solicitudes cuestan 1,200 dólares en Estándar, y reservar cuesta 900. Si ahora enciende la caché, Estándar baja a 660 y reservar deja de ser lo más barato. Graciela estuvo a punto de firmar una reserva con el primer cálculo. Conviene bajar primero el costo de cada solicitud y comparar después.',
            en: 'To compare the price, go back to the lab, turn off the cache if you left it on and load “Election month”. The 400,000 requests cost $1,200 on Standard, and reserving costs $900. If you now turn on the cache, Standard drops to $660 and reserving is no longer the cheapest. Graciela nearly signed up for a reservation on the strength of the first calculation. Bring down the cost of each request first, and compare afterward.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La misma elección existe en Amazon EC2, donde usted alquila servidores y los mantiene. Puede pagar por segundo y sin compromiso (On-Demand), o pagar menos si se compromete a cierto gasto por hora durante 1 o 3 años (Savings Plans). Si su trabajo admite interrupciones, también puede usar a menor precio servidores que sobran (Spot Instances).[^ec2-purchasing-options]',
            en: 'The same choice exists in Amazon EC2, where you rent servers and look after them. You can pay by the second with no commitment (On-Demand), or pay less if you commit to spending a certain amount per hour for 1 or 3 years (Savings Plans). If your work can be interrupted, you can also use spare servers at a lower price (Spot Instances).[^ec2-purchasing-options]',
          },
        },
        {
          kind: 'callout',
          tone: 'exam',
          title: {
            es: 'En español, «rendimiento» tiene dos sentidos',
            en: 'The Spanish guide uses “rendimiento” for two things',
          },
          body: {
            es: 'En la lista de costos de la guía en español, performance aparece como «rendimiento»: qué tan bien y qué tan rápido responde el modelo. Provision throughput aparece como «rendimiento aprovisionado»: cuánto trabajo por minuto tiene usted apartado. En otras partes, la misma guía traduce performance como «desempeño».[^aif-c01-domain-2][^aif-c01-domain-2-es]',
            en: 'In the Spanish guide’s list of costs, performance is “rendimiento”: how well and how fast the model answers. What the English guide calls “provision throughput” is “rendimiento aprovisionado”: how much work per minute is set aside for you. In other places, the same guide translates performance as “desempeño”.[^aif-c01-domain-2][^aif-c01-domain-2-es]',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-lost-luggage',
            type: 'single',
            objective: 'choose-how-to-pay',
            prompt: {
              es: 'Una aerolínea atiende con un modelo el chat de equipaje perdido, donde cada pasajero espera la respuesta en el momento. Recibe casi las mismas solicitudes a toda hora, todos los días, y pagando por token gasta 5,000 dólares al mes. Reservar capacidad para todo ese tráfico cuesta 3,500. ¿Qué le conviene?',
              en: 'An airline uses a model in its lost luggage chat, where each passenger waits for the answer on the spot. It gets almost the same number of requests at every hour, every day, and pays $5,000 a month by the token. Reserving capacity for all of that traffic costs $3,500. What should it do?',
            },
            options: [
              {
                id: 'reserve-steady',
                text: {
                  es: 'Reservar la capacidad, porque la va a usar casi todo el tiempo.',
                  en: 'Reserve the capacity, because it will be in use almost all the time.',
                },
                correct: true,
                why: {
                  es: 'Con tráfico alto y parejo, lo reservado casi nunca queda vacío. La aerolínea ahorra 1,500 dólares al mes y tiene su capacidad apartada.',
                  en: 'With high, steady traffic, the reservation is almost never empty. The airline saves $1,500 a month and has its capacity set aside.',
                },
              },
              {
                id: 'stay-per-token',
                text: {
                  es: 'Seguir por token, porque así no paga las horas sin solicitudes.',
                  en: 'Keep paying by the token, because hours without requests are free.',
                },
                correct: false,
                why: {
                  es: 'Ese ahorro existe cuando hay horas vacías, y aquí casi no las hay. Pagar por token le cuesta 1,500 dólares más al mes.',
                  en: 'That saving is real when there are empty hours, and here there are hardly any. Paying by the token costs it $1,500 more a month.',
                },
              },
              {
                id: 'batch-everything',
                text: {
                  es: 'Pasar todo a lotes, porque el tráfico es parejo y cada token cuesta menos.',
                  en: 'Move it all to batch, because traffic is steady and each token costs less.',
                },
                correct: false,
                why: {
                  es: 'Cada pasajero está esperando su respuesta. Que el tráfico sea parejo no quiere decir que pueda esperar horas.',
                  en: 'Each passenger is waiting for an answer. Steady traffic doesn’t mean that it can wait for hours.',
                },
              },
              {
                id: 'reserve-quality',
                text: {
                  es: 'Reservar la capacidad, porque así el modelo se equivoca menos.',
                  en: 'Reserve the capacity, because the model then makes fewer mistakes.',
                },
                correct: false,
                why: {
                  es: 'Reservar sí conviene, por otra razón. El modelo es el mismo y se equivoca igual. Lo que cambia es que hay capacidad apartada para la aerolínea.',
                  en: 'Reserving is a good idea, for another reason. The model is the same and makes the same mistakes. What changes is that the airline has capacity set aside.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'where-it-runs',
      title: {
        es: 'La Región cambia el precio, los modelos y el recorrido',
        en: 'The Region changes the price, the models and the route',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'La programadora del periódico pregunta en qué Región va a funcionar el chat. Una [[region|Región de AWS]] (AWS Region) es una zona del mundo donde AWS tiene centros de datos.[^aws-regions-availability-zones] Si está cerca de los lectores, cada mensaje recorre menos distancia.[^aws-regions]',
            en: 'The newspaper’s programmer asks which Region the chat is going to run in. An [[region|AWS Region]] (Región de AWS) is an area of the world where AWS has data centers.[^aws-regions-availability-zones] If it is close to the readers, each message has less distance to travel.[^aws-regions]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El mismo modelo puede tener otro precio en otra Región.[^bedrock-pricing] Y no todas ofrecen los mismos modelos.[^bedrock-regional-availability] La guía del examen llama a eso cobertura regional (regional coverage).[^aif-c01-domain-2][^aif-c01-domain-2-es]',
            en: 'The same model can have a different price in another Region.[^bedrock-pricing] And Regions don’t all offer the same models.[^bedrock-regional-availability] The exam guide calls that regional coverage (cobertura regional).[^aif-c01-domain-2][^aif-c01-domain-2-es]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Si una sola Región se satura, Graciela puede usar la [[cross-region-inference|inferencia entre Regiones]] (cross-Region inference): repartir las solicitudes entre varias para tener más capacidad. La aplicación envía la solicitud a su Región, y Amazon Bedrock elige dónde se procesa.[^cross-region-inference] Usted decide hasta dónde puede llegar:',
            en: 'If a single Region gets too busy, Graciela can use [[cross-region-inference|cross-Region inference]] (inferencia entre Regiones): spreading requests over several to have more capacity. The application sends the request to its own Region, and Amazon Bedrock picks where it is processed.[^cross-region-inference] You decide how far it may go:',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Tres rutas para una solicitud',
            en: 'Three routes for a request',
          },
          columns: [
            { es: 'Ruta', en: 'Route' },
            { es: 'Qué gana', en: 'What you gain' },
            { es: 'A cambio', en: 'In exchange' },
          ],
          rows: [
            [
              { es: 'Una sola Región', en: 'A single Region' },
              {
                es: 'Todo se procesa dentro de ella[^bedrock-regional-availability]',
                en: 'Everything is processed inside it[^bedrock-regional-availability]',
              },
              {
                es: 'Depende de la capacidad y de los modelos de un solo lugar',
                en: 'You depend on one place’s capacity and models',
              },
            ],
            [
              { es: 'Geográfica (geographic)', en: 'Geographic (geográfica)' },
              {
                es: 'Más capacidad, dentro de un área como la Unión Europea[^geographic-cross-region-inference]',
                en: 'More capacity, inside an area such as the European Union[^geographic-cross-region-inference]',
              },
              {
                es: 'El prompt puede pasar a otra Región de esa área',
                en: 'The prompt may move to another Region in that area',
              },
            ],
            [
              { es: 'Global', en: 'Global' },
              {
                es: 'La capacidad de Regiones de todo el mundo y, en algunos modelos, un precio menor[^bedrock-regional-availability]',
                en: 'The capacity of Regions all over the world and, for some models, a lower price[^bedrock-regional-availability]',
              },
              {
                es: 'El prompt puede procesarse en otro continente',
                en: 'The prompt may be processed on another continent',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Repartir las solicitudes no tiene un cobro aparte.[^cross-region-inference] El 15 de diciembre de 2026, la ruta global costaba cerca de un 10% menos que la geográfica en los modelos con descuento.[^global-cross-region-inference] Ese día, desde la Región de São Paulo, varios modelos solo se podían usar por la ruta global.[^bedrock-regional-availability] Antes de elegirla, Graciela consulta si alguna ley o algún contrato limita dónde se procesan las preguntas de sus lectores.',
            en: 'There is no separate charge for spreading requests.[^cross-region-inference] On December 15, 2026, the global route cost about 10% less than the geographic one on the models with a discount.[^global-cross-region-inference] That day, from the São Paulo Region, several models could only be used through the global route.[^bedrock-regional-availability] Before she chooses it, Graciela finds out whether any law or contract limits where her readers’ questions can be processed.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'También puede fallar el propio modelo. La [[redundancy|redundancia]] (redundancy) es tener otro recurso listo para ese momento, como un segundo modelo o una segunda Región. Sube la disponibilidad, y cada respaldo agrega un costo.[^availability-with-redundancy] Con pago por uso, el respaldo casi no gasta mientras espera, pero alguien tiene que prepararlo y probarlo. Si el respaldo es capacidad reservada, se paga también cuando está quieto.',
            en: 'The model itself can fail too. [[redundancy|Redundancy]] (redundancia) means having another resource ready for that moment, such as a second model or a second Region. It raises availability, and each backup adds a cost.[^availability-with-redundancy] With on-demand pricing, the backup spends almost nothing while it waits, but someone has to set it up and test it. If the backup is reserved capacity, you pay for it while it sits idle too.',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-tow-trucks',
            type: 'single',
            objective: 'explain-region-choices',
            prompt: {
              es: 'El asistente de una empresa de grúas usa un solo modelo, en una sola Región, con pago por uso. La empresa quiere que siga contestando aunque ese modelo deje de funcionar una tarde. ¿Qué necesita?',
              en: 'A tow truck company’s assistant uses a single model, in a single Region, with on-demand pricing. The company wants it to keep answering even if that model stops working one afternoon. What does it need?',
            },
            options: [
              {
                id: 'tested-backup',
                text: {
                  es: 'Un segundo modelo, ya probado, al que pase la aplicación si falla el primero.',
                  en: 'A second model, already tested, that the application turns to if the first fails.',
                },
                correct: true,
                why: {
                  es: 'Eso es redundancia. Con pago por uso, el segundo modelo casi no gasta mientras espera. El trabajo está en prepararlo y en comprobar que contesta bien.',
                  en: 'That is redundancy. With on-demand pricing, the second model spends almost nothing while it waits. The work is in setting it up and checking that it answers well.',
                },
              },
              {
                id: 'priority-tier',
                text: {
                  es: 'El nivel Prioridad, para que sus solicitudes pasen antes que las demás.',
                  en: 'The Priority tier, so that its requests go ahead of everyone else’s.',
                },
                correct: false,
                why: {
                  es: 'Prioridad ayuda cuando hay mucho tráfico. Si el modelo no funciona, ir primero no consigue una respuesta.',
                  en: 'Priority helps when traffic is heavy. If the model isn’t working, going first doesn’t get an answer.',
                },
              },
              {
                id: 'closer-region',
                text: {
                  es: 'Una Región más cercana, para que cada mensaje tarde menos en llegar.',
                  en: 'A closer Region, so that each message takes less time to arrive.',
                },
                correct: false,
                why: {
                  es: 'La cercanía acorta el viaje. La empresa seguiría dependiendo de un solo modelo en un solo lugar.',
                  en: 'Being close shortens the trip. The company would still depend on one model in one place.',
                },
              },
              {
                id: 'cached-prompts',
                text: {
                  es: 'La caché de prompts, para contestar con las respuestas ya guardadas.',
                  en: 'Prompt caching, so that it can reply with the answers already saved.',
                },
                correct: false,
                why: {
                  es: 'La caché guarda el comienzo del prompt, y las respuestas las escribe el modelo. Sin modelo no hay respuesta.',
                  en: 'The cache keeps the beginning of the prompt, and the model writes the answers. With no model there is no answer.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'custom-model-costs',
      title: {
        es: 'Un modelo personalizado cuesta desde antes de responder',
        en: 'A custom model costs money before its first answer',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Un editor propone otra idea: que el modelo aprenda a escribir como el periódico. Sería un [[custom-model|modelo personalizado]] (custom model), una versión entrenada con datos propios. Una forma de lograrlo es el ajuste fino (fine-tuning), que es entrenar un poco más un modelo con ejemplos de su tarea. La idea agrega tres costos:',
            en: 'An editor has another idea: the model could learn to write like the newspaper. That would be a [[custom-model|custom model]] (modelo personalizado), a version trained on your own data. One way to get there is fine-tuning (ajuste fino), which means training a model a little more on examples of your task. The idea adds three costs:',
          },
        },
        {
          kind: 'list',
          ordered: false,
          items: [
            {
              es: '**Entrenarlo.** Se paga antes de la primera respuesta. En Amazon Bedrock suele cobrarse por los tokens de los ejemplos, multiplicados por las veces que el modelo los repasa.[^bedrock-custom-models]',
              en: '**Training it.** You pay before the first answer. In Amazon Bedrock the charge is usually for the tokens in the examples, multiplied by the number of times the model goes over them.[^bedrock-custom-models]',
            },
            {
              es: '**Guardarlo.** Se paga todos los meses, por cada modelo.[^bedrock-custom-models]',
              en: '**Storing it.** You pay every month, for each model.[^bedrock-custom-models]',
            },
            {
              es: '**Usarlo.** Muchos modelos personalizados necesitan rendimiento aprovisionado (Provisioned Throughput), y algunos funcionan con pago por uso. Consulte la página del modelo.[^bedrock-provisioned-throughput][^deploy-custom-model-on-demand]',
              en: '**Using it.** Many customized models need Provisioned Throughput, and some work on demand. Check the model’s page.[^bedrock-provisioned-throughput][^deploy-custom-model-on-demand]',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'idea',
          title: {
            es: 'Pruebe primero el cambio más barato que pueda resolverlo',
            en: 'First try the cheapest change that could solve it',
          },
          body: {
            es: 'Si falla el estilo, descríbalo en el prompt y agregue un par de ejemplos. Si faltan datos, inclúyalos en la solicitud. Si cada respuesta cuesta demasiado, pruebe un modelo más pequeño. Nada de eso exige entrenar un modelo ni pagar por guardarlo.',
            en: 'If the style is off, describe it in the prompt and add a couple of examples. If facts are missing, put them in the request. If each answer costs too much, try a smaller model. None of that requires training a model or paying to store it.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'En las reglas del chat había párrafos que ya nadie usaba. Graciela los cambia por dos ejemplos del estilo del periódico, y las reglas siguen en 1,500 tokens. El editor compara 50 respuestas de antes y de después, aprueba el cambio y deja de pedir un modelo personalizado. El chat, los resúmenes y la noche de las elecciones quedan así:',
            en: 'The chat’s rules had paragraphs that nobody used anymore. Graciela swaps them for two examples of the newspaper’s style, and the rules stay at 1,500 tokens. The editor compares 50 answers from before and after, approves the change and stops asking for a custom model. The chat, the summaries and election night end up like this:',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Lo que elige Graciela y a qué renuncia',
            en: 'What Graciela chooses and what she gives up',
          },
          columns: [
            { es: 'Trabajo', en: 'Job' },
            { es: 'Cómo lo paga', en: 'How she pays' },
            { es: 'A qué renuncia', en: 'What she gives up' },
          ],
          rows: [
            [
              { es: 'Chat de lectores', en: 'Reader chat' },
              {
                es: 'Por token, en Estándar y con caché',
                en: 'By the token, on Standard and with the cache',
              },
              {
                es: 'A tener capacidad apartada',
                en: 'Having capacity set aside',
              },
            ],
            [
              { es: 'Resúmenes nocturnos', en: 'Nightly summaries' },
              { es: 'Por lotes', en: 'In batch' },
              {
                es: 'A recibirlos en el momento',
                en: 'Getting them right away',
              },
            ],
            [
              { es: 'Noche de las elecciones', en: 'Election night' },
              {
                es: 'Prioridad durante esas horas',
                en: 'Priority for those hours',
              },
              {
                es: 'A un precio más bajo por token, y a tener capacidad apartada',
                en: 'A lower price per token, and having capacity set aside',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Con los precios del laboratorio y la caché en su mejor caso, el chat y los resúmenes pasan de 642 dólares a 351 en un mes normal. El mes de las elecciones, Graciela volverá a comparar con las solicitudes que de verdad lleguen.',
            en: 'At the lab’s prices, and with the cache at its best, the chat and the summaries go from $642 to $351 in a normal month. In election month, Graciela will compare again using the requests that really come in.',
          },
        },
      ],
    },
  ],
  takeaways: [
    {
      es: 'La cuenta sube con los tokens de entrada, los de salida y el número de solicitudes. Cada modelo tiene sus precios.',
      en: 'The bill goes up with input tokens, output tokens and the number of requests. Each model has its own prices.',
    },
    {
      es: 'La caché de prompts abarata el comienzo que se repite. La pregunta nueva y la respuesta cuestan lo mismo.',
      en: 'Prompt caching lowers the cost of the beginning that repeats. The new question and the answer cost the same.',
    },
    {
      es: 'Si nadie está esperando, Flex o los lotes bajan el precio. Si hay una persona frente a la pantalla, use Estándar o Prioridad.',
      en: 'If nobody is waiting, Flex or batch lowers the price. If there is a person in front of the screen, use Standard or Priority.',
    },
    {
      es: 'Reservar capacidad conviene con un tráfico alto y parejo. Se paga aunque nadie la use, y el modelo no responde mejor.',
      en: 'Reserving capacity suits high, steady traffic. You pay for it even if nobody uses it, and the model doesn’t answer any better.',
    },
    {
      es: 'La Región cambia el precio y los modelos disponibles. La ruta geográfica se queda en un área, y la global puede procesar en cualquier parte del mundo donde esté el modelo.',
      en: 'The Region changes the price and the models available. The geographic route stays in one area, and the global one can process anywhere in the world that has the model.',
    },
    {
      es: 'Un modelo personalizado agrega tres costos: entrenarlo, guardarlo cada mes y usarlo.',
      en: 'A custom model adds three costs: training it, storing it every month and using it.',
    },
  ],
  terms: [
    {
      id: 'on-demand',
      term: { es: 'pago por uso', en: 'on-demand' },
      definition: {
        es: 'Forma de pagar en la que usted paga los tokens que usa, sin apartar capacidad.',
        en: 'A way of paying in which you pay for the tokens you use, without setting capacity aside.',
      },
    },
    {
      id: 'prompt-caching',
      term: {
        es: 'almacenamiento en caché de prompts',
        en: 'prompt caching',
      },
      definition: {
        es: 'El modelo reutiliza el comienzo de un prompt que se repite. Leerlo de la caché cuesta menos y la respuesta empieza antes.',
        en: 'The model reuses the start of a prompt that repeats. Reading it from the cache costs less, and the answer starts sooner.',
      },
    },
    {
      id: 'service-tier',
      term: { es: 'nivel de servicio', en: 'service tier' },
      definition: {
        es: 'Opción de Amazon Bedrock que decide qué tan pronto se atiende una solicitud y cuánto cuesta cada token.',
        en: 'An Amazon Bedrock option that decides how soon a request is served and how much each token costs.',
      },
    },
    {
      id: 'provisioned-throughput',
      term: {
        es: 'rendimiento aprovisionado',
        en: 'Provisioned Throughput',
      },
      definition: {
        es: 'Capacidad de un modelo que usted aparta a un precio fijo por hora, la use o no.',
        en: 'Capacity on a model that you set aside at a fixed price per hour, whether you use it or not.',
      },
    },
    {
      id: 'availability',
      term: { es: 'disponibilidad', en: 'availability' },
      definition: {
        es: 'Parte del tiempo en que un servicio funciona cuando alguien lo necesita.',
        en: 'The share of the time that a service works when people need it.',
      },
    },
    {
      id: 'redundancy',
      term: { es: 'redundancia', en: 'redundancy' },
      definition: {
        es: 'Tener otro recurso listo, como un segundo modelo o una segunda Región, para cuando el primero falla.',
        en: 'Having another resource ready, such as a second model or a second Region, for when the first one fails.',
      },
    },
    {
      id: 'region',
      term: { es: 'Región de AWS', en: 'AWS Region' },
      definition: {
        es: 'Zona del mundo donde AWS tiene centros de datos.',
        en: 'An area of the world where AWS has data centers.',
      },
    },
    {
      id: 'cross-region-inference',
      term: {
        es: 'inferencia entre Regiones',
        en: 'cross-Region inference',
      },
      definition: {
        es: 'Repartir las solicitudes entre varias Regiones para tener más capacidad.',
        en: 'Spreading requests over several Regions to have more capacity.',
      },
    },
    {
      id: 'custom-model',
      term: { es: 'modelo personalizado', en: 'custom model' },
      definition: {
        es: 'Versión de un modelo que se entrenó un poco más con datos de quien la va a usar.',
        en: 'A version of a model that was trained a little more on the data of whoever is going to use it.',
      },
    },
  ],
  practice: [
    {
      id: 'practice-knitting-patterns',
      type: 'single',
      objective: 'predict-cost-and-wait',
      prompt: {
        es: 'Hilda tiene una tienda de lanas. Cada clienta describe lo que quiere tejer en unos 1,000 tokens, y el asistente le escribe un patrón de otros 1,000. El modelo cobra 1 dólar por millón de tokens de entrada y 4 por millón de salida (precios inventados). ¿Qué cambio baja más el costo?',
        en: 'Hilda has a yarn store. Each customer describes what she wants to knit in about 1,000 tokens, and the assistant writes her a pattern of another 1,000. The model charges $1 per million input tokens and $4 per million output tokens (invented prices). Which change lowers the cost the most?',
      },
      hint: {
        es: 'Calcule por separado lo que cuestan los 1,000 tokens que entran y los 1,000 que salen.',
        en: 'Work out separately what the 1,000 tokens going in and the 1,000 coming out cost.',
      },
      options: [
        {
          id: 'shorter-patterns',
          text: {
            es: 'Pedir patrones de la mitad del largo',
            en: 'Asking for patterns half as long',
          },
          correct: true,
          why: {
            es: 'Cada solicitud cuesta 0.005 dólares: 0.001 de entrada y 0.004 de salida. Con 500 tokens menos de salida baja a 0.003, y la clienta espera menos.',
            en: 'Each request costs $0.005: $0.001 for input and $0.004 for output. With 500 fewer output tokens it drops to $0.003, and the customer waits less.',
          },
        },
        {
          id: 'shorter-descriptions',
          text: {
            es: 'Pedir descripciones de la mitad del largo',
            en: 'Asking for descriptions half as long',
          },
          correct: false,
          why: {
            es: 'También ahorra, pero menos: quitar 500 tokens de entrada baja la solicitud de 0.005 dólares a 0.0045.',
            en: 'That saves money too, but less: taking away 500 input tokens brings the request from $0.005 to $0.0045.',
          },
        },
        {
          id: 'turn-on-cache',
          text: {
            es: 'Encender la caché para las descripciones',
            en: 'Turning on the cache for the descriptions',
          },
          correct: false,
          why: {
            es: 'La caché abarata un comienzo que se repite, y cada clienta escribe una descripción distinta. Aquí no hay casi nada que reutilizar.',
            en: 'The cache lowers the cost of a beginning that repeats, and each customer writes a different description. There is almost nothing to reuse here.',
          },
        },
        {
          id: 'split-patterns',
          text: {
            es: 'Dividir cada patrón en dos solicitudes',
            en: 'Splitting each pattern into two requests',
          },
          correct: false,
          why: {
            es: 'La salida sumaría los mismos 1,000 tokens, y la descripción se enviaría dos veces. El costo subiría.',
            en: 'The output would add up to the same 1,000 tokens, and the description would be sent twice. The cost would go up.',
          },
        },
      ],
    },
    {
      id: 'practice-herbarium-labels',
      type: 'single',
      objective: 'choose-how-to-pay',
      prompt: {
        es: 'Isidro tiene que traducir las 60,000 etiquetas de un herbario en dos semanas. Su modelo admite trabajos por lotes, y así cada token cuesta la mitad. ¿A qué renuncia si elige los lotes?',
        en: 'Isidro has two weeks to translate the 60,000 labels of a plant collection. His model supports batch jobs, and each token costs half as much that way. What does he give up if he chooses batch?',
      },
      hint: {
        es: 'Piense qué recibe quien paga el precio completo.',
        en: 'Think about what someone who pays full price gets.',
      },
      options: [
        {
          id: 'immediate-answers',
          text: {
            es: 'A recibir cada traducción en el momento',
            en: 'Getting each translation right away',
          },
          correct: true,
          why: {
            es: 'Con dos semanas de plazo, esa espera no le afecta. Le conviene enviarlas pronto, porque AWS no garantiza que un trabajo por lotes termine y quizá tenga que repetir una parte.[^capacity-limits-cost-optimization]',
            en: 'With two weeks to finish, that wait doesn’t affect him. He should send them early, because AWS doesn’t guarantee that a batch job will finish and he may have to repeat part of it.[^capacity-limits-cost-optimization]',
          },
        },
        {
          id: 'model-quality',
          text: {
            es: 'A la calidad que tendría al precio normal',
            en: 'The quality he would get at the normal price',
          },
          correct: false,
          why: {
            es: 'El modelo es el mismo y recibe las mismas instrucciones. Cambian el momento de la respuesta y el precio.',
            en: 'It is the same model with the same instructions. What changes is when it answers and how much it costs.',
          },
        },
        {
          id: 'pay-by-token',
          text: {
            es: 'A pagar según los tokens de cada etiqueta',
            en: 'Paying by the tokens in each label',
          },
          correct: false,
          why: {
            es: 'Por lotes también se paga por token, a un precio más bajo. Una etiqueta larga sigue costando más que una corta.',
            en: 'Batch is billed by the token too, at a lower price. A long label still costs more than a short one.',
          },
        },
        {
          id: 'other-work',
          text: {
            es: 'A usar el modelo para otra cosa esos días',
            en: 'Using the model for anything else those days',
          },
          correct: false,
          why: {
            es: 'Un trabajo por lotes no ocupa el modelo entero. Isidro puede seguir enviando otras solicitudes mientras tanto.',
            en: 'A batch job doesn’t take up the whole model. Isidro can go on sending other requests in the meantime.',
          },
        },
      ],
    },
    {
      id: 'practice-ski-school',
      type: 'single',
      objective: 'choose-how-to-pay',
      prompt: {
        es: 'Jimena dirige una escuela de natación al aire libre que abre cuatro meses al año. Con pago por uso, su asistente cuesta 700 dólares al mes en temporada y casi nada el resto del año. Un consultor le propone reservar capacidad durante seis meses, a 2,000 dólares al mes. ¿Qué recibiría Jimena a cambio?',
        en: 'Jimena runs an outdoor swimming school that opens four months a year. With on-demand pricing, her assistant costs $700 a month in season and almost nothing the rest of the year. A consultant suggests reserving capacity for six months, at $2,000 a month. What would Jimena get in return?',
      },
      hint: {
        es: 'Compare el monto fijo con lo que paga hoy en un mes de mucho trabajo.',
        en: 'Compare the fixed amount with what she pays today in a busy month.',
      },
      options: [
        {
          id: 'capacity-set-aside',
          text: {
            es: 'Capacidad apartada para ella, a un costo mayor que el de hoy',
            en: 'Capacity set aside for her, at a higher cost than today',
          },
          correct: true,
          why: {
            es: 'Eso es lo que compra una reserva. En temporada pagaría 1,300 dólares más al mes, y en los dos meses sin clases pagaría 2,000 al mes por una capacidad que nadie usa.',
            en: 'That is what a reservation buys. In season she would pay $1,300 more a month, and in the two months without lessons she would pay $2,000 a month for capacity nobody uses.',
          },
        },
        {
          id: 'better-answers',
          text: {
            es: 'Respuestas más correctas, porque el modelo trabaja solo para ella',
            en: 'More accurate answers, because the model works only for her',
          },
          correct: false,
          why: {
            es: 'Reservar cambia cuánto trabajo puede enviar, y el modelo sigue siendo el mismo. Para mejorar las respuestas hay que revisar el prompt o probar otro modelo.',
            en: 'Reserving changes how much work she can send, and the model stays the same. To improve the answers, she has to review the prompt or try another model.',
          },
        },
        {
          id: 'cheaper-bill',
          text: {
            es: 'Una cuenta más baja, porque reservar siempre abarata cada token',
            en: 'A lower bill, because reserving always makes each token cheaper',
          },
          correct: false,
          why: {
            es: 'Reservar sale más barato cuando la capacidad se llena. Con su tráfico, el monto fijo es casi el triple de lo que paga hoy.',
            en: 'Reserving costs less when the capacity fills up. With her traffic, the fixed amount is almost three times what she pays today.',
          },
        },
        {
          id: 'seasonal-payment',
          text: {
            es: 'Un pago que baja por sí solo cuando la escuela está cerrada',
            en: 'A payment that drops by itself when the school is closed',
          },
          correct: false,
          why: {
            es: 'Así funciona el pago por uso que ya tiene. El monto de la reserva es igual con la escuela abierta o cerrada.',
            en: 'That is how the on-demand pricing she already has works. The reservation costs the same with the school open or closed.',
          },
        },
      ],
    },
    {
      id: 'practice-worth-caching',
      type: 'multiple',
      objective: 'predict-cost-and-wait',
      prompt: {
        es: 'Kenji revisa cinco trabajos de una aseguradora de viajes. Su modelo admite la caché de prompts, y lo guardado se borra a los cinco minutos sin uso. ¿En qué dos trabajos ayuda más la caché? Elija dos.',
        en: 'Kenji is reviewing five jobs at a travel insurance company. The model supports prompt caching, and what is saved gets deleted after five minutes without use. In which two jobs does the cache help the most? Choose two.',
      },
      hint: {
        es: 'Busque un comienzo largo que vuelva antes de borrarse.',
        en: 'Look for a long beginning that comes back before it is deleted.',
      },
      options: [
        {
          id: 'policy-chat',
          text: {
            es: 'Un chat que pone las mismas 12 páginas de condiciones antes de cada pregunta, varias veces por minuto',
            en: 'A chat that puts the same 12 pages of conditions before each question, several times a minute',
          },
          correct: true,
          why: {
            es: 'El comienzo es largo, idéntico y vuelve enseguida. Casi toda la entrada se puede leer de la caché.',
            en: 'The beginning is long, identical and comes back at once. Almost all the input can be read from the cache.',
          },
        },
        {
          id: 'claims-manual',
          text: {
            es: 'Una revisión de reclamos que empieza siempre con el mismo manual y sigue con un caso tras otro toda la mañana',
            en: 'A claims review that always starts with the same manual and takes one case after another all morning',
          },
          correct: true,
          why: {
            es: 'El manual se repite al principio y los casos llegan seguidos, así que la caché no alcanza a borrarse.',
            en: 'The manual repeats at the beginning and the cases come one after another, so the cache doesn’t get a chance to expire.',
          },
        },
        {
          id: 'letter-translation',
          text: {
            es: 'Una traducción de cartas que lleva una línea de instrucciones y un documento distinto en cada solicitud',
            en: 'A letter translator that gets one line of instructions and a different document in each request',
          },
          correct: false,
          why: {
            es: 'Lo que se repite es una sola línea, y los modelos piden un largo mínimo para guardar el comienzo. El documento cambia cada vez.',
            en: 'What repeats is a single line, and models require a minimum length to save the beginning. The document changes every time.',
          },
        },
        {
          id: 'monthly-report',
          text: {
            es: 'Un informe que envía el manual completo una sola vez, la mañana del primer día de cada mes',
            en: 'A report that sends the whole manual just once, on the morning of the first day of each month',
          },
          correct: false,
          why: {
            es: 'El manual es largo, pero cuando vuelve ha pasado un mes y la caché ya se borró. Quizá pague de más por guardarlo.',
            en: 'The manual is long, but by the time it comes back a month has gone by and the cache is gone. It may even cost extra to save it.',
          },
        },
        {
          id: 'brochure-writer',
          text: {
            es: 'Un redactor de folletos que, con una instrucción de dos líneas, escribe cinco páginas cada vez',
            en: 'A brochure writer that takes a two-line instruction and writes five pages each time',
          },
          correct: false,
          why: {
            es: 'Casi todo el costo está en la salida, y la caché solo abarata la entrada que se repite.',
            en: 'Almost all the cost is in the output, and the cache only makes repeated input cheaper.',
          },
        },
      ],
    },
    {
      id: 'practice-lisbon-foundation',
      type: 'single',
      objective: 'explain-region-choices',
      prompt: {
        es: 'Una fundación de Lisboa usa un modelo en una sola Región. Por las mañanas esa Región se satura y algunas solicitudes fallan. Sus reglas exigen que todo se procese dentro de la Unión Europea, y el modelo se ofrece por las tres rutas. ¿Cuál le conviene?',
        en: 'A foundation in Lisbon uses a model in a single Region. In the mornings that Region gets too busy and some requests fail. The foundation’s rules say that everything must be processed inside the European Union, and the model is offered by all three routes. Which one should it use?',
      },
      hint: {
        es: 'Descarte primero lo que las reglas no permiten.',
        en: 'First rule out what the rules don’t allow.',
      },
      options: [
        {
          id: 'geographic-route',
          text: {
            es: 'La geográfica de la Unión Europea, que reparte entre Regiones de esa área',
            en: 'The geographic one for the European Union, which uses Regions in that area',
          },
          correct: true,
          why: {
            es: 'Le da más capacidad que una sola Región y cumple la regla, porque el procesamiento se queda dentro del área.[^geographic-cross-region-inference]',
            en: 'It gives the foundation more capacity than a single Region and follows the rule, because processing stays inside the area.[^geographic-cross-region-inference]',
          },
        },
        {
          id: 'global-route',
          text: {
            es: 'La global, que reparte entre más Regiones y puede costar menos por token',
            en: 'The global one, which uses more Regions and can cost less per token',
          },
          correct: false,
          why: {
            es: 'Tiene más capacidad, pero una solicitud podría procesarse en otro continente, y las reglas lo prohíben.',
            en: 'It has more capacity, but a request could be processed on another continent, and the rules forbid that.',
          },
        },
        {
          id: 'same-region',
          text: {
            es: 'La misma Región de hoy, que ya cumple las reglas y evita cobros nuevos',
            en: 'The same Region as today, which follows the rules and avoids new charges',
          },
          correct: false,
          why: {
            es: 'Cumple las reglas y deja las fallas como están. Además, repartir entre Regiones no tiene un cobro aparte.[^cross-region-inference]',
            en: 'It follows the rules and leaves the failures as they are. Besides, there is no separate charge for spreading requests over Regions.[^cross-region-inference]',
          },
        },
        {
          id: 'quiet-region',
          text: {
            es: 'Una sola Región en América, que a esa hora de la mañana tiene menos tráfico',
            en: 'A single Region in the Americas, which has less traffic at that time of day',
          },
          correct: false,
          why: {
            es: 'Evitaría la hora pico, pero todo se procesaría fuera de la Unión Europea. Y volvería a depender de una sola Región.',
            en: 'It would avoid the busy hour, but everything would be processed outside the European Union. And it would depend on a single Region again.',
          },
        },
      ],
    },
    {
      id: 'practice-tea-brand',
      type: 'single',
      objective: 'list-custom-model-costs',
      prompt: {
        es: 'Una marca de té decide entrenar un modelo personalizado en Amazon Bedrock para que escriba con su voz. En el presupuesto anotó cuánto cuesta entrenarlo. ¿Qué le falta anotar?',
        en: 'A tea brand decides to train a custom model in Amazon Bedrock so that it writes in the brand’s voice. Its budget includes what the training costs. What else has to go in the budget?',
      },
      hint: {
        es: 'Piense en lo que pasa después del último día de entrenamiento.',
        en: 'Think about what happens after the last day of training.',
      },
      options: [
        {
          id: 'store-and-use',
          text: {
            es: 'Lo que cuesta guardarlo cada mes y usarlo para escribir',
            en: 'What it costs to store it every month and to write with it',
          },
          correct: true,
          why: {
            es: 'El entrenamiento es el primer costo de tres. Guardarlo se paga cada mes, y usarlo se paga por token o con capacidad apartada, según el modelo.',
            en: 'Training is the first of three costs. Storage is billed every month, and use is billed by the token or through capacity set aside, depending on the model.',
          },
        },
        {
          id: 'store-only',
          text: {
            es: 'Solo lo que cuesta guardarlo, porque usarlo ya es gratis',
            en: 'Only what it costs to store it, because using it is now free',
          },
          correct: false,
          why: {
            es: 'El modelo corre en máquinas de AWS cada vez que escribe, y eso se cobra aunque la versión sea de la marca.',
            en: 'The model runs on AWS machines every time it writes, and that is billed even though the version belongs to the brand.',
          },
        },
        {
          id: 'use-only',
          text: {
            es: 'Solo lo que cuesta usarlo, porque guardarlo va incluido',
            en: 'Only what it costs to use it, because storage is included',
          },
          correct: false,
          why: {
            es: 'Amazon Bedrock cobra cada mes por guardar un modelo personalizado, aparte del entrenamiento.[^bedrock-custom-models]',
            en: 'Amazon Bedrock charges every month for storing a custom model, separately from the training.[^bedrock-custom-models]',
          },
        },
        {
          id: 'nothing-else',
          text: {
            es: 'Nada más, porque el entrenamiento se paga una sola vez',
            en: 'Nothing else, because training is paid for just once',
          },
          correct: false,
          why: {
            es: 'Entrenarlo se paga cada vez que se hace, y los otros dos costos empiezan después. Si la voz de la marca cambia, habrá que entrenar de nuevo.',
            en: 'Training is paid for each time it is done, and the other two costs start afterward. If the brand’s voice changes, it will have to train again.',
          },
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'quiz-hiking-app',
      type: 'single',
      objective: 'predict-cost-and-wait',
      prompt: {
        es: 'Una aplicación de senderismo usa un modelo con pago por uso, y cada solicitud le cuesta 0.002 dólares. Este mes hubo 10,000. En verano espera 500,000 al mes, con el mismo modelo y mensajes del mismo largo. ¿Cuánto pagará al mes si no cambia nada más?',
        en: 'A hiking app uses a model with on-demand pricing, and each request costs it $0.002. This month there were 10,000. In summer it expects 500,000 a month, with the same model and messages of the same length. How much will it pay per month if nothing else changes?',
      },
      options: [
        {
          id: 'fifty-times-more',
          text: {
            es: 'Unos 1,000 dólares, porque el pago crece junto con las solicitudes',
            en: 'About $1,000, because the payment grows along with the requests',
          },
          correct: true,
          why: {
            es: '500,000 × 0.002 = 1,000. Este mes pagó 20, y en verano tendrá cincuenta veces más solicitudes. Con ese volumen ya vale la pena calcular si conviene reservar.',
            en: '500,000 × 0.002 = 1,000. This month it paid $20, and in summer it will have fifty times as many requests. At that volume it is worth working out whether reserving pays off.',
          },
        },
        {
          id: 'about-the-same',
          text: {
            es: 'Unos 20 dólares, porque cada solicitud cuesta menos de un centavo',
            en: 'About $20, because each request costs less than a cent',
          },
          correct: false,
          why: {
            es: '20 dólares es lo que pagó por 10,000. Un costo muy pequeño se nota cuando se repite medio millón de veces.',
            en: '$20 is what it paid for 10,000. A very small cost adds up when it repeats half a million times.',
          },
        },
        {
          id: 'automatic-half',
          text: {
            es: 'Unos 500 dólares, porque un volumen así baja a mitad de precio',
            en: 'About $500, because a volume like that drops to half price',
          },
          correct: false,
          why: {
            es: 'La mitad de precio se consigue con Flex o por lotes, en los modelos que los ofrecen, y a cambio de esperar. La aplicación no ha cambiado su forma de pagar.',
            en: 'Half price comes with Flex or batch, on the models that offer them, and in exchange for waiting. The app hasn’t changed the way it pays.',
          },
        },
        {
          id: 'fixed-ceiling',
          text: {
            es: 'Unos 20 dólares, porque el pago por uso tiene un monto fijo al mes',
            en: 'About $20, because on-demand pricing has a fixed monthly amount',
          },
          correct: false,
          why: {
            es: 'El monto fijo es de la capacidad reservada. En el pago por uso, cada solicitud se suma a la cuenta.',
            en: 'The fixed amount belongs to reserved capacity. With on-demand pricing, every request is added to the bill.',
          },
        },
      ],
    },
    {
      id: 'quiz-music-shop',
      type: 'single',
      objective: 'predict-cost-and-wait',
      prompt: {
        es: 'Una tienda de instrumentos musicales probó dos modelos con las mismas 200 preguntas de clientes. El pequeño acertó tanto como el grande, usó casi los mismos tokens y, por cada uno, cobra un tercio de lo que cobra el grande. ¿Qué puede esperar la tienda si cambia al pequeño?',
        en: 'A musical instrument store tried two models on the same 200 customer questions. The small one got as many right as the large one, used almost the same number of tokens and charges a third as much for each one. What can the store expect if it switches to the small one?',
      },
      options: [
        {
          id: 'third-and-faster',
          text: {
            es: 'Pagar cerca de un tercio y, por lo general, esperar menos',
            en: 'To pay about a third and, as a rule, to wait less',
          },
          correct: true,
          why: {
            es: 'Con los mismos tokens, el precio de cada uno decide la cuenta. Un modelo más pequeño suele responder antes, y la tienda puede medirlo en la misma prueba.[^bedrock-latency-guide]',
            en: 'With the same tokens, the price of each one decides the bill. A smaller model usually answers sooner, and the store can measure that in the same test.[^bedrock-latency-guide]',
          },
        },
        {
          id: 'same-bill',
          text: {
            es: 'Pagar lo mismo, porque el número de tokens casi no cambia',
            en: 'To pay the same, because the number of tokens barely changes',
          },
          correct: false,
          why: {
            es: 'La cuenta sale de multiplicar los tokens por su precio. Los tokens son casi iguales y el precio baja a un tercio.',
            en: 'The bill comes from multiplying the tokens by their price. The tokens are almost equal and the price drops to a third.',
          },
        },
        {
          id: 'less-and-slower',
          text: {
            es: 'Pagar cerca de un tercio y, por lo general, esperar más',
            en: 'To pay about a third and, as a rule, to wait longer',
          },
          correct: false,
          why: {
            es: 'Quien paga menos con Flex acepta esperar más. Aquí el precio baja porque el modelo es más pequeño, y esos modelos suelen responder antes.[^bedrock-latency-guide]',
            en: 'Someone who pays less with Flex accepts a longer wait. Here the price drops because the model is smaller, and smaller models usually answer sooner.[^bedrock-latency-guide]',
          },
        },
        {
          id: 'less-and-worse',
          text: {
            es: 'Pagar cerca de un tercio y recibir muchos más errores que hoy',
            en: 'To pay about a third and get many more mistakes than today',
          },
          correct: false,
          why: {
            es: 'Con 200 preguntas reales, los dos acertaron lo mismo. El pequeño podría fallar más en otra tarea, y por eso la prueba se repite si cambia el trabajo.',
            en: 'On 200 real questions, both got the same number right. The small one might do worse on another task, so the test has to be repeated if the job changes.',
          },
        },
      ],
    },
    {
      id: 'quiz-cruise-line',
      type: 'multiple',
      objective: 'predict-cost-and-wait',
      prompt: {
        es: 'El asistente de una línea de cruceros recibe muchas solicitudes por minuto, con un modelo que admite la caché a partir de 1,000 tokens. Cada solicitud lleva la pregunta, de 100 tokens, y después las mismas reglas, de 4,000. La respuesta tiene unos 80. ¿Qué dos cambios bajan más el costo de la entrada? Elija dos.',
        en: 'A cruise line’s assistant gets many requests a minute, on a model that supports caching from 1,000 tokens up. Each request carries the question, of 100 tokens, and then the same rules, of 4,000. The answer has about 80. Which two changes lower the cost of the input the most? Choose two.',
      },
      options: [
        {
          id: 'rules-first',
          text: {
            es: 'Poner las reglas antes de la pregunta y encender la caché',
            en: 'Putting the rules before the question and turning on the cache',
          },
          correct: true,
          why: {
            es: 'La caché reutiliza un comienzo idéntico. Con la pregunta adelante, cada solicitud empieza distinto y no hay nada que reutilizar.',
            en: 'The cache reuses an identical beginning. With the question in front, every request starts differently and there is nothing to reuse.',
          },
        },
        {
          id: 'trim-rules',
          text: {
            es: 'Quitar de las reglas 1,500 tokens que el asistente no usa',
            en: 'Cutting 1,500 tokens of rules that the assistant doesn’t use',
          },
          correct: true,
          why: {
            es: 'Las reglas son casi toda la entrada y viajan en cada solicitud. La empresa ahorra en todas lo que quite de ahí, con caché o sin ella.',
            en: 'The rules are almost all of the input and travel in every request. Whatever the company cuts there, it saves on every one, with the cache or without it.',
          },
        },
        {
          id: 'shorter-answers',
          text: {
            es: 'Pedirle al modelo que conteste con la mitad de palabras',
            en: 'Asking the model to answer in half as many words',
          },
          correct: false,
          why: {
            es: 'Eso baja la salida, que se cobra aparte. La entrada seguiría en 4,100 tokens.',
            en: 'That lowers the output, which is billed separately. The input would stay at 4,100 tokens.',
          },
        },
        {
          id: 'shorter-questions',
          text: {
            es: 'Limitar las preguntas de los pasajeros a una sola línea',
            en: 'Limiting the passengers’ questions to a single line',
          },
          correct: false,
          why: {
            es: 'La pregunta son 100 tokens de 4,100. Aunque quedara en la mitad, la entrada bajaría poco más del 1%.',
            en: 'The question is 100 tokens out of 4,100. Even at half the length, the input would drop by little more than 1%.',
          },
        },
        {
          id: 'use-priority',
          text: {
            es: 'Enviar todas las solicitudes con el nivel Prioridad',
            en: 'Sending all the requests on the Priority tier',
          },
          correct: false,
          why: {
            es: 'Prioridad atiende antes la solicitud y cobra más por cada token. La entrada costaría más con el mismo texto.',
            en: 'Priority serves the request sooner and charges more for each token. The input would cost more for the same text.',
          },
        },
      ],
    },
    {
      id: 'quiz-blood-bank',
      type: 'single',
      objective: 'choose-how-to-pay',
      prompt: {
        es: 'El chat de un banco de sangre responde bien casi todo el día. De 18:00 a 19:00, cuando el servicio está muy ocupado, algunos donantes esperan demasiado. Pagar más por las solicitudes de esa hora agregaría 50 dólares al mes. Reservar capacidad todo el mes agregaría 600. ¿Qué conviene probar primero?',
        en: 'A blood bank’s chat answers well for most of the day. From 18:00 to 19:00, when the service is very busy, some donors wait too long. Paying more for the requests in that hour would add $50 a month. Reserving capacity for the whole month would add $600. What should it try first?',
      },
      options: [
        {
          id: 'priority-one-hour',
          text: {
            es: 'El nivel Prioridad para las solicitudes de esa hora',
            en: 'The Priority tier for the requests in that hour',
          },
          correct: true,
          why: {
            es: 'El nivel se elige en cada solicitud, así que el recargo se paga solo cuando hace falta. Si la espera sigue, el banco puede volver a pensar en reservar.',
            en: 'The tier is chosen for each request, so the extra price is paid only when it is needed. If the wait continues, the bank can think again about reserving.',
          },
        },
        {
          id: 'flex-one-hour',
          text: {
            es: 'El nivel Flex para las solicitudes de esa hora',
            en: 'The Flex tier for the requests in that hour',
          },
          correct: false,
          why: {
            es: 'Flex cuesta menos porque acepta demoras. Los donantes esperarían igual o más.',
            en: 'Flex costs less because it accepts delays. The donors would wait as long as now, or longer.',
          },
        },
        {
          id: 'batch-one-hour',
          text: {
            es: 'Un trabajo por lotes con las preguntas de esa hora',
            en: 'A batch job with the questions from that hour',
          },
          correct: false,
          why: {
            es: 'Por lotes, las respuestas llegan todas juntas cuando termina el trabajo. Para entonces, los donantes ya se habrían ido.',
            en: 'In batch, the answers arrive together when the job finishes. By then the donors would be gone.',
          },
        },
        {
          id: 'reserve-all-month',
          text: {
            es: 'La capacidad reservada para todo el mes',
            en: 'Reserved capacity for every hour of the month',
          },
          correct: false,
          why: {
            es: 'Resolvería esa hora y estaría de más en las otras 23, en las que el chat ya responde bien. Cuesta doce veces lo que el recargo.',
            en: 'It would fix that hour, but the other 23 don’t need it, since the chat already answers well then. It costs twelve times as much as the extra price.',
          },
        },
      ],
    },
    {
      id: 'quiz-phone-company',
      type: 'multiple',
      objective: 'choose-how-to-pay',
      prompt: {
        es: 'Una compañía de teléfonos paga por token su asistente y estudia reservar capacidad. ¿Qué dos datos apoyarían la reserva? Elija dos.',
        en: 'A phone company pays for its assistant by the token and is thinking about reserving capacity. Which two facts would support the reservation? Choose two.',
      },
      options: [
        {
          id: 'steady-traffic',
          text: {
            es: 'Recibe muchas solicitudes, y casi las mismas a cualquier hora.',
            en: 'It gets many requests, and almost the same number at any hour.',
          },
          correct: true,
          why: {
            es: 'Lo reservado se paga a toda hora. Con un tráfico alto y parejo, también se usa a toda hora.',
            en: 'A reservation is paid for at every hour. With high, steady traffic, it is also used at every hour.',
          },
        },
        {
          id: 'costs-more-by-token',
          text: {
            es: 'Por token gasta más que el monto fijo que cubriría todo su tráfico.',
            en: 'By the token it spends more than the fixed amount that would cover all its traffic.',
          },
          correct: true,
          why: {
            es: 'Ya pasó el punto en que las dos formas cuestan lo mismo. Antes de firmar conviene bajar el costo de cada solicitud, porque eso mueve ese punto.',
            en: 'It is already past the point where both ways cost the same. Before signing, it should bring down the cost of each request, because that moves the point.',
          },
        },
        {
          id: 'fewer-mistakes',
          text: {
            es: 'Quiere que el asistente deje de confundir los planes de sus clientes.',
            en: 'It wants the assistant to stop mixing up its customers’ plans.',
          },
          correct: false,
          why: {
            es: 'Con capacidad reservada escribe el mismo modelo. Para ese problema hay que revisar los datos del prompt o probar otro modelo.',
            en: 'With reserved capacity the same model does the writing. For that problem, it should review the facts in the prompt or try another model.',
          },
        },
        {
          id: 'three-day-sale',
          text: {
            es: 'Casi todo su tráfico llega en los tres días de una promoción anual.',
            en: 'Almost all its traffic comes in the three days of a yearly sale.',
          },
          correct: false,
          why: {
            es: 'El resto del año, la capacidad quedaría vacía y pagada. Para un pico tan corto es mejor el pago por uso, quizá con Prioridad.',
            en: 'For the rest of the year the capacity would sit empty and paid for. For such a short peak, on-demand pricing is better, perhaps with Priority.',
          },
        },
        {
          id: 'work-can-wait',
          text: {
            es: 'La mayor parte de su trabajo puede esperar hasta el día siguiente.',
            en: 'Most of its work can wait until the next day.',
          },
          correct: false,
          why: {
            es: 'Ese dato apunta a los lotes o a Flex, que cobran menos a cambio de la espera.',
            en: 'That fact points to batch or Flex, which charge less in exchange for the wait.',
          },
        },
      ],
    },
    {
      id: 'quiz-chess-site',
      type: 'single',
      objective: 'explain-region-choices',
      prompt: {
        es: 'Un sitio de horóscopos usa un modelo en una sola Región, que a veces se satura. Ninguna ley ni contrato limita dónde se procesan sus datos. La ruta global de ese modelo cuesta menos por token que las otras. El sitio busca más capacidad al menor precio. ¿Qué le conviene?',
        en: 'A horoscope site uses a model in a single Region, which sometimes gets too busy. No law or contract limits where its data is processed. That model’s global route costs less per token than the others. The site wants more capacity at the lowest price. What should it choose?',
      },
      options: [
        {
          id: 'global-fits',
          text: {
            es: 'La ruta global, porque reparte entre más Regiones y nada se lo impide',
            en: 'The global route, because it uses more Regions and nothing rules it out',
          },
          correct: true,
          why: {
            es: 'Gana capacidad y paga menos. A cambio, no decide en qué país se procesa cada solicitud, y en este caso eso no incumple nada.',
            en: 'It gains capacity and pays less. In exchange, it doesn’t decide in which country each request is processed, and here that breaks no rule.',
          },
        },
        {
          id: 'geographic-only',
          text: {
            es: 'La ruta geográfica, porque es la única que reparte las solicitudes',
            en: 'The geographic route, because only that one spreads requests',
          },
          correct: false,
          why: {
            es: 'Las dos rutas reparten. La geográfica se queda dentro de un área, y eso importa cuando una regla lo exige.',
            en: 'Both routes spread requests. The geographic one stays inside an area, which matters when a rule requires it.',
          },
        },
        {
          id: 'priority-same-region',
          text: {
            es: 'Su Región de siempre con Prioridad, porque así tendrá más capacidad',
            en: 'Its usual Region with Priority, because that adds capacity',
          },
          correct: false,
          why: {
            es: 'Prioridad adelanta sus solicitudes dentro de la misma Región y cobra más por token. El sitio busca el menor precio.',
            en: 'Priority moves its requests ahead inside the same Region and charges more per token. The site wants the lowest price.',
          },
        },
        {
          id: 'routes-cost-extra',
          text: {
            es: 'Su Región de siempre sin cambios, porque repartir se cobra aparte',
            en: 'Its usual Region with no changes, because spreading costs extra',
          },
          correct: false,
          why: {
            es: 'Repartir entre Regiones no tiene un cobro aparte.[^cross-region-inference] Sin cambios, las horas de saturación seguirían igual.',
            en: 'There is no separate charge for spreading requests over Regions.[^cross-region-inference] With no changes, the busy hours would stay as they are.',
          },
        },
      ],
    },
    {
      id: 'quiz-guitar-lessons',
      type: 'single',
      objective: 'explain-region-choices',
      prompt: {
        es: 'Una aplicación de clases de guitarra quiere pasar su asistente a otra Región de AWS, más cercana a sus alumnos, sin cambiar de modelo. ¿Qué tiene que revisar antes?',
        en: 'A guitar lesson app wants to move its assistant to another AWS Region, closer to its students, without changing models. What does it have to check first?',
      },
      options: [
        {
          id: 'model-and-price',
          text: {
            es: 'Si esa Región ofrece el modelo que usa hoy, y a qué precio lo cobra',
            en: 'Whether that Region offers the model it uses today, and at what price',
          },
          correct: true,
          why: {
            es: 'La cobertura y el precio cambian de una Región a otra. Estar más cerca no sirve si el modelo no se ofrece allí.',
            en: 'Coverage and price change from one Region to another. Being closer is no use if the model isn’t offered there.',
          },
        },
        {
          id: 'tokens-per-region',
          text: {
            es: 'Cuántos tokens usa el modelo en esa Región por cada mensaje',
            en: 'How many tokens the model uses in that Region for each message',
          },
          correct: false,
          why: {
            es: 'El número de tokens depende del texto y del modelo. La Región no lo cambia, aunque sí puede cambiar el precio de cada uno.',
            en: 'The number of tokens depends on the text and the model. The Region doesn’t change it, though it may change the price of each one.',
          },
        },
        {
          id: 'region-language',
          text: {
            es: 'Si los modelos de esa Región hablan el idioma de los alumnos',
            en: 'Whether the models in that Region speak the students’ language',
          },
          correct: false,
          why: {
            es: 'Los idiomas que entiende un modelo vienen de su entrenamiento. Si es el mismo modelo, entiende los mismos en cualquier Región.',
            en: 'The languages a model understands come from its training. If it is the same model, it understands the same ones in any Region.',
          },
        },
        {
          id: 'train-again',
          text: {
            es: 'Cuánto costará entrenar otra vez el modelo en esa Región',
            en: 'How much it will cost to train the model again in that Region',
          },
          correct: false,
          why: {
            es: 'La aplicación usa un modelo ya entrenado. Donde se ofrece, está listo para recibir solicitudes.',
            en: 'The app uses a model that is already trained. Where it is offered, it is ready to take requests.',
          },
        },
      ],
    },
    {
      id: 'quiz-perfume-maker',
      type: 'single',
      objective: 'list-custom-model-costs',
      prompt: {
        es: 'Un fabricante de perfumes entrenó en marzo un modelo personalizado en Amazon Bedrock y lo usa con pago por uso. En abril no le envió ninguna solicitud ni lo borró. ¿Qué paga por el modelo en abril?',
        en: 'In March a perfume maker trained a custom model in Amazon Bedrock, which it uses with on-demand pricing. In April it sent the model no requests and didn’t delete it. What does it pay for the model in April?',
      },
      options: [
        {
          id: 'storage-only',
          text: {
            es: 'Lo que cuesta guardarlo ese mes',
            en: 'What it costs to store it that month',
          },
          correct: true,
          why: {
            es: 'Guardar un modelo personalizado se cobra por mes, se use o no.[^bedrock-custom-models] Con capacidad reservada habría pagado también ese monto fijo.',
            en: 'Storing a custom model is billed by the month, whether it is used or not.[^bedrock-custom-models] With reserved capacity it would have paid that fixed amount as well.',
          },
        },
        {
          id: 'training-again',
          text: {
            es: 'Una cuota mensual del entrenamiento',
            en: 'A monthly share of the training',
          },
          correct: false,
          why: {
            es: 'El entrenamiento se paga cuando se hace. En abril no hubo ninguno.',
            en: 'Training is paid for when it is done. There was none in April.',
          },
        },
        {
          id: 'average-tokens',
          text: {
            es: 'Los tokens que usó el mes anterior',
            en: 'The tokens it used the month before',
          },
          correct: false,
          why: {
            es: 'Con pago por uso se cobran los tokens de cada solicitud enviada. Si no hay solicitudes, no hay tokens que cobrar.',
            en: 'With on-demand pricing you are billed for the tokens in each request you send. With no requests, there are no tokens to bill.',
          },
        },
        {
          id: 'nothing-at-all',
          text: {
            es: 'Nada, porque no le envió solicitudes',
            en: 'Nothing, because it sent no requests',
          },
          correct: false,
          why: {
            es: 'Eso pasa con los modelos que Amazon Bedrock ya ofrece, con pago por uso. Esta versión es del fabricante, y AWS la guarda para él todo el mes.',
            en: 'That is how it works for the models Amazon Bedrock already offers, with on-demand pricing. This version belongs to the perfume maker, and AWS stores it all month.',
          },
        },
      ],
    },
  ],
  flashcards: [
    {
      id: 'card-four-things',
      front: {
        es: '¿Qué cuatro cosas mueven la cuenta cuando paga por token?',
        en: 'Which four things move the bill when you pay by the token?',
      },
      back: {
        es: 'El largo de lo que envía, el largo de la respuesta, el número de solicitudes y el modelo.',
        en: 'The length of what you send, the length of the answer, the number of requests and the model.',
      },
    },
    {
      id: 'card-cache',
      front: {
        es: '¿Qué abarata la caché de prompts y qué deja igual?',
        en: 'What does prompt caching make cheaper, and what does it leave the same?',
      },
      back: {
        es: 'Abarata el comienzo que se repite. El texto nuevo y la respuesta cuestan lo mismo.',
        en: 'It lowers the cost of the beginning that repeats. New text and the answer cost the same.',
      },
    },
    {
      id: 'card-batch',
      front: {
        es: '¿Qué gana y a qué renuncia con un trabajo por lotes?',
        en: 'What do you gain and give up with a batch job?',
      },
      back: {
        es: 'Cada token cuesta menos. Las respuestas llegan juntas y más tarde, así que no sirve para un chat.',
        en: 'Each token costs less. The answers come together and later, so it is no use for a chat.',
      },
    },
    {
      id: 'card-tiers',
      front: {
        es: '¿Para qué trabajo es Prioridad y para cuál es Flex?',
        en: 'Which work is Priority for, and which is Flex for?',
      },
      back: {
        es: 'Prioridad, para quien espera en un momento de mucho tráfico: cuesta más. Flex, para lo que acepta demoras: cuesta menos.',
        en: 'Priority is for someone waiting when traffic is heavy, and it costs more. Flex is for work that accepts delays, and it costs less.',
      },
    },
    {
      id: 'card-reserved',
      front: {
        es: '¿Qué compra quien reserva capacidad?',
        en: 'What does someone who reserves capacity buy?',
      },
      back: {
        es: 'Capacidad apartada, por un monto fijo que paga aunque no la use. Las respuestas no mejoran.',
        en: 'Capacity set aside, for a fixed amount that is paid even if nobody uses it. The answers don’t get any better.',
      },
    },
    {
      id: 'card-when-to-reserve',
      front: {
        es: '¿Con qué tráfico conviene reservar y con cuál pagar por uso?',
        en: 'Which traffic suits reserving, and which suits on-demand pricing?',
      },
      back: {
        es: 'Reservar conviene con un tráfico alto y parejo. El pago por uso, con uno bajo, nuevo o con altibajos.',
        en: 'Reserving suits high, steady traffic. On-demand pricing suits traffic that is low, new or uneven.',
      },
    },
    {
      id: 'card-routes',
      front: {
        es: '¿En qué se diferencian la ruta geográfica y la global?',
        en: 'How do the geographic and global routes differ?',
      },
      back: {
        es: 'La geográfica procesa dentro de un área, como la Unión Europea. La global puede procesar en Regiones de todo el mundo.',
        en: 'The geographic one processes inside an area, such as the European Union. The global one can process in Regions all over the world.',
      },
    },
    {
      id: 'card-availability',
      front: {
        es: '¿Qué son la disponibilidad y la redundancia?',
        en: 'What are availability and redundancy?',
      },
      back: {
        es: 'La disponibilidad es la parte del tiempo en que un servicio funciona. La redundancia es tener un respaldo listo, y ayuda a subirla.',
        en: 'Availability is the share of the time that a service works. Redundancy is having a backup ready, and it helps raise it.',
      },
    },
    {
      id: 'card-custom-model',
      front: {
        es: '¿Qué tres costos agrega un modelo personalizado?',
        en: 'Which three costs does a custom model add?',
      },
      back: {
        es: 'Entrenarlo, guardarlo cada mes y usarlo.',
        en: 'Training it, storing it every month and using it.',
      },
    },
  ],
}
