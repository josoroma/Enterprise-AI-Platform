import type { Lesson } from '@/lib/content/schema'

export const CHOOSING_A_MODEL: Lesson = {
  id: 'choosing-a-model',
  title: {
    es: 'El mejor modelo depende de la tarea',
    en: 'The best model depends on the task',
  },
  summary: {
    es: 'Yaritza puso el modelo más grande en el chat de sus clientes, y le salió lento y caro. Ayúdele a elegir uno para cada tarea: qué requisitos descartan modelos, qué comparar entre los que quedan y cómo probarlos.',
    en: 'Yaritza put the largest model in her customer chat, and it turned out slow and expensive. Help her choose one for each job: which requirements rule models out, what to compare among the rest, and how to test them.',
  },
  minutes: 34,
  reviewed: '2026-12-15',
  objectives: [
    {
      id: 'set-requirements',
      text: {
        es: 'Convertir una tarea en requisitos que descartan modelos: qué entra y qué sale, idiomas, longitud, Región y licencia.',
        en: 'Turn a task into requirements that rule models out: what goes in and comes out, languages, length, Region and license.',
      },
      tasks: ['2.2', '3.1'],
      sections: ['what-goes-in', 'four-jobs'],
    },
    {
      id: 'compare-models',
      text: {
        es: 'Comparar modelos por calidad, costo, latencia, tamaño y complejidad.',
        en: 'Compare models on quality, cost, latency, size and complexity.',
      },
      tasks: ['2.2', '3.1'],
      sections: ['size-cost-latency', 'four-jobs'],
    },
    {
      id: 'weigh-customization-and-caching',
      text: {
        es: 'Explicar cuándo la personalización y la caché de prompts cambian la elección.',
        en: 'Explain when customization and prompt caching change the choice.',
      },
      tasks: ['3.1'],
      sections: ['change-and-reuse'],
    },
    {
      id: 'choose-for-a-case',
      text: {
        es: 'Elegir un modelo para un caso y decir qué requisito lo decidió.',
        en: 'Choose a model for a case and say which requirement decided it.',
      },
      tasks: ['2.2', '3.1'],
      sections: ['shortlist-and-test', 'four-jobs'],
    },
  ],
  sections: [
    {
      id: 'four-jobs',
      title: {
        es: 'Cuatro tareas de una misma empresa piden modelos distintos',
        en: 'Four jobs in one company call for different models',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Yaritza Batista eligió el modelo más grande que encontró para el chat de clientes de Rueda Istmo, su empresa de alquiler de autos en Ciudad de Panamá. Le pareció lo más seguro. Cada respuesta tardaba casi tres segundos en empezar, muchos clientes cerraban el chat antes de leerla y la cuenta del mes llegó a 300 dólares.',
            en: 'Yaritza Batista chose the largest model she could find for the customer chat at Rueda Istmo, her car rental company in Panama City, Panama. It seemed like the safe choice. Each answer took almost three seconds to start, many customers closed the chat before reading it, and the month’s bill came to $300.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Ahora tiene cuatro trabajos para la IA: contestar el chat, resumir las opiniones de los clientes por la noche, leer las fotos de los autos devueltos y revisar el contrato de la flota, que tiene 400 páginas. También tiene cuatro candidatos. El más grande es Cóndor, el que ya usó, y el más pequeño es Colibrí. Los cuatro responden en español. Los nombres y las cifras son inventados.',
            en: 'She now has four jobs for AI: answering the chat, summing up customer reviews overnight, reading the photos of returned cars, and reviewing the fleet contract, which is 400 pages long. She also has four candidates. The largest is Cóndor, the one she already used, and the smallest is Colibrí. All four answer in Spanish. The names and figures are invented.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'En el laboratorio, cada modelo tiene una calidad de 0 a 100 y una barra con su costo: el de un mes o, en el contrato, el de una sola vez. Ese costo sale de los tokens, las piezas de texto que el modelo lee o escribe en cada trabajo.',
            en: 'In the lab, each model has a quality score from 0 to 100 and a bar that shows its cost: for a month or, with the contract, for a single time. That cost comes from the tokens, the pieces of text the model reads or writes in each job.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Lea qué pide cada trabajo, active esos requisitos, suba la calidad mínima hasta la cifra que pide y mire quién queda afuera y por qué. Después marque un modelo y presione «Elegir». Deje apagado «Guardar en caché lo repetido», que verá más adelante. ¿Gana siempre el mismo modelo?',
            en: 'Read what each job asks for, turn on those requirements, raise the minimum quality to the number it gives, and see who is ruled out and why. Then select a model and press “Choose”. Leave “Cache the repeated part” off, because you’ll get to it later in the lesson. Does the same model win every time?',
          },
        },
        {
          kind: 'lab',
          lab: {
            id: 'model-picker',
            measure: 'cost',
            features: [
              {
                id: 'photos',
                label: {
                  es: 'Lee fotos',
                  en: 'Reads photos',
                },
                missing: {
                  es: 'No lee fotos',
                  en: 'Does not read photos',
                },
              },
              {
                id: 'english',
                label: {
                  es: 'Responde en inglés',
                  en: 'Answers in English',
                },
                missing: {
                  es: 'No responde en inglés',
                  en: 'Does not answer in English',
                },
              },
              {
                id: 'portuguese',
                label: {
                  es: 'Responde en portugués',
                  en: 'Answers in Portuguese',
                },
                missing: {
                  es: 'No responde en portugués',
                  en: 'Does not answer in Portuguese',
                },
              },
            ],
            candidates: [
              {
                id: 'condor',
                name: {
                  es: 'Cóndor',
                  en: 'Cóndor',
                },
                has: ['photos', 'english', 'portuguese'],
                quality: 94,
                context: 1000000,
                seconds: 2.8,
                price: {
                  input: 3,
                  output: 15,
                  cached: 0.3,
                },
              },
              {
                id: 'vicuna',
                name: {
                  es: 'Vicuña',
                  en: 'Vicuña',
                },
                has: ['photos', 'english', 'portuguese'],
                quality: 88,
                context: 300000,
                seconds: 1.1,
                price: {
                  input: 0.6,
                  output: 3,
                  cached: 0.06,
                },
              },
              {
                id: 'puma',
                name: {
                  es: 'Puma',
                  en: 'Puma',
                },
                has: ['english'],
                quality: 86,
                context: 1000000,
                seconds: 0.9,
                price: {
                  input: 0.3,
                  output: 1.2,
                  cached: 0.03,
                },
              },
              {
                id: 'colibri',
                name: {
                  es: 'Colibrí',
                  en: 'Colibrí',
                },
                has: ['english', 'portuguese'],
                quality: 79,
                context: 128000,
                seconds: 0.4,
                price: {
                  input: 0.05,
                  output: 0.2,
                },
              },
            ],
            jobs: [
              {
                id: 'chat',
                label: {
                  es: 'Chat en vivo',
                  en: 'Live chat',
                },
                text: {
                  es: '40,000 mensajes al mes en español, inglés y portugués. La respuesta tiene que empezar antes de 1.5 segundos. Con una calidad de 75 alcanza.',
                  en: '40,000 messages a month in Spanish, English and Portuguese. The answer has to start within 1.5 seconds. A quality of 75 is enough.',
                },
                load: {
                  requests: 40000,
                  fresh: 300,
                  repeated: 1200,
                  answer: 200,
                },
                needs: {
                  features: ['english', 'portuguese'],
                  quality: 75,
                  seconds: 1.5,
                },
                why: {
                  es: 'Colibrí cumple todo y cuesta menos de 5 dólares al mes.',
                  en: 'Colibrí meets every need and costs less than $5 a month.',
                },
              },
              {
                id: 'reviews',
                label: {
                  es: 'Opiniones de noche',
                  en: 'Reviews overnight',
                },
                text: {
                  es: 'Resumir 2,000 opiniones al mes en español, inglés y portugués, con la oficina cerrada. Con una calidad de 75 alcanza.',
                  en: 'Sum up 2,000 reviews a month in Spanish, English and Portuguese while the office is closed. A quality of 75 is enough.',
                },
                load: {
                  requests: 2000,
                  fresh: 300,
                  answer: 60,
                },
                needs: {
                  features: ['english', 'portuguese'],
                  quality: 75,
                },
                why: {
                  es: 'Nadie espera, así que la velocidad no cuenta. Gana el más barato de los que saben portugués.',
                  en: 'Nobody is waiting, so speed does not count. The cheapest one that knows Portuguese wins.',
                },
              },
              {
                id: 'photos',
                label: {
                  es: 'Fotos de devolución',
                  en: 'Photos of returned cars',
                },
                text: {
                  es: 'Leer 3,000 fotos al mes y anotar los golpes. Un error cuesta una discusión con el cliente. La calidad mínima es 85.',
                  en: 'Read 3,000 photos a month and note the dents. A mistake costs an argument with the customer. The minimum quality is 85.',
                },
                load: {
                  requests: 3000,
                  fresh: 1600,
                  answer: 100,
                },
                needs: {
                  features: ['photos'],
                  quality: 85,
                },
                why: {
                  es: 'Solo dos modelos leen fotos, y Vicuña llega a la calidad pedida por mucho menos.',
                  en: 'Only two models read photos, and Vicuña reaches the required quality for much less.',
                },
              },
              {
                id: 'contract',
                label: {
                  es: 'Contrato de la flota',
                  en: 'Fleet contract',
                },
                text: {
                  es: 'Revisar un contrato de 400 páginas, unos 240,000 tokens, sin dejar pasar una cláusula. La calidad mínima es 92.',
                  en: 'Review a 400-page contract, about 240,000 tokens, without missing a clause. The minimum quality is 92.',
                },
                load: {
                  requests: 1,
                  fresh: 240000,
                  answer: 3000,
                },
                needs: {
                  features: [],
                  quality: 92,
                  context: 243000,
                },
                why: {
                  es: 'El contrato entra completo y la calidad manda. Es una sola vez, y cuesta menos de un dólar.',
                  en: 'The contract fits whole and quality decides. It happens once and costs less than a dollar.',
                },
              },
            ],
            finding: {
              es: 'Los mismos cuatro modelos dieron ganadores distintos. En dos trabajos, el más barato de todos no cumplía los requisitos.',
              en: 'The same four models gave different winners. In two jobs, the cheapest of all didn’t meet the requirements.',
            },
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Cóndor, el de mejor calidad, solo ganó en el contrato. Para el chat y las opiniones alcanzó con Colibrí. El chat costaría 4.60 dólares al mes en lugar de 300, y cada respuesta empezaría en 0.4 segundos. Colibrí no lee fotos, y en ese trabajo ganó Vicuña, que cuesta menos que Cóndor.',
            en: 'Cóndor, the one with the best quality, won only the contract. For the chat and the reviews, Colibrí was enough. The chat would cost $4.60 a month instead of $300, and each answer would start in 0.4 seconds. Colibrí doesn’t read photos, and that job went to Vicuña, which costs less than Cóndor.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Colibrí era el más barato en los cuatro trabajos, y en dos quedó afuera. Por eso, compare el costo al final, entre los modelos que pueden hacer la tarea.',
            en: 'Colibrí was the cheapest in all four jobs, and in two of them it was ruled out. So compare cost last, among the models that can do the job.',
          },
        },
      ],
    },
    {
      id: 'what-goes-in',
      title: {
        es: 'Primero, descarte los modelos que no pueden hacer la tarea',
        en: 'First, rule out the models that can’t do the job',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Hay requisitos que se contestan con un sí o un no, y la documentación de cada modelo suele traer la respuesta. El primero es la [[modality|modalidad]] (modality): qué tipos de datos recibe el modelo y cuáles entrega. Para leer las fotos de los autos hace falta un modelo multimodal (multimodal model), que recibe o produce más de un tipo de datos, como texto e imágenes.[^dev-experimenting-model-selection]',
            en: 'Some requirements have a yes or no answer, and each model’s documentation usually gives it. The first is [[modality|modality]] (modalidad): which types of data the model takes in and which it returns. Reading the photos of the cars takes a multimodal model (modelo multimodal), one that takes in or produces more than one type of data, such as text and images.[^dev-experimenting-model-selection]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Otro es la [[input-output-length|longitud de entrada y salida]] (input and output length). Yaritza quiere enviar el contrato completo, unos 240,000 tokens, en una sola solicitud (request), que es cada envío al modelo. La revisión ocupará hasta 3,000 más. Las dos cosas tienen que caber en la ventana de contexto (context window), la cantidad máxima de tokens que un modelo puede tener en cuenta a la vez. La de Colibrí es de 128,000, y el contrato no cabe. La respuesta suele tener además su propio máximo.',
            en: 'Another is [[input-output-length|input and output length]] (longitud de entrada y salida). Yaritza wants to send the whole contract, about 240,000 tokens, in a single request (solicitud), which is everything sent to the model in one go. The review will take up to 3,000 more. Both have to fit in the context window (ventana de contexto), the most tokens a model can take into account at one time. Colibrí’s is 128,000, so the contract doesn’t fit. The answer usually has a maximum of its own as well.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El 15 de diciembre de 2026, por ejemplo, la página del modelo Amazon Nova 2 Lite decía que recibe texto, imágenes y video, entrega solo texto, tiene una ventana de 1 millón de tokens y escribe hasta 64K (K quiere decir mil) por respuesta.[^model-card-amazon-nova-2-lite] Con eso, Yaritza ya sabe que el modelo recibe sus fotos. Para saber si las lee bien, tiene que probarlo.',
            en: 'On December 15, 2026, for example, the page for the model Amazon Nova 2 Lite said that it takes in text, images and video, returns only text, has a window of 1 million tokens, and writes up to 64K per answer (K means thousand).[^model-card-amazon-nova-2-lite] From that, Yaritza knows the model takes in her photos. To find out whether it reads them well, she has to test it.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El lugar donde se procesan los datos también puede descartar un modelo. Una Región de AWS (AWS Region) es una zona del mundo donde AWS tiene centros de datos, y no todas tienen los mismos modelos. Tampoco basta con que un modelo aparezca en la suya: por la ruta global, la solicitud puede procesarse en otro continente.[^bedrock-regional-availability]',
            en: 'Where the data is processed can rule a model out too. An AWS Region (Región de AWS) is an area of the world where AWS has data centers, and not all of them have the same models. It isn’t enough for a model to appear in yours, either: through the global route, the request may be processed on another continent.[^bedrock-regional-availability]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La licencia (license) es el texto que dice qué puede hacer usted con un modelo, y cambia de un modelo a otro.[^jumpstart-model-sources] La Región y la licencia son parte del cumplimiento (compliance), que es respetar la ley y los contratos. La guía del examen lo nombra junto con los tipos de modelo, las capacidades (capabilities), que son lo que el modelo sabe hacer, y las restricciones (constraints), los límites que pone su caso.[^aif-c01-domain-2]',
            en: 'The license (licencia) is the text that says what you may do with a model, and it changes from one model to another.[^jumpstart-model-sources] The Region and the license are part of compliance (cumplimiento), which means following the law and honoring your contracts. The exam guide lists it along with model types, capabilities (what the model can do) and constraints (the limits your case sets).[^aif-c01-domain-2]',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Seis preguntas que descartan modelos',
            en: 'Six questions that rule models out',
          },
          columns: [
            { es: 'Requisito', en: 'Requirement' },
            { es: 'Qué preguntar', en: 'What to ask' },
            {
              es: 'Qué modelos descarta en Rueda Istmo',
              en: 'Which models it rules out at Rueda Istmo',
            },
          ],
          rows: [
            [
              { es: 'Tipo de modelo (model type)', en: 'Model type' },
              {
                es: '¿Es de lenguaje, de difusión o de embeddings?',
                en: 'Is it a language, diffusion or embedding model?',
              },
              {
                es: 'Los de difusión y los de embeddings, que no entregan texto',
                en: 'Diffusion and embedding models, which don’t return text',
              },
            ],
            [
              { es: 'Modalidad', en: 'Modality' },
              {
                es: '¿Recibe lo que tengo y entrega lo que necesito?',
                en: 'Does it take in what I have and return what I need?',
              },
              {
                es: 'Puma y Colibrí: son de lenguaje, pero no reciben fotos',
                en: 'Puma and Colibrí: they are language models, but they don’t take in photos',
              },
            ],
            [
              { es: 'Idiomas (multilingual)', en: 'Languages' },
              {
                es: '¿Trabaja en todos los idiomas de mis clientes?',
                en: 'Does it work in all my customers’ languages?',
              },
              {
                es: 'Puma, para el chat y las opiniones',
                en: 'Puma, for the chat and the reviews',
              },
            ],
            [
              { es: 'Longitud', en: 'Length' },
              {
                es: '¿Cabe todo, también la respuesta?',
                en: 'Does everything fit, the answer included?',
              },
              {
                es: 'Colibrí, para el contrato',
                en: 'Colibrí, for the contract',
              },
            ],
            [
              { es: 'Región', en: 'Region' },
              {
                es: '¿Procesa los datos solo en las Regiones que puedo usar?',
                en: 'Does it process the data only in the Regions I am allowed to use?',
              },
              {
                es: 'Los que pueden procesarlos en una Región que los contratos de la empresa no permiten',
                en: 'Those that may process it in a Region the company’s contracts don’t allow',
              },
            ],
            [
              { es: 'Licencia', en: 'License' },
              { es: '¿Me permite usarlo así?', en: 'May I use it this way?' },
              {
                es: 'Los que solo se pueden usar para investigar',
                en: 'Those that may be used only for research',
              },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'careful',
          title: {
            es: 'Admitir un idioma no es dominarlo',
            en: 'Supporting a language isn’t mastering it',
          },
          body: {
            es: 'En la primera generación de Amazon Nova, los modelos Micro, Lite, Pro y Premier admitían más de 200 idiomas y estaban optimizados para 15, entre ellos el español, el inglés y el portugués (leído el 15 de diciembre de 2026).[^what-is-nova] Un modelo que escribe bien en inglés puede fallar más en otro idioma. Pruébelo con mensajes reales de sus clientes.',
            en: 'In the first generation of Amazon Nova, the Micro, Lite, Pro and Premier models supported more than 200 languages and were optimized for 15, including Spanish, English and Portuguese (read on December 15, 2026).[^what-is-nova] A model that writes well in English may not do as well in another language. Test it with real messages from your customers.',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-old-deeds',
            type: 'single',
            objective: 'set-requirements',
            prompt: {
              es: 'Una notaría quiere enviarle a un modelo fotos de escrituras antiguas en francés y recibir, en un solo paso, un resumen escrito en español. Nadie espera el resumen en el momento. ¿Qué modelo puede descartar con solo leer su página?',
              en: 'A law office wants to send a model photos of old property deeds in French and get back, in a single step, a written summary in English. Nobody is waiting for the summary. Which model can it rule out just by reading the model’s page?',
            },
            options: [
              {
                id: 'text-in',
                text: {
                  es: 'Uno que recibe texto y entrega texto, en los dos idiomas',
                  en: 'One that takes in text and returns text, in both languages',
                },
                correct: true,
                why: {
                  es: 'Las escrituras llegan como fotos, y este modelo no las recibe. Saber los dos idiomas no lo arregla.',
                  en: 'The deeds arrive as photos, and this model doesn’t take them in. Knowing both languages doesn’t fix that.',
                },
              },
              {
                id: 'text-out',
                text: {
                  es: 'Uno que recibe texto e imágenes, y que entrega solamente texto',
                  en: 'One that takes in text and images, and returns nothing but text',
                },
                correct: false,
                why: {
                  es: 'El resumen es texto, así que no hace falta que entregue imágenes. Lo necesario es que reciba las fotos.',
                  en: 'The summary is text, so the model doesn’t need to return images. What it needs is to take in the photos.',
                },
              },
              {
                id: 'slow-start',
                text: {
                  es: 'Uno que lee fotos en francés y tarda tres segundos en empezar',
                  en: 'One that reads photos in French and takes three seconds to start',
                },
                correct: false,
                why: {
                  es: 'Nadie está mirando la pantalla. Esos tres segundos descartarían al modelo en un chat, y aquí no molestan.',
                  en: 'Nobody is watching the screen. Those three seconds would rule the model out in a chat, and here they do no harm.',
                },
              },
              {
                id: 'higher-price',
                text: {
                  es: 'Uno que lee fotos en francés y cobra más por token que los demás',
                  en: 'One that reads photos in French and charges more per token than the rest',
                },
                correct: false,
                why: {
                  es: 'El precio se compara después, entre los que pueden hacer la tarea. Para unas pocas escrituras, la diferencia puede ser mínima.',
                  en: 'Price comes later, among the models that can do the job. For a few deeds, the difference may be tiny.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'size-cost-latency',
      title: {
        es: 'Un modelo más grande puede costar más y tardar más',
        en: 'A larger model can cost more and take longer',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Dos modelos cumplían todo lo que pedía el chat: Colibrí y Vicuña, que es más grande. El [[model-size|tamaño del modelo]] (model size) es la cantidad de parámetros que tiene, los números que ajustó durante su entrenamiento. Uno más grande suele poder con más tareas. También necesita más cómputo, así que puede costar más y responder más despacio.[^beyond-the-basics-a-comprehensive-foundation-model-selection]',
            en: 'Two models met everything the chat asked for: Colibrí, and Vicuña, which is larger. [[model-size|Model size]] (tamaño del modelo) is how many parameters a model has, the numbers it adjusted during training. A larger one can usually handle more tasks. It also needs more computing power, so it may cost more and respond more slowly.[^beyond-the-basics-a-comprehensive-foundation-model-selection]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Aun así, con un buen prompt (el texto que recibe el modelo), uno pequeño a veces hace mejor una tarea concreta que uno grande.[^dev-experimenting-model-selection] Si el pequeño llega a la calidad mínima que usted fijó, alcanza.',
            en: 'Even so, with a good prompt (the text a model receives), a small model sometimes does a specific task better than a large one.[^dev-experimenting-model-selection] If the small one reaches the minimum quality you set, it is enough.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La guía del examen nombra también la [[model-complexity|complejidad del modelo]] (model complexity), sin definirla.[^aif-c01-domain-2][^aif-c01-domain-3] Ya vio la palabra con el sobreajuste (overfitting): ahí, un modelo más complejo puede seguir más detalles de sus ejemplos.[^what-is-overfitting] Aquí, al elegir un modelo fundacional (foundation model), es cuánto puede manejar el modelo: con cuántos tipos de datos trabaja y si razona por pasos antes de responder. Razonar así suele ayudar con un problema de varias partes, como comparar dos cláusulas del contrato. A cambio, el modelo tarda más y genera más tokens. Para decir a qué hora abre la oficina no hace falta.[^bedrock-model-reasoning]',
            en: 'The exam guide also names [[model-complexity|model complexity]] (complejidad del modelo), without defining it.[^aif-c01-domain-2][^aif-c01-domain-3] You’ve met the word before, with overfitting (sobreajuste): there, a more complex model can follow more of the details in its examples.[^what-is-overfitting] Here, when you choose a foundation model (modelo fundacional), it is how much the model can handle: how many types of data it works with, and whether it reasons step by step before answering. Reasoning that way often helps with a problem that has several parts, such as comparing two clauses of the contract. But the model takes longer and generates more tokens. Saying when the office opens doesn’t call for it.[^bedrock-model-reasoning]',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Qué comparar entre los modelos que quedan',
            en: 'What to compare among the models left',
          },
          columns: [
            { es: 'Factor', en: 'Factor' },
            { es: 'Qué preguntar', en: 'What to ask' },
            { es: 'Quién lo nota', en: 'Who feels it' },
          ],
          rows: [
            [
              { es: 'Rendimiento (performance)', en: 'Performance' },
              {
                es: '¿Qué calidad mínima pide la tarea?',
                en: 'What minimum quality does the task call for?',
              },
              {
                es: 'El cliente que recibe una respuesta equivocada',
                en: 'The customer who gets a wrong answer',
              },
            ],
            [
              { es: 'Costo', en: 'Cost' },
              {
                es: '¿Cuánto suma un mes de mi tarea?',
                en: 'What does a month of my task add up to?',
              },
              {
                es: 'Yaritza, cuando llega la cuenta',
                en: 'Yaritza, when the bill comes',
              },
            ],
            [
              { es: 'Latencia (latency)', en: 'Latency' },
              {
                es: '¿Cuánto puede esperar quien pregunta?',
                en: 'How long can the person asking wait?',
              },
              {
                es: 'El cliente del chat. De noche, nadie',
                en: 'The customer in the chat. Overnight, nobody',
              },
            ],
            [
              { es: 'Complejidad', en: 'Complexity' },
              {
                es: '¿La tarea tiene varias partes que resolver?',
                en: 'Does the task have several parts to work out?',
              },
              {
                es: 'Quien paga por pasos que no hacían falta',
                en: 'Whoever pays for steps that weren’t needed',
              },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'exam',
          title: {
            es: 'La guía en español dice «desempeño» y «multilingüismo»',
            en: 'The Spanish exam guide says “desempeño” and “multilingüismo”',
          },
          body: {
            es: 'La guía del examen en español llama «requisitos de desempeño» al rendimiento que pide la tarea[^aif-c01-domain-2-es] y «multilingüismo» a trabajar en varios idiomas.[^aif-c01-domain-3-es]',
            en: 'The Spanish exam guide calls performance requirements “requisitos de desempeño”[^aif-c01-domain-2-es] and working in several languages “multilingüismo”.[^aif-c01-domain-3-es]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La latencia es el tiempo que pasa entre la solicitud y la respuesta. En el chat, la respuesta tiene que empezar en 1.5 segundos como máximo, y por eso Cóndor quedó afuera. Con las opiniones de la noche da lo mismo, siempre que el trabajo termine antes de abrir la oficina.',
            en: 'Latency (latencia) is the time between the request and the answer. In the chat, the answer has to start within 1.5 seconds, and that ruled Cóndor out. With the overnight reviews it makes no difference, as long as the work is done before the office opens.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'No confunda el precio por token con el costo de la tarea. Usted paga los tokens de entrada, que son los que el modelo recibe, y los de salida, que son los que genera. Si un modelo cobra la mitad por cada token de salida y genera el triple, porque razona antes de responder, esa respuesta sale más cara.',
            en: 'Don’t confuse the price per token with the cost of the task. You pay for input tokens, the ones the model receives, and for output tokens, the ones it generates. If a model charges half as much per output token and generates three times as many, because it reasons before answering, that answer costs more.',
          },
        },
        {
          kind: 'callout',
          tone: 'careful',
          title: {
            es: 'El primer lugar de un ranking no decide por usted',
            en: 'First place in a ranking doesn’t decide for you',
          },
          body: {
            es: 'Un ranking público ordena los modelos según qué tan bien contestan preguntas de otras personas, y sirve para encontrar candidatos. El rendimiento de un modelo cambia mucho de un campo a otro, así que mídalo con casos de su propia tarea.[^beyond-the-basics-a-comprehensive-foundation-model-selection]',
            en: 'A public ranking orders models by how well they answer other people’s questions, and it helps you find candidates. A model’s performance varies a lot from one field to another, so measure it on cases from your own task.[^beyond-the-basics-a-comprehensive-foundation-model-selection]',
          },
        },
      ],
    },
    {
      id: 'change-and-reuse',
      title: {
        es: 'Compruebe si puede adaptar el modelo y reutilizar parte del prompt',
        en: 'Check whether you can adapt the model and reuse part of the prompt',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'El taller de Rueda Istmo anota los daños de cada auto con claves propias, como «P2» para una puerta rayada. Yaritza pone primero la lista de claves en el prompt. Si eso no bastara, haría falta la personalización del modelo (model customization). En Amazon Bedrock, el servicio de AWS que da acceso a modelos de varias empresas, eso es entrenarlo un poco más con datos propios.[^bedrock-custom-models]',
            en: 'Rueda Istmo’s repair shop records the damage to each car with codes of its own, such as “P2” for a scratched door. Yaritza starts by putting the list of codes in the prompt. If that weren’t enough, she would need model customization (personalización del modelo). In Amazon Bedrock, the AWS service that gives access to models from several companies, that means training the model a little more on your own data.[^bedrock-custom-models]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'No todos los modelos la admiten. En la primera generación de Amazon Nova, Micro, Lite y Pro la admitían, y Premier, el más capaz, no (leído el 15 de diciembre de 2026).[^what-is-nova] Si cree que la va a necesitar, compruébelo antes de elegir.',
            en: 'Not every model supports it. In the first generation of Amazon Nova, Micro, Lite and Pro did, and Premier, the most capable one, didn’t (read on December 15, 2026).[^what-is-nova] If you think you’ll need it, check before you choose.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El chat también cambia. Ahora va a explicar qué cubre cada seguro. Un error ahí puede costar miles de dólares, y Yaritza sube la calidad mínima de 75 a 85. Colibrí, con 79, queda afuera. Puma no responde en portugués y Cóndor tarda demasiado, así que solo pasa Vicuña, que cuesta 60 dólares al mes.',
            en: 'The chat changes too. Now it is going to explain what each insurance policy covers. A mistake there can cost thousands of dollars, so Yaritza raises the minimum quality from 75 to 85. Colibrí, with 79, is ruled out. Puma doesn’t answer in Portuguese and Cóndor takes too long, so only Vicuña passes, at $60 a month.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'De los 1,500 tokens que recibe el modelo en cada mensaje, 1,200 son las mismas reglas. Con el almacenamiento en caché de prompts (prompt caching), el modelo reutiliza el comienzo de un prompt que se repite. Leerlo de la caché cuesta menos y la respuesta puede empezar antes, pero no todos los modelos lo admiten.[^bedrock-prompt-caching] A Yaritza también le ofrecen Tucán, un modelo que no está en el laboratorio y que no admite la caché. En el papel cumple lo mismo que Vicuña, y cobra menos por token.',
            en: 'Of the 1,500 tokens the model receives with each message, 1,200 are the same rules. With prompt caching (almacenamiento en caché de prompts), the model reuses the start of a prompt that repeats. Reading it from the cache costs less and the answer may start sooner, but not every model supports it.[^bedrock-prompt-caching] Yaritza has also been offered Tucán, a model that isn’t in the lab and doesn’t support caching. On paper it meets the same needs as Vicuña, and it charges less per token.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Un mes del chat, en dólares (precios inventados)',
            en: 'A month of the chat, in dollars (invented prices)',
          },
          columns: [
            { es: 'Modelo', en: 'Model' },
            { es: 'Sin caché', en: 'Without the cache' },
            { es: 'Con caché', en: 'With the cache' },
          ],
          rows: [
            [
              { es: 'Vicuña', en: 'Vicuña' },
              { es: '60.00', en: '60.00' },
              { es: '34.08', en: '34.08' },
            ],
            [
              { es: 'Tucán', en: 'Tucán' },
              { es: '49.20', en: '49.20' },
              { es: 'No la admite', en: 'Not supported' },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Sin la caché, Tucán sale más barato. Con ella gana Vicuña. Vuelva al laboratorio y abra «Chat en vivo». Con sus requisitos activados, suba la calidad mínima a 85 y active «Guardar en caché lo repetido». Queda solo Vicuña, y su costo baja de 60 a 34.08 dólares al mes. Esta vez no presione «Elegir», porque el trabajo del laboratorio sigue pidiendo 75.',
            en: 'Without the cache, Tucán is cheaper. With it, Vicuña wins. Go back to the lab and open “Live chat”. With its requirements on, raise the minimum quality to 85 and turn on “Cache the repeated part”. Only Vicuña is left, and its cost goes from $60 to $34.08 a month. Don’t press “Choose” this time, because the job in the lab still asks for 75.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Esos 34.08 dólares son el mejor caso, porque AWS no garantiza que cada solicitud encuentre las reglas guardadas. Lo guardado se borra después de un rato sin uso, y en algunos modelos guardarlo cuesta más que la entrada normal.[^bedrock-prompt-caching] La caché guarda el comienzo del prompt y no las respuestas: el modelo escribe cada una de nuevo, y usted la paga.',
            en: 'That $34.08 is the best case, because AWS doesn’t guarantee that every request will find the saved rules. What is saved gets deleted after a while without use, and with some models saving it costs more than normal input.[^bedrock-prompt-caching] The cache keeps the start of the prompt and not the answers: the model writes each one from scratch, and you pay for it.',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-phone-company',
            type: 'single',
            objective: 'weigh-customization-and-caching',
            prompt: {
              es: 'El asistente de una telefónica envía en cada solicitud los mismos 9,000 tokens de reglas y 1,000 tokens nuevos. Dos modelos pasaron sus pruebas, y sus respuestas cuestan lo mismo. El modelo A cobra 1 dólar por millón de tokens de entrada y no admite la caché. El modelo B cobra 1.20, y 0.12 por los tokens que lee de la caché. Si casi siempre encuentra las reglas guardadas, ¿cuál sale más barato?',
              en: 'A phone company’s assistant sends the same 9,000 tokens of rules and 1,000 new tokens with every request. Two models passed its tests, and their answers cost the same. Model A charges $1 per million input tokens and doesn’t support caching. Model B charges $1.20, and $0.12 for tokens it reads from the cache. If it almost always finds the saved rules, which one is cheaper?',
            },
            options: [
              {
                id: 'b-reads-rules',
                text: {
                  es: 'El B, porque lee de la caché la mayor parte de cada prompt.',
                  en: 'B, because it reads most of each prompt from the cache.',
                },
                correct: true,
                why: {
                  es: 'Con A, la entrada de cada solicitud cuesta 0.0100 dólares. Con B, unos 0.0023: 0.0012 por lo nuevo y 0.0011 por las reglas.',
                  en: 'With A, the input of each request costs $0.0100. With B it costs about $0.0023: $0.0012 for the new part and $0.0011 for the rules.',
                },
              },
              {
                id: 'a-lower-price',
                text: {
                  es: 'El A, porque su precio por token de entrada es más bajo.',
                  en: 'A, because its price per input token is lower.',
                },
                correct: false,
                why: {
                  es: 'Sería así si todo el prompt fuera nuevo. Aquí, nueve de cada diez tokens se repiten, y B los cobra a la décima parte.',
                  en: 'It would be if the whole prompt were new. Here nine out of ten tokens repeat, and B charges a tenth of its price for them.',
                },
              },
              {
                id: 'b-keeps-answers',
                text: {
                  es: 'El B, porque guarda las respuestas y las entrega gratis después.',
                  en: 'B, because it saves the answers and hands them out free later.',
                },
                correct: false,
                why: {
                  es: 'B es el más barato por otra razón. La caché guarda el comienzo del prompt, y cada respuesta se escribe y se paga de nuevo.',
                  en: 'B is cheaper for another reason. The cache keeps the start of the prompt, and each answer is written and paid for again.',
                },
              },
              {
                id: 'same-answers',
                text: {
                  es: 'Los dos igual, porque las respuestas cuestan lo mismo.',
                  en: 'Both the same, because the answers cost the same.',
                },
                correct: false,
                why: {
                  es: 'La salida empata, y entonces decide la entrada. Son 10,000 tokens en cada solicitud.',
                  en: 'The output is a tie, so the input decides. That is 10,000 tokens in every request.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'shortlist-and-test',
      title: {
        es: 'Con dos o tres candidatos, pruebe con sus propios casos',
        en: 'With two or three candidates left, test with your own cases',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'En el laboratorio, la calidad de cada modelo ya venía escrita. Fuera de ahí cambia con la tarea, y esa cifra la consigue usted: envía los mismos casos a cada candidato y cuenta cuántas respuestas sirven. Como cuesta trabajo, conviene llegar a la prueba con pocos modelos. AWS propone un orden parecido a este:[^beyond-the-basics-a-comprehensive-foundation-model-selection]',
            en: 'In the lab, each model’s quality was already written down. Outside it, quality changes with the task, and you have to get the figure yourself: send the same cases to each candidate and count how many answers are good enough. That takes work, so it helps to reach the test with only a few models. AWS suggests an order much like this one:[^beyond-the-basics-a-comprehensive-foundation-model-selection]',
          },
        },
        {
          kind: 'list',
          ordered: true,
          items: [
            {
              es: '**Escriba los requisitos:** qué entra y qué sale, idiomas, longitud, espera máxima, calidad mínima y gasto máximo.',
              en: '**Write down the requirements:** what goes in and comes out, languages, length, longest wait, minimum quality and budget.',
            },
            {
              es: '**Descarte** los que no cumplen, con la documentación de cada modelo, hasta quedarse con unos pocos. Empiece por lo que no puede cambiar, como la Región que su contrato exige.',
              en: '**Rule out** the ones that don’t meet them, using each model’s documentation, until only a few are left. Start with what can’t change, such as the Region your contract requires.',
            },
            {
              es: '**Pruebe** esos candidatos con casos de su tarea, también los difíciles, y mida la calidad, la espera y los tokens.',
              en: '**Test** those candidates on cases from your task, hard ones included, and measure quality, wait and tokens.',
            },
            {
              es: '**Elija** el de menor costo entre los que cumplen todo.',
              en: '**Choose** the one with the lowest cost among those that meet everything.',
            },
            {
              es: '**Vuelva a revisar** cuando cambie la tarea, aparezca otro modelo o AWS anuncie el retiro del suyo.[^bedrock-model-lifecycle] En Amazon Bedrock puede pasar a muchos otros modelos sin rehacer la aplicación,[^bedrock-converse] pero la prueba hay que repetirla.',
              en: '**Look again** when the task changes, another model appears, or AWS announces that yours will be retired.[^bedrock-model-lifecycle] On Amazon Bedrock you can move to many other models without rebuilding the application,[^bedrock-converse] but the test has to be repeated.',
            },
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Yaritza reúne 60 mensajes reales, 20 en cada idioma, y se los envía a Vicuña y a Tucán. En portugués, Tucán se equivoca en lo que cubre el seguro en 6 de los 20, así que queda afuera. Vicuña pasa la prueba en los tres idiomas. Para las otras tres tareas prueba con opiniones, fotos y un contrato anterior, y los ganadores del laboratorio pasan. Así quedan las cuatro:',
            en: 'Yaritza gathers 60 real messages, 20 in each language, and sends them to Vicuña and Tucán. In Portuguese, Tucán is wrong about what the insurance covers in 6 of the 20 messages, so it is out. Vicuña passes the test in all three languages. For the other three jobs she tests with reviews, photos and an earlier contract, and the winners from the lab pass. The four jobs end up like this:',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Lo que eligió Yaritza y qué lo decidió',
            en: 'What Yaritza chose and what decided it',
          },
          columns: [
            { es: 'Tarea', en: 'Job' },
            { es: 'Modelo', en: 'Model' },
            { es: 'Qué lo decidió', en: 'What decided it' },
          ],
          rows: [
            [
              { es: 'Chat', en: 'Chat' },
              { es: 'Vicuña, con caché', en: 'Vicuña, with the cache' },
              {
                es: 'Una calidad de 85 en tres idiomas, sin hacer esperar',
                en: 'A quality of 85 in three languages, without a long wait',
              },
            ],
            [
              { es: 'Opiniones', en: 'Reviews' },
              { es: 'Colibrí', en: 'Colibrí' },
              {
                es: 'El costo, entre los que saben portugués',
                en: 'The cost, among those that know Portuguese',
              },
            ],
            [
              { es: 'Fotos', en: 'Photos' },
              { es: 'Vicuña', en: 'Vicuña' },
              {
                es: 'Leer imágenes, y después el costo',
                en: 'Reading images, and then the cost',
              },
            ],
            [
              { es: 'Contrato', en: 'Contract' },
              { es: 'Cóndor', en: 'Cóndor' },
              {
                es: 'Una calidad mínima de 92',
                en: 'A minimum quality of 92',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'El primer mes, el chat costó 37 dólares en lugar de 300. No bajó hasta 34.08 porque algunas solicitudes no encontraron las reglas en la caché. Las respuestas empiezan ahora en poco más de un segundo, y menos clientes cierran el chat antes de leerlas.',
            en: 'In its first month the chat cost $37 instead of $300. It didn’t get down to $34.08 because some requests didn’t find the rules in the cache. Answers now start in just over a second, and fewer customers close the chat before reading them.',
          },
        },
      ],
    },
  ],
  takeaways: [
    {
      es: 'Ningún modelo es el mejor para todo. Primero descarte los que no pueden hacer la tarea y después compare el costo de los que quedan.',
      en: 'No model is best at everything. First rule out the ones that can’t do the job, then compare the cost of the ones left.',
    },
    {
      es: 'La modalidad, los idiomas, la longitud de entrada y salida, la Región y la licencia pueden descartar un modelo antes de probarlo.',
      en: 'Modality, languages, input and output length, Region and license can rule a model out before you test it.',
    },
    {
      es: 'Un modelo más grande suele poder con más tareas, y puede costar más y tardar más. Si uno pequeño llega a la calidad mínima, alcanza.',
      en: 'A larger model can usually handle more tasks, and it may cost more and take longer. If a small one reaches the minimum quality, it is enough.',
    },
    {
      es: 'La latencia pesa cuando una persona espera. En un trabajo nocturno basta con que todo esté listo a tiempo.',
      en: 'Latency counts when a person is waiting. In overnight work, it is enough for everything to be ready on time.',
    },
    {
      es: 'La caché de prompts abarata el comienzo que se repite y puede cambiar qué modelo sale más barato. No guarda respuestas.',
      en: 'Prompt caching lowers the cost of the start that repeats, and it can change which model is cheaper. It doesn’t keep answers.',
    },
    {
      es: 'Si va a personalizar el modelo, compruebe antes que lo admita. Pruebe los finalistas con casos de su propia tarea.',
      en: 'If you are going to customize the model, check first that you can. Test the finalists on cases from your own task.',
    },
  ],
  terms: [
    {
      id: 'modality',
      term: { es: 'modalidad', en: 'modality' },
      definition: {
        es: 'Tipo de datos que un modelo recibe o entrega, como texto, imágenes, audio o video.',
        en: 'A type of data that a model takes in or returns, such as text, images, audio or video.',
      },
    },
    {
      id: 'input-output-length',
      term: {
        es: 'longitud de entrada y salida',
        en: 'input and output length',
      },
      definition: {
        es: 'Cuántos tokens recibe el modelo y cuántos escribe. Juntos tienen que caber en la ventana de contexto.',
        en: 'How many tokens the model receives and how many it writes. Together they have to fit in the context window.',
      },
    },
    {
      id: 'model-size',
      term: { es: 'tamaño del modelo', en: 'model size' },
      definition: {
        es: 'Cantidad de parámetros de un modelo, los números que ajustó durante su entrenamiento.',
        en: 'How many parameters a model has, the numbers it adjusted during training.',
      },
    },
    {
      id: 'model-complexity',
      term: { es: 'complejidad del modelo', en: 'model complexity' },
      definition: {
        es: 'Al elegir un modelo fundacional, cuánto puede manejar: con cuántos tipos de datos trabaja y si razona por pasos antes de responder.',
        en: 'When you choose a foundation model, how much it can handle: how many types of data it works with, and whether it reasons step by step before answering.',
      },
    },
  ],
  practice: [
    {
      id: 'practice-voice-notes',
      type: 'single',
      objective: 'set-requirements',
      prompt: {
        es: 'Elvira tiene una peluquería canina. Sus clientes le dejan notas de voz, y ella quiere que un modelo le devuelva por escrito el día y la hora de cada cita. ¿Qué debe buscar primero en la página de cada modelo?',
        en: 'Elvira runs a dog grooming shop. Her customers leave voice notes, and she wants a model to give her the day and time of each appointment in writing. What should she look for first on each model’s page?',
      },
      hint: {
        es: 'Anote qué entra y qué sale.',
        en: 'Note down what goes in and what comes out.',
      },
      options: [
        {
          id: 'audio-to-text',
          text: {
            es: 'Que reciba audio y entregue texto',
            en: 'That it takes in audio and returns text',
          },
          correct: true,
          why: {
            es: 'Es la modalidad que pide la tarea. Si un modelo no recibe audio, Elvira no necesita mirar su precio ni probarlo.',
            en: 'That is the modality the task calls for. If a model doesn’t take in audio, Elvira has no need to look at its price or test it.',
          },
        },
        {
          id: 'text-to-audio',
          text: {
            es: 'Que reciba texto y entregue audio',
            en: 'That it takes in text and returns audio',
          },
          correct: false,
          why: {
            es: 'Es el camino contrario, el de un modelo que lee en voz alta. Elvira ya tiene las voces y necesita las citas escritas.',
            en: 'That is the other direction, a model that reads aloud. Elvira already has the voices and needs the appointments in writing.',
          },
        },
        {
          id: 'largest-window',
          text: {
            es: 'Que tenga la ventana de contexto más grande',
            en: 'That it has the largest context window',
          },
          correct: false,
          why: {
            es: 'Una nota para pedir una cita es corta. La ventana decide cuando lo que se envía es largo, como el contrato de Yaritza.',
            en: 'A note asking for an appointment is short. The window decides when what you send is long, like Yaritza’s contract.',
          },
        },
        {
          id: 'newest',
          text: {
            es: 'Que sea el modelo más nuevo de su familia',
            en: 'That it is the newest model in its family',
          },
          correct: false,
          why: {
            es: 'La fecha no dice qué tipos de datos recibe. Un modelo recién salido puede trabajar solo con texto.',
            en: 'The date doesn’t say which types of data it takes in. A brand-new model may work only with text.',
          },
        },
      ],
    },
    {
      id: 'practice-two-policies',
      type: 'single',
      objective: 'set-requirements',
      prompt: {
        es: 'Félix vende seguros. En una sola solicitud quiere enviar dos pólizas de 90,000 tokens cada una, con una instrucción de una línea, y recibir una comparación de unos 5,000. ¿Cuál de estos modelos puede hacerlo?',
        en: 'Félix sells insurance. In a single request he wants to send two policies of 90,000 tokens each, with a one-line instruction, and get back a comparison of about 5,000. Which of these models can do it?',
      },
      hint: {
        es: 'Sume lo que entra y lo que sale. Después mire el máximo de la respuesta.',
        en: 'Add what goes in and what comes out. Then look at the maximum for the answer.',
      },
      options: [
        {
          id: 'window-200-output-8',
          text: {
            es: 'Ventana de 200,000 tokens y respuestas de hasta 8,000',
            en: 'A window of 200,000 tokens and answers of up to 8,000',
          },
          correct: true,
          why: {
            es: 'Las pólizas y la comparación suman unos 185,000 tokens, que caben en la ventana. Y los 5,000 de la respuesta están por debajo de su máximo.',
            en: 'The policies and the comparison add up to about 185,000 tokens, which fit in the window. And the 5,000 of the answer are under its maximum.',
          },
        },
        {
          id: 'window-182-output-10',
          text: {
            es: 'Ventana de 182,000 tokens y respuestas de hasta 10,000',
            en: 'A window of 182,000 tokens and answers of up to 10,000',
          },
          correct: false,
          why: {
            es: 'Las dos pólizas entran, pero quedan menos de 2,000 tokens para la comparación. La ventana se comparte entre lo que entra y lo que sale.',
            en: 'Both policies go in, but fewer than 2,000 tokens are left for the comparison. What goes in and what comes out share the window.',
          },
        },
        {
          id: 'window-200-output-4',
          text: {
            es: 'Ventana de 200,000 tokens y respuestas de hasta 4,000',
            en: 'A window of 200,000 tokens and answers of up to 4,000',
          },
          correct: false,
          why: {
            es: 'Todo cabe en la ventana, pero la comparación se cortaría a los 4,000 tokens. Son dos límites distintos, y hay que cumplir los dos.',
            en: 'Everything fits in the window, but the comparison would be cut off at 4,000 tokens. They are two separate limits, and both have to be met.',
          },
        },
        {
          id: 'window-128-output-16',
          text: {
            es: 'Ventana de 128,000 tokens y respuestas de hasta 16,000',
            en: 'A window of 128,000 tokens and answers of up to 16,000',
          },
          correct: false,
          why: {
            es: 'Una póliza entra y la segunda ya no cabe completa. Poder escribir respuestas más largas no agranda la ventana.',
            en: 'One policy goes in, and the second no longer fits whole. Being able to write longer answers doesn’t make the window bigger.',
          },
        },
      ],
    },
    {
      id: 'practice-bus-messages',
      type: 'single',
      objective: 'compare-models',
      prompt: {
        es: 'Una línea de buses separa los mensajes de sus pasajeros en queja, elogio u objeto perdido, y necesita acertar en 93 de cada 100. En su prueba, un modelo grande acertó en 97 de cada 100 y uno pequeño en 95, por la décima parte del costo. Eligió el pequeño. ¿Qué cambio haría que le conviniera el grande?',
        en: 'A bus line sorts its passengers’ messages into complaints, praise and lost items, and needs to get 93 out of every 100 right. In its test, a large model got 97 out of 100 right and a small one got 95, for a tenth of the cost. The bus line chose the small one. Which change would make the large one the better choice?',
      },
      hint: {
        es: 'Busque el cambio que deje afuera al modelo pequeño.',
        en: 'Look for the change that rules the small model out.',
      },
      options: [
        {
          id: 'higher-minimum',
          text: {
            es: 'Que la tarea pase a pedir 96 aciertos de cada 100',
            en: 'The task starts to need 96 right out of every 100',
          },
          correct: true,
          why: {
            es: 'El pequeño, con 95, ya no llega, y el grande sí. El mínimo debería salir de lo que cuesta cada error.',
            en: 'The small one, with 95, no longer makes it, and the large one does. The minimum should come from what each mistake costs.',
          },
        },
        {
          id: 'more-messages',
          text: {
            es: 'Que lleguen diez veces más mensajes cada mes',
            en: 'Ten times as many messages come in each month',
          },
          correct: false,
          why: {
            es: 'El pequeño sigue cumpliendo, y con más mensajes ahorra todavía más dinero.',
            en: 'The small one still meets the minimum, and with more messages it saves even more money.',
          },
        },
        {
          id: 'overnight',
          text: {
            es: 'Que los mensajes se puedan separar por la noche',
            en: 'The messages can be sorted overnight instead',
          },
          correct: false,
          why: {
            es: 'De noche nadie espera, así que la latencia deja de contar. El costo y la calidad de los dos modelos siguen igual.',
            en: 'Nobody waits overnight, so latency stops counting. The cost and quality of both models stay the same.',
          },
        },
        {
          id: 'ranking',
          text: {
            es: 'Que el grande suba al primer lugar de un ranking público',
            en: 'The large one moves up to first place in a public ranking',
          },
          correct: false,
          why: {
            es: 'La línea de buses ya midió los dos modelos con sus propios mensajes. Ese resultado dice más sobre su tarea que las preguntas de otras personas.',
            en: 'The bus line has already measured both models on its own messages. That result says more about its task than other people’s questions do.',
          },
        },
      ],
    },
    {
      id: 'practice-bike-parts',
      type: 'single',
      objective: 'compare-models',
      prompt: {
        es: 'Gisela vende repuestos de bicicleta. Su chat contesta horarios y precios que ya vienen en el prompt. Ayer activó la opción de que el modelo razone por pasos. Las respuestas son igual de buenas, pero tardan más y cuestan más. ¿Qué lo explica?',
        en: 'Gisela sells bicycle parts. Her chat answers with opening hours and prices that are already in the prompt. Yesterday she turned on the option that makes the model reason step by step. The answers are just as good, but they take longer and cost more. What explains it?',
      },
      hint: {
        es: 'Piense en lo que hace el modelo antes de contestar.',
        en: 'Think about what the model does before it answers.',
      },
      options: [
        {
          id: 'extra-tokens',
          text: {
            es: 'El modelo genera tokens de más para una tarea que no lo pedía.',
            en: 'The model generates extra tokens for a task that didn’t need them.',
          },
          correct: true,
          why: {
            es: 'Razonar suma tokens de salida y tiempo.[^bedrock-model-reasoning] Puede valer la pena si un cliente describe un ruido y hay que pensar qué pieza falla.',
            en: 'Reasoning adds output tokens and time.[^bedrock-model-reasoning] It can be worth it when a customer describes a noise and someone has to work out which part is failing.',
          },
        },
        {
          id: 'bigger-model',
          text: {
            es: 'El modelo se volvió más grande al activar la opción de razonar.',
            en: 'The model became larger when she turned on the reasoning option.',
          },
          correct: false,
          why: {
            es: 'El tamaño es el número de parámetros y queda fijo después del entrenamiento. Activar una opción no agrega ninguno.',
            en: 'Size is the number of parameters, and it is fixed after training. Turning on an option doesn’t add any.',
          },
        },
        {
          id: 'window-full',
          text: {
            es: 'La ventana de contexto se llenó con los horarios y los precios.',
            en: 'The context window filled up with the opening hours and prices.',
          },
          correct: false,
          why: {
            es: 'Los horarios y los precios ya estaban en el prompt antes del cambio. Una ventana llena daría errores o respuestas cortadas.',
            en: 'The hours and prices were already in the prompt before the change. A full window would cause errors or cut answers off.',
          },
        },
        {
          id: 'trained-on-prices',
          text: {
            es: 'El modelo se entrenó con los precios, y ese trabajo se cobra aparte.',
            en: 'The model was trained on the prices, and that work is billed separately.',
          },
          correct: false,
          why: {
            es: 'Razonar no entrena al modelo. Entrenarlo con datos propios es la personalización, y Gisela tendría que pedirla.',
            en: 'Reasoning doesn’t train the model. Training it on your own data is customization, and Gisela would have to ask for it.',
          },
        },
      ],
    },
    {
      id: 'practice-ski-manual',
      type: 'multiple',
      objective: 'weigh-customization-and-caching',
      prompt: {
        es: 'Un centro de esquí envía con cada pregunta el mismo manual de seguridad, de 15,000 tokens. Quiere cambiar de modelo para gastar menos con la caché de prompts. ¿Qué dos datos le dicen si la caché le va a servir? Elija dos.',
        en: 'A ski resort sends the same 15,000-token safety manual with every question. It wants to change models so that prompt caching lowers its bill. Which two facts tell it whether the cache will help? Choose two.',
      },
      hint: {
        es: 'Piense en qué guarda la caché, por cuánto tiempo, y con qué modelos funciona.',
        en: 'Think about what the cache keeps, for how long, and which models it works with.',
      },
      options: [
        {
          id: 'supports-caching',
          text: {
            es: 'Si el modelo nuevo admite la caché de prompts',
            en: 'Whether the new model supports prompt caching',
          },
          correct: true,
          why: {
            es: 'Depende de cada modelo, y su página lo dice. Sin eso, el manual se paga completo en cada pregunta.',
            en: 'It depends on the model, and the model’s page tells you. Without it, the resort pays for the whole manual with every question.',
          },
        },
        {
          id: 'how-often',
          text: {
            es: 'Cada cuánto tiempo llega una pregunta nueva',
            en: 'How often a new question comes in',
          },
          correct: true,
          why: {
            es: 'Lo guardado se borra después de un rato sin uso. Si llega una pregunta cada dos horas, es probable que el manual ya no esté en la caché.',
            en: 'What is saved gets deleted after a while without use. If one question comes in every two hours, the manual has probably left the cache by then.',
          },
        },
        {
          id: 'same-answer',
          text: {
            es: 'Cuántas preguntas tienen la misma respuesta',
            en: 'How many questions have the same answer',
          },
          correct: false,
          why: {
            es: 'La caché de prompts no guarda respuestas. Lo que se repite aquí es el manual, sea cual sea la pregunta.',
            en: 'Prompt caching doesn’t keep answers. What repeats here is the manual, whatever the question is.',
          },
        },
        {
          id: 'languages',
          text: {
            es: 'En cuántos idiomas trabaja el modelo nuevo',
            en: 'How many languages the new model works in',
          },
          correct: false,
          why: {
            es: 'Hay que revisarlo para saber si entiende a los visitantes. No cambia lo que ahorra la caché.',
            en: 'The resort should check this to know whether the model understands its visitors. It doesn’t change what the cache saves.',
          },
        },
        {
          id: 'parameters',
          text: {
            es: 'Cuántos parámetros tiene el modelo nuevo',
            en: 'How many parameters the new model has',
          },
          correct: false,
          why: {
            es: 'El tamaño da una idea del costo y de la rapidez. No dice si el modelo puede reutilizar el comienzo del prompt.',
            en: 'Size gives an idea of cost and speed. It doesn’t say whether the model can reuse the start of the prompt.',
          },
        },
      ],
    },
    {
      id: 'practice-surf-school',
      type: 'single',
      objective: 'choose-for-a-case',
      prompt: {
        es: 'Hugo dirige una escuela de surf. Su asistente va a atender a turistas en portugués y en francés, tiene que empezar a responder en menos de 2 segundos y necesita una calidad mínima de 80. Hugo probó cuatro modelos con sus propios mensajes. ¿Cuál le conviene?',
        en: 'Hugo runs a surf school. His assistant will help tourists in Portuguese and French, has to start answering in under 2 seconds, and needs a minimum quality of 80. Hugo tested four models on his own messages. Which one suits him best?',
      },
      hint: {
        es: 'Descarte primero los que no cumplen algún requisito. El precio se mira al final.',
        en: 'First rule out the ones that miss a requirement. Price comes last.',
      },
      options: [
        {
          id: 'meets-all-cheaper',
          text: {
            es: 'Calidad 84, en los dos idiomas, empieza en 1.2 segundos, 25 dólares al mes',
            en: 'Quality 84, in both languages, starts in 1.2 seconds, $25 a month',
          },
          correct: true,
          why: {
            es: 'Cumple los tres requisitos y cuesta menos que el otro que también los cumple. Los idiomas y la espera ya habían descartado a dos.',
            en: 'It meets all three requirements and costs less than the other one that does. Languages and waiting time had already ruled two out.',
          },
        },
        {
          id: 'too-slow',
          text: {
            es: 'Calidad 90, en los dos idiomas, empieza en 3.5 segundos, 22 dólares al mes',
            en: 'Quality 90, in both languages, starts in 3.5 seconds, $22 a month',
          },
          correct: false,
          why: {
            es: 'Tiene la mejor calidad y buen precio, pero hace esperar más de 2 segundos. Los puntos que le sobran en calidad no compensan un requisito que no cumple.',
            en: 'It has the best quality and a good price, but it makes people wait more than 2 seconds. Extra points of quality don’t make up for a requirement it misses.',
          },
        },
        {
          id: 'one-language',
          text: {
            es: 'Calidad 88, solamente en portugués, empieza en 0.8 segundos, 10 dólares al mes',
            en: 'Quality 88, in Portuguese only, starts in 0.8 seconds, $10 a month',
          },
          correct: false,
          why: {
            es: 'Es el más rápido y el más barato, y no puede atender a quien escribe en francés.',
            en: 'It is the fastest and the cheapest, and it can’t help anyone who writes in French.',
          },
        },
        {
          id: 'meets-all-dearer',
          text: {
            es: 'Calidad 82, en los dos idiomas, empieza en 1.6 segundos, 30 dólares al mes',
            en: 'Quality 82, in both languages, starts in 1.6 seconds, $30 a month',
          },
          correct: false,
          why: {
            es: 'También cumple todo. Como hay otro que cumple por 5 dólares menos, y además es más rápido, no hay razón para pagar más.',
            en: 'It meets everything too. Since another one does for $5 less, and is faster as well, there is no reason to pay more.',
          },
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'quiz-quechua-claims',
      type: 'single',
      objective: 'set-requirements',
      prompt: {
        es: 'Una cooperativa de electricidad va a atender reclamos en español y en quechua. Un modelo contestó muy bien en una prueba en inglés, y su documentación dice que admite los otros dos idiomas. ¿Qué le conviene hacer ahora?',
        en: 'An electricity cooperative is going to handle complaints in Spanish and Quechua. A model answered very well in a test in English, and its documentation says it supports the other two languages. What should the cooperative do now?',
      },
      options: [
        {
          id: 'test-both',
          text: {
            es: 'Probarlo con reclamos reales en los dos idiomas.',
            en: 'Test it on real complaints in both languages.',
          },
          correct: true,
          why: {
            es: 'Admitir un idioma no quiere decir dominarlo. La prueba muestra si entiende a los clientes de la cooperativa, con las palabras que ellos usan.',
            en: 'Supporting a language doesn’t mean mastering it. The test shows whether the model understands the cooperative’s customers, in the words they use.',
          },
        },
        {
          id: 'trust-english',
          text: {
            es: 'Empezar a usarlo con los reclamos en quechua, porque en inglés contestó bien.',
            en: 'Start using it for complaints in Quechua, as it did well in English.',
          },
          correct: false,
          why: {
            es: 'Un modelo puede haber visto mucho texto en inglés y muy poco en quechua. El resultado de un idioma no se puede pasar a otro sin medirlo.',
            en: 'A model may have seen a lot of text in English and very little in Quechua. You can’t carry a result from one language to another without measuring it.',
          },
        },
        {
          id: 'larger-one',
          text: {
            es: 'Cambiarlo por uno más grande, que entenderá mejor los reclamos en quechua.',
            en: 'Switch to a larger one, which will understand the Quechua better.',
          },
          correct: false,
          why: {
            es: 'El tamaño no dice con qué idiomas aprendió. Uno más grande también habría que probarlo, y puede costar más.',
            en: 'Size doesn’t say which languages a model learned from. A larger one would have to be tested too, and it may cost more.',
          },
        },
        {
          id: 'ask-in-prompt',
          text: {
            es: 'Pedirle en el prompt que escriba igual de bien en los dos idiomas.',
            en: 'Ask it in the prompt to write equally well in both languages.',
          },
          correct: false,
          why: {
            es: 'El prompt sirve para pedir un idioma o un tono. No le enseña al modelo un idioma que casi no vio en su entrenamiento.',
            en: 'A prompt can ask for a language or a tone. It doesn’t teach the model a language it barely saw in training.',
          },
        },
      ],
    },
    {
      id: 'quiz-furniture-photos',
      type: 'multiple',
      objective: 'set-requirements',
      prompt: {
        es: 'Una empresa de mudanzas de Portugal quiere un modelo que mire fotos de los muebles y escriba un presupuesto. Sus contratos exigen procesar los datos dentro de la Unión Europea. ¿Qué dos requisitos puede comprobar en la página de cada modelo, sin hacer ninguna prueba? Elija dos.',
        en: 'A moving company in Portugal wants a model that looks at photos of furniture and writes a quote. Its contracts require data to be processed inside the European Union. Which two requirements can it check on each model’s page, without running any test? Choose two.',
      },
      options: [
        {
          id: 'images-in',
          text: {
            es: 'Que reciba imágenes y entregue texto',
            en: 'That it takes in images and returns text',
          },
          correct: true,
          why: {
            es: 'La modalidad aparece en la página del modelo. Si no recibe imágenes, queda descartado en un minuto.',
            en: 'Modality is on the model’s page. If the model doesn’t take in images, it is ruled out in a minute.',
          },
        },
        {
          id: 'region',
          text: {
            es: 'Que procese los datos solo en la Unión Europea',
            en: 'That it processes data only in the European Union',
          },
          correct: true,
          why: {
            es: 'Para cada modelo, AWS publica si la solicitud se queda en una Región, en un área como la Unión Europea, o si puede ir a cualquier parte del mundo.[^bedrock-regional-availability] Si en la Unión Europea solo se ofrece por la ruta global, no cumple el contrato.',
            en: 'For each model, AWS publishes whether the request stays in one Region, stays in an area such as the European Union, or can go anywhere in the world.[^bedrock-regional-availability] A model offered in the European Union only through the global route doesn’t meet the contract.',
          },
        },
        {
          id: 'piano-size',
          text: {
            es: 'Que calcule bien cuánto espacio ocupa un piano',
            en: 'That it works out correctly how much room a piano takes',
          },
          correct: false,
          why: {
            es: 'Recibir una foto no asegura que la entienda bien. Eso se mide con fotos de muebles cuyas medidas la empresa ya conoce.',
            en: 'Taking in a photo doesn’t mean reading it well. That is measured with photos of furniture whose size the company already knows.',
          },
        },
        {
          id: 'close-quotes',
          text: {
            es: 'Que sus presupuestos se acerquen al precio final',
            en: 'That its quotes come close to the final price',
          },
          correct: false,
          why: {
            es: 'La página no conoce las tarifas de la empresa. Hay que comparar los presupuestos del modelo con los de mudanzas ya hechas.',
            en: 'The page doesn’t know the company’s rates. The model’s quotes have to be compared with those of moves already done.',
          },
        },
        {
          id: 'clear-writing',
          text: {
            es: 'Que los clientes entiendan lo que escribe',
            en: 'That customers understand what it writes',
          },
          correct: false,
          why: {
            es: 'Eso se sabe cuando alguien lee varios presupuestos. Es parte de la prueba con casos propios.',
            en: 'You find that out when people read several quotes. It is part of testing on your own cases.',
          },
        },
      ],
    },
    {
      id: 'quiz-paint-labels',
      type: 'single',
      objective: 'compare-models',
      prompt: {
        es: 'Dos modelos escriben igual de bien las fichas de una tienda de pinturas, y la entrada cuesta lo mismo en los dos. El modelo A cobra 4 dólares por millón de tokens de salida y genera 900 por ficha, porque razona por pasos. El modelo B cobra 6 dólares y genera 300. ¿Cuál cuesta menos por ficha?',
        en: 'Two models write a paint store’s product descriptions equally well, and the input costs the same with both. Model A charges $4 per million output tokens and generates 900 per description, because it reasons step by step. Model B charges $6 and generates 300. Which one costs less per description?',
      },
      options: [
        {
          id: 'b-fewer-tokens',
          text: {
            es: 'El B, porque genera muchos menos tokens.',
            en: 'B, because it generates far fewer tokens.',
          },
          correct: true,
          why: {
            es: '900 × 4 ÷ 1,000,000 = 0.0036 dólares con A, y 300 × 6 ÷ 1,000,000 = 0.0018 con B. B cuesta la mitad, aunque cada token suyo es más caro.',
            en: '900 × 4 ÷ 1,000,000 = $0.0036 with A, and 300 × 6 ÷ 1,000,000 = $0.0018 with B. B costs half as much, although each of its tokens is more expensive.',
          },
        },
        {
          id: 'a-lower-price',
          text: {
            es: 'El A, porque cada token suyo cuesta menos.',
            en: 'A, because each of its tokens costs less.',
          },
          correct: false,
          why: {
            es: 'El precio por token es una parte del cálculo. También cuenta cuántos tokens gasta el modelo en la tarea, y A gasta el triple.',
            en: 'Price per token is one part of the calculation. How many tokens the model spends on the task counts too, and A spends three times as many.',
          },
        },
        {
          id: 'same-input',
          text: {
            es: 'Los dos igual, porque la entrada cuesta lo mismo.',
            en: 'Both the same, because the input costs the same.',
          },
          correct: false,
          why: {
            es: 'La entrada empata, así que la diferencia está en la salida. Ahí cambian el precio y la cantidad.',
            en: 'The input is a tie, so the difference is in the output. There, both price and quantity change.',
          },
        },
        {
          id: 'a-reasons',
          text: {
            es: 'El A, porque razonar le ahorra palabras al final.',
            en: 'A, because reasoning saves it words at the end.',
          },
          correct: false,
          why: {
            es: 'Razonar agrega tokens, y por eso A genera 900. Aquí tampoco mejora el resultado, porque las fichas son igual de buenas.',
            en: 'Reasoning adds tokens, which is why A generates 900. It doesn’t improve the result here either, because the descriptions are equally good.',
          },
        },
      ],
    },
    {
      id: 'quiz-night-surveys',
      type: 'single',
      objective: 'compare-models',
      prompt: {
        es: 'Un canal de televisión resume 5,000 encuestas cada noche, y su equipo lee los resúmenes a las 8:00. Dos modelos pasaron la misma prueba de calidad. Uno empieza cada respuesta en 0.3 segundos y cuesta 90 dólares al mes. El otro empieza en 4 segundos, cuesta 30 y termina todo a las 3:00. ¿Cuál conviene, y por qué?',
        en: 'A television channel summarizes 5,000 surveys every night, and its team reads the summaries at 8 a.m. Two models passed the same quality test. One starts each answer in 0.3 seconds and costs $90 a month. The other starts in 4 seconds, costs $30 and finishes everything by 3 a.m. Which one is the better choice, and why?',
      },
      options: [
        {
          id: 'cheaper-on-time',
          text: {
            es: 'El de 30 dólares, porque todo está listo antes de que alguien lo lea.',
            en: 'The $30 one, because everything is ready before anyone reads it.',
          },
          correct: true,
          why: {
            es: 'Los dos cumplen la calidad y el horario, así que decide el costo. Los 60 dólares de diferencia comprarían una rapidez que nadie ve.',
            en: 'Both meet the quality and the schedule, so cost decides. The extra $60 would buy a speed that nobody sees.',
          },
        },
        {
          id: 'faster-better',
          text: {
            es: 'El de 90 dólares, porque una latencia más baja mejora los resúmenes.',
            en: 'The $90 one, because a lower latency makes the summaries better.',
          },
          correct: false,
          why: {
            es: 'La latencia mide la espera. Los dos modelos pasaron la misma prueba de calidad, y empezar antes no cambia lo que escriben.',
            en: 'Latency measures the wait. Both models passed the same quality test, and starting sooner doesn’t change what they write.',
          },
        },
        {
          id: 'many-surveys',
          text: {
            es: 'El de 90 dólares, porque con 5,000 encuestas cada segundo cuenta.',
            en: 'The $90 one, because with 5,000 surveys every second counts.',
          },
          correct: false,
          why: {
            es: 'Contaría si el trabajo no terminara a tiempo. Aquí acaba cinco horas antes de que llegue el equipo.',
            en: 'It would if the work didn’t finish on time. Here it ends five hours before the team comes in.',
          },
        },
        {
          id: 'slower-thinks',
          text: {
            es: 'El de 30 dólares, porque un modelo más lento se equivoca menos.',
            en: 'The $30 one, because a slower model makes fewer mistakes.',
          },
          correct: false,
          why: {
            es: 'La elección es buena y la razón no. Un modelo puede ser lento por su tamaño o por la demanda, y eso no dice cuánto acierta.',
            en: 'The choice is right and the reason isn’t. A model can be slow because of its size or the demand, and that doesn’t say how often it is right.',
          },
        },
      ],
    },
    {
      id: 'quiz-elevator-codes',
      type: 'single',
      objective: 'weigh-customization-and-caching',
      prompt: {
        es: 'Una empresa de ascensores puso en el prompt su lista de códigos de falla, y ningún modelo los usa bien. Ya reunió 2,000 ejemplos propios y decidió entrenar un poco más un modelo con ellos. ¿Qué pregunta descarta candidatos ahora?',
        en: 'An elevator company put its list of fault codes in the prompt, and no model uses them well. It has gathered 2,000 examples of its own and decided to train a model a little more on them. Which question rules candidates out now?',
      },
      options: [
        {
          id: 'can-customize',
          text: {
            es: '¿Este modelo admite la personalización con datos propios?',
            en: 'Does this model support customization with your own data?',
          },
          correct: true,
          why: {
            es: 'Algunos modelos no se pueden entrenar más, aunque sean muy capaces. Saberlo antes evita elegir uno que después no sirva.',
            en: 'Some models can’t be trained further, however capable they are. Knowing that beforehand avoids choosing one that turns out to be no use.',
          },
        },
        {
          id: 'examples-in-cache',
          text: {
            es: '¿Este modelo aprende los ejemplos si quedan en la caché?',
            en: 'Does this model learn the examples if they stay in the cache?',
          },
          correct: false,
          why: {
            es: 'La caché no entrena a ningún modelo. Guarda por un rato el comienzo del prompt, para leerlo a un precio menor.',
            en: 'The cache doesn’t train any model. It keeps the start of the prompt for a while, to read it at a lower price.',
          },
        },
        {
          id: 'examples-in-prompt',
          text: {
            es: '¿Caben los 2,000 ejemplos en cada prompt de este modelo?',
            en: 'Do the 2,000 examples fit in every prompt for this model?',
          },
          correct: false,
          why: {
            es: 'Poner ejemplos en el prompt es otro camino, y se pagan en cada solicitud. La empresa ya decidió usarlos para entrenar.',
            en: 'Putting examples in the prompt is another route, and you pay for them with every request. The company has already decided to train with them.',
          },
        },
        {
          id: 'most-capable',
          text: {
            es: '¿Este modelo es el más capaz de los que ofrece su familia?',
            en: 'Is this model the most capable one that its family offers?',
          },
          correct: false,
          why: {
            es: 'Ser el más capaz no quiere decir que acepte más entrenamiento. En una misma familia puede ser justo el único que no lo acepta.',
            en: 'Being the most capable doesn’t mean it accepts more training. Within a family, it can be the only one that doesn’t.',
          },
        },
      ],
    },
    {
      id: 'quiz-recipe-app',
      type: 'single',
      objective: 'weigh-customization-and-caching',
      prompt: {
        es: 'Una app de recetas activa la caché de prompts. Cada solicitud empieza con las mismas reglas, de 6,000 tokens. El dueño dice: «Si dos personas preguntan lo mismo, la segunda recibe la respuesta guardada y yo no pago nada». ¿Qué hay que corregirle?',
        en: 'A recipe app turns on prompt caching. Every request starts with the same rules, 6,000 tokens long. The owner says, “If two people ask the same thing, the second one gets the saved answer and I pay nothing.” What needs correcting?',
      },
      options: [
        {
          id: 'start-of-prompt',
          text: {
            es: 'La caché guarda las reglas, y cada respuesta se escribe y se paga.',
            en: 'The cache keeps the rules, and each answer is written and paid for.',
          },
          correct: true,
          why: {
            es: 'El ahorro está en leer más barato los 6,000 tokens que se repiten. La segunda respuesta la escribe el modelo, y hasta puede salir distinta de la primera.',
            en: 'The saving is in reading the 6,000 repeated tokens at a lower price. The model writes the second answer, which may even come out different from the first.',
          },
        },
        {
          id: 'half-price',
          text: {
            es: 'La respuesta guardada sí se paga, pero a un precio más bajo.',
            en: 'The saved answer is paid for, but at a lower price than usual.',
          },
          correct: false,
          why: {
            es: 'No hay respuesta guardada. El precio más bajo es para los tokens de entrada que el modelo lee de la caché.',
            en: 'There is no saved answer. The lower price is for the input tokens the model reads from the cache.',
          },
        },
        {
          id: 'same-person',
          text: {
            es: 'La respuesta se guarda solo para la persona que hizo la pregunta.',
            en: 'The answer is saved only for the person who asked the question.',
          },
          correct: false,
          why: {
            es: 'La caché no guarda respuestas de nadie. Lo que reutiliza es el comienzo idéntico de las solicitudes.',
            en: 'The cache keeps nobody’s answers. What it reuses is the identical start of the requests.',
          },
        },
        {
          id: 'letter-by-letter',
          text: {
            es: 'La respuesta se reutiliza si las dos preguntas son idénticas.',
            en: 'The answer is reused if the two questions are identical.',
          },
          correct: false,
          why: {
            es: 'Con preguntas idénticas puede reutilizar más texto de entrada. El modelo escribe la respuesta otra vez de todos modos.',
            en: 'With identical questions it may reuse more of the input text. The model still writes the answer again.',
          },
        },
      ],
    },
    {
      id: 'quiz-novel-report',
      type: 'single',
      objective: 'choose-for-a-case',
      prompt: {
        es: 'Una editorial quiere enviar una novela completa, de 150,000 tokens, en una sola solicitud y recibir un informe de 4,000. Lo hará una vez y sin prisa. La calidad mínima es 85, y los cuatro modelos pueden escribir un informe de ese largo. ¿Cuál le conviene?',
        en: 'A publisher wants to send a whole novel, 150,000 tokens, in a single request and get back a 4,000-token report. It will do this once, with no rush. The minimum quality is 85, and all four models can write a report that long. Which one suits it best?',
      },
      options: [
        {
          id: 'fits-and-meets',
          text: {
            es: 'Calidad 89, ventana de 200,000 tokens, 0.55 dólares',
            en: 'Quality 89, a window of 200,000 tokens, $0.55',
          },
          correct: true,
          why: {
            es: 'La novela y el informe suman 154,000 tokens y caben. De los dos que cumplen todo, es el más barato.',
            en: 'The novel and the report add up to 154,000 tokens, and they fit. Of the two that meet everything, it is the cheaper one.',
          },
        },
        {
          id: 'too-small',
          text: {
            es: 'Calidad 92, ventana de 128,000 tokens, 0.40 dólares',
            en: 'Quality 92, a window of 128,000 tokens, $0.40',
          },
          correct: false,
          why: {
            es: 'La novela no entra completa en esa ventana. Una calidad alta no sirve si el modelo no puede recibir el texto entero.',
            en: 'The whole novel doesn’t fit in that window. High quality is no use if the model can’t take in the full text.',
          },
        },
        {
          id: 'best-quality',
          text: {
            es: 'Calidad 95, ventana de 1,000,000 de tokens, 1.40 dólares',
            en: 'Quality 95, a window of 1,000,000 tokens, $1.40',
          },
          correct: false,
          why: {
            es: 'Cumple todo, y hay otro que también cumple por menos de la mitad. Si la editorial necesitara una calidad de 92, este ganaría.',
            en: 'It meets everything, and another one does too for less than half the price. If the publisher needed a quality of 92, this one would win.',
          },
        },
        {
          id: 'cheapest',
          text: {
            es: 'Calidad 83, ventana de 300,000 tokens, 0.10 dólares',
            en: 'Quality 83, a window of 300,000 tokens, $0.10',
          },
          correct: false,
          why: {
            es: 'La novela cabe y es el más barato, pero no llega a 85. El precio decide solo entre los modelos que cumplen.',
            en: 'The novel fits and it is the cheapest, but it doesn’t reach 85. Price decides only among the models that meet the requirements.',
          },
        },
      ],
    },
    {
      id: 'quiz-rural-vet',
      type: 'multiple',
      objective: 'choose-for-a-case',
      prompt: {
        es: 'Para su chat en vivo, una veterinaria rural comparó tres modelos. El A tiene calidad 92, no recibe fotos, empieza en 0.9 segundos y cuesta 20 dólares al mes. El B tiene calidad 90, recibe fotos, empieza en 1 segundo y cuesta 50. El C tiene calidad 95, recibe fotos, empieza en 5 segundos y cuesta 30. Eligió el B. ¿Qué dos requisitos, juntos, explican su elección? Elija dos.',
        en: 'For her live chat, a country vet compared three models. Model A has a quality of 92, doesn’t take in photos, starts in 0.9 seconds and costs $20 a month. Model B has a quality of 90, takes in photos, starts in 1 second and costs $50. Model C has a quality of 95, takes in photos, starts in 5 seconds and costs $30. She chose B. Which two requirements, together, explain her choice? Choose two.',
      },
      options: [
        {
          id: 'photos',
          text: {
            es: 'Recibir las fotos que mandan los dueños de los animales',
            en: 'Taking in the photos that the animals’ owners send',
          },
          correct: true,
          why: {
            es: 'Descarta el A, que era el más barato. Por buena que sea su calidad con texto, no puede ver una herida.',
            en: 'It rules out A, which was the cheapest. However good its quality with text, it can’t see a wound.',
          },
        },
        {
          id: 'under-two-seconds',
          text: {
            es: 'Empezar a responder en menos de 2 segundos',
            en: 'Starting to answer in under 2 seconds',
          },
          correct: true,
          why: {
            es: 'Descarta el C, que tenía la mejor calidad y costaba menos que el B. En un chat en vivo, cinco segundos de espera se notan.',
            en: 'It rules out C, which had the best quality and cost less than B. In a live chat, people notice a five-second wait.',
          },
        },
        {
          id: 'under-forty',
          text: {
            es: 'Costar menos de 40 dólares al mes',
            en: 'Costing less than $40 a month',
          },
          correct: false,
          why: {
            es: 'Ese límite habría dejado afuera al B. Es el más caro de los tres, y ganó porque era el único que cumplía todo.',
            en: 'That limit would have ruled B out. It is the most expensive of the three, and it won because it was the only one that met everything.',
          },
        },
        {
          id: 'quality-ninety-two',
          text: {
            es: 'Tener una calidad de 92 o más',
            en: 'Having a quality of 92 or higher',
          },
          correct: false,
          why: {
            es: 'El B tiene 90, así que con ese mínimo no habría pasado. La veterinaria aceptó algo menos de calidad a cambio de fotos y rapidez.',
            en: 'B has 90, so it wouldn’t have passed that minimum. The vet accepted slightly lower quality in exchange for photos and speed.',
          },
        },
        {
          id: 'largest',
          text: {
            es: 'Ser el modelo con la calidad más alta de los tres',
            en: 'Being the model with the highest quality of the three',
          },
          correct: false,
          why: {
            es: 'Ese es el C. Si solo contara la calidad, la veterinaria habría elegido otro modelo.',
            en: 'That is C. If only quality counted, the vet would have chosen a different model.',
          },
        },
      ],
    },
  ],
  flashcards: [
    {
      id: 'card-order',
      front: {
        es: '¿En qué orden se elige un modelo?',
        en: 'In what order do you choose a model?',
      },
      back: {
        es: 'Requisitos, descarte, prueba con casos propios y elección del más barato que cumple. Vuelva a revisar cuando algo cambie.',
        en: 'Requirements, ruling out, testing on your own cases, and choosing the cheapest one that meets them. Then look again when something changes.',
      },
    },
    {
      id: 'card-modality',
      front: { es: '¿Qué es la modalidad?', en: 'What is modality?' },
      back: {
        es: 'El tipo de datos que un modelo recibe o entrega: texto, imágenes, audio o video. Se comprueba en la página del modelo.',
        en: 'The type of data a model takes in or returns: text, images, audio or video. You check it on the model’s page.',
      },
    },
    {
      id: 'card-length',
      front: {
        es: '¿Qué tiene que caber si envía un documento muy largo?',
        en: 'What has to fit when you send a very long document?',
      },
      back: {
        es: 'El documento y la respuesta juntos, en la ventana de contexto. La respuesta, además, en su propio máximo.',
        en: 'The document and the answer together, in the context window. The answer also has to fit its own maximum.',
      },
    },
    {
      id: 'card-size',
      front: {
        es: '¿Qué gana y qué cede con un modelo más grande?',
        en: 'What do you gain and give up with a larger model?',
      },
      back: {
        es: 'Suele poder con más tareas. A cambio, puede costar más y responder más despacio.',
        en: 'You gain a model that can usually handle more tasks. It may also cost more and respond more slowly.',
      },
    },
    {
      id: 'card-complexity',
      front: {
        es: '¿Cuándo conviene que el modelo razone por pasos?',
        en: 'When is it worth having the model reason step by step?',
      },
      back: {
        es: 'Con problemas de varias partes. En una pregunta directa suele agregar solo espera y tokens.',
        en: 'With problems that have several parts. On a direct question it usually adds only waiting time and tokens.',
      },
    },
    {
      id: 'card-latency',
      front: {
        es: '¿En qué trabajos decide la latencia?',
        en: 'In which jobs does latency decide?',
      },
      back: {
        es: 'En los que tienen a una persona esperando, como un chat. Por la noche basta con terminar a tiempo.',
        en: 'In the ones where a person is waiting, like a chat. Overnight, finishing on time is enough.',
      },
    },
    {
      id: 'card-caching',
      front: {
        es: '¿Cómo puede la caché de prompts cambiar qué modelo elige?',
        en: 'How can prompt caching change which model you choose?',
      },
      back: {
        es: 'Abarata el comienzo que se repite. Un modelo más caro por token puede salir más barato si la admite y el otro no.',
        en: 'It lowers the cost of the start that repeats. A model with a higher price per token can end up cheaper if it supports caching and the other doesn’t.',
      },
    },
    {
      id: 'card-customization',
      front: {
        es: '¿Qué debe comprobar si piensa personalizar el modelo?',
        en: 'What should you check if you plan to customize the model?',
      },
      back: {
        es: 'Que el modelo admita más entrenamiento con sus datos. No todos lo admiten, ni siquiera los más capaces.',
        en: 'That the model accepts more training on your data. Not all of them do, not even the most capable ones.',
      },
    },
  ],
}
