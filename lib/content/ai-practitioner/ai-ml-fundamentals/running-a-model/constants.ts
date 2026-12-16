import type { Lesson } from '@/lib/content/schema'

export const RUNNING_A_MODEL: Lesson = {
  id: 'running-a-model',
  title: {
    es: 'No todas las respuestas tienen que ser inmediatas',
    en: 'Not every answer has to be immediate',
  },
  summary: {
    es: 'Martín paga el día entero de una máquina que trabaja 20 minutos. Ayúdele a elegir cuándo y cómo responde un modelo, de dónde sacarlo y quién cuida las máquinas.',
    en: 'Martín pays to keep a machine on all day, and it works for 20 minutes. Help him choose when and how a model answers, where to get it and who looks after the machines.',
  },
  minutes: 30,
  reviewed: '2026-12-15',
  objectives: [
    {
      id: 'choose-inference',
      text: {
        es: 'Elegir entre inferencia en tiempo real, por lotes, asincrónica y sin servidor.',
        en: 'Choose between real-time, batch, asynchronous and serverless inference.',
      },
      tasks: ['1.1'],
      sections: ['four-ways-to-answer', 'clues-in-the-job'],
    },
    {
      id: 'choose-source',
      text: {
        es: 'Comparar de dónde puede venir un modelo fundacional: uno ya entrenado, uno adaptado o uno propio.',
        en: 'Compare where a foundation model can come from: one already trained, one adapted or one of your own.',
      },
      tasks: ['1.3'],
      sections: ['where-it-comes-from'],
    },
    {
      id: 'choose-production',
      text: {
        es: 'Elegir entre un servicio de API administrado y una API alojada por usted.',
        en: 'Choose between a managed API service and a self-hosted API.',
      },
      tasks: ['1.3'],
      sections: ['who-looks-after-it'],
    },
  ],
  sections: [
    {
      id: 'four-ways-to-answer',
      title: {
        es: 'El mismo modelo puede responder de cuatro formas',
        en: 'The same model can answer in four ways',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Martín ya tiene 40 heladerías en Montevideo. Cada noche, un modelo calcula cuánto helado mandar a cada una, y el reparto sale bien. Lo que no le gusta es la cuenta: la computadora donde corre el modelo trabaja 20 minutos por noche, y él la paga encendida las 24 horas.',
            en: 'Martín now has 40 ice cream shops in Montevideo. Every night a model estimates how much ice cream to send to each one, and the deliveries go well. What bothers him is the bill. The computer that runs the model works 20 minutes a night, and he pays to keep it on for all 24 hours.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El modelo puede quedarse como está. Martín tiene que decidir cuándo se enciende la máquina y cuánto puede esperar quien pregunta. Usar un modelo ya entrenado con un caso nuevo se llama inferencia (inference), y cada caso que usted le envía es una solicitud (request). La guía del examen nombra cuatro tipos de inferencia:[^aif-c01-domain-1]',
            en: 'The model can stay as it is. Martín has to decide when the machine is on and how long the person asking can wait. Using a trained model on a new case is called inference (inferencia), and each case you send is a request (solicitud). The exam guide names four types of inference:[^aif-c01-domain-1]',
          },
        },
        {
          kind: 'list',
          ordered: false,
          items: [
            {
              es: '[[real-time-inference|En tiempo real]] (real-time): una máquina lista todo el tiempo contesta en el momento.[^sagemaker-real-time-inference]',
              en: '[[real-time-inference|Real-time]] (en tiempo real): a machine that is always ready answers right away.[^sagemaker-real-time-inference]',
            },
            {
              es: '[[batch-inference|Por lotes]] (batch): usted junta muchos casos y el modelo los procesa todos de una vez.[^sagemaker-batch-transform]',
              en: '[[batch-inference|Batch]] (por lotes): you gather many cases and the model processes them all at once.[^sagemaker-batch-transform]',
            },
            {
              es: '[[asynchronous-inference|Asincrónica]] (asynchronous): cada solicitud entra en una cola y usted recoge el resultado después.[^sagemaker-async-inference]',
              en: '[[asynchronous-inference|Asynchronous]] (asincrónica): each request joins a queue and you collect the result later.[^sagemaker-async-inference]',
            },
            {
              es: '[[serverless-inference|Sin servidor]] (serverless): la máquina se enciende cuando llegan solicitudes, y usted no la administra.[^sagemaker-serverless-inference]',
              en: '[[serverless-inference|Serverless]] (sin servidor): the machine comes on when requests arrive, and you don’t manage it.[^sagemaker-serverless-inference]',
            },
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Además del pedido de la noche, la empresa tiene otros tres trabajos, cada uno con su modelo ya entrenado. La app sugiere un sabor a quien está en la caja. La página web calcula cuánto helado hace falta para una fiesta. Y cinco tiendas mandan un video de la fila para saber cuánta gente esperó.',
            en: 'Besides the nightly order, the company has three other jobs, each with its own trained model. The app suggests a flavor to the person at the register. The website estimates how much ice cream a party needs. And five shops send a video of the line to find out how many people waited.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'En el laboratorio, pase al segundo trabajo, el pedido de la noche, y pruebe las cuatro formas. Compare la espera más larga y el costo del día en minutos de máquina, donde 1 es lo que cuesta tener la máquina encendida un minuto. Después busque la mejor forma para los otros tres trabajos: la más barata de las que llegan a tiempo. Trate de adivinarla antes de probar.',
            en: 'In the lab, go to the second job, the nightly order, and try all four ways. Compare the longest wait and the cost of the day in machine minutes, where 1 is what it costs to keep the machine on for a minute. Then find the best way for the other three jobs, meaning the cheapest one that answers in time. Try to guess each one before you test it.',
          },
        },
        {
          kind: 'lab',
          lab: {
            id: 'inference-modes',
            limits: {
              'real-time': { megabytes: 25, seconds: 60 },
              serverless: { megabytes: 4, seconds: 60 },
              asynchronous: { megabytes: 1024, seconds: 3600 },
            },
            jobs: [
              {
                id: 'app',
                label: { es: 'La app de las tiendas', en: 'The shops’ app' },
                text: {
                  es: 'Pregunta cada minuto, de 9:00 a 21:00, y espera 1 segundo como máximo',
                  en: 'It asks every minute, from 9:00 to 21:00, and waits 1 second at most',
                },
                // One request a minute, from 9:00 to 20:59.
                arrivals: Array.from(
                  { length: 720 },
                  (_, index) => 540 + index,
                ),
                seconds: 0.4,
                megabytes: 0.01,
                patience: 1,
                why: {
                  es: 'Hay preguntas todo el día y nadie puede esperar, así que conviene tener la máquina lista.',
                  en: 'Questions come all day and nobody can wait, so it pays to have the machine ready.',
                },
              },
              {
                id: 'order',
                label: { es: 'El pedido de la noche', en: 'The nightly order' },
                text: {
                  es: 'A las 22:00 están listos los datos de 40 tiendas; el resultado se usa a las 6:00',
                  en: 'At 22:00 the data of 40 shops is ready; the result is used at 6:00',
                },
                // The 40 shops at once, at 22:00.
                arrivals: Array.from({ length: 40 }, () => 1320),
                seconds: 30,
                megabytes: 0.1,
                patience: 28800,
                why: {
                  es: 'Todos los datos están listos y nadie espera. La máquina trabaja de corrido y se apaga.',
                  en: 'All the data is ready and nobody is waiting. The machine works straight through and turns off.',
                },
              },
              {
                id: 'party',
                label: {
                  es: 'Cálculo para una fiesta',
                  en: 'Estimate for a party',
                },
                text: {
                  es: 'Tres clientes al día, a cualquier hora; cada uno espera hasta 10 segundos',
                  en: 'Three customers a day, at any time; each one waits up to 10 seconds',
                },
                arrivals: [640, 905, 1170],
                seconds: 2,
                megabytes: 0.01,
                patience: 10,
                why: {
                  es: 'Las preguntas son pocas y sin horario. Una espera corta al arrancar cuesta menos que una máquina encendida todo el día.',
                  en: 'The questions are few and come at any time. A short wait to start costs less than a machine on all day.',
                },
              },
              {
                id: 'video',
                label: { es: 'Video de la fila', en: 'Video of the line' },
                text: {
                  es: 'Cinco tiendas mandan un video de 800 MB por la noche; cada uno puede esperar 1 hora',
                  en: 'Five shops send an 800 MB video in the evening; each one can wait 1 hour',
                },
                arrivals: [1200, 1240, 1280, 1320, 1360],
                seconds: 1200,
                megabytes: 800,
                patience: 3600,
                why: {
                  es: 'El archivo es grande y tarda. Va a una cola, y la máquina se apaga cuando la cola lleva un rato vacía.',
                  en: 'The file is large and takes a while. It goes into a queue, and the machine turns off once the queue has been empty for a while.',
                },
              },
            ],
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Las cuatro formas tienen listo el pedido antes de las 6:00. Por lotes cuesta 25 minutos de máquina, 5 para arrancar y 20 de trabajo, y en tiempo real, 1,440, el día entero. La asincrónica cuesta 40, porque en el laboratorio la máquina espera otros 15 minutos con la cola vacía antes de apagarse. Sin servidor usa unos 20 minutos de máquina y cuesta 60, porque ahí cada minuto vale el triple (un precio inventado).',
            en: 'All four ways have the order ready before 6:00. Batch costs 25 machine minutes, 5 to start up and 20 of work, and real time costs 1,440, the whole day. Asynchronous costs 40, because in the lab the machine waits another 15 minutes with an empty queue before it turns off. Serverless uses about 20 minutes of machine time and costs 60, because each of its minutes costs triple (an invented price).',
          },
        },
        {
          kind: 'list',
          ordered: false,
          items: [
            {
              es: '**La app** necesita tiempo real, porque hay alguien esperando. Sin servidor saldría más barata, pero el primer cliente tardaría 5.4 segundos en ver su respuesta y la app espera 1 como máximo. En tiempo real, cada respuesta tarda 0.4.',
              en: '**The app** needs real time, because someone is waiting. Serverless would be cheaper, but the first customer would wait 5.4 seconds for an answer and the app waits 1 at most. In real time, every answer takes 0.4.',
            },
            {
              es: '**Las preguntas sobre fiestas** van sin servidor. Son tres al día y cada cliente espera 7 segundos. Aunque cada minuto vale el triple, el día cuesta más o menos 1 minuto de máquina.',
              en: '**The party questions** go to serverless. There are three a day, and each customer waits 7 seconds. Even though each minute costs triple, the day costs about 1 machine minute.',
            },
            {
              es: '**Los videos** van a la cola de la forma asincrónica, y el que más tarda está listo en 25 minutos. Pesan 800 MB y no entran ni en tiempo real ni sin servidor. Por lotes habría que juntar los cinco, y el primero esperaría más de cuatro horas.',
              en: '**The videos** join the asynchronous queue, and the slowest one is ready in 25 minutes. At 800 MB, they don’t fit in real time or serverless. In batch, all five would have to be gathered first, and the earliest one would wait more than four hours.',
            },
          ],
        },
      ],
    },
    {
      id: 'clues-in-the-job',
      title: {
        es: 'El trabajo dice cuánto puede esperar',
        en: 'The job tells you how long it can wait',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Para elegir, Martín mira tres cosas: cuándo llegan las solicitudes, cuánto pesan o tardan y quién espera la respuesta. Amazon SageMaker AI es el servicio de AWS para crear modelos y ponerlos en uso,[^what-is-sagemaker-ai] y tiene una opción para cada forma.[^sagemaker-inference-options]',
            en: 'To choose, Martín looks at three things: when the requests arrive, how big or slow they are and who is waiting for the answer. Amazon SageMaker AI is the AWS service for building models and putting them to use,[^what-is-sagemaker-ai] and it has an option for each type.[^sagemaker-inference-options]',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Las pistas que apuntan a cada forma',
            en: 'The clues that point to each type',
          },
          columns: [
            { es: 'Forma', en: 'Type' },
            { es: 'Conviene cuando', en: 'Fits when' },
            { es: 'A cambio de', en: 'In exchange' },
          ],
          rows: [
            [
              { es: 'En tiempo real', en: 'Real-time' },
              {
                es: 'Alguien espera y hay solicitudes casi todo el tiempo',
                en: 'Someone is waiting and requests come almost all the time',
              },
              {
                es: 'Lo normal es pagar la máquina encendida, aunque nadie pregunte[^sagemaker-inference-cost]',
                en: 'You normally pay for the machine to stay on, even if nobody asks[^sagemaker-inference-cost]',
              },
            ],
            [
              { es: 'Por lotes', en: 'Batch' },
              {
                es: 'Todos los casos están listos y nadie espera uno en particular',
                en: 'All the cases are ready and nobody is waiting for a particular one',
              },
              {
                es: 'Ningún caso recibe su respuesta en el momento',
                en: 'No case gets its answer right away',
              },
            ],
            [
              { es: 'Asincrónica', en: 'Asynchronous' },
              {
                es: 'Cada solicitud es grande o tarda minutos, y puede esperar',
                en: 'Each request is large or takes minutes, and can wait',
              },
              {
                es: 'Hay que volver por el resultado',
                en: 'You have to come back for the result',
              },
            ],
            [
              { es: 'Sin servidor', en: 'Serverless' },
              {
                es: 'Las solicitudes son pocas o llegan sin horario',
                en: 'Requests are few or come at unknown times',
              },
              {
                es: 'La primera después de un rato sin uso puede tardar más',
                en: 'The first one after a quiet period can take longer',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'La app de Martín manda sus datos a un [[endpoint|punto de conexión]] (endpoint), la dirección a la que un programa envía los datos para recibir la respuesta del modelo. El tiempo que pasa entre la solicitud y la respuesta es la [[latency|latencia]] (latency). La app necesita una latencia baja, y por eso su punto de conexión está siempre listo. Por lotes no hace falta tener uno abierto.[^sagemaker-batch-transform]',
            en: 'Martín’s app sends its data to an [[endpoint|endpoint]] (punto de conexión), the address a program sends data to in order to get the model’s answer. The time between the request and the answer is the [[latency|latency]] (latencia). The app needs low latency, so its endpoint is always ready. Batch doesn’t need an open endpoint.[^sagemaker-batch-transform]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El nombre «sin servidor» confunde, porque servidores hay. AWS los enciende, los apaga y los mantiene. Después de un rato sin solicitudes, la capacidad baja a cero y usted deja de pagar. La siguiente solicitud espera mientras todo arranca de nuevo. Esa demora se llama arranque en frío (cold start).[^sagemaker-serverless-inference]',
            en: 'The name “serverless” is confusing, because there are servers. AWS turns them on, turns them off and maintains them. After a while with no requests, capacity drops to zero and you stop paying. The next request waits while everything starts up again. That delay is called a cold start (arranque en frío).[^sagemaker-serverless-inference]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'También hay límites de tamaño y de tiempo. En SageMaker AI, una solicitud en tiempo real puede pesar hasta 25 MB y una sin servidor, hasta 4 MB. Las dos tienen 60 segundos para una respuesta normal. La asincrónica acepta 1 GB y hasta una hora. Son los límites que daba la página de AWS el 15 de diciembre de 2026, y el laboratorio usa esos mismos.[^sagemaker-inference-options]',
            en: 'There are limits on size and time too. In SageMaker AI, a real-time request can be up to 25 MB and a serverless one up to 4 MB. Both have 60 seconds for a regular response. Asynchronous accepts 1 GB and up to an hour. Those are the limits the AWS page gave on December 15, 2026, and the lab uses the same ones.[^sagemaker-inference-options]',
          },
        },
        {
          kind: 'callout',
          tone: 'careful',
          title: {
            es: '«Por lotes» y «asincrónica» se confunden',
            en: 'Batch and asynchronous get mixed up',
          },
          body: {
            es: 'En las dos, el resultado llega después. Por lotes, usted ya tiene todos los casos y el modelo los procesa juntos, como el pedido con los datos de 40 tiendas. En la asincrónica, cada solicitud llega por su cuenta y hace fila, como los videos.',
            en: 'In both, the result comes later. In batch, you already have all the cases and the model processes them together, like the order with the data of 40 shops. In asynchronous inference, each request arrives on its own and waits in line, like the videos.',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-hospital-scans',
            type: 'single',
            objective: 'choose-inference',
            prompt: {
              es: 'Un hospital manda a un modelo las imágenes de cada estudio. Cada archivo pesa 600 MB, llega por separado a lo largo del día y puede esperar 20 minutos. ¿Qué forma de inferencia conviene?',
              en: 'A hospital sends a model the images from each scan. Each file is 600 MB, arrives on its own during the day and can wait 20 minutes. Which kind of inference fits?',
            },
            options: [
              {
                id: 'asynchronous',
                text: {
                  es: 'Asincrónica: cada archivo hace fila y el resultado se recoge después.',
                  en: 'Asynchronous: each file waits in line and the result is collected later.',
                },
                correct: true,
                why: {
                  es: 'El archivo es grande y la espera es aceptable. La cola recibe cada estudio cuando llega, sin depender de los demás.',
                  en: 'The file is large and the wait is acceptable. The queue takes each scan as it arrives, without depending on the others.',
                },
              },
              {
                id: 'batch',
                text: {
                  es: 'Por lotes: los estudios se juntan durante el día y se procesan por la noche.',
                  en: 'Batch: the scans are gathered during the day and processed at night.',
                },
                correct: false,
                why: {
                  es: 'Un estudio de las 9:00 esperaría hasta la noche, y el plazo es de 20 minutos. Los lotes sirven cuando los casos ya están reunidos.',
                  en: 'A scan from 9:00 would wait until night, and it can wait 20 minutes at most. Batch works when the cases are already together.',
                },
              },
              {
                id: 'real-time',
                text: {
                  es: 'En tiempo real: una máquina siempre lista contesta en el momento.',
                  en: 'Real-time: a machine that is always ready answers right away.',
                },
                correct: false,
                why: {
                  es: 'Nadie necesita la respuesta en el momento, y esta forma es para solicitudes pequeñas y cortas. En SageMaker AI, su límite de tamaño está muy por debajo de 600 MB.[^sagemaker-inference-options]',
                  en: 'Nobody needs the answer right away, and this type is for small, short requests. In SageMaker AI, its size limit is far below 600 MB.[^sagemaker-inference-options]',
                },
              },
              {
                id: 'serverless',
                text: {
                  es: 'Sin servidor: la máquina se enciende cada vez que llega un archivo.',
                  en: 'Serverless: the machine comes on each time a file arrives.',
                },
                correct: false,
                why: {
                  es: 'Encenderse solo cuando hace falta ahorra dinero, pero en SageMaker AI esta forma acepta solicitudes aún más pequeñas que la de tiempo real.[^sagemaker-inference-options]',
                  en: 'Turning on only when needed saves money, but in SageMaker AI this type accepts even smaller requests than real-time does.[^sagemaker-inference-options]',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'where-it-comes-from',
      title: {
        es: 'Hay tres maneras de conseguir un modelo fundacional',
        en: 'There are three ways to get a foundation model',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Los cuatro modelos de Martín aprendieron de los datos de sus heladerías, y cada uno hace una sola tarea. Ahora él quiere ayuda con los mensajes de los clientes, y cada persona pregunta algo distinto: si abren el domingo, qué sabores quedan, qué hacer con un pote que llegó derretido.',
            en: 'Martín’s four models learned from his shops’ data, and each one does a single task. Now he wants help with customers’ messages, where every person asks something different: whether a shop opens on Sunday, which flavors are left, what to do about a tub that arrived melted.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Para eso sirve un modelo fundacional (foundation model, FM), que se entrenó con una enorme cantidad de datos variados y puede hacer muchas tareas.[^what-are-foundation-models] Martín puede tomar uno ya entrenado, adaptarlo con sus datos o entrenar uno propio.',
            en: 'That calls for a foundation model (modelo fundacional, FM), which is trained on an enormous amount of varied data and can do many tasks.[^what-are-foundation-models] Martín can take one already trained, adapt it with his data or train one of his own.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'De dónde puede venir el modelo',
            en: 'Where the model can come from',
          },
          columns: [
            { es: 'Origen', en: 'Source' },
            { es: 'Qué pone usted', en: 'What you bring' },
            { es: 'Conviene cuando', en: 'Fits when' },
          ],
          rows: [
            [
              { es: 'Ya entrenado', en: 'Already trained' },
              {
                es: 'Las instrucciones y los datos de cada solicitud',
                en: 'The instructions and data for each request',
              },
              {
                es: 'El modelo ya sabe hacer la tarea',
                en: 'The model can already do the task',
              },
            ],
            [
              { es: 'Adaptado', en: 'Adapted' },
              {
                es: 'Ejemplos propios, para entrenarlo un poco más',
                en: 'Examples of your own, to train it a little more',
              },
              {
                es: 'Ni con buenas instrucciones responde como usted necesita',
                en: 'Even with good instructions it doesn’t answer the way you need',
              },
            ],
            [
              { es: 'Propio, desde cero', en: 'Your own, from scratch' },
              {
                es: 'Una enorme cantidad de datos, máquinas y meses de trabajo',
                en: 'An enormous amount of data, machines and months of work',
              },
              {
                es: 'Ningún modelo existente sirve y hay dinero para crear uno',
                en: 'No existing model will do and there is money to build one',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'La diferencia de precio es enorme. Según AWS, crear un modelo fundacional desde cero cuesta millones de dólares, y el entrenamiento puede durar meses. Partir de uno ya entrenado es más rápido y más barato.[^what-are-foundation-models] Adaptarlo agrega el gasto de un entrenamiento adicional.[^bedrock-custom-models]',
            en: 'The difference in price is huge. According to AWS, building a foundation model from scratch costs millions of dollars, and training can take months. Starting from one already trained is faster and cheaper.[^what-are-foundation-models] Adapting it adds the cost of extra training.[^bedrock-custom-models]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Un modelo que otra organización ya entrenó se llama también [[pre-trained-model|modelo previamente entrenado]] (pre-trained model). Puede ser de código abierto (open source) o propietario (proprietary). Si es de código abierto, usted puede descargarlo. Si es propietario, la empresa que lo creó da acceso a él sin entregarlo.',
            en: 'A model that another organization has already trained is also called a [[pre-trained-model|pre-trained model]] (modelo previamente entrenado). It can be open source (de código abierto) or proprietary (propietario). If it is open source, you can download it. If it is proprietary, the company that made it gives access to it without handing it over.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Cada modelo tiene una [[license|licencia]] (license), el texto que dice qué puede hacer usted con el modelo: usarlo, modificarlo o vender productos hechos con él. Descargar un modelo gratis no da permiso para todo. Leer la licencia le toca a quien lo usa.[^jumpstart-model-sources]',
            en: 'Every model has a [[license|license]] (licencia), the text that says what you may do with the model: use it, change it or sell products made with it. Downloading a model for free doesn’t give you permission for everything. Reading the license is up to whoever uses it.[^jumpstart-model-sources]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Martín elige uno ya entrenado. Ese modelo sabe leer una pregunta y contestarla con amabilidad. No conoce los horarios ni los sabores de esta semana, pero la página puede enviárselos junto con cada mensaje. Adaptarlo tendría sentido si, aun con esos datos, las respuestas no sirvieran.',
            en: 'Martín picks one already trained. That model can read a question and answer it politely. It doesn’t know the opening hours or this week’s flavors, but the website can send them along with each message. Adapting it would make sense if, even with that information, the answers were no good.',
          },
        },
      ],
    },
    {
      id: 'who-looks-after-it',
      title: {
        es: 'Alguien tiene que cuidar las máquinas',
        en: 'Someone has to look after the machines',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Falta decidir dónde va a correr el modelo. La página le enviará cada mensaje por medio de una API, la forma en que un programa le pide algo a otro y recibe la respuesta. Del otro lado puede haber un proveedor o el propio equipo de Martín.',
            en: 'Next he has to decide where the model will run. The website will send it each message through an API, the way one program asks another for something and gets the answer. On the other side there can be a provider or Martín’s own team.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'En un [[managed-api-service|servicio de API administrado]] (managed API service), el proveedor tiene el modelo funcionando y cuida las máquinas. Amazon Bedrock trabaja así, con modelos de varias empresas.[^what-is-bedrock] A usted le toca decidir qué datos le envía y revisar lo que responde.',
            en: 'In a [[managed-api-service|managed API service]] (servicio de API administrado), the provider has the model running and looks after the machines. Amazon Bedrock works this way, with models from several companies.[^what-is-bedrock] It is still up to you to decide what data to send it and to check what it answers.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Con una [[self-hosted-api|API alojada por usted]] (self-hosted API), su equipo pone el modelo en marcha y abre su propio punto de conexión. Puede hacerlo en SageMaker AI, donde AWS también cuida las máquinas, pero el modelo lo pone su equipo,[^what-is-sagemaker-ai] o en Amazon EC2, servidores que usted alquila y mantiene.[^what-is-ec2] También puede guardar el modelo en un contenedor (container), un paquete con el programa y todo lo que necesita para funcionar. Amazon ECS pone en marcha y administra programas empaquetados así,[^what-is-ecs] y Amazon EKS hace lo mismo con un sistema llamado Kubernetes.[^what-is-eks]',
            en: 'With a [[self-hosted-api|self-hosted API]] (API alojada por usted), your team sets the model up and opens its own endpoint. It can do that in SageMaker AI, where AWS also looks after the machines but your team brings the model,[^what-is-sagemaker-ai] or on Amazon EC2, servers you rent and look after.[^what-is-ec2] It can also put the model in a container (contenedor), a package with the program and everything it needs to run. Amazon ECS starts and manages programs packed this way,[^what-is-ecs] and Amazon EKS does the same with a system called Kubernetes.[^what-is-eks]',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Tres lugares para un modelo, de menos a más trabajo',
            en: 'Three places for a model, from less work to more',
          },
          columns: [
            { es: 'Dónde corre', en: 'Where it runs' },
            {
              es: 'Quién cuida las máquinas',
              en: 'Who looks after the machines',
            },
            {
              es: 'Qué hace su equipo',
              en: 'What your team does',
            },
          ],
          rows: [
            [
              { es: 'Amazon Bedrock', en: 'Amazon Bedrock' },
              { es: 'AWS', en: 'AWS' },
              {
                es: 'Elige uno de los modelos que hay y paga lo que usa[^bedrock-or-sagemaker]',
                en: 'Picks one of the available models and pays for what it uses[^bedrock-or-sagemaker]',
              },
            ],
            [
              {
                es: 'Punto de conexión en tiempo real de SageMaker AI',
                en: 'Real-time endpoint in SageMaker AI',
              },
              { es: 'AWS', en: 'AWS' },
              {
                es: 'Elige el modelo y el tipo de máquina,[^sagemaker-inference-options] y paga la máquina[^sagemaker-inference-cost]',
                en: 'Picks the model and the type of machine,[^sagemaker-inference-options] and pays for the machine[^sagemaker-inference-cost]',
              },
            ],
            [
              {
                es: 'Servidores en Amazon EC2',
                en: 'Servers on Amazon EC2',
              },
              { es: 'Su equipo', en: 'Your team' },
              {
                es: 'Elige todo, también los programas y la seguridad, y paga los servidores[^what-is-ec2]',
                en: 'Picks everything, including the software and the security, and pays for the servers[^what-is-ec2]',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'De dónde viene un modelo y dónde corre son dos decisiones separadas. Amazon Bedrock, por ejemplo, ofrece modelos abiertos y modelos propietarios.[^bedrock-or-sagemaker] Usar ahí el modelo de otra empresa no lo convierte en suyo: al enviarle solicitudes, usted acepta su licencia.[^bedrock-model-access]',
            en: 'Where a model comes from and where it runs are two separate decisions. Amazon Bedrock, for example, offers open models and proprietary ones.[^bedrock-or-sagemaker] Using another company’s model there doesn’t make it yours: by sending it requests, you accept its license.[^bedrock-model-access]',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-aquarium-open-model',
            type: 'single',
            objective: 'choose-production',
            prompt: {
              es: 'El acuario donde trabaja Ximena quiere usar este mes un modelo de código abierto. En su área trabajan dos personas y ninguna sabe mantener servidores. Un colega le dice: «Si es de código abierto, hay que instalarlo en servidores propios». ¿Qué conviene hacer?',
              en: 'The aquarium where Ximena works wants to use an open source model this month. Her department has two people, and neither knows how to maintain servers. A colleague tells her, “If it’s open source, you have to install it on your own servers.” What should they do?',
            },
            options: [
              {
                id: 'managed-open-model',
                text: {
                  es: 'Buscar ese modelo en un servicio de API administrado y enviarle solicitudes.',
                  en: 'Look for that model in a managed API service and send it requests.',
                },
                correct: true,
                why: {
                  es: 'El origen del modelo no decide dónde corre. Amazon Bedrock ofrece varios modelos abiertos ya funcionando, y el acuario no tendría servidores que mantener.[^bedrock-or-sagemaker]',
                  en: 'The source of the model doesn’t decide where it runs. Amazon Bedrock offers several open models already running, and the aquarium would have no servers to maintain.[^bedrock-or-sagemaker]',
                },
              },
              {
                id: 'rent-servers',
                text: {
                  es: 'Alquilar servidores en Amazon EC2 e instalar allí el modelo y sus programas.',
                  en: 'Rent servers on Amazon EC2 and install the model and its software there.',
                },
                correct: false,
                why: {
                  es: 'Se puede, pero alguien tiene que actualizar esos servidores, protegerlos y arreglarlos. Es justo lo que nadie del área sabe hacer.',
                  en: 'It can be done, but someone has to update those servers, protect them and fix them. That is exactly what nobody in the department knows how to do.',
                },
              },
              {
                id: 'closed-model',
                text: {
                  es: 'Cambiar a un modelo propietario, porque los abiertos no tienen API.',
                  en: 'Switch to a proprietary model, because open ones have no API.',
                },
                correct: false,
                why: {
                  es: 'Cualquier modelo puede responder por una API: la pone quien lo tiene funcionando. Cambiar de modelo no hace falta para evitar los servidores.',
                  en: 'Any model can answer through an API: whoever runs it provides one. There is no need to change models to avoid the servers.',
                },
              },
              {
                id: 'train-own',
                text: {
                  es: 'Entrenar un modelo propio desde cero, para no depender de lo que hacen otros.',
                  en: 'Train a model of their own from scratch, to avoid depending on others.',
                },
                correct: false,
                why: {
                  es: 'Crear un modelo fundacional cuesta millones y puede llevar meses. Después habría que decidir igual quién cuida las máquinas.',
                  en: 'Building a foundation model costs millions and can take months. After that, they would still have to decide who looks after the machines.',
                },
              },
            ],
          },
        },
        {
          kind: 'text',
          body: {
            es: 'En el equipo de Martín nadie mantiene servidores, así que los mensajes van a Amazon Bedrock. Si un día quiere resumir las reseñas de todo el año, podrá mandarlas juntas por lotes.[^bedrock-batch-inference] De sus otros cuatro modelos, solo el de la app tiene una máquina encendida todo el día. La del pedido se enciende 25 minutos por noche, y Martín ya no paga el resto.',
            en: 'Nobody on Martín’s team maintains servers, so the messages go to Amazon Bedrock. If he ever wants to summarize a whole year of reviews, he can send them together in batch.[^bedrock-batch-inference] Of his other four models, only the one for the app has a machine on all day. The machine for the order is on for 25 minutes a night, and Martín no longer pays for the rest.',
          },
        },
        {
          kind: 'callout',
          tone: 'exam',
          title: {
            es: 'Dos nombres de la guía en español',
            en: 'Two names in the Spanish exam guide',
          },
          body: {
            es: 'Si presenta el examen en español, puede encontrar «API autoalojada», que es la API alojada por usted (self-hosted API), y «modelos personalizados de entrenamiento», que es entrenar modelos propios (training custom models). Así aparecen en la guía del examen.[^aif-c01-domain-1-es]',
            en: 'If you take the exam in Spanish, you may find “API autoalojada” for self-hosted API and “modelos personalizados de entrenamiento” for training custom models. That is how the Spanish guide writes them.[^aif-c01-domain-1-es]',
          },
        },
      ],
    },
  ],
  takeaways: [
    {
      es: 'Tres pistas dicen qué forma de inferencia conviene: cuándo llegan las solicitudes, cuánto pesan o tardan y quién espera la respuesta.',
      en: 'Three clues tell you which kind of inference fits: when requests arrive, how big or slow they are and who is waiting for the answer.',
    },
    {
      es: 'En tiempo real: alguien espera y hay solicitudes casi todo el tiempo. Sin servidor: son pocas o llegan sin horario, y la primera puede tardar más.',
      en: 'Real-time: someone is waiting and requests come almost all the time. Serverless: they are few or come at unknown times, and the first one can take longer.',
    },
    {
      es: 'Por lotes: todos los casos están listos y nadie espera. Asincrónica: cada solicitud, grande o lenta, llega por su cuenta y hace fila.',
      en: 'Batch: all the cases are ready and nobody is waiting. Asynchronous: each large or slow request arrives on its own and waits in line.',
    },
    {
      es: 'Usted puede tomar un modelo fundacional ya entrenado, adaptarlo con sus datos o entrenar uno desde cero, que es lo más caro. Antes de usar uno ajeno, lea su licencia.',
      en: 'You can take a foundation model already trained, adapt it with your own data or train one from scratch, which costs the most. Before you use someone else’s, read its license.',
    },
    {
      es: 'En un servicio de API administrado, el proveedor ya tiene el modelo funcionando. Con una API alojada por usted, lo pone en marcha su equipo, que controla más y trabaja más.',
      en: 'In a managed API service, the provider already has the model running. With a self-hosted API, your team sets it up, with more control and more work.',
    },
    {
      es: 'De dónde viene un modelo y dónde corre son decisiones separadas. Usted puede usar un modelo abierto por medio de una API administrada.',
      en: 'Where a model comes from and where it runs are separate decisions. You can use an open model through a managed API.',
    },
  ],
  terms: [
    {
      id: 'real-time-inference',
      term: { es: 'inferencia en tiempo real', en: 'real-time inference' },
      definition: {
        es: 'Inferencia con una máquina siempre lista, que responde en el momento.',
        en: 'Inference with a machine that is always ready and answers right away.',
      },
    },
    {
      id: 'batch-inference',
      term: { es: 'inferencia por lotes', en: 'batch inference' },
      definition: {
        es: 'Procesar juntos muchos casos guardados, cuando nadie espera la respuesta en ese momento.',
        en: 'Processing many saved cases together, when nobody is waiting for the answer right then.',
      },
    },
    {
      id: 'asynchronous-inference',
      term: { es: 'inferencia asincrónica', en: 'asynchronous inference' },
      definition: {
        es: 'Inferencia en la que cada solicitud entra en una cola y el resultado se recoge después. Sirve para archivos grandes o tareas largas.',
        en: 'Inference in which each request joins a queue and the result is collected later. It suits large files and long tasks.',
      },
    },
    {
      id: 'serverless-inference',
      term: { es: 'inferencia sin servidor', en: 'serverless inference' },
      definition: {
        es: 'Inferencia en la que la máquina se enciende cuando llegan solicitudes. Hay servidores, y el proveedor los administra.',
        en: 'Inference in which the machine comes on when requests arrive. There are servers, and the provider manages them.',
      },
    },
    {
      id: 'endpoint',
      term: { es: 'punto de conexión', en: 'endpoint' },
      definition: {
        es: 'Dirección a la que un programa envía los datos para recibir la respuesta del modelo.',
        en: 'The address a program sends data to in order to get the model’s answer.',
      },
    },
    {
      id: 'latency',
      term: { es: 'latencia', en: 'latency' },
      definition: {
        es: 'Tiempo que pasa entre la solicitud y la respuesta.',
        en: 'The time between the request and the answer.',
      },
    },
    {
      id: 'pre-trained-model',
      term: { es: 'modelo previamente entrenado', en: 'pre-trained model' },
      definition: {
        es: 'Modelo que otra organización ya entrenó y que usted puede empezar a usar, según lo que permita su licencia.',
        en: 'A model that another organization has already trained and you can start using, as far as its license allows.',
      },
    },
    {
      id: 'license',
      term: { es: 'licencia', en: 'license' },
      definition: {
        es: 'Texto que dice qué puede hacer usted con un modelo: usarlo, modificarlo o vender productos hechos con él.',
        en: 'The text that says what you may do with a model: use it, change it or sell products made with it.',
      },
    },
    {
      id: 'managed-api-service',
      term: { es: 'servicio de API administrado', en: 'managed API service' },
      definition: {
        es: 'Servicio en el que el proveedor tiene el modelo funcionando y cuida las máquinas. Usted le envía solicitudes.',
        en: 'A service in which the provider has the model running and looks after the machines. You send it requests.',
      },
    },
    {
      id: 'self-hosted-api',
      term: { es: 'API alojada por usted', en: 'self-hosted API' },
      definition: {
        es: 'API que pone en marcha su propio equipo, con el modelo en las máquinas que elige.',
        en: 'An API that your own team sets up, with the model on the machines it chooses.',
      },
    },
  ],
  practice: [
    {
      id: 'practice-publisher-archive',
      type: 'single',
      objective: 'choose-inference',
      prompt: {
        es: 'Winifred trabaja en una editorial y quiere clasificar por tema los 90,000 artículos del archivo. Ya los tiene todos, y necesita la lista dentro de una semana. ¿Qué forma de inferencia conviene?',
        en: 'Winifred works at a publishing house and wants to sort the 90,000 articles in its archive by topic. She already has them all, and she needs the list in a week. Which kind of inference fits?',
      },
      hint: {
        es: 'Pregúntese si alguien espera la respuesta de un artículo en particular.',
        en: 'Ask yourself whether anyone is waiting for the answer about one particular article.',
      },
      options: [
        {
          id: 'batch',
          text: {
            es: 'Por lotes: todos los artículos se procesan de una vez.',
            en: 'Batch: all the articles are processed in a single run.',
          },
          correct: true,
          why: {
            es: 'Los casos están reunidos y nadie espera uno en particular. La máquina trabaja de corrido y se apaga al terminar.',
            en: 'The cases are already together and nobody is waiting for a particular one. The machine works straight through and turns off at the end.',
          },
        },
        {
          id: 'real-time',
          text: {
            es: 'En tiempo real: una máquina queda lista para cada artículo.',
            en: 'Real-time: a machine stays ready for each article.',
          },
          correct: false,
          why: {
            es: 'Funcionaría, pero la máquina seguiría encendida después del último artículo. Esa rapidez no le sirve a nadie aquí.',
            en: 'It would work, but the machine would stay on after the last article. Nobody here needs that speed.',
          },
        },
        {
          id: 'asynchronous',
          text: {
            es: 'Asincrónica: cada artículo entra en la cola cuando alguien lo abre.',
            en: 'Asynchronous: each article joins the queue when someone opens it.',
          },
          correct: false,
          why: {
            es: 'La cola es para solicitudes grandes o lentas que van llegando una por una. Con este plan, los artículos que nadie abra se quedarían sin tema.',
            en: 'The queue is for large or slow requests that arrive one by one. With this plan, the articles nobody opens would never get a topic.',
          },
        },
        {
          id: 'serverless',
          text: {
            es: 'Sin servidor: la máquina se enciende y se apaga con cada artículo.',
            en: 'Serverless: the machine goes on and off with each article.',
          },
          correct: false,
          why: {
            es: 'Esta forma conviene cuando las solicitudes son pocas o llegan sin horario. Aquí los 90,000 artículos ya están juntos, y un proceso por lotes los toma todos de una vez y se apaga al terminar.',
            en: 'This type fits when requests are few or come at unknown times. Here all 90,000 articles are already together, and a batch job takes them all in a single run and turns off at the end.',
          },
        },
      ],
    },
    {
      id: 'practice-first-photo',
      type: 'single',
      objective: 'choose-inference',
      prompt: {
        es: 'Valentín repara relojes antiguos. En su sitio, un modelo reconoce la marca de un reloj en una foto. De noche casi nadie lo usa. La primera foto de la mañana tarda 6 segundos y las siguientes, menos de 1. ¿Qué explica la diferencia?',
        en: 'Valentín repairs old watches. On his site, a model recognizes the brand of a watch from a photo. Hardly anyone uses it at night. The first photo of the morning takes 6 seconds and the next ones less than 1. What explains the difference?',
      },
      hint: {
        es: 'Piense en lo que hizo la máquina durante las horas sin visitas.',
        en: 'Think about what the machine did during the hours without visitors.',
      },
      options: [
        {
          id: 'cold-start',
          text: {
            es: 'Es inferencia sin servidor, y la máquina se enciende con esa primera foto.',
            en: 'It is serverless inference, and the machine comes on with that first photo.',
          },
          correct: true,
          why: {
            es: 'Es un arranque en frío. Tras un rato sin solicitudes, la capacidad baja a cero, y la primera que llega espera mientras todo arranca.',
            en: 'It is a cold start. After a quiet period, capacity drops to zero, and the first request waits while everything starts up.',
          },
        },
        {
          id: 'trained-overnight',
          text: {
            es: 'El modelo se entrena cada noche, y termina cuando llega la primera foto.',
            en: 'The model is trained every night, and finishes when the first photo arrives.',
          },
          correct: false,
          why: {
            es: 'Contestar no entrena al modelo, y entrenarlo es un trabajo aparte que alguien tiene que pedir. El modelo de la mañana es el mismo del día anterior.',
            en: 'Answering doesn’t train the model, and training it is a separate job that someone has to start. The morning’s model is the same as the day before.',
          },
        },
        {
          id: 'real-time-sleep',
          text: {
            es: 'Es inferencia en tiempo real, y la máquina descansa cuando nadie pregunta.',
            en: 'It is real-time inference, and the machine rests when nobody asks.',
          },
          correct: false,
          why: {
            es: 'En tiempo real, lo normal es que la máquina siga lista aunque nadie pregunte. La primera foto tardaría lo mismo que las demás, y Valentín también pagaría la noche.',
            en: 'In real time the machine normally stays ready even when nobody asks. The first photo would take as long as the rest, and Valentín would pay for the night too.',
          },
        },
        {
          id: 'no-servers',
          text: {
            es: 'El sitio no usa servidores, y el teléfono tarda en preparar la primera foto.',
            en: 'The site uses no servers, and the phone is slow to prepare the first photo.',
          },
          correct: false,
          why: {
            es: '«Sin servidor» quiere decir que otro cuida los servidores. La foto viaja igual hasta uno de ellos.',
            en: '“Serverless” means that someone else looks after the servers. The photo still travels to one of them.',
          },
        },
      ],
    },
    {
      id: 'practice-real-time-clues',
      type: 'multiple',
      objective: 'choose-inference',
      prompt: {
        es: 'Úrsula prepara una app que traduce los carteles que fotografían los turistas. ¿Qué dos datos apuntan a la inferencia en tiempo real? Elija dos.',
        en: 'Úrsula is preparing an app that translates the signs tourists photograph. Which two facts point to real-time inference? Choose two.',
      },
      hint: {
        es: 'Busque quién espera y cada cuánto llegan las solicitudes.',
        en: 'Look for who is waiting and how often requests arrive.',
      },
      options: [
        {
          id: 'person-waiting',
          text: {
            es: 'La persona está parada frente al cartel y espera la traducción.',
            en: 'The person stands in front of the sign, waiting for the translation.',
          },
          correct: true,
          why: {
            es: 'Alguien espera en ese momento, así que la latencia tiene que ser baja.',
            en: 'Someone is waiting at that moment, so latency has to be low.',
          },
        },
        {
          id: 'steady-traffic',
          text: {
            es: 'Llegan fotos a toda hora, de día y de noche.',
            en: 'Photos arrive at all hours, day and night.',
          },
          correct: true,
          why: {
            es: 'Con solicitudes constantes, la máquina encendida casi siempre tiene trabajo.',
            en: 'With steady requests, a machine that stays on almost always has work to do.',
          },
        },
        {
          id: 'saved-photos',
          text: {
            es: 'Las fotos del año pasado están guardadas en una carpeta.',
            en: 'Last year’s photos are saved in a folder.',
          },
          correct: false,
          why: {
            es: 'Casos reunidos y sin nadie esperando apuntan a un proceso por lotes.',
            en: 'Cases already gathered, with nobody waiting, point to batch processing.',
          },
        },
        {
          id: 'monthly-video',
          text: {
            es: 'Una vez al mes llega un video de 900 MB de un recorrido.',
            en: 'Once a month a 900 MB video of a tour arrives.',
          },
          correct: false,
          why: {
            es: 'Un archivo así de grande, que el modelo tarda en procesar, apunta a la inferencia asincrónica.',
            en: 'A file that big, which takes the model a while, points to asynchronous inference.',
          },
        },
        {
          id: 'open-source',
          text: {
            es: 'El modelo que eligieron es de código abierto.',
            en: 'The model they chose is open source.',
          },
          correct: false,
          why: {
            es: 'Ese dato dice de dónde viene el modelo. Cuándo tiene que responder depende del trabajo.',
            en: 'That fact says where the model comes from. When it has to answer depends on the job.',
          },
        },
      ],
    },
    {
      id: 'practice-shelter-dogs',
      type: 'single',
      objective: 'choose-source',
      prompt: {
        es: 'Un refugio quiere que un modelo redacte la descripción de cada perro en adopción. En la prueba, un modelo ya entrenado escribe buenas descripciones cuando recibe la ficha del perro. ¿Qué conviene hacer?',
        en: 'An animal shelter wants a model to write a description of each dog up for adoption. In a test, a pre-trained model writes good descriptions when it gets the dog’s record. What should the shelter do?',
      },
      hint: {
        es: '¿Le falta algo al modelo después de esa prueba?',
        en: 'After that test, is anything missing from the model?',
      },
      options: [
        {
          id: 'use-as-is',
          text: {
            es: 'Usar ese modelo como está y enviarle la ficha de cada perro.',
            en: 'Use that model as it is and send it each dog’s record.',
          },
          correct: true,
          why: {
            es: 'El modelo ya hace la tarea. Lo que cambia de un perro a otro va en la solicitud.',
            en: 'The model already does the task. What changes from one dog to another goes in the request.',
          },
        },
        {
          id: 'adapt-first',
          text: {
            es: 'Adaptar el modelo con descripciones viejas antes de publicar la primera.',
            en: 'Adapt the model with old descriptions before publishing the first one.',
          },
          correct: false,
          why: {
            es: 'Adaptarlo pide ejemplos y más entrenamiento. Conviene cuando las respuestas no sirven, y aquí la prueba salió bien.',
            en: 'Adapting takes examples and more training. It makes sense when the answers are no good, and here the test went well.',
          },
        },
        {
          id: 'train-from-scratch',
          text: {
            es: 'Entrenar desde cero un modelo que solo sepa escribir sobre perros.',
            en: 'Train a model from scratch that only writes about dogs.',
          },
          correct: false,
          why: {
            es: 'Pide una enorme cantidad de datos y meses de trabajo para lograr algo que un modelo existente ya hace.',
            en: 'It takes an enormous amount of data and months of work to get something an existing model already does.',
          },
        },
        {
          id: 'find-one-that-knows',
          text: {
            es: 'Buscar otro modelo que ya conozca a los perros del refugio.',
            en: 'Look for another model that already knows the shelter’s dogs.',
          },
          correct: false,
          why: {
            es: 'Los datos de esos perros están en las fichas del refugio, así que un modelo de otra empresa no los trae. Por eso hay que enviarlos en cada solicitud.',
            en: 'The details of those dogs are in the shelter’s records, so another company’s model doesn’t come with them. That is why they go in each request.',
          },
        },
      ],
    },
    {
      id: 'practice-board-game-license',
      type: 'single',
      objective: 'choose-source',
      prompt: {
        es: 'Una empresa de juegos de mesa encuentra un modelo de código abierto que se descarga gratis. Quiere modificarlo y venderlo dentro de un juego. ¿Qué tiene que revisar primero?',
        en: 'A board game company finds an open source model it can download for free. It wants to change the model and sell it inside a game. What does it have to check first?',
      },
      hint: {
        es: 'Poder descargar algo y poder venderlo son dos permisos distintos.',
        en: 'Being able to download something and being allowed to sell it are two different things.',
      },
      options: [
        {
          id: 'license',
          text: {
            es: 'La licencia, para saber si permite modificarlo y venderlo.',
            en: 'The license, to see whether it allows changing and selling it.',
          },
          correct: true,
          why: {
            es: 'Cada modelo se publica con su licencia, también los abiertos, y cumplirla le toca a quien lo usa.[^jumpstart-model-sources]',
            en: 'Every model is released under a license, open ones included, and complying with it is up to whoever uses the model.[^jumpstart-model-sources]',
          },
        },
        {
          id: 'nothing',
          text: {
            es: 'Nada, porque el código abierto se puede usar para cualquier cosa.',
            en: 'Nothing, because open source can be used for anything.',
          },
          correct: false,
          why: {
            es: 'Abierto no significa sin condiciones. Quien publica el modelo decide en la licencia qué permite.',
            en: 'Open doesn’t mean without conditions. Whoever releases the model decides in the license what is allowed.',
          },
        },
        {
          id: 'price-per-request',
          text: {
            es: 'El precio por solicitud, porque el modelo cobra cada respuesta.',
            en: 'The price per request, because the model charges for each answer.',
          },
          correct: false,
          why: {
            es: 'Se paga por el uso cuando otro tiene el modelo funcionando. Si la empresa lo descarga, paga las máquinas donde corre.',
            en: 'You pay for what you use when someone else runs the model. If the company downloads it, it pays for the machines that run it.',
          },
        },
        {
          id: 'own-examples',
          text: {
            es: 'Sus ejemplos, porque el modelo no responde hasta que los recibe.',
            en: 'Its examples, because the model won’t answer until it gets them.',
          },
          correct: false,
          why: {
            es: 'Un modelo ya entrenado responde desde el primer día. Los ejemplos propios hacen falta para adaptarlo.',
            en: 'A pre-trained model answers from day one. You need examples of your own to adapt it.',
          },
        },
      ],
    },
    {
      id: 'practice-bank-control',
      type: 'single',
      objective: 'choose-production',
      prompt: {
        es: 'Un banco tiene seis ingenieros que mantienen sus servidores. Necesita cambiar el programa que pone en marcha el modelo y decidir en qué máquina corre. ¿Qué opción le da ese control?',
        en: 'A bank has six engineers who maintain its servers. It needs to change the software that runs the model and decide which machine it runs on. Which option gives it that control?',
      },
      hint: {
        es: 'Separe tres preguntas: de dónde viene el modelo, cuándo responde y quién cuida las máquinas.',
        en: 'Separate three questions: where the model comes from, when it answers and who looks after the machines.',
      },
      options: [
        {
          id: 'self-hosted',
          text: {
            es: 'Una API alojada por el banco, en servidores que cuida su equipo',
            en: 'A self-hosted API, on servers the bank’s team looks after',
          },
          correct: true,
          why: {
            es: 'El equipo controla las máquinas y los programas. A cambio, le toca actualizarlos, protegerlos y arreglarlos.',
            en: 'The team controls the machines and the software. In exchange, it has to update them, protect them and fix them.',
          },
        },
        {
          id: 'managed-api',
          text: {
            es: 'Un servicio de API administrado, con el modelo ya funcionando',
            en: 'A managed API service, with the model already running',
          },
          correct: false,
          why: {
            es: 'Quita trabajo porque el proveedor se ocupa de las máquinas y los programas. Por eso mismo, el banco no podría cambiarlos.',
            en: 'It saves work because the provider takes care of the machines and the software. For the same reason, the bank couldn’t change them.',
          },
        },
        {
          id: 'own-model',
          text: {
            es: 'Un modelo fundacional propio, entrenado desde cero por el banco',
            en: 'A foundation model of its own, trained from scratch by the bank',
          },
          correct: false,
          why: {
            es: 'Eso decide de dónde viene el modelo. Después todavía habría que elegir dónde corre y quién cuida las máquinas.',
            en: 'That decides where the model comes from. The bank would still have to choose where it runs and who looks after the machines.',
          },
        },
        {
          id: 'batch',
          text: {
            es: 'Inferencia por lotes, con todas las solicitudes del día juntas',
            en: 'Batch inference, with all of the day’s requests together',
          },
          correct: false,
          why: {
            es: 'Eso decide cuándo se responde. Se puede procesar por lotes en servidores propios y también en un servicio administrado.',
            en: 'That decides when the answers come. You can run a batch on your own servers and in a managed service too.',
          },
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'quiz-card-payments',
      type: 'single',
      objective: 'choose-inference',
      prompt: {
        es: 'Una cadena de supermercados usa un modelo para revisar cada pago con tarjeta antes de aprobarlo. Entran pagos sin parar y la persona espera en la caja. ¿Qué forma de inferencia conviene?',
        en: 'A supermarket chain uses a model to check every card payment before approving it. Payments come in nonstop and the person is waiting at the register. Which kind of inference fits?',
      },
      options: [
        {
          id: 'real-time',
          text: {
            es: 'En tiempo real, con una máquina siempre lista',
            en: 'Real-time, with a machine that is always ready',
          },
          correct: true,
          why: {
            es: 'Alguien espera y las solicitudes no paran. La latencia es baja y la máquina encendida casi siempre tiene trabajo.',
            en: 'Someone is waiting and the requests don’t stop. Latency is low, and the machine that stays on almost always has work.',
          },
        },
        {
          id: 'serverless',
          text: {
            es: 'Sin servidor, para pagar solo cuando entra un pago',
            en: 'Serverless, to pay only when a payment comes in',
          },
          correct: false,
          why: {
            es: 'Esta forma ahorra en los ratos sin solicitudes, y aquí no los hay. Y si alguna vez hubiera un arranque en frío, alguien quedaría esperando en la caja.',
            en: 'This type saves money in quiet periods, and here there are none. And if there were ever a cold start, someone would be left waiting at the register.',
          },
        },
        {
          id: 'batch',
          text: {
            es: 'Por lotes, para revisar juntos los pagos del día',
            en: 'Batch, to check the day’s payments together',
          },
          correct: false,
          why: {
            es: 'La revisión llegaría cuando la persona ya se fue con su compra. El supermercado necesita la respuesta antes de aprobar cada pago.',
            en: 'The check would come after the person had left with their groceries. The supermarket needs the answer before it approves each payment.',
          },
        },
        {
          id: 'asynchronous',
          text: {
            es: 'Asincrónica, para que cada pago espere en una cola',
            en: 'Asynchronous, so that each payment waits in a queue',
          },
          correct: false,
          why: {
            es: 'La cola es para solicitudes grandes o lentas que pueden esperar. Un pago pesa muy poco y hay que contestarlo enseguida.',
            en: 'The queue is for large or slow requests that can wait. A payment is tiny and needs an answer at once.',
          },
        },
      ],
    },
    {
      id: 'quiz-scholarship-letters',
      type: 'single',
      objective: 'choose-inference',
      prompt: {
        es: 'Una universidad recibió 12,000 cartas de estudiantes que piden una beca. Un modelo las va a clasificar por carrera y el resultado se usa el viernes. Hoy el modelo responde por un punto de conexión, con una máquina encendida todo el mes. ¿Qué cambio baja el gasto sin perjudicar a nadie?',
        en: 'A university received 12,000 letters from students asking for a scholarship. A model will sort them by field of study, and the result is needed on Friday. Today the model answers through an endpoint, with a machine that stays on all month. Which change lowers the cost without hurting anyone?',
      },
      options: [
        {
          id: 'batch-job',
          text: {
            es: 'Procesar las cartas por lotes y cerrar el punto de conexión',
            en: 'Process the letters in batch and close the endpoint',
          },
          correct: true,
          why: {
            es: 'Las cartas ya están reunidas y hay tiempo hasta el viernes. La máquina se enciende para procesarlas y después deja de costar.',
            en: 'The letters are already together and there is time until Friday. The machine comes on to process them and then stops costing money.',
          },
        },
        {
          id: 'faster-machine',
          text: {
            es: 'Poner una máquina más rápida en el mismo punto de conexión',
            en: 'Put a faster machine behind the same endpoint',
          },
          correct: false,
          why: {
            es: 'Terminaría antes y seguiría encendida el resto del mes. El gasto que sobra son esas horas sin trabajo.',
            en: 'It would finish sooner and stay on for the rest of the month. The waste is in those hours with no work.',
          },
        },
        {
          id: 'one-by-one',
          text: {
            es: 'Enviar una carta cada pocos minutos para repartir el trabajo',
            en: 'Send one letter every few minutes to spread out the work',
          },
          correct: false,
          why: {
            es: 'El trabajo total es el mismo y ocupa más tiempo. El punto de conexión tendría que seguir encendido mientras tanto.',
            en: 'The total work is the same and takes longer. The endpoint would have to stay on in the meantime.',
          },
        },
        {
          id: 'train-again',
          text: {
            es: 'Entrenar otra vez el modelo con las cartas que llegaron',
            en: 'Train the model again with the letters that arrived',
          },
          correct: false,
          why: {
            es: 'Entrenar agrega un gasto. Las cartas son casos nuevos, y para clasificarlos basta con usar el modelo que ya existe.',
            en: 'Training adds a cost. The letters are new cases, and the existing model is enough to sort them.',
          },
        },
      ],
    },
    {
      id: 'quiz-tree-photos',
      type: 'single',
      objective: 'choose-inference',
      prompt: {
        es: 'En la página de un municipio, la gente sube una foto pequeña de un árbol y un modelo le dice la especie. Llegan entre cinco y diez fotos al día, a cualquier hora, y a nadie le molesta esperar unos segundos. ¿Qué forma de inferencia conviene?',
        en: 'On a town’s website, people upload a small photo of a tree and a model tells them the species. Between five and ten photos arrive a day, at any hour, and nobody minds waiting a few seconds. Which kind of inference fits?',
      },
      options: [
        {
          id: 'serverless',
          text: {
            es: 'Sin servidor, porque pasan horas entre una foto y otra',
            en: 'Serverless, because hours go by between photos',
          },
          correct: true,
          why: {
            es: 'Las horas sin fotos no se pagan. A cambio, una foto que llega después de un rato sin uso tarda un poco más.',
            en: 'The hours without photos aren’t billed. In exchange, a photo that arrives after a quiet period takes a little longer.',
          },
        },
        {
          id: 'real-time',
          text: {
            es: 'En tiempo real, porque hay una persona esperando la respuesta',
            en: 'Real-time, because there is a person waiting for the answer',
          },
          correct: false,
          why: {
            es: 'La persona espera, pero acepta unos segundos. Con diez fotos al día, una máquina siempre encendida casi no trabajaría.',
            en: 'The person is waiting, but a few seconds are fine. With ten photos a day, a machine that stays on would hardly do any work.',
          },
        },
        {
          id: 'batch',
          text: {
            es: 'Por lotes, porque son pocas fotos y se procesan de una vez',
            en: 'Batch, because there are few photos to process all at once',
          },
          correct: false,
          why: {
            es: 'La cantidad no decide por sí sola. Cada persona quiere saber la especie ahora, y por lotes tendría que volver más tarde.',
            en: 'The number alone doesn’t decide it. Each person wants to know the species now, and in batch they would have to come back later.',
          },
        },
        {
          id: 'asynchronous',
          text: {
            es: 'Asincrónica, porque las fotos llegan a cualquier hora del día',
            en: 'Asynchronous, because the photos arrive at any hour of the day',
          },
          correct: false,
          why: {
            es: 'Llegar sin horario no obliga a usar una cola. Esta forma se justifica con archivos grandes o tareas largas, y una foto es liviana.',
            en: 'Arriving at unknown times doesn’t call for a queue. This type makes sense with large files or long tasks, and a photo is small.',
          },
        },
      ],
    },
    {
      id: 'quiz-recording-studio',
      type: 'single',
      objective: 'choose-inference',
      prompt: {
        es: 'Un estudio de grabación tiene dos trabajos. En el primero, cada músico sube un audio de 700 MB cuando quiere y recibe la letra escrita media hora después. En el segundo, 5,000 canciones cortas ya están en una carpeta, y el domingo hay que clasificarlas por género. ¿Qué forma conviene para cada uno?',
        en: 'A recording studio has two jobs. In the first, each musician uploads a 700 MB audio file whenever they like and gets the written lyrics half an hour later. In the second, 5,000 short songs are already in a folder, and on Sunday they have to be sorted by genre. Which type fits each one?',
      },
      options: [
        {
          id: 'queue-then-batch',
          text: {
            es: 'Asincrónica para los audios y por lotes para las canciones',
            en: 'Asynchronous for the audio files and batch for the songs',
          },
          correct: true,
          why: {
            es: 'Los audios son grandes y llegan por separado, así que hacen fila. Las canciones ya están reunidas y se procesan de una vez.',
            en: 'The audio files are large and arrive separately, so they wait in line. The songs are already together and are processed in a single run.',
          },
        },
        {
          id: 'batch-then-queue',
          text: {
            es: 'Por lotes para los audios y asincrónica para las canciones',
            en: 'Batch for the audio files and asynchronous for the songs',
          },
          correct: false,
          why: {
            es: 'Es al revés. Para juntar los audios, el primer músico tendría que esperar a los demás, y las canciones ya están todas listas.',
            en: 'It is the other way around. To gather the audio files, the first musician would have to wait for the rest, and the songs are all ready.',
          },
        },
        {
          id: 'batch-for-both',
          text: {
            es: 'Por lotes para los dos trabajos, porque ninguno es inmediato',
            en: 'Batch for both jobs, because neither one is immediate',
          },
          correct: false,
          why: {
            es: 'Que la respuesta pueda esperar no alcanza para decidir. Los audios llegan sin horario, y cada músico cuenta con su letra en media hora.',
            en: 'Being able to wait isn’t enough to decide. The audio files come at any time, and each musician expects the lyrics in half an hour.',
          },
        },
        {
          id: 'real-time-and-serverless',
          text: {
            es: 'En tiempo real para los audios y sin servidor para las canciones',
            en: 'Real-time for the audio files and serverless for the songs',
          },
          correct: false,
          why: {
            es: 'Un audio de 700 MB es demasiado para una forma hecha para solicitudes pequeñas. Y las 5,000 canciones ya están juntas: un proceso por lotes las toma todas de una vez y se apaga al terminar.',
            en: 'A 700 MB audio file is too much for a type made for small requests. And the 5,000 songs are already together: a batch job takes them all in a single run and turns off at the end.',
          },
        },
      ],
    },
    {
      id: 'quiz-fishing-magazine',
      type: 'single',
      objective: 'choose-source',
      prompt: {
        es: 'Una revista de pesca probó un modelo ya entrenado. Con instrucciones claras, sus textos son correctos, pero siguen sin sonar como la revista. La redacción tiene 800 artículos propios con ese tono. ¿Qué conviene probar?',
        en: 'A fishing magazine tested a pre-trained model. With clear instructions its texts are correct, but they still don’t sound like the magazine. The editors have 800 articles of their own in that voice. What should they try?',
      },
      options: [
        {
          id: 'adapt',
          text: {
            es: 'Adaptar el modelo con esos artículos',
            en: 'Adapting the model with those articles',
          },
          correct: true,
          why: {
            es: 'Lo que falta es el tono, y la revista tiene ejemplos que lo muestran. El modelo parte de lo que ya sabe.',
            en: 'What is missing is the voice, and the magazine has examples that show it. The model starts from what it already knows.',
          },
        },
        {
          id: 'from-scratch',
          text: {
            es: 'Entrenar un modelo desde cero con esos artículos',
            en: 'Training a model from scratch with those articles',
          },
          correct: false,
          why: {
            es: 'Un modelo fundacional aprende de una enorme cantidad de datos, y 800 artículos son muy pocos para empezar de cero.',
            en: 'A foundation model learns from an enormous amount of data, and 800 articles are far too few to start from scratch.',
          },
        },
        {
          id: 'own-servers',
          text: {
            es: 'Pasar el mismo modelo a servidores de la revista',
            en: 'Moving the same model to the magazine’s servers',
          },
          correct: false,
          why: {
            es: 'Cambiaría quién cuida las máquinas. El modelo escribiría igual que antes.',
            en: 'That would change who looks after the machines. The model would write the same way as before.',
          },
        },
        {
          id: 'batch',
          text: {
            es: 'Pedir todos los textos del mes por lotes',
            en: 'Requesting all of the month’s texts in batch',
          },
          correct: false,
          why: {
            es: 'Cambiaría cuándo llegan los textos y quizá lo que cuestan. El tono sería el mismo.',
            en: 'That would change when the texts arrive and perhaps what they cost. The voice would be the same.',
          },
        },
      ],
    },
    {
      id: 'quiz-only-from-scratch',
      type: 'multiple',
      objective: 'choose-source',
      prompt: {
        es: 'Un grupo de universidades duda entre entrenar un modelo fundacional desde cero y usar uno ya entrenado. ¿Qué dos tareas tendría solo si entrena el suyo? Elija dos.',
        en: 'A group of universities can’t decide between training a foundation model from scratch and using a pre-trained one. Which two tasks would it have only if it trained its own? Choose two.',
      },
      options: [
        {
          id: 'gather-data',
          text: {
            es: 'Reunir una enorme cantidad de datos variados',
            en: 'Gathering an enormous amount of varied data',
          },
          correct: true,
          why: {
            es: 'Con un modelo que ya entrenó otra organización, ese trabajo está hecho.',
            en: 'With a pre-trained model, another organization has already done that work.',
          },
        },
        {
          id: 'pay-training',
          text: {
            es: 'Pagar un entrenamiento que puede durar meses',
            en: 'Paying for training that can take months',
          },
          correct: true,
          why: {
            es: 'Un modelo ya entrenado puede contestar el primer día. Uno propio empieza por el gasto más grande.',
            en: 'A pre-trained model can answer on day one. One of your own starts with the biggest expense.',
          },
        },
        {
          id: 'choose-where',
          text: {
            es: 'Decidir dónde corre el modelo y quién cuida las máquinas',
            en: 'Deciding where the model runs and who looks after the machines',
          },
          correct: false,
          why: {
            es: 'Esa decisión está en los dos casos. Un modelo propio y uno ajeno necesitan máquinas para responder.',
            en: 'That decision comes up in both cases. Your own model and someone else’s both need machines to answer.',
          },
        },
        {
          id: 'read-license',
          text: {
            es: 'Leer la licencia del modelo para saber qué usos permite',
            en: 'Reading the model’s license to see which uses it allows',
          },
          correct: false,
          why: {
            es: 'Eso le toca a quien usa un modelo de otro. Con uno propio, el grupo pondría las condiciones.',
            en: 'That is for people who use someone else’s model. With its own, the group would set the terms.',
          },
        },
        {
          id: 'choose-timing',
          text: {
            es: 'Elegir si las respuestas llegan en el momento o más tarde',
            en: 'Choosing whether answers come right away or later',
          },
          correct: false,
          why: {
            es: 'Eso depende del trabajo y de quién espera. El origen del modelo no lo cambia.',
            en: 'That depends on the job and on who is waiting. The source of the model doesn’t change it.',
          },
        },
      ],
    },
    {
      id: 'quiz-moving-company',
      type: 'single',
      objective: 'choose-production',
      prompt: {
        es: 'Una empresa de mudanzas contesta consultas con un modelo que usa por medio de un servicio de API administrado. ¿Qué trabajo le sigue tocando a la empresa?',
        en: 'A moving company answers questions with a model it uses through a managed API service. Which job is still the company’s?',
      },
      options: [
        {
          id: 'data-and-answers',
          text: {
            es: 'Decidir qué datos envía y revisar las respuestas',
            en: 'Deciding what data to send and checking the answers',
          },
          correct: true,
          why: {
            es: 'El proveedor mantiene el modelo funcionando, pero no conoce las tarifas de la empresa ni sabe si una respuesta le sirve al cliente.',
            en: 'The provider keeps the model running, but it doesn’t know the company’s rates or whether an answer helps the customer.',
          },
        },
        {
          id: 'update-servers',
          text: {
            es: 'Instalar las actualizaciones de los servidores',
            en: 'Installing updates on the servers',
          },
          correct: false,
          why: {
            es: 'Eso le toca al proveedor. Le tocaría a la empresa si alojara el modelo en servidores propios.',
            en: 'That is up to the provider. It would fall to the company if it hosted the model on servers of its own.',
          },
        },
        {
          id: 'add-machines',
          text: {
            es: 'Encender más máquinas cuando sube la demanda',
            en: 'Turning on more machines when demand goes up',
          },
          correct: false,
          why: {
            es: 'En un servicio administrado, las máquinas son asunto del proveedor. La empresa solo envía más solicitudes.',
            en: 'In a managed service, the machines are the provider’s business. The company just sends more requests.',
          },
        },
        {
          id: 'train-first',
          text: {
            es: 'Entrenar el modelo antes de la primera consulta',
            en: 'Training the model before the first question',
          },
          correct: false,
          why: {
            es: 'El modelo que ofrece el servicio ya está entrenado. Puede responder desde la primera solicitud.',
            en: 'The model the service offers is already trained. It can answer from the very first request.',
          },
        },
      ],
    },
    {
      id: 'quiz-elevator-sounds',
      type: 'single',
      objective: 'choose-production',
      prompt: {
        es: 'Un fabricante de ascensores entrenó un modelo propio que reconoce ruidos raros del motor. Quiere elegir el tipo de máquina donde corre, pero nadie en su equipo puede mantener servidores. ¿Qué conviene hacer?',
        en: 'An elevator maker trained its own model to recognize strange motor noises. It wants to choose the type of machine the model runs on, but nobody on its team can maintain servers. What should it do?',
      },
      options: [
        {
          id: 'sagemaker-endpoint',
          text: {
            es: 'Ponerlo en un punto de conexión en tiempo real de SageMaker AI',
            en: 'Put it on a real-time endpoint in SageMaker AI',
          },
          correct: true,
          why: {
            es: 'El fabricante pone su modelo y elige el tipo de máquina. AWS se ocupa de mantenerla.',
            en: 'The company brings its model and picks the type of machine. AWS takes care of maintaining it.',
          },
        },
        {
          id: 'ec2-servers',
          text: {
            es: 'Ponerlo en servidores de Amazon EC2 que administre su equipo',
            en: 'Put it on Amazon EC2 servers that its own team manages',
          },
          correct: false,
          why: {
            es: 'Podría elegir la máquina, pero también tendría que actualizarla y protegerla, y no tiene quién lo haga.',
            en: 'It could pick the machine, but it would also have to update and protect it, and it has nobody to do that.',
          },
        },
        {
          id: 'switch-model',
          text: {
            es: 'Cambiarlo por uno de los modelos que ofrece Amazon Bedrock',
            en: 'Swap it for one of the models that Amazon Bedrock offers',
          },
          correct: false,
          why: {
            es: 'El fabricante ya tiene un modelo que aprendió de sus motores. Y en un servicio de API administrado no elegiría la máquina.',
            en: 'The company already has a model that learned from its motors. And in a managed API service it wouldn’t get to pick the machine.',
          },
        },
        {
          id: 'serverless-phone',
          text: {
            es: 'Usar inferencia sin servidor, para que corra en cada teléfono',
            en: 'Use serverless inference, so that it runs on each phone',
          },
          correct: false,
          why: {
            es: '«Sin servidor» no quiere decir que corra en el teléfono. El modelo corre en servidores que administra AWS, y ahí tampoco se elige el tipo de máquina.[^sagemaker-serverless-inference]',
            en: '“Serverless” doesn’t mean it runs on the phone. The model runs on servers that AWS manages, and you don’t pick the type of machine there either.[^sagemaker-serverless-inference]',
          },
        },
      ],
    },
  ],
  flashcards: [
    {
      id: 'card-three-clues',
      front: {
        es: '¿Qué tres pistas ayudan a elegir la forma de inferencia?',
        en: 'Which three clues help you choose a kind of inference?',
      },
      back: {
        es: 'Cuándo llegan las solicitudes, cuánto pesan o tardan y quién espera la respuesta.',
        en: 'When requests arrive, how big or slow they are and who is waiting for the answer.',
      },
    },
    {
      id: 'card-real-time',
      front: {
        es: '¿Cuándo conviene la inferencia en tiempo real?',
        en: 'When does real-time inference fit?',
      },
      back: {
        es: 'Cuando alguien espera y hay solicitudes casi todo el tiempo. Lo normal es pagar la máquina encendida, aunque nadie pregunte.',
        en: 'When someone is waiting and requests come almost all the time. You normally pay for the machine to stay on, even if nobody asks.',
      },
    },
    {
      id: 'card-batch-or-asynchronous',
      front: {
        es: '¿Cómo se distinguen la inferencia por lotes y la asincrónica?',
        en: 'How do you tell batch and asynchronous inference apart?',
      },
      back: {
        es: 'Por lotes, todos los casos están listos y se procesan juntos. En la asincrónica, cada solicitud grande o lenta entra en una cola cuando llega.',
        en: 'In batch, all the cases are ready and are processed together. In asynchronous, each large or slow request joins a queue as it arrives.',
      },
    },
    {
      id: 'card-serverless',
      front: {
        es: '¿Qué se gana y qué se cede con la inferencia sin servidor?',
        en: 'What do you gain and give up with serverless inference?',
      },
      back: {
        es: 'Usted no paga las horas sin solicitudes ni administra máquinas. La primera solicitud después de un rato sin uso puede tardar más.',
        en: 'You don’t pay for hours without requests or manage machines. The first request after a quiet period can take longer.',
      },
    },
    {
      id: 'card-endpoint-latency',
      front: {
        es: '¿Qué son el punto de conexión y la latencia?',
        en: 'What are an endpoint and latency?',
      },
      back: {
        es: 'El punto de conexión es la dirección a la que un programa envía los datos. La latencia es el tiempo entre la solicitud y la respuesta.',
        en: 'The endpoint is the address a program sends data to. Latency is the time between the request and the answer.',
      },
    },
    {
      id: 'card-sources',
      front: {
        es: '¿De dónde puede venir un modelo fundacional?',
        en: 'Where can a foundation model come from?',
      },
      back: {
        es: 'Usted puede tomar uno ya entrenado, adaptarlo con sus datos o entrenar uno desde cero, que es lo más caro.',
        en: 'You can take one already trained, adapt it with your own data or train one from scratch, which costs the most.',
      },
    },
    {
      id: 'card-license',
      front: {
        es: 'Un modelo se descarga gratis. ¿Qué hay que leer antes de usarlo?',
        en: 'A model is free to download. What do you read before using it?',
      },
      back: {
        es: 'Su licencia. Dice si usted puede usarlo, modificarlo o vender productos hechos con él.',
        en: 'Its license. It says whether you may use it, change it or sell products made with it.',
      },
    },
    {
      id: 'card-managed-or-self-hosted',
      front: {
        es: '¿Quién cuida el modelo en un servicio de API administrado? ¿Y con una API alojada por usted?',
        en: 'Who runs the model in a managed API service? And with a self-hosted API?',
      },
      back: {
        es: 'En el primero, el proveedor tiene el modelo funcionando. Con la segunda, su equipo lo pone en marcha, con más control y más trabajo.',
        en: 'In the first, the provider has the model running. With the second, your team sets it up, with more control and more work.',
      },
    },
  ],
}
